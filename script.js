// ============================================
// script.js - JavaScript Completo
// Renderização dinâmica, interatividade e acessibilidade
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ========================================
    // 1. DADOS (Arrays de objetos)
    // ========================================

    const dadosProblema = [
        {
            icone: 'fa-skull',
            titulo: 'Saúde em risco',
            descricao: 'Estudos associam agrotóxicos a doenças crônicas, câncer, problemas neurológicos e contaminação de comunidades rurais e urbanas.',
            cor: '#e74c3c'
        },
        {
            icone: 'fa-bug',
            titulo: 'Biodiversidade ameaçada',
            descricao: 'Redução drástica de polinizadores como abelhas, insetos essenciais para o equilíbrio ecológico e produção de alimentos.',
            cor: '#f39c12'
        },
        {
            icone: 'fa-water',
            titulo: 'Contaminação da água',
            descricao: 'Resíduos químicos contaminam lençóis freáticos, rios e nascentes, afetando toda a cadeia alimentar e a saúde humana.',
            cor: '#3498db'
        },
        {
            icone: 'fa-users',
            titulo: 'Impacto social',
            descricao: 'Trabalhadores rurais são os mais expostos, com altos índices de intoxicação e falta de proteção adequada.',
            cor: '#9b59b6'
        }
    ];

    const dadosSolucao = [
        {
            icone: 'fa-leaf',
            titulo: 'Agroecologia',
            descricao: 'Sistema de produção que respeita os ciclos naturais, elimina venenos e promove a saúde do solo e das pessoas.',
            cor: '#27ae60'
        },
        {
            icone: 'fa-hand-holding-heart',
            titulo: 'Educação no campo',
            descricao: 'Capacitação de agricultores para técnicas orgânicas, manejo sustentável e alternativas aos agrotóxicos.',
            cor: '#2980b9'
        },
        {
            icone: 'fa-store',
            titulo: 'Feiras orgânicas',
            descricao: 'Conexão direta entre produtores e consumidores urbanos, fortalecendo a economia local e o consumo consciente.',
            cor: '#e67e22'
        },
        {
            icone: 'fa-graduation-cap',
            titulo: 'Conscientização',
            descricao: 'Campanhas educativas nas escolas e comunidades para promover a alimentação saudável e o respeito ao meio ambiente.',
            cor: '#8e44ad'
        }
    ];

    const dadosGaleria = [
        { icone: 'fa-tree', legenda: 'Mata nativa preservada', cor: '#27ae60' },
        { icone: 'fa-apple-alt', legenda: 'Colheita orgânica', cor: '#e74c3c' },
        { icone: 'fa-hand-sparkles', legenda: 'Mãos que cuidam da terra', cor: '#f39c12' },
        { icone: 'fa-seedling', legenda: 'Novas sementes para o futuro', cor: '#2ecc71' },
        { icone: 'fa-heart', legenda: 'Amor pela natureza', cor: '#e74c3c' },
        { icone: 'fa-globe-americas', legenda: 'Planeta sustentável', cor: '#3498db' }
    ];

    const dadosEstatisticas = [
        { valor: '58%', descricao: 'dos alimentos consumidos no Brasil contêm resíduos de agrotóxicos' },
        { valor: '+70%', descricao: 'de aumento nos casos de intoxicação em áreas agrícolas na última década' },
        { valor: '1,2 mi', descricao: 'pessoas expostas diretamente a agrotóxicos no campo' },
        { valor: '40%', descricao: 'de aumento na produtividade com práticas agroecológicas' }
    ];

    const curiosidades = [
        'O Brasil é o maior consumidor de agrotóxicos do mundo, com cerca de 1,2 milhão de toneladas por ano.',
        'Uma abelha pode visitar até 2.000 flores por dia, mas os agrotóxicos afetam sua navegação e sobrevivência.',
        'A agroecologia pode aumentar a produtividade em até 40% em pequenas propriedades rurais.',
        'Um único litro de agrotóxico pode contaminar até 1 milhão de litros de água.',
        'Existem mais de 20.000 variedades de plantas comestíveis no mundo, mas apenas 12 fornecem 75% da alimentação global.'
    ];

    const impactos = [
        { titulo: 'Saúde Pública', descricao: 'Intoxicações agudas e crônicas, câncer, distúrbios hormonais e neurológicos.' },
        { titulo: 'Meio Ambiente', descricao: 'Contaminação do solo, água e ar; perda de biodiversidade e polinizadores.' },
        { titulo: 'Economia', descricao: 'Aumento dos custos com saúde, perda de produtividade e dependência de insumos externos.' },
        { titulo: 'Sociedade', descricao: 'Êxodo rural, vulnerabilidade de comunidades tradicionais e insegurança alimentar.' }
    ];

    const depoimentos = [
        {
            autor: 'Seu João, agricultor familiar',
            texto: 'Deixei os venenos e hoje minha terra dá frutos mais saborosos. Minha saúde melhorou e minha família está mais feliz.',
            cargo: 'Produtor Orgânico'
        },
        {
            autor: 'Ana Paula, nutricionista',
            texto: 'A conexão campo-cidade é vital para nossa saúde. Quando consumimos alimentos orgânicos, estamos investindo em qualidade de vida.',
            cargo: 'Especialista em Alimentação Saudável'
        },
        {
            autor: 'Marina Silva, professora',
            texto: 'Ensino na escola sobre agroecologia. As crianças se encantam com a natureza e levam esse conhecimento para casa.',
            cargo: 'Educadora Ambiental'
        },
        {
            autor: 'Carlos Mendes, pesquisador',
            texto: 'Os dados mostram que a transição para sistemas agroecológicos é viável e necessária para o futuro da alimentação.',
            cargo: 'Pesquisador em Agroecologia'
        }
    ];

    const faqData = [
        {
            pergunta: 'O que é agroecologia?',
            resposta: 'Agroecologia é uma abordagem que integra princípios ecológicos à produção de alimentos, promovendo sistemas agrícolas sustentáveis, justos e resilientes.'
        },
        {
            pergunta: 'Qual a diferença entre orgânico e agroecológico?',
            resposta: 'O orgânico é um selo que garante a ausência de agrotóxicos. A agroecologia vai além, considerando também aspectos sociais, culturais e econômicos da produção.'
        },
        {
            pergunta: 'Como posso contribuir com a agroecologia?',
            resposta: 'Você pode consumir alimentos orgânicos, apoiar feiras de produtores, se informar sobre o tema, compartilhar conhecimento e pressionar por políticas públicas sustentáveis.'
        },
        {
            pergunta: 'Os alimentos orgânicos são mais caros?',
            resposta: 'Nem sempre. O preço reflete o custo real da produção sem externalidades negativas. Além disso, o preço dos orgânicos tem caído com o aumento da oferta.'
        },
        {
            pergunta: 'Como identificar alimentos sem agrotóxicos?',
            resposta: 'Procure pelo selo orgânico, conheça produtores locais, participe de feiras e verifique a procedência dos alimentos nas embalagens.'
        }
    ];

    // ========================================
    // 2. RENDERIZAÇÃO DINÂMICA
    // ========================================

    // Função auxiliar para criar cards
    function criarCard(item, tipo = 'default') {
        return `
            <div class="card reveal" style="border-left-color: ${item.cor || '#2e7d32'}">
                <i class="fas ${item.icone}" style="color: ${item.cor || '#2e7d32'}"></i>
                <h3>${item.titulo}</h3>
                <p>${item.descricao}</p>
            </div>
        `;
    }

    // Renderizar Problema
    const containerProblema = document.getElementById('cards-problema');
    if (containerProblema) {
        containerProblema.innerHTML = dadosProblema.map(item => criarCard(item)).join('');
    }

    // Renderizar Soluções
    const containerSolucao = document.getElementById('solucao-cards');
    if (containerSolucao) {
        containerSolucao.innerHTML = dadosSolucao.map(item => criarCard(item)).join('');
    }

    // Renderizar Galeria
    const containerGaleria = document.getElementById('galeria-container');
    if (containerGaleria) {
        containerGaleria.innerHTML = dadosGaleria.map(item => `
            <div class="galeria-item reveal" role="img" aria-label="${item.legenda}">
                <i class="fas ${item.icone}" style="color: ${item.cor}"></i>
                <span>${item.legenda}</span>
            </div>
        `).join('');
    }

    // Renderizar Dados
    const containerDados = document.getElementById('dados-lista');
    if (containerDados) {
        containerDados.innerHTML = dadosEstatisticas.map(item => `
            <div class="dado-item reveal">
                <strong>${item.valor}</strong>
                <p>${item.descricao}</p>
            </div>
        `).join('');
    }

    // Renderizar Curiosidades
    const containerCuriosidades = document.getElementById('curiosidades-lista');
    if (containerCuriosidades) {
        containerCuriosidades.innerHTML = curiosidades.map(item => `
            <li class="reveal">
                <i class="fas fa-lightbulb" style="color: var(--verde-destaque);"></i>
                ${item}
            </li>
        `).join('');
    }

    // Renderizar Impactos
    const containerImpactos = document.getElementById('impactos-lista');
    if (containerImpactos) {
        containerImpactos.innerHTML = impactos.map(item => `
            <div class="impacto-item reveal">
                <h4>${item.titulo}</h4>
                <p>${item.descricao}</p>
            </div>
        `).join('');
    }

    // Renderizar Depoimentos (Carrossel)
    const containerDepoimentos = document.getElementById('depoimento-carrossel');
    let depoimentosAtuais = depoimentos;
    let indiceDepoimento = 0;

    if (containerDepoimentos) {
        function renderizarDepoimentos() {
            containerDepoimentos.innerHTML = depoimentosAtuais.map(item => `
                <div class="depoimento-item reveal">
                    <div class="depoimento-header">
                        <i class="fas fa-quote-left"></i>
                        <div class="depoimento-autor">
                            <strong>${item.autor}</strong>
                            <span>${item.cargo || ''}</span>
                        </div>
                    </div>
                    <p>"${item.texto}"</p>
                </div>
            `).join('');
        }
        renderizarDepoimentos();
    }

    // Renderizar FAQ (Acordeão)
    const containerFaq = document.getElementById('faq-container');
    if (containerFaq) {
        containerFaq.innerHTML = faqData.map((item, index) => `
            <div class="faq-item reveal">
                <button class="faq-pergunta" aria-expanded="false" aria-controls="faq-resposta-${index}">
                    <span>${item.pergunta}</span>
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="faq-resposta" id="faq-resposta-${index}" role="region">
                    <p>${item.resposta}</p>
                </div>
            </div>
        `).join('');

        // Adicionar funcionalidade de acordeão
        document.querySelectorAll('.faq-pergunta').forEach(btn => {
            btn.addEventListener('click', function() {
                const expanded = this.getAttribute('aria-expanded') === 'true';
                this.setAttribute('aria-expanded', !expanded);
                const resposta = this.nextElementSibling;
                if (!expanded) {
                    resposta.style.maxHeight = resposta.scrollHeight + 'px';
                    resposta.style.opacity = '1';
                } else {
                    resposta.style.maxHeight = '0';
                    resposta.style.opacity = '0';
                }
            });
        });
    }

    // ========================================
    // 3. SISTEMA DE ABAS
    // ========================================

    const abas = document.querySelectorAll('.tab-btn');
    const paineis = {
        dados: document.getElementById('painel-dados'),
        curiosidades: document.getElementById('painel-curiosidades'),
        impactos: document.getElementById('painel-impactos')
    };

    abas.forEach(aba => {
        aba.addEventListener('click', function(e) {
            // Remove classe active de todas as abas
            abas.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            
            // Adiciona active na aba clicada
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');
            
            // Esconde todos os painéis
            Object.values(paineis).forEach(p => {
                if (p) p.classList.remove('active');
            });
            
            // Mostra o painel correspondente
            const alvo = this.id === 'aba-dados' ? paineis.dados :
                        this.id === 'aba-curiosidades' ? paineis.curiosidades :
                        paineis.impactos;
            if (alvo) alvo.classList.add('active');
        });
    });

    // ========================================
    // 4. CARROSSEL DE DEPOIMENTOS
    // ========================================

    const carrosselPrev = document.getElementById('carrosselPrev');
    const carrosselNext = document.getElementById('carrosselNext');
    const carrosselIndicador = document.getElementById('carrosselIndicador');

    if (carrosselPrev && carrosselNext && containerDepoimentos) {
        function atualizarCarrossel(direcao) {
            const total = depoimentosAtuais.length;
            indiceDepoimento = (indiceDepoimento + direcao + total) % total;
            
            // Atualiza indicador
            if (carrosselIndicador) {
                carrosselIndicador.textContent = `${indiceDepoimento + 1} / ${total}`;
            }
            
            // Scroll suave para o depoimento
            const items = containerDepoimentos.querySelectorAll('.depoimento-item');
            if (items[indiceDepoimento]) {
                items[indiceDepoimento].scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        }

        carrosselPrev.addEventListener('click', () => atualizarCarrossel(-1));
        carrosselNext.addEventListener('click', () => atualizarCarrossel(1));

        // Inicializar indicador
        if (carrosselIndicador) {
            carrosselIndicador.textContent = `1 / ${depoimentosAtuais.length}`;
        }

        // Auto-play do carrossel (opcional)
        let intervalo = setInterval(() => atualizarCarrossel(1), 5000);
        
        // Pausar auto-play quando o mouse está sobre o carrossel
        containerDepoimentos.addEventListener('mouseenter', () => clearInterval(intervalo));
        containerDepoimentos.addEventListener('mouseleave', () => {
            intervalo = setInterval(() => atualizarCarrossel(1), 5000);
        });
    }

    // ========================================
    // 5. ACESSIBILIDADE
    // ========================================

    const btnContraste = document.getElementById('altoContraste');
    const btnAumentar = document.getElementById('aumentarFonte');
    const btnDiminuir = document.getElementById('diminuirFonte');
    const btnResetFonte = document.getElementById('resetFonte');

    // Alto Contraste
    if (btnContraste) {
        btnContraste.addEventListener('click', () => {
            document.body.classList.toggle('alto-contraste');
            
            // Salvar preferência no localStorage
            const isContraste = document.body.classList.contains('alto-contraste');
            localStorage.setItem('altoContraste', isContraste);
            
            // Feedback visual
            btnContraste.innerHTML = isContraste ? 
                '<i class="fas fa-adjust"></i> Desativar' : 
                '<i class="fas fa-adjust"></i> Contraste';
        });

        // Carregar preferência salva
        if (localStorage.getItem('altoContraste') === 'true') {
            document.body.classList.add('alto-contraste');
            btnContraste.innerHTML = '<i class="fas fa-adjust"></i> Desativar';
        }
    }

    // Ajuste de Fonte
    function ajustarFonte(delta) {
        const root = document.documentElement;
        let atual = parseFloat(getComputedStyle(root).getPropertyValue('--tamanho-fonte-base')) || 1;
        let novo = Math.min(1.8, Math.max(0.8, atual + delta));
        root.style.setProperty('--tamanho-fonte-base', novo + 'rem');
        
        // Salvar preferência
        localStorage.setItem('tamanhoFonte', novo);
        
        // Atualizar texto dos botões
        document.querySelectorAll('.acessibilidade-controles button').forEach(btn => {
            if (btn.id !== 'resetFonte') {
                btn.style.fontSize = '0.8rem';
            }
        });
    }

    if (btnAumentar) {
        btnAumentar.addEventListener('click', () => ajustarFonte(0.1));
    }

    if (btnDiminuir) {
        btnDiminuir.addEventListener('click', () => ajustarFonte(-0.1));
    }

    if (btnResetFonte) {
        btnResetFonte.addEventListener('click', () => {
            document.documentElement.style.setProperty('--tamanho-fonte-base', '1rem');
            localStorage.removeItem('tamanhoFonte');
        });
    }

    // Carregar preferência de fonte salva
    const fonteSalva = localStorage.getItem('tamanhoFonte');
    if (fonteSalva) {
        document.documentElement.style.setProperty('--tamanho-fonte-base', fonteSalva + 'rem');
    }

    // ========================================
    // 6. SCROLL REVEAL (Intersection Observer)
    // ========================================

    const elementosReveal = document.querySelectorAll('.reveal');
    
    const observerReveal = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Se for um depoimento, anima com delay
                if (entry.target.classList.contains('depoimento-item')) {
                    entry.target.style.transitionDelay = '0.2s';
                }
            }
        });
    }, { 
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elementosReveal.forEach(el => observerReveal.observe(el));

    // ========================================
    // 7. SCROLL SUAVE PARA ÂNCORAS
    // ========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const alvo = document.querySelector(href);
            if (alvo) {
                e.preventDefault();
                
                // Calcular offset para a navbar fixa
                const navbar = document.getElementById('navbar');
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const offsetTop = alvo.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Fechar menu mobile se estiver aberto
                const menu = document.getElementById('navMenu');
                const menuToggle = document.getElementById('menuToggle');
                if (menu && menu.classList.contains('ativo')) {
                    menu.classList.remove('ativo');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // ========================================
    // 8. NAVEGAÇÃO RESPONSIVA (Mobile)
    // ========================================

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('ativo');
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('ativo');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ========================================
    // 9. SCROLL TOP BUTTON
    // ========================================

    const scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================================
    // 10. NAVBAR SCROLL EFFECT
    // ========================================

    const navbar = document.getElementById('navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ========================================
    // 11. NEWSLETTER FORM
    // ========================================

    const newsletterForm = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('emailInput');
    const formFeedback = document.getElementById('formFeedback');

    if (newsletterForm && emailInput && formFeedback) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            
            // Validação simples de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailRegex.test(email)) {
                formFeedback.textContent = '⚠️ Por favor, insira um e-mail válido.';
                formFeedback.style.color = '#e74c3c';
                formFeedback.classList.add('visible');
                return;
            }
            
            // Simula envio
            formFeedback.textContent = '✅ Inscrição realizada com sucesso!';
            formFeedback.style.color = '#27ae60';
            formFeedback.classList.add('visible');
            
            // Limpa o campo
            emailInput.value = '';
            
            // Remove a mensagem após 5 segundos
            setTimeout(() => {
                formFeedback.classList.remove('visible');
            }, 5000);
        });
    }

    // ========================================
    // 12. ANIMAÇÃO DOS NÚMEROS (Hero Stats)
    // ========================================

    function animarNumeros() {
        const numeros = document.querySelectorAll('.stat-number');
        
        numeros.forEach(numero => {
            const target = parseInt(numero.getAttribute('data-target'));
            if (!target) return;
            
            let current = 0;
            const increment = target / 50; // 50 passos
            const duration = 2000; // 2 segundos
            const stepTime = duration / 50;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                numero.textContent = Math.floor(current) + '%';
            }, stepTime);
        });
    }

    // Observar a seção hero para iniciar a animação
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        const observerHero = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animarNumeros();
                    observerHero.disconnect();
                }
            });
        }, { threshold: 0.3 });
        
        observerHero.observe(heroSection);
    }

    // ========================================
    // 13. MICROINTERAÇÕES
    // ========================================

    // Feedback de clique em cards e botões
    document.querySelectorAll('.card, .galeria-item, .dado-item, .btn-primary, .btn-secondary, .tab-btn').forEach(el => {
        el.addEventListener('click', function(e) {
            // Evita conflito com outros cliques
            if (this.classList.contains('tab-btn')) return;
            if (this.classList.contains('faq-pergunta')) return;
            
            this.style.transition = 'transform 0.1s';
            this.style.transform = 'scale(0.96)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Efeito hover nos cards (já tem no CSS, mas adiciona um toque extra)
    document.querySelectorAll('.card, .conexao-card, .dado-item').forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
    });

    // ========================================
    // 14. LOADING SUAVE (simulação)
    // ========================================

    window.addEventListener('load', () => {
        // Remove qualquer classe de loading
        document.body.classList.add('loaded');
        
        // Pequeno delay para mostrar que carregou
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // ========================================
    // 15. CONSOLE MESSAGE (educativa)
    // ========================================

    console.log('%c🌱 Agrinho - Conexão Campo-Cidade', 'font-size: 20px; font-weight: bold; color: #2e7d32;');
    console.log('%cJunte-se a nós na construção de um futuro mais sustentável!', 'font-size: 14px; color: #1a237e;');
    console.log('%c💚 Compartilhe conhecimento, apoie a agroecologia.', 'font-size: 14px; color: #2e7d32;');

    // ========================================
    // 16. KEYBOARD NAVIGATION (Acessibilidade)
    // ========================================

    document.addEventListener('keydown', (e) => {
        // Escape fecha menu mobile
        if (e.key === 'Escape') {
            const menu = document.getElementById('navMenu');
            const menuToggle = document.getElementById('menuToggle');
            if (menu && menu.classList.contains('ativo')) {
                menu.classList.remove('ativo');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.focus();
            }
        }
    });

    console.log('✅ Todos os sistemas carregados com sucesso!');
});