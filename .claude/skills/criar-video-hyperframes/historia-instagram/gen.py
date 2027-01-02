def cap(id,words,cls=''):
    return f'<p class="cap {cls}" id="{id}">'+' '.join(f'<span class="w">{w}</span>' for w in words.split())+'</p>'
def phone(id,imgs):
    return f'<div class="phone" id="{id}"><div class="screen">'+''.join(f'<img id="{i}" src="assets/{s}.webp" alt="">' for i,s in imgs)+f'</div></div>'
def proj(k,start,dur,art,words):
    return f'''<section class="clip" id="s-{k}" data-start="{start}" data-duration="{dur}" data-track-index="1"><div class="cam{" tall" if k in ("cafe","stock") else ""}" id="cam-{k}">
<img class="ticket" id="t-{k}" src="assets/t-{k}.webp" alt="">{cap('c-'+k,words)}
{art}</div></section>'''
def lap(k): return f'<div class="lap" id="lap-{k}"><div class="lid"><img id="art-{k}" src="assets/{k}.webp" alt=""><div class="flash" id="flash-{k}"></div></div><div class="base"></div><img class="refl" src="assets/{k}.webp" alt="" data-layout-allow-overflow></div>'
html=f'''<!doctype html>
<html lang="pt-PT"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920"><title>História do portefólio</title>
<script src="assets/gsap.min.js"></script>
<style>
@font-face{{font-family:"Inter Tight";src:url("assets/fonts/inter-tight.woff2") format("woff2");font-weight:100 900}}
@font-face{{font-family:"Caveat Brush";src:url("assets/fonts/caveat-brush.woff2") format("woff2")}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1080px;height:1920px;overflow:hidden;background:#150a2e}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Inter Tight";color:#fff}}
.clip{{position:absolute;inset:0;overflow:hidden}}
.cam{{position:absolute;inset:0;transform-origin:50% 50%}}
#bg{{position:absolute;left:-140px;top:-240px;width:1360px;height:2418px}}
.phone{{position:absolute;left:90px;top:0;width:900px;height:1948px;transform-origin:0 0}}
.phone::before{{content:"";position:absolute;inset:-20px;border-radius:112px;background:#0b0716;box-shadow:0 0 0 3px #7d6aa8,0 50px 110px rgba(6,0,24,.65)}}
.screen{{position:absolute;inset:0;border-radius:92px;overflow:hidden;background:#150a2e}}
.screen img{{position:absolute;left:0;top:0;width:100%;display:block}}
.hook{{position:absolute;left:0;width:1080px;text-align:center}}
.script{{font-family:"Caveat Brush";font-size:92px;line-height:1;display:inline-block}}
.big{{font-weight:900;font-size:166px;line-height:.92;letter-spacing:-.055em;display:block}}
.silver{{background:linear-gradient(180deg,#fff 30%,#d5c5f4 96%);-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .06em .04em}}
.stamp{{display:inline-block;background:#ffd84d;color:#0f0b18;font-weight:900;font-size:104px;letter-spacing:-.05em;line-height:1;padding:12px 34px 20px}}
.ticket{{position:absolute;left:90px;top:300px;width:900px;border-radius:14px;box-shadow:0 26px 60px rgba(8,0,30,.45);transform-origin:0 0}}
.cap{{position:absolute;left:90px;width:900px;top:596px;font-weight:800;font-size:80px;line-height:1.02;letter-spacing:-.045em;text-wrap:balance}}
.tall .cap{{top:646px}}.tall .lap{{top:850px}}
.w{{display:inline-block}}
.lap{{position:absolute;left:50px;top:800px;width:980px;transform-origin:50% 313px}}
.lid{{position:relative;height:626px;border:14px solid #0b0716;border-radius:28px;overflow:hidden;background:#0b0716;box-shadow:0 0 0 2px #7d6aa8,0 50px 100px rgba(6,0,24,.55)}}
.lid img{{width:100%;display:block}}
.refl{{display:block;width:980px;height:612px;margin-top:10px;transform:scaleY(-1);opacity:.3;-webkit-mask-image:linear-gradient(0deg,#000,transparent 62%);mask-image:linear-gradient(0deg,#000,transparent 62%)}}
.base{{height:18px;margin:0 -30px;border-radius:0 0 26px 26px;background:linear-gradient(#cfc4ea,#6d5f92)}}
.flash{{position:absolute;inset:0;background:#fff;opacity:0}}
.tap{{position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;background:rgba(255,255,255,.5);border:5px solid #fff;opacity:0}}
#low{{position:absolute;left:640px;top:975px;font-size:46px;padding:8px 20px 12px;transform-origin:20% 100%}}
#langs{{position:absolute;left:90px;top:300px;width:900px;border-radius:22px;box-shadow:0 40px 110px rgba(6,0,24,.75);overflow:hidden}}
#langs img{{display:block;width:900px}}
.cover{{position:absolute;left:293px;width:446px;height:32px;background:#271a40;transform-origin:100% 50%}}
#url{{position:absolute;left:110px;top:622px;width:860px;text-align:center;background:#fff;color:#0f0b18;font-weight:800;font-size:56px;letter-spacing:-.04em;line-height:1;padding:30px 0 36px;box-shadow:0 8px 0 rgba(0,0,0,.2),0 24px 60px rgba(8,0,30,.5)}}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="15" data-width="1080" data-height="1920">
<img id="bg" src="assets/bg.webp" alt="" data-layout-allow-overflow>
<section class="clip" id="s-open" data-start="0" data-duration="4.2" data-track-index="0"><div class="cam" id="cam-open">
{phone('ph',[('im-case','case-lume'),('im-home','home'),('im-clean','clean')])}
<div class="tap" id="tap1" style="left:540px;top:1610px"></div></div>
<div class="hook" id="hook" style="top:288px"><span class="script" id="h1">o meu</span><span class="big silver" id="h2">portefólio</span><span class="stamp" id="h3">está online</span></div>
</section>
{proj('lume',3.5,1.95,lap('lume'),'Editor de texto para Windows')}
{proj('cliplite',5.25,2,lap('cliplite'),'Captura de ecrã para Windows')}
{proj('cafe',7,2.25,phone('phc',[('im-cal2','cal2'),('im-cal1','cal1'),('im-cafe','cafe-home')])+'<div class="tap" id="tap2" style="left:762px;top:1156px"></div>','Cada bola é um dia livre')}
{proj('stock',9,2.25,lap('stock')+'<span class="stamp" id="low">pouco stock</span>','Avisa quando há pouco stock')}
<section class="clip" id="s-dash" data-start="11" data-duration="1.8" data-track-index="1"><div class="cam" id="cam-dash">{phone('phd',[('im-dash','dash')])}
<div id="langs"><img src="assets/langs.webp" alt="">COVERS</div></div></section>
<section class="clip" id="s-end" data-start="12.5" data-duration="2.5" data-track-index="0"><div class="cam" id="cam-end"><img id="im-end" src="assets/clean.webp" alt="" style="position:absolute;left:0;top:0;width:1080px;transform-origin:50% 0"></div>
<div class="hook" style="top:288px"><span class="script" id="e1">vê o meu</span><span class="big silver" id="e2">portefólio</span></div>
<div id="url">pedro-santos-dev-alt.github.io</div></section>
AUDIO
</div>
<script>
const tl=gsap.timeline({{paused:true}});
const $=(s)=>document.querySelector(s);
const FT=(s,a,b,t)=>tl.fromTo(s,a,{{immediateRender:false,...b}},t);
// legendas: palavra atual a amarelo, as anteriores a branco
const words=(id,t,step)=>{{const w=[...document.querySelectorAll('#'+id+' .w')];w.forEach((e,i)=>{{
  tl.fromTo(e,{{opacity:0,filter:'blur(8px)',scale:1.18}},{{opacity:1,filter:'blur(0px)',scale:1,duration:.14,ease:'power3.out'}},t+i*step);
  tl.set(e,{{color:'#ffd84d'}},t+i*step);if(i<w.length-1)tl.set(e,{{color:'#ffffff'}},t+(i+1)*step);}});}};
const tap=(id,t)=>{{tl.fromTo(id,{{opacity:0,scale:1.7}},{{opacity:1,scale:1,duration:.2,ease:'power3.out'}},t-.24);tl.to(id,{{scale:.72,duration:.06,ease:'power2.in'}},t-.04);tl.to(id,{{scale:1.5,opacity:0,duration:.28,ease:'power2.out'}},t+.03);}};
tl.fromTo('#bg',{{x:-70,y:-110}},{{x:70,y:110,duration:15,ease:'none'}},0);

// 1 · gancho: o ecrã inteiro é o próprio site
const F=1.2;
tl.fromTo('#ph',{{x:-90-54,y:-60,scale:F*1.1}},{{x:-90,y:0,scale:F,duration:1.3,ease:'expo.out'}},0);
tl.set('#ph .screen',{{borderRadius:0}},0);
tl.fromTo('#h3',{{scale:1.14,rotation:-6}},{{scale:1,rotation:-3,duration:.5,ease:'back.out(2.2)'}},.05);
tl.fromTo('#h1',{{rotation:-9,x:-225}},{{rotation:-5,x:-250,duration:.5,ease:'expo.out'}},0);
// 2 · recua e revela o telemóvel
tl.to('#hook',{{scale:.5,y:-60,opacity:0,filter:'blur(14px)',duration:.32,ease:'power2.in'}},1.6);
tl.to('#im-clean',{{opacity:0,duration:.3,ease:'power1.inOut'}},1.78);
tl.to('#ph',{{x:117,y:240,scale:.74,duration:.75,ease:'power3.inOut'}},1.6);
tl.to('#ph .screen',{{borderRadius:92,duration:.4}},1.6);
tl.fromTo('#cam-open',{{rotationY:0,transformPerspective:1800}},{{rotationY:-13,rotationX:5,duration:.75,ease:'power3.inOut'}},1.6);
tl.to('#cam-open',{{rotationY:0,rotationX:0,duration:.85,ease:'power2.inOut'}},2.4);
tap('#tap1',3);
tl.set('#im-home',{{opacity:0}},3);
FT('#im-case',{{scale:1.12}},{{scale:1,duration:.4,ease:'expo.out'}},3);
// 3 · Lume: o bilhete e o ecrã saltam do telemóvel
tl.to('#cam-open',{{y:900,scale:.8,opacity:0,filter:'blur(12px)',duration:.3,ease:'power2.in'}},3.5);
FT('#t-lume',{{x:52,y:55,scale:.76}},{{x:0,y:0,scale:1,duration:.5,ease:'expo.out'}},3.5);
FT('#lap-lume',{{y:40,scale:.7,transformPerspective:1600}},{{y:0,scale:1,duration:.6,ease:'expo.out'}},3.5);
FT('#lap-lume',{{rotationY:22,rotationX:8}},{{rotationY:-5,rotationX:2,duration:1.5,ease:'power2.out'}},3.5);
words('c-lume',3.62,.07);
// 4 · ClipLite: gesto lateral
const whip=(a,b,t,ax)=>{{tl.to(a,{{[ax]:ax==='x'?-1250:-2000,filter:'blur(14px)',duration:.2,ease:'power3.in'}},t-.1);
  FT(b,{{[ax]:ax==='x'?1250:2000,filter:'blur(14px)'}},{{[ax]:0,filter:'blur(0px)',duration:.45,ease:'expo.out'}},t+.02);}};
whip('#cam-lume','#cam-cliplite',5.25,'x');
words('c-cliplite',5.36,.07);
FT('#lap-cliplite',{{rotationY:-16,transformPerspective:1600}},{{rotationY:4,duration:1.3,ease:'power2.out'}},5.25);
FT('#flash-cliplite',{{opacity:.95}},{{opacity:0,duration:.35,ease:'power2.out'}},6.5);
tl.to('#art-cliplite',{{scale:1.22,duration:.16,ease:'power4.out'}},6.5);
// 5 · Café: o site verdadeiro, com toque no calendário
tl.to('#cam-cliplite',{{scale:.7,y:-500,opacity:0,filter:'blur(12px)',duration:.24,ease:'power3.in'}},6.86);
FT('#t-cafe',{{y:-700,rotation:-5}},{{y:0,rotation:0,duration:.45,ease:'expo.out'}},7);
FT('#phc',{{x:140,y:2000,scale:.69}},{{y:800,duration:.55,ease:'expo.out'}},7);
words('c-cafe',7.1,.09);
tl.to('#t-cafe',{{y:-900,duration:.36,ease:'power3.in'}},7.86);
tl.to('#c-cafe',{{y:-352,duration:.55,ease:'power3.inOut'}},7.86);
tl.to('#phc',{{x:0,y:436,scale:1,duration:.55,ease:'power3.inOut'}},7.86);
tl.to('#im-cafe',{{y:-1948,duration:.5,ease:'power2.inOut'}},7.9);
FT('#im-cal1',{{y:1948}},{{y:0,duration:.5,ease:'power2.inOut'}},7.9);
tl.set('#im-cal2',{{opacity:0}},0);
tap('#tap2',8.6);
tl.set('#im-cal2',{{opacity:1}},8.6);tl.set('#im-cal1',{{opacity:0}},8.6);
// 6 · Stock
whip('#cam-cafe','#cam-stock',9,'y');
words('c-stock',9.15,.09);
tl.to('#art-stock',{{scale:1.75,x:-205,y:95,transformOrigin:'50% 50%',duration:.7,ease:'power3.inOut'}},9.75);
FT('#low',{{scale:0,rotation:-14}},{{scale:1,rotation:-4,duration:.35,ease:'back.out(1.7)'}},10.25);
tl.set('#low',{{scale:0}},0);
// 7 · página de projetos
tl.to('#cam-stock',{{scale:1.5,opacity:0,filter:'blur(14px)',duration:.22,ease:'power3.in'}},10.88);
FT('#phd',{{x:180,y:500,scale:.6}},{{x:-36,y:170,scale:1.08,duration:.6,ease:'expo.out'}},11);
FT('#langs',{{y:1700,rotation:4}},{{y:0,rotation:0,duration:.45,ease:'expo.out'}},11.75);
tl.to('#phd',{{scale:.95,x:22,y:60,filter:'blur(7px)',duration:.4,ease:'power2.out'}},11.75);
tl.fromTo('.cover',{{scaleX:1}},{{scaleX:0,duration:.45,stagger:.03,ease:'power3.out'}},11.95);
// 8 · fim
tl.to('#cam-dash',{{y:-1900,filter:'blur(12px)',duration:.3,ease:'power3.in'}},12.4);
FT('#im-end',{{y:520,scale:1.3}},{{y:0,scale:1.17,duration:.6,ease:'expo.out'}},12.5);tl.to('#im-end',{{scale:1.21,duration:1.85,ease:'sine.inOut'}},13.12);
FT('#e2',{{y:-500,opacity:0}},{{y:0,opacity:1,duration:.4,ease:'expo.out'}},12.55);
FT('#e1',{{opacity:0,x:-420,rotation:-16}},{{opacity:1,x:-235,rotation:-5,duration:.4,ease:'expo.out'}},12.75);
FT('#url',{{scale:0,rotation:7}},{{scale:1,rotation:-2,duration:.45,ease:'back.out(1.5)'}},12.88);
tl.set('#url',{{scale:0}},0);tl.set('#langs',{{y:1700}},0);tl.set('#e1',{{opacity:0}},0);tl.set('#e2',{{opacity:0}},0);
window.__timelines=window.__timelines||{{}};window.__timelines["main"]=tl;
</script></body></html>'''
import os
# barras: 7 linhas no painel (1074 px capturados -> 900 px)
from PIL import Image
im=Image.open('assets/langs.webp');px=im.load();rows=[];on=False
for y in range(im.height):
    r,g,b=px[385,y];a=b>200 and r>130 and r<200
    if a and not on:s=y
    if on and not a:rows.append((s,y))
    on=a
rows=[r for r in rows if r[1]-r[0]>20]
assert len(rows)==7,rows
x0=min(x for x in range(im.width) if px[x,rows[0][0]+10][2]>200 and px[x,rows[0][0]+10][0] in range(140,200))
x1=x0
while px[x1,rows[0][0]+10][2]>200:x1+=1
k=900/im.width;empty=px[x1-10,(rows[-1][0]+rows[-1][1])//2];print(rows,x0,x1,empty)
cov=''.join(f'<i class="cover" style="left:{x0*k-1:.1f}px;width:{(x1-x0)*k+3:.1f}px;top:{a*k-1:.1f}px;height:{(b-a)*k+2:.1f}px;background:rgb{empty}"></i>' for a,b in rows)
html=html.replace('COVERS',cov).replace('AUDIO',''.join(f'<audio id="{a}" src="assets/{a}.wav" data-start="0" data-duration="15" data-track-index="{i}" data-volume="1"></audio>\n' for a,i in (('musica',5),('efeitos',6))) if os.path.exists('assets/musica.wav') else '')
open('index.html','w').write(html)
