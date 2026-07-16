/**
 * EXERCÍCIOS - MÓDULO 6 (PROBABILIDADE)
 *
 * 160+ perguntas no total:
 * - 60% (96 perguntas) do Módulo 6 (Probabilidade)
 * - 40% (64 perguntas) dos Módulos anteriores (1, 2, 3, 4, 5)
 *
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 * 
 * Distribuição: 6 perguntas do Módulo 6 + 4 dos anteriores
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 64 perguntas)
    // Módulos 1, 2, 3, 4, 5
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

        // ---- MÓDULO 2: Conceitos Básicos e Escalas (14 perguntas) ----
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

        // ---- MÓDULO 3: Frequências e Agrupamentos (14 perguntas) ----
        {
            id: 23,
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
            id: 24,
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
            id: 25,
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
            id: 26,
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
            id: 27,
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
            id: 28,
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
            id: 29,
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
            id: 30,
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
            id: 31,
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
            id: 32,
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
            id: 33,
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
            id: 34,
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
            id: 35,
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
            id: 36,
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

        // ---- MÓDULO 4: Gráficos, Medidas de Tendência Central (14 perguntas) ----
        {
            id: 37,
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
            id: 38,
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
            id: 39,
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
            id: 40,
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
            id: 41,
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
            id: 42,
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
            id: 43,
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
            id: 44,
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
            id: 45,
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
            id: 46,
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
            id: 47,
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
            id: 48,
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
            id: 49,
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
            id: 50,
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

        // ---- MÓDULO 5: Medidas de Dispersão (14 perguntas) ----
        {
            id: 51,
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
            id: 52,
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
            id: 53,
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
            id: 54,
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
            id: 55,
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
            id: 56,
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
            id: 57,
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
            id: 58,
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
            id: 59,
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
            id: 60,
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
            id: 61,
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
            id: 62,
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
            id: 63,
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
            id: 64,
            pergunta: 'Qual é a principal vantagem do CV sobre o desvio padrão?',
            opcoes: [
                'Permite comparar conjuntos com médias diferentes ou unidades diferentes',
                'É mais fácil de calcular',
                'É menos sensível a outliers',
                'Usa apenas dois valores'
            ],
            correta: 0,
            explicacao: 'O CV permite comparar conjuntos com médias diferentes ou unidades diferentes.'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 6 (60% = 96 perguntas)
    // Aula 1: Fundamentos (24 perguntas)
    // Aula 2: Operações (24 perguntas)
    // Aula 3: Condicional (24 perguntas)
    // Aula 4: Bayes (24 perguntas)
    // ============================================
    const PERGUNTAS_MODULO6 = [

        // ==========================================
        // AULA 1: FUNDAMENTOS DA PROBABILIDADE (24 perguntas)
        // ==========================================

        // ---- O que é Probabilidade (4 perguntas) ----
        {
            id: 101,
            pergunta: 'O que é probabilidade?',
            opcoes: [
                'Uma medida numérica que expressa a frequência relativa com que um evento ocorre ao repetirmos um experimento muitas vezes',
                'Um palpite sobre o futuro',
                'Uma certeza disfarçada',
                'Uma sensação sobre o que vai acontecer'
            ],
            correta: 0,
            explicacao: 'Probabilidade é uma medida numérica que expressa a frequência relativa com que um evento ocorre ao repetirmos um experimento muitas vezes.'
        },
        {
            id: 102,
            pergunta: 'Qual é a visão clássica da probabilidade (Laplace)?',
            opcoes: [
                'Quando todos os resultados são igualmente prováveis: P(E) = casos favoráveis / casos possíveis',
                'A probabilidade é a frequência observada após muitas repetições',
                'Probabilidade como crença pessoal ou conhecimento prévio',
                'Quando os resultados são baseados em dados históricos'
            ],
            correta: 0,
            explicacao: 'A visão clássica (Laplace) considera que todos os resultados são igualmente prováveis: P(E) = casos favoráveis / casos possíveis.'
        },
        {
            id: 103,
            pergunta: 'Qual é a visão frequentista da probabilidade?',
            opcoes: [
                'A probabilidade é a frequência observada após muitas repetições: P(E) = número de vezes que E ocorreu / número total de repetições',
                'Quando todos os resultados são igualmente prováveis',
                'Probabilidade como crença pessoal ou conhecimento prévio',
                'Baseada apenas em teoria, sem dados'
            ],
            correta: 0,
            explicacao: 'A visão frequentista calcula a probabilidade a partir de dados reais: P(E) = número de vezes que E ocorreu / número total de repetições.'
        },
        {
            id: 104,
            pergunta: 'Qual é a visão subjetiva da probabilidade?',
            opcoes: [
                'Probabilidade como crença pessoal ou conhecimento prévio, baseada em experiência e informação disponível',
                'Quando todos os resultados são igualmente prováveis',
                'A probabilidade é a frequência observada após muitas repetições',
                'Baseada apenas em dados históricos'
            ],
            correta: 0,
            explicacao: 'A visão subjetiva reflete o grau de crença de uma pessoa, baseado em sua experiência e informação disponível.'
        },

        // ---- Espaço Amostral (Ω) (5 perguntas) ----
        {
            id: 105,
            pergunta: 'O que é o Espaço Amostral (Ω)?',
            opcoes: [
                'O conjunto de todos os resultados possíveis de um experimento aleatório',
                'O conjunto de resultados que nos interessam',
                'O conjunto de resultados impossíveis de ocorrer',
                'O conjunto de resultados que já ocorreram'
            ],
            correta: 0,
            explicacao: 'Espaço Amostral (Ω) é o conjunto de todos os resultados possíveis de um experimento aleatório.'
        },
        {
            id: 106,
            pergunta: 'Qual é o espaço amostral no lançamento de um dado de 6 faces?',
            opcoes: [
                'Ω = {1, 2, 3, 4, 5, 6}',
                'Ω = {1, 2, 3, 4, 5}',
                'Ω = {2, 4, 6}',
                'Ω = {1, 3, 5}'
            ],
            correta: 0,
            explicacao: 'No lançamento de um dado de 6 faces, o espaço amostral é Ω = {1, 2, 3, 4, 5, 6}, com n(Ω) = 6.'
        },
        {
            id: 107,
            pergunta: 'Qual é o espaço amostral no lançamento de duas moedas?',
            opcoes: [
                'Ω = {CC, CK, KC, KK}',
                'Ω = {C, K}',
                'Ω = {CC, KK}',
                'Ω = {Cara, Coroa}'
            ],
            correta: 0,
            explicacao: 'No lançamento de duas moedas, o espaço amostral é Ω = {CC, CK, KC, KK}, com n(Ω) = 4.'
        },
        {
            id: 108,
            pergunta: 'O que significa n(Ω) na notação de probabilidade?',
            opcoes: [
                'O número total de elementos (resultados possíveis) do espaço amostral',
                'O número de elementos do evento',
                'A probabilidade do evento',
                'O número de experimentos realizados'
            ],
            correta: 0,
            explicacao: 'n(Ω) representa o número total de elementos (resultados possíveis) do espaço amostral.'
        },
        {
            id: 109,
            pergunta: 'Se um resultado não está no espaço amostral (Ω), o que podemos afirmar?',
            opcoes: [
                'É impossível de acontecer',
                'É certo de acontecer',
                'Tem probabilidade 50%',
                'Pode acontecer com baixa probabilidade'
            ],
            correta: 0,
            explicacao: 'Tudo que não está em Ω é impossível de acontecer. Se um resultado não está no espaço amostral, ele simplesmente não pode ocorrer.'
        },

        // ---- Evento (E) (5 perguntas) ----
        {
            id: 110,
            pergunta: 'O que é um Evento (E) na probabilidade?',
            opcoes: [
                'Qualquer subconjunto do espaço amostral — o resultado que nos interessa',
                'O conjunto de todos os resultados possíveis',
                'O conjunto de resultados impossíveis',
                'A probabilidade de um resultado ocorrer'
            ],
            correta: 0,
            explicacao: 'Evento (E) é qualquer subconjunto do espaço amostral. É o resultado ou conjunto de resultados que nos interessa.'
        },
        {
            id: 111,
            pergunta: 'Qual é a fórmula da probabilidade clássica de um evento E?',
            opcoes: [
                'P(E) = n(E) / n(Ω)',
                'P(E) = n(Ω) / n(E)',
                'P(E) = n(E) × n(Ω)',
                'P(E) = n(E) + n(Ω)'
            ],
            correta: 0,
            explicacao: 'Na probabilidade clássica, P(E) = n(E) / n(Ω), onde n(E) é o número de elementos do evento e n(Ω) é o número total de elementos do espaço amostral.'
        },
        {
            id: 112,
            pergunta: 'No lançamento de um dado, qual a probabilidade de sair um número par?',
            opcoes: [
                '3/6 = 1/2 = 50%',
                '2/6 = 1/3 = 33,3%',
                '4/6 = 2/3 = 66,7%',
                '1/6 = 16,7%'
            ],
            correta: 0,
            explicacao: 'Evento E = "sair número par" = {2, 4, 6} → n(E) = 3. n(Ω) = 6. P(E) = 3/6 = 1/2 = 50%.'
        },
        {
            id: 113,
            pergunta: 'No lançamento de um dado, qual a probabilidade de sair um número maior que 4?',
            opcoes: [
                '2/6 = 1/3 = 33,3%',
                '3/6 = 1/2 = 50%',
                '1/6 = 16,7%',
                '4/6 = 2/3 = 66,7%'
            ],
            correta: 0,
            explicacao: 'Evento E = "sair número maior que 4" = {5, 6} → n(E) = 2. n(Ω) = 6. P(E) = 2/6 = 1/3 = 33,3%.'
        },
        {
            id: 114,
            pergunta: 'Em uma urna com 5 bolas vermelhas e 3 azuis, qual a probabilidade de retirar uma bola azul?',
            opcoes: [
                '3/8 = 37,5%',
                '5/8 = 62,5%',
                '3/5 = 60%',
                '5/3 = 166,7%'
            ],
            correta: 0,
            explicacao: 'Total de bolas = 5 + 3 = 8. Bolas azuis = 3. P(Azul) = 3/8 = 37,5%.'
        },

        // ---- Evento Certo e Impossível (5 perguntas) ----
        {
            id: 115,
            pergunta: 'O que é o Evento Certo (Ω)?',
            opcoes: [
                'O próprio espaço amostral — evento que sempre ocorre',
                'O conjunto vazio — evento que nunca ocorre',
                'Um subconjunto qualquer de Ω',
                'Um evento com probabilidade 0'
            ],
            correta: 0,
            explicacao: 'Evento Certo (Ω) é o próprio espaço amostral, o evento que sempre ocorre. P(Ω) = 1 = 100%.'
        },
        {
            id: 116,
            pergunta: 'Qual é a probabilidade do Evento Certo (Ω)?',
            opcoes: [
                '1 (100%)',
                '0 (0%)',
                '0,5 (50%)',
                'Depende do experimento'
            ],
            correta: 0,
            explicacao: 'P(Ω) = 1 = 100%. O evento certo sempre ocorre.'
        },
        {
            id: 117,
            pergunta: 'O que é o Evento Impossível (∅)?',
            opcoes: [
                'O conjunto vazio — evento que nunca ocorre',
                'O próprio espaço amostral — evento que sempre ocorre',
                'Um subconjunto qualquer de Ω',
                'Um evento com probabilidade 1'
            ],
            correta: 0,
            explicacao: 'Evento Impossível (∅) é o conjunto vazio, o evento que nunca ocorre. P(∅) = 0 = 0%.'
        },
        {
            id: 118,
            pergunta: 'Qual é a probabilidade do Evento Impossível (∅)?',
            opcoes: [
                '0 (0%)',
                '1 (100%)',
                '0,5 (50%)',
                'Depende do experimento'
            ],
            correta: 0,
            explicacao: 'P(∅) = 0 = 0%. O evento impossível nunca ocorre.'
        },
        {
            id: 119,
            pergunta: 'Para qualquer evento E, qual é o intervalo de valores possíveis para P(E)?',
            opcoes: [
                '0 ≤ P(E) ≤ 1',
                '0 < P(E) < 1',
                'P(E) ≥ 0',
                'P(E) ≤ 1'
            ],
            correta: 0,
            explicacao: 'Para qualquer evento E, 0 ≤ P(E) ≤ 1. P(E) = 0 para evento impossível e P(E) = 1 para evento certo.'
        },

        // ---- Evento Complementar (Eᶜ) (5 perguntas) ----
        {
            id: 120,
            pergunta: 'O que é o Evento Complementar (Eᶜ)?',
            opcoes: [
                'O conjunto de todos os elementos do espaço amostral que NÃO pertencem a E — o "contrário" de E',
                'O próprio espaço amostral',
                'O conjunto vazio',
                'Um evento que sempre ocorre'
            ],
            correta: 0,
            explicacao: 'O evento complementar (Eᶜ) é o conjunto de todos os elementos do espaço amostral que não pertencem a E. É o "contrário" ou "oposto" do evento E.'
        },
        {
            id: 121,
            pergunta: 'Qual é a fórmula da probabilidade do evento complementar?',
            opcoes: [
                'P(Eᶜ) = 1 − P(E)',
                'P(Eᶜ) = P(E)',
                'P(Eᶜ) = 1 + P(E)',
                'P(Eᶜ) = P(E) − 1'
            ],
            correta: 0,
            explicacao: 'P(Eᶜ) = 1 − P(E). A soma das probabilidades de um evento e seu complementar é sempre 1.'
        },
        {
            id: 122,
            pergunta: 'No lançamento de um dado, qual é o complementar do evento E = "sair número par"?',
            opcoes: [
                'Eᶜ = "sair número ímpar" = {1, 3, 5}',
                'Eᶜ = "sair número par" = {2, 4, 6}',
                'Eᶜ = "sair número 7" = ∅',
                'Eᶜ = Ω = {1, 2, 3, 4, 5, 6}'
            ],
            correta: 0,
            explicacao: 'E = {2, 4, 6} → Eᶜ = {1, 3, 5} = "sair número ímpar". P(Eᶜ) = 1 − 3/6 = 3/6 = 50%.'
        },
        {
            id: 123,
            pergunta: 'Se a probabilidade de chover é 30%, qual é a probabilidade de NÃO chover?',
            opcoes: [
                '70%',
                '30%',
                '0%',
                '100%'
            ],
            correta: 0,
            explicacao: 'P(Não chover) = 1 − P(Chover) = 1 − 0,30 = 0,70 = 70%. O evento "não chover" é o complementar de "chover".'
        },
        {
            id: 124,
            pergunta: 'Qual é a diferença entre Evento Complementar (Eᶜ) e Evento Impossível (∅)?',
            opcoes: [
                'Eᶜ TEM elementos de Ω (é real, pode acontecer); ∅ NÃO TEM elementos (é imaginário, nunca acontece)',
                'Eᶜ é impossível; ∅ é o complementar',
                'Não há diferença, são a mesma coisa',
                'Eᶜ tem probabilidade 0; ∅ tem probabilidade 1'
            ],
            correta: 0,
            explicacao: 'Eᶜ tem elementos de Ω (é real, pode acontecer); ∅ não tem elementos (é imaginário, nunca acontece). O complementar é o "oposto" dentro do universo de possibilidades; o impossível está fora do universo.'
        },

        // ==========================================
        // AULA 2: OPERAÇÕES COM EVENTOS (24 perguntas)
        // ==========================================

        // ---- União (A ∪ B) (6 perguntas) ----
        {
            id: 125,
            pergunta: 'O que representa a União (A ∪ B) de dois eventos?',
            opcoes: [
                'O evento em que PELO MENOS UM dos eventos ocorre — palavra-chave "OU"',
                'O evento em que AMBOS os eventos ocorrem — palavra-chave "E"',
                'O evento em que A ocorre, mas B não',
                'O evento em que nenhum dos dois ocorre'
            ],
            correta: 0,
            explicacao: 'A União (A ∪ B) acontece quando pelo menos um dos eventos ocorre. A palavra-chave é "OU".'
        },
        {
            id: 126,
            pergunta: 'Qual é a fórmula geral da probabilidade da união de dois eventos?',
            opcoes: [
                'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
                'P(A ∪ B) = P(A) + P(B)',
                'P(A ∪ B) = P(A) × P(B)',
                'P(A ∪ B) = P(A) / P(B)'
            ],
            correta: 0,
            explicacao: 'A fórmula geral da união é P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'
        },
        {
            id: 127,
            pergunta: 'Se A e B são mutuamente exclusivos (A ∩ B = ∅), qual é a fórmula da união?',
            opcoes: [
                'P(A ∪ B) = P(A) + P(B)',
                'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
                'P(A ∪ B) = P(A) × P(B)',
                'P(A ∪ B) = P(A) / P(B)'
            ],
            correta: 0,
            explicacao: 'Se A e B são mutuamente exclusivos, P(A ∩ B) = 0, então P(A ∪ B) = P(A) + P(B).'
        },
        {
            id: 128,
            pergunta: 'No lançamento de um dado, qual a probabilidade de sair 1 OU 6?',
            opcoes: [
                '2/6 = 1/3 = 33,3%',
                '1/6 = 16,7%',
                '3/6 = 50%',
                '4/6 = 66,7%'
            ],
            correta: 0,
            explicacao: 'P(1) = 1/6, P(6) = 1/6, P(1 ∩ 6) = 0 (mutuamente exclusivos). P(1 ∪ 6) = 1/6 + 1/6 = 2/6 = 1/3.'
        },
        {
            id: 129,
            pergunta: 'Em um baralho, qual a probabilidade de tirar um Rei OU uma carta de Copas?',
            opcoes: [
                '4/52 + 13/52 − 1/52 = 16/52 = 4/13 ≈ 30,8%',
                '4/52 + 13/52 = 17/52 ≈ 32,7%',
                '4/52 × 13/52 = 52/2704 ≈ 1,9%',
                '13/52 = 25%'
            ],
            correta: 0,
            explicacao: 'P(Rei) = 4/52, P(Copas) = 13/52, P(Rei ∩ Copas) = 1/52 (Rei de Copas). P(Rei ∪ Copas) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.'
        },
        {
            id: 130,
            pergunta: 'Dois eventos são mutuamente exclusivos quando:',
            opcoes: [
                'Não podem ocorrer simultaneamente (A ∩ B = ∅)',
                'Um ocorre quando o outro ocorre',
                'São independentes',
                'Têm a mesma probabilidade'
            ],
            correta: 0,
            explicacao: 'Dois eventos são mutuamente exclusivos quando não podem ocorrer simultaneamente, ou seja, A ∩ B = ∅.'
        },

        // ---- Interseção (A ∩ B) (6 perguntas) ----
        {
            id: 131,
            pergunta: 'O que representa a Interseção (A ∩ B) de dois eventos?',
            opcoes: [
                'O evento em que AMBOS os eventos ocorrem — palavra-chave "E"',
                'O evento em que PELO MENOS UM ocorre — palavra-chave "OU"',
                'O evento em que A ocorre, mas B não',
                'O evento em que nenhum dos dois ocorre'
            ],
            correta: 0,
            explicacao: 'A Interseção (A ∩ B) acontece quando ambos os eventos ocorrem simultaneamente. A palavra-chave é "E".'
        },
        {
            id: 132,
            pergunta: 'Se A e B são independentes, qual é a fórmula da interseção?',
            opcoes: [
                'P(A ∩ B) = P(A) × P(B)',
                'P(A ∩ B) = P(A) + P(B)',
                'P(A ∩ B) = P(A) / P(B)',
                'P(A ∩ B) = P(A) − P(B)'
            ],
            correta: 0,
            explicacao: 'Se A e B são independentes, P(A ∩ B) = P(A) × P(B).'
        },
        {
            id: 133,
            pergunta: 'Se A e B são dependentes, qual é a fórmula da interseção?',
            opcoes: [
                'P(A ∩ B) = P(A) × P(B|A)',
                'P(A ∩ B) = P(A) × P(B)',
                'P(A ∩ B) = P(A) + P(B)',
                'P(A ∩ B) = P(A) / P(B)'
            ],
            correta: 0,
            explicacao: 'Se A e B são dependentes, P(A ∩ B) = P(A) × P(B|A), onde P(B|A) é a probabilidade condicional de B dado A.'
        },
        {
            id: 134,
            pergunta: 'Qual a probabilidade de sair Cara em uma moeda E número 6 em um dado?',
            opcoes: [
                '1/2 × 1/6 = 1/12 ≈ 8,3%',
                '1/2 + 1/6 = 2/3 ≈ 66,7%',
                '1/2 / 1/6 = 3 = 300%',
                '1/2 − 1/6 = 1/3 ≈ 33,3%'
            ],
            correta: 0,
            explicacao: 'Os eventos são independentes. P(Cara) = 1/2, P(6) = 1/6. P(Cara ∩ 6) = 1/2 × 1/6 = 1/12 ≈ 8,3%.'
        },
        {
            id: 135,
            pergunta: 'Uma urna tem 5 bolas vermelhas e 3 azuis. Qual a probabilidade de tirar vermelha E azul (nesta ordem) COM reposição?',
            opcoes: [
                '5/8 × 3/8 = 15/64 ≈ 23,4%',
                '5/8 × 3/7 = 15/56 ≈ 26,8%',
                '5/8 + 3/8 = 8/8 = 100%',
                '5/8 × 5/8 = 25/64 ≈ 39,1%'
            ],
            correta: 0,
            explicacao: 'Com reposição, os eventos são independentes. P(1ª V) = 5/8, P(2ª A) = 3/8. P(V ∩ A) = 5/8 × 3/8 = 15/64.'
        },
        {
            id: 136,
            pergunta: 'Uma urna tem 5 bolas vermelhas e 3 azuis. Qual a probabilidade de tirar vermelha E azul (nesta ordem) SEM reposição?',
            opcoes: [
                '5/8 × 3/7 = 15/56 ≈ 26,8%',
                '5/8 × 3/8 = 15/64 ≈ 23,4%',
                '5/8 + 3/7 = 59/56 ≈ 105,4%',
                '5/8 × 4/7 = 20/56 ≈ 35,7%'
            ],
            correta: 0,
            explicacao: 'Sem reposição, os eventos são dependentes. P(1ª V) = 5/8, P(2ª A | 1ª V) = 3/7. P(V ∩ A) = 5/8 × 3/7 = 15/56.'
        },

        // ---- Diferença (A − B) (6 perguntas) ----
        {
            id: 137,
            pergunta: 'O que representa a Diferença (A − B) de dois eventos?',
            opcoes: [
                'O evento em que A ocorre, mas B NÃO ocorre — "A, mas não B"',
                'O evento em que ambos ocorrem — "E"',
                'O evento em que pelo menos um ocorre — "OU"',
                'O evento em que nenhum ocorre'
            ],
            correta: 0,
            explicacao: 'A Diferença (A − B) acontece quando A ocorre, mas B não ocorre. As palavras-chave são "A, mas não B", "somente A", "apenas A".'
        },
        {
            id: 138,
            pergunta: 'Qual é a fórmula da probabilidade da diferença A − B?',
            opcoes: [
                'P(A − B) = P(A) − P(A ∩ B)',
                'P(A − B) = P(A) + P(B)',
                'P(A − B) = P(A) × P(B)',
                'P(A − B) = P(A) / P(B)'
            ],
            correta: 0,
            explicacao: 'P(A − B) = P(A) − P(A ∩ B).'
        },
        {
            id: 139,
            pergunta: 'Em uma turma, 60% gostam de Matemática, 50% gostam de Português e 30% gostam de ambos. Qual a probabilidade de sortear alguém que goste SOMENTE de Matemática?',
            opcoes: [
                '0,6 − 0,3 = 0,3 = 30%',
                '0,6 + 0,3 = 0,9 = 90%',
                '0,6 × 0,3 = 0,18 = 18%',
                '0,6 / 0,3 = 2 = 200%'
            ],
            correta: 0,
            explicacao: 'P(M − P) = P(M) − P(M ∩ P) = 0,6 − 0,3 = 0,3 = 30%.'
        },
        {
            id: 140,
            pergunta: 'Qual a diferença entre Diferença (A − B) e Complementar (Eᶜ)?',
            opcoes: [
                'Diferença: "A, mas não B" (depende de B). Complementar: "tudo que não é A" (depende apenas de A)',
                'São a mesma coisa',
                'Diferença é o oposto de complementar',
                'Complementar é "A, mas não B"'
            ],
            correta: 0,
            explicacao: 'Diferença (A − B) é "A, mas não B" — depende de B. Complementar (Eᶜ) é "tudo que não é E" — depende apenas de E.'
        },
        {
            id: 141,
            pergunta: 'Em um baralho, qual a probabilidade de tirar um Rei, mas NÃO uma carta de Copas?',
            opcoes: [
                '4/52 − 1/52 = 3/52 ≈ 5,8%',
                '4/52 = 7,7%',
                '13/52 = 25%',
                '4/52 + 1/52 = 5/52 ≈ 9,6%'
            ],
            correta: 0,
            explicacao: 'P(Rei) = 4/52, P(Rei ∩ Copas) = 1/52 (Rei de Copas). P(Rei − Copas) = 4/52 − 1/52 = 3/52.'
        },
        {
            id: 142,
            pergunta: 'Em uma pesquisa, 70% gostam de café e 40% gostam de chá. Sabendo que 20% gostam de ambos, qual a probabilidade de uma pessoa gostar SOMENTE de café?',
            opcoes: [
                '0,7 − 0,2 = 0,5 = 50%',
                '0,7 + 0,2 = 0,9 = 90%',
                '0,7 × 0,2 = 0,14 = 14%',
                '0,7 / 0,2 = 3,5 = 350%'
            ],
            correta: 0,
            explicacao: 'P(Café − Chá) = P(Café) − P(Café ∩ Chá) = 0,7 − 0,2 = 0,5 = 50%.'
        },

        // ---- Independência (6 perguntas) ----
        {
            id: 143,
            pergunta: 'Dois eventos são independentes quando:',
            opcoes: [
                'A ocorrência de um NÃO altera a probabilidade do outro',
                'A ocorrência de um ALTERA a probabilidade do outro',
                'Não podem ocorrer simultaneamente',
                'Têm a mesma probabilidade'
            ],
            correta: 0,
            explicacao: 'Dois eventos são independentes quando a ocorrência de um não altera a probabilidade do outro.'
        },
        {
            id: 144,
            pergunta: 'Qual é a condição de independência entre dois eventos A e B?',
            opcoes: [
                'P(A ∩ B) = P(A) × P(B)',
                'P(A ∩ B) = P(A) + P(B)',
                'P(A ∩ B) = P(A) / P(B)',
                'P(A ∪ B) = P(A) + P(B)'
            ],
            correta: 0,
            explicacao: 'A e B são independentes se P(A ∩ B) = P(A) × P(B).'
        },
        {
            id: 145,
            pergunta: 'Qual é a condição de independência usando probabilidade condicional?',
            opcoes: [
                'P(A|B) = P(A)',
                'P(A|B) = P(B)',
                'P(A|B) = P(A) + P(B)',
                'P(A|B) = 0'
            ],
            correta: 0,
            explicacao: 'A e B são independentes se P(A|B) = P(A). Saber que B ocorreu não altera a probabilidade de A.'
        },
        {
            id: 146,
            pergunta: 'Lançar uma moeda e lançar um dado são exemplos de eventos:',
            opcoes: [
                'Independentes, pois um não afeta o outro',
                'Dependentes, pois um afeta o outro',
                'Mutuamente exclusivos',
                'Complementares'
            ],
            correta: 0,
            explicacao: 'Lançar uma moeda e lançar um dado são eventos independentes, pois o resultado de um não afeta o resultado do outro.'
        },
        {
            id: 147,
            pergunta: 'Retirar duas cartas de um baralho SEM reposição são eventos:',
            opcoes: [
                'Dependentes, pois a primeira retirada altera a probabilidade da segunda',
                'Independentes, pois uma não afeta a outra',
                'Mutuamente exclusivos',
                'Complementares'
            ],
            correta: 0,
            explicacao: 'Retirar cartas sem reposição são eventos dependentes, pois a primeira retirada altera o número total de cartas e a probabilidade da segunda.'
        },
        {
            id: 148,
            pergunta: 'Retirar duas cartas de um baralho COM reposição são eventos:',
            opcoes: [
                'Independentes, pois a composição do baralho não muda',
                'Dependentes, pois uma afeta a outra',
                'Mutuamente exclusivos',
                'Complementares'
            ],
            correta: 0,
            explicacao: 'Retirar cartas com reposição são eventos independentes, pois a composição do baralho não muda após cada retirada.'
        },

        // ==========================================
        // AULA 3: PROBABILIDADE CONDICIONAL (24 perguntas)
        // ==========================================

        // ---- Definição de Probabilidade Condicional (6 perguntas) ----
        {
            id: 149,
            pergunta: 'O que é a Probabilidade Condicional P(A|B)?',
            opcoes: [
                'A probabilidade de A ocorrer, dado que B já ocorreu',
                'A probabilidade de B ocorrer, dado que A já ocorreu',
                'A probabilidade de A e B ocorrerem juntos',
                'A probabilidade de A ou B ocorrerem'
            ],
            correta: 0,
            explicacao: 'P(A|B) é a probabilidade de A ocorrer, dado que B já ocorreu. Lê-se "probabilidade de A dado B".'
        },
        {
            id: 150,
            pergunta: 'Qual é a fórmula da Probabilidade Condicional P(A|B)?',
            opcoes: [
                'P(A|B) = P(A ∩ B) / P(B)',
                'P(A|B) = P(A ∩ B) × P(B)',
                'P(A|B) = P(A) + P(B)',
                'P(A|B) = P(A) / P(B)'
            ],
            correta: 0,
            explicacao: 'P(A|B) = P(A ∩ B) / P(B), com P(B) > 0. É a razão entre a probabilidade da interseção e a probabilidade do condicionante.'
        },
        {
            id: 151,
            pergunta: 'Qual a condição necessária para calcular P(A|B)?',
            opcoes: [
                'P(B) > 0',
                'P(A) > 0',
                'P(A ∩ B) > 0',
                'P(A) = P(B)'
            ],
            correta: 0,
            explicacao: 'Para calcular P(A|B), é necessário que P(B) > 0. Não podemos condicionar a um evento impossível.'
        },
        {
            id: 152,
            pergunta: 'No lançamento de um dado, qual a probabilidade de sair 2, dado que saiu um número par?',
            opcoes: [
                '1/3 ≈ 33,3%',
                '1/6 ≈ 16,7%',
                '1/2 = 50%',
                '1/4 = 25%'
            ],
            correta: 0,
            explicacao: 'A = {2}, B = {2,4,6}. A ∩ B = {2}. P(A|B) = P(A ∩ B) / P(B) = (1/6) / (3/6) = 1/3.'
        },
        {
            id: 153,
            pergunta: 'Em um baralho, qual a probabilidade de tirar um Rei, dado que a carta é de Copas?',
            opcoes: [
                '1/13 ≈ 7,7%',
                '4/52 ≈ 7,7%',
                '1/52 ≈ 1,9%',
                '13/52 = 25%'
            ],
            correta: 0,
            explicacao: 'A = "Rei", B = "Copas". A ∩ B = "Rei de Copas" (1 carta). P(A|B) = (1/52) / (13/52) = 1/13.'
        },
        {
            id: 154,
            pergunta: 'O que acontece com o espaço amostral na probabilidade condicional?',
            opcoes: [
                'O espaço amostral se reduz a B (o evento condicionante)',
                'O espaço amostral se expande',
                'O espaço amostral permanece o mesmo',
                'O espaço amostral se torna Ω − B'
            ],
            correta: 0,
            explicacao: 'Na probabilidade condicional, o espaço amostral se reduz ao evento condicionante B. Passamos a considerar apenas os resultados em que B ocorreu.'
        },

        // ---- Teorema da Probabilidade Total (6 perguntas) ----
        {
            id: 155,
            pergunta: 'O que diz o Teorema da Probabilidade Total?',
            opcoes: [
                'P(A) = Σ P(A|Bᵢ) × P(Bᵢ), onde Bᵢ particiona o espaço amostral',
                'P(A) = P(A|B) × P(B)',
                'P(A) = P(A) + P(B)',
                'P(A) = P(A) × P(B)'
            ],
            correta: 0,
            explicacao: 'O Teorema da Probabilidade Total afirma que P(A) = Σ P(A|Bᵢ) × P(Bᵢ), onde Bᵢ são eventos que particionam o espaço amostral.'
        },
        {
            id: 156,
            pergunta: 'O Teorema da Probabilidade Total é útil quando:',
            opcoes: [
                'Não sabemos P(A) diretamente, mas conhecemos P(A|Bᵢ) e P(Bᵢ)',
                'Conhecemos apenas P(A)',
                'Os eventos são independentes',
                'Os eventos são mutuamente exclusivos'
            ],
            correta: 0,
            explicacao: 'O Teorema da Probabilidade Total é útil quando não sabemos P(A) diretamente, mas conhecemos as probabilidades condicionais P(A|Bᵢ) e as probabilidades P(Bᵢ) de uma partição do espaço amostral.'
        },
        {
            id: 157,
            pergunta: 'Uma fábrica tem 3 máquinas. M1 produz 40% com 2% de defeito, M2 produz 35% com 3% de defeito, M3 produz 25% com 4% de defeito. Qual a probabilidade de uma peça ser defeituosa?',
            opcoes: [
                '0,02×0,40 + 0,03×0,35 + 0,04×0,25 = 0,0285 = 2,85%',
                '0,02 + 0,03 + 0,04 = 0,09 = 9%',
                '0,40 + 0,35 + 0,25 = 1 = 100%',
                '0,02×0,40 = 0,008 = 0,8%'
            ],
            correta: 0,
            explicacao: 'P(D) = P(D|M1)×P(M1) + P(D|M2)×P(M2) + P(D|M3)×P(M3) = 0,02×0,40 + 0,03×0,35 + 0,04×0,25 = 0,008 + 0,0105 + 0,010 = 0,0285 = 2,85%.'
        },
        {
            id: 158,
            pergunta: 'Em uma população, 2% têm uma doença. Um teste tem sensibilidade 95% e especificidade 90%. Qual é a probabilidade de um teste dar positivo?',
            opcoes: [
                '0,95×0,02 + 0,10×0,98 = 0,117 = 11,7%',
                '0,95×0,02 = 0,019 = 1,9%',
                '0,10×0,98 = 0,098 = 9,8%',
                '0,95 + 0,10 = 1,05 = 105%'
            ],
            correta: 0,
            explicacao: 'P(Positivo) = P(Positivo|Doente)×P(Doente) + P(Positivo|Saudável)×P(Saudável) = 0,95×0,02 + 0,10×0,98 = 0,019 + 0,098 = 0,117 = 11,7%.'
        },
        {
            id: 159,
            pergunta: 'O Teorema da Probabilidade Total é uma aplicação de qual conceito?',
            opcoes: [
                'Probabilidade Condicional',
                'Independência',
                'Eventos Mutuamente Exclusivos',
                'Evento Complementar'
            ],
            correta: 0,
            explicacao: 'O Teorema da Probabilidade Total é uma aplicação direta da Probabilidade Condicional, combinando probabilidades condicionais com as probabilidades de uma partição.'
        },
        {
            id: 160,
            pergunta: 'Para aplicar o Teorema da Probabilidade Total, os eventos Bᵢ devem:',
            opcoes: [
                'Particionar o espaço amostral (ser mutuamente exclusivos e cobrir todo Ω)',
                'Ser independentes entre si',
                'Ser complementares',
                'Ter a mesma probabilidade'
            ],
            correta: 0,
            explicacao: 'Para aplicar o Teorema da Probabilidade Total, os eventos Bᵢ devem particionar o espaço amostral, ou seja, ser mutuamente exclusivos e juntos cobrirem todo Ω.'
        },

        // ---- Independência via Condicional (6 perguntas) ----
        {
            id: 161,
            pergunta: 'Como podemos verificar independência usando probabilidade condicional?',
            opcoes: [
                'Verificando se P(A|B) = P(A)',
                'Verificando se P(A|B) = P(B)',
                'Verificando se P(A|B) = 0',
                'Verificando se P(A|B) = 1'
            ],
            correta: 0,
            explicacao: 'A e B são independentes se P(A|B) = P(A). Saber que B ocorreu não altera a probabilidade de A.'
        },
        {
            id: 162,
            pergunta: 'Se P(A|B) = P(A), então A e B são:',
            opcoes: [
                'Independentes',
                'Dependentes',
                'Mutuamente exclusivos',
                'Complementares'
            ],
            correta: 0,
            explicacao: 'Se P(A|B) = P(A), os eventos A e B são independentes. A ocorrência de B não altera a probabilidade de A.'
        },
        {
            id: 163,
            pergunta: 'Se P(A|B) ≠ P(A), então A e B são:',
            opcoes: [
                'Dependentes',
                'Independentes',
                'Mutuamente exclusivos',
                'Complementares'
            ],
            correta: 0,
            explicacao: 'Se P(A|B) ≠ P(A), os eventos A e B são dependentes. A ocorrência de B altera a probabilidade de A.'
        },
        {
            id: 164,
            pergunta: 'Dois eventos independentes têm P(A) = 0,3 e P(B) = 0,4. Qual é P(A|B)?',
            opcoes: [
                '0,3',
                '0,4',
                '0,12',
                '0,7'
            ],
            correta: 0,
            explicacao: 'Se A e B são independentes, P(A|B) = P(A) = 0,3. Saber que B ocorreu não altera a probabilidade de A.'
        },
        {
            id: 165,
            pergunta: 'Se P(A) = 0,6 e P(B) = 0,5, e A e B são independentes, qual é P(A ∩ B)?',
            opcoes: [
                '0,6 × 0,5 = 0,3 = 30%',
                '0,6 + 0,5 = 1,1 = 110%',
                '0,6 / 0,5 = 1,2 = 120%',
                '0,6 − 0,5 = 0,1 = 10%'
            ],
            correta: 0,
            explicacao: 'Se A e B são independentes, P(A ∩ B) = P(A) × P(B) = 0,6 × 0,5 = 0,3 = 30%.'
        },
        {
            id: 166,
            pergunta: 'A ocorrência de A ALTERA a probabilidade de B. Isso significa que A e B são:',
            opcoes: [
                'Dependentes',
                'Independentes',
                'Mutuamente exclusivos',
                'Complementares'
            ],
            correta: 0,
            explicacao: 'Se a ocorrência de A altera a probabilidade de B, os eventos são dependentes.'
        },

        // ---- Exemplos Práticos de Condicional (6 perguntas) ----
        {
            id: 167,
            pergunta: 'Em uma urna com 5 vermelhas e 3 azuis, qual a probabilidade de a segunda bola ser azul, dado que a primeira foi vermelha (SEM reposição)?',
            opcoes: [
                '3/7 ≈ 42,9%',
                '3/8 = 37,5%',
                '5/8 = 62,5%',
                '4/7 ≈ 57,1%'
            ],
            correta: 0,
            explicacao: 'Após retirar uma vermelha sem reposição, restam 4 vermelhas e 3 azuis (total 7). P(2ª Azul | 1ª Vermelha) = 3/7 ≈ 42,9%.'
        },
        {
            id: 168,
            pergunta: 'Qual a probabilidade de uma pessoa ter uma doença, dado que o teste deu positivo, com P(Doente) = 2%, P(Positivo|Doente) = 95%, P(Positivo|Saudável) = 10%?',
            opcoes: [
                '16,2%',
                '95%',
                '2%',
                '11,7%'
            ],
            correta: 0,
            explicacao: 'P(Doente|Positivo) = [0,95 × 0,02] / [0,95×0,02 + 0,10×0,98] = 0,019 / 0,117 = 0,1624 = 16,2%.'
        },
        {
            id: 169,
            pergunta: 'O que a probabilidade condicional nos permite fazer na prática?',
            opcoes: [
                'Atualizar a probabilidade de um evento à luz de uma nova informação',
                'Prever o futuro com certeza',
                'Ignorar informações anteriores',
                'Calcular apenas probabilidades simples'
            ],
            correta: 0,
            explicacao: 'A probabilidade condicional nos permite atualizar a probabilidade de um evento à luz de uma nova informação, refinando nossas estimativas.'
        },
        {
            id: 170,
            pergunta: 'Qual a probabilidade de sair um número ímpar em um dado, dado que saiu um número primo?',
            opcoes: [
                '2/3 ≈ 66,7%',
                '1/3 ≈ 33,3%',
                '1/2 = 50%',
                '3/6 = 50%'
            ],
            correta: 0,
            explicacao: 'A = {1,3,5} (ímpares), B = {2,3,5} (primos). A ∩ B = {3,5}. P(A|B) = 2/3 ≈ 66,7%.'
        },
        {
            id: 171,
            pergunta: 'Se P(A|B) = 0,8 e P(B) = 0,25, qual é P(A ∩ B)?',
            opcoes: [
                '0,8 × 0,25 = 0,2 = 20%',
                '0,8 / 0,25 = 3,2 = 320%',
                '0,8 + 0,25 = 1,05 = 105%',
                '0,8 − 0,25 = 0,55 = 55%'
            ],
            correta: 0,
            explicacao: 'P(A ∩ B) = P(A|B) × P(B) = 0,8 × 0,25 = 0,2 = 20%.'
        },
        {
            id: 172,
            pergunta: 'Qual é a diferença entre P(A|B) e P(B|A)?',
            opcoes: [
                'São probabilidades diferentes e, em geral, não são iguais',
                'São sempre iguais',
                'São a mesma coisa',
                'P(A|B) = 1 − P(B|A)'
            ],
            correta: 0,
            explicacao: 'P(A|B) e P(B|A) são probabilidades diferentes e, em geral, não são iguais. O Teorema de Bayes é a ferramenta para relacioná-las.'
        },

        // ==========================================
        // AULA 4: TEOREMA DE BAYES (24 perguntas)
        // ==========================================

        // ---- O Teorema de Bayes (6 perguntas) ----
        {
            id: 173,
            pergunta: 'O que diz o Teorema de Bayes?',
            opcoes: [
                'P(A|B) = [P(B|A) × P(A)] / P(B)',
                'P(A|B) = P(A ∩ B) / P(B)',
                'P(A|B) = P(A) + P(B)',
                'P(A|B) = P(A) × P(B)'
            ],
            correta: 0,
            explicacao: 'O Teorema de Bayes afirma que P(A|B) = [P(B|A) × P(A)] / P(B), permitindo inverter a probabilidade condicional.'
        },
        {
            id: 174,
            pergunta: 'O Teorema de Bayes permite:',
            opcoes: [
                'Inverter a probabilidade condicional: calcular P(A|B) a partir de P(B|A)',
                'Calcular apenas P(A ∩ B)',
                'Calcular a probabilidade de eventos independentes',
                'Calcular a probabilidade total'
            ],
            correta: 0,
            explicacao: 'O Teorema de Bayes permite inverter a probabilidade condicional, calculando P(A|B) a partir de P(B|A), P(A) e P(B).'
        },
        {
            id: 175,
            pergunta: 'Na fórmula de Bayes P(A|B) = [P(B|A) × P(A)] / P(B), o que representa P(A)?',
            opcoes: [
                'Probabilidade a priori (crença inicial antes da nova informação)',
                'Probabilidade a posteriori (crença atualizada)',
                'Verossimilhança (evidência)',
                'Probabilidade total'
            ],
            correta: 0,
            explicacao: 'P(A) é a probabilidade a priori, a crença inicial antes de observar a nova informação.'
        },
        {
            id: 176,
            pergunta: 'Na fórmula de Bayes P(A|B) = [P(B|A) × P(A)] / P(B), o que representa P(B|A)?',
            opcoes: [
                'Verossimilhança (probabilidade de observar a evidência B dado que A é verdadeiro)',
                'Probabilidade a priori',
                'Probabilidade a posteriori',
                'Probabilidade total'
            ],
            correta: 0,
            explicacao: 'P(B|A) é a verossimilhança, a probabilidade de observar a evidência B dado que A é verdadeiro.'
        },
        {
            id: 177,
            pergunta: 'Na fórmula de Bayes P(A|B) = [P(B|A) × P(A)] / P(B), o que representa P(A|B)?',
            opcoes: [
                'Probabilidade a posteriori (crença atualizada após observar B)',
                'Probabilidade a priori',
                'Verossimilhança',
                'Probabilidade total'
            ],
            correta: 0,
            explicacao: 'P(A|B) é a probabilidade a posteriori, a crença atualizada após observar a nova informação B.'
        },
        {
            id: 178,
            pergunta: 'Qual é a relação entre Probabilidade Condicional e Teorema de Bayes?',
            opcoes: [
                'Bayes é uma aplicação da Probabilidade Condicional que permite inverter a ordem dos eventos',
                'São conceitos independentes e não relacionados',
                'Bayes substitui a Probabilidade Condicional',
                'Bayes é uma negação da Probabilidade Condicional'
            ],
            correta: 0,
            explicacao: 'O Teorema de Bayes é uma aplicação da Probabilidade Condicional que permite inverter a ordem dos eventos, calculando P(A|B) a partir de P(B|A).'
        },

        // ---- Terminologia de Bayes (6 perguntas) ----
        {
            id: 179,
            pergunta: 'Na terminologia de Bayes, o que é a probabilidade "a priori"?',
            opcoes: [
                'A probabilidade ANTES de observar a nova informação (crença inicial)',
                'A probabilidade DEPOIS de observar a nova informação (crença atualizada)',
                'A probabilidade da evidência',
                'A probabilidade do evento condicionante'
            ],
            correta: 0,
            explicacao: 'A probabilidade "a priori" é a crença inicial, a probabilidade antes de observar a nova informação.'
        },
        {
            id: 180,
            pergunta: 'Na terminologia de Bayes, o que é a probabilidade "a posteriori"?',
            opcoes: [
                'A probabilidade DEPOIS de observar a nova informação (crença atualizada)',
                'A probabilidade ANTES de observar a nova informação (crença inicial)',
                'A probabilidade da evidência',
                'A probabilidade do evento condicionante'
            ],
            correta: 0,
            explicacao: 'A probabilidade "a posteriori" é a crença atualizada, a probabilidade depois de observar a nova informação.'
        },
        {
            id: 181,
            pergunta: 'Na terminologia de Bayes, o que é a "verossimilhança"?',
            opcoes: [
                'A probabilidade de observar a evidência, dado que a hipótese é verdadeira (P(B|A))',
                'A probabilidade da hipótese antes da evidência',
                'A probabilidade da hipótese depois da evidência',
                'A probabilidade total da evidência'
            ],
            correta: 0,
            explicacao: 'Verossimilhança é a probabilidade de observar a evidência B, dado que a hipótese A é verdadeira: P(B|A).'
        },
        {
            id: 182,
            pergunta: 'P(Doente) = 2% é um exemplo de:',
            opcoes: [
                'Probabilidade a priori',
                'Probabilidade a posteriori',
                'Verossimilhança',
                'Probabilidade total'
            ],
            correta: 0,
            explicacao: 'P(Doente) = 2% é a probabilidade a priori, a crença inicial antes do teste.'
        },
        {
            id: 183,
            pergunta: 'P(Doente|Positivo) = 16,2% é um exemplo de:',
            opcoes: [
                'Probabilidade a posteriori',
                'Probabilidade a priori',
                'Verossimilhança',
                'Probabilidade total'
            ],
            correta: 0,
            explicacao: 'P(Doente|Positivo) = 16,2% é a probabilidade a posteriori, a crença atualizada após o teste positivo.'
        },
        {
            id: 184,
            pergunta: 'P(Positivo|Doente) = 95% é um exemplo de:',
            opcoes: [
                'Verossimilhança',
                'Probabilidade a priori',
                'Probabilidade a posteriori',
                'Probabilidade total'
            ],
            correta: 0,
            explicacao: 'P(Positivo|Doente) = 95% é a verossimilhança, a probabilidade do teste dar positivo dado que a pessoa está doente.'
        },

        // ---- Aplicações de Bayes (6 perguntas) ----
        {
            id: 185,
            pergunta: 'Em um teste médico, o que P(Doente|Positivo) representa?',
            opcoes: [
                'A probabilidade de a pessoa estar doente dado que o teste deu positivo',
                'A probabilidade de o teste dar positivo dado que a pessoa está doente',
                'A probabilidade de a pessoa estar saudável',
                'A probabilidade de o teste dar negativo'
            ],
            correta: 0,
            explicacao: 'P(Doente|Positivo) é a probabilidade de a pessoa estar doente, dado que o teste deu positivo. É o que pacientes e médicos realmente querem saber.'
        },
        {
            id: 186,
            pergunta: 'Em um filtro de spam, P(Spam|Oferta) representa:',
            opcoes: [
                'A probabilidade de um e-mail ser spam dado que contém a palavra "oferta"',
                'A probabilidade de um e-mail conter "oferta" dado que é spam',
                'A probabilidade de um e-mail ser normal',
                'A probabilidade de um e-mail não conter "oferta"'
            ],
            correta: 0,
            explicacao: 'P(Spam|Oferta) é a probabilidade de um e-mail ser spam, dado que contém a palavra "oferta".'
        },
        {
            id: 187,
            pergunta: 'Em uma fábrica, P(M₁|Defeito) representa:',
            opcoes: [
                'A probabilidade de a peça ter sido produzida pela Máquina 1, dado que é defeituosa',
                'A probabilidade de a peça ser defeituosa, dado que foi produzida pela Máquina 1',
                'A probabilidade de a peça ser produzida pela Máquina 1',
                'A probabilidade de a peça ser defeituosa'
            ],
            correta: 0,
            explicacao: 'P(M₁|Defeito) é a probabilidade de a peça ter sido produzida pela Máquina 1, dado que é defeituosa.'
        },
        {
            id: 188,
            pergunta: 'Por que o Teorema de Bayes é importante na medicina?',
            opcoes: [
                'Permite calcular a probabilidade real de uma doença dado um resultado de teste, considerando a prevalência da doença',
                'Substitui a necessidade de testes',
                'Garante 100% de precisão nos diagnósticos',
                'Ignora a prevalência da doença'
            ],
            correta: 0,
            explicacao: 'O Teorema de Bayes é crucial na medicina porque permite calcular a probabilidade real de uma doença dado um resultado de teste, considerando a prevalência da doença na população.'
        },
        {
            id: 189,
            pergunta: 'O que acontece com P(Doente|Positivo) quando a doença é muito rara (P(Doente) muito pequena)?',
            opcoes: [
                'P(Doente|Positivo) também será pequena, mesmo com alta sensibilidade do teste',
                'P(Doente|Positivo) será alta, independentemente da raridade',
                'P(Doente|Positivo) será igual à sensibilidade do teste',
                'P(Doente|Positivo) será igual à especificidade do teste'
            ],
            correta: 0,
            explicacao: 'Quando a doença é muito rara, P(Doente|Positivo) será pequena, mesmo com alta sensibilidade, porque a maioria dos positivos será falsos positivos.'
        },
        {
            id: 190,
            pergunta: 'Em um filtro de spam, P(Spam) = 10%, P(Oferta|Spam) = 90%, P(Oferta|Normal) = 5%. Qual é P(Spam|Oferta)?',
            opcoes: [
                '66,7%',
                '90%',
                '10%',
                '5%'
            ],
            correta: 0,
            explicacao: 'P(Oferta) = 0,90×0,10 + 0,05×0,90 = 0,135. P(Spam|Oferta) = 0,90×0,10 / 0,135 = 0,09 / 0,135 = 0,6667 = 66,7%.'
        },

        // ---- Erros Comuns e Interpretação (6 perguntas) ----
        {
            id: 191,
            pergunta: 'Qual é o erro mais comum ao interpretar P(A|B)?',
            opcoes: [
                'Confundir P(A|B) com P(B|A)',
                'Pensar que P(A|B) = P(A) + P(B)',
                'Pensar que P(A|B) = P(A) × P(B)',
                'Pensar que P(A|B) = 1 − P(A)'
            ],
            correta: 0,
            explicacao: 'O erro mais comum é confundir P(A|B) com P(B|A). São probabilidades diferentes! O Teorema de Bayes é a ferramenta correta para relacioná-las.'
        },
        {
            id: 192,
            pergunta: 'A probabilidade de uma pessoa ter uma doença dado que o teste deu positivo é:',
            opcoes: [
                'Geralmente menor que a sensibilidade do teste quando a doença é rara',
                'Sempre igual à sensibilidade do teste',
                'Sempre maior que a sensibilidade do teste',
                'Independente da prevalência da doença'
            ],
            correta: 0,
            explicacao: 'Quando a doença é rara, P(Doente|Positivo) é geralmente menor que a sensibilidade do teste, devido aos falsos positivos.'
        },
        {
            id: 193,
            pergunta: 'O que o Teorema de Bayes nos ensina sobre atualização de crenças?',
            opcoes: [
                'Devemos atualizar nossas crenças à medida que nova informação chega, ponderando a evidência corretamente',
                'Devemos ignorar novas informações',
                'Devemos sempre manter nossas crenças iniciais',
                'A evidência não deve influenciar nossas crenças'
            ],
            correta: 0,
            explicacao: 'O Teorema de Bayes nos ensina a atualizar nossas crenças à medida que nova informação chega, ponderando a evidência corretamente.'
        },
        {
            id: 194,
            pergunta: 'Se P(A) = 0,01, P(B|A) = 0,99 e P(B) = 0,02, qual é P(A|B)?',
            opcoes: [
                '0,01 × 0,99 / 0,02 = 0,495 = 49,5%',
                '0,01 × 0,02 / 0,99 = 0,0002 = 0,02%',
                '0,99 / 0,02 = 49,5 = 4950%',
                '0,01 / 0,02 = 0,5 = 50%'
            ],
            correta: 0,
            explicacao: 'P(A|B) = [P(B|A) × P(A)] / P(B) = [0,99 × 0,01] / 0,02 = 0,0099 / 0,02 = 0,495 = 49,5%.'
        },
        {
            id: 195,
            pergunta: 'Qual é a importância do Teorema de Bayes na inteligência artificial?',
            opcoes: [
                'Permite que sistemas aprendam e atualizem suas crenças com novos dados',
                'Substitui todos os algoritmos de IA',
                'Garante 100% de precisão em todas as predições',
                'Não tem aplicação em IA'
            ],
            correta: 0,
            explicacao: 'O Teorema de Bayes é fundamental em IA porque permite que sistemas aprendam e atualizem suas crenças à medida que novos dados são observados.'
        },
        {
            id: 196,
            pergunta: 'O Teorema de Bayes é usado para:',
            opcoes: [
                'Atualizar probabilidades com nova informação',
                'Calcular apenas probabilidades simples',
                'Determinar a certeza absoluta de eventos',
                'Ignorar informações anteriores'
            ],
            correta: 0,
            explicacao: 'O Teorema de Bayes é usado para atualizar probabilidades com nova informação, refinando nossas estimativas à medida que mais dados são observados.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (160+ no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_ANTERIORES,
        ...PERGUNTAS_MODULO6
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
    // FUNÇÃO PARA SELECIONAR 6 DO MÓDULO 6 + 4 DOS ANTERIORES
    // ============================================
    function selecionarPerguntas() {
        // Separa as perguntas por módulo
        const perguntasModulo6 = PERGUNTAS_PREPARADAS.filter(p => p.id >= 101 && p.id <= 196);
        const perguntasAnteriores = PERGUNTAS_PREPARADAS.filter(p => p.id >= 1 && p.id <= 64);

        // Embaralha cada grupo
        const mod6Embaralhadas = shuffleArray([...perguntasModulo6]);
        const anterioresEmbaralhadas = shuffleArray([...perguntasAnteriores]);

        // Seleciona 6 do módulo 6 e 4 dos anteriores
        const selecionadas = [
            ...mod6Embaralhadas.slice(0, 6),
            ...anterioresEmbaralhadas.slice(0, 4)
        ];

        // Embaralha a ordem final
        return shuffleArray(selecionadas);
    }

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

            // Identifica se é do módulo 6 ou anterior
            const isModulo6 = pergunta.id >= 101 && pergunta.id <= 196;
            const topicLabel = isModulo6 ? 'Módulo 6' : 'Revisão';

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
                    <span class="exercise-topic ${isModulo6 ? 'mod6' : 'revisao'}">${topicLabel}</span>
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
            btnProximoModulo.textContent = '🚀 Avançar para Módulo 7 →';

            btnRefazer.textContent = '🔄 Refazer Exercício';
            btnRefazer.className = 'btn btn-secondary';

            salvarProgresso(6, 100);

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
            window.location.href = '../modulo7/aula1.html';
        } else {
            alert('Você precisa ser aprovado (7 acertos) para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 6 (Probabilidade) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (160+ no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 6 (${PERGUNTAS_MODULO6.length})`);
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('📋 Distribuição: 6 perguntas do Módulo 6 + 4 dos módulos anteriores');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});