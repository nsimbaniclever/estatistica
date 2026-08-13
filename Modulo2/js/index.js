/**
 * ESTATÍSTICALAB - index.js
 * Controle da página inicial
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // 1. HEADER - SCROLL EFFECT
    // ============================================
    const header = document.querySelector('.header');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ============================================
    // 2. MENU MOBILE TOGGLE
    // ============================================
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.setAttribute('aria-label', 'Menu');
    menuToggle.innerHTML = '<span></span><span></span><span></span>';
    
    const nav = document.querySelector('.nav');
    const headerContent = document.querySelector('.header-content');
    
    if (nav && headerContent) {
        headerContent.insertBefore(menuToggle, nav);
        
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('open');
            menuToggle.classList.toggle('active');
        });
        
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('open');
                menuToggle.classList.remove('active');
            });
        });
    }

    // ============================================
    // 3. CONTROLE DE MÓDULOS (Progresso e Bloqueio)
    // ============================================
    
    const STORAGE_KEY = 'estatisticalab_progresso';

    function carregarProgresso() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (data) {
                return JSON.parse(data);
            }
        } catch (e) {
            console.warn('Erro ao carregar progresso:', e);
        }
        return {};
    }

    function salvarProgresso(progresso) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(progresso));
        } catch (e) {
            console.warn('Erro ao salvar progresso:', e);
        }
    }

    function getProgressoModulo(moduloNum) {
        const progresso = carregarProgresso();
        return progresso[`modulo${moduloNum}`] || 0;
    }

    function atualizarBarraProgresso(moduloNum, progresso) {
        // Módulo 1 (tem elementos específicos no HTML)
        if (moduloNum === 1) {
            const barra = document.getElementById('progressModulo1');
            const texto = document.getElementById('progressText1');
            const status = document.getElementById('statusModulo1');
            
            if (barra) barra.style.width = progresso + '%';
            if (texto) texto.textContent = progresso + '%';
            
            if (status) {
                if (progresso === 100) {
                    status.textContent = '✅';
                } else if (progresso > 0) {
                    status.textContent = '⏳';
                } else {
                    status.textContent = '📖';
                }
            }
        }

        // Módulos 2-6 (cards com progresso)
        const card = document.getElementById(`modulo${moduloNum}Card`);
        if (card) {
            const fill = card.querySelector('.progress-fill-mini');
            const text = card.querySelector('.progress-text');
            const status = card.querySelector('.modulo-status');
            
            if (fill) fill.style.width = progresso + '%';
            if (text) {
                if (progresso === 100) {
                    text.textContent = '✅ 100%';
                } else if (progresso > 0) {
                    text.textContent = progresso + '%';
                } else {
                    text.textContent = '0%';
                }
            }
            if (status) {
                if (progresso === 100) {
                    status.textContent = '✅';
                } else if (progresso > 0) {
                    status.textContent = '⏳';
                } else {
                    status.textContent = '📖';
                }
            }
        }
    }

    function isModuloDesbloqueado(moduloNum) {
        if (moduloNum === 1) return true;
        const progressoAnterior = getProgressoModulo(moduloNum - 1);
        return progressoAnterior >= 100;
    }

    function atualizarEstadosModulos() {
        // Módulo 1 sempre desbloqueado
        const linkModulo1 = document.querySelector('.nav-list a[href*="modulo1"]');
        if (linkModulo1) {
            linkModulo1.classList.remove('locked');
            linkModulo1.textContent = 'Módulo 1';
            linkModulo1.href = 'html/modulo1/aula1.html';
        }

        // Verificar cada módulo a partir do 2
        for (let i = 2; i <= 6; i++) {
            const desbloqueado = isModuloDesbloqueado(i);
            
            // Navegação
            const navLink = document.getElementById(`navModulo${i}`);
            if (navLink) {
                if (desbloqueado) {
                    navLink.classList.remove('locked');
                    navLink.textContent = `Módulo ${i}`;
                    // Define o link correto para cada módulo
                    if (i === 2) {
                        navLink.href = 'html/modulo2/aula1.html';
                    } else if (i === 3) {
                        navLink.href = 'html/modulo3/aula1.html';
                    } else if (i === 4) {
                        navLink.href = 'html/modulo4/aula1.html';
                    } else if (i === 5) {
                        navLink.href = 'html/modulo5/aula1.html';
                    } else if (i === 6) {
                        navLink.href = 'html/modulo6/aula1.html';
                    } else {
                        navLink.href = '#';
                    }
                } else {
                    navLink.classList.add('locked');
                    navLink.textContent = `🔒 Módulo ${i}`;
                    navLink.href = '#';
                }
            }

            // Card do módulo
            const card = document.getElementById(`modulo${i}Card`);
            if (card) {
                if (desbloqueado) {
                    card.classList.remove('locked-card');
                    const btn = card.querySelector('.modulo-btn');
                    if (btn) {
                        btn.classList.remove('locked-btn');
                        btn.textContent = 'Acessar Módulo →';
                        // Define o link correto para cada módulo
                        if (i === 2) {
                            btn.href = 'html/modulo2/aula1.html';
                        } else if (i === 3) {
                            btn.href = 'html/modulo3/modulo3-aula1.html';
                        } else if (i === 4) {
                            btn.href = 'html/modulo4/aula1.html';
                        } else if (i === 5) {
                            btn.href = 'html/modulo5/aula1.html';
                        } else if (i === 6) {
                            btn.href = 'html/modulo6/aula1.html';
                        } else {
                            btn.href = '#';
                        }
                    }
                    // Atualizar status do card
                    const progresso = getProgressoModulo(i);
                    atualizarBarraProgresso(i, progresso);
                } else {
                    card.classList.add('locked-card');
                    const btn = card.querySelector('.modulo-btn');
                    if (btn) {
                        btn.classList.add('locked-btn');
                        btn.textContent = `🔒 Complete o Módulo ${i - 1}`;
                        btn.href = '#';
                    }
                    const status = card.querySelector('.modulo-status');
                    if (status) {
                        status.textContent = '🔒';
                    }
                    const text = card.querySelector('.progress-text');
                    if (text) {
                        text.textContent = '🔒 Bloqueado';
                    }
                    const fill = card.querySelector('.progress-fill-mini');
                    if (fill) {
                        fill.style.width = '0%';
                    }
                }
            }
        }
    }

    function atualizarProgressoInterface() {
        // Módulo 1
        const progresso1 = getProgressoModulo(1);
        atualizarBarraProgresso(1, progresso1);
        
        // Módulos 2-6
        for (let i = 2; i <= 6; i++) {
            const progresso = getProgressoModulo(i);
            atualizarBarraProgresso(i, progresso);
        }
        
        // Atualizar estados de bloqueio
        atualizarEstadosModulos();
    }

    function atualizarProgresso(moduloNum, percentual) {
        const progresso = carregarProgresso();
        progresso[`modulo${moduloNum}`] = Math.min(100, Math.max(0, percentual));
        salvarProgresso(progresso);
        atualizarProgressoInterface();
        
        // Disparar evento para outros scripts
        document.dispatchEvent(new CustomEvent('progressoAtualizado', {
            detail: { modulo: moduloNum, percentual: progresso[`modulo${moduloNum}`] }
        }));
    }

    // ============================================
    // 4. INICIALIZAÇÃO
    // ============================================
    
    // Carregar progresso salvo
    atualizarProgressoInterface();

    // ============================================
    // 5. EXPOSIÇÃO DE FUNÇÕES GLOBAIS
    // ============================================
    
    window.EstatisticaLab = {
        carregarProgresso: carregarProgresso,
        salvarProgresso: salvarProgresso,
        getProgressoModulo: getProgressoModulo,
        atualizarProgresso: atualizarProgresso,
        atualizarProgressoInterface: atualizarProgressoInterface,
        atualizarEstadosModulos: atualizarEstadosModulos
    };

    console.log('📊 EstatísticaLab inicializado com sucesso!');
    console.log('📈 Progresso atual:', carregarProgresso());

    // ============================================
    // 6. EVENTOS PARA CLIQUE NOS CARDS
    // ============================================
    
    document.querySelectorAll('.modulo-card:not(.locked-card)').forEach(card => {
        card.addEventListener('click', function(e) {
            // Se clicou em um botão dentro do card, deixar o clique normal
            if (e.target.closest('.modulo-btn')) return;
            
            const link = this.querySelector('.modulo-btn');
            if (link && link.href && link.href !== '#') {
                window.location.href = link.href;
            }
        });
    });

    // ============================================
    // 7. ANIMAÇÃO DO GRÁFICO - AO CARREGAR + HOVER
    // ============================================
    
    const chartBars = document.querySelectorAll('.chart-bar');
    const heroChart = document.querySelector('.hero-chart');
    let chartAnimated = false;
    let hoverTimeout = null;

    // Função que anima as barras
    function animarBarras() {
        chartBars.forEach((bar, index) => {
            // Pega a altura original (definida no CSS)
            const targetHeight = bar.style.height || getComputedStyle(bar).height;
            
            // Começa pequeno e cresce
            bar.style.height = '5%';
            bar.style.opacity = '0.3';
            
            setTimeout(() => {
                bar.style.transition = 'height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease';
                bar.style.height = targetHeight;
                bar.style.opacity = '1';
            }, 100 + index * 100);
        });
    }

    // Função que reseta as barras (para o hover)
    function resetarBarras() {
        chartBars.forEach((bar) => {
            bar.style.transition = 'height 0.3s ease, opacity 0.3s ease';
            bar.style.height = '5%';
            bar.style.opacity = '0.2';
        });
    }

    // Função que restaura as barras (ao sair do hover)
    function restaurarBarras() {
        chartBars.forEach((bar, index) => {
            const targetHeight = bar.style.height || getComputedStyle(bar).height;
            bar.style.transition = 'height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease';
            setTimeout(() => {
                bar.style.height = targetHeight;
                bar.style.opacity = '1';
            }, 50 + index * 60);
        });
    }

    // --- ANIMAÇÃO AO CARREGAR A PÁGINA ---
    function animarAoCarregar() {
        // Primeiro, esconde todas as barras
        chartBars.forEach((bar) => {
            const targetHeight = bar.style.height || getComputedStyle(bar).height;
            bar.dataset.targetHeight = targetHeight;
            bar.style.height = '5%';
            bar.style.opacity = '0.2';
            bar.style.transition = 'none';
        });

        // Força um reflow para garantir que a transição funcione
        void heroChart?.offsetHeight;

        // Depois anima cada barra com delay
        chartBars.forEach((bar, index) => {
            const target = bar.dataset.targetHeight || '50%';
            setTimeout(() => {
                bar.style.transition = 'height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease';
                bar.style.height = target;
                bar.style.opacity = '1';
            }, 200 + index * 120);
        });

        chartAnimated = true;
    }

    // --- ANIMAÇÃO AO PASSAR O MOUSE ---
    function configurarHover() {
        if (!heroChart) return;

        heroChart.addEventListener('mouseenter', function() {
            // Cancela qualquer timeout anterior
            if (hoverTimeout) {
                clearTimeout(hoverTimeout);
                hoverTimeout = null;
            }
            
            // Reseta as barras para um estado pequeno
            resetarBarras();
            
            // Depois anima novamente
            setTimeout(() => {
                animarBarras();
            }, 300);
        });

        heroChart.addEventListener('mouseleave', function() {
            // Restaura as barras após um pequeno delay
            if (hoverTimeout) {
                clearTimeout(hoverTimeout);
            }
            
            hoverTimeout = setTimeout(() => {
                restaurarBarras();
                hoverTimeout = null;
            }, 200);
        });
    }

    // --- INICIALIZA A ANIMAÇÃO ---
    // Aguarda um pequeno delay para garantir que o DOM esteja pronto
    setTimeout(() => {
        animarAoCarregar();
        configurarHover();
    }, 300);

    // Também anima ao scroll (se ainda não foi animado)
    function animarAoScroll() {
        if (chartAnimated) return;
        
        if (!heroChart) return;
        
        const rect = heroChart.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            animarAoCarregar();
        }
    }

    window.addEventListener('scroll', animarAoScroll);

    // ============================================
    // 8. SIMULAÇÃO DE PROGRESSO (DEMO)
    // ============================================
    
    // Se não houver progresso salvo, definir um progresso de exemplo para o Módulo 1
    const progressoExistente = carregarProgresso();
    if (!progressoExistente.modulo1) {
        // Define 15% de progresso inicial para demonstrar
        atualizarProgresso(1, 15);
    }

    console.log('✅ EstatísticaLab pronto para uso!');
});