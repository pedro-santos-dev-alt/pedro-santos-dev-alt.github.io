(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const english = {
    "Painel com a faturação dos últimos 30 dias, num gráfico de pontos": "Dashboard with the last 30 days of revenue, as a dot chart",
    "Lista de reparações com peças, total e estado": "List of repairs with parts, total and status",
    "Edição de uma reparação com duas peças e o total com IVA": "Editing a repair with two parts and the total with VAT",
    "Lista de peças com unidades, disponibilidade e preço": "List of parts with units, availability and price",
    "Lista de clientes com contactos e número de reparações": "List of customers with contacts and number of repairs",
    "Painel de faturação da aplicação, com a lista de peças em stock à frente": "The app’s revenue dashboard, with the list of parts in stock in front",
    "Aplicação para gerir as peças, os clientes, as reparações e a faturação de uma loja. Corre no próprio computador, com Node.js, Express e SQLite, sem depender da internet.": "An application to manage a shop’s parts, customers, repairs and revenue. It runs on the shop’s own computer, with Node.js, Express and SQLite, without relying on the internet.",
    "As peças saem do stock quando a reparação é concluída e voltam se for reaberta": "Parts leave stock when a repair is completed and return if it is reopened",
    "Faturação com IVA e aviso das peças a repor": "Revenue with VAT and a warning for parts to restock",
    "Login com palavra-passe e guia em PDF de cada reparação": "Password login and a PDF slip for each repair",
    "mar. a dez. 2026": "Mar to Dec 2026",
    "Ver captura seguinte": "Next screenshot",
    "Voltar à primeira imagem": "Back to first image",
    "Website de demonstração": "Demo website",
    "Marcação de eventos para um café": "Event booking for a café",
    "Página inicial do site do café, com uma mesa de bilhar, e o calendário de marcações num telemóvel": "Home page of the café website, with a pool table, and the booking calendar on a phone",
    "Site para marcar festas e convívios num café com bilhar e setas. No calendário, cada bola de bilhar é um dia livre e cada buraco é um dia ocupado.": "A website for booking parties and get-togethers at a café with pool and darts. In the calendar, each pool ball is a free day and each pocket is a taken one.",
    "O dono aceita ou recusa pedidos, bloqueia datas e consulta o histórico": "The owner accepts or declines requests, blocks dates and checks the history",
    "É uma demonstração: os dados são de exemplo e nada é enviado": "It is a demo: the data is sample data and nothing is sent",
    "Editor de texto para Windows": "Text editor for Windows",
    "Versão 1.3.5": "Version 1.3.5",
    "Captura de ecrã para Windows": "Screen capture for Windows",
    "Janela de editor com código à esquerda e a página à direita, o ícone do Lume e uma vela acesa": "Editor window with code on the left and the page on the right, the Lume icon and a lit candle",
    "Monitor com uma janela a ser capturada, uma tecla F8 vermelha e uma fita com os últimos momentos": "Monitor with a window being captured, a red F8 key and a film strip of the last moments",
    "Editor de texto para Windows que abre, guarda e imprime ficheiros TXT e RTF. Inclui o Web Studio, onde se escreve HTML, CSS e JavaScript com pré-visualização ao lado.": "A text editor for Windows that opens, saves and prints TXT and RTF files. It includes Web Studio, for writing HTML, CSS and JavaScript with a live preview alongside.",
    "Aplicação portátil que captura um monitor ou uma janela à escolha. Com F8 guarda os últimos 15, 30 ou 60 segundos, e também grava vídeo contínuo.": "A portable app that captures a chosen monitor or window. F8 saves the last 15, 30 or 60 seconds, and it can also record continuous video.",
    "Recupera rascunhos depois de um fecho inesperado": "Recovers drafts after an unexpected shutdown",
    "Tem instalador e atualiza-se sozinho, depois de confirmar a integridade do ficheiro": "Has an installer and updates itself after checking the file’s integrity",
    "Nova versão de um trabalho de grupo de 2025": "New version of a 2025 group project",
    "Um único executável, sem FFmpeg nem dependências de terceiros": "A single executable, with no FFmpeg or third-party dependencies",
    "Vídeo AVI até 1280 × 720 a 15 FPS, sem áudio": "AVI video up to 1280 × 720 at 15 FPS, without audio",
    "Grupo de 3, depois individual": "Group of 3, then individual",
    "mai. 2025 a nov. 2026": "May 2025 to Nov 2026",
    "Descarregar": "Download",
    "Ver site": "View website",
    "Linhas de código por linguagem": "Lines of code by language",
    "Sem linhas vazias e sem o site do ClipLite": "Excluding blank lines and the ClipLite website",
    "nov. 2026": "Nov 2026",
    "dez. 2026": "Dec 2026",
    "Aplicação web e API": "Web application and API",
    "Individual": "Individual",
    "Grupo de 3": "Group of 3",
    "Atividade": "Activity",
    "Equipa": "Team",
    "projetos": "projects",
    "linguagens": "languages",
    "Dados dos repositórios a 31 dez. 2026": "Repository data as of 31 Dec 2026",
    "Projeto selecionado": "Selected project",
    "Escolhe um projeto": "Choose a project",
    "Commits por mês": "Commits per month",
    "Captura real do projeto": "Real screenshot of the project",
    "Ver captura real": "Show real screenshot",
    "out. 2026": "Oct 2026",
    "mar. 2026": "Mar 2026",
    "mai. 2026": "May 2026",
    "mai. 2025": "May 2025",
    "jun. 2025": "Jun 2025",
    "jul. 2025": "Jul 2025",
    "ago. 2025": "Aug 2025",
    "set. 2025": "Sep 2025",
    "out. 2025": "Oct 2025",
    "nov. 2025": "Nov 2025",
    "dez. 2025": "Dec 2025",
    "jan. 2026": "Jan 2026",
    "fev. 2026": "Feb 2026",
    "abr. 2026": "Apr 2026",
    "jun. 2026": "Jun 2026",
    "jul. 2026": "Jul 2026",
    "ago. 2026": "Aug 2026",
    "set. 2026": "Sep 2026",
    'Início': 'Home', 'Percurso': 'Experience', 'Projetos': 'Projects', 'Contacto': 'Contact',
    'Portefólio de Pedro Teixeira Santos: desenvolvimento de software, sistemas e suporte técnico em Chaves, Portugal.': 'Portfolio of Pedro Teixeira Santos: software development, systems and technical support in Chaves, Portugal.',
    'Conhece os projetos, competências e percurso de Pedro Teixeira Santos.': 'Explore Pedro Teixeira Santos’ projects, skills and experience.',
    'Pedro Teixeira Santos — Programador e Técnico de Informática': 'Pedro Teixeira Santos — Developer and IT Technician',
    'Projetos de desenvolvimento web, aplicações e programação de Pedro Teixeira Santos.': 'Web development, applications and programming projects by Pedro Teixeira Santos.',
    'Percurso de Pedro Teixeira Santos: formação em informática, estágios, desenvolvimento de software, redes e suporte técnico.': 'Pedro Teixeira Santos’ experience: IT education, internships, software development, networking and technical support.',
    'Contacta Pedro Teixeira Santos para conversar sobre projetos, oportunidades ou colaboração.': 'Contact Pedro Teixeira Santos to discuss projects, opportunities or collaboration.',
    'Pedro Teixeira Santos — Portefólio': 'Pedro Teixeira Santos — Portfolio',
    'Projetos — Pedro Teixeira Santos': 'Projects — Pedro Teixeira Santos',
    'Percurso — Pedro Teixeira Santos': 'Experience — Pedro Teixeira Santos',
    'Contacto — Pedro Teixeira Santos': 'Contact — Pedro Teixeira Santos',
    'Navegação principal': 'Main navigation', 'Retrato de Pedro Teixeira Santos': 'Portrait of Pedro Teixeira Santos',
    'Curioso por natureza.': 'Curious by nature.', 'Prático por formação.': 'Practical by training.',
    'Trabalho com C, C#, JavaScript e tecnologias web. Também uso Windows e Linux no dia a dia e integro ferramentas de IA no meu fluxo de trabalho para pesquisar, aprender e iterar com mais eficiência.': 'I work with C, C#, JavaScript and web technologies. I also use Windows and Linux day to day, and incorporate AI tools into my workflow to research, learn and iterate more efficiently.',
    'Desenvolvimento': 'Development', 'Aplicações e experiências web com HTML, CSS, JavaScript, C# e C.': 'Applications and web experiences with HTML, CSS, JavaScript, C# and C.',
    'Sistemas e redes': 'Systems and networking', 'Configuração de Windows e Linux, redes locais e infraestrutura informática.': 'Windows and Linux configuration, local networks and IT infrastructure.',
    'Suporte técnico': 'Technical support', 'Diagnóstico, manutenção e resolução de problemas de hardware e software.': 'Hardware and software diagnostics, maintenance and troubleshooting.',
    'Voltar ao topo': 'Back to top',
    'Filtrar projetos': 'Filter projects', 'Todos': 'All', 'Aplicações': 'Applications',
    'Ver código': 'View code', 'Abrir repositório': 'Open repository',
    'Gestão de stock para loja de reparações': 'Repair shop stock management',
    'Editor de texto': 'Text editor',
    'HTML': 'HTML', 'CSS': 'CSS', 'JavaScript': 'JavaScript', 'API REST': 'REST API',
    'Da gestão de equipamentos informáticos ao desenvolvimento de aplicações e sistemas: um percurso construído entre formação técnica e experiência real.': 'From IT equipment management to application and systems development: a journey shaped by technical education and hands-on experience.',
    'Resumo do percurso': 'Experience summary', 'anos de percurso': 'years of experience', 'em informática': 'in IT',
    'qualificações': 'technical', 'técnicas': 'qualifications', 'estágios': 'curricular', 'curriculares': 'internships',
    'A minha linha do tempo': 'My timeline',
    'Formação': 'Education', 'Técnico de Gestão de Equipamentos Informáticos': 'IT Equipment Management Technician',
    'Escola Profissional de Chaves': 'Chaves Vocational School',
    'Formação profissional em montagem e reparação de hardware, instalação de Windows e Linux, manutenção preventiva e corretiva e configuração de redes locais.': 'Vocational training in hardware assembly and repair, Windows and Linux installation, preventive and corrective maintenance, and local network configuration.',
    'Redes LAN': 'LAN networking', 'Estágio curricular': 'Curricular internship', 'Técnico de Informática': 'IT Technician',
    'Primeira experiência prática em assistência técnica, manutenção de equipamentos, configuração de sistemas e redes e resolução de problemas de hardware e software.': 'First hands-on experience in technical support, equipment maintenance, system and network configuration, and hardware and software troubleshooting.',
    'Suporte técnico': 'Technical support', 'Manutenção': 'Maintenance', 'Redes': 'Networking',
    'Prestei suporte técnico a clientes, fiz manutenção de hardware e participei na configuração de redes locais e na implementação de sistemas operativos.': 'Provided customer technical support, maintained hardware, and helped configure local networks and deploy operating systems.',
    'Atendimento': 'Customer service', 'Diagnóstico': 'Diagnostics', 'Sistemas operativos': 'Operating systems',
    'Reforcei a experiência em apoio ao utilizador, manutenção preventiva e corretiva, diagnóstico de avarias e configuração de redes e sistemas.': 'Further developed user support, preventive and corrective maintenance, fault diagnosis, and network and system configuration experience.',
    'Suporte ao utilizador': 'User support', 'Troubleshooting': 'Troubleshooting', 'Formação concluída': 'Completed education',
    'TeSP em Informática': 'Higher Professional Technical Course in IT', 'Universidade Politécnica de Bragança': 'Polytechnic University of Bragança',
    'Universidade Politécnica de Bragança · Mirandela': 'Polytechnic University of Bragança · Mirandela',
    'Aprofundei desenvolvimento de software, algoritmos e lógica de programação, redes e administração de sistemas. Trabalhei com desenvolvimento web e móvel, programação e ferramentas de controlo de versões.': 'Studied software development, algorithms and programming logic, networking and systems administration. Worked with web and mobile development, programming and version control tools.',
    'Estágio curricular · TeSP': 'Curricular internship · Higher Professional Technical Course',
    'Configurei redes locais, Windows Server (Active Directory, DHCP e GPOs) e Linux (Fedora e Ubuntu).': 'Configured local networks, Windows Server (Active Directory, DHCP and Group Policy) and Linux (Fedora and Ubuntu).',
    'Executei diagnósticos de hardware, implementação de sistemas operativos e suporte técnico.': 'Performed hardware diagnostics, operating system deployment and technical support.',
    'Competências': 'Skills', 'Sistemas & redes': 'Systems & networking', 'Ferramentas': 'Tools',
    'Competências transversais': 'Transferable skills', 'Resolução de problemas · Trabalho em equipa · Comunicação verbal · Diagnóstico técnico': 'Problem-solving · Teamwork · Verbal communication · Technical diagnostics',
    'Idiomas': 'Languages', 'Português': 'Portuguese', 
    'Compreensão oral': 'Listening', 'Leitura': 'Reading', 'Expressão escrita': 'Writing', 'Produção oral': 'Spoken production', 'Interação oral': 'Spoken interaction',
    'Carta de condução': 'Driving licence', 'Categoria B': 'Category B', 'Hardware': 'Hardware', 'Windows / Linux': 'Windows / Linux',
    '15 set. 2021 — 26 jul. 2024': '15 Sep 2021 — 26 Jul 2024', '27 jun. — 22 jul. 2022': '27 Jun — 22 Jul 2022',
    '19 jun. — 28 jul. 2023': '19 Jun — 28 Jul 2023', '03 jun. — 26 jul. 2024': '03 Jun — 26 Jul 2024',
    '15 set. 2024 — 17 jun. 2026': '15 Sep 2024 — 17 Jun 2026', '16 fev. — 29 jun. 2026': '16 Feb — 29 Jun 2026',
    'Web': 'Web',
    'Contacto': 'Contact', 
    'Se tens uma oportunidade, uma pergunta ou queres conversar sobre um projeto, envia-me uma mensagem.': 'If you have an opportunity, a question or would like to discuss a project, send me a message.',
    'Formas de contacto': 'Ways to get in touch', 
    'Localização': 'Location', 'Envia uma mensagem': 'Send a message', 'Mensagem através do portefólio do Pedro': 'Message through Pedro’s portfolio',
    'Nome': 'Name', 'O teu nome': 'Your name', 'Mensagem': 'Message', 'Em que posso ajudar?': 'How can I help?',
    'nome@exemplo.com': 'name@example.com',
    'Enviar mensagem': 'Send message', 'O envio é processado pelo FormSubmit. Também podes escrever diretamente para': 'Messages are sent via FormSubmit. You can also email', 'o meu email': 'me directly',
    'Mensagem através do portefólio do Pedro': 'Message through Pedro’s portfolio',
    "Estou focado no desenvolvimento web e na criação de ferramentas em Rust. Uso IA como ferramenta de trabalho e de automação.": "My focus is web development and building tools in Rust. I use AI as a tool for work and automation.",
    "Ainda não trabalhei numa empresa de programação. O que sei fazer está nos meus projetos pessoais, com o código no GitHub para quem o quiser ver.": "I have not worked at a software company yet. What I can do is in my personal projects, with the code on GitHub for anyone to see.",
    "Fiz também quatro estágios em assistência técnica, a diagnosticar avarias e a dar suporte. No último configurei redes locais, Windows Server e Linux.": "I have also done four internships in technical support, diagnosing faults and giving support. In the last one I set up local networks, Windows Server and Linux.",
    "Percurso académico": "Education", "Estágios": "Internships",
    "Se tens uma oportunidade ou um projeto, fala comigo.": "If you have an opportunity or a project, get in touch.",
    "Focado em desenvolvimento web e em ferramentas em Rust. A frequentar a licenciatura em Informática e Comunicações.": "Focused on web development and on building tools in Rust. Studying for a bachelor’s degree in Informatics and Communications.",
    "Sou programador e técnico de informática, de Chaves. Concluí o TeSP em Informática em 2026 e frequento a licenciatura em Informática e Comunicações, na Universidade Politécnica de Bragança.": "I’m a developer and IT technician from Chaves, Portugal. I completed a Higher Professional Technical Course in IT in 2026 and I’m now studying for a bachelor’s degree in Informatics and Communications at the Polytechnic University of Bragança.",
    "Concluí o TeSP em Informática na Universidade Politécnica de Bragança, onde frequento agora a licenciatura em Informática e Comunicações. A minha formação combina programação, desenvolvimento web e móvel, redes, sistemas operativos e manutenção de hardware.": "I completed a Higher Professional Technical Course in IT at the Polytechnic University of Bragança, where I’m now studying for a bachelor’s degree in Informatics and Communications. My studies combine programming, web and mobile development, networking, operating systems and hardware maintenance.",
    "Formação em curso": "In progress",
    "set. 2026 — jul. 2028 (previsto)": "Sep 2026 — Jul 2028 (expected)",
    "Licenciatura em Informática e Comunicações": "Bachelor’s degree in Informatics and Communications",
    "Universidade Politécnica de Bragança": "Polytechnic University of Bragança",
    "Continuação dos estudos em informática, depois do TeSP.": "Continuing my studies in IT after the Higher Professional Technical Course.",
    "Certificações": "Certifications",
    "Quem sou eu": "About me",
    "Apresentação": "Introduction",
    "Olá, sou o Pedro.": "Hi, I’m Pedro.",
    "Falar comigo": "Get in touch",
    "Ver o percurso": "See my experience",
    'programador e técnico': 'developer & technician', 'Programador e Técnico de Informática': 'Developer and IT Technician',
    'Foco': 'Focus', 'Local': 'Location', 'Telefone': 'Phone', 'Software · Sistemas': 'Software · Systems',
    'Projeto anterior': 'Previous project', 'Projeto seguinte': 'Next project', 'Ver os projetos': 'See the projects', 'Ver todos em lista': 'View all as a list',
    'Projeto em destaque no ecrã do portátil': 'Project shown on the laptop screen',
    'aprender, experimentar, resolver': 'learn, experiment, solve', 'feitos por mim': 'made by me', 'vamos conversar?': 'let’s talk?',
    'Curioso por natureza. Prático por formação.': 'Curious by nature. Practical by training.',
    'anos de percurso em informática': 'years in IT', 'qualificações técnicas': 'technical qualifications', 'estágios curriculares': 'curricular internships',
    'Escola Profissional de Chaves · EQF 4': 'Chaves Vocational School · EQF 4', 'Universidade Politécnica de Bragança · Mirandela · EQF 5': 'Polytechnic University of Bragança · Mirandela · EQF 5',
    'Português (nativo)': 'Portuguese (native)', 'Inglês': 'English', 'Ligações': 'Links'
  };

  // Projetos mostrados no portátil da página inicial
  const projects = [
    {"image": "images/projetos/lume.webp", "title": "Lume", "rows": ["C#", "WPF", ".NET 8"], "summary": "Editor de texto para Windows que abre, guarda e imprime ficheiros TXT e RTF. Inclui o Web Studio, onde se escreve HTML, CSS e JavaScript com pré-visualização ao lado.", "url": "https://github.com/pedro-santos-dev-alt/Lume-Text-Editor"},
    {"image": "images/projetos/cliplite.webp", "title": "ClipLite", "rows": ["Rust", "Win32", "GDI"], "summary": "Aplicação portátil que captura um monitor ou uma janela à escolha. Com F8 guarda os últimos 15, 30 ou 60 segundos, e também grava vídeo contínuo.", "url": "https://github.com/pedro-santos-dev-alt/ClipLite"},
    {"image": "images/projetos/cafe.webp", "title": "Marcação de eventos para um café", "rows": ["React", "TypeScript", "Tailwind CSS"], "summary": "Site para marcar festas e convívios num café com bilhar e setas. No calendário, cada bola de bilhar é um dia livre e cada buraco é um dia ocupado.", "url": "https://github.com/pedro-santos-dev-alt/site-eventos-cafe"},
    {"image": "images/projetos/oficina.webp", "title": "Gestão de stock para loja de reparações", "rows": ["Node.js", "Express", "SQLite"], "summary": "Aplicação para gerir as peças, os clientes, as reparações e a faturação de uma loja. Corre no próprio computador, com Node.js, Express e SQLite, sem depender da internet.", "url": "https://github.com/pedro-santos-dev-alt/gestao-stock-loja-reparacoes"}
  ];

  const originalTitle = document.title;
  let language = (() => {
    try { return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt'; } catch { return 'pt'; }
  })();
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  const languageButton = document.querySelector('.language-toggle');
  const translateValue = (value) => english[value] || value;
  const translatePage = () => {
    const toEnglish = language === 'en';
    document.documentElement.lang = toEnglish ? 'en' : 'pt-PT';
    document.title = toEnglish ? translateValue(originalTitle) : originalTitle;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = walker.nextNode())) {
      const source = textNode.nodeValue;
      const key = source.trim().replace(/\s+/g, ' ');
      if (!key) continue;
      const original = originalTextNodes.get(textNode) || key;
      if (toEnglish && english[original]) {
        originalTextNodes.set(textNode, original);
        const leading = source.match(/^\s*/)?.[0] || '';
        const trailing = source.match(/\s*$/)?.[0] || '';
        textNode.nodeValue = `${leading}${english[original]}${trailing}`;
      } else if (!toEnglish && originalTextNodes.has(textNode)) {
        const leading = source.match(/^\s*/)?.[0] || '';
        const trailing = source.match(/\s*$/)?.[0] || '';
        textNode.nodeValue = `${leading}${originalTextNodes.get(textNode)}${trailing}`;
      }
    }
    document.querySelectorAll('[aria-label]:not(.language-toggle), [title]:not(.language-toggle), [placeholder], [alt], meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach((element) => {
      const attributes = ['aria-label', 'title', 'placeholder', 'alt', 'content'].filter((attribute) => element.hasAttribute(attribute));
      attributes.forEach((attribute) => {
        const originals = originalAttributes.get(element) || {};
        if (toEnglish) {
          const original = originals[attribute] || element.getAttribute(attribute);
          if (english[original]) {
            originalAttributes.set(element, { ...originals, [attribute]: original });
            element.setAttribute(attribute, english[original]);
          }
        } else if (originals[attribute]) element.setAttribute(attribute, originals[attribute]);
      });
    });
    if (languageButton) {
      languageButton.querySelector('.language-flag').src = toEnglish ? 'images/flag-pt.svg' : 'images/flag-uk.svg';
      languageButton.querySelector('.language-code').textContent = toEnglish ? 'PT' : 'EN';
      languageButton.title = toEnglish ? 'Switch to Portuguese' : 'Mudar para inglês';
      languageButton.setAttribute('aria-label', toEnglish ? 'Switch language to Portuguese' : 'Mudar idioma para inglês');
      languageButton.setAttribute('aria-pressed', String(toEnglish));
    }
    document.dispatchEvent(new CustomEvent('languagechange:site'));
  };
  languageButton?.addEventListener('click', () => {
    language = language === 'en' ? 'pt' : 'en';
    try { localStorage.setItem('portfolio-language', language); } catch { /* Storage can be disabled. */ }
    translatePage();
  });

  window.portfolio = { projects, t: (value) => (language === 'en' ? translateValue(value) : value) };
  translatePage();
})();
