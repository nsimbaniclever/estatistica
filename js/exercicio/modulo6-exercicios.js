/**
 * EXERCÍCIOS - MÓDULO 6 (DISTRIBUIÇÕES DE PROBABILIDADE)
 *
 * 170+ perguntas no total:
 * - 60% (102 perguntas) do Módulo 6 (Binomial, Normal, Poisson, t-Student)
 * - 40% (68 perguntas) dos Módulos anteriores (1, 2, 3, 4, 5)
 *
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 68 perguntas)
    // Módulos 1, 2, 3, 4, 5
    // ============================================
    const PERGUNTAS_ANTERIORES = [
        // ---- MÓDULO 1: O que é Estatística? (6 perguntas) ----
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

        // ---- MÓDULO 2: Conceitos Básicos e Escalas (16 perguntas) ----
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
            id: 20,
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
            id: 21,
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
            id: 22,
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

        // ---- MÓDULO 3: Frequências e Agrupamentos (16 perguntas) ----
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
            id: 37,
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
            id: 38,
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

        // ---- MÓDULO 4: Médias, Gráficos, Mediana, Moda (16 perguntas) ----
        {
            id: 39,
            pergunta: 'Qual é a fórmula da média aritmética simples?',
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
            id: 40,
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
            id: 41,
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
            id: 42,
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
            id: 43,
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
            id: 44,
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
            id: 48,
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
            id: 49,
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
            id: 50,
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
            id: 51,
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
            id: 52,
            pergunta: 'Qual é a fórmula da média harmônica?',
            opcoes: [
                'H = n / Σ(1/xᵢ)',
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'x̄ = Σx / n',
                'Mo = valor mais frequente'
            ],
            correta: 0,
            explicacao: 'A média harmônica é calculada por H = n / Σ(1/xᵢ).'
        },
        {
            id: 53,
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
            id: 54,
            pergunta: 'Qual a relação entre as médias para o mesmo conjunto de dados positivos?',
            opcoes: [
                'Harmônica ≤ Geométrica ≤ Aritmética',
                'Aritmética ≤ Geométrica ≤ Harmônica',
                'Geométrica ≤ Aritmética ≤ Harmônica',
                'Todas são iguais'
            ],
            correta: 0,
            explicacao: 'Para o mesmo conjunto de dados positivos, H ≤ G ≤ x̄.'
        },

        // ---- MÓDULO 5: Medidas de Dispersão (14 perguntas) ----
        {
            id: 55,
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
            id: 56,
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
            id: 57,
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
            id: 58,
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
            id: 59,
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
            id: 60,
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
            id: 61,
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
            id: 62,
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
            id: 63,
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
            id: 64,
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
            id: 65,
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
            id: 66,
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
            id: 67,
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
            id: 68,
            pergunta: 'No Python, qual parâmetro do np.std() define o denominador?',
            opcoes: [
                'ddof (Delta Degrees of Freedom)',
                'axis',
                'keepdims',
                'out'
            ],
            correta: 0,
            explicacao: 'O parâmetro ddof define o denominador: ddof=0 (populacional), ddof=1 (amostral).'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 6 (60% = 102 perguntas)
    // Aula 1: Binomial (28 perguntas)
    // Aula 2: Normal Parte 1 (18 perguntas)
    // Aula 3: Normal Tabela Z (20 perguntas)
    // Aula 4: Poisson (18 perguntas)
    // Aula 5: t-Student (18 perguntas)
    // ============================================
    const PERGUNTAS_MODULO6 = [

        // ==========================================
        // AULA 1: DISTRIBUIÇÃO BINOMIAL (28 perguntas)
        // ==========================================
        {
            id: 101,
            pergunta: 'O que é um experimento de Bernoulli?',
            opcoes: [
                'Um experimento aleatório com apenas dois resultados possíveis: sucesso ou falha',
                'Um experimento com mais de dois resultados possíveis',
                'Um experimento que sempre dá certo',
                'Um experimento que só pode ser feito uma vez'
            ],
            correta: 0,
            explicacao: 'Um experimento de Bernoulli tem apenas dois resultados possíveis: sucesso (S) ou falha (F).'
        },
        {
            id: 102,
            pergunta: 'Em um experimento de Bernoulli, qual é a probabilidade de falha?',
            opcoes: [
                'q = 1 - p',
                'q = p',
                'q = 1 + p',
                'q = 1 / p'
            ],
            correta: 0,
            explicacao: 'A probabilidade de falha é q = 1 - p, onde p é a probabilidade de sucesso.'
        },
        {
            id: 103,
            pergunta: 'O que é a distribuição binomial?',
            opcoes: [
                'Descreve o número de sucessos em uma sequência de n experimentos de Bernoulli independentes',
                'Descreve o tempo entre eventos em um processo de Poisson',
                'Descreve a distribuição de uma variável contínua com formato de sino',
                'Descreve o número de eventos raros em um intervalo fixo'
            ],
            correta: 0,
            explicacao: 'A distribuição binomial descreve o número de sucessos em n experimentos de Bernoulli independentes.'
        },
        {
            id: 104,
            pergunta: 'Qual é a fórmula da distribuição binomial?',
            opcoes: [
                'P(X = k) = C(n,k) · p^k · (1-p)^(n-k)',
                'P(X = k) = (e⁻ᵅ · λᵏ) / k!',
                'P(X ≤ x) = Φ((x-μ)/σ)',
                'f(t) = Γ((ν+1)/2) / (√(νπ) · Γ(ν/2)) · (1 + t²/ν)^-(ν+1)/2'
            ],
            correta: 0,
            explicacao: 'A fórmula da binomial é P(X = k) = C(n,k) · p^k · (1-p)^(n-k).'
        },
        {
            id: 105,
            pergunta: 'O que representa C(n,k) na fórmula da binomial?',
            opcoes: [
                'O número de combinações de n elementos tomados k a k',
                'A probabilidade de sucesso',
                'A probabilidade de falha',
                'O número total de ensaios'
            ],
            correta: 0,
            explicacao: 'C(n,k) = n! / (k! · (n-k)!) representa o número de combinações.'
        },
        {
            id: 106,
            pergunta: 'Qual é a média da distribuição binomial?',
            opcoes: [
                'μ = n · p',
                'μ = n · (1-p)',
                'μ = p',
                'μ = n'
            ],
            correta: 0,
            explicacao: 'A média da binomial é μ = n · p.'
        },
        {
            id: 107,
            pergunta: 'Qual é a variância da distribuição binomial?',
            opcoes: [
                'σ² = n · p · (1-p)',
                'σ² = n · p',
                'σ² = p · (1-p)',
                'σ² = n · (1-p)'
            ],
            correta: 0,
            explicacao: 'A variância da binomial é σ² = n · p · (1-p).'
        },
        {
            id: 108,
            pergunta: 'Uma moeda honesta é lançada 5 vezes. Qual a probabilidade de obter exatamente 3 caras?',
            opcoes: [
                '31,25%',
                '50%',
                '25%',
                '10%'
            ],
            correta: 0,
            explicacao: 'P(X=3) = C(5,3) · (0,5)³ · (0,5)² = 10 · 0,125 · 0,25 = 0,3125 = 31,25%.'
        },
        {
            id: 109,
            pergunta: 'Em uma fábrica, 8% das peças são defeituosas. Em uma amostra de 15 peças, qual a probabilidade de encontrar exatamente 2 defeituosas?',
            opcoes: [
                '23,4%',
                '15,2%',
                '30,1%',
                '8,0%'
            ],
            correta: 0,
            explicacao: 'P(X=2) = C(15,2) · (0,08)² · (0,92)¹³ ≈ 0,234 = 23,4%.'
        },
        {
            id: 110,
            pergunta: 'Em uma eleição, 60% dos eleitores preferem o candidato A. Em uma pesquisa com 10 eleitores, qual a probabilidade de que exatamente 7 prefiram o candidato A?',
            opcoes: [
                '21,5%',
                '30,0%',
                '15,0%',
                '25,0%'
            ],
            correta: 0,
            explicacao: 'P(X=7) = C(10,7) · (0,60)⁷ · (0,40)³ ≈ 0,215 = 21,5%.'
        },
        {
            id: 111,
            pergunta: 'Quais são as condições para aplicar a distribuição binomial?',
            opcoes: [
                'Número fixo de ensaios, dois resultados, probabilidade constante, independência',
                'Número variável de ensaios, dois resultados, probabilidade variável',
                'Número fixo de ensaios, mais de dois resultados, probabilidade constante',
                'Número fixo de ensaios, dois resultados, dependência entre ensaios'
            ],
            correta: 0,
            explicacao: 'As condições são: (1) número fixo de ensaios, (2) dois resultados, (3) probabilidade constante, (4) independência.'
        },
        {
            id: 112,
            pergunta: 'O que acontece se a probabilidade de sucesso não for constante?',
            opcoes: [
                'A distribuição binomial não pode ser aplicada',
                'A distribuição binomial ainda pode ser aplicada',
                'A média da binomial é alterada',
                'A variância da binomial é alterada'
            ],
            correta: 0,
            explicacao: 'Se a probabilidade de sucesso não for constante, a distribuição binomial não é o modelo adequado.'
        },
        {
            id: 113,
            pergunta: 'No Excel, qual função calcula a probabilidade binomial exata?',
            opcoes: [
                '=DIST.BINOM(k; n; p; FALSO)',
                '=DIST.BINOM(k; n; p; VERDADEIRO)',
                '=POISSON.DIST(k; λ; FALSO)',
                '=DIST.NORM(x; μ; σ; VERDADEIRO)'
            ],
            correta: 0,
            explicacao: '=DIST.BINOM(k; n; p; FALSO) calcula a probabilidade exata P(X = k).'
        },
        {
            id: 114,
            pergunta: 'No Excel, qual função calcula a probabilidade binomial acumulada?',
            opcoes: [
                '=DIST.BINOM(k; n; p; VERDADEIRO)',
                '=DIST.BINOM(k; n; p; FALSO)',
                '=POISSON.DIST(k; λ; VERDADEIRO)',
                '=DIST.NORM(x; μ; σ; VERDADEIRO)'
            ],
            correta: 0,
            explicacao: '=DIST.BINOM(k; n; p; VERDADEIRO) calcula a probabilidade acumulada P(X ≤ k).'
        },
        {
            id: 115,
            pergunta: 'No Python, qual função calcula a probabilidade binomial exata com scipy?',
            opcoes: [
                'binom.pmf(k, n, p)',
                'binom.cdf(k, n, p)',
                'poisson.pmf(k, λ)',
                'norm.cdf(x, μ, σ)'
            ],
            correta: 0,
            explicacao: 'binom.pmf(k, n, p) calcula a probabilidade exata P(X = k).'
        },
        {
            id: 116,
            pergunta: 'No Python, qual função calcula a probabilidade binomial acumulada com scipy?',
            opcoes: [
                'binom.cdf(k, n, p)',
                'binom.pmf(k, n, p)',
                'poisson.cdf(k, λ)',
                'norm.cdf(x, μ, σ)'
            ],
            correta: 0,
            explicacao: 'binom.cdf(k, n, p) calcula a probabilidade acumulada P(X ≤ k).'
        },
        {
            id: 117,
            pergunta: 'Qual é a regra de ouro da amostragem sem reposição para usar a binomial?',
            opcoes: [
                'n ≤ 5% de N (tamanho da amostra ≤ 5% da população)',
                'n ≥ 5% de N',
                'n = N',
                'n < 30'
            ],
            correta: 0,
            explicacao: 'Se n ≤ 5% de N, podemos usar a binomial como aproximação, mesmo sem reposição.'
        },
        {
            id: 118,
            pergunta: 'Se a amostragem é sem reposição e n > 5% de N, qual distribuição deve ser usada?',
            opcoes: [
                'Hipergeométrica',
                'Binomial',
                'Poisson',
                'Normal'
            ],
            correta: 0,
            explicacao: 'Quando n > 5% de N, a binomial não serve e devemos usar a distribuição hipergeométrica.'
        },
        {
            id: 119,
            pergunta: 'Em um experimento binomial, os ensaios devem ser:',
            opcoes: [
                'Independentes',
                'Dependentes',
                'Alternados',
                'Realizados em ordem alfabética'
            ],
            correta: 0,
            explicacao: 'Os ensaios em um experimento binomial devem ser independentes.'
        },
        {
            id: 120,
            pergunta: 'A probabilidade de sucesso na binomial é representada por:',
            opcoes: [
                'p',
                'q',
                'n',
                'k'
            ],
            correta: 0,
            explicacao: 'A probabilidade de sucesso é representada por p.'
        },
        {
            id: 121,
            pergunta: 'O número de ensaios na binomial é representado por:',
            opcoes: [
                'n',
                'k',
                'p',
                'q'
            ],
            correta: 0,
            explicacao: 'O número de ensaios é representado por n.'
        },
        {
            id: 122,
            pergunta: 'O número de sucessos desejado na binomial é representado por:',
            opcoes: [
                'k',
                'n',
                'p',
                'q'
            ],
            correta: 0,
            explicacao: 'O número de sucessos desejado é representado por k.'
        },
        {
            id: 123,
            pergunta: 'Qual é a soma de todas as probabilidades em uma distribuição binomial?',
            opcoes: [
                '1 (ou 100%)',
                '0',
                'n',
                'p'
            ],
            correta: 0,
            explicacao: 'A soma de todas as probabilidades em qualquer distribuição é 1 (ou 100%).'
        },
        {
            id: 124,
            pergunta: 'A distribuição binomial é uma distribuição:',
            opcoes: [
                'Discreta',
                'Contínua',
                'Mista',
                'Categórica'
            ],
            correta: 0,
            explicacao: 'A distribuição binomial é discreta, pois assume valores inteiros (0, 1, 2, ..., n).'
        },
        {
            id: 125,
            pergunta: 'Quando a distribuição binomial se aproxima da distribuição normal?',
            opcoes: [
                'Quando n é grande (n ≥ 30)',
                'Quando n é pequeno (n < 10)',
                'Quando p = 0',
                'Quando p = 1'
            ],
            correta: 0,
            explicacao: 'Pelo Teorema do Limite Central, a binomial se aproxima da normal quando n é grande (n ≥ 30).'
        },
        {
            id: 126,
            pergunta: 'Qual é a fórmula da combinação C(n,k) para a binomial?',
            opcoes: [
                'C(n,k) = n! / (k! · (n-k)!)',
                'C(n,k) = n! / (k! · (n-k)!)',
                'C(n,k) = n! / (k! · (n-k)!)',
                'C(n,k) = n! / (k! · (n-k)!)'
            ],
            correta: 0,
            explicacao: 'C(n,k) = n! / (k! · (n-k)!) é a fórmula da combinação.'
        },
        {
            id: 127,
            pergunta: 'Em um lançamento de moeda honesta 5 vezes, qual é a probabilidade de obter 4 ou 5 caras?',
            opcoes: [
                '18,75%',
                '31,25%',
                '6,25%',
                '12,5%'
            ],
            correta: 0,
            explicacao: 'P(X=4) + P(X=5) = C(5,4)·0,5⁵ + C(5,5)·0,5⁵ = 5·0,03125 + 1·0,03125 = 0,1875 = 18,75%.'
        },
        {
            id: 128,
            pergunta: 'A probabilidade de falha q na binomial é igual a:',
            opcoes: [
                '1 - p',
                'p - 1',
                '1 / p',
                'p / 1'
            ],
            correta: 0,
            explicacao: 'q = 1 - p, onde p é a probabilidade de sucesso.'
        },

        // ==========================================
        // AULA 2: DISTRIBUIÇÃO NORMAL PARTE 1 (18 perguntas)
        // ==========================================
        {
            id: 129,
            pergunta: 'A distribuição normal é conhecida como:',
            opcoes: [
                'Curva em forma de sino (gaussiana)',
                'Curva em forma de J',
                'Curva em forma de U',
                'Curva exponencial'
            ],
            correta: 0,
            explicacao: 'A distribuição normal é conhecida como curva em forma de sino ou gaussiana.'
        },
        {
            id: 130,
            pergunta: 'Qual é a forma da curva normal?',
            opcoes: [
                'Forma de sino, simétrica, com caudas que se estendem ao infinito',
                'Forma de J, assimétrica',
                'Forma de U, simétrica',
                'Exponencial, crescente'
            ],
            correta: 0,
            explicacao: 'A curva normal tem forma de sino, é simétrica e tem caudas que se estendem ao infinito.'
        },
        {
            id: 131,
            pergunta: 'Na distribuição normal, média, mediana e moda são:',
            opcoes: [
                'Iguais',
                'Diferentes',
                'Sempre em ordem crescente',
                'Sempre em ordem decrescente'
            ],
            correta: 0,
            explicacao: 'Na distribuição normal, média = mediana = moda.'
        },
        {
            id: 132,
            pergunta: 'Qual é a área total sob a curva normal?',
            opcoes: [
                '1 (ou 100%)',
                '0',
                'Infinito',
                'Depende da média'
            ],
            correta: 0,
            explicacao: 'A área total sob a curva normal é sempre 1 (ou 100%).'
        },
        {
            id: 133,
            pergunta: 'Os parâmetros da distribuição normal são:',
            opcoes: [
                'μ (média) e σ (desvio padrão)',
                'n e p',
                'λ',
                'ν (graus de liberdade)'
            ],
            correta: 0,
            explicacao: 'Os parâmetros da distribuição normal são μ (média) e σ (desvio padrão).'
        },
        {
            id: 134,
            pergunta: 'A distribuição normal é:',
            opcoes: [
                'Simétrica em torno da média (μ)',
                'Assimétrica à direita',
                'Assimétrica à esquerda',
                'Não tem eixo de simetria'
            ],
            correta: 0,
            explicacao: 'A distribuição normal é simétrica em torno da média (μ).'
        },
        {
            id: 135,
            pergunta: 'A curva normal nunca toca o eixo X. Essa propriedade é chamada de:',
            opcoes: [
                'Assintótica',
                'Simétrica',
                'Contínua',
                'Discreta'
            ],
            correta: 0,
            explicacao: 'A curva normal é assintótica ao eixo X, nunca o toca.'
        },
        {
            id: 136,
            pergunta: 'A Regra Empírica (68-95-99,7) se aplica a:',
            opcoes: [
                'Distribuições normais (formato de sino)',
                'Qualquer distribuição',
                'Distribuições assimétricas',
                'Distribuições discretas'
            ],
            correta: 0,
            explicacao: 'A Regra Empírica se aplica a distribuições normais (formato de sino).'
        },
        {
            id: 137,
            pergunta: 'Na Regra Empírica, qual é o intervalo que contém 68% dos dados?',
            opcoes: [
                'μ ± 1σ',
                'μ ± 2σ',
                'μ ± 3σ',
                'μ ± 0,5σ'
            ],
            correta: 0,
            explicacao: '68% dos dados estão a 1 desvio padrão da média: μ ± 1σ.'
        },
        {
            id: 138,
            pergunta: 'Na Regra Empírica, qual é o intervalo que contém 95% dos dados?',
            opcoes: [
                'μ ± 2σ',
                'μ ± 1σ',
                'μ ± 3σ',
                'μ ± 0,5σ'
            ],
            correta: 0,
            explicacao: '95% dos dados estão a 2 desvios padrão da média: μ ± 2σ.'
        },
        {
            id: 139,
            pergunta: 'Na Regra Empírica, qual é o intervalo que contém 99,7% dos dados?',
            opcoes: [
                'μ ± 3σ',
                'μ ± 2σ',
                'μ ± 1σ',
                'μ ± 0,5σ'
            ],
            correta: 0,
            explicacao: '99,7% dos dados estão a 3 desvios padrão da média: μ ± 3σ.'
        },
        {
            id: 140,
            pergunta: 'Qual é a relação entre variância e desvio padrão na normal?',
            opcoes: [
                'σ = √(σ²)',
                'σ² = √(σ)',
                'σ = σ²',
                'Não há relação'
            ],
            correta: 0,
            explicacao: 'O desvio padrão é a raiz quadrada da variância: σ = √(σ²).'
        },
        {
            id: 141,
            pergunta: 'Em uma distribuição normal, a área sob a curva entre -∞ e μ é:',
            opcoes: [
                '0,5 (50%)',
                '0,25 (25%)',
                '0,75 (75%)',
                '1,0 (100%)'
            ],
            correta: 0,
            explicacao: 'Pela simetria da normal, a área até a média é 50%.'
        },
        {
            id: 142,
            pergunta: 'A distribuição normal é uma distribuição de probabilidade:',
            opcoes: [
                'Contínua',
                'Discreta',
                'Mista',
                'Categórica'
            ],
            correta: 0,
            explicacao: 'A distribuição normal é contínua, pois pode assumir qualquer valor real.'
        },
        {
            id: 143,
            pergunta: 'O Teorema do Limite Central afirma que:',
            opcoes: [
                'A soma de muitas variáveis aleatórias tende à normal',
                'Todas as variáveis são normais',
                'A média de qualquer amostra é normal',
                'A variância de qualquer amostra é normal'
            ],
            correta: 0,
            explicacao: 'O Teorema do Limite Central afirma que a soma de muitas variáveis aleatórias tende à distribuição normal.'
        },
        {
            id: 144,
            pergunta: 'Exemplos de dados que seguem a distribuição normal:',
            opcoes: [
                'Altura de pessoas, QI, erros de medição',
                'Renda, tempo de espera, notas em provas fáceis',
                'Idade de aposentados, peso de recém-nascidos',
                'Temperatura em Celsius, volume de vendas'
            ],
            correta: 0,
            explicacao: 'Altura de pessoas, QI e erros de medição são exemplos clássicos de dados normais.'
        },
        {
            id: 145,
            pergunta: 'A área sob a curva normal entre μ - σ e μ + σ é aproximadamente:',
            opcoes: [
                '68%',
                '95%',
                '99,7%',
                '50%'
            ],
            correta: 0,
            explicacao: 'Pela Regra Empírica, aproximadamente 68% dos dados estão entre μ - σ e μ + σ.'
        },
        {
            id: 146,
            pergunta: 'Quando a distribuição normal NÃO deve ser usada?',
            opcoes: [
                'Em dados assimétricos ou com muitos outliers',
                'Em dados simétricos',
                'Em dados com média igual à mediana',
                'Em dados com formato de sino'
            ],
            correta: 0,
            explicacao: 'A normal não deve ser usada em dados assimétricos ou com muitos outliers.'
        },

        // ==========================================
        // AULA 3: DISTRIBUIÇÃO NORMAL - TABELA Z (20 perguntas)
        // ==========================================
        {
            id: 147,
            pergunta: 'O que é a normal padrão (Z)?',
            opcoes: [
                'Uma distribuição normal com μ = 0 e σ = 1',
                'Uma distribuição normal com μ = 1 e σ = 0',
                'Uma distribuição binomial',
                'Uma distribuição de Poisson'
            ],
            correta: 0,
            explicacao: 'A normal padrão tem μ = 0 e σ = 1.'
        },
        {
            id: 148,
            pergunta: 'Qual é a fórmula de padronização para a normal?',
            opcoes: [
                'Z = (X - μ) / σ',
                'Z = (X + μ) / σ',
                'Z = (X - μ) * σ',
                'Z = (X + μ) * σ'
            ],
            correta: 0,
            explicacao: 'A padronização é Z = (X - μ) / σ.'
        },
        {
            id: 149,
            pergunta: 'Na tabela Z, o que é representado?',
            opcoes: [
                'A área sob a curva da média até o valor de Z',
                'A área sob a curva de 0 a 1',
                'A área sob a curva de -∞ a +∞',
                'A área sob a curva de -1 a 1'
            ],
            correta: 0,
            explicacao: 'A tabela Z representa a área sob a curva da média (0) até o valor de Z.'
        },
        {
            id: 150,
            pergunta: 'Qual é o valor de Z para um intervalo de confiança de 95% (bicaudal)?',
            opcoes: [
                '1,96',
                '1,645',
                '2,58',
                '1,28'
            ],
            correta: 0,
            explicacao: 'Para IC 95% bicaudal, Z = 1,96.'
        },
        {
            id: 151,
            pergunta: 'Qual é o valor de Z para um intervalo de confiança de 99% (bicaudal)?',
            opcoes: [
                '2,58',
                '1,96',
                '1,645',
                '1,28'
            ],
            correta: 0,
            explicacao: 'Para IC 99% bicaudal, Z = 2,58.'
        },
        {
            id: 152,
            pergunta: 'Qual é o valor de Z para um teste unilateral com α = 0,05?',
            opcoes: [
                '1,645',
                '1,96',
                '2,58',
                '1,28'
            ],
            correta: 0,
            explicacao: 'Para teste unilateral com α = 0,05, Z = 1,645.'
        },
        {
            id: 153,
            pergunta: 'P(Z ≤ 1,0) é aproximadamente:',
            opcoes: [
                '84,13%',
                '50%',
                '68%',
                '95%'
            ],
            correta: 0,
            explicacao: 'P(Z ≤ 1,0) = 0,5 + 0,3413 = 0,8413 = 84,13%.'
        },
        {
            id: 154,
            pergunta: 'P(Z ≥ 1,0) é aproximadamente:',
            opcoes: [
                '15,87%',
                '84,13%',
                '50%',
                '68%'
            ],
            correta: 0,
            explicacao: 'P(Z ≥ 1,0) = 1 - P(Z ≤ 1,0) = 1 - 0,8413 = 0,1587 = 15,87%.'
        },
        {
            id: 155,
            pergunta: 'P(-1 ≤ Z ≤ 1) é aproximadamente:',
            opcoes: [
                '68,26%',
                '95%',
                '99,7%',
                '50%'
            ],
            correta: 0,
            explicacao: 'P(-1 ≤ Z ≤ 1) = 2 × 0,3413 = 0,6826 = 68,26%.'
        },
        {
            id: 156,
            pergunta: 'Como calcular P(X ≤ x) usando a tabela Z?',
            opcoes: [
                'Padronizar X para Z = (X - μ)/σ e ler P(Z ≤ z) na tabela',
                'Usar diretamente a tabela com X',
                'Multiplicar X por σ',
                'Dividir X por μ'
            ],
            correta: 0,
            explicacao: 'Padronize X para Z e use a tabela Z para P(Z ≤ z).'
        },
        {
            id: 157,
            pergunta: 'As notas de um concurso têm média 75 e desvio padrão 8. Qual a probabilidade de um candidato tirar mais de 85?',
            opcoes: [
                '10,56%',
                '89,44%',
                '15,87%',
                '84,13%'
            ],
            correta: 0,
            explicacao: 'Z = (85-75)/8 = 1,25. P(Z > 1,25) = 1 - 0,8944 = 0,1056 = 10,56%.'
        },
        {
            id: 158,
            pergunta: 'O peso de recém-nascidos tem média 3,2 kg e desvio padrão 0,5 kg. Qual a probabilidade de um bebê pesar entre 2,8 kg e 3,6 kg?',
            opcoes: [
                '57,62%',
                '95%',
                '68%',
                '84,13%'
            ],
            correta: 0,
            explicacao: 'Z₁ = (2,8-3,2)/0,5 = -0,8, Z₂ = (3,6-3,2)/0,5 = 0,8. P(-0,8 ≤ Z ≤ 0,8) = 2 × 0,2881 = 0,5762 = 57,62%.'
        },
        {
            id: 159,
            pergunta: 'As alturas têm média 170 cm e desvio padrão 10 cm. Qual a altura mínima para estar entre os 10% mais altos?',
            opcoes: [
                '182,8 cm',
                '170 cm',
                '190 cm',
                '175 cm'
            ],
            correta: 0,
            explicacao: 'P(Z ≤ z) = 0,90 → z = 1,28. X = 170 + 1,28 × 10 = 182,8 cm.'
        },
        {
            id: 160,
            pergunta: 'Qual o intervalo central que contém 95% das alturas (μ=170, σ=10)?',
            opcoes: [
                '[150,4; 189,6]',
                '[160; 180]',
                '[140; 200]',
                '[155; 185]'
            ],
            correta: 0,
            explicacao: 'Z = 1,96. X = 170 ± 1,96 × 10 = [150,4; 189,6].'
        },
        {
            id: 161,
            pergunta: 'No Excel, qual função calcula P(Z ≤ z) para a normal padrão?',
            opcoes: [
                '=DIST.NORMP(z)',
                '=DIST.NORM(z; 0; 1; VERDADEIRO)',
                '=INV.NORMP(p)',
                '=DIST.NORM(z; 0; 1; FALSO)'
            ],
            correta: 0,
            explicacao: '=DIST.NORMP(z) calcula P(Z ≤ z) para a normal padrão.'
        },
        {
            id: 162,
            pergunta: 'No Excel, qual função encontra o valor de Z para uma probabilidade?',
            opcoes: [
                '=INV.NORMP(probabilidade)',
                '=DIST.NORMP(z)',
                '=DIST.NORM(x; μ; σ; VERDADEIRO)',
                '=INV.NORM(probabilidade; μ; σ)'
            ],
            correta: 0,
            explicacao: '=INV.NORMP(probabilidade) encontra Z tal que P(Z ≤ z) = probabilidade.'
        },
        {
            id: 163,
            pergunta: 'No Python, qual função calcula P(Z ≤ z) com scipy?',
            opcoes: [
                'norm.cdf(z)',
                'norm.pdf(z)',
                'norm.ppf(z)',
                'norm.rvs(z)'
            ],
            correta: 0,
            explicacao: 'norm.cdf(z) calcula P(Z ≤ z) para a normal padrão.'
        },
        {
            id: 164,
            pergunta: 'No Python, qual função encontra o valor de Z para uma probabilidade?',
            opcoes: [
                'norm.ppf(probabilidade)',
                'norm.cdf(probabilidade)',
                'norm.pdf(probabilidade)',
                'norm.rvs(probabilidade)'
            ],
            correta: 0,
            explicacao: 'norm.ppf(probabilidade) encontra Z tal que P(Z ≤ z) = probabilidade.'
        },
        {
            id: 165,
            pergunta: 'O que significa Z = 1,96 na prática?',
            opcoes: [
                'O valor está a 1,96 desvios padrão acima da média',
                'O valor está a 1,96 desvios padrão abaixo da média',
                'O valor é a média',
                'O valor é a moda'
            ],
            correta: 0,
            explicacao: 'Z = 1,96 significa que o valor está a 1,96 desvios padrão acima da média.'
        },
        {
            id: 166,
            pergunta: 'A distribuição normal padrão tem:',
            opcoes: [
                'Média 0 e desvio padrão 1',
                'Média 1 e desvio padrão 0',
                'Média 0 e desvio padrão 0',
                'Média 1 e desvio padrão 1'
            ],
            correta: 0,
            explicacao: 'A normal padrão tem μ = 0 e σ = 1.'
        },

        // ==========================================
        // AULA 4: DISTRIBUIÇÃO DE POISSON (18 perguntas)
        // ==========================================
        {
            id: 167,
            pergunta: 'O que é a distribuição de Poisson?',
            opcoes: [
                'Um modelo discreto que descreve o número de ocorrências de um evento raro em um intervalo fixo',
                'Um modelo contínuo com formato de sino',
                'Um modelo para o número de sucessos em n tentativas',
                'Um modelo para dados categóricos'
            ],
            correta: 0,
            explicacao: 'A distribuição de Poisson descreve o número de ocorrências de um evento raro em um intervalo fixo.'
        },
        {
            id: 168,
            pergunta: 'Qual é o parâmetro da distribuição de Poisson?',
            opcoes: [
                'λ (lambda)',
                'p',
                'n',
                'ν (graus de liberdade)'
            ],
            correta: 0,
            explicacao: 'O único parâmetro da Poisson é λ (lambda), a taxa média de ocorrências.'
        },
        {
            id: 169,
            pergunta: 'Qual é a fórmula da distribuição de Poisson?',
            opcoes: [
                'P(X = k) = (e⁻ᵅ · λᵏ) / k!',
                'P(X = k) = C(n,k) · p^k · (1-p)^(n-k)',
                'P(X ≤ x) = Φ((x-μ)/σ)',
                'f(t) = Γ((ν+1)/2) / (√(νπ) · Γ(ν/2)) · (1 + t²/ν)^-(ν+1)/2'
            ],
            correta: 0,
            explicacao: 'A fórmula da Poisson é P(X = k) = (e⁻ᵅ · λᵏ) / k!.'
        },
        {
            id: 170,
            pergunta: 'Qual é a média da distribuição de Poisson?',
            opcoes: [
                'μ = λ',
                'μ = λ²',
                'μ = √λ',
                'μ = 1/λ'
            ],
            correta: 0,
            explicacao: 'A média da Poisson é μ = λ.'
        },
        {
            id: 171,
            pergunta: 'Qual é a variância da distribuição de Poisson?',
            opcoes: [
                'σ² = λ',
                'σ² = λ²',
                'σ² = √λ',
                'σ² = 1/λ'
            ],
            correta: 0,
            explicacao: 'A variância da Poisson é σ² = λ. Média e variância são iguais!'
        },
        {
            id: 172,
            pergunta: 'Uma característica especial da Poisson é:',
            opcoes: [
                'Média = Variância',
                'Média = Desvio Padrão',
                'Variância = Desvio Padrão',
                'Média = 0'
            ],
            correta: 0,
            explicacao: 'Na Poisson, a média e a variância são iguais (μ = σ² = λ).'
        },
        {
            id: 173,
            pergunta: 'Quando a Poisson aproxima a Binomial?',
            opcoes: [
                'Quando n ≥ 50 e p ≤ 0,10 (λ = n·p)',
                'Quando n é pequeno',
                'Quando p é grande',
                'Quando n = p'
            ],
            correta: 0,
            explicacao: 'A Poisson aproxima a Binomial quando n ≥ 50 e p ≤ 0,10.'
        },
        {
            id: 174,
            pergunta: 'Um call center recebe em média 3 chamadas por minuto. Qual a probabilidade de receber exatamente 2 chamadas? (λ=3, k=2)',
            opcoes: [
                '22,41%',
                '14,94%',
                '33,33%',
                '10,08%'
            ],
            correta: 0,
            explicacao: 'P(X=2) = (e⁻³ · 3²) / 2! = (0,0498 · 9) / 2 = 0,2241 = 22,41%.'
        },
        {
            id: 175,
            pergunta: 'Em uma rodovia, ocorrem em média 2 acidentes por mês. Qual a probabilidade de ocorrerem 4 acidentes? (λ=2, k=4)',
            opcoes: [
                '9,02%',
                '18,04%',
                '27,07%',
                '4,51%'
            ],
            correta: 0,
            explicacao: 'P(X=4) = (e⁻² · 2⁴) / 4! = (0,1353 · 16) / 24 = 0,0902 = 9,02%.'
        },
        {
            id: 176,
            pergunta: 'Em um tecido de 100 metros, há em média 1,5 defeitos. Qual a probabilidade de encontrar nenhum defeito? (λ=1,5, k=0)',
            opcoes: [
                '22,31%',
                '33,47%',
                '11,15%',
                '44,62%'
            ],
            correta: 0,
            explicacao: `P(X=0) = (e⁻¹'⁵ · 1,5⁰) / 0! = 0,2231 = 22,31%.`
        },
        {
            id: 177,
            pergunta: 'Um posto de saúde atende em média 15 pacientes por hora. Qual a probabilidade de atender exatamente 3 pacientes em 10 minutos?',
            opcoes: [
                '21,38%',
                '32,07%',
                '10,69%',
                '42,76%'
            ],
            correta: 0,
            explicacao: `λ = 15 × (10/60) = 2,5. P(X=3) = (e⁻²'⁵ · 2,5³) / 6 = 0,2138 = 21,38%.`
        },
        {
            id: 178,
            pergunta: 'Na Poisson, a probabilidade de um evento ocorrer é:',
            opcoes: [
                'Proporcional ao tamanho do intervalo',
                'Inversamente proporcional ao tamanho do intervalo',
                'Constante independente do intervalo',
                'Zero fora do intervalo'
            ],
            correta: 0,
            explicacao: 'A probabilidade é proporcional ao tamanho do intervalo.'
        },
        {
            id: 179,
            pergunta: 'As condições para aplicar a Poisson são:',
            opcoes: [
                'Aleatoriedade, independência, taxa constante, não simultaneidade',
                'Número fixo de ensaios, dois resultados, probabilidade constante',
                'Dados contínuos, simetria, formato de sino',
                'Amostras pequenas, σ desconhecido'
            ],
            correta: 0,
            explicacao: 'As condições são: aleatoriedade, independência, taxa constante e não simultaneidade.'
        },
        {
            id: 180,
            pergunta: 'No Excel, qual função calcula a probabilidade de Poisson exata?',
            opcoes: [
                '=POISSON.DIST(k; λ; FALSO)',
                '=POISSON.DIST(k; λ; VERDADEIRO)',
                '=DIST.BINOM(k; n; p; FALSO)',
                '=DIST.NORM(x; μ; σ; FALSO)'
            ],
            correta: 0,
            explicacao: '=POISSON.DIST(k; λ; FALSO) calcula P(X = k).'
        },
        {
            id: 181,
            pergunta: 'No Python, qual função calcula a probabilidade de Poisson exata com scipy?',
            opcoes: [
                'poisson.pmf(k, λ)',
                'poisson.cdf(k, λ)',
                'binom.pmf(k, n, p)',
                'norm.cdf(x, μ, σ)'
            ],
            correta: 0,
            explicacao: 'poisson.pmf(k, λ) calcula P(X = k).'
        },
        {
            id: 182,
            pergunta: 'A distribuição de Poisson é uma distribuição:',
            opcoes: [
                'Discreta',
                'Contínua',
                'Mista',
                'Categórica'
            ],
            correta: 0,
            explicacao: 'A Poisson é discreta, pois assume valores inteiros (0, 1, 2, ...).'
        },
        {
            id: 183,
            pergunta: 'Quando λ é grande (λ ≥ 20), a Poisson se aproxima da:',
            opcoes: [
                'Normal',
                'Binomial',
                't-Student',
                'Exponencial'
            ],
            correta: 0,
            explicacao: 'Quando λ ≥ 20, a Poisson se aproxima da distribuição normal.'
        },
        {
            id: 184,
            pergunta: 'A Poisson é usada para modelar:',
            opcoes: [
                'Eventos raros e contagens em intervalos',
                'Número de sucessos em n tentativas',
                'Dados contínuos com formato de sino',
                'Amostras pequenas com σ desconhecido'
            ],
            correta: 0,
            explicacao: 'A Poisson modela eventos raros e contagens em intervalos fixos.'
        },

        // ==========================================
        // AULA 5: DISTRIBUIÇÃO t-STUDENT (18 perguntas)
        // ==========================================
        {
            id: 185,
            pergunta: 'Quem desenvolveu a distribuição t-Student?',
            opcoes: [
                'William Gosset (publicou como "Student")',
                'Karl Pearson',
                'Siméon Poisson',
                'Abraham de Moivre'
            ],
            correta: 0,
            explicacao: 'William Gosset, da cervejaria Guinness, desenvolveu a distribuição t sob o pseudônimo "Student".'
        },
        {
            id: 186,
            pergunta: 'A distribuição t-Student é usada quando:',
            opcoes: [
                'O desvio padrão populacional (σ) é desconhecido',
                'O desvio padrão populacional é conhecido',
                'A amostra é grande (n ≥ 30)',
                'Os dados são categóricos'
            ],
            correta: 0,
            explicacao: 'A t-Student é usada quando o desvio padrão populacional é desconhecido.'
        },
        {
            id: 187,
            pergunta: 'Qual é o parâmetro da distribuição t-Student?',
            opcoes: [
                'ν (graus de liberdade)',
                'μ (média)',
                'σ (desvio padrão)',
                'λ (lambda)'
            ],
            correta: 0,
            explicacao: 'O parâmetro da t-Student é ν (graus de liberdade).'
        },
        {
            id: 188,
            pergunta: 'Os graus de liberdade (ν) na t-Student são calculados como:',
            opcoes: [
                'ν = n - 1',
                'ν = n',
                'ν = n + 1',
                'ν = 2n'
            ],
            correta: 0,
            explicacao: 'Os graus de liberdade são ν = n - 1.'
        },
        {
            id: 189,
            pergunta: 'Comparada à normal padrão, a distribuição t-Student tem:',
            opcoes: [
                'Caudas mais largas (mais dispersa)',
                'Caudas mais estreitas (menos dispersa)',
                'A mesma forma que a normal',
                'Forma diferente sem caudas'
            ],
            correta: 0,
            explicacao: 'A t-Student tem caudas mais largas que a normal, especialmente para ν pequeno.'
        },
        {
            id: 190,
            pergunta: 'O que acontece com a t-Student quando ν → ∞?',
            opcoes: [
                'Aproxima-se da normal padrão',
                'Aproxima-se da binomial',
                'Aproxima-se da Poisson',
                'Aproxima-se da exponencial'
            ],
            correta: 0,
            explicacao: 'Quando ν → ∞, a t-Student se aproxima da normal padrão.'
        },
        {
            id: 191,
            pergunta: 'Para n = 10 (ν = 9), qual é o valor crítico t para IC 95% (bicaudal)?',
            opcoes: [
                '2,262',
                '1,960',
                '1,645',
                '2,58'
            ],
            correta: 0,
            explicacao: 'Para ν = 9 e 95% bicaudal, t = 2,262.'
        },
        {
            id: 192,
            pergunta: 'Para n = 10 (ν = 9), compare t_0,975 com Z_0,975 (1,96). O que observamos?',
            opcoes: [
                't = 2,262 > 1,96 (intervalo mais largo)',
                't = 1,96 = Z (iguais)',
                't = 1,645 < 1,96 (intervalo mais estreito)',
                't = 2,58 > 1,96 (intervalo mais largo)'
            ],
            correta: 0,
            explicacao: 't = 2,262 > 1,96, indicando que a t-Student produz intervalos mais largos.'
        },
        {
            id: 193,
            pergunta: 'A t-Student é uma distribuição:',
            opcoes: [
                'Simétrica em torno de 0',
                'Assimétrica à direita',
                'Assimétrica à esquerda',
                'Não tem eixo de simetria'
            ],
            correta: 0,
            explicacao: 'A t-Student é simétrica em torno de 0, assim como a normal padrão.'
        },
        {
            id: 194,
            pergunta: 'No Excel, qual função encontra o valor t crítico bicaudal?',
            opcoes: [
                '=INV.T(probabilidade; gl)',
                '=INV.T.BC(probabilidade; gl)',
                '=DIST.T(t; gl; caudas)',
                '=INV.NORMP(probabilidade)'
            ],
            correta: 0,
            explicacao: '=INV.T(probabilidade; gl) encontra o t crítico bicaudal.'
        },
        {
            id: 195,
            pergunta: 'No Excel, qual função calcula a probabilidade t acumulada?',
            opcoes: [
                '=DIST.T(t; gl; caudas)',
                '=DIST.T.BC(t; gl; caudas)',
                '=INV.T(probabilidade; gl)',
                '=INV.NORMP(probabilidade)'
            ],
            correta: 0,
            explicacao: '=DIST.T(t; gl; caudas) calcula a probabilidade t acumulada.'
        },
        {
            id: 196,
            pergunta: 'No Python, qual função encontra o valor t crítico com scipy?',
            opcoes: [
                't.ppf(probabilidade, ν)',
                't.cdf(t, ν)',
                't.pdf(t, ν)',
                't.rvs(ν)'
            ],
            correta: 0,
            explicacao: 't.ppf(probabilidade, ν) encontra o valor t crítico.'
        },
        {
            id: 197,
            pergunta: 'No Python, qual função calcula a probabilidade t acumulada com scipy?',
            opcoes: [
                't.cdf(t, ν)',
                't.ppf(probabilidade, ν)',
                't.pdf(t, ν)',
                't.rvs(ν)'
            ],
            correta: 0,
            explicacao: 't.cdf(t, ν) calcula a probabilidade t acumulada.'
        },
        {
            id: 198,
            pergunta: 'A t-Student é usada para:',
            opcoes: [
                'Amostras pequenas (n < 30) com σ desconhecido',
                'Amostras grandes com σ conhecido',
                'Contagem de eventos raros',
                'Dados categóricos'
            ],
            correta: 0,
            explicacao: 'A t-Student é especialmente usada para amostras pequenas (n < 30) com σ desconhecido.'
        },
        {
            id: 199,
            pergunta: 'Por que William Gosset usou o pseudônimo "Student"?',
            opcoes: [
                'A cervejaria Guinness não permitia que funcionários publicassem com seu nome real',
                'Ele queria homenagear seus alunos',
                'Era um nome fictício para proteger sua identidade',
                'Ele não tinha formação acadêmica'
            ],
            correta: 0,
            explicacao: 'Gosset usou "Student" porque a Guinness não permitia que funcionários publicassem com seu nome real.'
        },
        {
            id: 200,
            pergunta: 'A média da distribuição t-Student é:',
            opcoes: [
                '0 (para ν > 1)',
                '1',
                'ν',
                'Não existe'
            ],
            correta: 0,
            explicacao: 'A média da t-Student é 0 para ν > 1.'
        },
        {
            id: 201,
            pergunta: 'Quanto menor o grau de liberdade (ν), a t-Student é:',
            opcoes: [
                'Mais dispersa (caudas mais largas)',
                'Menos dispersa (caudas mais estreitas)',
                'Igual à normal',
                'Mais concentrada no centro'
            ],
            correta: 0,
            explicacao: 'Quanto menor ν, mais dispersa é a t-Student, com caudas mais largas.'
        },
        {
            id: 202,
            pergunta: 'Para ν = 30, a t-Student é praticamente igual à:',
            opcoes: [
                'Normal padrão',
                'Binomial',
                'Poisson',
                'Exponencial'
            ],
            correta: 0,
            explicacao: 'Para ν ≥ 30, a t-Student é praticamente igual à normal padrão.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (170+ no total)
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
                    <span class="exercise-topic">Módulo 6</span>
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
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 6 (Distribuições de Probabilidade) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (170+ no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 6 (${PERGUNTAS_MODULO6.length})`);
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});