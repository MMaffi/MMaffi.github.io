/* ==========================================================================
   Project Technical Case Studies Data (Bilingual: PT-BR & EN-US)
   Single source of truth for the interactive Project Case Study Modal
   ========================================================================== */

window.PORTFOLIO_PROJECTS = {
    /* ----------------------------------------------------------------------
       CORPORATE ENTERPRISE SYSTEMS — FX SISTEMAS (Proprietary / Confidential)
       Strictly architectural & engineering overview — zero sensitive client data
       ---------------------------------------------------------------------- */
    'fx-compras': {
        isCorporate: true,
        isOffline: false,
        section: 'experience',
        image: './images/projeto_fx_compras.svg',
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
        pt: {
            title: 'FX Compras — Gestão de Compras, Suprimentos & Financeiro B2B',
            tagline: 'Plataforma SaaS Corporativa Multi-Tenant (Database-per-Tenant) • Desenvolvida na FX Sistemas',
            badge: 'Projeto Corporativo • FX Sistemas',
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
            corporateNotice:
                'Sistema corporativo de propriedade intelectual da FX Sistemas, desenvolvido por mim como Desenvolvedor Full-Stack. Código-fonte, ambientes e informações de clientes são privados — apresentando apenas a visão técnica e arquitetural aplicada.'
        },
        en: {
            title: 'FX Compras — B2B Procurement, Quotations & Finance Platform',
            tagline: 'Corporate Multi-Tenant SaaS (Database-per-Tenant) • Engineered at FX Sistemas',
            badge: 'Corporate Project • FX Sistemas',
            meta: [
                { icon: 'fa-building', label: 'Company', value: 'FX Sistemas' },
                { icon: 'fa-code', label: 'Role', value: 'Full-Stack Developer' },
                { icon: 'fa-database', label: 'Architecture', value: 'Isolated Multi-Tenant SaaS' }
            ],
            description:
                'End-to-end B2B SaaS platform engineered to centralize and govern corporate procurement and financial workflows — spanning cost-center requisitions, automated bid equalization, blind receiving with NF-e XML parsing, accounts payable, corporate credit cards, and bank reconciliation.',
            highlights: [
                'Multi-Tenant SaaS architecture with physical MySQL database isolation per customer (Database-per-Tenant), Master provisioning console, and dynamic subdomain resolution',
                'Complete procurement pipeline: departmental requisitions, simultaneous supplier quoting, comparative bid matrix with automatic equalization, approval thresholds, and official PDF purchase orders',
                'Integrated finance module featuring Accounts Payable, recurring contracts, corporate card statements, OFX bank statement parsing, CNAB 240 remittance/return flows, and reconciliation period locking',
                'Automated fiscal document processing (NF-e XML parsing and PDF DANFE extraction) alongside structured corporate spreadsheet import/export (ExcelJS / XLSX)',
                'Granular RBAC permissions, secure HttpOnly JWT authentication, strict Zod schema validation, and automatic audit logging via Prisma ORM client extensions',
                'Private S3-compatible object storage using pre-signed URLs, interactive Recharts dashboards, and automated tests covering mission-critical financial rules'
            ],
            corporateNotice:
                'Proprietary enterprise software owned by FX Sistemas, developed by me as a Full-Stack Developer. Source code, environments, and client records are confidential — showcasing strictly the applied architecture and engineering scope.'
        }
    },

    'fx-imoveis': {
        isCorporate: true,
        isOffline: false,
        section: 'experience',
        image: './images/projeto_fx_imoveis.svg',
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
            'NFS-e / XML Signer',
            'Sharp',
            'Framer Motion'
        ],
        pt: {
            title: 'FX Imóveis — Ecossistema SaaS de Gestão Imobiliária & Vitrine White-Label',
            tagline: 'Monorepo Multi-Tenant com CRM Kanban, Vistorias Mobile-First e Integração Fiscal • FX Sistemas',
            badge: 'Projeto Corporativo • FX Sistemas',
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
            corporateNotice:
                'Sistema corporativo de propriedade intelectual da FX Sistemas, desenvolvido por mim como Desenvolvedor Full-Stack. Código-fonte, ambientes e informações de clientes são privados — apresentando apenas a visão técnica e arquitetural aplicada.'
        },
        en: {
            title: 'FX Imóveis — Real Estate Management SaaS & White-Label Storefronts',
            tagline: 'Multi-Tenant Monorepo with Kanban CRM, Mobile Inspections & Fiscal XML • FX Sistemas',
            badge: 'Corporate Project • FX Sistemas',
            meta: [
                { icon: 'fa-building', label: 'Company', value: 'FX Sistemas' },
                { icon: 'fa-code', label: 'Role', value: 'Full-Stack Developer' },
                { icon: 'fa-cubes', label: 'Architecture', value: 'Monorepo • DB-per-Tenant' }
            ],
            description:
                'Modular monorepo real estate SaaS ecosystem unifying property portfolio management, drag-and-drop Kanban CRM, end-to-end lease/sales contracts, visit scheduling, mobile-first property inspections with PDF reports, electronic fiscal invoicing, and automatic white-label public storefronts.',
            highlights: [
                'Scalable Monorepo architecture with dedicated workspaces (Web app, Master/Tenant Prisma packages, shared UI & utilities) and physical MySQL database isolation per agency',
                'Dynamic white-label public storefront rendered per subdomain with customizable branding themes, room/attribute search filters, and bot-protected lead capture',
                'Interactive drag-and-drop Kanban CRM pipeline featuring a 360° customer drawer, broker management, temporal interaction history, and smart visit scheduling',
                'Mobile-first Inspection module tailored for field agents: room-by-room condition checklists, Sharp-optimized photo uploads to Cloudflare R2 (signed URLs), and instant PDF inspection reports',
                'Full contract lifecycle (guided wizard, rich templates, readjustment indexes, occurrences, rescissions, and billing) paired with electronic fiscal XML signing (NFS-e / NF-e)',
                'Enterprise hardening across Server Actions with RBAC, CSRF protection, rate limiting, DOMPurify XSS sanitization, audit logs, and automated unit/security test suites'
            ],
            corporateNotice:
                'Proprietary enterprise software owned by FX Sistemas, developed by me as a Full-Stack Developer. Source code, environments, and client records are confidential — showcasing strictly the applied architecture and engineering scope.'
        }
    },

    'fx-ouvidoria': {
        isCorporate: true,
        isOffline: false,
        section: 'experience',
        image: './images/projeto_fx_ouvidoria.svg',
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
            'AI Triage & Audio',
            'LGPD / ISO 37002'
        ],
        pt: {
            title: 'FX Ouvidoria — Plataforma Corporativa de Canal de Ética & Compliance',
            tagline: 'Arquitetura 3 Camadas • Anonimato By-Design, LGPD, Triagem IA & Selo SHA-256 • FX Sistemas',
            badge: 'Projeto Corporativo • FX Sistemas',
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
            corporateNotice:
                'Sistema corporativo de propriedade intelectual da FX Sistemas, desenvolvido por mim como Desenvolvedor Full-Stack. Código-fonte, ambientes e informações de clientes são privados — apresentando apenas a visão técnica e arquitetural aplicada.'
        },
        en: {
            title: 'FX Ouvidoria — Corporate Ethics Channel & Compliance SaaS',
            tagline: '3-Layer Architecture • Privacy By-Design, LGPD, AI Triage & SHA-256 Seal • FX Sistemas',
            badge: 'Corporate Project • FX Sistemas',
            meta: [
                { icon: 'fa-building', label: 'Company', value: 'FX Sistemas' },
                { icon: 'fa-code', label: 'Role', value: 'Full-Stack Developer' },
                { icon: 'fa-shield-alt', label: 'Focus', value: 'Compliance, LGPD & Security' }
            ],
            description:
                'Multi-tenant corporate Ethics & Whistleblowing platform engineered for LGPD, Law 14.457/2022, NR-01, and ISO 37002 compliance. Architected across three isolated layers — Master SaaS Panel, White-Label Public Intake Portal, and Investigative Control Desk — prioritizing real anonymity, cryptographic integrity, and governance.',
            highlights: [
                '3-layer multi-tenant architecture (Master Console, White-Label Intake Portal with custom-domain support, and Control Panel) backed by isolated MySQL databases and cryptographically separated Master/Tenant JWT scopes',
                'Privacy & anonymity by-design: automated sanitization pipeline stripping EXIF/GPS from raster images (Sharp), scrubbing PDF/SVG/MP4 metadata, and rejecting executables or disguised payloads',
                'Accessible intake & AI-assisted investigation: text or browser voice recording with AI transcription and automated risk, priority, and SLA triage',
                'Secure two-way protocol follow-up using hashed secret PINs for anonymous reports or email OTP for identified reports, plus 2FA authentication and anti-bot lockout hardening',
                'Vector PDF generation stamped with SHA-256 integrity seals (protocol receipts with QR Code, printable A4 posters, investigation dossiers, and executive reports)',
                'Authenticated private proxy for Cloudflare R2 attachments and audio (zero public evidence URLs), strict RBAC (including read-only Ethics Committee roles), and automated security/compliance tests'
            ],
            corporateNotice:
                'Proprietary enterprise software owned by FX Sistemas, developed by me as a Full-Stack Developer. Source code, environments, and client records are confidential — showcasing strictly the applied architecture and engineering scope.'
        }
    },

    /* ----------------------------------------------------------------------
       PERSONAL FLAGSHIP, OPEN-SOURCE & TECHNICAL ARCHIVE PROJECTS
       ---------------------------------------------------------------------- */
    kyunfi: {
        isCorporate: false,
        isOffline: false,
        section: 'projects',
        image: './images/projeto_kyunfi.webp',
        demoUrl: 'https://kyunfi.com.br',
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
        pt: {
            title: 'Kyunfi — Gestão Financeira Pessoal de Alta Precisão',
            tagline: '"Seu dinheiro. Seu controle. Seu rumo." • Plataforma SaaS & PWA Full-Stack',
            badge: 'Destaque Principal • SaaS Financeiro',
            demoLabel: 'Acessar Plataforma',
            description:
                'Plataforma completa, moderna e segura para controle financeiro pessoal, projetada com precisão matemática estrita para responder em tempo real quanto o usuário realmente pode gastar hoje ("Safe to Spend / Disponível Livre") sem comprometer faturas futuras, despesas recorrentes ou reservas blindadas.',
            highlights: [
                'Motor matemático de alta precisão com Decimal.js e DECIMAL(15,2) no MySQL (zero erros de ponto flutuante)',
                'Algoritmo exclusivo de Disponível Livre: desconta faturas abertas, despesas fixas de 30 dias e metas ativas',
                'Transações ACID atômicas (Sequelize + MySQL) com rollback automático para transferências, faturas e estornos',
                'Isolamento absoluto de usuário (Zero IDOR), autenticação JWT HttpOnly, Bcrypt (12 rounds) e 2FA TOTP nativo',
                'Projeção de fluxo de caixa preditivo a 90 dias, importação OFX, scanner inteligente, bot Telegram e Web Push',
                'Arquitetura limpa em camadas (App Router, Server Actions, Services, Repositories, Zod Schemas e Vitest)'
            ]
        },
        en: {
            title: 'Kyunfi — High-Precision Personal Finance SaaS',
            tagline: '"Your money. Your control. Your direction." • Full-Stack SaaS & PWA',
            badge: 'Flagship Product • Finance SaaS',
            demoLabel: 'Open Platform',
            description:
                'Complete, secure personal finance management platform engineered with strict decimal precision to compute in real time how much the user can truly spend today ("Safe to Spend") without compromising upcoming credit card bills, recurring expenses, or shielded savings goals.',
            highlights: [
                'High-precision financial engine powered by Decimal.js and MySQL DECIMAL(15,2) (zero floating-point drift)',
                'Exclusive Safe-to-Spend algorithm deducting open card invoices, 30-day recurring commitments, and shielded goals',
                'Atomic ACID transactions (Sequelize + MySQL) with automatic rollback across transfers, invoices, and reversals',
                'Strict per-user isolation (Zero-IDOR), HttpOnly JWT sessions, Bcrypt (12 rounds), and native TOTP 2FA',
                '90-day predictive cash flow projection, OFX bank import, smart scanner, Telegram bot, and Web Push alerts',
                'Layered Clean Architecture (App Router, Server Actions, Services, Repositories, Zod schemas, and Vitest)'
            ]
        }
    },

    essencial: {
        isCorporate: false,
        isOffline: false,
        section: 'projects',
        image: './images/projeto_essencial.svg',
        repoUrl: 'https://github.com/MMaffi/Essencial-Releases/releases/latest',
        downloads: [
            {
                icon: 'fab fa-windows',
                label: 'Windows (.exe)',
                url: 'https://github.com/MMaffi/Essencial-Releases/releases/download/v1.8.0/Essencial-Setup-1.8.0.exe',
                primary: true
            },
            {
                icon: 'fab fa-linux',
                label: 'Linux (.deb)',
                url: 'https://github.com/MMaffi/Essencial-Releases/releases/download/v1.8.0/essencial_1.8.0_amd64.deb'
            },
            {
                icon: 'fab fa-linux',
                label: 'Linux (.AppImage)',
                url: 'https://github.com/MMaffi/Essencial-Releases/releases/download/v1.8.0/Essencial-1.8.0.AppImage'
            }
        ],
        tech: [
            'Electron 35',
            'React 19',
            'TypeScript',
            'CodeMirror 6',
            'SQLite WASM (sql.js)',
            'Xterm.js & node-pty',
            'Mermaid',
            'Vite',
            'Vitest',
            'Electron Builder & Auto-Updater'
        ],
        pt: {
            title: 'Essencial — Editor de Texto & Produtividade Desktop (Win & Linux)',
            tagline: 'Editor local-first de alta velocidade com widgets inline, terminal embutido e auto-updater • v1.8.0',
            badge: 'Desktop Multiplataforma • Windows & Linux',
            repoLabel: 'Ver Releases (GitHub)',
            meta: [
                { icon: 'fa-tag', label: 'Versão Atual', value: 'v1.8.0 (26 releases)' },
                { icon: 'fa-laptop', label: 'Plataformas', value: 'Windows (.exe) & Linux (.deb / AppImage)' },
                { icon: 'fa-database', label: 'Armazenamento', value: '100% Offline • SQLite WASM' }
            ],
            description:
                'Editor de texto desktop moderno, minimalista e 100% offline projetado para desenvolvedores, escritores e criadores que precisam organizar notas, tarefas e fluxos técnicos em um só lugar — combinando a velocidade do texto puro sobre CodeMirror 6 com dezenas de recursos interativos nativos e distribuição multiplataforma para Windows e Linux.',
            highlights: [
                'Motor CodeMirror 6 customizado com checkboxes interativos nativos, subtarefas hierárquicas com bloqueio inteligente, Sticky Pinned Lines (Alt+P), minimapa, blocos de código multi-linguagem, formatação XML/JSON e corretor ortográfico PT-BR/EN',
                'Produtividade inline direto na linha: temporizador Pomodoro (@pomodoro), cronômetro progressivo (@crono), prazos naturais (@hoje, @amanha) e alarmes pontuais/recorrentes (@cada(30m), @toda(segunda)) com som harmônico e execução em segundo plano na bandeja (System Tray)',
                'Cálculos matemáticos instantâneos estilo Soulver no meio do texto, Wikilinks bidirecionais ([[Nota]]), autocompletar inteligente estilo VS Code, Callouts visuais (> [!NOTE/TIP/WARNING]), diagramas Mermaid com lightbox e gravação de notas por voz',
                'Mídia e contexto sem sair do editor: players embutidos para YouTube, Spotify e Google Maps, arrastar-e-soltar (drag & drop) de anexos ou abertura direta de arquivos locais (.md, .txt, .json, .xml, .todo) com salvamento direto no disco',
                'Terminal integrado multi-abas real (Xterm.js + node-pty suportando PowerShell, CMD, Git Bash, WSL e shells Linux), Command Palette (Ctrl+Shift+P), Quick Open (Ctrl+P), abas múltiplas e Modo Zen',
                'Persistência 100% local-first em SQLite relacional compilado para WebAssembly (sql.js) com exportação .md/.txt/.json, suíte de testes Vitest, auto-updater nativo (electron-updater) e pipeline de builds para Windows (.exe NSIS) e Linux (.deb e .AppImage)'
            ]
        },
        en: {
            title: 'Essencial — Cross-Platform Desktop Text & Productivity Editor',
            tagline: 'Ultra-fast local-first editor with inline widgets, embedded terminal & auto-updater • v1.8.0',
            badge: 'Cross-Platform Desktop • Windows & Linux',
            repoLabel: 'All Releases (GitHub)',
            meta: [
                { icon: 'fa-tag', label: 'Latest Release', value: 'v1.8.0 (26 releases)' },
                { icon: 'fa-laptop', label: 'Platforms', value: 'Windows (.exe) & Linux (.deb / AppImage)' },
                { icon: 'fa-database', label: 'Persistence', value: '100% Offline • SQLite WASM' }
            ],
            description:
                'Modern, fast, 100% local-first desktop text and productivity editor built for developers, writers, and creators who want more than a plain notepad — combining CodeMirror 6 speed with rich inline widgets, embedded terminal, and native cross-platform releases for Windows and Linux.',
            highlights: [
                'Customized CodeMirror 6 engine with native interactive checkboxes, hierarchical subtasks with smart completion guards, Sticky Pinned Lines (Alt+P), minimap, syntax-highlighted code blocks, XML/JSON formatting, and native PT-BR/EN spellchecking',
                'Inline productivity right inside text: Pomodoro timers (@pomodoro), live stopwatches (@stopwatch), natural due dates, and one-time/recurring alarms with harmonic chime and background System Tray execution',
                'Soulver-style inline math calculations, bidirectional Wikilinks ([[Note]]), VS Code-style Intellisense autocomplete, rich visual Callouts (> [!NOTE/TIP/WARNING]), Mermaid diagrams with fullscreen lightbox, and built-in voice recording',
                'Embedded media & seamless file workflows: inline YouTube, Spotify, and Google Maps embeds, drag-and-drop media attachments, and Sublime-style file opening (.md, .txt, .json, .xml, .todo) with direct disk save',
                'Real multi-tab integrated terminal (Xterm.js + node-pty supporting PowerShell, CMD, Git Bash, WSL, and Linux shells), Command Palette (Ctrl+Shift+P), Quick Open (Ctrl+P), multi-tabs, and Zen Mode',
                '100% local-first relational persistence via SQLite compiled to WebAssembly (sql.js) with .md/.txt/.json export, Vitest test suite, native auto-updater (electron-updater), and automated builds for Windows (.exe NSIS) and Linux (.deb & .AppImage)'
            ]
        }
    },

    sitelens: {
        isCorporate: false,
        isOffline: false,
        section: 'projects',
        image: './images/projeto_sitelens.webp',
        demoUrl: 'https://site-lens-pro.vercel.app/',
        tech: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'REST API', 'Web Vitals'],
        pt: {
            title: 'SiteLens Pro — Auditoria Inteligente de Sites',
            tagline: 'Diagnóstico técnico em tempo real de Performance, SEO e Segurança',
            badge: 'Ferramenta para Desenvolvedores • Online',
            demoLabel: 'Ver Demo ao Vivo',
            description:
                'Plataforma moderna para auditoria técnica instantânea de qualquer URL pública, inspecionando Segurança HTTP, Core Web Vitals, SEO Técnico, Acessibilidade WCAG 2.1 e Stack Tecnológica com plano de ação prioritário.',
            highlights: [
                'Varredura em tempo real de headers de segurança HTTP (CSP, HSTS, X-Frame-Options, Referrer-Policy)',
                'Análise detalhada de SEO técnico, metatags, Open Graph, canonical e estrutura semântica',
                'Métricas de performance, Core Web Vitals e auditoria de acessibilidade WCAG 2.1',
                'Comparador de domínios e geração de diagnóstico técnico acionável'
            ]
        },
        en: {
            title: 'SiteLens Pro — Real-Time Website Technical Auditor',
            tagline: 'Instant technical diagnostics for Performance, SEO, and HTTP Security',
            badge: 'Developer Tool • Live',
            demoLabel: 'View Live Demo',
            description:
                'Modern auditing platform that inspects any public URL in real time across HTTP Security headers, Core Web Vitals, technical SEO metadata, WCAG 2.1 accessibility, and tech stack detection with prioritized remediation insights.',
            highlights: [
                'Real-time scan of HTTP security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy)',
                'In-depth technical SEO audit covering meta tags, Open Graph, canonical links, and semantic structure',
                'Performance metrics, Core Web Vitals telemetry, and WCAG 2.1 accessibility checks',
                'Side-by-side domain comparator and actionable technical report generation'
            ]
        }
    },

    musicgallery: {
        isCorporate: false,
        isOffline: false,
        section: 'projects',
        image: './images/projeto_musicgallery.webp',
        demoUrl: 'https://musicgallery.vercel.app',
        tech: ['React', 'Node.js', 'YouTube API', 'PostgreSQL', 'REST API'],
        pt: {
            title: 'Music Gallery — Galeria Full-Stack de Covers Musicais',
            tagline: 'Catálogo interativo integrado à YouTube API e PostgreSQL',
            badge: 'Aplicação Web Full-Stack • Online',
            demoLabel: 'Ver Demo ao Vivo',
            description:
                'Aplicação web full-stack criada para organizar, categorizar e reproduzir covers musicais com experiência imersiva, combinando front-end reativo em React, back-end Node.js e integração direta com a API do YouTube.',
            highlights: [
                'Integração com YouTube Data API para metadados, thumbnails e player otimizado',
                'Modelagem relacional em PostgreSQL com categorização por gênero, instrumento e artista',
                'API REST em Node.js com paginação e filtragem rápida de faixas',
                'Interface responsiva otimizada para navegação fluida em desktop e mobile'
            ]
        },
        en: {
            title: 'Music Gallery — Full-Stack Musical Covers Catalog',
            tagline: 'Interactive catalog powered by YouTube Data API & PostgreSQL',
            badge: 'Full-Stack Web App • Live',
            demoLabel: 'View Live Demo',
            description:
                'Full-stack web application built to organize, filter, and stream musical covers with an immersive UI, combining a reactive React front-end, Node.js REST back-end, and direct YouTube API integration.',
            highlights: [
                'YouTube Data API integration for track metadata, thumbnails, and smooth video playback',
                'Relational PostgreSQL schema categorizing tracks by genre, instrument, and artist',
                'Node.js REST API supporting fast filtering and pagination',
                'Responsive UI crafted for fluid browsing across desktop and mobile devices'
            ]
        }
    },

    firebird: {
        isCorporate: false,
        isOffline: false,
        section: 'projects',
        image: './images/projeto_gerenciadorfirebird.webp',
        demoUrl: 'https://github.com/MMaffi/gerenciador_firebird/releases/latest/download/GerenciadorFirebird_Installer.exe',
        repoUrl: 'https://github.com/MMaffi/gerenciador_firebird',
        tech: ['Python', 'Tkinter GUI', 'Firebird SQL', 'JSON', 'Windows Installer'],
        pt: {
            title: 'Gerenciador Firebird — Suite Desktop de Administração',
            tagline: 'Automação de backups, manutenção e diagnóstico de bancos Firebird SQL',
            badge: 'Aplicação Desktop Windows',
            demoLabel: 'Baixar Instalador .exe',
            description:
                'Software desktop desenvolvido em Python com interface gráfica moderna para simplificar a administração, rotinas de backup/restore, validação de integridade e manutenção de bancos de dados Firebird SQL.',
            highlights: [
                'Execução automatizada de gbak (Backup & Restore) com logs detalhados em tempo real',
                'Verificação e reparo de integridade (gfix) sem necessidade de linha de comando manual',
                'Persistência de perfis de conexão em JSON e fluxo ágil para administradores e equipes de suporte',
                'Empacotado com instalador executável (.exe) pronto para ambientes corporativos Windows'
            ]
        },
        en: {
            title: 'Firebird Manager — Windows Desktop Administration Suite',
            tagline: 'Automated backup, integrity repair, and maintenance for Firebird SQL',
            badge: 'Windows Desktop App',
            demoLabel: 'Download .exe Installer',
            description:
                'Python desktop application with a clean GUI built to streamline Firebird SQL database administration, automated backup/restore routines, corruption diagnostics, and maintenance tasks.',
            highlights: [
                'Automated gbak backup & restore workflows with live verbose logging',
                'One-click database integrity validation and repair via gfix without manual CLI commands',
                'JSON-persisted connection profiles tailored for DBAs and technical support teams',
                'Packaged as a ready-to-deploy Windows executable installer (.exe)'
            ]
        }
    },

    lembrei: {
        isCorporate: false,
        isOffline: true,
        section: 'projects',
        image: './images/projeto_lembrei.webp',
        tech: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'PWA', 'Service Workers', 'Web Push API'],
        pt: {
            title: 'Lembrei — Sistema Inteligente de Lembretes & PWA',
            tagline: 'Arquitetura PWA com Web Push Notifications automáticas em background',
            badge: 'Case Técnico • Ambiente Offline',
            description:
                'Aplicação Web Progressiva (PWA) projetada com Next.js e TypeScript para gerenciamento inteligente de lembretes, tarefas e rotinas recorrentes, utilizando Service Workers e Web Push API para entrega confiável de alertas mesmo com o navegador fechado.',
            highlights: [
                'Arquitetura de Push Notifications via Web Push API com chaves VAPID e Service Workers ativos em background',
                'Manifesto PWA completo para instalação nativa em Android, iOS, Windows e macOS com cache estratégico',
                'Motor de agendamento para lembretes únicos e recorrentes com níveis de prioridade e ação direta na notificação',
                'Componentização modular em React + TypeScript Strict com foco em baixa latência e acessibilidade'
            ],
            offlineNotice: 'Projeto descontinuado / ambiente offline — documentação técnica mantida como estudo de arquitetura.'
        },
        en: {
            title: 'Lembrei — Smart Reminders & Background Push PWA',
            tagline: 'Installable PWA architecture with automated background Web Push alerts',
            badge: 'Tech Case • Offline Environment',
            description:
                'Progressive Web Application (PWA) built with Next.js and TypeScript for managing recurring routines and reminders, leveraging Service Workers and the Web Push API for reliable background alerts even when the browser is closed.',
            highlights: [
                'Encrypted Web Push Notification pipeline using VAPID keys and background Service Workers',
                'Complete PWA manifest for native-like install across Android, iOS, Windows, and macOS',
                'Scheduling engine supporting one-time and recurring reminders with priority tiers and quick actions',
                'Modular React + TypeScript Strict component architecture focused on low latency and accessibility'
            ],
            offlineNotice: 'Discontinued / offline environment — preserved as technical architecture documentation.'
        }
    },

    meubar: {
        isCorporate: false,
        isOffline: true,
        section: 'projects',
        image: './images/projeto_meubar.webp',
        tech: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'REST API'],
        pt: {
            title: 'Meu Bar — Biblioteca Digital & Catálogo de Destilados',
            tagline: 'Arquitetura editorial interativa com modelagem sensorial e comparativo',
            badge: 'Case Técnico • Ambiente Offline',
            description:
                'Plataforma web desenvolvida com Next.js, TypeScript e TailwindCSS para catalogação e exploração de bebidas e destilados, combinando modelagem estruturada de perfis sensoriais, notas de degustação e um comparador interativo de rótulos ("Duelo de Garrafas").',
            highlights: [
                'Motor comparativo interativo ("Duelo de Garrafas") com estado tipado para análise lado a lado de atributos e notas',
                'Modelagem de dados sensoriais cobrindo aromas, paladar, finalização, envelhecimento e harmonizações',
                'Pipeline de busca e filtros multicritério instantâneos por categoria, origem, especiarias e faixa de valor',
                'Interface editorial responsiva em Dark Mode com otimização de assets e renderização via API REST'
            ],
            offlineNotice: 'Projeto descontinuado / ambiente offline — documentação técnica mantida como estudo de arquitetura.'
        },
        en: {
            title: 'Meu Bar — Digital Spirits Library & Tasting Catalog',
            tagline: 'Interactive editorial architecture with sensory profiling & comparator',
            badge: 'Tech Case • Offline Environment',
            description:
                'Web platform crafted with Next.js, TypeScript, and TailwindCSS for curating and exploring spirits and craft beverages, pairing structured sensory tasting profiles with an interactive side-by-side comparator ("Bottle Duel").',
            highlights: [
                'Interactive comparison engine ("Bottle Duel") with typed state for side-by-side tasting-note analysis',
                'Structured sensory data modeling covering nose, palate, finish, aging, and pairings',
                'Instant multi-criteria filtering by category, origin, botanicals, and price tier',
                'Responsive dark-mode editorial interface backed by asset optimization and REST API rendering'
            ],
            offlineNotice: 'Discontinued / offline environment — preserved as technical architecture documentation.'
        }
    }
};

window.getPortfolioProject = function (key, lang) {
    const entry = window.PORTFOLIO_PROJECTS && window.PORTFOLIO_PROJECTS[key];
    if (!entry) return null;
    const locale = entry[lang] || entry.pt;
    return Object.assign({}, entry, locale);
};
