/**
 * EXERCÍCIOS - MÓDULO 5 (MEDIDAS DE DISPERSÃO)
 *
 * 160+ perguntas no total:
 * - 60% (96 perguntas) do Módulo 5 (Amplitude, Variância, Desvio Padrão, CV)
 * - 40% (64 perguntas) dos Módulos anteriores (1, 2, 3, 4)
 *
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 64 perguntas)
    // Módulos 1, 2, 3, 4
    // ============================================
    const PERGUNTAS_ANTERIORES = [
        // ---- MÓDULO 1: O que é Estatística? (8 perguntas) ----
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
        {
            id: 7,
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
            id: 8,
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

        // ---- MÓDULO 2: Conceitos Básicos e Escalas (16 perguntas) ----
        {
            id: 9,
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
            id: 10,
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
            id: 11,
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
            id: 12,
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
            id: 13,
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
            id: 14,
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
            id: 15,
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
            id: 16,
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
            id: 17,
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
            id: 18,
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
            id: 19,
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
            id: 20,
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
            id: 21,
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
            id: 22,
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
        {
            id: 23,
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
        {
            id: 24,
            pergunta: 'Qual é a notação para intervalo que inclui o limite inferior e exclui o superior?',
            opcoes: [
                '[a, b[',
                '(a, b]',
                '[a, b]',
                '(a, b)'
            ],
            correta: 0,
            explicacao: '[a, b[ significa que "a" está incluído e "b" está excluído.'
        },

        // ---- MÓDULO 3: Frequências e Agrupamentos (20 perguntas) ----
        {
            id: 25,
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
            id: 26,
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
            id: 27,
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
            id: 28,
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
            id: 29,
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
            id: 30,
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
            id: 31,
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
            id: 32,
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
            id: 33,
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
            id: 34,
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
            id: 35,
            pergunta: 'O que é Amplitude Total (AT)?',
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
            id: 36,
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
            id: 37,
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
            id: 38,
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
            id: 39,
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
            id: 40,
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
            id: 41,
            pergunta: 'Qual a fórmula da média aritmética simples?',
            opcoes: [
                'x̄ = Σx / n',
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'H = n / Σ(1/xᵢ)',
                'Mo = valor mais frequente'
            ],
            correta: 0,
            explicacao: 'A média aritmética simples é calculada por x̄ = Σx / n.'
        },
        {
            id: 42,
            pergunta: 'Qual é a principal desvantagem da média aritmética?',
            opcoes: [
                'É sensível a valores extremos (outliers)',
                'Não funciona com números negativos',
                'Só pode ser usada com dados qualitativos',
                'Não permite comparação entre conjuntos'
            ],
            correta: 0,
            explicacao: 'A média aritmética é extremamente sensível a valores extremos (outliers).'
        },
        {
            id: 43,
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
            id: 44,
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

        // ---- MÓDULO 4: Gráficos, Mediana, Moda (20 perguntas) ----
        {
            id: 45,
            pergunta: 'O que é um histograma?',
            opcoes: [
                'Um gráfico de barras que representa a distribuição de frequências de um conjunto de dados',
                'Um gráfico de linhas que conecta pontos médios',
                'Um gráfico de setores que mostra proporções',
                'Um diagrama de caixa que mostra dispersão'
            ],
            correta: 0,
            explicacao: 'Um histograma é um gráfico de barras que representa a distribuição de frequências de um conjunto de dados.'
        },
        {
            id: 46,
            pergunta: 'No histograma, as barras são:',
            opcoes: [
                'Encostadas (sem espaços)',
                'Com espaços entre elas',
                'Todas da mesma altura',
                'Ordenadas alfabeticamente'
            ],
            correta: 0,
            explicacao: 'Em um histograma, as barras são encostadas, representando limites contínuos.'
        },
        {
            id: 47,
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
            id: 48,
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
            id: 49,
            pergunta: 'O que é a mediana?',
            opcoes: [
                'O valor central de um conjunto de dados ordenados',
                'A soma dos valores dividida pelo número de elementos',
                'O valor que aparece com mais frequência',
                'A média dos valores extremos'
            ],
            correta: 0,
            explicacao: 'A mediana é o valor central de um conjunto de dados ordenados.'
        },
        {
            id: 50,
            pergunta: 'Qual é a principal vantagem da mediana sobre a média?',
            opcoes: [
                'É robusta a outliers (valores extremos)',
                'Usa todos os dados',
                'É mais fácil de calcular',
                'É sempre um número inteiro'
            ],
            correta: 0,
            explicacao: 'A mediana é robusta a outliers, não sendo afetada por valores extremos.'
        },
        {
            id: 51,
            pergunta: 'Para n ímpar, qual é a posição da mediana?',
            opcoes: [
                '(n + 1) / 2',
                'n / 2',
                'n / 2 + 1',
                'n - 1 / 2'
            ],
            correta: 0,
            explicacao: 'Para n ímpar, a mediana está na posição (n + 1) / 2.'
        },
        {
            id: 52,
            pergunta: 'Para n par, como se calcula a mediana?',
            opcoes: [
                'Média dos dois valores centrais (posições n/2 e n/2 + 1)',
                'O valor da posição n/2',
                'O valor da posição n/2 + 1',
                'A moda dos valores centrais'
            ],
            correta: 0,
            explicacao: 'Para n par, a mediana é a média dos dois valores centrais.'
        },
        {
            id: 53,
            pergunta: 'O que é a moda?',
            opcoes: [
                'O valor que aparece com maior frequência em um conjunto de dados',
                'O valor central de um conjunto ordenado',
                'A soma dos valores dividida pelo número de elementos',
                'A diferença entre o máximo e o mínimo'
            ],
            correta: 0,
            explicacao: 'A moda é o valor que aparece com maior frequência.'
        },
        {
            id: 54,
            pergunta: 'Qual é a única medida de tendência central que pode ser usada com dados nominais?',
            opcoes: [
                'Moda',
                'Mediana',
                'Média',
                'Todas as três'
            ],
            correta: 0,
            explicacao: 'A moda é a única medida de tendência central que pode ser usada com dados nominais.'
        },
        {
            id: 55,
            pergunta: 'Um conjunto de dados com um valor que se repete mais é chamado de:',
            opcoes: [
                'Unimodal',
                'Bimodal',
                'Multimodal',
                'Amodal'
            ],
            correta: 0,
            explicacao: 'Unimodal significa que há um único valor com maior frequência.'
        },
        {
            id: 56,
            pergunta: 'Um conjunto de dados com dois valores com a mesma frequência máxima é chamado de:',
            opcoes: [
                'Bimodal',
                'Unimodal',
                'Multimodal',
                'Amodal'
            ],
            correta: 0,
            explicacao: 'Bimodal significa que há dois valores com a mesma frequência máxima.'
        },
        {
            id: 57,
            pergunta: 'O que é um Boxplot (Diagrama de Caixa)?',
            opcoes: [
                'Um gráfico que resume a distribuição usando mínimo, Q1, mediana, Q3 e máximo',
                'Um gráfico de barras encostadas',
                'Um gráfico de linhas que conecta pontos médios',
                'Um gráfico de setores'
            ],
            correta: 0,
            explicacao: 'O Boxplot resume a distribuição usando 5 medidas: mínimo, Q1, mediana, Q3 e máximo.'
        },
        {
            id: 58,
            pergunta: 'No Boxplot, o que representa a linha dentro da caixa?',
            opcoes: [
                'A mediana',
                'A média',
                'A moda',
                'O Q1'
            ],
            correta: 0,
            explicacao: 'A linha dentro da caixa do Boxplot representa a mediana.'
        },
        {
            id: 59,
            pergunta: 'O que é o IQR (Intervalo Interquartil) no Boxplot?',
            opcoes: [
                'Q3 - Q1',
                'Q1 - Q3',
                'Máximo - Mínimo',
                'Mediana - Q1'
            ],
            correta: 0,
            explicacao: 'IQR = Q3 - Q1, medindo a dispersão do meio dos dados.'
        },
        {
            id: 60,
            pergunta: 'Como são identificados os outliers no Boxplot?',
            opcoes: [
                'Valores além das cercas: Q1 - 1,5×IQR e Q3 + 1,5×IQR',
                'Valores acima da média',
                'Valores abaixo da mediana',
                'Valores iguais à moda'
            ],
            correta: 0,
            explicacao: 'Outliers são valores além das cercas: Q1 - 1,5×IQR e Q3 + 1,5×IQR.'
        },
        {
            id: 61,
            pergunta: 'Em uma distribuição unimodal simétrica, qual relação entre as medidas?',
            opcoes: [
                'Média = Mediana = Moda',
                'Média > Mediana > Moda',
                'Média < Mediana < Moda',
                'Não há relação'
            ],
            correta: 0,
            explicacao: 'Em uma distribuição unimodal simétrica, as três medidas são iguais.'
        },
        {
            id: 62,
            pergunta: 'Qual pergunta o histograma ajuda a responder?',
            opcoes: [
                '"Onde os dados estão concentrados?"',
                '"Qual é a média exata?"',
                '"Qual é a mediana exata?"',
                '"Quantos outliers existem?"'
            ],
            correta: 0,
            explicacao: 'O histograma ajuda a responder: "Onde os dados estão concentrados?"'
        },
        {
            id: 63,
            pergunta: 'Qual pergunta a ogiva ajuda a responder?',
            opcoes: [
                '"Quantos dados estão abaixo de um determinado valor X?"',
                '"Qual é a forma da distribuição?"',
                '"Qual é a tendência dos dados?"',
                '"Há outliers nos dados?"'
            ],
            correta: 0,
            explicacao: 'A ogiva ajuda a responder: "Quantos dados estão abaixo de um valor X?"'
        },
        {
            id: 64,
            pergunta: 'Qual pergunta o Boxplot ajuda a responder?',
            opcoes: [
                '"Há valores extremos (outliers) nos dados?"',
                '"Qual é a forma da distribuição?"',
                '"Qual é a tendência dos dados?"',
                '"Quantos dados estão abaixo de X?"'
            ],
            correta: 0,
            explicacao: 'O Boxplot ajuda a responder: "Há outliers nos dados?"'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 5 (60% = 96 perguntas)
    // Aula 1: Amplitude Total (20 perguntas)
    // Aula 2: Variância (28 perguntas)
    // Aula 3: Desvio Padrão (28 perguntas)
    // Aula 4: Coeficiente de Variação (20 perguntas)
    // ============================================
    const PERGUNTAS_MODULO5 = [

        // ==========================================
        // AULA 1: AMPLITUDE TOTAL (20 perguntas)
        // ==========================================
        {
            id: 101,
            pergunta: 'O que são medidas de dispersão?',
            opcoes: [
                'Estatísticas que descrevem o grau de afastamento dos valores em relação à média ou entre si',
                'Estatísticas que indicam o valor central dos dados',
                'Estatísticas que mostram a frequência de cada valor',
                'Estatísticas que organizam os dados em ordem crescente'
            ],
            correta: 0,
            explicacao: 'Medidas de dispersão descrevem o grau de afastamento dos valores em relação à média ou entre si.'
        },
        {
            id: 102,
            pergunta: 'O que é a Amplitude Total (AT)?',
            opcoes: [
                'A diferença entre o maior e o menor valor de um conjunto de dados',
                'A soma de todos os valores dividida pelo número de elementos',
                'O valor que aparece com maior frequência',
                'A raiz quadrada da variância'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é a diferença entre o maior e o menor valor: AT = Máx - Mín.'
        },
        {
            id: 103,
            pergunta: 'Qual é a fórmula da Amplitude Total?',
            opcoes: [
                'AT = x_máx − x_mín',
                'AT = x_máx + x_mín',
                'AT = x_máx / x_mín',
                'AT = (x_máx + x_mín) / 2'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é calculada por AT = x_máx − x_mín.'
        },
        {
            id: 104,
            pergunta: 'Dados: 2, 5, 7, 8, 10. Qual é a Amplitude Total?',
            opcoes: [
                '8',
                '7',
                '10',
                '5'
            ],
            correta: 0,
            explicacao: 'Máximo = 10, Mínimo = 2, AT = 10 − 2 = 8.'
        },
        {
            id: 105,
            pergunta: 'Dados: 19, 22, 23, 24, 27, 29, 31, 35. Qual é a Amplitude Total?',
            opcoes: [
                '16',
                '19',
                '35',
                '12'
            ],
            correta: 0,
            explicacao: 'Máximo = 35, Mínimo = 19, AT = 35 − 19 = 16.'
        },
        {
            id: 106,
            pergunta: 'Qual é a principal vantagem da Amplitude Total?',
            opcoes: [
                'É muito fácil de calcular e entender',
                'Usa todos os dados',
                'É robusta a outliers',
                'Indica como os dados estão distribuídos entre os extremos'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é muito fácil de calcular e entender.'
        },
        {
            id: 107,
            pergunta: 'Qual é a principal desvantagem da Amplitude Total?',
            opcoes: [
                'É muito sensível a outliers (valores extremos)',
                'É difícil de calcular',
                'Usa todos os dados',
                'É uma medida relativa'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é muito sensível a outliers.'
        },
        {
            id: 108,
            pergunta: 'Por que a Amplitude Total é limitada como medida de dispersão?',
            opcoes: [
                'Usa apenas dois valores (máximo e mínimo)',
                'É muito difícil de calcular',
                'Não é sensível a outliers',
                'Não pode ser usada com dados numéricos'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total usa apenas dois valores (máximo e mínimo).'
        },
        {
            id: 109,
            pergunta: 'Dois conjuntos têm a mesma amplitude (10). O que isso significa?',
            opcoes: [
                'A diferença entre o máximo e o mínimo é a mesma, mas a distribuição pode ser diferente',
                'Os conjuntos são idênticos',
                'Os conjuntos têm a mesma média',
                'Os conjuntos têm a mesma mediana'
            ],
            correta: 0,
            explicacao: 'A mesma amplitude significa que a diferença entre máximo e mínimo é igual, mas a distribuição pode ser diferente.'
        },
        {
            id: 110,
            pergunta: 'No Boxplot, a Amplitude Total é representada por:',
            opcoes: [
                'A distância do mínimo ao máximo',
                'A distância de Q1 a Q3',
                'A linha dentro da caixa',
                'O ponto médio da caixa'
            ],
            correta: 0,
            explicacao: 'No Boxplot, a Amplitude Total é a distância do mínimo ao máximo.'
        },
        {
            id: 111,
            pergunta: 'Se você tem dados com outliers, a Amplitude Total:',
            opcoes: [
                'É distorcida pelos outliers',
                'Não é afetada pelos outliers',
                'É a medida mais adequada',
                'É igual à mediana'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é distorcida por outliers, pois usa o máximo e o mínimo.'
        },
        {
            id: 112,
            pergunta: 'A Amplitude Total é uma medida de dispersão:',
            opcoes: [
                'Absoluta',
                'Relativa',
                'Percentual',
                'Adimensional'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é uma medida de dispersão absoluta, na unidade dos dados.'
        },
        {
            id: 113,
            pergunta: 'Qual é a Amplitude Total dos valores: 100, 150, 200, 250, 300?',
            opcoes: [
                '200',
                '100',
                '300',
                '150'
            ],
            correta: 0,
            explicacao: 'Máximo = 300, Mínimo = 100, AT = 300 − 100 = 200.'
        },
        {
            id: 114,
            pergunta: 'A Amplitude Total é útil para:',
            opcoes: [
                'Uma primeira visão da dispersão dos dados',
                'Análises estatísticas avançadas',
                'Comparar conjuntos com médias diferentes',
                'Identificar a mediana'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é útil para uma primeira visão da dispersão dos dados.'
        },
        {
            id: 115,
            pergunta: 'A Amplitude Total com amostras grandes tende a:',
            opcoes: [
                'Aumentar artificialmente',
                'Diminuir artificialmente',
                'Permanecer constante',
                'Ser igual à média'
            ],
            correta: 0,
            explicacao: 'Com amostras grandes, a Amplitude Total tende a aumentar artificialmente.'
        },
        {
            id: 116,
            pergunta: 'Se o maior valor é 50 e o menor é 10, qual é a Amplitude Total?',
            opcoes: [
                '40',
                '50',
                '10',
                '60'
            ],
            correta: 0,
            explicacao: 'AT = 50 − 10 = 40.'
        },
        {
            id: 117,
            pergunta: 'A Amplitude Total é expressa na mesma unidade dos dados?',
            opcoes: [
                'Sim',
                'Não, é ao quadrado',
                'Não, é adimensional',
                'Não, é em porcentagem'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é expressa na mesma unidade dos dados.'
        },
        {
            id: 118,
            pergunta: 'Qual é a principal limitação da Amplitude Total?',
            opcoes: [
                'Não indica como os dados estão distribuídos entre os extremos',
                'É difícil de calcular',
                'Não pode ser usada com dados numéricos',
                'É uma medida relativa'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total não indica como os dados estão distribuídos entre os extremos.'
        },
        {
            id: 119,
            pergunta: 'A Amplitude Total é uma medida de dispersão:',
            opcoes: [
                'Simples e rápida de obter',
                'Complexa e demorada',
                'Apenas para dados categóricos',
                'Que usa todos os dados'
            ],
            correta: 0,
            explicacao: 'A Amplitude Total é simples e rápida de obter.'
        },
        {
            id: 120,
            pergunta: 'Se os dados são muito homogêneos, a Amplitude Total tende a ser:',
            opcoes: [
                'Pequena',
                'Grande',
                'Zero',
                'Igual à média'
            ],
            correta: 0,
            explicacao: 'Se os dados são muito homogêneos, a Amplitude Total tende a ser pequena.'
        },

        // ==========================================
        // AULA 2: VARIÂNCIA (28 perguntas)
        // ==========================================
        {
            id: 121,
            pergunta: 'O que é a variância populacional (σ²)?',
            opcoes: [
                'A média dos quadrados dos desvios de cada valor em relação à média populacional',
                'A raiz quadrada da média dos desvios',
                'A diferença entre o máximo e o mínimo',
                'O valor que aparece com maior frequência'
            ],
            correta: 0,
            explicacao: 'A variância populacional é a média dos quadrados dos desvios em relação à média populacional.'
        },
        {
            id: 122,
            pergunta: 'Qual é a fórmula da variância populacional (σ²)?',
            opcoes: [
                'σ² = Σ(xᵢ − μ)² / N',
                'σ² = Σ(xᵢ − x̄)² / n',
                'σ² = Σ(xᵢ − μ)² / (N−1)',
                'σ² = √(Σ(xᵢ − μ)² / N)'
            ],
            correta: 0,
            explicacao: 'A variância populacional é σ² = Σ(xᵢ − μ)² / N.'
        },
        {
            id: 123,
            pergunta: 'Qual é a fórmula da variância amostral (s²)?',
            opcoes: [
                's² = Σ(xᵢ − x̄)² / (n−1)',
                's² = Σ(xᵢ − x̄)² / n',
                's² = Σ(xᵢ − μ)² / N',
                's² = √(Σ(xᵢ − x̄)² / (n−1))'
            ],
            correta: 0,
            explicacao: 'A variância amostral é s² = Σ(xᵢ − x̄)² / (n−1).'
        },
        {
            id: 124,
            pergunta: 'Qual é a principal diferença entre variância populacional e amostral?',
            opcoes: [
                'A amostral divide por n−1 (graus de liberdade)',
                'A populacional divide por n−1',
                'A amostral usa a média populacional (μ)',
                'Não há diferença'
            ],
            correta: 0,
            explicacao: 'A variância amostral divide por n−1 para corrigir o viés.'
        },
        {
            id: 125,
            pergunta: 'Por que elevamos os desvios ao quadrado na variância?',
            opcoes: [
                'Para eliminar os sinais negativos e penalizar desvios maiores',
                'Para facilitar o cálculo',
                'Para usar números inteiros',
                'Para tornar a medida negativa'
            ],
            correta: 0,
            explicacao: 'Elevamos ao quadrado para eliminar sinais negativos e penalizar desvios maiores.'
        },
        {
            id: 126,
            pergunta: 'Qual é a unidade da variância?',
            opcoes: [
                'A unidade dos dados ao quadrado (ex: anos², R$²)',
                'A mesma unidade dos dados',
                'Adimensional (sem unidade)',
                'Porcentagem (%)'
            ],
            correta: 0,
            explicacao: 'A variância tem a unidade dos dados ao quadrado.'
        },
        {
            id: 127,
            pergunta: 'Por que a variância é difícil de interpretar diretamente?',
            opcoes: [
                'Porque a unidade está ao quadrado',
                'Porque é sempre negativa',
                'Porque usa apenas dois valores',
                'Porque não é sensível a outliers'
            ],
            correta: 0,
            explicacao: 'A variância é difícil de interpretar porque a unidade está ao quadrado.'
        },
        {
            id: 128,
            pergunta: 'Qual é a relação entre variância e desvio padrão?',
            opcoes: [
                'O desvio padrão é a raiz quadrada da variância',
                'A variância é a raiz quadrada do desvio padrão',
                'São medidas independentes',
                'Não há relação'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é a raiz quadrada da variância.'
        },
        {
            id: 129,
            pergunta: 'A variância sempre é:',
            opcoes: [
                'Não negativa (≥ 0)',
                'Negativa',
                'Igual à média',
                'Igual à mediana'
            ],
            correta: 0,
            explicacao: 'A variância sempre é não negativa (≥ 0).'
        },
        {
            id: 130,
            pergunta: 'Se todos os dados são iguais, qual é o valor da variância?',
            opcoes: [
                '0',
                '1',
                'Igual à média',
                'Não pode ser calculada'
            ],
            correta: 0,
            explicacao: 'Se todos os dados são iguais, a variância é 0.'
        },
        {
            id: 131,
            pergunta: 'Qual é o símbolo da variância populacional?',
            opcoes: [
                'σ² (sigma ao quadrado)',
                's²',
                'σ',
                's'
            ],
            correta: 0,
            explicacao: 'O símbolo da variância populacional é σ².'
        },
        {
            id: 132,
            pergunta: 'Qual é o símbolo da variância amostral?',
            opcoes: [
                's²',
                'σ²',
                'σ',
                's'
            ],
            correta: 0,
            explicacao: 'O símbolo da variância amostral é s².'
        },
        {
            id: 133,
            pergunta: 'A variância populacional é calculada dividindo por:',
            opcoes: [
                'N (tamanho da população)',
                'n−1 (graus de liberdade)',
                'n (tamanho da amostra)',
                'N−1'
            ],
            correta: 0,
            explicacao: 'A variância populacional divide por N.'
        },
        {
            id: 134,
            pergunta: 'A variância amostral é calculada dividindo por:',
            opcoes: [
                'n−1 (graus de liberdade)',
                'N (tamanho da população)',
                'n (tamanho da amostra)',
                'N−1'
            ],
            correta: 0,
            explicacao: 'A variância amostral divide por n−1.'
        },
        {
            id: 135,
            pergunta: 'Por que usamos n−1 na variância amostral?',
            opcoes: [
                'Para corrigir o viés da estimativa',
                'Para tornar o cálculo mais fácil',
                'Para usar números inteiros',
                'Para tornar a medida negativa'
            ],
            correta: 0,
            explicacao: 'Usamos n−1 para corrigir o viés da estimativa da variância populacional.'
        },
        {
            id: 136,
            pergunta: 'Dados: 19, 22, 23, 24, 27, 29, 31, 35 (N=8). Qual é a variância populacional? (use μ=26,25)',
            opcoes: [
                '24,19',
                '27,64',
                '4,92',
                '5,26'
            ],
            correta: 0,
            explicacao: 'σ² = Σ(xᵢ − μ)² / N = 193,50 / 8 = 24,19.'
        },
        {
            id: 137,
            pergunta: 'Dados: 19, 22, 23, 24, 27, 29, 31, 35 (n=8). Qual é a variância amostral? (use x̄=26,25)',
            opcoes: [
                '27,64',
                '24,19',
                '5,26',
                '4,92'
            ],
            correta: 0,
            explicacao: 's² = Σ(xᵢ − x̄)² / (n−1) = 193,50 / 7 = 27,64.'
        },
        {
            id: 138,
            pergunta: 'A variância é uma medida de dispersão:',
            opcoes: [
                'Absoluta',
                'Relativa',
                'Percentual',
                'Adimensional'
            ],
            correta: 0,
            explicacao: 'A variância é uma medida de dispersão absoluta.'
        },
        {
            id: 139,
            pergunta: 'A variância é sensível a outliers?',
            opcoes: [
                'Sim, porque eleva os desvios ao quadrado',
                'Não, é robusta a outliers',
                'Sim, mas menos que a amplitude',
                'Não, é igual à mediana'
            ],
            correta: 0,
            explicacao: 'A variância é sensível a outliers porque eleva os desvios ao quadrado.'
        },
        {
            id: 140,
            pergunta: 'Qual é a soma dos desvios em relação à média?',
            opcoes: [
                'Sempre zero',
                'Sempre positiva',
                'Sempre negativa',
                'Variável'
            ],
            correta: 0,
            explicacao: 'A soma dos desvios em relação à média é sempre zero.'
        },
        {
            id: 141,
            pergunta: 'A variância é base para:',
            opcoes: [
                'O desvio padrão',
                'A média',
                'A mediana',
                'A moda'
            ],
            correta: 0,
            explicacao: 'A variância é a base para o desvio padrão.'
        },
        {
            id: 142,
            pergunta: 'Se a variância populacional é 25, qual é o desvio padrão populacional?',
            opcoes: [
                '5',
                '25',
                '625',
                'Não pode ser calculado'
            ],
            correta: 0,
            explicacao: 'σ = √25 = 5.'
        },
        {
            id: 143,
            pergunta: 'A variância populacional é calculada usando:',
            opcoes: [
                'A média populacional (μ)',
                'A média amostral (x̄)',
                'A mediana',
                'A moda'
            ],
            correta: 0,
            explicacao: 'A variância populacional usa a média populacional (μ).'
        },
        {
            id: 144,
            pergunta: 'A variância amostral é calculada usando:',
            opcoes: [
                'A média amostral (x̄)',
                'A média populacional (μ)',
                'A mediana',
                'A moda'
            ],
            correta: 0,
            explicacao: 'A variância amostral usa a média amostral (x̄).'
        },
        {
            id: 145,
            pergunta: 'O que a variância mede?',
            opcoes: [
                'O grau de dispersão dos dados em relação à média',
                'O valor central dos dados',
                'A frequência de cada valor',
                'A diferença entre máximo e mínimo'
            ],
            correta: 0,
            explicacao: 'A variância mede o grau de dispersão dos dados em relação à média.'
        },
        {
            id: 146,
            pergunta: 'A variância é uma medida de:',
            opcoes: [
                'Dispersão',
                'Tendência central',
                'Posição',
                'Frequência'
            ],
            correta: 0,
            explicacao: 'A variância é uma medida de dispersão.'
        },
        {
            id: 147,
            pergunta: 'No Excel, qual função calcula a variância populacional?',
            opcoes: [
                '=VAR.P()',
                '=VAR.A()',
                '=VAR()',
                '=VARP()'
            ],
            correta: 0,
            explicacao: 'A função =VAR.P() calcula a variância populacional no Excel.'
        },
        {
            id: 148,
            pergunta: 'No Excel, qual função calcula a variância amostral?',
            opcoes: [
                '=VAR.A()',
                '=VAR.P()',
                '=VAR()',
                '=VARP()'
            ],
            correta: 0,
            explicacao: 'A função =VAR.A() calcula a variância amostral no Excel.'
        },

        // ==========================================
        // AULA 3: DESVIO PADRÃO (28 perguntas)
        // ==========================================
        {
            id: 149,
            pergunta: 'O que é o desvio padrão?',
            opcoes: [
                'A raiz quadrada da variância',
                'A média dos desvios em relação à média',
                'A diferença entre o máximo e o mínimo',
                'O valor que aparece com maior frequência'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é a raiz quadrada da variância.'
        },
        {
            id: 150,
            pergunta: 'Qual é a fórmula do desvio padrão populacional (σ)?',
            opcoes: [
                'σ = √(Σ(xᵢ − μ)² / N)',
                'σ = Σ(xᵢ − μ)² / N',
                'σ = √(Σ(xᵢ − x̄)² / (n−1))',
                'σ = Σ(xᵢ − μ)² / (N−1)'
            ],
            correta: 0,
            explicacao: 'O desvio padrão populacional é σ = √(Σ(xᵢ − μ)² / N).'
        },
        {
            id: 151,
            pergunta: 'Qual é a fórmula do desvio padrão amostral (s)?',
            opcoes: [
                's = √(Σ(xᵢ − x̄)² / (n−1))',
                's = √(Σ(xᵢ − x̄)² / n)',
                's = Σ(xᵢ − x̄)² / (n−1)',
                's = √(Σ(xᵢ − μ)² / N)'
            ],
            correta: 0,
            explicacao: 'O desvio padrão amostral é s = √(Σ(xᵢ − x̄)² / (n−1)).'
        },
        {
            id: 152,
            pergunta: 'Qual é a principal vantagem do desvio padrão sobre a variância?',
            opcoes: [
                'É expresso na mesma unidade dos dados',
                'É mais fácil de calcular',
                'É menos sensível a outliers',
                'Usa apenas dois valores'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é expresso na mesma unidade dos dados.'
        },
        {
            id: 153,
            pergunta: 'Qual é a Regra Empírica (68-95-99,7)?',
            opcoes: [
                '68% dos dados estão a 1 DP, 95% a 2 DP, 99,7% a 3 DP da média',
                '68% dos dados estão a 2 DP, 95% a 1 DP da média',
                'Todos os dados estão a 1 DP da média',
                'A média é igual à mediana'
            ],
            correta: 0,
            explicacao: 'A Regra Empírica: 68% a 1 DP, 95% a 2 DP, 99,7% a 3 DP da média.'
        },
        {
            id: 154,
            pergunta: 'Para distribuições normais, a Regra Empírica se aplica:',
            opcoes: [
                'Sim, para distribuições com formato de sino',
                'Não, apenas para distribuições assimétricas',
                'Sim, para qualquer distribuição',
                'Não, apenas para dados categóricos'
            ],
            correta: 0,
            explicacao: 'A Regra Empírica se aplica a distribuições com formato de sino (normais).'
        },
        {
            id: 155,
            pergunta: 'Qual é a unidade do desvio padrão?',
            opcoes: [
                'A mesma unidade dos dados',
                'A unidade dos dados ao quadrado',
                'Adimensional (sem unidade)',
                'Porcentagem (%)'
            ],
            correta: 0,
            explicacao: 'O desvio padrão tem a mesma unidade dos dados.'
        },
        {
            id: 156,
            pergunta: 'Um desvio padrão pequeno indica que os dados são:',
            opcoes: [
                'Homogêneos (próximos da média)',
                'Heterogêneos (espalhados)',
                'Assimétricos',
                'Categóricos'
            ],
            correta: 0,
            explicacao: 'Um desvio padrão pequeno indica dados homogêneos (próximos da média).'
        },
        {
            id: 157,
            pergunta: 'Um desvio padrão grande indica que os dados são:',
            opcoes: [
                'Heterogêneos (espalhados)',
                'Homogêneos (próximos da média)',
                'Simétricos',
                'Normais'
            ],
            correta: 0,
            explicacao: 'Um desvio padrão grande indica dados heterogêneos (espalhados).'
        },
        {
            id: 158,
            pergunta: 'Qual é o símbolo do desvio padrão populacional?',
            opcoes: [
                'σ (sigma)',
                's',
                'σ²',
                's²'
            ],
            correta: 0,
            explicacao: 'O símbolo do desvio padrão populacional é σ (sigma).'
        },
        {
            id: 159,
            pergunta: 'Qual é o símbolo do desvio padrão amostral?',
            opcoes: [
                's',
                'σ',
                's²',
                'σ²'
            ],
            correta: 0,
            explicacao: 'O símbolo do desvio padrão amostral é s.'
        },
        {
            id: 160,
            pergunta: 'Dados: 19, 22, 23, 24, 27, 29, 31, 35 (N=8). Qual é o desvio padrão populacional? (σ²=24,19)',
            opcoes: [
                '4,92',
                '5,26',
                '24,19',
                '27,64'
            ],
            correta: 0,
            explicacao: 'σ = √24,19 = 4,92.'
        },
        {
            id: 161,
            pergunta: 'Dados: 19, 22, 23, 24, 27, 29, 31, 35 (n=8). Qual é o desvio padrão amostral? (s²=27,64)',
            opcoes: [
                '5,26',
                '4,92',
                '27,64',
                '24,19'
            ],
            correta: 0,
            explicacao: 's = √27,64 = 5,26.'
        },
        {
            id: 162,
            pergunta: 'O desvio padrão é uma medida de dispersão:',
            opcoes: [
                'Absoluta',
                'Relativa',
                'Percentual',
                'Adimensional'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é uma medida de dispersão absoluta.'
        },
        {
            id: 163,
            pergunta: 'O desvio padrão é sensível a outliers?',
            opcoes: [
                'Sim, assim como a variância',
                'Não, é robusto a outliers',
                'Sim, mas menos que a amplitude',
                'Não, é igual à mediana'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é sensível a outliers, assim como a variância.'
        },
        {
            id: 164,
            pergunta: 'No Excel, qual função calcula o desvio padrão populacional?',
            opcoes: [
                '=DESVPAD.P()',
                '=DESVPAD.A()',
                '=DESVPAD()',
                '=STDEVP()'
            ],
            correta: 0,
            explicacao: 'A função =DESVPAD.P() calcula o desvio padrão populacional no Excel.'
        },
        {
            id: 165,
            pergunta: 'No Excel, qual função calcula o desvio padrão amostral?',
            opcoes: [
                '=DESVPAD.A()',
                '=DESVPAD.P()',
                '=DESVPAD()',
                '=STDEVP()'
            ],
            correta: 0,
            explicacao: 'A função =DESVPAD.A() calcula o desvio padrão amostral no Excel.'
        },
        {
            id: 166,
            pergunta: 'No Python, qual parâmetro do np.std() define o denominador?',
            opcoes: [
                'ddof (Delta Degrees of Freedom)',
                'axis',
                'keepdims',
                'out'
            ],
            correta: 0,
            explicacao: 'O parâmetro ddof define o denominador: ddof=0 (populacional), ddof=1 (amostral).'
        },
        {
            id: 167,
            pergunta: 'No Python, qual função calcula o desvio padrão amostral?',
            opcoes: [
                'np.std(dados, ddof=1)',
                'np.std(dados, ddof=0)',
                'np.std(dados)',
                'np.pstdev(dados)'
            ],
            correta: 0,
            explicacao: 'np.std(dados, ddof=1) calcula o desvio padrão amostral.'
        },
        {
            id: 168,
            pergunta: 'No SQL, qual função calcula o desvio padrão populacional?',
            opcoes: [
                'STDDEV_POP()',
                'STDDEV_SAMP()',
                'STDDEV()',
                'STDEV()'
            ],
            correta: 0,
            explicacao: 'A função STDDEV_POP() calcula o desvio padrão populacional no SQL.'
        },
        {
            id: 169,
            pergunta: 'No SQL, qual função calcula o desvio padrão amostral?',
            opcoes: [
                'STDDEV_SAMP()',
                'STDDEV_POP()',
                'STDDEV()',
                'STDEVP()'
            ],
            correta: 0,
            explicacao: 'A função STDDEV_SAMP() calcula o desvio padrão amostral no SQL.'
        },
        {
            id: 170,
            pergunta: 'Se o desvio padrão é 0, isso significa que:',
            opcoes: [
                'Todos os dados são iguais',
                'Os dados são muito dispersos',
                'A média é zero',
                'Não há dados'
            ],
            correta: 0,
            explicacao: 'Se o desvio padrão é 0, todos os dados são iguais.'
        },
        {
            id: 171,
            pergunta: 'O desvio padrão é uma medida de:',
            opcoes: [
                'Dispersão',
                'Tendência central',
                'Posição',
                'Frequência'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é uma medida de dispersão.'
        },
        {
            id: 172,
            pergunta: 'A Regra Empírica é aplicada em distribuições:',
            opcoes: [
                'Normais (formato de sino)',
                'Assimétricas',
                'Categóricas',
                'Discretas'
            ],
            correta: 0,
            explicacao: 'A Regra Empírica é aplicada em distribuições normais (formato de sino).'
        },
        {
            id: 173,
            pergunta: 'O desvio padrão é a medida de dispersão:',
            opcoes: [
                'Mais utilizada na estatística',
                'Menos utilizada',
                'Apenas para dados categóricos',
                'Apenas para dados ordinais'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é a medida de dispersão mais utilizada na estatística.'
        },
        {
            id: 174,
            pergunta: 'A variância e o desvio padrão são:',
            opcoes: [
                'Medidas de dispersão',
                'Medidas de tendência central',
                'Medidas de posição',
                'Medidas de frequência'
            ],
            correta: 0,
            explicacao: 'Tanto a variância quanto o desvio padrão são medidas de dispersão.'
        },
        {
            id: 175,
            pergunta: 'O desvio padrão populacional é calculado dividindo por:',
            opcoes: [
                'N (tamanho da população)',
                'n (tamanho da amostra)',
                'n−1 (graus de liberdade)',
                'N−1'
            ],
            correta: 0,
            explicacao: 'O desvio padrão populacional divide por N.'
        },
        {
            id: 176,
            pergunta: 'O desvio padrão amostral é calculado dividindo por:',
            opcoes: [
                'n−1 (graus de liberdade)',
                'N (tamanho da população)',
                'n (tamanho da amostra)',
                'N−1'
            ],
            correta: 0,
            explicacao: 'O desvio padrão amostral divide por n−1.'
        },

        // ==========================================
        // AULA 4: COEFICIENTE DE VARIAÇÃO (20 perguntas)
        // ==========================================
        {
            id: 177,
            pergunta: 'O que é o Coeficiente de Variação (CV)?',
            opcoes: [
                'Uma medida relativa de dispersão que expressa o desvio padrão como percentual da média',
                'Uma medida absoluta de dispersão',
                'A diferença entre o máximo e o mínimo',
                'O valor que aparece com maior frequência'
            ],
            correta: 0,
            explicacao: 'O CV expressa o desvio padrão como percentual da média.'
        },
        {
            id: 178,
            pergunta: 'Qual é a fórmula do Coeficiente de Variação (CV)?',
            opcoes: [
                'CV = (s / x̄) × 100',
                'CV = (x̄ / s) × 100',
                'CV = s × x̄ × 100',
                'CV = (s² / x̄) × 100'
            ],
            correta: 0,
            explicacao: 'CV = (s / x̄) × 100, onde s é o desvio padrão e x̄ é a média.'
        },
        {
            id: 179,
            pergunta: 'O Coeficiente de Variação é expresso em:',
            opcoes: [
                'Porcentagem (%)',
                'A mesma unidade dos dados',
                'Unidade ao quadrado',
                'Adimensional'
            ],
            correta: 0,
            explicacao: 'O CV é expresso em porcentagem (%).'
        },
        {
            id: 180,
            pergunta: 'Qual é a principal vantagem do CV sobre o desvio padrão?',
            opcoes: [
                'Permite comparar conjuntos com médias diferentes ou unidades diferentes',
                'É mais fácil de calcular',
                'É menos sensível a outliers',
                'Usa apenas dois valores'
            ],
            correta: 0,
            explicacao: 'O CV permite comparar conjuntos com médias diferentes ou unidades diferentes.'
        },
        {
            id: 181,
            pergunta: 'Um CV de 10% indica que:',
            opcoes: [
                'Os dados são homogêneos (baixa dispersão)',
                'Os dados são heterogêneos (alta dispersão)',
                'A média é 10',
                'O desvio padrão é 10'
            ],
            correta: 0,
            explicacao: 'Um CV de 10% indica dados homogêneos (baixa dispersão).'
        },
        {
            id: 182,
            pergunta: 'Um CV de 35% indica que:',
            opcoes: [
                'Os dados são heterogêneos (alta dispersão)',
                'Os dados são homogêneos (baixa dispersão)',
                'A média é 35',
                'O desvio padrão é 35'
            ],
            correta: 0,
            explicacao: 'Um CV de 35% indica dados heterogêneos (alta dispersão).'
        },
        {
            id: 183,
            pergunta: 'Qual é a classificação geral do CV?',
            opcoes: [
                '≤ 15% (baixo), 15%-30% (médio), > 30% (alto)',
                '≤ 30% (baixo), 30%-50% (médio), > 50% (alto)',
                '≤ 10% (baixo), 10%-20% (médio), > 20% (alto)',
                '≤ 50% (baixo), 50%-70% (médio), > 70% (alto)'
            ],
            correta: 0,
            explicacao: 'A classificação geral: ≤ 15% (baixo), 15%-30% (médio), > 30% (alto).'
        },
        {
            id: 184,
            pergunta: 'Se a média é 2.000 e o desvio padrão é 500, qual é o CV?',
            opcoes: [
                '25%',
                '20%',
                '30%',
                '40%'
            ],
            correta: 0,
            explicacao: 'CV = (500/2000) × 100 = 25%.'
        },
        {
            id: 185,
            pergunta: 'Se a média é 10.000 e o desvio padrão é 1.000, qual é o CV?',
            opcoes: [
                '10%',
                '15%',
                '20%',
                '30%'
            ],
            correta: 0,
            explicacao: 'CV = (1000/10000) × 100 = 10%.'
        },
        {
            id: 186,
            pergunta: 'Por que o CV é chamado de medida "relativa" de dispersão?',
            opcoes: [
                'Porque expressa a dispersão como porcentagem da média',
                'Porque usa apenas dois valores',
                'Porque é expresso em unidades absolutas',
                'Porque é sempre positivo'
            ],
            correta: 0,
            explicacao: 'O CV é relativo porque expressa a dispersão como porcentagem da média.'
        },
        {
            id: 187,
            pergunta: 'Em qual situação o CV NÃO deve ser usado?',
            opcoes: [
                'Quando a média é próxima de zero',
                'Quando a média é positiva',
                'Quando os dados são homogêneos',
                'Quando se quer comparar dois conjuntos'
            ],
            correta: 0,
            explicacao: 'O CV não deve ser usado quando a média é próxima de zero.'
        },
        {
            id: 188,
            pergunta: 'O CV é uma medida:',
            opcoes: [
                'Adimensional (sem unidade)',
                'Expressa na unidade dos dados',
                'Expressa na unidade ao quadrado',
                'Expressa em anos²'
            ],
            correta: 0,
            explicacao: 'O CV é adimensional, pois é uma porcentagem.'
        },
        {
            id: 189,
            pergunta: 'O CV permite comparar a dispersão de:',
            opcoes: [
                'Conjuntos com médias diferentes ou unidades diferentes',
                'Apenas conjuntos com a mesma média',
                'Apenas conjuntos com a mesma unidade',
                'Apenas dados categóricos'
            ],
            correta: 0,
            explicacao: 'O CV permite comparar conjuntos com médias diferentes ou unidades diferentes.'
        },
        {
            id: 190,
            pergunta: 'Se dois conjuntos têm o mesmo desvio padrão (10), mas médias diferentes (100 e 200), qual tem maior CV?',
            opcoes: [
                'O conjunto com média 100 (CV=10%)',
                'O conjunto com média 200 (CV=5%)',
                'Ambos têm o mesmo CV',
                'Não é possível calcular'
            ],
            correta: 0,
            explicacao: 'CV1 = 10/100×100 = 10%, CV2 = 10/200×100 = 5%. O conjunto com média 100 tem maior CV.'
        },
        {
            id: 191,
            pergunta: 'O CV é muito utilizado em:',
            opcoes: [
                'Finanças (risco de investimentos) e controle de qualidade',
                'Apenas em pesquisas eleitorais',
                'Apenas em dados categóricos',
                'Apenas em dados ordinais'
            ],
            correta: 0,
            explicacao: 'O CV é muito utilizado em finanças e controle de qualidade.'
        },
        {
            id: 192,
            pergunta: 'No Excel, como calcular o CV?',
            opcoes: [
                '=(DESVPAD.A(dados)/MÉDIA(dados))*100',
                '=DESVPAD.A(dados)*MÉDIA(dados)',
                '=MÉDIA(dados)/DESVPAD.A(dados)',
                '=DESVPAD.P(dados)/MÉDIA(dados)'
            ],
            correta: 0,
            explicacao: 'CV = (DESVPAD.A(dados) / MÉDIA(dados)) * 100.'
        },
        {
            id: 193,
            pergunta: 'No Python, como calcular o CV?',
            opcoes: [
                '(np.std(dados, ddof=1) / np.mean(dados)) * 100',
                'np.std(dados, ddof=1) * np.mean(dados)',
                'np.mean(dados) / np.std(dados, ddof=1)',
                'np.std(dados, ddof=0) / np.mean(dados)'
            ],
            correta: 0,
            explicacao: 'CV = (np.std(dados, ddof=1) / np.mean(dados)) * 100.'
        },
        {
            id: 194,
            pergunta: 'No SQL, como calcular o CV?',
            opcoes: [
                '(STDDEV_SAMP(salario) / AVG(salario)) * 100',
                'STDDEV_SAMP(salario) * AVG(salario)',
                'AVG(salario) / STDDEV_SAMP(salario)',
                'STDDEV_POP(salario) / AVG(salario)'
            ],
            correta: 0,
            explicacao: 'CV = (STDDEV_SAMP(salario) / AVG(salario)) * 100.'
        },
        {
            id: 195,
            pergunta: 'O CV é uma medida de dispersão:',
            opcoes: [
                'Relativa',
                'Absoluta',
                'Percentual absoluta',
                'Apenas para populações'
            ],
            correta: 0,
            explicacao: 'O CV é uma medida relativa de dispersão.'
        },
        {
            id: 196,
            pergunta: 'A principal desvantagem do CV é:',
            opcoes: [
                'Não pode ser usado quando a média é próxima de zero',
                'É muito difícil de calcular',
                'Usa apenas dois valores',
                'É expresso em unidades ao quadrado'
            ],
            correta: 0,
            explicacao: 'A principal desvantagem do CV é não poder ser usado quando a média é próxima de zero.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (160+ no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_ANTERIORES,
        ...PERGUNTAS_MODULO5
    ];

    // ============================================
    // FUNÇÃO PARA EMBARALHAR ARRAY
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
                    <span class="exercise-topic">Módulo 5</span>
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
            btnProximoModulo.textContent = '🚀 Avançar para Módulo 6 →';

            btnRefazer.textContent = '🔄 Refazer Exercício';
            btnRefazer.className = 'btn btn-secondary';

            salvarProgresso(5, 100);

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
            window.location.href = '../modulo6/aula1.html';
        } else {
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 5 (Medidas de Dispersão) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (160+ no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 5 (${PERGUNTAS_MODULO5.length})`);
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});