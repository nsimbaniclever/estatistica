/**
 * EXERCÍCIOS COMPLETOS - MÓDULO 1
 * TODAS as perguntas dos 3 arquivos HTML fornecidos
 * Aula 1: O que é Estatística?
 * Aula 2: Conceitos Básicos e Escalas
 * Aula 3: Distribuição de Frequências
 * 
 * Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - BASEADO NOS HTMLs FORNECIDOS
    // AULA 1: O que é Estatística? (25 perguntas)
    // ============================================
    const PERGUNTAS_AULA1 = [
        // Origem e definição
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
            pergunta: 'Segundo Larson & Farber (2010), o que é Estatística?',
            opcoes: [
                'Um conjunto de métodos para estudar fenômenos coletivos',
                'A ciência que coleta, organiza, analisa e interpreta dados para tomada de decisões',
                'A parte da metodologia da Ciência que modela dados',
                'Um ramo da matemática pura'
            ],
            correta: 1,
            explicacao: 'Larson & Farber definem Estatística como a ciência que coleta, organiza, analisa e interpreta dados.'
        },
        {
            id: 3,
            pergunta: 'Segundo Tiboni (2010), o que é Estatística?',
            opcoes: [
                'Um conjunto de métodos e processos quantitativos para estudar fenômenos coletivos',
                'A ciência que coleta dados para fazer gráficos',
                'Um ramo da matemática aplicada',
                'Um software estatístico'
            ],
            correta: 0,
            explicacao: 'Tiboni define Estatística como um conjunto de métodos e processos quantitativos para estudar fenômenos coletivos.'
        },
        {
            id: 4,
            pergunta: 'Segundo Bussab & Morettin (2017), o que é Estatística?',
            opcoes: [
                'A parte da metodologia da Ciência que coleta, reduz, analisa e modela dados',
                'Um programa de computador para estatística',
                'Uma área que só serve para fazer pesquisas eleitorais',
                'Um ramo da filosofia'
            ],
            correta: 0,
            explicacao: 'Bussab & Morettin definem Estatística como a parte da metodologia da Ciência que coleta, reduz, analisa e modela dados.'
        },
        {
            id: 5,
            pergunta: 'Qual é o grande objetivo da Estatística?',
            opcoes: [
                'Transformar dados brutos em informação útil para decisões sob incerteza',
                'Coletar o máximo de dados possível',
                'Criar gráficos bonitos',
                'Substituir o pensamento crítico por números'
            ],
            correta: 0,
            explicacao: 'O grande objetivo é transformar dados brutos em informação útil para tomada de decisões em situações de incerteza.'
        },
        {
            id: 6,
            pergunta: 'O que a Estatística faz com os dados?',
            opcoes: [
                'Transforma dados brutos em informação útil',
                'Apenas armazena dados',
                'Ignora dados inconsistentes',
                'Só organiza dados em tabelas'
            ],
            correta: 0,
            explicacao: 'A Estatística transforma dados brutos em informação útil para a tomada de decisões.'
        },
        {
            id: 7,
            pergunta: 'Qual a diferença entre "dado" e "informação" na Estatística?',
            opcoes: [
                'Dado é bruto, informação é o dado processado com significado',
                'São a mesma coisa',
                'Informação vem antes do dado',
                'Dado é mais importante que informação'
            ],
            correta: 0,
            explicacao: 'Dado é o elemento bruto, enquanto informação é o dado processado e organizado com significado.'
        },
        {
            id: 8,
            pergunta: 'O que significa "incerteza" no contexto da Estatística?',
            opcoes: [
                'A impossibilidade de prever algo com 100% de certeza',
                'Falta total de conhecimento sobre um assunto',
                'Erro nos cálculos matemáticos',
                'Falta de dados suficientes'
            ],
            correta: 0,
            explicacao: 'A Estatística trabalha com situações de incerteza, onde não é possível ter certeza absoluta sobre os resultados.'
        },
        // Origem da palavra
        {
            id: 9,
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
            id: 10,
            pergunta: 'O que significa a palavra "status" em latim?',
            opcoes: [
                'Número',
                'Estado ou condição de um governo',
                'Dado',
                'Contagem'
            ],
            correta: 1,
            explicacao: '"Status" em latim significa "estado" ou "condição de um governo".'
        },
        {
            id: 11,
            pergunta: 'Por que a Estatística recebeu esse nome?',
            opcoes: [
                'Porque serve para governar o Estado',
                'Porque foi criada na Grécia Antiga',
                'Porque é uma ciência exata',
                'Porque usa muitos números'
            ],
            correta: 0,
            explicacao: 'A Estatística recebeu esse nome porque nasceu como ferramenta de governo do Estado.'
        },
        {
            id: 12,
            pergunta: 'Qual a relação entre Estatística e o Estado?',
            opcoes: [
                'A Estatística nasceu como ferramenta de governo do Estado',
                'Não há relação entre eles',
                'O Estado não usa Estatística',
                'Estatística significa "sem Estado"'
            ],
            correta: 0,
            explicacao: 'A Estatística nasceu como ferramenta de governo do Estado, que precisava de dados para administrar seus reinos.'
        },
        {
            id: 13,
            pergunta: 'Para que servia a Estatística nos governos antigos?',
            opcoes: [
                'Para administrar reinos: cobrar impostos, planejar guerras e agricultura',
                'Para decorar palácios',
                'Para escrever livros de história',
                'Para fazer arte'
            ],
            correta: 0,
            explicacao: 'Governantes precisavam da Estatística para administrar seus reinos, cobrar impostos, planejar guerras e agricultura.'
        },
        // Civilizações antigas
        {
            id: 14,
            pergunta: 'O que os sacerdotes da Antiga Babilônia registravam em tábuas de argila?',
            opcoes: [
                'Nascimentos, óbitos, colheitas e estoques de grãos',
                'Apenas textos religiosos',
                'Mapas do território',
                'Leis e códigos'
            ],
            correta: 0,
            explicacao: 'Sacerdotes babilônicos registravam em tábuas de argila dados sobre nascimentos, óbitos, colheitas e estoques.'
        },
        {
            id: 15,
            pergunta: 'Na Antiga Babilônia, os primeiros "dados" da história eram registrados em que?',
            opcoes: [
                'Papiros',
                'Tábuas de argila',
                'Pele de animal',
                'Pedras'
            ],
            correta: 1,
            explicacao: 'Os primeiros "dados" da história foram registrados em tábuas de argila na Antiga Babilônia.'
        },
        {
            id: 16,
            pergunta: 'Para que os faraós do Egito Antigo realizavam censos periódicos?',
            opcoes: [
                'Planejar a construção das pirâmides, distribuir terras e cobrar impostos',
                'Contar soldados para a guerra',
                'Fazer arte',
                'Registrar a história do Egito'
            ],
            correta: 0,
            explicacao: 'Os faraós realizavam censos para planejar a construção das pirâmides, distribuir terras e cobrar impostos.'
        },
        {
            id: 17,
            pergunta: 'O censo egípcio é um dos primeiros exemplos de quê?',
            opcoes: [
                'Coleta sistemática de dados',
                'Arte egípcia',
                'Escrita hieroglífica',
                'Construção de pirâmides'
            ],
            correta: 0,
            explicacao: 'O censo egípcio é um dos primeiros exemplos de coleta sistemática de dados na história.'
        },
        {
            id: 18,
            pergunta: 'O que era o "Census" no Império Romano?',
            opcoes: [
                'Um recenseamento para contar cidadãos, calcular impostos e organizar o exército',
                'Uma batalha militar',
                'Um tipo de moeda',
                'Um templo religioso'
            ],
            correta: 0,
            explicacao: 'O "Census" era um recenseamento realizado a cada 5 anos para contar cidadãos, calcular impostos e organizar o exército.'
        },
        {
            id: 19,
            pergunta: 'De onde vem a palavra "censo" que usamos até hoje?',
            opcoes: [
                'Do Império Romano, do "Census"',
                'Da Grécia Antiga',
                'Do Egito Antigo',
                'Da Babilônia'
            ],
            correta: 0,
            explicacao: 'A palavra "censo" vem do "Census" do Império Romano, um recenseamento da população.'
        },
        // John Graunt
        {
            id: 20,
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
            id: 21,
            pergunta: 'O que John Graunt analisou em 1662?',
            opcoes: [
                'Registros de óbitos em Londres',
                'Dados de nascimentos na Inglaterra',
                'Registros de impostos',
                'Dados de colheitas'
            ],
            correta: 0,
            explicacao: 'John Graunt analisou registros de óbitos em Londres, descobrindo padrões demográficos.'
        },
        {
            id: 22,
            pergunta: 'O que John Graunt descobriu com suas análises?',
            opcoes: [
                'Padrões demográficos em registros de óbitos',
                'A teoria da gravidade',
                'A cura para doenças',
                'A fórmula da média aritmética'
            ],
            correta: 0,
            explicacao: 'John Graunt descobriu padrões demográficos analisando registros de óbitos em Londres.'
        },
        // Analogia
        {
            id: 23,
            pergunta: 'Qual é a analogia usada na aula para explicar a Estatística?',
            opcoes: [
                'Dados são como minério bruto, Estatística é a refinaria',
                'Dados são como petróleo, Estatística é a refinaria',
                'Dados são como água, Estatística é o copo',
                'Dados são como terra, Estatística é a semente'
            ],
            correta: 0,
            explicacao: 'A analogia usada é: dados são como minério bruto, e a Estatística é a refinaria que transforma esse minério em aço.'
        },
        {
            id: 24,
            pergunta: 'O que a analogia do "minério bruto" quer dizer?',
            opcoes: [
                'Dados brutos precisam ser processados para se tornarem úteis',
                'Dados são valiosos como ouro',
                'A Estatística é difícil como mineração',
                'Dados são pesados como minério'
            ],
            correta: 0,
            explicacao: 'A analogia quer dizer que dados brutos precisam ser processados (pela Estatística) para se tornarem úteis.'
        },
        // Ramos da Estatística
        {
            id: 25,
            pergunta: 'O que é Estatística Descritiva?',
            opcoes: [
                'Um ramo que coleta, organiza e resume dados',
                'Um ramo que prevê o futuro',
                'Um ramo que testa hipóteses',
                'Um ramo que substitui a matemática'
            ],
            correta: 0,
            explicacao: 'A Estatística Descritiva se preocupa em coletar, organizar, resumir e descrever os dados.'
        },
        {
            id: 26,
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
            id: 27,
            pergunta: 'Qual a relação entre Estatística Descritiva e Inferencial?',
            opcoes: [
                'A Descritiva é base para a Inferencial',
                'São ramos independentes que não se relacionam',
                'A Inferencial é base para a Descritiva',
                'São a mesma coisa'
            ],
            correta: 0,
            explicacao: 'A Estatística Descritiva é a base para a Inferencial. Antes de inferir, é necessário descrever bem os dados.'
        },
        {
            id: 28,
            pergunta: 'Qual ferramenta é típica da Estatística Descritiva?',
            opcoes: [
                'Histograma e tabelas de frequência',
                'Teste de hipóteses',
                'Intervalo de confiança',
                'Regressão linear'
            ],
            correta: 0,
            explicacao: 'Histogramas, gráficos de barras, tabelas de frequência e medidas de tendência central são ferramentas descritivas.'
        },
        {
            id: 29,
            pergunta: 'Qual ferramenta é típica da Estatística Inferencial?',
            opcoes: [
                'Teste de hipóteses',
                'Média aritmética',
                'Gráfico de pizza',
                'Tabela de frequência'
            ],
            correta: 0,
            explicacao: 'Testes de hipóteses, intervalos de confiança e regressão são ferramentas da Estatística Inferencial.'
        },
        {
            id: 30,
            pergunta: 'Qual é a analogia usada para a relação entre os dois ramos?',
            opcoes: [
                'Descritiva é a fundação, Inferencial é o telhado',
                'São duas casas separadas',
                'Um é melhor que o outro',
                'Não há relação entre eles'
            ],
            correta: 0,
            explicacao: 'A analogia usada é: Descritiva é a fundação (base), Inferencial é o telhado.'
        }
    ];

    // ============================================
    // AULA 2: Conceitos Básicos e Escalas (25 perguntas)
    // ============================================
    const PERGUNTAS_AULA2 = [
        // População vs Amostra
        {
            id: 101,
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
            id: 102,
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
            id: 103,
            pergunta: 'Segundo Tiboni (2010), o que é população?',
            opcoes: [
                'Conjunto da totalidade de indivíduos com característica em comum',
                'Uma parte dos indivíduos de uma cidade',
                'Apenas dados numéricos',
                'Um grupo de pesquisadores'
            ],
            correta: 0,
            explicacao: 'Tiboni define população como o conjunto da totalidade de indivíduos com característica em comum.'
        },
        {
            id: 104,
            pergunta: 'Segundo Webster (2006), o que é amostra?',
            opcoes: [
                'Uma parte da população selecionada para o estudo',
                'O conjunto completo de dados',
                'Todos os elementos de uma pesquisa',
                'Um erro estatístico'
            ],
            correta: 0,
            explicacao: 'Webster define amostra como uma parte da população selecionada para o estudo.'
        },
        {
            id: 105,
            pergunta: 'Qual a diferença entre população e amostra?',
            opcoes: [
                'População é o todo, amostra é uma parte',
                'Não há diferença',
                'Amostra é o todo, população é uma parte',
                'População é numérica, amostra é categórica'
            ],
            correta: 0,
            explicacao: 'População é o conjunto completo, enquanto amostra é um subconjunto representativo.'
        },
        // Parâmetro vs Estatística
        {
            id: 106,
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
            id: 107,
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
            id: 108,
            pergunta: 'Como são representados os parâmetros?',
            opcoes: [
                'Letras gregas (μ, σ, ρ)',
                'Letras latinas (x̄, s, r)',
                'Números arábicos',
                'Símbolos especiais'
            ],
            correta: 0,
            explicacao: 'Parâmetros são representados por letras gregas, como μ e σ.'
        },
        {
            id: 109,
            pergunta: 'Como são representadas as estatísticas (estimadores)?',
            opcoes: [
                'Letras latinas (x̄, s, r)',
                'Letras gregas (μ, σ, ρ)',
                'Números romanos',
                'Símbolos matemáticos'
            ],
            correta: 0,
            explicacao: 'Estatísticas são representadas por letras latinas, como x̄ e s.'
        },
        // Vantagens da Amostragem
        {
            id: 110,
            pergunta: 'Segundo Tiboni (2010), qual é uma vantagem da amostragem?',
            opcoes: [
                'Economia (levantamento mais barato)',
                'Amostra sempre é mais precisa',
                'Dispensa o uso de estatística',
                'Não precisa de planejamento'
            ],
            correta: 0,
            explicacao: 'Uma das vantagens da amostragem é a economia, pois é mais barato estudar uma parte da população.'
        },
        {
            id: 111,
            pergunta: 'Qual é a vantagem da amostragem em relação ao tempo?',
            opcoes: [
                'Resultados obtidos mais rapidamente',
                'Leva mais tempo para coletar',
                'Não afeta o tempo',
                'Só funciona com dados antigos'
            ],
            correta: 0,
            explicacao: 'A amostragem permite obter resultados muito mais rapidamente.'
        },
        {
            id: 112,
            pergunta: 'Por que a amostragem oferece maior confiabilidade?',
            opcoes: [
                'Menor número de elementos significa menor chance de erros',
                'Amostras sempre são perfeitas',
                'Não há erros em amostras',
                'A população tem mais erros'
            ],
            correta: 0,
            explicacao: 'Com menos elementos, há menor chance de erros na coleta de dados.'
        },
        {
            id: 113,
            pergunta: 'Qual é a analogia usada para explicar a amostragem?',
            opcoes: [
                'Provar uma colher do feijão para saber se o sal está bom',
                'Comer a panela inteira de feijão',
                'Jogar a comida fora',
                'Não provar a comida'
            ],
            correta: 0,
            explicacao: 'A analogia é: provar uma colher do feijão é suficiente para saber se o sal está bom.'
        },
        // Variáveis - Qualitativas
        {
            id: 114,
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
            id: 115,
            pergunta: 'O que é uma variável qualitativa nominal?',
            opcoes: [
                'Sem ordenação possível (ex: cor dos olhos)',
                'Com ordenação hierárquica (ex: escolaridade)',
                'Que pode ser medida numericamente',
                'Que assume valores decimais'
            ],
            correta: 0,
            explicacao: 'Variável nominal não possui ordenação, como cor dos olhos ou estado civil.'
        },
        {
            id: 116,
            pergunta: 'O que é uma variável qualitativa ordinal?',
            opcoes: [
                'Com ordenação hierárquica (ex: escolaridade)',
                'Sem ordenação possível (ex: cor dos olhos)',
                'Que só assume números inteiros',
                'Que não tem categorias'
            ],
            correta: 0,
            explicacao: 'Variável ordinal possui ordenação hierárquica, como nível de escolaridade.'
        },
        {
            id: 117,
            pergunta: 'Exemplo de variável qualitativa nominal?',
            opcoes: [
                'Cor dos olhos',
                'Nível de escolaridade',
                'Grau de satisfação',
                'Classe social'
            ],
            correta: 0,
            explicacao: 'Cor dos olhos é um exemplo de variável nominal, pois não tem ordenação.'
        },
        // Variáveis - Quantitativas
        {
            id: 118,
            pergunta: 'O que são variáveis quantitativas?',
            opcoes: [
                'Expressam números, resultantes de contagem ou mensuração',
                'Expressam apenas qualidades',
                'Não podem ser medidas',
                'São sempre categóricas'
            ],
            correta: 0,
            explicacao: 'Variáveis quantitativas expressam números, como altura, peso ou número de filhos.'
        },
        {
            id: 119,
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
            id: 120,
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
            id: 121,
            pergunta: 'Exemplo de variável quantitativa discreta?',
            opcoes: [
                'Número de filhos',
                'Altura',
                'Peso',
                'Temperatura'
            ],
            correta: 0,
            explicacao: 'Número de filhos é uma variável discreta, pois só assume valores inteiros.'
        },
        {
            id: 122,
            pergunta: 'Exemplo de variável quantitativa contínua?',
            opcoes: [
                'Altura',
                'Número de carros',
                'Número de acidentes',
                'Quantidade de irmãos'
            ],
            correta: 0,
            explicacao: 'Altura é uma variável contínua, pois pode assumir valores decimais.'
        },
        {
            id: 123,
            pergunta: 'Como diferenciar variável discreta de contínua?',
            opcoes: [
                'Perguntar se entre dois valores existe um valor intermediário possível',
                'Verificar se é número par ou ímpar',
                'Contar quantos valores existem',
                'Verificar se é positivo ou negativo'
            ],
            correta: 0,
            explicacao: 'Pergunte: "Entre dois valores, existe um valor intermediário possível?" Se sim → Contínua.'
        },
        // Escalas de Medição
        {
            id: 124,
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
            id: 125,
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
            id: 126,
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
            id: 127,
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
            id: 128,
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
            id: 129,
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
            id: 130,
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
    // AULA 3: Distribuição de Frequências (30 perguntas)
    // Baseado no conteúdo do aula3.html
    // ============================================
    const PERGUNTAS_AULA3 = [
        // O Caos e o Rol
        {
            id: 201,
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
            id: 202,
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
            id: 203,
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
            id: 204,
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
            id: 205,
            pergunta: 'Qual é a analogia usada para explicar dados brutos?',
            opcoes: [
                'Um quarto bagunçado',
                'Uma casa organizada',
                'Uma biblioteca',
                'Um arquivo digital'
            ],
            correta: 0,
            explicacao: 'Dados brutos são como um quarto bagunçado — o cérebro não identifica padrões no caos.'
        },
        // Trade-off do Agrupamento
        {
            id: 206,
            pergunta: 'O que é o "trade-off do agrupamento"?',
            opcoes: [
                'Perdemos precisão individual, ganhamos visão da distribuição',
                'Ganhamos precisão, perdemos visão',
                'Não há perda nem ganho',
                'Só há perdas'
            ],
            correta: 0,
            explicacao: 'Perdemos a precisão do dado individual, mas ganhamos a capacidade de ver a forma e a tendência dos dados.'
        },
        {
            id: 207,
            pergunta: 'O que perdemos ao agrupar dados?',
            opcoes: [
                'A precisão do dado individual',
                'A capacidade de ver tendências',
                'A forma da distribuição',
                'Todos os dados'
            ],
            correta: 0,
            explicacao: 'Perdemos a precisão do dado individual — não sabemos mais quem tem exatamente 1,72m.'
        },
        {
            id: 208,
            pergunta: 'O que ganhamos ao agrupar dados?',
            opcoes: [
                'A capacidade de enxergar a forma e a tendência dos dados',
                'A precisão de cada dado',
                'Dados mais detalhados',
                'Mais números'
            ],
            correta: 0,
            explicacao: 'Ganhamos a capacidade de enxergar a distribuição — a macro-visão dos dados.'
        },
        {
            id: 209,
            pergunta: 'Qual é a analogia para o trade-off do agrupamento?',
            opcoes: [
                'Perder a árvore para ver a floresta',
                'Perder a floresta para ver a árvore',
                'Ver apenas folhas',
                'Não ver nada'
            ],
            correta: 0,
            explicacao: 'Perdemos a árvore (dado individual) para ver a floresta (a distribuição).'
        },
        // Notação [a, b[
        {
            id: 210,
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
            id: 211,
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
            id: 212,
            pergunta: 'Se temos o intervalo [10, 20[, onde o valor 10 é colocado?',
            opcoes: [
                'Dentro da classe',
                'Fora da classe',
                'Em nenhuma classe',
                'Em duas classes'
            ],
            correta: 0,
            explicacao: 'O valor 10 está incluído na classe, pois o colchete está virado para dentro.'
        },
        {
            id: 213,
            pergunta: 'Se temos o intervalo [10, 20[, onde o valor 20 é colocado?',
            opcoes: [
                'Na próxima classe (excluído desta)',
                'Dentro desta classe',
                'Em nenhuma classe',
                'Em duas classes'
            ],
            correta: 0,
            explicacao: 'O valor 20 está excluído desta classe — ele será o ponto de partida da próxima classe.'
        },
        // Amplitude Total
        {
            id: 214,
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
            id: 215,
            pergunta: 'Para que serve a Amplitude Total?',
            opcoes: [
                'Para saber o "tamanho do terreno" que os dados ocupam',
                'Para calcular a média dos dados',
                'Para criar gráficos',
                'Para encontrar a moda'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total ajuda a decidir quantas classes usar e qual será o intervalo de cada uma.'
        },
        {
            id: 216,
            pergunta: 'Dados: 1, 2, 3, 4, 5, 5, 5, 7, 8, 9. Qual é a Amplitude Total?',
            opcoes: [
                '8',
                '9',
                '10',
                '5'
            ],
            correta: 0,
            explicacao: 'Máximo = 9, Mínimo = 1, AT = 9 - 1 = 8.'
        },
        {
            id: 217,
            pergunta: 'Se o valor máximo é 100 e o mínimo é 20, qual é a Amplitude Total?',
            opcoes: [
                '80',
                '120',
                '100',
                '20'
            ],
            correta: 0,
            explicacao: 'AT = 100 - 20 = 80.'
        },
        // Variáveis Nominais e Ordinais
        {
            id: 218,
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
            id: 219,
            pergunta: 'Exemplo de variável qualitativa nominal?',
            opcoes: [
                'Cor dos olhos',
                'Nível de satisfação',
                'Escolaridade',
                'Classe social'
            ],
            correta: 0,
            explicacao: 'Cor dos olhos é nominal, pois não tem ordenação (Azul, Verde, Castanho, Preto).'
        },
        {
            id: 220,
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
        {
            id: 221,
            pergunta: 'Exemplo de variável qualitativa ordinal?',
            opcoes: [
                'Nível de satisfação',
                'Cor dos olhos',
                'Estado civil',
                'País de origem'
            ],
            correta: 0,
            explicacao: 'Nível de satisfação é ordinal: Ruim < Regular < Bom < Ótimo.'
        },
        // Variáveis Discretas e Contínuas
        {
            id: 222,
            pergunta: 'Para variáveis quantitativas discretas, como se faz o Rol?',
            opcoes: [
                'Ordenar em ordem crescente (0, 0, 1, 1, 2, 2, 3, 4)',
                'Não ordenar',
                'Ordenar decrescente',
                'Ordenar aleatoriamente'
            ],
            correta: 0,
            explicacao: 'Variáveis discretas são ordenadas em ordem crescente.'
        },
        {
            id: 223,
            pergunta: 'Exemplo de variável quantitativa discreta?',
            opcoes: [
                'Número de filhos',
                'Altura',
                'Peso',
                'Temperatura'
            ],
            correta: 0,
            explicacao: 'Número de filhos é discreto: 0, 1, 2, 3, 4...'
        },
        {
            id: 224,
            pergunta: 'Para variáveis quantitativas contínuas, como se faz o Rol?',
            opcoes: [
                'Ordenar em ordem crescente (1,58; 1,62; 1,65; 1,70)',
                'Não ordenar',
                'Ordenar aleatoriamente',
                'Ordenar por categoria'
            ],
            correta: 0,
            explicacao: 'Variáveis contínuas são ordenadas em ordem crescente.'
        },
        {
            id: 225,
            pergunta: 'Exemplo de variável quantitativa contínua?',
            opcoes: [
                'Altura',
                'Número de carros',
                'Quantidade de irmãos',
                'Número de acidentes'
            ],
            correta: 0,
            explicacao: 'Altura é contínua: 1,58; 1,62; 1,65; 1,70...'
        },
        // Ferramentas - Excel
        {
            id: 226,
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
            id: 227,
            pergunta: 'No Excel, como ordenar uma coluna em ordem crescente?',
            opcoes: [
                'Selecionar a coluna e usar "Classificar Crescente"',
                'Usar a função =ORDEM',
                'Usar a função =SOMA',
                'Usar a função =CONT.SE'
            ],
            correta: 0,
            explicacao: 'Para ordenar, selecionamos a coluna e usamos "Classificar Crescente".'
        },
        // Ferramentas - MySQL
        {
            id: 228,
            pergunta: 'No MySQL, qual comando ordena os resultados em ordem crescente?',
            opcoes: [
                'ORDER BY coluna ASC',
                'ORDER BY coluna DESC',
                'SORT BY coluna',
                'GROUP BY coluna'
            ],
            correta: 0,
            explicacao: 'ORDER BY coluna ASC ordena os resultados em ordem crescente.'
        },
        {
            id: 229,
            pergunta: 'No MySQL, qual comando conta quantos registros existem em cada grupo?',
            opcoes: [
                'COUNT(*)',
                'SUM(*)',
                'AVG(*)',
                'MAX(*)'
            ],
            correta: 0,
            explicacao: 'COUNT(*) conta o número de registros em cada grupo.'
        },
        // Ferramentas - Python
        {
            id: 230,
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
        {
            id: 231,
            pergunta: 'No Python com pandas, qual função ordena os valores de uma coluna?',
            opcoes: [
                'df["coluna"].sort_values()',
                'df["coluna"].value_counts()',
                'df["coluna"].order()',
                'df["coluna"].sort()'
            ],
            correta: 0,
            explicacao: 'sort_values() ordena os valores em ordem crescente.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (80+ no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_AULA1,
        ...PERGUNTAS_AULA2,
        ...PERGUNTAS_AULA3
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
                    <span class="exercise-topic">Módulo 1</span>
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
        
        // 70% de 10 = 7 acertos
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
            btnProximoModulo.textContent = '🚀 Avançar para Módulo 2 →';
            
            btnRefazer.textContent = '🔄 Refazer Exercício';
            btnRefazer.className = 'btn btn-secondary';
            
            salvarProgresso(1, 100);
            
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
            window.location.href = '../modulo2/aula1.html';
        } else {
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios Completos - Módulo 1 carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (baseadas nos 3 HTMLs)`);
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});