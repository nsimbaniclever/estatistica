/**
 * EXERCÍCIOS - MÓDULO 4 - MÉDIAS
 * 
 * 50 perguntas no total:
 * - 40% (20 perguntas) dos Módulos anteriores (1, 2, 3)
 * - 60% (30 perguntas) do Módulo 4 (Médias: Aritmética, Geométrica, Harmônica)
 * 
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 20 perguntas)
    // Módulos 1, 2 e 3
    // ============================================
    const PERGUNTAS_ANTERIORES = [
        // ---- MÓDULO 1: O que é Estatística? (5 perguntas) ----
        {
            id: 1,
            pergunta: 'O que é Estatística?',
            opcoes: [
                'A ciência que coleta, organiza, analisa e interpreta dados',
                'Um software para criar gráficos',
                'Uma área da matemática que só trabalha com números inteiros',
                'Um método para prever o futuro com 100% de certeza'
            ],
            correta: 0,
            explicacao: 'A Estatística é a ciência que coleta, organiza, analisa e interpreta dados para tomada de decisões.'
        },
        {
            id: 2,
            pergunta: 'Qual é a origem da palavra "Estatística"?',
            opcoes: [
                'Do latim "status", que significa "estado"',
                'Do grego "statos", que significa "número"',
                'Do árabe "statik", que significa "contagem"',
                'Do francês "estat", que significa "dado"'
            ],
            correta: 0,
            explicacao: 'A palavra vem do latim "status" (estado), pois a Estatística nasceu como ferramenta de governo.'
        },
        {
            id: 3,
            pergunta: 'Quem é considerado o "pai da Estatística moderna"?',
            opcoes: [
                'John Graunt',
                'Isaac Newton',
                'Albert Einstein',
                'Karl Pearson'
            ],
            correta: 0,
            explicacao: 'John Graunt publicou em 1662 análises de registros de óbitos em Londres, sendo considerado o pai da Estatística moderna.'
        },
        {
            id: 4,
            pergunta: 'O que é Estatística Descritiva?',
            opcoes: [
                'Coleta, organiza e resume dados',
                'Um ramo que prevê o futuro',
                'Testa hipóteses estatísticas',
                'Substitui a matemática'
            ],
            correta: 0,
            explicacao: 'A Estatística Descritiva se preocupa em coletar, organizar, resumir e descrever os dados.'
        },
        {
            id: 5,
            pergunta: 'O que é Estatística Inferencial?',
            opcoes: [
                'Usa amostras para tirar conclusões sobre populações',
                'Apenas organiza dados em tabelas',
                'Cria gráficos coloridos',
                'Não utiliza probabilidade'
            ],
            correta: 0,
            explicacao: 'A Estatística Inferencial usa amostras para fazer generalizações e tirar conclusões sobre a população.'
        },

        // ---- MÓDULO 2: Conceitos Básicos e Escalas (8 perguntas) ----
        {
            id: 6,
            pergunta: 'O que é uma "população" na Estatística?',
            opcoes: [
                'O conjunto completo de elementos que se deseja estudar',
                'Apenas pessoas em uma cidade',
                'Um grupo pequeno de dados',
                'O resultado de um experimento'
            ],
            correta: 0,
            explicacao: 'População é o conjunto completo de todos os elementos que se deseja estudar.'
        },
        {
            id: 7,
            pergunta: 'O que é uma "amostra" na Estatística?',
            opcoes: [
                'Um subconjunto representativo de uma população',
                'O conjunto completo de dados',
                'Um erro de medição',
                'Um gráfico mal feito'
            ],
            correta: 0,
            explicacao: 'Amostra é um subconjunto representativo de uma população.'
        },
        {
            id: 8,
            pergunta: 'O que é um "parâmetro" na Estatística?',
            opcoes: [
                'Medida numérica que descreve uma característica da população',
                'Medida numérica que descreve uma característica da amostra',
                'Um erro de arredondamento',
                'Um tipo de gráfico'
            ],
            correta: 0,
            explicacao: 'Parâmetro é uma medida numérica que descreve uma característica da população.'
        },
        {
            id: 9,
            pergunta: 'O que é uma "estatística" (estimador) na Estatística?',
            opcoes: [
                'Medida numérica que descreve uma característica da amostra',
                'Medida numérica que descreve uma característica da população',
                'Um software estatístico',
                'Uma fórmula matemática'
            ],
            correta: 0,
            explicacao: 'Estatística é uma medida numérica que descreve uma característica da amostra.'
        },
        {
            id: 10,
            pergunta: 'O que são variáveis qualitativas?',
            opcoes: [
                'Expressam atributos ou qualidades (não numéricas)',
                'Expressam números e quantidades',
                'São sempre números inteiros',
                'São medidas contínuas'
            ],
            correta: 0,
            explicacao: 'Variáveis qualitativas expressam atributos ou qualidades, como cor dos olhos ou estado civil.'
        },
        {
            id: 11,
            pergunta: 'O que é uma variável quantitativa discreta?',
            opcoes: [
                'Assume apenas valores inteiros (contagem)',
                'Assume valores decimais (mensuração)',
                'Assume apenas categorias',
                'Não pode ser medida'
            ],
            correta: 0,
            explicacao: 'Variável discreta assume apenas valores inteiros, como número de filhos.'
        },
        {
            id: 12,
            pergunta: 'O que é uma variável quantitativa contínua?',
            opcoes: [
                'Assume valores decimais em um intervalo (mensuração)',
                'Assume apenas valores inteiros (contagem)',
                'Assume apenas categorias',
                'Não pode ser medida'
            ],
            correta: 0,
            explicacao: 'Variável contínua assume valores decimais, como altura ou peso.'
        },
        {
            id: 13,
            pergunta: 'Qual é a característica crítica da escala Intervalar?',
            opcoes: [
                'NÃO possui zero inerente',
                'Possui zero inerente',
                'Não permite ordenar',
                'Não permite subtrair'
            ],
            correta: 0,
            explicacao: 'A escala Intervalar NÃO possui zero inerente. 0°C não significa "ausência de temperatura".'
        },

        // ---- MÓDULO 3: Frequências e Agrupamentos (7 perguntas) ----
        {
            id: 14,
            pergunta: 'O que são "dados brutos"?',
            opcoes: [
                'Dados em sua forma original, sem organização',
                'Dados já organizados em ordem crescente',
                'Dados que foram filtrados',
                'Dados que não têm erro'
            ],
            correta: 0,
            explicacao: 'Dados brutos são os dados em sua forma original, sem qualquer organização.'
        },
        {
            id: 15,
            pergunta: 'O que é o "Rol" na Estatística?',
            opcoes: [
                'A organização dos dados em ordem crescente ou decrescente',
                'Um tipo de gráfico',
                'Uma fórmula matemática',
                'Um software estatístico'
            ],
            correta: 0,
            explicacao: 'Rol é a organização dos dados em ordem crescente ou decrescente — a "primeira faxina".'
        },
        {
            id: 16,
            pergunta: 'O que é Frequência Absoluta?',
            opcoes: [
                'A contagem bruta de quantas vezes um valor aparece',
                'A proporção em relação ao todo',
                'A soma progressiva das contagens',
                'A porcentagem de cada valor'
            ],
            correta: 0,
            explicacao: 'Frequência Absoluta é a contagem bruta (o "quantas vezes se repetiu").'
        },
        {
            id: 17,
            pergunta: 'O que é Frequência Relativa?',
            opcoes: [
                'A proporção em relação ao todo (fr = f / n)',
                'A contagem bruta de quantas vezes um valor aparece',
                'A soma progressiva das contagens',
                'O valor central de cada classe'
            ],
            correta: 0,
            explicacao: 'Frequência Relativa é a proporção em relação ao todo: fr = f / n.'
        },
        {
            id: 18,
            pergunta: 'Qual a regra de ouro da Frequência Absoluta?',
            opcoes: [
                'Σ fᵢ = n (soma de todas = total de elementos)',
                'Σ fᵢ = 1',
                'Σ fᵢ = 100%',
                'Σ fᵢ = 0'
            ],
            correta: 0,
            explicacao: 'A soma de todas as Frequências Absolutas deve ser igual ao total de elementos (n).'
        },
        {
            id: 19,
            pergunta: 'O que é Frequência Acumulada?',
            opcoes: [
                'A soma progressiva das Frequências Absolutas',
                'A contagem bruta de cada valor',
                'A proporção em relação ao todo',
                'A porcentagem de cada valor'
            ],
            correta: 0,
            explicacao: 'Frequência Acumulada é a soma "em cascata" das Frequências Absolutas.'
        },
        {
            id: 20,
            pergunta: 'Qual a regra de ouro da Frequência Relativa?',
            opcoes: [
                'Σ frᵢ = 1 (soma de todas = 1 ou 100%)',
                'Σ frᵢ = n',
                'Σ frᵢ = 0',
                'Σ frᵢ = 100'
            ],
            correta: 0,
            explicacao: 'A soma de todas as Frequências Relativas deve ser igual a 1 (ou 100%).'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 4: MÉDIAS (60% = 30 perguntas)
    // Aula 1: Média Aritmética (10 perguntas)
    // Aula 2: Média Geométrica (10 perguntas)
    // Aula 3: Média Harmônica (10 perguntas)
    // ============================================
    const PERGUNTAS_MODULO4 = [

        // ---- AULA 1: MÉDIA ARITMÉTICA (10 perguntas) ----
        {
            id: 101,
            pergunta: 'O que é a média aritmética?',
            opcoes: [
                'A soma de todos os valores dividida pelo número total de elementos',
                'A raiz enésima do produto dos valores',
                'O inverso da média dos inversos',
                'O valor que aparece com mais frequência'
            ],
            correta: 0,
            explicacao: 'A média aritmética é a soma de todos os valores dividida pelo número total de elementos.'
        },
        {
            id: 102,
            pergunta: 'Qual é a fórmula da média aritmética simples?',
            opcoes: [
                'x̄ = Σx / n',
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'H = n / Σ(1/xᵢ)',
                'Mo = valor mais frequente'
            ],
            correta: 0,
            explicacao: 'A média aritmética simples é calculada por x̄ = Σx / n, onde Σx é a soma dos valores e n é o número de elementos.'
        },
        {
            id: 103,
            pergunta: 'Qual a fórmula da média aritmética ponderada?',
            opcoes: [
                'x̄ₚ = Σ(x·p) / Σp',
                'x̄ = Σx / n',
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'H = n / Σ(1/xᵢ)'
            ],
            correta: 0,
            explicacao: 'A média aritmética ponderada é calculada por x̄ₚ = Σ(x·p) / Σp, onde p são os pesos.'
        },
        {
            id: 104,
            pergunta: 'Qual é a principal desvantagem da média aritmética?',
            opcoes: [
                'É sensível a valores extremos (outliers)',
                'Não funciona com números negativos',
                'Só pode ser usada com dados qualitativos',
                'Não permite comparação entre conjuntos'
            ],
            correta: 0,
            explicacao: 'A média aritmética é extremamente sensível a valores extremos (outliers), que podem distorcer o resultado.'
        },
        {
            id: 105,
            pergunta: 'Em uma turma com notas 7, 8, 9, 6, 10, qual é a média aritmética?',
            opcoes: [
                '8,0',
                '7,5',
                '8,5',
                '9,0'
            ],
            correta: 0,
            explicacao: 'Soma = 7+8+9+6+10 = 40. Média = 40/5 = 8,0.'
        },
        {
            id: 106,
            pergunta: 'Um aluno teve notas 6 (peso 2), 8 (peso 3) e 7 (peso 1). Qual é a média ponderada?',
            opcoes: [
                '7,17',
                '7,00',
                '6,83',
                '7,33'
            ],
            correta: 0,
            explicacao: 'Σ(x·p) = 6×2 + 8×3 + 7×1 = 12+24+7 = 43. Σp = 2+3+1 = 6. Média = 43/6 = 7,17.'
        },
        {
            id: 107,
            pergunta: 'Quando a média ponderada é mais adequada que a média simples?',
            opcoes: [
                'Quando os valores têm importâncias diferentes',
                'Quando todos os valores têm o mesmo peso',
                'Quando os dados são categóricos',
                'Quando há valores extremos'
            ],
            correta: 0,
            explicacao: 'A média ponderada é mais adequada quando os valores têm importâncias diferentes (pesos distintos).'
        },
        {
            id: 108,
            pergunta: 'Por que a média aritmética é chamada de "ponto de equilíbrio" dos dados?',
            opcoes: [
                'Porque a soma dos desvios em relação à média é zero',
                'Porque é sempre o valor central',
                'Porque é a moda dos dados',
                'Porque divide os dados ao meio'
            ],
            correta: 0,
            explicacao: 'A média aritmética é chamada de "ponto de equilíbrio" porque a soma dos desvios (diferenças) em relação à média é sempre zero.'
        },
        {
            id: 109,
            pergunta: 'No Excel, qual função calcula a média aritmética simples?',
            opcoes: [
                '=MÉDIA()',
                '=SOMA()',
                '=CONTAR()',
                '=DESVPAD()'
            ],
            correta: 0,
            explicacao: 'No Excel, a função =MÉDIA() calcula a média aritmética simples de um conjunto de valores.'
        },
        {
            id: 110,
            pergunta: 'No Python com pandas, qual função calcula a média de uma coluna?',
            opcoes: [
                'df["coluna"].mean()',
                'df["coluna"].sum()',
                'df["coluna"].count()',
                'df["coluna"].median()'
            ],
            correta: 0,
            explicacao: 'No pandas, a função mean() calcula a média aritmética de uma coluna do DataFrame.'
        },

        // ---- AULA 2: MÉDIA GEOMÉTRICA (10 perguntas) ----
        {
            id: 111,
            pergunta: 'O que é a média geométrica?',
            opcoes: [
                'A raiz enésima do produto de todos os valores',
                'A soma dos valores dividida pelo número de elementos',
                'O inverso da média dos inversos',
                'O valor central de um conjunto ordenado'
            ],
            correta: 0,
            explicacao: 'A média geométrica é a raiz enésima do produto de todos os valores (G = ⁿ√(x₁·x₂·...·xₙ)).'
        },
        {
            id: 112,
            pergunta: 'Qual é a fórmula da média geométrica?',
            opcoes: [
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'x̄ = Σx / n',
                'H = n / Σ(1/xᵢ)',
                'Md = valor central'
            ],
            correta: 0,
            explicacao: 'A média geométrica é calculada por G = ⁿ√(x₁·x₂·...·xₙ), onde n é o número de elementos.'
        },
        {
            id: 113,
            pergunta: 'Quando a média geométrica é mais adequada que a aritmética?',
            opcoes: [
                'Para taxas de crescimento, juros e proporções',
                'Para dados sem outliers',
                'Para dados categóricos',
                'Para valores com pesos diferentes'
            ],
            correta: 0,
            explicacao: 'A média geométrica é mais adequada para taxas de crescimento, juros compostos e proporções.'
        },
        {
            id: 114,
            pergunta: 'Qual a principal limitação da média geométrica?',
            opcoes: [
                'Só funciona com números positivos',
                'É muito sensível a outliers',
                'Não permite comparação entre conjuntos',
                'Só funciona com números inteiros'
            ],
            correta: 0,
            explicacao: 'A média geométrica só pode ser calculada para dados positivos. Se algum valor for zero ou negativo, a média não é definida.'
        },
        {
            id: 115,
            pergunta: 'Se uma empresa cresceu 10%, 20% e 30% em três anos, qual a taxa média de crescimento?',
            opcoes: [
                '19,7%',
                '20,0%',
                '18,5%',
                '21,5%'
            ],
            correta: 0,
            explicacao: 'Fatores: 1,10; 1,20; 1,30. G = ³√(1,10×1,20×1,30) = ³√1,716 = 1,197 → 19,7%.'
        },
        {
            id: 116,
            pergunta: 'Qual a relação entre média aritmética (x̄), geométrica (G) e harmônica (H)?',
            opcoes: [
                'H ≤ G ≤ x̄',
                'x̄ ≤ G ≤ H',
                'G ≤ x̄ ≤ H',
                'H ≤ x̄ ≤ G'
            ],
            correta: 0,
            explicacao: 'Para o mesmo conjunto de dados positivos, a média harmônica é sempre menor ou igual à média geométrica, que é sempre menor ou igual à média aritmética: H ≤ G ≤ x̄.'
        },
        {
            id: 117,
            pergunta: 'No Excel, qual função calcula a média geométrica?',
            opcoes: [
                '=GEO.MÉDIA()',
                '=MÉDIA()',
                '=MÉDIA.GEOMÉTRICA()',
                '=EXP(MÉDIA(LN()))'
            ],
            correta: 0,
            explicacao: 'No Excel, a função =GEO.MÉDIA() calcula a média geométrica de um conjunto de valores.'
        },
        {
            id: 118,
            pergunta: 'No SQL, como se calcula a média geométrica?',
            opcoes: [
                'SELECT EXP(AVG(LN(valor)))',
                'SELECT AVG(valor)',
                'SELECT SUM(valor)/COUNT(valor)',
                'SELECT MEDIAN(valor)'
            ],
            correta: 0,
            explicacao: 'No SQL, a média geométrica é calculada com SELECT EXP(AVG(LN(valor))), pois não há função nativa.'
        },
        {
            id: 119,
            pergunta: 'Se um investimento rendeu 5%, 8% e 12% em três anos, qual a taxa média anual?',
            opcoes: [
                '8,3%',
                '7,5%',
                '9,0%',
                '6,8%'
            ],
            correta: 0,
            explicacao: 'Fatores: 1,05; 1,08; 1,12. G = ³√(1,05×1,08×1,12) = ³√1,270 = 1,083 → 8,3%.'
        },
        {
            id: 120,
            pergunta: 'A média geométrica de 2, 4 e 8 é:',
            opcoes: [
                '4,0',
                '4,5',
                '3,5',
                '5,0'
            ],
            correta: 0,
            explicacao: 'G = ³√(2×4×8) = ³√64 = 4,0.'
        },

        // ---- AULA 3: MÉDIA HARMÔNICA (10 perguntas) ----
        {
            id: 121,
            pergunta: 'O que é a média harmônica?',
            opcoes: [
                'O inverso da média aritmética dos inversos',
                'A raiz enésima do produto dos valores',
                'A soma dos valores dividida pelo número de elementos',
                'O valor que aparece com mais frequência'
            ],
            correta: 0,
            explicacao: 'A média harmônica é o inverso da média aritmética dos inversos: H = n / Σ(1/xᵢ).'
        },
        {
            id: 122,
            pergunta: 'Qual é a fórmula da média harmônica?',
            opcoes: [
                'H = n / Σ(1/xᵢ)',
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'x̄ = Σx / n',
                'Mo = valor mais frequente'
            ],
            correta: 0,
            explicacao: 'A média harmônica é calculada por H = n / Σ(1/xᵢ), onde n é o número de elementos.'
        },
        {
            id: 123,
            pergunta: 'Quando a média harmônica é mais adequada?',
            opcoes: [
                'Para velocidades médias em percursos com distâncias iguais',
                'Para taxas de crescimento',
                'Para dados categóricos',
                'Para valores com pesos diferentes'
            ],
            correta: 0,
            explicacao: 'A média harmônica é mais adequada para calcular velocidades médias em percursos com distâncias iguais.'
        },
        {
            id: 124,
            pergunta: 'Qual a principal desvantagem da média harmônica?',
            opcoes: [
                'É muito sensível a valores próximos de zero',
                'Só funciona com números negativos',
                'Não permite comparação entre conjuntos',
                'É difícil de calcular'
            ],
            correta: 0,
            explicacao: 'A média harmônica é extremamente sensível a valores próximos de zero, que podem reduzir drasticamente o resultado.'
        },
        {
            id: 125,
            pergunta: 'Um carro viaja a 60 km/h na ida e 40 km/h na volta. Qual a velocidade média?',
            opcoes: [
                '48 km/h',
                '50 km/h',
                '45 km/h',
                '52 km/h'
            ],
            correta: 0,
            explicacao: 'H = 2 / (1/60 + 1/40) = 2 / (0,0167 + 0,025) = 2 / 0,0417 = 48 km/h.'
        },
        {
            id: 126,
            pergunta: 'A média harmônica de 2, 4 e 8 é:',
            opcoes: [
                '3,43',
                '4,00',
                '4,67',
                '3,00'
            ],
            correta: 0,
            explicacao: 'H = 3 / (1/2 + 1/4 + 1/8) = 3 / (0,5 + 0,25 + 0,125) = 3 / 0,875 = 3,43.'
        },
        {
            id: 127,
            pergunta: 'Qual a relação entre as médias para o mesmo conjunto de dados positivos?',
            opcoes: [
                'Harmônica ≤ Geométrica ≤ Aritmética',
                'Aritmética ≤ Geométrica ≤ Harmônica',
                'Geométrica ≤ Aritmética ≤ Harmônica',
                'Todas são iguais'
            ],
            correta: 0,
            explicacao: 'Para o mesmo conjunto de dados positivos, H ≤ G ≤ x̄ (Harmônica ≤ Geométrica ≤ Aritmética).'
        },
        {
            id: 128,
            pergunta: 'Três máquinas produzem 10, 15 e 20 peças por hora. Qual a taxa média de produção?',
            opcoes: [
                '13,85 peças/hora',
                '15,00 peças/hora',
                '12,50 peças/hora',
                '14,20 peças/hora'
            ],
            correta: 0,
            explicacao: 'H = 3 / (1/10 + 1/15 + 1/20) = 3 / (0,1 + 0,0667 + 0,05) = 3 / 0,2167 = 13,85.'
        },
        {
            id: 129,
            pergunta: 'Qual é a principal aplicação da média harmônica?',
            opcoes: [
                'Velocidades médias e taxas de produção',
                'Taxas de crescimento e juros',
                'Dados categóricos',
                'Avaliações escolares'
            ],
            correta: 0,
            explicacao: 'A média harmônica é usada principalmente para calcular velocidades médias, taxas de produção e razões inversas.'
        },
        {
            id: 130,
            pergunta: 'Se uma pessoa corre 10 km a 10 km/h e 10 km a 15 km/h, qual a velocidade média?',
            opcoes: [
                '12,0 km/h',
                '12,5 km/h',
                '11,5 km/h',
                '13,0 km/h'
            ],
            correta: 0,
            explicacao: 'H = 2 / (1/10 + 1/15) = 2 / (0,1 + 0,0667) = 2 / 0,1667 = 12,0 km/h.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (50 no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_ANTERIORES,
        ...PERGUNTAS_MODULO4
    ];

    // ============================================
    // FUNÇÃO PARA EMBARALHAR RESPOSTAS
    // ============================================
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // ============================================
    // EMBARALHA AS OPÇÕES DE CADA PERGUNTA
    // ============================================
    function embaralharOpcoes(pergunta) {
        const opcoesComIndices = pergunta.opcoes.map((texto, idx) => ({
            texto: texto,
            indiceOriginal: idx
        }));

        const embaralhadas = shuffleArray([...opcoesComIndices]);
        const novasOpcoes = embaralhadas.map(item => item.texto);
        const novoIndiceCorreto = embaralhadas.findIndex(
            item => item.indiceOriginal === pergunta.correta
        );

        return {
            opcoes: novasOpcoes,
            correta: novoIndiceCorreto
        };
    }

    // ============================================
    // PREPARA O BANCO COM OPÇÕES EMBARALHADAS
    // ============================================
    const PERGUNTAS_PREPARADAS = TODAS_PERGUNTAS.map(pergunta => {
        const { opcoes, correta } = embaralharOpcoes(pergunta);
        return {
            ...pergunta,
            opcoes: opcoes,
            correta: correta
        };
    });

    // ============================================
    // ESTADO DO EXERCÍCIO
    // ============================================
    const state = {
        perguntasExibidas: [],
        respostas: [],
        respondidas: 0,
        acertos: 0,
        erros: 0,
        tentativa: 1,
        finalizado: false,
        aprovado: false
    };

    // ============================================
    // ELEMENTOS DOM
    // ============================================
    const grid = document.getElementById('exerciciosGrid');
    const progressoFill = document.getElementById('progressoFillExercicios');
    const progressoTexto = document.getElementById('progressoTexto');
    const resultadoContainer = document.getElementById('resultadoContainer');
    const resultadoCard = document.getElementById('resultadoCard');
    const resultadoIcon = document.getElementById('resultadoIcon');
    const resultadoTitulo = document.getElementById('resultadoTitulo');
    const resultadoMensagem = document.getElementById('resultadoMensagem');
    const resultadoAcertos = document.getElementById('resultadoAcertos');
    const resultadoErros = document.getElementById('resultadoErros');
    const resultadoPercentual = document.getElementById('resultadoPercentual');
    const btnRefazer = document.getElementById('btnRefazer');
    const btnProximoModulo = document.getElementById('btnProximoModulo');
    const tentativaInfo = document.getElementById('tentativaInfo');

    // ============================================
    // FUNÇÕES PRINCIPAIS
    // ============================================
    
    function shuffle(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function selecionarPerguntas() {
        const perguntasEmbaralhadas = shuffle(PERGUNTAS_PREPARADAS);
        return perguntasEmbaralhadas.slice(0, 10);
    }

    function iniciarExercicio() {
        state.perguntasExibidas = selecionarPerguntas();
        state.respostas = [];
        state.respondidas = 0;
        state.acertos = 0;
        state.erros = 0;
        state.finalizado = false;
        state.aprovado = false;

        tentativaInfo.textContent = `🔄 Tentativa ${state.tentativa}`;
        resultadoContainer.style.display = 'none';
        btnProximoModulo.style.display = 'none';
        renderizarPerguntas();
        atualizarProgresso();

        document.querySelectorAll('.exercise-card').forEach(card => {
            card.classList.remove('disabled');
        });
    }

    function renderizarPerguntas() {
        grid.innerHTML = '';

        state.perguntasExibidas.forEach((pergunta, index) => {
            const letras = ['A', 'B', 'C', 'D'];
            const card = document.createElement('div');
            card.className = 'exercise-card';
            card.id = `pergunta-${index}`;
            card.dataset.index = index;

            const opcoesHTML = pergunta.opcoes.map((opcao, i) => {
                const letra = letras[i];
                return `
                    <div class="option" data-index="${i}" data-pergunta="${index}">
                        <span class="option-letter">${letra}</span>
                        <span>${opcao}</span>
                    </div>
                `;
            }).join('');

            card.innerHTML = `
                <div class="exercise-header">
                    <span class="exercise-number">Pergunta ${index + 1} de 10</span>
                    <span class="exercise-topic">Módulo 4</span>
                </div>
                <div class="exercise-question">${pergunta.pergunta}</div>
                <div class="exercise-options">
                    ${opcoesHTML}
                </div>
                <div class="exercise-feedback" id="feedback-${index}"></div>
            `;

            grid.appendChild(card);

            card.querySelectorAll('.option').forEach(opt => {
                opt.addEventListener('click', () => selecionarOpcao(index, parseInt(opt.dataset.index)));
            });
        });
    }

    function selecionarOpcao(perguntaIndex, opcaoIndex) {
        if (state.finalizado) return;

        const pergunta = state.perguntasExibidas[perguntaIndex];
        const card = document.getElementById(`pergunta-${perguntaIndex}`);
        
        if (card.classList.contains('answered-correct') || card.classList.contains('answered-incorrect')) {
            return;
        }

        card.querySelectorAll('.option').forEach(opt => {
            opt.classList.add('disabled');
        });

        const opcoes = card.querySelectorAll('.option');
        const opcaoSelecionada = opcoes[opcaoIndex];
        opcaoSelecionada.classList.add('selected');

        const correta = pergunta.correta;
        const isCorrect = opcaoIndex === correta;

        opcoes[correta].classList.add('correct');

        if (!isCorrect) {
            opcaoSelecionada.classList.add('incorrect');
            state.erros++;
        } else {
            state.acertos++;
        }

        state.respondidas++;
        state.respostas[perguntaIndex] = {
            selecionada: opcaoIndex,
            correta: isCorrect
        };

        if (isCorrect) {
            card.classList.add('answered-correct');
        } else {
            card.classList.add('answered-incorrect');
        }

        const feedback = document.getElementById(`feedback-${perguntaIndex}`);
        feedback.className = `exercise-feedback show ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.textContent = isCorrect ? 
            `✅ Correto! ${pergunta.explicacao}` : 
            `❌ Incorreto. ${pergunta.explicacao}`;

        atualizarProgresso();

        if (state.respondidas === 10) {
            finalizarExercicio();
        }
    }

    function atualizarProgresso() {
        const percentual = (state.respondidas / 10) * 100;
        progressoFill.style.width = `${percentual}%`;
        progressoTexto.textContent = `${state.respondidas}/10 respondidas`;
    }

    function finalizarExercicio() {
        state.finalizado = true;
        
        state.aprovado = state.acertos >= 7;
        const percentual = Math.round((state.acertos / 10) * 100);

        document.querySelectorAll('.exercise-card').forEach(card => {
            card.classList.add('disabled');
        });

        resultadoContainer.style.display = 'block';

        if (state.aprovado) {
            resultadoIcon.textContent = '🎉';
            resultadoTitulo.textContent = 'Parabéns! Você foi aprovado!';
            resultadoTitulo.style.color = 'var(--success)';
            resultadoMensagem.textContent = `Você acertou ${state.acertos} de 10 perguntas (${percentual}%)! Continue assim!`;
            resultadoCard.style.borderColor = 'var(--success)';
            
            btnProximoModulo.style.display = 'inline-flex';
            btnProximoModulo.textContent = '🚀 Avançar para Módulo 5 →';
            
            btnRefazer.textContent = '🔄 Refazer Exercício';
            btnRefazer.className = 'btn btn-secondary';
            
            salvarProgresso(4, 100);
            
        } else {
            resultadoIcon.textContent = '😅';
            resultadoTitulo.textContent = 'Não foi dessa vez!';
            resultadoTitulo.style.color = 'var(--danger)';
            resultadoMensagem.textContent = `Você acertou ${state.acertos} de 10 (${percentual}%). Precisa de 7 (70%) para aprovar. Tente novamente!`;
            resultadoCard.style.borderColor = 'var(--danger)';
            
            btnProximoModulo.style.display = 'none';
            
            btnRefazer.textContent = '🔄 Tentar Novamente';
            btnRefazer.className = 'btn btn-primary';
        }

        resultadoAcertos.textContent = state.acertos;
        resultadoErros.textContent = state.erros;
        resultadoPercentual.textContent = `${percentual}%`;

        state.tentativa++;
    }

    function salvarProgresso(modulo, percentual) {
        try {
            const progresso = JSON.parse(localStorage.getItem('estatisticalab_progresso') || '{}');
            progresso[`modulo${modulo}`] = percentual;
            localStorage.setItem('estatisticalab_progresso', JSON.stringify(progresso));
        } catch (e) {
            console.warn('Erro ao salvar progresso:', e);
        }
    }

    // ============================================
    // EVENTOS
    // ============================================

    btnRefazer.addEventListener('click', function() {
        if (state.tentativa > 4) {
            if (!confirm('Você já tentou várias vezes. Deseja realmente tentar novamente?')) {
                return;
            }
        }
        iniciarExercicio();
    });

    btnProximoModulo.addEventListener('click', function() {
        if (state.aprovado) {
            window.location.href = '../modulo4/aula1.html';
        } else {
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 4 (Médias) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (50 no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 4 (${PERGUNTAS_MODULO4.length})`);
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});