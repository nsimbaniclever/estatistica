/**
 * MÓDULO 2 - AULA 1: DADOS NÃO AGRUPADOS E O ROL
 * Controle de progresso e navegação
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // 1. ELEMENTOS DOM
    // ============================================
    const progressoFill = document.getElementById('progressoFill');
    const progressoPercentual = document.getElementById('progressoPercentual');
    const btnIrExercicios = document.getElementById('btnIrExercicios');
    const btnAulaAnterior = document.querySelector('.navegacao-aula .btn-secondary');

    // ============================================
    // 2. CONTROLE DE PROGRESSO DA AULA
    // ============================================
    
    // Elementos que marcam o progresso da leitura
    const sections = document.querySelectorAll('.aula-section');
    const totalSections = sections.length;
    let sectionsLidas = 0;

    /**
     * Atualiza a barra de progresso com base nas seções lidas
     */
    function atualizarProgresso() {
        const percentual = Math.round((sectionsLidas / totalSections) * 100);
        
        if (progressoFill) {
            progressoFill.style.width = percentual + '%';
        }
        
        if (progressoPercentual) {
            progressoPercentual.textContent = percentual + '%';
        }

        // Salva progresso no localStorage
        salvarProgresso(percentual);
    }

    /**
     * Salva o progresso da aula no localStorage
     */
    function salvarProgresso(percentual) {
        try {
            const progresso = JSON.parse(localStorage.getItem('estatisticalab_progresso_modulo2_aula1') || '{}');
            progresso.percentual = percentual;
            progresso.data = new Date().toISOString();
            localStorage.setItem('estatisticalab_progresso_modulo2_aula1', JSON.stringify(progresso));
        } catch (e) {
            console.warn('Erro ao salvar progresso da aula:', e);
        }
    }

    /**
     * Carrega o progresso salvo do localStorage
     */
    function carregarProgresso() {
        try {
            const data = localStorage.getItem('estatisticalab_progresso_modulo2_aula1');
            if (data) {
                const progresso = JSON.parse(data);
                return progresso.percentual || 0;
            }
        } catch (e) {
            console.warn('Erro ao carregar progresso da aula:', e);
        }
        return 0;
    }

    /**
     * Verifica se uma seção está visível na tela
     */
    function isElementInViewport(el) {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        const buffer = 100; // margem para considerar "lido"
        return (
            rect.top < window.innerHeight - buffer &&
            rect.bottom > buffer
        );
    }

    /**
     * Verifica quais seções estão visíveis e atualiza o progresso
     */
    function verificarProgresso() {
        let novasLidas = 0;
        
        sections.forEach((section) => {
            // Verifica se a seção já foi marcada como lida
            if (section.dataset.lido === 'true') {
                novasLidas++;
                return;
            }
            
            // Se a seção está visível, marca como lida
            if (isElementInViewport(section)) {
                section.dataset.lido = 'true';
                novasLidas++;
            }
        });

        // Se encontrou novas seções lidas, atualiza
        if (novasLidas > sectionsLidas) {
            sectionsLidas = novasLidas;
            atualizarProgresso();
        }
    }

    // ============================================
    // 3. INICIALIZAÇÃO DO PROGRESSO
    // ============================================
    
    // Carrega progresso salvo
    const progressoSalvo = carregarProgresso();
    
    if (progressoSalvo > 0) {
        // Restaura o progresso visual
        const percentualInicial = Math.min(progressoSalvo, 100);
        if (progressoFill) {
            progressoFill.style.width = percentualInicial + '%';
        }
        if (progressoPercentual) {
            progressoPercentual.textContent = percentualInicial + '%';
        }
        
        // Marca as seções como lidas até o percentual salvo
        const secoesParaMarcar = Math.floor((percentualInicial / 100) * totalSections);
        sections.forEach((section, index) => {
            if (index < secoesParaMarcar) {
                section.dataset.lido = 'true';
                sectionsLidas++;
            }
        });
    }

    // ============================================
    // 4. EVENTOS DE SCROLL
    // ============================================
    
    // Usa throttle para não sobrecarregar o scroll
    let scrollTimeout = null;
    
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = requestAnimationFrame(function() {
            verificarProgresso();
        });
    });

    // Também verifica ao carregar a página
    setTimeout(verificarProgresso, 500);

    // ============================================
    // 5. EVENTO DE CLIQUE NOS BOTÕES
    // ============================================
    
    // Botão "Ir para os Exercícios"
    if (btnIrExercicios) {
        btnIrExercicios.addEventListener('click', function(e) {
            // Salva o progresso atual antes de sair
            const percentual = parseInt(progressoPercentual?.textContent || '0');
            salvarProgresso(percentual);
        });
    }

    // Botão "Aula anterior"
    if (btnAulaAnterior) {
        btnAulaAnterior.addEventListener('click', function(e) {
            // Salva o progresso atual antes de sair
            const percentual = parseInt(progressoPercentual?.textContent || '0');
            salvarProgresso(percentual);
        });
    }

    // ============================================
    // 6. EVENTO DE UNLOAD (salva progresso ao sair)
    // ============================================
    
    window.addEventListener('beforeunload', function() {
        const percentual = parseInt(progressoPercentual?.textContent || '0');
        salvarProgresso(percentual);
    });

    // ============================================
    // 7. ATALHOS DE TECLADO (acessibilidade)
    // ============================================
    
    document.addEventListener('keydown', function(e) {
        // Ctrl + → ou Ctrl + Shift + →: próximo (exercícios)
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowRight') {
            e.preventDefault();
            if (btnIrExercicios) {
                btnIrExercicios.click();
            }
        }
        
        // Ctrl + ← ou Ctrl + Shift + ←: anterior
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowLeft') {
            e.preventDefault();
            if (btnAulaAnterior) {
                btnAulaAnterior.click();
            }
        }
    });

    // ============================================
    // 8. EXPOSIÇÃO DE FUNÇÕES GLOBAIS
    // ============================================
    
    window.EstatisticaLabModulo2Aula1 = {
        getProgresso: carregarProgresso,
        salvarProgresso: salvarProgresso,
        atualizarProgresso: atualizarProgresso,
        verificarProgresso: verificarProgresso,
        sectionsLidas: () => sectionsLidas,
        totalSections: totalSections
    };

    console.log('📖 Módulo 2 - Aula 1: Dados Não Agrupados e o Rol carregada!');
    console.log(`📊 Progresso atual: ${progressoPercentual?.textContent || '0%'}`);
    console.log('⌨️ Atalhos: Ctrl+← (anterior) | Ctrl+→ (próximo)');
});