/* ==========================================================================
   Project Technical Case Studies Data
   Single source of truth for the interactive Project Case Study Modal
   (Personal / Open-Source Projects + Corporate Enterprise Systems @ FX Sistemas)
   ========================================================================== */

window.PORTFOLIO_PROJECTS = {
    /* ----------------------------------------------------------------------
       CORPORATE ENTERPRISE SYSTEMS — FX SISTEMAS (Proprietary / Confidential)
       Strictly architectural & engineering overview — zero sensitive client data
       ---------------------------------------------------------------------- */
    'fx-compras': {
        title: 'FX Compras — Gestão de Compras, Suprimentos & Financeiro B2B',
        tagline: 'Plataforma SaaS Corporativa Multi-Tenant (Database-per-Tenant) • Desenvolvida na FX Sistemas',
        badge: 'Projeto Corporativo • FX Sistemas',
        isCorporate: true,
        isOffline: false,
        image: './images/projeto_fx_compras.svg',
        meta: [
            { icon: 'fa-building', label: 'Empresa', value: 'FX Sistemas' },
            { icon: 'fa-code', label: 'Atuação', value: 'Desenvolvedor Full-Stack' },
            { icon: 'fa-database', label: 'Arquitetura', value: 'SaaS Multi-Tenant Isolado' }
        ],
        description:
            'Plataforma SaaS B2B de ponta a ponta arquitetada para centralizar e governar toda a esteira de suprimentos e operações financeiras corporativas — cobrindo desde requisições internas por centro de custo e equalização automática de cotações até conferência física com leitura de NF-e, contas a pagar, cartões corporativos e conciliação bancária.',
        highlights: [
            'Arquitetura SaaS Multi-Tenant com isolamento físico de banco MySQL por empresa cliente (Database-per-Tenant), painel Master de provisionamento e roteamento dinâmico por subdomínio',
            'Esteira completa de suprimentos: requisições por setor/filial, tomada de preços simultânea, mapa comparativo com equalização financeira, alçadas de aprovação configuráveis e emissão de pedidos em PDF',
            'Módulo financeiro integrado com Contas a Pagar, contratos recorrentes, faturas de cartão corporativo, importação de extratos bancários OFX, remessa/retorno CNAB 240 e trava de período conciliado',
            'Processamento automatizado de documentos fiscais (leitura de XML de NF-e e extração de DANFE em PDF) além de importação e exportação estruturada de planilhas corporativas (ExcelJS / XLSX)',
            'Governança de acesso granular (RBAC), autenticação segura via JWT em cookies HttpOnly, validação estrita de contratos com Zod e trilha de auditoria automática estendida no Prisma ORM',
            'Armazenamento privado em nuvem compatível com S3 via URLs assinadas, dashboards gerenciais interativos com Recharts e suíte de testes focada nas regras críticas de negócio'
        ],
        tech: [
            'Next.js 16',
            'React 19',
            'TypeScript',
            'Prisma ORM',
            'MySQL',
            'Multi-Tenant',
            'TailwindCSS',
            'Zod',
            'Zustand',
            'Recharts',
            'S3 / R2 Storage',
            'NF-e / OFX / CNAB 240',
            'jsPDF & ExcelJS'
        ],
        corporateNotice:
            'Sistema corporativo de propriedade intelectual da FX Sistemas, desenvolvido por mim como Desenvolvedor Full-Stack. Código-fonte, ambientes e informações de clientes são privados — apresentando apenas a visão técnica e arquitetural aplicada.'
    },

    'fx-imoveis': {
        title: 'FX Imóveis — Ecossistema SaaS de Gestão Imobiliária & Vitrine White-Label',
        tagline: 'Monorepo Multi-Tenant com CRM Kanban, Vistorias Mobile-First e Integração Fiscal • FX Sistemas',
        badge: 'Projeto Corporativo • FX Sistemas',
        isCorporate: true,
        isOffline: false,
        image: './images/projeto_fx_imoveis.svg',
        meta: [
            { icon: 'fa-building', label: 'Empresa', value: 'FX Sistemas' },
            { icon: 'fa-code', label: 'Atuação', value: 'Desenvolvedor Full-Stack' },
            { icon: 'fa-cubes', label: 'Arquitetura', value: 'Monorepo • DB-per-Tenant' }
        ],
        description:
            'Ecossistema completo de gestão imobiliária estruturado em monorepo modular, integrando carteira de imóveis, CRM comercial em Kanban drag-and-drop, gestão contratual completa, agenda operacional de visitas, vistorias mobile-first com laudos PDF, emissão fiscal eletrônica e geração automática de vitrine pública white-label para cada imobiliária.',
        highlights: [
            'Arquitetura Monorepo com workspaces especializados (camada Web, schemas Prisma Master e Tenant, pacotes de UI e utilitários compartilhados) e isolamento físico de banco MySQL por imobiliária',
            'Vitrine pública white-label renderizada dinamicamente por subdomínio com tematização customizável, busca avançada por características/cômodos e captação de leads protegida contra bots',
            'CRM Comercial com funil Kanban interativo (drag-and-drop), visão 360° do cliente, gestão de corretores, histórico temporal de interações e agenda inteligente de visitas',
            'Módulo de Vistorias projetado mobile-first para uso em campo: checklist estruturado por ambiente, upload otimizado de mídia no Cloudflare R2 (Sharp + URLs assinadas) e emissão de laudo PDF',
            'Gestão contratual ponta a ponta (wizard de contratos, modelos dinâmicos, índices de reajuste, ocorrências, rescisões e financeiro) aliada à integração fiscal eletrônica (NFS-e / NF-e com assinatura digital XML)',
            'Segurança corporativa aplicada em Server Actions com RBAC, proteção CSRF, rate limiting, sanitização contra XSS (DOMPurify), logs de auditoria e testes automatizados de regras críticas'
        ],
        tech: [
            'Next.js 16',
            'React 19',
            'TypeScript',
            'Monorepo',
            'Prisma ORM',
            'MySQL',
            'TailwindCSS 4',
            'Cloudflare R2',
            'Kanban DnD',
            'NFS-e / Assinatura XML',
            'Sharp',
            'Framer Motion'
        ],
        corporateNotice:
            'Sistema corporativo de propriedade intelectual da FX Sistemas, desenvolvido por mim como Desenvolvedor Full-Stack. Código-fonte, ambientes e informações de clientes são privados — apresentando apenas a visão técnica e arquitetural aplicada.'
    },

    'fx-ouvidoria': {
        title: 'FX Ouvidoria — Plataforma Corporativa de Canal de Ética & Compliance',
        tagline: 'Arquitetura 3 Camadas • Anonimato By-Design, LGPD, Triagem IA & Selo SHA-256 • FX Sistemas',
        badge: 'Projeto Corporativo • FX Sistemas',
        isCorporate: true,
        isOffline: false,
        image: './images/projeto_fx_ouvidoria.svg',
        meta: [
            { icon: 'fa-building', label: 'Empresa', value: 'FX Sistemas' },
            { icon: 'fa-code', label: 'Atuação', value: 'Desenvolvedor Full-Stack' },
            { icon: 'fa-shield-alt', label: 'Foco', value: 'Compliance, LGPD & Segurança' }
        ],
        description:
            'Plataforma corporativa multi-tenant de Canal de Ética, Ouvidoria e Gestão de Denúncias desenvolvida em conformidade com LGPD, Lei 14.457/2022, NR-01 e ISO 37002. Estruturada em três camadas independentes — Painel Master SaaS, Coletor Público White-Label e Sistema de Controle investigativo — com foco rigoroso em sigilo, integridade probatória e governança.',
        highlights: [
            'Arquitetura multi-tenant em 3 camadas (Painel Master, Coletor White-Label com suporte a domínio próprio e Painel de Controle) com banco MySQL dedicado e segregação criptográfica entre tokens Master e Tenant',
            'Privacidade e anonimato real by-design: pipeline de sanitização que remove metadados EXIF/GPS de imagens (Sharp), limpa metadados de PDFs, SVGs e vídeos MP4 e bloqueia executáveis ou arquivos disfarçados',
            'Acessibilidade e inteligência na apuração: registro por texto ou gravação direta de voz no navegador com transcrição assistida por IA e motor de triagem inteligente de risco, prioridade e SLA',
            'Acompanhamento bidirecional seguro por protocolo: PIN secreto criptografado para relatos anônimos ou código OTP por e-mail para relatos identificados, além de login 2FA e proteção anti-bot com lockout progressivo',
            'Geração vetorial de documentos PDF com selo de integridade criptográfica SHA-256 (comprovantes com QR Code, cartazes A4 para impressão, dossiês investigativos e relatórios executivos)',
            'Proxy privado autenticado para anexos e áudios no Cloudflare R2 (nenhuma evidência em URL pública), controle RBAC (incluindo perfil somente-leitura para comitês) e suíte automatizada de testes de segurança e compliance'
        ],
        tech: [
            'Next.js 16',
            'React 19',
            'TypeScript',
            'Prisma ORM',
            'MySQL',
            'TailwindCSS 4',
            'JWT HS256 & 2FA',
            'Cloudflare R2',
            'Sharp (Strip EXIF)',
            'SHA-256 & jsPDF',
            'Triagem IA & Áudio',
            'LGPD / ISO 37002'
        ],
        corporateNotice:
            'Sistema corporativo de propriedade intelectual da FX Sistemas, desenvolvido por mim como Desenvolvedor Full-Stack. Código-fonte, ambientes e informações de clientes são privados — apresentando apenas a visão técnica e arquitetural aplicada.'
    },

    /* ----------------------------------------------------------------------
       PERSONAL FLAGSHIP, OPEN-SOURCE & TECHNICAL ARCHIVE PROJECTS
       ---------------------------------------------------------------------- */
    kyunfi: {
        title: 'Kyunfi — Gestão Financeira Pessoal de Alta Precisão',
        tagline: '"Seu dinheiro. Seu controle. Seu rumo." • Plataforma SaaS & PWA Full-Stack',
        badge: 'Destaque Principal • SaaS Financeiro',
        isOffline: false,
        image: './images/projeto_kyunfi.webp',
        description:
            'Plataforma completa, moderna e segura para controle financeiro pessoal, projetada com precisão matemática estrita para responder em tempo real quanto o usuário realmente pode gastar hoje ("Safe to Spend / Disponível Livre") sem comprometer faturas futuras, despesas recorrentes ou reservas blindadas.',
        highlights: [
            'Motor matemático de alta precisão com Decimal.js e DECIMAL(15,2) no MySQL (zero erros de ponto flutuante)',
            'Algoritmo exclusivo de Disponível Livre: desconta faturas abertas, despesas fixas de 30 dias e metas ativas',
            'Transações ACID atômicas (Sequelize + MySQL) com rollback automático para transferências, faturas e estornos',
            'Isolamento absoluto de usuário (Zero IDOR), autenticação JWT HttpOnly, Bcrypt (12 rounds) e 2FA TOTP nativo',
            'Projeção de fluxo de caixa preditivo a 90 dias, importação OFX, scanner inteligente, bot Telegram e Web Push',
            'Arquitetura limpa em camadas (App Router, Server Actions, Services, Repositories, Zod Schemas e Vitest)'
        ],
        tech: [
            'Next.js 16',
            'React 19',
            'TypeScript Strict',
            'MySQL',
            'Sequelize ORM',
            'Decimal.js',
            'Zod',
            'TailwindCSS',
            '2FA / JWT',
            'PWA & Web Push',
            'Vitest'
        ],
        demoUrl: 'https://kyunfi.com.br',
        demoLabel: 'Acessar Plataforma'
    },

    sitelens: {
        title: 'SiteLens Pro — Auditoria Inteligente de Sites',
        tagline: 'Diagnóstico técnico em tempo real de Performance, SEO e Segurança',
        badge: 'Ferramenta para Desenvolvedores • Online',
        isOffline: false,
        image: './images/projeto_sitelens.webp',
        description:
            'Plataforma moderna para auditoria técnica instantânea de qualquer URL pública, inspecionando Segurança HTTP, Core Web Vitals, SEO Técnico, Acessibilidade WCAG 2.1 e Stack Tecnológica com plano de ação prioritário.',
        highlights: [
            'Varredura em tempo real de headers de segurança HTTP (CSP, HSTS, X-Frame-Options, Referrer-Policy)',
            'Análise detalhada de SEO técnico, metatags, Open Graph, canonical e estrutura semântica',
            'Métricas de performance, Core Web Vitals e auditoria de acessibilidade WCAG 2.1',
            'Comparador de domínios e geração de diagnóstico técnico acionável'
        ],
        tech: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'API REST', 'Web Vitals'],
        demoUrl: 'https://site-lens-pro.vercel.app/',
        demoLabel: 'Ver Demo ao Vivo'
    },

    musicgallery: {
        title: 'Music Gallery — Galeria Full-Stack de Covers Musicais',
        tagline: 'Catálogo interativo integrado à YouTube API e PostgreSQL',
        badge: 'Aplicação Web Full-Stack • Online',
        isOffline: false,
        image: './images/projeto_musicgallery.webp',
        description:
            'Aplicação web full-stack criada para organizar, categorizar e reproduzir covers musicais com experiência imersiva, combinando front-end reativo em React, back-end Node.js e integração direta com a API do YouTube.',
        highlights: [
            'Integração com YouTube Data API para metadados, thumbnails e player otimizado',
            'Modelagem relacional em PostgreSQL com categorização por gênero, instrumento e artista',
            'API REST em Node.js com paginação e filtragem rápida de faixas',
            'Interface responsiva otimizada para navegação fluida em desktop e mobile'
        ],
        tech: ['React', 'Node.js', 'YouTube API', 'PostgreSQL', 'REST API'],
        demoUrl: 'https://musicgallery.vercel.app',
        demoLabel: 'Ver Demo ao Vivo'
    },

    firebird: {
        title: 'Gerenciador Firebird — Suite Desktop de Administração',
        tagline: 'Automação de backups, manutenção e diagnóstico de bancos Firebird SQL',
        badge: 'Aplicação Desktop Windows',
        isOffline: false,
        image: './images/projeto_gerenciadorfirebird.webp',
        description:
            'Software desktop desenvolvido em Python com interface gráfica moderna para simplificar a administração, rotinas de backup/restore, validação de integridade e manutenção de bancos de dados Firebird SQL.',
        highlights: [
            'Execução automatizada de gbak (Backup & Restore) com logs detalhados em tempo real',
            'Verificação e reparo de integridade (gfix) sem necessidade de linha de comando manual',
            'Persistência de perfis de conexão em JSON e fluxo ágil para administradores e equipes de suporte',
            'Empacotado com instalador executável (.exe) pronto para ambientes corporativos Windows'
        ],
        tech: ['Python', 'Tkinter GUI', 'Firebird SQL', 'JSON', 'Windows Installer'],
        demoUrl: 'https://github.com/MMaffi/gerenciador_firebird/releases/latest/download/GerenciadorFirebird_Installer.exe',
        demoLabel: 'Baixar Instalador .exe',
        repoUrl: 'https://github.com/MMaffi/gerenciador_firebird'
    },

    lembrei: {
        title: 'Lembrei — Sistema Inteligente de Lembretes & PWA',
        tagline: 'Arquitetura PWA com Web Push Notifications automáticas em background',
        badge: 'Case Técnico • Ambiente Offline',
        isOffline: true,
        image: './images/projeto_lembrei.webp',
        description:
            'Aplicação Web Progressiva (PWA) projetada com Next.js e TypeScript para gerenciamento inteligente de lembretes, tarefas e rotinas recorrentes, utilizando Service Workers e Web Push API para entrega confiável de alertas mesmo com o navegador fechado.',
        highlights: [
            'Arquitetura de Push Notifications via Web Push API com chaves VAPID e Service Workers ativos em background',
            'Manifesto PWA completo para instalação nativa em Android, iOS, Windows e macOS com cache estratégico',
            'Motor de agendamento para lembretes únicos e recorrentes com níveis de prioridade e ação direta na notificação',
            'Componentização modular em React + TypeScript Strict com foco em baixa latência e acessibilidade'
        ],
        tech: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'PWA', 'Service Workers', 'Web Push API'],
        offlineNotice: 'Projeto descontinuado / ambiente offline — documentação técnica mantida como estudo de arquitetura.'
    },

    meubar: {
        title: 'Meu Bar — Biblioteca Digital & Catálogo de Destilados',
        tagline: 'Arquitetura editorial interativa com modelagem sensorial e comparativo',
        badge: 'Case Técnico • Ambiente Offline',
        isOffline: true,
        image: './images/projeto_meubar.webp',
        description:
            'Plataforma web desenvolvida com Next.js, TypeScript e TailwindCSS para catalogação e exploração de bebidas e destilados, combinando modelagem estruturada de perfis sensoriais, notas de degustação e um comparador interativo de rótulos ("Duelo de Garrafas").',
        highlights: [
            'Motor comparativo interativo ("Duelo de Garrafas") com estado tipado para análise lado a lado de atributos e notas',
            'Modelagem de dados sensoriais cobrindo aromas, paladar, finalização, envelhecimento e harmonizações',
            'Pipeline de busca e filtros multicritério instantâneos por categoria, origem, especiarias e faixa de valor',
            'Interface editorial responsiva em Dark Mode com otimização de assets e renderização via API REST'
        ],
        tech: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'API REST'],
        offlineNotice: 'Projeto descontinuado / ambiente offline — documentação técnica mantida como estudo de arquitetura.'
    }
};
