/**
 * EXERCÍCIOS - MÓDULO 7 (AMOSTRAGEM, TLC, ESTIMAÇÃO, DISTRIBUIÇÃO AMOSTRAL)
 *
 * 170+ perguntas no total:
 * - 40% (68 perguntas) dos Módulos anteriores (1 a 6)
 * - 60% (102 perguntas) do Módulo 7:
 *   - Aula 1: Tipos de Amostragem (25 perguntas)
 *   - Aula 2: Teorema do Limite Central (25 perguntas)
 *   - Aula 3: Estimação por Ponto (25 perguntas)
 *   - Aula 4: Distribuição Amostral (27 perguntas)
 *
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 68 perguntas)
    // Módulos 1 a 6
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

        // ---- MÓDULO 2: Conceitos Básicos e Escalas (14 perguntas) ----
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

        // ---- MÓDULO 3: Frequências (14 perguntas) ----
        {
            id: 21,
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
            id: 22,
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
            id: 23,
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
            id: 24,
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
            id: 25,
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
            id: 26,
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
            id: 27,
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
            id: 28,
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
            id: 29,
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
            id: 30,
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
            id: 31,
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
            id: 32,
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
            id: 33,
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
            id: 34,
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

        // ---- MÓDULO 4: Médias e Tendência Central (14 perguntas) ----
        {
            id: 35,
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
            id: 36,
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
            id: 37,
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
            id: 38,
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
            id: 39,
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
            id: 40,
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
            id: 41,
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
            id: 42,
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
            id: 43,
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
            id: 44,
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
            id: 45,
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
            id: 46,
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
            id: 47,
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
            id: 48,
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

        // ---- MÓDULO 5: Medidas de Dispersão (10 perguntas) ----
        {
            id: 49,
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
            id: 50,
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
            id: 51,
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
            id: 52,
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
            id: 53,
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
            id: 54,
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
            id: 55,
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
            id: 56,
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
            id: 57,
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
            id: 58,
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

        // ---- MÓDULO 6: Distribuições de Probabilidade (10 perguntas) ----
        {
            id: 59,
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
            id: 60,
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
            id: 61,
            pergunta: 'O que é a distribuição normal?',
            opcoes: [
                'Uma distribuição contínua com formato de sino, simétrica em torno da média',
                'Uma distribuição discreta para contagem de sucessos',
                'Uma distribuição para eventos raros em intervalos fixos',
                'Uma distribuição para amostras pequenas com σ desconhecido'
            ],
            correta: 0,
            explicacao: 'A distribuição normal é contínua, com formato de sino, simétrica em torno da média.'
        },
        {
            id: 62,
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
            id: 63,
            pergunta: 'O que é a distribuição t-Student?',
            opcoes: [
                'Uma distribuição contínua usada quando o desvio padrão populacional é desconhecido',
                'Uma distribuição para contagem de sucessos',
                'Uma distribuição para eventos raros',
                'Uma distribuição para dados categóricos'
            ],
            correta: 0,
            explicacao: 'A t-Student é usada quando o desvio padrão populacional é desconhecido.'
        },
        {
            id: 64,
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
            id: 65,
            pergunta: 'Qual é a normal padrão?',
            opcoes: [
                'μ = 0 e σ = 1',
                'μ = 1 e σ = 0',
                'μ = 0 e σ = 0',
                'μ = 1 e σ = 1'
            ],
            correta: 0,
            explicacao: 'A normal padrão tem μ = 0 e σ = 1.'
        },
        {
            id: 66,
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
            id: 67,
            pergunta: 'A distribuição t-Student é usada para:',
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
            id: 68,
            pergunta: 'Quando λ é grande (λ ≥ 20), a Poisson se aproxima da:',
            opcoes: [
                'Normal',
                'Binomial',
                't-Student',
                'Exponencial'
            ],
            correta: 0,
            explicacao: 'Quando λ ≥ 20, a Poisson se aproxima da distribuição normal.'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 7 (60% = 102 perguntas)
    // Aula 1: Tipos de Amostragem (25 perguntas)
    // Aula 2: Teorema do Limite Central (25 perguntas)
    // Aula 3: Estimação por Ponto (25 perguntas)
    // Aula 4: Distribuição Amostral (27 perguntas)
    // ============================================
    const PERGUNTAS_MODULO7 = [

        // ==========================================
        // AULA 1: TIPOS DE AMOSTRAGEM (25 perguntas)
        // ==========================================
        {
            id: 101,
            pergunta: 'O que é amostragem?',
            opcoes: [
                'O processo de selecionar uma parte da população para estudo',
                'O processo de estudar toda a população',
                'O processo de coletar dados qualitativos',
                'O processo de organizar dados em tabelas'
            ],
            correta: 0,
            explicacao: 'Amostragem é o processo de selecionar uma parte da população para estudo.'
        },
        {
            id: 102,
            pergunta: 'Qual é a diferença entre população e amostra?',
            opcoes: [
                'População é o conjunto completo, amostra é um subconjunto representativo',
                'População é um subconjunto, amostra é o conjunto completo',
                'São sinônimos',
                'População é sempre menor que a amostra'
            ],
            correta: 0,
            explicacao: 'População é o conjunto completo de elementos que se deseja estudar, enquanto amostra é um subconjunto representativo.'
        },
        {
            id: 103,
            pergunta: 'Por que usar amostragem em vez de estudar toda a população?',
            opcoes: [
                'Economia, tempo, confiabilidade e operacionalidade',
                'É mais preciso que estudar a população',
                'Sempre é possível estudar toda a população',
                'Amostras são sempre representativas'
            ],
            correta: 0,
            explicacao: 'As vantagens da amostragem são: economia, tempo, confiabilidade e operacionalidade.'
        },
        {
            id: 104,
            pergunta: 'O que é uma amostra representativa?',
            opcoes: [
                'Uma amostra que reflete as características da população',
                'Uma amostra que contém todos os elementos da população',
                'Uma amostra escolhida aleatoriamente',
                'Uma amostra grande'
            ],
            correta: 0,
            explicacao: 'Uma amostra representativa reflete as características da população.'
        },
        {
            id: 105,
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
        {
            id: 106,
            pergunta: 'Qual é a regra de ouro para amostragem sem reposição?',
            opcoes: [
                'n ≤ 5% de N',
                'n ≥ 5% de N',
                'n = N',
                'n < 30'
            ],
            correta: 0,
            explicacao: 'Se n ≤ 5% de N, a amostragem sem reposição pode ser tratada como com reposição.'
        },
        {
            id: 107,
            pergunta: 'O que é amostragem probabilística?',
            opcoes: [
                'Todos os elementos da população têm probabilidade conhecida e diferente de zero de serem selecionados',
                'A seleção é feita por conveniência',
                'A seleção é feita sem critério',
                'Apenas elementos acessíveis são selecionados'
            ],
            correta: 0,
            explicacao: 'Na amostragem probabilística, todos os elementos têm probabilidade conhecida e diferente de zero de serem selecionados.'
        },
        {
            id: 108,
            pergunta: 'O que é amostragem aleatória simples?',
            opcoes: [
                'Cada elemento da população tem a mesma probabilidade de ser selecionado',
                'A população é dividida em grupos e sorteados aleatoriamente',
                'A seleção é feita em etapas',
                'A seleção é feita por conveniência'
            ],
            correta: 0,
            explicacao: 'Na amostragem aleatória simples, cada elemento tem a mesma probabilidade de ser selecionado.'
        },
        {
            id: 109,
            pergunta: 'O que é amostragem sistemática?',
            opcoes: [
                'Seleciona elementos em intervalos regulares após um ponto de partida aleatório',
                'Divide a população em subgrupos e seleciona aleatoriamente',
                'Seleciona apenas elementos acessíveis',
                'Seleciona elementos por conveniência'
            ],
            correta: 0,
            explicacao: 'A amostragem sistemática seleciona elementos em intervalos regulares (ex: a cada 10 elementos).'
        },
        {
            id: 110,
            pergunta: 'O que é amostragem estratificada?',
            opcoes: [
                'Divide a população em subgrupos (estratos) e seleciona aleatoriamente de cada estrato',
                'Seleciona elementos em intervalos regulares',
                'Seleciona apenas elementos acessíveis',
                'Seleciona elementos por conveniência'
            ],
            correta: 0,
            explicacao: 'A amostragem estratificada divide a população em subgrupos (estratos) e seleciona aleatoriamente de cada estrato.'
        },
        {
            id: 111,
            pergunta: 'O que é amostragem por conglomerados?',
            opcoes: [
                'Divide a população em grupos (conglomerados) e seleciona grupos inteiros aleatoriamente',
                'Divide a população em subgrupos e seleciona aleatoriamente de cada subgrupo',
                'Seleciona elementos em intervalos regulares',
                'Seleciona elementos por conveniência'
            ],
            correta: 0,
            explicacao: 'A amostragem por conglomerados divide a população em grupos e seleciona grupos inteiros aleatoriamente.'
        },
        {
            id: 112,
            pergunta: 'Em qual tipo de amostragem a população é dividida em subgrupos homogêneos?',
            opcoes: [
                'Estratificada',
                'Sistemática',
                'Por conglomerados',
                'Aleatória simples'
            ],
            correta: 0,
            explicacao: 'A amostragem estratificada divide a população em subgrupos homogêneos (estratos).'
        },
        {
            id: 113,
            pergunta: 'Em qual tipo de amostragem a população é dividida em grupos heterogêneos?',
            opcoes: [
                'Por conglomerados',
                'Estratificada',
                'Sistemática',
                'Aleatória simples'
            ],
            correta: 0,
            explicacao: 'A amostragem por conglomerados divide a população em grupos heterogêneos (conglomerados).'
        },
        {
            id: 114,
            pergunta: 'Qual é a principal vantagem da amostragem estratificada?',
            opcoes: [
                'Garante representação de todos os subgrupos da população',
                'É a mais simples de aplicar',
                'Não requer lista da população',
                'É a mais barata'
            ],
            correta: 0,
            explicacao: 'A amostragem estratificada garante que todos os subgrupos da população estejam representados.'
        },
        {
            id: 115,
            pergunta: 'Qual é a principal vantagem da amostragem por conglomerados?',
            opcoes: [
                'Reduz custos quando a população está geograficamente dispersa',
                'Garante representação de todos os subgrupos',
                'É a mais precisa',
                'É a mais simples de analisar'
            ],
            correta: 0,
            explicacao: 'A amostragem por conglomerados reduz custos quando a população está geograficamente dispersa.'
        },
        {
            id: 116,
            pergunta: 'O que é amostragem não probabilística?',
            opcoes: [
                'A seleção não é aleatória e não se pode calcular a probabilidade de seleção',
                'Todos os elementos têm a mesma probabilidade de serem selecionados',
                'A seleção é feita em intervalos regulares',
                'A população é dividida em subgrupos'
            ],
            correta: 0,
            explicacao: 'Na amostragem não probabilística, a seleção não é aleatória e não se pode calcular a probabilidade de seleção.'
        },
        {
            id: 117,
            pergunta: 'O que é amostragem por conveniência?',
            opcoes: [
                'Seleciona os elementos mais acessíveis ou disponíveis',
                'Divide a população em subgrupos e seleciona aleatoriamente',
                'Seleciona elementos em intervalos regulares',
                'Seleciona elementos por indicação de outros'
            ],
            correta: 0,
            explicacao: 'A amostragem por conveniência seleciona os elementos mais acessíveis ou disponíveis.'
        },
        {
            id: 118,
            pergunta: 'O que é amostragem por cotas?',
            opcoes: [
                'Divide a população em subgrupos e seleciona proporcionalmente por conveniência',
                'Seleciona elementos aleatoriamente de toda a população',
                'Seleciona elementos em intervalos regulares',
                'Seleciona apenas elementos acessíveis'
            ],
            correta: 0,
            explicacao: 'A amostragem por cotas divide a população em subgrupos e seleciona proporcionalmente por conveniência.'
        },
        {
            id: 119,
            pergunta: 'O que é amostragem por julgamento (intencional)?',
            opcoes: [
                'O pesquisador seleciona elementos que considera representativos',
                'A seleção é feita aleatoriamente',
                'A seleção é feita em intervalos regulares',
                'A seleção é feita por conveniência'
            ],
            correta: 0,
            explicacao: 'Na amostragem por julgamento, o pesquisador seleciona elementos que considera representativos.'
        },
        {
            id: 120,
            pergunta: 'O que é amostragem "bola de neve"?',
            opcoes: [
                'Elementos selecionados indicam outros elementos para a amostra',
                'A seleção é feita aleatoriamente',
                'A seleção é feita em intervalos regulares',
                'A seleção é feita por conveniência'
            ],
            correta: 0,
            explicacao: 'Na amostragem "bola de neve", os elementos selecionados indicam outros elementos para a amostra.'
        },
        {
            id: 121,
            pergunta: 'Qual tipo de amostragem não probabilística é mais comum em pesquisas de mercado?',
            opcoes: [
                'Por conveniência',
                'Bola de neve',
                'Por julgamento',
                'Por cotas'
            ],
            correta: 0,
            explicacao: 'A amostragem por conveniência é muito comum em pesquisas de mercado.'
        },
        {
            id: 122,
            pergunta: 'Qual tipo de amostragem não probabilística é usada para populações de difícil acesso?',
            opcoes: [
                'Bola de neve',
                'Por conveniência',
                'Por cotas',
                'Por julgamento'
            ],
            correta: 0,
            explicacao: 'A amostragem "bola de neve" é usada para populações de difícil acesso.'
        },
        {
            id: 123,
            pergunta: 'Qual é a principal desvantagem da amostragem não probabilística?',
            opcoes: [
                'Não permite generalizações estatísticas para a população',
                'É mais cara que a probabilística',
                'É mais difícil de aplicar',
                'Requer lista completa da população'
            ],
            correta: 0,
            explicacao: 'A principal desvantagem da amostragem não probabilística é que não permite generalizações estatísticas.'
        },
        {
            id: 124,
            pergunta: 'Qual é a vantagem da amostragem não probabilística?',
            opcoes: [
                'Mais rápida e barata que a probabilística',
                'Permite generalizações estatísticas',
                'É sempre representativa',
                'É mais precisa'
            ],
            correta: 0,
            explicacao: 'A amostragem não probabilística é mais rápida e barata que a probabilística.'
        },
        {
            id: 125,
            pergunta: 'Qual tipo de amostragem é preferível para estudos científicos?',
            opcoes: [
                'Probabilística',
                'Não probabilística',
                'Por conveniência',
                'Bola de neve'
            ],
            correta: 0,
            explicacao: 'A amostragem probabilística é preferível para estudos científicos.'
        },

        // ==========================================
        // AULA 2: TEOREMA DO LIMITE CENTRAL (25 perguntas)
        // ==========================================
        {
            id: 126,
            pergunta: 'O que afirma o Teorema do Limite Central (TLC)?',
            opcoes: [
                'A soma de muitas variáveis aleatórias independentes tende à distribuição normal',
                'Todas as variáveis aleatórias são normais',
                'A média de uma amostra é sempre igual à média populacional',
                'A variância de uma amostra é sempre igual à variância populacional'
            ],
            correta: 0,
            explicacao: 'O TLC afirma que a soma (ou média) de muitas variáveis aleatórias independentes tende à distribuição normal.'
        },
        {
            id: 127,
            pergunta: 'Qual é a importância do Teorema do Limite Central?',
            opcoes: [
                'Permite usar a distribuição normal para aproximar a distribuição de médias amostrais',
                'Mostra que todas as distribuições são normais',
                'Elimina a necessidade de amostragem',
                'Garante que a amostra é representativa'
            ],
            correta: 0,
            explicacao: 'O TLC permite usar a distribuição normal para aproximar a distribuição de médias amostrais, mesmo quando a população não é normal.'
        },
        {
            id: 128,
            pergunta: 'O Teorema do Limite Central se aplica a:',
            opcoes: [
                'Médias de amostras grandes (n ≥ 30)',
                'Apenas populações normais',
                'Apenas amostras pequenas (n < 30)',
                'Apenas dados categóricos'
            ],
            correta: 0,
            explicacao: 'O TLC se aplica a médias de amostras grandes (geralmente n ≥ 30).'
        },
        {
            id: 129,
            pergunta: 'Segundo o TLC, a distribuição das médias amostrais (x̄) tem média:',
            opcoes: [
                'μ (média populacional)',
                'μ/n',
                'σ (desvio padrão populacional)',
                'σ/n'
            ],
            correta: 0,
            explicacao: 'A média da distribuição das médias amostrais é igual à média populacional μ.'
        },
        {
            id: 130,
            pergunta: 'Segundo o TLC, a distribuição das médias amostrais (x̄) tem desvio padrão:',
            opcoes: [
                'σ / √n (erro padrão da média)',
                'σ (desvio padrão populacional)',
                'σ²',
                'σ · √n'
            ],
            correta: 0,
            explicacao: 'O desvio padrão da distribuição das médias amostrais é σ / √n, chamado de erro padrão da média.'
        },
        {
            id: 131,
            pergunta: 'O que é o erro padrão da média (EP)?',
            opcoes: [
                'O desvio padrão da distribuição das médias amostrais: EP = σ / √n',
                'A média da distribuição das médias amostrais',
                'A variância da distribuição das médias amostrais',
                'A diferença entre a média amostral e a populacional'
            ],
            correta: 0,
            explicacao: 'O erro padrão da média é o desvio padrão da distribuição das médias amostrais: EP = σ / √n.'
        },
        {
            id: 132,
            pergunta: 'O que acontece com o erro padrão quando o tamanho da amostra (n) aumenta?',
            opcoes: [
                'Diminui (a distribuição fica mais concentrada)',
                'Aumenta (a distribuição fica mais dispersa)',
                'Permanece constante',
                'Varia aleatoriamente'
            ],
            correta: 0,
            explicacao: 'Quando n aumenta, o erro padrão (σ/√n) diminui, tornando a distribuição mais concentrada.'
        },
        {
            id: 133,
            pergunta: 'Para que tamanho de amostra o TLC é geralmente considerado válido?',
            opcoes: [
                'n ≥ 30',
                'n ≥ 100',
                'n ≥ 10',
                'n ≥ 50'
            ],
            correta: 0,
            explicacao: 'O TLC é geralmente considerado válido para n ≥ 30.'
        },
        {
            id: 134,
            pergunta: 'Se a população é normal, a distribuição das médias amostrais é:',
            opcoes: [
                'Sempre normal, independente do tamanho da amostra',
                'Normal apenas para n ≥ 30',
                'Não normal para n < 30',
                'Exponencial'
            ],
            correta: 0,
            explicacao: 'Se a população é normal, a distribuição das médias amostrais é sempre normal, independente do tamanho da amostra.'
        },
        {
            id: 135,
            pergunta: 'Se a população é assimétrica, a distribuição das médias amostrais:',
            opcoes: [
                'Aproxima-se da normal para n grande (n ≥ 30)',
                'Permanece assimétrica',
                'Torna-se uniforme',
                'Torna-se exponencial'
            ],
            correta: 0,
            explicacao: 'Pelo TLC, a distribuição das médias amostrais aproxima-se da normal para n grande, mesmo para populações assimétricas.'
        },
        {
            id: 136,
            pergunta: 'Qual é a fórmula do erro padrão da média?',
            opcoes: [
                'EP = σ / √n',
                'EP = σ · √n',
                'EP = σ² / n',
                'EP = μ / √n'
            ],
            correta: 0,
            explicacao: 'O erro padrão da média é EP = σ / √n.'
        },
        {
            id: 137,
            pergunta: 'O TLC é a base para:',
            opcoes: [
                'Intervalos de confiança e testes de hipótese',
                'Análise de regressão',
                'Estatística descritiva',
                'Amostragem não probabilística'
            ],
            correta: 0,
            explicacao: 'O TLC é a base para intervalos de confiança e testes de hipótese.'
        },
        {
            id: 138,
            pergunta: 'A média da distribuição das médias amostrais é representada por:',
            opcoes: [
                'μ (média populacional)',
                'σ (desvio padrão populacional)',
                'μx̄',
                'σ²'
            ],
            correta: 0,
            explicacao: 'A média da distribuição das médias amostrais é μ, a média populacional.'
        },
        {
            id: 139,
            pergunta: 'O desvio padrão da distribuição das médias amostrais é representado por:',
            opcoes: [
                'σ / √n (erro padrão)',
                'σ (desvio padrão populacional)',
                'μ / √n',
                'σ² / n'
            ],
            correta: 0,
            explicacao: 'O desvio padrão da distribuição das médias amostrais é σ / √n.'
        },
        {
            id: 140,
            pergunta: 'Qual é a relação entre o erro padrão e o tamanho da amostra?',
            opcoes: [
                'EP = σ / √n (inversamente proporcional a √n)',
                'EP = σ · √n (diretamente proporcional a √n)',
                'EP = σ (independente de n)',
                'EP = σ² / n'
            ],
            correta: 0,
            explicacao: 'O erro padrão é inversamente proporcional à raiz quadrada do tamanho da amostra: EP = σ / √n.'
        },
        {
            id: 141,
            pergunta: 'Se n aumenta de 25 para 100, o erro padrão:',
            opcoes: [
                'Reduz-se à metade (√100/√25 = 2)',
                'Aumenta o dobro',
                'Permanece igual',
                'Quadruplica'
            ],
            correta: 0,
            explicacao: 'EP = σ/√100 = σ/10; EP = σ/√25 = σ/5. O erro padrão reduz-se à metade.'
        },
        {
            id: 142,
            pergunta: 'O Teorema do Limite Central foi desenvolvido por:',
            opcoes: [
                'Pierre-Simon Laplace',
                'William Gosset (Student)',
                'Siméon Poisson',
                'Karl Pearson'
            ],
            correta: 0,
            explicacao: 'O Teorema do Limite Central foi desenvolvido por Pierre-Simon Laplace.'
        },
        {
            id: 143,
            pergunta: 'Para proporções, o erro padrão é:',
            opcoes: [
                'EP = √(p·(1-p)/n)',
                'EP = p/√n',
                'EP = (1-p)/√n',
                'EP = √(p·n)'
            ],
            correta: 0,
            explicacao: 'Para proporções, o erro padrão é EP = √(p·(1-p)/n).'
        },
        {
            id: 144,
            pergunta: 'O TLC se aplica à distribuição de:',
            opcoes: [
                'Médias amostrais',
                'Dados individuais',
                'Medianas amostrais',
                'Modas amostrais'
            ],
            correta: 0,
            explicacao: 'O TLC se aplica à distribuição de médias (e somas) amostrais.'
        },
        {
            id: 145,
            pergunta: 'Qual das seguintes afirmações sobre o TLC é verdadeira?',
            opcoes: [
                'A distribuição das médias amostrais aproxima-se da normal à medida que n cresce',
                'A distribuição populacional deve ser normal',
                'A distribuição das médias amostrais tem variância σ²',
                'O TLC só se aplica a variáveis contínuas'
            ],
            correta: 0,
            explicacao: 'O TLC afirma que a distribuição das médias amostrais aproxima-se da normal à medida que n cresce.'
        },
        {
            id: 146,
            pergunta: 'Quando a população é normal, qual é a distribuição da média amostral?',
            opcoes: [
                'Normal, para qualquer n',
                'Aproximadamente normal, para n ≥ 30',
                'Uniforme',
                'Exponencial'
            ],
            correta: 0,
            explicacao: 'Se a população é normal, a média amostral é normal para qualquer n.'
        },
        {
            id: 147,
            pergunta: 'O erro padrão é uma medida de:',
            opcoes: [
                'Variabilidade da média amostral',
                'Variabilidade da população',
                'Tendência central',
                'Assimetria'
            ],
            correta: 0,
            explicacao: 'O erro padrão mede a variabilidade da média amostral.'
        },
        {
            id: 148,
            pergunta: 'Qual é a relação entre o erro padrão e a variância populacional?',
            opcoes: [
                'EP² = σ² / n',
                'EP = σ² / n',
                'EP = σ / √n',
                'EP² = σ² · n'
            ],
            correta: 0,
            explicacao: 'O quadrado do erro padrão é a variância da média amostral: EP² = σ² / n.'
        },
        {
            id: 149,
            pergunta: 'O TLC é fundamental para a estatística porque:',
            opcoes: [
                'Permite fazer inferências sobre populações usando a distribuição normal',
                'Elimina a necessidade de coletar dados',
                'Garante que todas as populações são normais',
                'Substitui a amostragem'
            ],
            correta: 0,
            explicacao: 'O TLC permite fazer inferências sobre populações usando a distribuição normal.'
        },
        {
            id: 150,
            pergunta: 'Para a distribuição das médias amostrais, a variância é:',
            opcoes: [
                'σ² / n',
                'σ / n',
                'σ²',
                'σ / √n'
            ],
            correta: 0,
            explicacao: 'A variância da distribuição das médias amostrais é σ² / n.'
        },

        // ==========================================
        // AULA 3: ESTIMAÇÃO POR PONTO (25 perguntas)
        // ==========================================
        {
            id: 151,
            pergunta: 'O que é estimação por ponto?',
            opcoes: [
                'O processo de usar uma estatística amostral para estimar um parâmetro populacional',
                'O processo de estudar toda a população',
                'O processo de calcular a mediana',
                'O processo de criar gráficos'
            ],
            correta: 0,
            explicacao: 'Estimação por ponto é o processo de usar uma estatística amostral para estimar um parâmetro populacional.'
        },
        {
            id: 152,
            pergunta: 'O que é um estimador?',
            opcoes: [
                'Uma estatística usada para estimar um parâmetro populacional',
                'Um parâmetro populacional',
                'Um erro de amostragem',
                'Um intervalo de confiança'
            ],
            correta: 0,
            explicacao: 'Estimador é uma estatística usada para estimar um parâmetro populacional.'
        },
        {
            id: 153,
            pergunta: 'Qual é o estimador pontual da média populacional (μ)?',
            opcoes: [
                'x̄ (média amostral)',
                's² (variância amostral)',
                's (desvio padrão amostral)',
                'p̂ (proporção amostral)'
            ],
            correta: 0,
            explicacao: 'O estimador pontual da média populacional μ é a média amostral x̄.'
        },
        {
            id: 154,
            pergunta: 'Qual é o estimador pontual da variância populacional (σ²)?',
            opcoes: [
                's² (variância amostral)',
                'x̄ (média amostral)',
                's (desvio padrão amostral)',
                'p̂ (proporção amostral)'
            ],
            correta: 0,
            explicacao: 'O estimador pontual da variância populacional σ² é a variância amostral s².'
        },
        {
            id: 155,
            pergunta: 'Qual é o estimador pontual da proporção populacional (p)?',
            opcoes: [
                'p̂ (proporção amostral)',
                'x̄ (média amostral)',
                's² (variância amostral)',
                's (desvio padrão amostral)'
            ],
            correta: 0,
            explicacao: 'O estimador pontual da proporção populacional p é a proporção amostral p̂.'
        },
        {
            id: 156,
            pergunta: 'Qual é o estimador pontual do desvio padrão populacional (σ)?',
            opcoes: [
                's (desvio padrão amostral)',
                's² (variância amostral)',
                'x̄ (média amostral)',
                'p̂ (proporção amostral)'
            ],
            correta: 0,
            explicacao: 'O estimador pontual do desvio padrão populacional σ é o desvio padrão amostral s.'
        },
        {
            id: 157,
            pergunta: 'O que é um estimador não viesado?',
            opcoes: [
                'Um estimador cujo valor esperado é igual ao parâmetro populacional',
                'Um estimador que sempre acerta o valor',
                'Um estimador que tem variância zero',
                'Um estimador que não usa dados'
            ],
            correta: 0,
            explicacao: 'Um estimador não viesado tem valor esperado igual ao parâmetro populacional.'
        },
        {
            id: 158,
            pergunta: 'A média amostral (x̄) é um estimador:',
            opcoes: [
                'Não viesado da média populacional μ',
                'Viesado da média populacional μ',
                'Não viesado da variância populacional σ²',
                'Viesado da proporção populacional p'
            ],
            correta: 0,
            explicacao: 'A média amostral x̄ é um estimador não viesado da média populacional μ.'
        },
        {
            id: 159,
            pergunta: 'A variância amostral (s²) é um estimador:',
            opcoes: [
                'Não viesado da variância populacional σ²',
                'Viesado da variância populacional σ²',
                'Não viesado da média populacional μ',
                'Viesado da proporção populacional p'
            ],
            correta: 0,
            explicacao: 'A variância amostral s² (com denominador n-1) é um estimador não viesado de σ².'
        },
        {
            id: 160,
            pergunta: 'Por que usamos n-1 no denominador da variância amostral?',
            opcoes: [
                'Para corrigir o viés, tornando s² um estimador não viesado de σ²',
                'Para facilitar o cálculo',
                'Para usar números inteiros',
                'Para tornar a variância negativa'
            ],
            correta: 0,
            explicacao: 'Usamos n-1 para corrigir o viés, tornando s² um estimador não viesado de σ².'
        },
        {
            id: 161,
            pergunta: 'O que é o erro de estimação (erro amostral)?',
            opcoes: [
                'A diferença entre a estimativa e o valor real do parâmetro populacional',
                'O desvio padrão da amostra',
                'A média da amostra',
                'O tamanho da amostra'
            ],
            correta: 0,
            explicacao: 'Erro de estimação é a diferença entre a estimativa e o valor real do parâmetro populacional.'
        },
        {
            id: 162,
            pergunta: 'O que é um estimador consistente?',
            opcoes: [
                'Um estimador que converge para o parâmetro populacional à medida que n aumenta',
                'Um estimador que sempre dá o mesmo valor',
                'Um estimador que tem variância zero',
                'Um estimador que não depende da amostra'
            ],
            correta: 0,
            explicacao: 'Um estimador consistente converge para o parâmetro populacional à medida que o tamanho da amostra aumenta.'
        },
        {
            id: 163,
            pergunta: 'Qual é a média amostral x̄ para os dados: 2, 4, 6, 8, 10?',
            opcoes: [
                '6',
                '5',
                '7',
                '8'
            ],
            correta: 0,
            explicacao: 'x̄ = (2+4+6+8+10)/5 = 30/5 = 6.'
        },
        {
            id: 164,
            pergunta: 'Qual é a proporção amostral p̂ se 30 de 100 pessoas preferem o produto?',
            opcoes: [
                '0,30 (30%)',
                '0,70 (70%)',
                '3,00 (300%)',
                '0,03 (3%)'
            ],
            correta: 0,
            explicacao: 'p̂ = 30/100 = 0,30 = 30%.'
        },
        {
            id: 165,
            pergunta: 'O que é a eficiência de um estimador?',
            opcoes: [
                'A variância do estimador (menor variância = mais eficiente)',
                'O viés do estimador',
                'O tamanho da amostra',
                'A média do estimador'
            ],
            correta: 0,
            explicacao: 'Eficiência refere-se à variância do estimador; menor variância significa maior eficiência.'
        },
        {
            id: 166,
            pergunta: 'A média amostral x̄ é um estimador:',
            opcoes: [
                'Não viesado e consistente',
                'Viesado e inconsistente',
                'Não viesado e inconsistente',
                'Viesado e consistente'
            ],
            correta: 0,
            explicacao: 'A média amostral é não viesada (E[x̄] = μ) e consistente (converge para μ quando n cresce).'
        },
        {
            id: 167,
            pergunta: 'A proporção amostral p̂ é um estimador:',
            opcoes: [
                'Não viesado e consistente da proporção populacional p',
                'Viesado da proporção populacional p',
                'Não viesado da média populacional μ',
                'Viesado da média populacional μ'
            ],
            correta: 0,
            explicacao: 'A proporção amostral p̂ é não viesada (E[p̂] = p) e consistente para p.'
        },
        {
            id: 168,
            pergunta: 'Qual é a diferença entre estimador e estimativa?',
            opcoes: [
                'Estimador é a fórmula/regra; estimativa é o valor numérico obtido',
                'Estimador é o valor; estimativa é a fórmula',
                'São sinônimos',
                'Estimador é para população; estimativa é para amostra'
            ],
            correta: 0,
            explicacao: 'Estimador é a fórmula ou regra; estimativa é o valor numérico obtido a partir da amostra.'
        },
        {
            id: 169,
            pergunta: 'O que é o viés de um estimador?',
            opcoes: [
                'A diferença entre o valor esperado do estimador e o parâmetro populacional',
                'A variância do estimador',
                'O erro padrão do estimador',
                'O tamanho da amostra'
            ],
            correta: 0,
            explicacao: 'Viés é a diferença entre o valor esperado do estimador e o parâmetro populacional.'
        },
        {
            id: 170,
            pergunta: 'Se E[estimador] = parâmetro, o estimador é:',
            opcoes: [
                'Não viesado',
                'Viesado',
                'Consistente',
                'Eficiente'
            ],
            correta: 0,
            explicacao: 'Se o valor esperado do estimador é igual ao parâmetro, o estimador é não viesado.'
        },
        {
            id: 171,
            pergunta: 'Qual é o estimador pontual da diferença entre duas médias (μ₁ - μ₂)?',
            opcoes: [
                'x̄₁ - x̄₂',
                'x̄₁ + x̄₂',
                'x̄₁ · x̄₂',
                'x̄₁ / x̄₂'
            ],
            correta: 0,
            explicacao: 'O estimador pontual da diferença entre duas médias é a diferença das médias amostrais: x̄₁ - x̄₂.'
        },
        {
            id: 172,
            pergunta: 'Qual é o estimador pontual da diferença entre duas proporções (p₁ - p₂)?',
            opcoes: [
                'p̂₁ - p̂₂',
                'p̂₁ + p̂₂',
                'p̂₁ · p̂₂',
                'p̂₁ / p̂₂'
            ],
            correta: 0,
            explicacao: 'O estimador pontual da diferença entre duas proporções é p̂₁ - p̂₂.'
        },
        {
            id: 173,
            pergunta: 'O erro padrão da média amostral é:',
            opcoes: [
                'σ / √n (quando σ é conhecido)',
                's / √n (quando σ é desconhecido)',
                'Ambas as alternativas estão corretas',
                'Nenhuma das alternativas'
            ],
            correta: 0,
            explicacao: 'O erro padrão da média é σ/√n quando σ é conhecido, ou s/√n quando σ é desconhecido.'
        },
        {
            id: 174,
            pergunta: 'A variância amostral s² é um estimador:',
            opcoes: [
                'Não viesado de σ²',
                'Viesado de σ²',
                'Não viesado de μ',
                'Viesado de μ'
            ],
            correta: 0,
            explicacao: 's² (com n-1) é um estimador não viesado de σ².'
        },
        {
            id: 175,
            pergunta: 'Um bom estimador deve ter:',
            opcoes: [
                'Não viesado, consistente e eficiente',
                'Grande viés e grande variância',
                'Pequena consistência',
                'Apenas não viesado'
            ],
            correta: 0,
            explicacao: 'Um bom estimador deve ser não viesado, consistente e eficiente (baixa variância).'
        },

        // ==========================================
        // AULA 4: DISTRIBUIÇÃO AMOSTRAL (27 perguntas)
        // ==========================================
        {
            id: 176,
            pergunta: 'O que é uma distribuição amostral?',
            opcoes: [
                'A distribuição de probabilidade de uma estatística calculada a partir de amostras',
                'A distribuição dos dados da população',
                'A distribuição dos dados da amostra',
                'A distribuição dos erros de amostragem'
            ],
            correta: 0,
            explicacao: 'Distribuição amostral é a distribuição de probabilidade de uma estatística calculada a partir de amostras.'
        },
        {
            id: 177,
            pergunta: 'Qual é a diferença entre distribuição amostral e distribuição populacional?',
            opcoes: [
                'A distribuição amostral é da estatística; a populacional é dos dados individuais',
                'São a mesma coisa',
                'A distribuição populacional é da estatística',
                'Não há diferença prática'
            ],
            correta: 0,
            explicacao: 'A distribuição amostral é da estatística (ex: média), enquanto a populacional é dos dados individuais.'
        },
        {
            id: 178,
            pergunta: 'A média da distribuição amostral da média é:',
            opcoes: [
                'Igual à média populacional (μ)',
                'Menor que a média populacional',
                'Maior que a média populacional',
                'Igual à mediana populacional'
            ],
            correta: 0,
            explicacao: 'A média da distribuição amostral da média é igual à média populacional μ.'
        },
        {
            id: 179,
            pergunta: 'O desvio padrão da distribuição amostral da média é chamado de:',
            opcoes: [
                'Erro padrão da média',
                'Desvio padrão populacional',
                'Desvio padrão amostral',
                'Variância amostral'
            ],
            correta: 0,
            explicacao: 'O desvio padrão da distribuição amostral da média é chamado de erro padrão da média.'
        },
        {
            id: 180,
            pergunta: 'A distribuição amostral da média é aproximadamente normal quando:',
            opcoes: [
                'n ≥ 30 (pelo Teorema do Limite Central)',
                'n < 10',
                'A população é sempre normal',
                'n = 0'
            ],
            correta: 0,
            explicacao: 'Pelo TLC, a distribuição amostral da média é aproximadamente normal para n ≥ 30.'
        },
        {
            id: 181,
            pergunta: 'A variância da distribuição amostral da média é:',
            opcoes: [
                'σ² / n',
                'σ²',
                'σ / √n',
                's² / n'
            ],
            correta: 0,
            explicacao: 'A variância da distribuição amostral da média é σ² / n.'
        },
        {
            id: 182,
            pergunta: 'O erro padrão da proporção (p̂) é:',
            opcoes: [
                'EP = √(p·(1-p)/n)',
                'EP = p/√n',
                'EP = (1-p)/√n',
                'EP = √(p·n)'
            ],
            correta: 0,
            explicacao: 'O erro padrão da proporção é EP = √(p·(1-p)/n).'
        },
        {
            id: 183,
            pergunta: 'A distribuição amostral da proporção é aproximadamente normal quando:',
            opcoes: [
                'n·p ≥ 5 e n·(1-p) ≥ 5',
                'n ≥ 30',
                'p = 0,5',
                'n·p ≥ 10 e n·(1-p) ≥ 10'
            ],
            correta: 0,
            explicacao: 'A distribuição amostral da proporção é aproximadamente normal quando n·p ≥ 5 e n·(1-p) ≥ 5.'
        },
        {
            id: 184,
            pergunta: 'A média da distribuição amostral da proporção é:',
            opcoes: [
                'p (proporção populacional)',
                'p̂ (proporção amostral)',
                'μ (média populacional)',
                'σ (desvio padrão populacional)'
            ],
            correta: 0,
            explicacao: 'A média da distribuição amostral da proporção é igual à proporção populacional p.'
        },
        {
            id: 185,
            pergunta: 'A variância da distribuição amostral da proporção é:',
            opcoes: [
                'p·(1-p)/n',
                'p·(1-p)',
                'p/n',
                '(1-p)/n'
            ],
            correta: 0,
            explicacao: 'A variância da distribuição amostral da proporção é p·(1-p)/n.'
        },
        {
            id: 186,
            pergunta: 'O que acontece com a distribuição amostral quando o tamanho da amostra aumenta?',
            opcoes: [
                'Fica mais concentrada (menor variância)',
                'Fica mais dispersa (maior variância)',
                'Não muda',
                'Torna-se assimétrica'
            ],
            correta: 0,
            explicacao: 'Quando n aumenta, a variância da distribuição amostral diminui (mais concentrada).'
        },
        {
            id: 187,
            pergunta: 'A distribuição amostral da média é uma distribuição de:',
            opcoes: [
                'Probabilidade da estatística x̄',
                'Probabilidade dos dados populacionais',
                'Probabilidade dos dados amostrais',
                'Probabilidade dos erros'
            ],
            correta: 0,
            explicacao: 'A distribuição amostral da média é a distribuição de probabilidade da estatística x̄.'
        },
        {
            id: 188,
            pergunta: 'Se a população é normal com μ = 100 e σ = 15, a distribuição amostral da média para n = 25 tem média e erro padrão:',
            opcoes: [
                'μ = 100, EP = 15/√25 = 3',
                'μ = 100, EP = 15',
                'μ = 100, EP = 15/25 = 0,6',
                'μ = 25, EP = 15'
            ],
            correta: 0,
            explicacao: 'Média = μ = 100; EP = σ/√n = 15/√25 = 15/5 = 3.'
        },
        {
            id: 189,
            pergunta: 'A distribuição amostral da média e a distribuição populacional têm:',
            opcoes: [
                'A mesma média, mas variâncias diferentes',
                'Médias e variâncias diferentes',
                'A mesma variância, mas médias diferentes',
                'Médias e variâncias iguais'
            ],
            correta: 0,
            explicacao: 'Ambas têm a mesma média (μ), mas a variância da distribuição amostral é σ²/n (menor).'
        },
        {
            id: 190,
            pergunta: 'Qual é a forma da distribuição amostral da média quando a população é normal?',
            opcoes: [
                'Normal, para qualquer tamanho de amostra',
                'Normal, apenas para n ≥ 30',
                'Não normal',
                'Exponencial'
            ],
            correta: 0,
            explicacao: 'Se a população é normal, a distribuição amostral da média é normal para qualquer n.'
        },
        {
            id: 191,
            pergunta: 'Qual é a forma da distribuição amostral da média quando a população não é normal?',
            opcoes: [
                'Aproximadamente normal para n ≥ 30 (pelo TLC)',
                'Sempre normal',
                'Sempre não normal',
                'Uniforme'
            ],
            correta: 0,
            explicacao: 'Pelo TLC, a distribuição amostral da média é aproximadamente normal para n ≥ 30.'
        },
        {
            id: 192,
            pergunta: 'O erro padrão da diferença entre duas médias é:',
            opcoes: [
                'EP = √(σ₁²/n₁ + σ₂²/n₂)',
                'EP = σ₁/n₁ + σ₂/n₂',
                'EP = √(σ₁/n₁ + σ₂/n₂)',
                'EP = (σ₁+σ₂)/√(n₁+n₂)'
            ],
            correta: 0,
            explicacao: 'O erro padrão da diferença entre duas médias é EP = √(σ₁²/n₁ + σ₂²/n₂).'
        },
        {
            id: 193,
            pergunta: 'O erro padrão da diferença entre duas proporções é:',
            opcoes: [
                'EP = √(p₁·(1-p₁)/n₁ + p₂·(1-p₂)/n₂)',
                'EP = p₁/n₁ + p₂/n₂',
                'EP = √(p₁/n₁ + p₂/n₂)',
                'EP = (p₁+p₂)/√(n₁+n₂)'
            ],
            correta: 0,
            explicacao: 'O erro padrão da diferença entre duas proporções é EP = √(p₁·(1-p₁)/n₁ + p₂·(1-p₂)/n₂).'
        },
        {
            id: 194,
            pergunta: 'A distribuição amostral da média é importante para:',
            opcoes: [
                'Construir intervalos de confiança e testes de hipótese',
                'Calcular a moda',
                'Organizar dados em tabelas',
                'Criar gráficos de barras'
            ],
            correta: 0,
            explicacao: 'A distribuição amostral da média é fundamental para intervalos de confiança e testes de hipótese.'
        },
        {
            id: 195,
            pergunta: 'Se a população tem média μ e desvio padrão σ, para amostras de tamanho n, a média amostral x̄ tem:',
            opcoes: [
                'Média μ e desvio padrão σ/√n',
                'Média μ e desvio padrão σ',
                'Média μ/n e desvio padrão σ/√n',
                'Média μ e desvio padrão σ²/n'
            ],
            correta: 0,
            explicacao: 'x̄ tem média μ e desvio padrão σ/√n (erro padrão).'
        },
        {
            id: 196,
            pergunta: 'A distribuição amostral da média é uma distribuição de probabilidade:',
            opcoes: [
                'Contínua',
                'Discreta',
                'Mista',
                'Categórica'
            ],
            correta: 0,
            explicacao: 'A distribuição amostral da média é contínua, assim como a distribuição normal.'
        },
        {
            id: 197,
            pergunta: 'Qual é o papel do Teorema do Limite Central na distribuição amostral?',
            opcoes: [
                'Garante que a distribuição amostral da média é aproximadamente normal para n grande',
                'Garante que a população é normal',
                'Garante que a amostra é representativa',
                'Elimina a necessidade de amostragem'
            ],
            correta: 0,
            explicacao: 'O TLC garante que a distribuição amostral da média é aproximadamente normal para n grande.'
        },
        {
            id: 198,
            pergunta: 'Para a distribuição amostral da proporção, a média é:',
            opcoes: [
                'p (proporção populacional)',
                'p̂ (proporção amostral)',
                '√p',
                'p²'
            ],
            correta: 0,
            explicacao: 'A média da distribuição amostral da proporção é igual à proporção populacional p.'
        },
        {
            id: 199,
            pergunta: 'Para a distribuição amostral da proporção, o desvio padrão é:',
            opcoes: [
                '√(p·(1-p)/n)',
                '√(p·(1-p))',
                'p/n',
                '√(p/n)'
            ],
            correta: 0,
            explicacao: 'O desvio padrão da distribuição amostral da proporção é √(p·(1-p)/n).'
        },
        {
            id: 200,
            pergunta: 'A distribuição amostral da média e a distribuição amostral da proporção são:',
            opcoes: [
                'Aproximadamente normais para amostras grandes',
                'Sempre normais',
                'Sempre assimétricas',
                'Exponenciais'
            ],
            correta: 0,
            explicacao: 'Ambas são aproximadamente normais para amostras grandes (pelo TLC).'
        },
        {
            id: 201,
            pergunta: 'Se n = 100, σ = 10, qual é o erro padrão da média?',
            opcoes: [
                '1,0',
                '10,0',
                '0,1',
                '0,01'
            ],
            correta: 0,
            explicacao: 'EP = σ/√n = 10/√100 = 10/10 = 1,0.'
        },
        {
            id: 202,
            pergunta: 'A distribuição amostral da média é usada para:',
            opcoes: [
                'Estimar a média populacional a partir de amostras',
                'Calcular a moda populacional',
                'Organizar dados brutos',
                'Criar histogramas'
            ],
            correta: 0,
            explicacao: 'A distribuição amostral da média é usada para estimar a média populacional a partir de amostras.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (170+ no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_ANTERIORES,
        ...PERGUNTAS_MODULO7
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
                    <span class="exercise-topic">Módulo 7</span>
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
            btnProximoModulo.textContent = '🎓 Finalizar Curso →';

            btnRefazer.textContent = '🔄 Refazer Exercício';
            btnRefazer.className = 'btn btn-secondary';

            salvarProgresso(7, 100);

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
            window.location.href = '../../index.html';
        } else {
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 7 (Amostragem, TLC, Estimação, Dist. Amostral) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (170+ no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 7 (${PERGUNTAS_MODULO7.length})`);
    console.log('📖 Aulas do Módulo 7: Amostragem, TLC, Estimação, Distribuição Amostral');
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});