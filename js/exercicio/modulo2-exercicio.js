/**
 * EXERCÍCIO - MÓDULO 2
 * Agrupamentos e Frequências
 * 
 * 50 perguntas no total:
 * - 40% (20 perguntas) do Módulo 1 (Aulas 1, 2, 3)
 * - 60% (30 perguntas) do Módulo 2 (Aulas 1, 2, 3, 4)
 * 
 * Exibe 15 perguntas aleatórias por tentativa
 * Aprovação: 70% = 11 acertos em 15
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 1 (40% = 20 perguntas)
    // Aulas 1, 2 e 3
    // ============================================
    const PERGUNTAS_MODULO1 = [
        // ---- AULA 1: O que é Estatística? (6 perguntas) ----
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
        {
            id: 6,
            pergunta: 'Qual a analogia usada na aula para explicar a Estatística?',
            opcoes: [
                'Dados são como minério bruto, Estatística é a refinaria',
                'Dados são como petróleo, Estatística é a refinaria',
                'Dados são como água, Estatística é o copo',
                'Dados são como terra, Estatística é a semente'
            ],
            correta: 0,
            explicacao: 'A analogia usada é: dados são como minério bruto, e a Estatística é a refinaria que transforma esse minério em aço.'
        },

        // ---- AULA 2: Conceitos Básicos (7 perguntas) ----
        {
            id: 7,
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
            id: 8,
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
            id: 9,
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
            id: 10,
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
            id: 11,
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
            id: 12,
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
            id: 13,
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

        // ---- AULA 3: Escalas de Medição (7 perguntas) ----
        {
            id: 14,
            pergunta: 'O que a escala Nominal permite fazer?',
            opcoes: [
                'Apenas dizer se uma medida é igual ou diferente de outra',
                'Ordenar os dados',
                'Subtrair valores',
                'Calcular múltiplos'
            ],
            correta: 0,
            explicacao: 'A escala Nominal permite apenas categorizar (igual ou diferente).'
        },
        {
            id: 15,
            pergunta: 'O que a escala Ordinal permite fazer a mais que a Nominal?',
            opcoes: [
                'Ordenar os dados (maior/menor)',
                'Subtrair valores',
                'Calcular múltiplos',
                'Fazer operações complexas'
            ],
            correta: 0,
            explicacao: 'A escala Ordinal permite ordenar os dados, determinando maior/menor.'
        },
        {
            id: 16,
            pergunta: 'O que a escala Intervalar permite fazer a mais que a Ordinal?',
            opcoes: [
                'Subtrair valores (diferenças significativas)',
                'Ordenar os dados',
                'Categorizar',
                'Calcular múltiplos'
            ],
            correta: 0,
            explicacao: 'A escala Intervalar permite subtrair valores e calcular diferenças.'
        },
        {
            id: 17,
            pergunta: 'O que a escala Razão permite fazer a mais que a Intervalar?',
            opcoes: [
                'Determinar múltiplos (zero inerente)',
                'Subtrair valores',
                'Ordenar os dados',
                'Categorizar'
            ],
            correta: 0,
            explicacao: 'A escala Razão permite determinar múltiplos, pois possui zero inerente.'
        },
        {
            id: 18,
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
        {
            id: 19,
            pergunta: 'Como identificar se uma escala é Intervalar ou Razão?',
            opcoes: [
                'Teste do zero: zero significa ausência da característica?',
                'Verificar se é número ímpar',
                'Contar as categorias',
                'Verificar a ordem dos dados'
            ],
            correta: 0,
            explicacao: 'O teste do zero: se zero significa ausência → Razão; se não → Intervalar.'
        },
        {
            id: 20,
            pergunta: 'Segundo Larson & Farber (2010), qual escala permite todas as operações?',
            opcoes: [
                'Razão (categorizar, ordenar, subtrair e determinar múltiplos)',
                'Intervalar',
                'Ordinal',
                'Nominal'
            ],
            correta: 0,
            explicacao: 'A escala Razão permite todas as operações: categorizar, ordenar, subtrair e determinar múltiplos.'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 2 (60% = 30 perguntas)
    // Aulas 1, 2, 3 e 4
    // ============================================
    const PERGUNTAS_MODULO2 = [

        // ---- AULA 1: Dados Não Agrupados e Rol (6 perguntas) ----
        {
            id: 101,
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
            id: 102,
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
            id: 103,
            pergunta: 'Qual é a utilidade do Rol?',
            opcoes: [
                'Permite enxergar padrões e tendências nos dados',
                'Substitui a análise estatística',
                'Cria gráficos automaticamente',
                'Calcula a média dos dados'
            ],
            correta: 0,
            explicacao: 'O Rol permite começar a enxergar a forma e a tendência dos dados.'
        },
        {
            id: 104,
            pergunta: 'Qual a diferença entre dados brutos e Rol?',
            opcoes: [
                'Dados brutos são desorganizados; Rol é organizado',
                'Não há diferença',
                'Rol é menos preciso que dados brutos',
                'Dados brutos são mais confiáveis'
            ],
            correta: 0,
            explicacao: 'Dados brutos são desorganizados (caos), enquanto o Rol é a organização em ordem.'
        },
        {
            id: 105,
            pergunta: 'Para variáveis qualitativas nominais, como se faz o Rol?',
            opcoes: [
                'Não faz sentido ordenar — apenas contamos as frequências',
                'Ordenamos em ordem alfabética',
                'Ordenamos por tamanho',
                'Ordenamos por importância'
            ],
            correta: 0,
            explicacao: 'Variáveis nominais não têm hierarquia, então não faz sentido ordenar.'
        },
        {
            id: 106,
            pergunta: 'Para variáveis qualitativas ordinais, como se faz o Rol?',
            opcoes: [
                'Ordenar seguindo a hierarquia (Ruim < Regular < Bom < Ótimo)',
                'Não ordenar',
                'Ordenar alfabeticamente',
                'Ordenar aleatoriamente'
            ],
            correta: 0,
            explicacao: 'Variáveis ordinais têm hierarquia, então ordenamos seguindo essa ordem.'
        },

        // ---- AULA 2: Dados Agrupados por Lista (6 perguntas) ----
        {
            id: 107,
            pergunta: 'O que significa "agrupar dados por lista"?',
            opcoes: [
                'Identificar valores únicos e contar quantas vezes cada um se repete',
                'Colocar os dados em ordem crescente',
                'Criar gráficos com os dados',
                'Calcular a média dos dados'
            ],
            correta: 0,
            explicacao: 'Agrupar por lista é identificar os valores únicos e contar quantas vezes cada um se repete.'
        },
        {
            id: 108,
            pergunta: 'Qual a diferença entre "dados brutos" e "dados agrupados por lista"?',
            opcoes: [
                'Dados brutos são desorganizados; agrupados mostram a frequência de cada valor',
                'Não há diferença',
                'Agrupados são menos precisos',
                'Brutos são mais confiáveis'
            ],
            correta: 0,
            explicacao: 'Dados brutos são desorganizados; dados agrupados por lista mostram a frequência de cada valor.'
        },
        {
            id: 109,
            pergunta: 'Qual é a analogia usada para "agrupar por lista"?',
            opcoes: [
                'Separar feijões por cor e contar quantos de cada cor',
                'Ordenar feijões por tamanho',
                'Misturar todos os feijões',
                'Jogar os feijões fora'
            ],
            correta: 0,
            explicacao: 'A analogia é separar feijões por cor e contar quantos de cada cor existem.'
        },
        {
            id: 110,
            pergunta: 'Qual é a limitação do agrupamento por lista para dados contínuos?',
            opcoes: [
                'É raro um número decimal se repetir exatamente — a lista fica enorme',
                'Não há limitação',
                'É mais preciso que para discretos',
                'Funciona melhor para contínuos'
            ],
            correta: 0,
            explicacao: 'Em dados contínuos, é raro um número decimal se repetir exatamente, tornando a lista inútil.'
        },
        {
            id: 111,
            pergunta: 'No Excel, qual função conta quantas vezes um valor aparece?',
            opcoes: [
                '=CONT.SE(intervalo; "valor")',
                '=SOMA(intervalo)',
                '=MÉDIA(intervalo)',
                '=MÁXIMO(intervalo)'
            ],
            correta: 0,
            explicacao: '=CONT.SE conta quantas vezes um valor específico aparece em um intervalo.'
        },
        {
            id: 112,
            pergunta: 'No Python com pandas, qual função conta os valores de uma coluna?',
            opcoes: [
                'df["coluna"].value_counts()',
                'df["coluna"].count()',
                'df["coluna"].sum()',
                'df["coluna"].mean()'
            ],
            correta: 0,
            explicacao: 'value_counts() conta a frequência de cada valor em uma coluna.'
        },

        // ---- AULA 3: Intervalos de Classe (6 perguntas) ----
        {
            id: 113,
            pergunta: 'O que é agrupar em "intervalos de classe"?',
            opcoes: [
                'Criar faixas de valores para resumir grandes conjuntos de dados contínuos',
                'Listar cada valor individualmente',
                'Ordenar os dados em ordem crescente',
                'Contar quantas vezes cada valor se repete'
            ],
            correta: 0,
            explicacao: 'Agrupar em intervalos de classe é criar "caixas" de valores para resumir grandes conjuntos de dados.'
        },
        {
            id: 114,
            pergunta: 'O que significa a notação [a, b[ na Estatística?',
            opcoes: [
                '"a" está incluído, "b" está excluído',
                '"a" está excluído, "b" está incluído',
                'Ambos estão incluídos',
                'Ambos estão excluídos'
            ],
            correta: 0,
            explicacao: '[a, b[ significa que o valor "a" entra na classe, mas o valor "b" não entra.'
        },
        {
            id: 115,
            pergunta: 'Por que usamos a notação [a, b[ em intervalos de classe?',
            opcoes: [
                'Para garantir que nenhum dado seja contado duas vezes',
                'Para deixar os dados mais bonitos',
                'Para facilitar a leitura',
                'Para usar menos números'
            ],
            correta: 0,
            explicacao: 'A notação garante que nenhum dado seja contado duas vezes ou fique órfão.'
        },
        {
            id: 116,
            pergunta: 'O que é a Amplitude Total (AT)?',
            opcoes: [
                'Valor Máximo - Valor Mínimo',
                'Valor Máximo + Valor Mínimo',
                'Valor Médio - Valor Mínimo',
                'Valor Máximo / Valor Mínimo'
            ],
            correta: 0,
            explicacao: 'Amplitude Total é a diferença entre o maior e o menor valor: AT = Máx - Mín.'
        },
        {
            id: 117,
            pergunta: 'Qual a fórmula da Regra da Raiz para número de classes?',
            opcoes: [
                'k = √n',
                'k = n²',
                'k = log(n)',
                'k = 1 + 3,322 · log(n)'
            ],
            correta: 0,
            explicacao: 'A Regra da Raiz é k = √n, usada quando n ≤ 50.'
        },
        {
            id: 118,
            pergunta: 'Qual a fórmula da Regra de Sturges para número de classes?',
            opcoes: [
                'k = 1 + 3,322 · log(n)',
                'k = √n',
                'k = n²',
                'k = log(n)'
            ],
            correta: 0,
            explicacao: 'A Regra de Sturges é k = 1 + 3,322 · log(n), usada quando n > 50.'
        },

        // ---- AULA 4: Frequências (12 perguntas) ----
        {
            id: 119,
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
            id: 120,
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
            id: 121,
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
            id: 122,
            pergunta: 'Qual a regra de ouro da Frequência Relativa?',
            opcoes: [
                'Σ frᵢ = 1 (soma de todas = 1 ou 100%)',
                'Σ frᵢ = n',
                'Σ frᵢ = 0',
                'Σ frᵢ = 100'
            ],
            correta: 0,
            explicacao: 'A soma de todas as Frequências Relativas deve ser igual a 1 (ou 100%).'
        },
        {
            id: 123,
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
            id: 124,
            pergunta: 'Qual a regra de ouro da Frequência Acumulada?',
            opcoes: [
                'F_última = n (última linha = total de elementos)',
                'F_última = 1',
                'F_última = 100%',
                'F_última = 0'
            ],
            correta: 0,
            explicacao: 'A última linha da Frequência Acumulada deve ser igual a n (total de elementos).'
        },
        {
            id: 125,
            pergunta: 'O que é Frequência Relativa Acumulada?',
            opcoes: [
                'A soma progressiva das Frequências Relativas',
                'A contagem bruta de cada valor',
                'A soma das Frequências Absolutas',
                'A porcentagem de cada valor'
            ],
            correta: 0,
            explicacao: 'Frequência Relativa Acumulada é a soma progressiva das Frequências Relativas.'
        },
        {
            id: 126,
            pergunta: 'Qual a regra de ouro da Frequência Relativa Acumulada?',
            opcoes: [
                'Fr_última = 1 (última linha = 1 ou 100%)',
                'Fr_última = n',
                'Fr_última = 0',
                'Fr_última = 100'
            ],
            correta: 0,
            explicacao: 'A última linha da Frequência Relativa Acumulada deve ser igual a 1 (ou 100%).'
        },
        {
            id: 127,
            pergunta: 'Se uma categoria tem f = 10 em um total de n = 50, qual é a Frequência Relativa?',
            opcoes: [
                '0,20 (20%)',
                '0,50 (50%)',
                '0,10 (10%)',
                '0,80 (80%)'
            ],
            correta: 0,
            explicacao: 'fr = f / n = 10 / 50 = 0,20 = 20%.'
        },
        {
            id: 128,
            pergunta: 'O que significa uma Frequência Acumulada de 75%?',
            opcoes: [
                '75% dos dados estão abaixo ou até aquele valor',
                '75% dos dados estão acima daquele valor',
                'Apenas 25% dos dados existem',
                'A média dos dados é 75'
            ],
            correta: 0,
            explicacao: 'Frequência Acumulada de 75% significa que 75% dos dados estão abaixo ou até aquele valor.'
        },
        {
            id: 129,
            pergunta: 'Por que a Frequência Relativa é importante para comparar conjuntos diferentes?',
            opcoes: [
                'Ela padroniza as proporções, permitindo comparação entre tamanhos diferentes',
                'Ela mostra apenas números absolutos',
                'Ela não é útil para comparação',
                'Ela só funciona com dados iguais'
            ],
            correta: 0,
            explicacao: 'A Frequência Relativa padroniza as proporções, permitindo comparar conjuntos de tamanhos diferentes.'
        },
        {
            id: 130,
            pergunta: 'Se a soma das Frequências Relativas deu 0,98, o que isso significa?',
            opcoes: [
                'Houve erro de arredondamento ou contagem — deveria ser 1,00',
                'Está correto, pode ser menor que 1',
                'Faltam dados na amostra',
                'A amostra está completa'
            ],
            correta: 0,
            explicacao: 'A soma das Frequências Relativas deve ser 1,00. 0,98 indica erro de arredondamento ou contagem.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (50 no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_MODULO1,
        ...PERGUNTAS_MODULO2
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
    const tentativaNumero = document.getElementById('tentativaNumero');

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
        return perguntasEmbaralhadas.slice(0, 15);
    }

    function iniciarExercicio() {
        state.perguntasExibidas = selecionarPerguntas();
        state.respostas = [];
        state.respondidas = 0;
        state.acertos = 0;
        state.erros = 0;
        state.finalizado = false;
        state.aprovado = false;

        tentativaNumero.textContent = state.tentativa;
        resultadoContainer.style.display = 'none';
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
                    <span class="exercise-number">Pergunta ${index + 1} de 15</span>
                    <span class="exercise-topic">Módulo 2</span>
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

        if (state.respondidas === 15) {
            finalizarExercicio();
        }
    }

    function atualizarProgresso() {
        const percentual = (state.respondidas / 15) * 100;
        progressoFill.style.width = `${percentual}%`;
        progressoTexto.textContent = `${state.respondidas}/15 respondidas`;
    }

    function finalizarExercicio() {
        state.finalizado = true;
        
        // 70% de 15 = 10,5 → arredonda para 11
        state.aprovado = state.acertos >= 11;
        const percentual = Math.round((state.acertos / 15) * 100);

        document.querySelectorAll('.exercise-card').forEach(card => {
            card.classList.add('disabled');
        });

        resultadoContainer.style.display = 'block';

        if (state.aprovado) {
            resultadoIcon.textContent = '🎉';
            resultadoTitulo.textContent = 'Parabéns! Você foi aprovado!';
            resultadoTitulo.style.color = 'var(--success)';
            resultadoMensagem.textContent = `Você acertou ${state.acertos} de 15 perguntas (${percentual}%)! Continue assim!`;
            resultadoCard.style.borderColor = 'var(--success)';
            
            btnProximoModulo.style.display = 'inline-flex';
            btnProximoModulo.textContent = '🚀 Avançar para Módulo 3 →';
            
            btnRefazer.textContent = '🔄 Refazer Exercício';
            btnRefazer.className = 'btn btn-secondary';
            
            salvarProgresso(2, 100);
            
        } else {
            resultadoIcon.textContent = '😅';
            resultadoTitulo.textContent = 'Não foi dessa vez!';
            resultadoTitulo.style.color = 'var(--danger)';
            resultadoMensagem.textContent = `Você acertou ${state.acertos} de 15 (${percentual}%). Precisa de 11 (70%) para aprovar. Tente novamente!`;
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
            window.location.href = '../modulo3/aula1.html';
        } else {
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercício - Módulo 2 carregado!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (50 no total)`);
    console.log(`📊 40% Módulo 1 (${PERGUNTAS_MODULO1.length}) + 60% Módulo 2 (${PERGUNTAS_MODULO2.length})`);
    console.log(`🎯 Exibe 15 perguntas por tentativa | Aprovação: 70% (11 acertos)`);
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});