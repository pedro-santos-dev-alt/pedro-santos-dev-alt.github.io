(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const english = {
    "Plugin para jogo": "Game plugin",
    "Em desenvolvimento": "In development",
    "Aplicação desktop": "Desktop application",
    "Aplicação web e API": "Web application and API",
    "Website académico": "Academic website",
    "Programa de consola": "Console program",
    "Gestão de biblioteca em C": "Library management in C",
    "Tecla F10 roxa e iluminada numa avenida de arranha-céus ao pôr do sol": "Glowing purple F10 key on an avenue of skyscrapers at sunset",
    "Disquete roxa com a etiqueta .bak ao lado de uma grua que levanta uma moeda de XP": "Purple floppy disk labelled .bak next to a crane lifting an XP coin",
    "Estante com caixas de peças, uma delas a laranja a avisar stock baixo, e um telemóvel aberto na bancada": "Shelves of part boxes, one glowing orange for low stock, and an open phone on the workbench",
    "Placa gráfica com três ventoinhas iluminadas à frente de quatro colunas de FPS": "Graphics card with three glowing fans in front of four FPS columns",
    "Dois cocktails num balcão de madeira, com azulejo aos quadrados e o néon Memórias ao fundo": "Two cocktails on a wooden bar, with chequered tiles and the Memórias neon sign behind",
    "Folha com linhas de texto e uma lupa sobre uma palavra destacada": "Page of text with a magnifying glass over a highlighted word",
    "Livros numa prateleira entre duas chavetas douradas, com um livro aberto e um cartão de leitor": "Books on a shelf between two golden curly braces, with an open book and a reader card",
    "Trainer para o modo História do GTA V Enhanced, com um menu que abre com F10 e opções para jogador, armas, veículos e mundo. Ainda falta confirmar o funcionamento dentro do jogo.": "A trainer for GTA V Enhanced Story Mode, with a menu that opens with F10 and options for the player, weapons, vehicles and world. It still needs to be confirmed working in the game.",
    "Editor de saves em Python que altera o dinheiro pessoal, o XP e o saldo da empresa diretamente nos ficheiros do jogo.": "A save editor written in Python that changes personal money, XP and company balance directly in the game files.",
    "Aplicação para uma loja de assistência técnica gerir peças, clientes e reparações. A API foi feita com Node.js, Express e PostgreSQL.": "An application for a repair shop to manage parts, customers and repairs. The API was built with Node.js, Express and PostgreSQL.",
    "Website que compara quatro placas gráficas RTX em Cyberpunk 2077, Indiana Jones e Alan Wake 2.": "A website comparing four RTX graphics cards in Cyberpunk 2077, Indiana Jones and Alan Wake 2.",
    "Website do bar Memórias no Mercado, com galeria, página sobre o espaço e um menu que vem de uma base de dados MySQL.": "The website of the bar Memórias no Mercado, with a gallery, an about page and a menu loaded from a MySQL database.",
    "Editor de texto para Windows feito em C# com Windows Forms, que abre, guarda e imprime ficheiros TXT e RTF.": "A text editor for Windows built in C# with Windows Forms, which opens, saves and prints TXT and RTF files.",
    "Projeto académico do IPB: um programa de consola em C para gerir os livros, os leitores e os empréstimos de uma biblioteca.": "An academic project for IPB: a console program in C to manage a library’s books, readers and loans.",
    "Bloqueia as ações quando deteta uma sessão online": "Blocks its actions when it detects an online session",
    "Três variantes: ScriptHookV, ReShade e RAGE Plugin Hook": "Three variants: ScriptHookV, ReShade and RAGE Plugin Hook",
    "Cria uma cópia .bak antes de gravar": "Creates a .bak copy before saving",
    "Valida os valores e mantém iguais os dois ficheiros da empresa": "Validates values and keeps both company files in sync",
    "Desconta a peça ao stock quando a reparação é concluída": "Takes the part out of stock when a repair is completed",
    "Mostra o total faturado com IVA e avisa quando há pouco stock": "Shows the total invoiced with VAT and warns when stock is low",
    "Gráficos de FPS médios, 1% mais baixos e consumo": "Charts of average FPS, 1% lows and power draw",
    "Página de notícias recolhidas com um servidor Node.js": "News page collected by a Node.js server",
    "Início de sessão e perfil de utilizador": "Login and user profile",
    "Gestão do menu reservada ao administrador": "Menu management for administrators only",
    "Localiza e substitui texto com expressões regulares": "Finds and replaces text with regular expressions",
    "Tipo e tamanho de letra, negrito e itálico": "Font, size, bold and italic",
    "Regista empréstimos e devoluções": "Records loans and returns",
    "Guarda os dados em ficheiros de texto e mostra relatórios": "Stores data in text files and shows reports",
    "Ficheiros de texto": "Text files",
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
    "Projetos por linguagem": "Projects by language",
    "Captura real do projeto": "Real screenshot of the project",
    "Ver captura real": "Show real screenshot",
    "Ver ilustração": "Show illustration",
    "out. 2026": "Oct 2026",
    "mar. 2026": "Mar 2026",
    "mar. 2025 a mai. 2026": "Mar 2025 to May 2026",
    "mai. 2026": "May 2026",
    "mai. a jun. 2025": "May to Jun 2025",
    "dez. 2024 a jan. 2025": "Dec 2024 to Jan 2025",
    "dez. 2024": "Dec 2024",
    "jan. 2025": "Jan 2025",
    "fev. 2025": "Feb 2025",
    "mar. 2025": "Mar 2025",
    "abr. 2025": "Apr 2025",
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

  // Projetos mostrados no portátil da página inicial
  const projects = [
    {"image": "images/projetos/gta.webp", "title": "GTA V Enhanced Story Trainer", "rows": ["C++", "C#", "ScriptHookV"], "summary": "Trainer para o modo História do GTA V Enhanced, com um menu que abre com F10 e opções para jogador, armas, veículos e mundo. Ainda falta confirmar o funcionamento dentro do jogo.", "url": "https://github.com/pedro-santos-dev-alt/GTA5-Enhanced-Story-Trainer"},
    {"image": "images/projetos/save.webp", "title": "Construction Simulator 2022 Save Editor", "rows": ["Python", "Tkinter", "Backups .bak"], "summary": "Editor de saves em Python que altera o dinheiro pessoal, o XP e o saldo da empresa diretamente nos ficheiros do jogo.", "url": "https://github.com/pedro-santos-dev-alt/Save-Game-Editor-Construction-Simulator"},
    {"image": "images/projetos/stock.webp", "title": "Gestão de stock para loja de reparações", "rows": ["Node.js", "Express", "PostgreSQL"], "summary": "Aplicação para uma loja de assistência técnica gerir peças, clientes e reparações. A API foi feita com Node.js, Express e PostgreSQL.", "url": "https://github.com/pedro-santos-dev-alt/gestao-stock-loja-reparacoes"},
    {"image": "images/projetos/rtx.webp", "title": "RTX Benchmarks", "rows": ["HTML", "CSS", "JavaScript"], "summary": "Website que compara quatro placas gráficas RTX em Cyberpunk 2077, Indiana Jones e Alan Wake 2.", "url": "https://github.com/pedro-santos-dev-alt/RTX-BENCHMARKS"},
    {"image": "images/projetos/bar.webp", "title": "Website para um bar", "rows": ["PHP", "MySQL", "CSS"], "summary": "Website do bar Memórias no Mercado, com galeria, página sobre o espaço e um menu que vem de uma base de dados MySQL.", "url": "https://github.com/pedro-santos-dev-alt/projeto-dwebii"},
    {"image": "images/projetos/texto.webp", "title": "Editor de texto", "rows": ["C#", "Windows Forms", "Regex"], "summary": "Editor de texto para Windows feito em C# com Windows Forms, que abre, guarda e imprime ficheiros TXT e RTF.", "url": "https://github.com/pedro-santos-dev-alt/POO-PJ-TXT-Editor"},
    {"image": "images/projetos/livros.webp", "title": "Gestão de biblioteca em C", "rows": ["C", "Ficheiros de texto"], "summary": "Projeto académico do IPB: um programa de consola em C para gerir os livros, os leitores e os empréstimos de uma biblioteca.", "url": "https://github.com/pedro-santos-dev-alt/C-Ipb-Project"}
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
