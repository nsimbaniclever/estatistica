/**
 * FERRAMENTAS - EXCEL
 * Controle de progresso e navegação para páginas de Excel
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // 1. ELEMENTOS DOM
    // ============================================
    const progressoFill = document.getElementById('progressoFill');
    const progressoPercentual = document.getElementById('progressoPercentual');
    const btnProximaFerramenta = document.querySelector('.navegacao-ferramenta .btn-primary');
    const btnAulaAnterior = document.querySelector('.navegacao-ferramenta .btn-secondary:first-child');
    const btnVoltarAula = document.querySelector('.navegacao-ferramenta .btn-secondary:last-child');

    // ============================================
    // 2. CONTROLE DE PROGRESSO DA PÁGINA
    // ============================================
    
    // Elementos que marcam o progresso da leitura
    const sections = document.querySelectorAll('.passo-section');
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
     * Salva o progresso da página no localStorage
     */
    function salvarProgresso(percentual) {
        try {
            const chave = 'estatisticalab_progresso_ferramenta_excel';
            const progresso = JSON.parse(localStorage.getItem(chave) || '{}');
            progresso.percentual = percentual;
            progresso.data = new Date().toISOString();
            localStorage.setItem(chave, JSON.stringify(progresso));
        } catch (e) {
            console.warn('Erro ao salvar progresso:', e);
        }
    }

    /**
     * Carrega o progresso salvo do localStorage
     */
    function carregarProgresso() {
        try {
            const chave = 'estatisticalab_progresso_ferramenta_excel';
            const data = localStorage.getItem(chave);
            if (data) {
                const progresso = JSON.parse(data);
                return progresso.percentual || 0;
            }
        } catch (e) {
            console.warn('Erro ao carregar progresso:', e);
        }
        return 0;
    }

    /**
     * Verifica se uma seção está visível na tela
     */
    function isElementInViewport(el) {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        const buffer = 100;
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
            if (section.dataset.lido === 'true') {
                novasLidas++;
                return;
            }
            
            if (isElementInViewport(section)) {
                section.dataset.lido = 'true';
                novasLidas++;
            }
        });

        if (novasLidas > sectionsLidas) {
            sectionsLidas = novasLidas;
            atualizarProgresso();
        }
    }

    // ============================================
    // 3. INICIALIZAÇÃO DO PROGRESSO
    // ============================================
    
    const progressoSalvo = carregarProgresso();
    
    if (progressoSalvo > 0) {
        const percentualInicial = Math.min(progressoSalvo, 100);
        if (progressoFill) {
            progressoFill.style.width = percentualInicial + '%';
        }
        if (progressoPercentual) {
            progressoPercentual.textContent = percentualInicial + '%';
        }
        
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
    
    let scrollTimeout = null;
    
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = requestAnimationFrame(function() {
            verificarProgresso();
        });
    });

    setTimeout(verificarProgresso, 500);

    // ============================================
    // 5. EVENTOS DE CLIQUE
    // ============================================
    
    // Botão "Voltar para a aula"
    if (btnVoltarAula) {
        btnVoltarAula.addEventListener('click', function(e) {
            const percentual = parseInt(progressoPercentual?.textContent || '0');
            salvarProgresso(percentual);
        });
    }

    // Botão "Ver no SQL" (próxima ferramenta)
    if (btnProximaFerramenta) {
        btnProximaFerramenta.addEventListener('click', function(e) {
            const percentual = parseInt(progressoPercentual?.textContent || '0');
            salvarProgresso(percentual);
        });
    }

    // ============================================
    // 6. SALVAR PROGRESSO AO SAIR
    // ============================================
    
    window.addEventListener('beforeunload', function() {
        const percentual = parseInt(progressoPercentual?.textContent || '0');
        salvarProgresso(percentual);
    });

    // ============================================
    // 7. ATALHOS DE TECLADO
    // ============================================
    
    document.addEventListener('keydown', function(e) {
        // Ctrl + → ou Ctrl + Shift + →: próximo (SQL)
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowRight') {
            e.preventDefault();
            if (btnProximaFerramenta) {
                btnProximaFerramenta.click();
            }
        }
        
        // Ctrl + ← ou Ctrl + Shift + ←: anterior (Aula)
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowLeft') {
            e.preventDefault();
            if (btnVoltarAula) {
                btnVoltarAula.click();
            }
        }
    });

    // ============================================
    // 8. EXPOSIÇÃO DE FUNÇÕES GLOBAIS
    // ============================================
    
    window.EstatisticaLabFerramentaExcel = {
        getProgresso: carregarProgresso,
        salvarProgresso: salvarProgresso,
        atualizarProgresso: atualizarProgresso,
        verificarProgresso: verificarProgresso,
        sectionsLidas: () => sectionsLidas,
        totalSections: totalSections
    };

    console.log('📊 Ferramenta Excel carregada!');
    console.log(`📊 Progresso atual: ${progressoPercentual?.textContent || '0%'}`);
    console.log('⌨️ Atalhos: Ctrl+← (anterior) | Ctrl+→ (próximo)');
});