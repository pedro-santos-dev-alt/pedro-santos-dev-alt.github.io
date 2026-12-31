(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const english = {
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
    'Pedro Santos, início': 'Pedro Santos, home',
    'Navegação principal': 'Main navigation', 'Retrato de Pedro Teixeira Santos': 'Portrait of Pedro Teixeira Santos',
    'Menu conceptual do GTA V Enhanced Story Trainer com a tecla F7 e opções de jogador, armas, veículos e mundo': 'Concept artwork for the GTA V Enhanced Story Trainer, with the F7 key and player, weapon, vehicle and world options',
    'A estudar e a construir em Chaves, Portugal': 'Studying and building in Chaves, Portugal',
    'Olá, sou o Pedro.': 'Hi, I’m Pedro.', 'Crio soluções digitais': 'I build digital solutions', 'e resolvo problemas técnicos.': 'and solve technical problems.',
    'Estudante de Informática no IPB, com experiência em desenvolvimento de software, sistemas e suporte técnico. Gosto de perceber como as coisas funcionam — e de as fazer funcionar melhor.': 'IT student at IPB with experience in software development, systems and technical support. I enjoy understanding how things work — and making them work better.',
    'Explorar projetos': 'Explore projects', 'Descarregar CV': 'Download CV',
    'Um pouco sobre mim': 'A little about me', 'Curioso por natureza.': 'Curious by nature.', 'Prático por formação.': 'Practical by training.',
    'Estou a frequentar o CTeSP em Informática no Instituto Politécnico de Bragança. A minha formação combina programação, desenvolvimento web e móvel, redes, sistemas operativos e manutenção de hardware.': 'I am completing a Higher Professional Technical Course in IT at the Polytechnic Institute of Bragança. My studies combine programming, web and mobile development, networking, operating systems and hardware maintenance.',
    'Trabalho com C, C#, JavaScript e tecnologias web. Também uso Windows e Linux no dia a dia e integro ferramentas de IA no meu fluxo de trabalho para pesquisar, aprender e iterar com mais eficiência.': 'I work with C, C#, JavaScript and web technologies. I also use Windows and Linux day to day, and incorporate AI tools into my workflow to research, learn and iterate more efficiently.',
    'Ver o meu percurso': 'View my experience', 'Áreas de interesse': 'Areas of interest', 'O que posso fazer': 'What I do',
    'Desenvolvimento': 'Development', 'Aplicações e experiências web com HTML, CSS, JavaScript, C# e C.': 'Applications and web experiences with HTML, CSS, JavaScript, C# and C.',
    'Sistemas e redes': 'Systems and networking', 'Configuração de Windows e Linux, redes locais e infraestrutura informática.': 'Windows and Linux configuration, local networks and IT infrastructure.',
    'Suporte técnico': 'Technical support', 'Diagnóstico, manutenção e resolução de problemas de hardware e software.': 'Hardware and software diagnostics, maintenance and troubleshooting.',
    'Trabalho recente': 'Recent work', 'Projetos em destaque': 'Featured projects', 'Todos os projetos': 'All projects',
    'Trainer para o modo História offline, com menu F7 e opções para jogador, armas, veículos e mundo.': 'An offline Story Mode trainer with an F7 menu and options for the player, weapons, vehicles and world.',
    'Ver projeto': 'View project', 'Vamos conversar?': 'Let’s talk', 'Tens um projeto ou uma oportunidade?': 'Have a project or opportunity?',
    'Entrar em contacto': 'Get in touch', 'Feito com curiosidade e código.': 'Made with curiosity and code.', 'Voltar ao topo': 'Back to top',
    'Feito por mim': 'Made by me', 'Projetos selecionados': 'Selected projects', 'selecionados': 'selected',
    'Trabalhos académicos e pessoais em desenvolvimento web, aplicações e programação.': 'Academic and personal work in web development, applications and programming.',
    'Lista de projetos': 'Project list', 'Filtrar projetos': 'Filter projects', 'Todos': 'All', 'Aplicações': 'Applications',
    'Abrir repositório GTA V Enhanced Story Trainer': 'Open GTA V Enhanced Story Trainer repository',
    'Arte do GTA V Enhanced Story Trainer, mostrando a tecla F7 e o menu de jogador, armas, veículos e mundo': 'GTA V Enhanced Story Trainer artwork showing the F7 key and the player, weapons, vehicles and world menu',
    'Plugin .asi · C++ · ScriptHookV': 'ASI plugin · C++ · ScriptHookV', 'Trainer nativo para o modo História offline, com menu F7 para opções de jogador, armas, veículos e mundo. O menu bloqueia ações quando deteta uma sessão online.': 'A native trainer for GTA V Enhanced Story Mode. The F7 menu provides player, weapon, vehicle and world options, and blocks actions when an online session is detected.',
    'Ver código': 'View code', 'Detalhes': 'Details', 'Abrir repositório': 'Open repository',
    'Abrir repositório Construction Simulator 2022 Save Editor': 'Open Construction Simulator 2022 Save Editor repository',
    'Interface do Construction Simulator 2022 Save Editor, com controlos para perfil, dinheiro, XP e saldo da empresa': 'Construction Simulator 2022 Save Editor interface, with controls for profile, money, XP and company balance',
    'Aplicação desktop · Ferramenta para jogos': 'Desktop application · Game tool',
    'Editor local de saves para gerir perfil, dinheiro pessoal, XP e saldo da empresa. Valida os valores antes de gravar, mantém os ficheiros da empresa sincronizados e cria cópias de segurança .bak.': 'A local save editor for managing profiles, personal money, XP and company balance. It validates values before writing, keeps company files in sync and creates .bak backups.',
    'Validação': 'Validation', 'Backups .bak': '.bak backups', 'Perfis e XP': 'Profiles and XP',
    'Abrir repositório de Gestão de stock': 'Open stock management repository', 'Imagem do sistema de gestão de stock': 'Stock management system image',
    'API · Node.js · PostgreSQL': 'API · Node.js · PostgreSQL', 'Gestão de stock para loja de reparações': 'Repair shop stock management',
    'API REST para gerir stock, clientes e reparações num negócio de assistência técnica. Desenvolvida com Node.js, Express e PostgreSQL.': 'A REST API for managing stock, customers and repairs at a computer repair shop. Built with Node.js, Express and PostgreSQL.',
    'Abrir repositório do editor de texto': 'Open text editor repository', 'Interface gráfica do editor de texto': 'Text editor graphical interface',
    'Aplicação desktop · C#': 'Desktop application · C#', 'Editor de texto': 'Text editor',
    'Editor simples com interface gráfica em Windows Forms e expressões regulares, com suporte para guardar ficheiros TXT e RTF.': 'A simple graphical text editor built with Windows Forms and regular expressions, with support for saving TXT and RTF files.',
    'Abrir repositório RTX Benchmarks': 'Open RTX Benchmarks repository', 'Página do projeto RTX Benchmarks': 'RTX Benchmarks project page',
    'Desenvolvimento web': 'Web development', 'RTX Benchmarks': 'RTX Benchmarks',
    'Website académico para apresentar placas gráficas e comparar o respetivo desempenho através de benchmarks.': 'An academic website presenting graphics cards and comparing their performance through benchmarks.',
    'Placas gráficas': 'Graphics cards', 'Benchmarks': 'Benchmarks',
    'Abrir repositório do projeto C IPB': 'Open C IPB project repository', 'Ecrã do projeto de programação em C para o IPB': 'Screen from the C programming project for IPB',
    'Programação · C': 'Programming · C', 'Projeto C — IPB': 'C Project — IPB',
    'Projeto académico desenvolvido em C para aplicar lógica de programação, algoritmos e fundamentos da linguagem.': 'An academic project developed in C to apply programming logic, algorithms and language fundamentals.',
    'Algoritmos': 'Algorithms', 'Projeto académico': 'Academic project',
    'Abrir repositório do projeto de website para bar': 'Open bar website project repository', 'Página de apresentação do projeto de website para bar': 'Landing page for the bar website project',
    'Web design · Projeto académico': 'Web design · Academic project', 'Website para um bar': 'Website for a bar',
    'Projeto de desenvolvimento web com foco no design de uma página de apresentação para um bar.': 'A web development project focused on designing a landing page for a bar.',
    'Projeto de backend para gerir stock, clientes e reparações numa loja de assistência técnica. A API foi construída com Node.js, Express e PostgreSQL. O repositório contém o código e os detalhes de implementação.': 'A backend project for managing stock, customers and repairs at a computer repair shop. The API was built with Node.js, Express and PostgreSQL. The repository contains the source code and implementation details.',
    'Editor com interface gráfica desenvolvido em C# e Windows Forms. Trabalha com expressões regulares e permite guardar documentos nos formatos TXT e RTF.': 'A graphical text editor built with C# and Windows Forms. It uses regular expressions and can save documents in TXT and RTF formats.',
    'Website académico dedicado à apresentação e comparação de placas gráficas e respetivos benchmarks. Consulta o repositório para ver o projeto completo.': 'An academic website showcasing graphics cards and comparing their benchmark performance. Visit the repository to explore the complete project.',
    'Projeto académico desenvolvido em C para aplicar lógica de programação e algoritmos no contexto do Instituto Politécnico de Bragança.': 'An academic C project applying programming logic and algorithms in the context of the Polytechnic Institute of Bragança.',
    'Projeto de uma unidade curricular de desenvolvimento web, com foco no design de uma página de apresentação para um bar.': 'A web development course project focused on designing a landing page for a bar.',
    'HTML': 'HTML', 'CSS': 'CSS', 'JavaScript': 'JavaScript', 'Web design': 'Web design', 'API REST': 'REST API',
    'Clique para filtrar os projetos': 'Click to filter projects', 'projeto apresentado': 'project shown', 'projetos apresentados': 'projects shown',
    'Fechar detalhes': 'Close details',
    'Aplicação desktop · Save editor': 'Desktop application · Save editor',
    'Percurso · 2021—2026': 'Experience · 2021—2026', 'Aprender.': 'Learn.', 'Experimentar.': 'Experiment.', 'Resolver.': 'Solve.',
    'Da gestão de equipamentos informáticos ao desenvolvimento de aplicações e sistemas: um percurso construído entre formação técnica e experiência real.': 'From IT equipment management to application and systems development: a journey shaped by technical education and hands-on experience.',
    'Falar comigo': 'Contact me', 'Resumo do percurso': 'Experience summary', 'anos de percurso': 'years of experience', 'em informática': 'in IT',
    'qualificações': 'technical', 'técnicas': 'qualifications', 'estágios': 'curricular', 'curriculares': 'internships',
    'Cada etapa acrescentou uma ferramenta': 'Each step added a new tool', 'A minha linha do tempo': 'My timeline',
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
    'Desenvolvi e implementei uma API REST e aplicação web para acompanhar reparações, gerir peças e automatizar faturação, com Node.js, Express, JavaScript e PostgreSQL.': 'Developed and implemented a REST API and web application to track repairs, manage parts and automate invoicing using Node.js, Express, JavaScript and PostgreSQL.',
    'Configurei redes locais, Windows Server (Active Directory, DHCP e GPOs) e Linux (Fedora e Ubuntu).': 'Configured local networks, Windows Server (Active Directory, DHCP and Group Policy) and Linux (Fedora and Ubuntu).',
    'Executei diagnósticos de hardware, implementação de sistemas operativos e suporte técnico.': 'Performed hardware diagnostics, operating system deployment and technical support.',
    'Disponível para conversar': 'Available to talk', 'Vamos fazer algo útil.': 'Let’s build something useful.',
    'Caixa de ferramentas': 'Toolbox', 'Competências': 'Skills', 'Sistemas & redes': 'Systems & networking', 'Ferramentas': 'Tools',
    'Competências transversais': 'Transferable skills', 'Resolução de problemas · Trabalho em equipa · Comunicação verbal · Diagnóstico técnico': 'Problem-solving · Teamwork · Verbal communication · Technical diagnostics',
    'Mais informações': 'More information', 'Idiomas': 'Languages', 'Português': 'Portuguese', 'Nativo': 'Native',
    'Compreensão oral': 'Listening', 'Leitura': 'Reading', 'Expressão escrita': 'Writing', 'Produção oral': 'Spoken production', 'Interação oral': 'Spoken interaction',
    'Carta de condução': 'Driving licence', 'Categoria B': 'Category B', 'Hardware': 'Hardware', 'Windows / Linux': 'Windows / Linux',
    '15 set. 2021 — 26 jul. 2024': '15 Sep 2021 — 26 Jul 2024', '27 jun. — 22 jul. 2022': '27 Jun — 22 Jul 2022',
    '19 jun. — 28 jul. 2023': '19 Jun — 28 Jul 2023', '03 jun. — 26 jul. 2024': '03 Jun — 26 Jul 2024',
    '15 set. 2024 — 17 jun. 2026': '15 Sep 2024 — 17 Jun 2026', '16 fev. — 29 jun. 2026': '16 Feb — 29 Jun 2026',
    'Web': 'Web',
    'Contacto': 'Contact', 'Vamos falar de': 'Let’s talk about', 'ideias.': 'ideas.',
    'Se tens uma oportunidade, uma pergunta ou queres conversar sobre um projeto, envia-me uma mensagem.': 'If you have an opportunity, a question or would like to discuss a project, send me a message.',
    'Formas de contacto': 'Ways to get in touch', 'Encontra-me': 'Find me', 'Estou a um clique de distância.': 'I’m one click away.',
    'Prefiro conversas claras e projetos com espaço para aprender e contribuir.': 'I value clear conversations and projects with room to learn and contribute.',
    'Localização': 'Location', 'Escreve-me': 'Write to me', 'Envia uma mensagem': 'Send a message', 'Mensagem através do portefólio do Pedro': 'Message through Pedro’s portfolio',
    'Nome': 'Name', 'O teu nome': 'Your name', 'Mensagem': 'Message', 'Em que posso ajudar?': 'How can I help?',
    'nome@exemplo.com': 'name@example.com',
    'Enviar mensagem': 'Send message', 'O envio é processado pelo FormSubmit. Também podes escrever diretamente para': 'Messages are sent via FormSubmit. You can also email', 'o meu email': 'me directly',
    'Profile': 'Profile', 'Mensagem através do portefólio do Pedro': 'Message through Pedro’s portfolio',
    'programador e técnico': 'developer & technician', 'Programador e Técnico de Informática': 'Developer and IT Technician',
    'Foco': 'Focus', 'Local': 'Location', 'Telefone': 'Phone', 'Software · Sistemas': 'Software · Systems',
    'Projeto anterior': 'Previous project', 'Projeto seguinte': 'Next project', 'Ver os projetos': 'See the projects', 'Ver todos em lista': 'View all as a list',
    'Projeto em destaque no ecrã do portátil': 'Project shown on the laptop screen',
    'aprender, experimentar, resolver': 'learn, experiment, solve', 'feitos por mim': 'made by me', 'vamos conversar?': 'let’s talk?',
    'Concluí o TeSP em Informática na Universidade Politécnica de Bragança. A minha formação combina programação, desenvolvimento web e móvel, redes, sistemas operativos e manutenção de hardware.': 'I completed a Higher Professional Technical Course in IT at the Polytechnic University of Bragança. My studies combined programming, web and mobile development, networking, operating systems and hardware maintenance.',
    'Curioso por natureza. Prático por formação.': 'Curious by nature. Practical by training.',
    'anos de percurso em informática': 'years in IT', 'qualificações técnicas': 'technical qualifications', 'estágios curriculares': 'curricular internships',
    'Escola Profissional de Chaves · EQF 4': 'Chaves Vocational School · EQF 4', 'Universidade Politécnica de Bragança · Mirandela · EQF 5': 'Polytechnic University of Bragança · Mirandela · EQF 5',
    'Português (nativo)': 'Portuguese (native)', 'Inglês': 'English', 'Fechar': 'Close', 'Ligações': 'Links'
  };

  const filters = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('.project[data-category]');
  const filterStatus = document.querySelector('.filter-status');
  filters.forEach((button) => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let visibleCount = 0;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.setAttribute('aria-pressed', String(selected));
    });
    projectCards.forEach((card) => {
      const isVisible = category === 'all' || card.dataset.category === category;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    if (filterStatus) filterStatus.textContent = language === 'en' ? `${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'} shown.` : `${visibleCount} ${visibleCount === 1 ? 'projeto apresentado' : 'projetos apresentados'}.`;
  }));

  const projects = {
    gtatrainer: { image: 'images/gta5-enhanced-story-trainer.svg', rows: ['C++', 'ScriptHookV', 'ASI plugin'], summary: 'Trainer nativo para o modo História offline, com menu F7 para opções de jogador, armas, veículos e mundo. O menu bloqueia ações quando deteta uma sessão online.', title: 'GTA V Enhanced Story Trainer', kicker: 'Plugin .asi · C++ · ScriptHookV', copy: 'Trainer nativo para o modo História offline do GTA V Enhanced. O menu abre com F7 e reúne opções para jogador, armas, veículos e mundo. As ações são bloqueadas quando o plugin deteta uma sessão online.', tags: ['C++', 'ScriptHookV', 'ASI plugin', 'GitHub Actions'], url: 'https://github.com/pedro-santos-dev-alt/GTA5-Enhanced-Story-Trainer' },
    saveeditor: { image: 'images/save-game-editor-construction-simulator.webp', rows: ['Save files', 'Validação', 'Backups .bak'], summary: 'Editor local de saves para gerir perfil, dinheiro pessoal, XP e saldo da empresa. Valida os valores antes de gravar, mantém os ficheiros da empresa sincronizados e cria cópias de segurança .bak.', title: 'Construction Simulator 2022 Save Editor', kicker: 'Aplicação desktop · Ferramenta para jogos', copy: 'Editor local de saves que permite selecionar um perfil e gerir dinheiro pessoal, XP e saldo da empresa. Valida os valores antes de gravar, mantém dados espelhados da empresa sincronizados e cria cópias de segurança .bak.', tags: ['Save files', 'Perfis e XP', 'Validação', 'Backups .bak'], url: 'https://github.com/pedro-santos-dev-alt/Save-Game-Editor-Construction-Simulator.git' },
    stock: { image: 'images/gestao-stocks.webp', rows: ['Node.js', 'Express', 'PostgreSQL'], summary: 'API REST para gerir stock, clientes e reparações num negócio de assistência técnica. Desenvolvida com Node.js, Express e PostgreSQL.', title: 'Gestão de stock para loja de reparações', kicker: 'API REST · Node.js · PostgreSQL', copy: 'Projeto de backend para gerir stock, clientes e reparações numa loja de assistência técnica. A API foi construída com Node.js, Express e PostgreSQL. O repositório contém o código e os detalhes de implementação.', tags: ['Node.js', 'Express', 'PostgreSQL', 'API REST'], url: 'https://github.com/pedro-santos-dev-alt/gestao-stock-loja-reparacoes' },
    editor: { image: 'images/txt-editor.webp', rows: ['C#', 'Windows Forms', 'Regex'], summary: 'Editor simples com interface gráfica em Windows Forms e expressões regulares, com suporte para guardar ficheiros TXT e RTF.', title: 'Editor de texto', kicker: 'Aplicação desktop · C#', copy: 'Editor com interface gráfica desenvolvido em C# e Windows Forms. Trabalha com expressões regulares e permite guardar documentos nos formatos TXT e RTF.', tags: ['C#', 'Windows Forms', 'Regex', 'TXT / RTF'], url: 'https://github.com/pedro-santos-dev-alt/POO-PJ-TXT-Editor' },
    benchmarks: { image: 'images/RTX-Benchmarks.webp', rows: ['HTML', 'CSS', 'JavaScript'], summary: 'Website académico para apresentar placas gráficas e comparar o respetivo desempenho através de benchmarks.', title: 'RTX Benchmarks', kicker: 'Desenvolvimento web', copy: 'Website académico dedicado à apresentação e comparação de placas gráficas e respetivos benchmarks. Consulta o repositório para ver o projeto completo.', tags: ['Web', 'Placas gráficas', 'Benchmarks'], url: 'https://github.com/pedro-santos-dev-alt/RTX-BENCHMARKS' },
    cproject: { image: 'images/c-ipb.webp', rows: ['C', 'Algoritmos'], summary: 'Projeto académico desenvolvido em C para aplicar lógica de programação, algoritmos e fundamentos da linguagem.', title: 'Projeto C — IPB', kicker: 'Programação · C', copy: 'Projeto académico desenvolvido em C para aplicar lógica de programação e algoritmos no contexto do Instituto Politécnico de Bragança.', tags: ['C', 'Algoritmos', 'Projeto académico'], url: 'https://github.com/pedro-santos-dev-alt/C-Ipb-Project' },
    bar: { image: 'images/projetp-DWEBII.webp', rows: ['HTML', 'CSS', 'Web design'], summary: 'Projeto de desenvolvimento web com foco no design de uma página de apresentação para um bar.', title: 'Website para um bar', kicker: 'Desenvolvimento web · Projeto académico', copy: 'Projeto de uma unidade curricular de desenvolvimento web, com foco no design de uma página de apresentação para um bar.', tags: ['HTML', 'CSS', 'Web design'], url: 'https://github.com/pedro-santos-dev-alt/Projeto-DWEBII' }
  };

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
    const categoryNames = toEnglish ? { all: 'projects', web: 'web projects', apps: 'applications' } : { all: 'projetos', web: 'projetos web', apps: 'aplicações' };
    filters.forEach((button) => {
      const name = categoryNames[button.dataset.filter];
      if (name) button.setAttribute('aria-label', `${toEnglish ? 'Filter' : 'Filtrar'} ${name}`);
    });
    const activeFilter = document.querySelector('[data-filter][aria-pressed="true"]');
    if (activeFilter && filterStatus?.textContent.trim()) {
      const count = [...projectCards].filter((card) => !card.hidden).length;
      filterStatus.textContent = toEnglish ? `${count} ${count === 1 ? 'project' : 'projects'} shown.` : `${count} ${count === 1 ? 'projeto apresentado' : 'projetos apresentados'}.`;
    }
    document.dispatchEvent(new CustomEvent('languagechange:site'));
  };
  languageButton?.addEventListener('click', () => {
    language = language === 'en' ? 'pt' : 'en';
    try { localStorage.setItem('portfolio-language', language); } catch { /* Storage can be disabled. */ }
    translatePage();
  });

  const dialog = document.querySelector('.project-dialog');
  if (dialog) {
    const closeButton = dialog.querySelector('.dialog-close');
    const tagContainer = dialog.querySelector('[data-dialog-tags]');
    document.querySelectorAll('[data-project]').forEach((button) => button.addEventListener('click', () => {
      const project = projects[button.dataset.project];
      if (!project) return;
      dialog.querySelector('[data-dialog-title]').textContent = language === 'en' ? translateValue(project.title) : project.title;
      dialog.querySelector('[data-dialog-kicker]').textContent = language === 'en' ? translateValue(project.kicker) : project.kicker;
      dialog.querySelector('[data-dialog-copy]').textContent = language === 'en' ? translateValue(project.copy) : project.copy;
      dialog.querySelector('[data-dialog-link]').href = project.url;
      tagContainer.replaceChildren(...project.tags.map((tag) => {
        const element = document.createElement('li');
        element.textContent = language === 'en' ? translateValue(tag) : tag;
        return element;
      }));
      dialog.showModal();
      closeButton.focus();
    }));
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
  window.portfolio = { projects: Object.values(projects), t: (value) => (language === 'en' ? translateValue(value) : value) };
  translatePage();
})();
