import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000;N=15*SR;rng=np.random.default_rng(7)
def filt(x,f,k):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def add(b,x,t,g=1,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
T=lambda d:np.arange(int(d*SR))/SR
nt=lambda m:440*2**((m-69)/12)
def kick():
    t=T(.32);return np.sin(2*np.pi*(48*t+ (150-48)*(1-np.exp(-t*32))/32))*np.exp(-t*11)+.25*filt(rng.standard_normal(len(t)),2500,'high')*np.exp(-t*220)
def clap():
    t=T(.22);e=sum(np.where(t>=d,np.exp(-(t-d)*(38 if d==.022 else 160)),0) for d in(0,.011,.022));return filt(rng.standard_normal(len(t)),[900,5200],'band')*e*.6
def hat(d=45):
    t=T(.12);return filt(rng.standard_normal(len(t)),7500,'high')*np.exp(-t*d)*.4
def pluck(m,d=.4):
    t=T(d);f=nt(m);x=sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+4*h))/h for h in range(1,7));return x*np.minimum(1,t/.003)*.4
def bass(m,d):
    t=T(d);f=nt(m);x=np.tanh(1.8*(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.3*np.sin(6*np.pi*f*t)));return x*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.03)*.5
def pad(ms,d):
    t=T(d);x=np.zeros(len(t))
    for m in ms:
        for c in(-.06,0,.06):
            p=(nt(m+c)*t+rng.random())%1;x+=2*p-1
    return filt(x,1500,'low')*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.2)*.07
M=np.zeros((N,2))
ch=[(53,[65,68,72,75]),(49,[65,68,73,77]),(56,[63,68,72,75]),(51,[63,67,70,77])]  # Fm7 Db Ab Eb
bed=np.zeros((N,2))
for b in range(30):
    t=b*.5;bar=b//4;r,c=ch[bar%4];end=t>=12.5
    if b==0:add(M,kick(),0,.9);add(M,clap(),0,.5)
    elif 3.5<=t<12 or t in(1,2,2.5,12.5):add(M,kick(),t,.85)
    if 3.5<=t<12 and b%2:add(M,clap(),t,.6)
    if not end and t!=12:
        for k in range(4 if t>=3.5 else 2):add(M,hat(28 if k==2 else 60),t+k*.5/(4 if t>=3.5 else 2),.28 if k%2 else .42,.3*(-1)**k)
    if t>=2 and t<12:
        for k in(0,.25):add(bed,bass(r-12+(12 if k and b%2 else 0),.22),t+k,.62)
    if t<12:
        for k,n in enumerate([c[b%4],c[(b+2)%4]+12]):
            x=pluck(n)
            for e in range(3):add(bed,x,t+k*.25+e*.375,.3*.4**e,(.35,-.35)[(k+e)%2])
for bar in range(3):add(bed,pad(ch[bar%4][1],2),bar*2,.8)
for bar in range(3,6):add(bed,pad(ch[bar%4][1],2),bar*2,1)
add(bed,pad([53,65,68,72,75,79],2.5),12.5,1.2);add(bed,bass(41,1.6)*np.exp(-T(1.6)*1.5),12.5,.8)
for k,n in enumerate([77,80,84,87,92]):add(bed,pluck(n,1.2),12.5+k*.125,.4,(.3,-.3)[k%2])
duck=np.ones(N)
for b in range(30):
    if 3.5<=b*.5<12:
        i=b*SR//2;t=T(.3);duck[i:i+len(t)]=np.minimum(duck[i:i+len(t)],1-.55*np.exp(-t*13))
M+=bed*duck[:,None]
fade=np.ones(N);n=int(.35*SR);fade[-n:]=np.linspace(1,0,n)**1.5
M*=fade[:,None]
# efeitos no instante da ação
S=np.zeros((N,2))
def whoosh(d,lo=500,hi=4500):
    t=T(d);x=rng.standard_normal(len(t));a=filt(x,[lo,lo*3],'band');b=filt(x,[hi/2,hi],'band');u=t/d;return (a*(1-u)+b*u)*np.sin(np.pi*u)**2.2
def pop(f=520):
    t=T(.12);return np.sin(2*np.pi*(f*t+f*.9*(1-np.exp(-t*45))/45))*np.exp(-t*38)*np.minimum(1,t/.001)
def click():
    t=T(.05);return filt(rng.standard_normal(len(t)),[1800,7000],'band')*np.exp(-t*170)+.5*np.sin(2*np.pi*1300*t)*np.exp(-t*140)
norm=lambda x:x/np.abs(x).max()
G=lambda db:10**(db/20)
for t,d,f in[(1.6,.75,400),(3.5,.4,600),(5.13,.3,900),(7.86,.5,450),(8.88,.32,800),(11.72,.35,650),(12.38,.4,500)]:add(S,norm(whoosh(d,f,f*8)),t,G(-10))
for t,f in[(.08,420),(7.02,480),(10.27,620),(12.92,540)]:add(S,norm(pop(f)),t,G(-9))
for t in(3,8.6):add(S,norm(click()),t,G(-8))
sh=norm(np.concatenate([click(),np.zeros(int(.03*SR)),click()]));add(S,sh,6.5,G(-9))
M/=np.abs(M).max();M=np.tanh(1.6*M)/np.tanh(1.6)
def save(n,x):wavfile.write(f'assets/{n}.wav',SR,(np.clip(x,-1,1)*32767).astype(np.int16))
save('musica',M*G(-3.5));save('efeitos',S*G(-4))
