/**
 * EXERCÍCIOS - MÓDULO 8 (INTERVALOS DE CONFIANÇA)
 *
 * 170+ perguntas no total:
 * - 40% (68 perguntas) dos Módulos anteriores (1 a 7)
 * - 60% (102 perguntas) do Módulo 8:
 *   - Aula 1: IC para Média (σ conhecido) - 25 perguntas
 *   - Aula 2: IC para Média (σ desconhecido - t-Student) - 25 perguntas
 *   - Aula 3: IC para Proporção - 25 perguntas
 *   - Aula 4: IC para Diferença entre Médias - 27 perguntas
 *
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 68 perguntas)
    // Módulos 1 a 7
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
    // BANCO DE PERGUNTAS - MÓDULO 8 (60% = 102 perguntas)
    // Aula 1: IC para Média (σ conhecido) - 25 perguntas
    // Aula 2: IC para Média (σ desconhecido - t-Student) - 25 perguntas
    // Aula 3: IC para Proporção - 25 perguntas
    // Aula 4: IC para Diferença entre Médias - 27 perguntas
    // ============================================
    const PERGUNTAS_MODULO8 = [

        // ==========================================
        // AULA 1: IC PARA MÉDIA (σ CONHECIDO) - 25 perguntas
        // ==========================================
        {
            id: 101,
            pergunta: 'O que é um intervalo de confiança (IC) para a média?',
            opcoes: [
                'Um intervalo que contém o verdadeiro valor da média populacional com um certo nível de confiança',
                'Um intervalo que contém todos os valores da amostra',
                'Um intervalo que contém a mediana populacional',
                'Um intervalo que contém a moda populacional'
            ],
            correta: 0,
            explicacao: 'Um IC é um intervalo que contém o verdadeiro valor da média populacional com um certo nível de confiança.'
        },
        {
            id: 102,
            pergunta: 'Qual é a fórmula do IC para média quando σ é conhecido?',
            opcoes: [
                'x̄ ± Z · (σ/√n)',
                'x̄ ± t · (s/√n)',
                'p̂ ± Z · √(p̂·(1-p̂)/n)',
                'x̄ ± Z · s'
            ],
            correta: 0,
            explicacao: 'IC = x̄ ± Z · (σ/√n), onde Z é o valor crítico da normal padrão.'
        },
        {
            id: 103,
            pergunta: 'Qual é o valor crítico Z para um IC de 95% (bicaudal)?',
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
            id: 104,
            pergunta: 'Qual é o valor crítico Z para um IC de 99% (bicaudal)?',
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
            id: 105,
            pergunta: 'Qual é o valor crítico Z para um IC de 90% (bicaudal)?',
            opcoes: [
                '1,645',
                '1,96',
                '2,58',
                '1,28'
            ],
            correta: 0,
            explicacao: 'Para IC 90% bicaudal, Z = 1,645.'
        },
        {
            id: 106,
            pergunta: 'O que é a margem de erro (E) no IC para média?',
            opcoes: [
                'E = Z · (σ/√n)',
                'E = σ/√n',
                'E = Z · σ',
                'E = x̄ - μ'
            ],
            correta: 0,
            explicacao: 'A margem de erro é E = Z · (σ/√n).'
        },
        {
            id: 107,
            pergunta: 'O que acontece com a largura do IC quando o nível de confiança aumenta?',
            opcoes: [
                'O IC fica mais largo (maior margem de erro)',
                'O IC fica mais estreito (menor margem de erro)',
                'O IC não muda',
                'O IC fica mais preciso'
            ],
            correta: 0,
            explicacao: 'Quando o nível de confiança aumenta, o IC fica mais largo.'
        },
        {
            id: 108,
            pergunta: 'O que acontece com a largura do IC quando o tamanho da amostra (n) aumenta?',
            opcoes: [
                'O IC fica mais estreito (menor margem de erro)',
                'O IC fica mais largo (maior margem de erro)',
                'O IC não muda',
                'O IC fica menos preciso'
            ],
            correta: 0,
            explicacao: 'Quando n aumenta, o IC fica mais estreito (σ/√n diminui).'
        },
        {
            id: 109,
            pergunta: 'Uma amostra de 25 pessoas tem média 170 cm e σ = 10 cm. Qual é o IC 95% para a média populacional? (Z = 1,96)',
            opcoes: [
                '[166,08; 173,92]',
                '[168,00; 172,00]',
                '[165,00; 175,00]',
                '[169,00; 171,00]'
            ],
            correta: 0,
            explicacao: 'EP = 10/√25 = 2; Margem = 1,96×2 = 3,92; IC = 170 ± 3,92 = [166,08; 173,92].'
        },
        {
            id: 110,
            pergunta: 'Uma amostra de 100 pessoas tem média 75 e σ = 8. Qual é o IC 95%? (Z = 1,96)',
            opcoes: [
                '[73,43; 76,57]',
                '[74,00; 76,00]',
                '[72,00; 78,00]',
                '[74,50; 75,50]'
            ],
            correta: 0,
            explicacao: 'EP = 8/√100 = 0,8; Margem = 1,96×0,8 = 1,57; IC = 75 ± 1,57 = [73,43; 76,57].'
        },
        {
            id: 111,
            pergunta: 'O IC para média com σ conhecido usa a distribuição:',
            opcoes: [
                'Normal (Z)',
                't-Student',
                'Binomial',
                'Poisson'
            ],
            correta: 0,
            explicacao: 'Quando σ é conhecido, usamos a distribuição normal (Z).'
        },
        {
            id: 112,
            pergunta: 'A interpretação correta de um IC 95% é:',
            opcoes: [
                'Se construirmos muitos ICs, 95% deles conterão o verdadeiro valor de μ',
                '95% dos dados da amostra estão dentro do IC',
                '95% dos dados da população estão dentro do IC',
                'O IC contém 95% da amostra'
            ],
            correta: 0,
            explicacao: 'Se construirmos muitos ICs, 95% deles conterão o verdadeiro valor de μ.'
        },
        {
            id: 113,
            pergunta: 'O que é o nível de confiança (1 - α)?',
            opcoes: [
                'A probabilidade de que o IC contenha o verdadeiro parâmetro populacional',
                'A probabilidade de erro do IC',
                'O tamanho da amostra',
                'O desvio padrão da amostra'
            ],
            correta: 0,
            explicacao: 'O nível de confiança é a probabilidade de que o IC contenha o verdadeiro parâmetro populacional.'
        },
        {
            id: 114,
            pergunta: 'Se α = 0,05, qual é o nível de confiança?',
            opcoes: [
                '95%',
                '90%',
                '99%',
                '80%'
            ],
            correta: 0,
            explicacao: 'Nível de confiança = 1 - α = 1 - 0,05 = 0,95 = 95%.'
        },
        {
            id: 115,
            pergunta: 'Se α = 0,01, qual é o nível de confiança?',
            opcoes: [
                '99%',
                '95%',
                '90%',
                '80%'
            ],
            correta: 0,
            explicacao: 'Nível de confiança = 1 - α = 1 - 0,01 = 0,99 = 99%.'
        },
        {
            id: 116,
            pergunta: 'Qual é a fórmula do erro padrão da média?',
            opcoes: [
                'EP = σ/√n',
                'EP = σ·√n',
                'EP = σ²/n',
                'EP = √(σ²/n)'
            ],
            correta: 0,
            explicacao: 'O erro padrão da média é EP = σ/√n.'
        },
        {
            id: 117,
            pergunta: 'O IC para média é uma técnica de:',
            opcoes: [
                'Estimação por intervalo',
                'Estimação por ponto',
                'Teste de hipótese',
                'Análise descritiva'
            ],
            correta: 0,
            explicacao: 'O IC é uma técnica de estimação por intervalo.'
        },
        {
            id: 118,
            pergunta: 'Se n = 36, σ = 12, x̄ = 50. Qual é o erro padrão da média?',
            opcoes: [
                '2,0',
                '12,0',
                '6,0',
                '0,33'
            ],
            correta: 0,
            explicacao: 'EP = 12/√36 = 12/6 = 2,0.'
        },
        {
            id: 119,
            pergunta: 'Se n = 49, σ = 14, x̄ = 100. Qual é a margem de erro para IC 95%? (Z = 1,96)',
            opcoes: [
                '3,92',
                '14,00',
                '2,00',
                '4,00'
            ],
            correta: 0,
            explicacao: 'EP = 14/√49 = 2; Margem = 1,96 × 2 = 3,92.'
        },
        {
            id: 120,
            pergunta: 'O que significa um IC 95% de [170, 180] para a altura média?',
            opcoes: [
                'Estamos 95% confiantes de que a verdadeira média populacional está entre 170 e 180',
                '95% das pessoas têm altura entre 170 e 180',
                'A média amostral está entre 170 e 180 com 95% de certeza',
                'O desvio padrão está entre 170 e 180'
            ],
            correta: 0,
            explicacao: 'IC 95% [170, 180] significa que estamos 95% confiantes de que a verdadeira média populacional está nesse intervalo.'
        },
        {
            id: 121,
            pergunta: 'Qual é a diferença entre IC e estimativa pontual?',
            opcoes: [
                'IC dá um intervalo de valores possíveis; estimativa pontual dá um único valor',
                'São a mesma coisa',
                'IC é menos preciso que estimativa pontual',
                'IC não usa probabilidade'
            ],
            correta: 0,
            explicacao: 'IC dá um intervalo de valores possíveis; estimativa pontual dá um único valor.'
        },
        {
            id: 122,
            pergunta: 'O IC para média com σ conhecido é válido quando:',
            opcoes: [
                'σ é conhecido e a amostra é aleatória',
                'σ é desconhecido',
                'a amostra não é aleatória',
                'a população não é normal e n é pequeno'
            ],
            correta: 0,
            explicacao: 'O IC com σ conhecido é válido quando σ é conhecido e a amostra é aleatória.'
        },
        {
            id: 123,
            pergunta: 'Se o IC 95% é [100, 120], qual é a estimativa pontual (x̄)?',
            opcoes: [
                '110',
                '100',
                '120',
                '105'
            ],
            correta: 0,
            explicacao: 'A estimativa pontual é o centro do IC: (100 + 120)/2 = 110.'
        },
        {
            id: 124,
            pergunta: 'Se o IC 95% é [100, 120], qual é a margem de erro?',
            opcoes: [
                '10',
                '20',
                '5',
                '15'
            ],
            correta: 0,
            explicacao: 'Margem de erro = (120 - 100)/2 = 10.'
        },
        {
            id: 125,
            pergunta: 'O que é α no contexto de IC?',
            opcoes: [
                'A probabilidade de erro (1 - nível de confiança)',
                'O nível de confiança',
                'O tamanho da amostra',
                'O desvio padrão'
            ],
            correta: 0,
            explicacao: 'α é a probabilidade de erro, onde nível de confiança = 1 - α.'
        },

        // ==========================================
        // AULA 2: IC PARA MÉDIA (σ DESCONHECIDO - t-STUDENT) - 25 perguntas
        // ==========================================
        {
            id: 126,
            pergunta: 'Quando usamos a distribuição t-Student em vez da normal para IC da média?',
            opcoes: [
                'Quando σ é desconhecido',
                'Quando σ é conhecido',
                'Quando n é grande (n ≥ 30)',
                'Quando a população é normal'
            ],
            correta: 0,
            explicacao: 'Usamos t-Student quando σ é desconhecido.'
        },
        {
            id: 127,
            pergunta: 'Qual é a fórmula do IC para média quando σ é desconhecido?',
            opcoes: [
                'x̄ ± t · (s/√n)',
                'x̄ ± Z · (σ/√n)',
                'p̂ ± Z · √(p̂·(1-p̂)/n)',
                'x̄ ± t · s'
            ],
            correta: 0,
            explicacao: 'IC = x̄ ± t · (s/√n), onde t é da distribuição t-Student.'
        },
        {
            id: 128,
            pergunta: 'Qual é a diferença entre o IC com Z e o IC com t?',
            opcoes: [
                'Com t o IC é mais largo (maior incerteza)',
                'Com Z o IC é mais largo',
                'São iguais',
                'Com t o IC é mais estreito'
            ],
            correta: 0,
            explicacao: 'Com t-Student, o IC é mais largo, refletindo a incerteza de σ ser desconhecido.'
        },
        {
            id: 129,
            pergunta: 'Os graus de liberdade (ν) para o IC com t são:',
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
            id: 130,
            pergunta: 'Para n = 10, quais são os graus de liberdade para o IC com t?',
            opcoes: [
                '9',
                '10',
                '11',
                '8'
            ],
            correta: 0,
            explicacao: 'ν = n - 1 = 10 - 1 = 9.'
        },
        {
            id: 131,
            pergunta: 'Qual é o valor de t para ν = 9 e IC 95% (bicaudal)?',
            opcoes: [
                '2,262',
                '1,96',
                '1,645',
                '2,58'
            ],
            correta: 0,
            explicacao: 'Para ν = 9 e 95% bicaudal, t = 2,262.'
        },
        {
            id: 132,
            pergunta: 'Comparando t e Z para o mesmo nível de confiança e n = 10, qual é maior?',
            opcoes: [
                't (caudas mais largas)',
                'Z (caudas mais largas)',
                'São iguais',
                'Depende da amostra'
            ],
            correta: 0,
            explicacao: 't > Z para n pequeno, pois a t-Student tem caudas mais largas.'
        },
        {
            id: 133,
            pergunta: 'O que acontece com a diferença entre t e Z quando n aumenta?',
            opcoes: [
                'A diferença diminui (t se aproxima de Z)',
                'A diferença aumenta',
                'Permanece a mesma',
                't fica menor que Z'
            ],
            correta: 0,
            explicacao: 'Quando n aumenta, t se aproxima de Z (t → Z quando n → ∞).'
        },
        {
            id: 134,
            pergunta: 'Para n = 30, qual é o valor de t para IC 95%? (aproximadamente)',
            opcoes: [
                '2,042',
                '1,96',
                '1,645',
                '2,58'
            ],
            correta: 0,
            explicacao: 'Para ν = 29, t ≈ 2,042 (muito próximo de Z = 1,96).'
        },
        {
            id: 135,
            pergunta: 'Uma amostra de 10 pessoas tem média 170 e s = 10. Qual é o IC 95%? (t₀,₉₇₅;₉ = 2,262)',
            opcoes: [
                '[162,85; 177,15]',
                '[166,08; 173,92]',
                '[160,00; 180,00]',
                '[168,00; 172,00]'
            ],
            correta: 0,
            explicacao: 'EP = 10/√10 = 3,16; Margem = 2,262 × 3,16 = 7,15; IC = 170 ± 7,15 = [162,85; 177,15].'
        },
        {
            id: 136,
            pergunta: 'No Excel, qual função encontra o valor t crítico?',
            opcoes: [
                '=INV.T(probabilidade; gl)',
                '=INV.NORMP(probabilidade)',
                '=DIST.T(t; gl; caudas)',
                '=T.INV(probabilidade; gl)'
            ],
            correta: 0,
            explicacao: 'No Excel, a função =INV.T(probabilidade; gl) encontra o valor t crítico.'
        },
        {
            id: 137,
            pergunta: 'No Excel, qual função calcula a probabilidade t acumulada?',
            opcoes: [
                '=DIST.T(t; gl; caudas)',
                '=INV.T(probabilidade; gl)',
                '=DIST.NORMP(z)',
                '=T.DIST(t; gl; caudas)'
            ],
            correta: 0,
            explicacao: 'No Excel, =DIST.T(t; gl; caudas) calcula a probabilidade t acumulada.'
        },
        {
            id: 138,
            pergunta: 'No Python, qual função encontra o valor t crítico com scipy?',
            opcoes: [
                't.ppf(probabilidade, ν)',
                't.cdf(t, ν)',
                't.pdf(t, ν)',
                'norm.ppf(probabilidade)'
            ],
            correta: 0,
            explicacao: 't.ppf(probabilidade, ν) encontra o valor t crítico no Python.'
        },
        {
            id: 139,
            pergunta: 'No Python, qual função calcula a probabilidade t acumulada com scipy?',
            opcoes: [
                't.cdf(t, ν)',
                't.ppf(probabilidade, ν)',
                't.pdf(t, ν)',
                'norm.cdf(z)'
            ],
            correta: 0,
            explicacao: 't.cdf(t, ν) calcula a probabilidade t acumulada.'
        },
        {
            id: 140,
            pergunta: 'Se n = 20, qual é o valor crítico t para IC 95%? (ν = 19)',
            opcoes: [
                '2,093',
                '1,96',
                '1,645',
                '2,58'
            ],
            correta: 0,
            explicacao: 'Para ν = 19, t ≈ 2,093.'
        },
        {
            id: 141,
            pergunta: 'Se n = 5, qual é o valor crítico t para IC 95%? (ν = 4)',
            opcoes: [
                '2,776',
                '1,96',
                '1,645',
                '2,58'
            ],
            correta: 0,
            explicacao: 'Para ν = 4, t = 2,776.'
        },
        {
            id: 142,
            pergunta: 'Qual é a distribuição t-Student quando ν → ∞?',
            opcoes: [
                'Normal padrão (Z)',
                'Binomial',
                'Poisson',
                'Exponencial'
            ],
            correta: 0,
            explicacao: 'Quando ν → ∞, a t-Student se aproxima da normal padrão.'
        },
        {
            id: 143,
            pergunta: 'O IC com t-Student é especialmente importante quando:',
            opcoes: [
                'n é pequeno (n < 30) e σ é desconhecido',
                'n é grande e σ é conhecido',
                'n é pequeno e σ é conhecido',
                'n é grande e σ é desconhecido'
            ],
            correta: 0,
            explicacao: 'A t-Student é especialmente importante para amostras pequenas (n < 30) com σ desconhecido.'
        },
        {
            id: 144,
            pergunta: 'O que significa "graus de liberdade" na distribuição t?',
            opcoes: [
                'A quantidade de informação disponível para estimar a variância (n - 1)',
                'O tamanho da amostra (n)',
                'O número de parâmetros da distribuição',
                'A probabilidade de erro'
            ],
            correta: 0,
            explicacao: 'Graus de liberdade (n - 1) representam a informação disponível para estimar a variância.'
        },
        {
            id: 145,
            pergunta: 'Se σ é desconhecido, o erro padrão da média é estimado por:',
            opcoes: [
                's/√n',
                'σ/√n',
                's²/n',
                '√(s²/n)'
            ],
            correta: 0,
            explicacao: 'Quando σ é desconhecido, usamos s/√n para estimar o erro padrão.'
        },
        {
            id: 146,
            pergunta: 'A distribuição t-Student tem:',
            opcoes: [
                'Caudas mais largas que a normal',
                'Caudas mais estreitas que a normal',
                'A mesma forma que a normal',
                'Forma assimétrica'
            ],
            correta: 0,
            explicacao: 'A t-Student tem caudas mais largas que a normal, especialmente para ν pequeno.'
        },
        {
            id: 147,
            pergunta: 'A t-Student é simétrica em torno de:',
            opcoes: [
                '0',
                '1',
                'ν',
                'μ'
            ],
            correta: 0,
            explicacao: 'A t-Student é simétrica em torno de 0, assim como a normal padrão.'
        },
        {
            id: 148,
            pergunta: 'Se n = 10, qual é o erro padrão estimado se s = 15?',
            opcoes: [
                '4,74',
                '15,00',
                '1,50',
                '5,00'
            ],
            correta: 0,
            explicacao: 'EP = s/√n = 15/√10 = 15/3,162 = 4,74.'
        },
        {
            id: 149,
            pergunta: 'Qual é o IC 90% para ν = 10? (t₀,₉₅;₁₀ = 1,812)',
            opcoes: [
                'Usa t = 1,812',
                'Usa Z = 1,645',
                'Usa t = 2,228',
                'Usa Z = 1,96'
            ],
            correta: 0,
            explicacao: 'Para IC 90% com ν = 10, usamos t = 1,812.'
        },
        {
            id: 150,
            pergunta: 'A t-Student foi desenvolvida por:',
            opcoes: [
                'William Gosset (pseudônimo "Student")',
                'Pierre-Simon Laplace',
                'Siméon Poisson',
                'Karl Pearson'
            ],
            correta: 0,
            explicacao: 'William Gosset, da cervejaria Guinness, desenvolveu a t-Student sob o pseudônimo "Student".'
        },

        // ==========================================
        // AULA 3: IC PARA PROPORÇÃO - 25 perguntas
        // ==========================================
        {
            id: 151,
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
            id: 152,
            pergunta: 'Qual é a fórmula do IC para proporção?',
            opcoes: [
                'p̂ ± Z · √(p̂·(1-p̂)/n)',
                'x̄ ± Z · (σ/√n)',
                'x̄ ± t · (s/√n)',
                'p̂ ± t · √(p̂·(1-p̂)/n)'
            ],
            correta: 0,
            explicacao: 'IC = p̂ ± Z · √(p̂·(1-p̂)/n).'
        },
        {
            id: 153,
            pergunta: 'Qual é a fórmula do erro padrão da proporção?',
            opcoes: [
                'EP = √(p̂·(1-p̂)/n)',
                'EP = √(p·(1-p)/n)',
                'EP = p̂·(1-p̂)',
                'EP = √(p̂/n)'
            ],
            correta: 0,
            explicacao: 'O erro padrão da proporção é EP = √(p̂·(1-p̂)/n).'
        },
        {
            id: 154,
            pergunta: 'Em uma pesquisa, 30 de 100 pessoas preferem o produto A. Qual é a proporção amostral p̂?',
            opcoes: [
                '0,30 (30%)',
                '0,70 (70%)',
                '0,03 (3%)',
                '3,00 (300%)'
            ],
            correta: 0,
            explicacao: 'p̂ = 30/100 = 0,30 = 30%.'
        },
        {
            id: 155,
            pergunta: 'Qual é o IC 95% para a proporção se p̂ = 0,30 e n = 100? (Z = 1,96)',
            opcoes: [
                '[0,210; 0,390]',
                '[0,250; 0,350]',
                '[0,200; 0,400]',
                '[0,280; 0,320]'
            ],
            correta: 0,
            explicacao: 'EP = √(0,30×0,70/100) = √(0,0021) = 0,0458; Margem = 1,96×0,0458 = 0,0898; IC = 0,30 ± 0,0898 = [0,210; 0,390].'
        },
        {
            id: 156,
            pergunta: 'Qual é a condição para usar o IC normal para proporção?',
            opcoes: [
                'n·p̂ ≥ 5 e n·(1-p̂) ≥ 5',
                'n ≥ 30',
                'p̂ = 0,5',
                'n·p̂ ≥ 10 e n·(1-p̂) ≥ 10'
            ],
            correta: 0,
            explicacao: 'A condição é n·p̂ ≥ 5 e n·(1-p̂) ≥ 5.'
        },
        {
            id: 157,
            pergunta: 'Se p̂ = 0,95 e n = 50, a condição para usar o IC normal é satisfeita?',
            opcoes: [
                'Não, n·(1-p̂) = 2,5 < 5',
                'Sim, ambas são ≥ 5',
                'Sim, n ≥ 30',
                'Não, n é pequeno'
            ],
            correta: 0,
            explicacao: 'n·(1-p̂) = 50×0,05 = 2,5 < 5, então a condição não é satisfeita.'
        },
        {
            id: 158,
            pergunta: 'O IC para proporção usa a distribuição:',
            opcoes: [
                'Normal (Z)',
                't-Student',
                'Binomial',
                'Poisson'
            ],
            correta: 0,
            explicacao: 'O IC para proporção usa a distribuição normal (Z) como aproximação.'
        },
        {
            id: 159,
            pergunta: 'Se n = 400, p̂ = 0,50, qual é o erro padrão da proporção?',
            opcoes: [
                '0,025',
                '0,05',
                '0,01',
                '0,10'
            ],
            correta: 0,
            explicacao: 'EP = √(0,50×0,50/400) = √(0,25/400) = √(0,000625) = 0,025.'
        },
        {
            id: 160,
            pergunta: 'Se p̂ = 0,50, n = 400, qual é o IC 95%? (Z = 1,96)',
            opcoes: [
                '[0,451; 0,549]',
                '[0,400; 0,600]',
                '[0,480; 0,520]',
                '[0,450; 0,550]'
            ],
            correta: 0,
            explicacao: 'EP = 0,025; Margem = 1,96×0,025 = 0,049; IC = 0,50 ± 0,049 = [0,451; 0,549].'
        },
        {
            id: 161,
            pergunta: 'Qual é a margem de erro para proporção se p̂ = 0,50, n = 400 e Z = 1,96?',
            opcoes: [
                '0,049',
                '0,025',
                '0,10',
                '0,01'
            ],
            correta: 0,
            explicacao: 'Margem = 1,96 × √(0,50×0,50/400) = 1,96 × 0,025 = 0,049.'
        },
        {
            id: 162,
            pergunta: 'Em uma pesquisa eleitoral com n = 1000, p̂ = 0,55, qual é o IC 95%? (Z = 1,96)',
            opcoes: [
                '[0,519; 0,581]',
                '[0,500; 0,600]',
                '[0,530; 0,570]',
                '[0,540; 0,560]'
            ],
            correta: 0,
            explicacao: 'EP = √(0,55×0,45/1000) = √(0,2475/1000) = 0,0157; Margem = 1,96×0,0157 = 0,0308; IC = 0,55 ± 0,0308 = [0,519; 0,581].'
        },
        {
            id: 163,
            pergunta: 'A margem de erro em pesquisas eleitorais é frequentemente chamada de:',
            opcoes: [
                'Margem de erro amostral',
                'Erro padrão da média',
                'Desvio padrão populacional',
                'Nível de significância'
            ],
            correta: 0,
            explicacao: 'Em pesquisas eleitorais, a margem de erro é chamada de margem de erro amostral.'
        },
        {
            id: 164,
            pergunta: 'Se p̂ = 0,60, n = 100, qual é o erro padrão da proporção?',
            opcoes: [
                '0,049',
                '0,06',
                '0,04',
                '0,10'
            ],
            correta: 0,
            explicacao: 'EP = √(0,60×0,40/100) = √(0,24/100) = √0,0024 = 0,049.'
        },
        {
            id: 165,
            pergunta: 'Qual é o IC 90% para proporção se p̂ = 0,60, n = 100? (Z = 1,645)',
            opcoes: [
                '[0,519; 0,681]',
                '[0,550; 0,650]',
                '[0,500; 0,700]',
                '[0,600; 0,700]'
            ],
            correta: 0,
            explicacao: 'EP = 0,049; Margem = 1,645×0,049 = 0,081; IC = 0,60 ± 0,081 = [0,519; 0,681].'
        },
        {
            id: 166,
            pergunta: 'O IC para proporção é usado para estimar:',
            opcoes: [
                'A proporção populacional p',
                'A média populacional μ',
                'A variância populacional σ²',
                'O desvio padrão populacional σ'
            ],
            correta: 0,
            explicacao: 'O IC para proporção é usado para estimar a proporção populacional p.'
        },
        {
            id: 167,
            pergunta: 'No Excel, qual função calcula o IC para proporção?',
            opcoes: [
                'Não há função direta; calcula-se manualmente',
                '=IC.PROPORCAO()',
                '=CONFIANCA.NORM()',
                '=INTERVALO()'
            ],
            correta: 0,
            explicacao: 'O Excel não tem função direta para IC de proporção; calcula-se manualmente.'
        },
        {
            id: 168,
            pergunta: 'Se p̂ = 0,80 e n = 100, a condição para usar o IC normal é satisfeita?',
            opcoes: [
                'Sim, n·p̂ = 80 ≥ 5 e n·(1-p̂) = 20 ≥ 5',
                'Não, n·(1-p̂) = 20 < 5',
                'Sim, n ≥ 30',
                'Não, n é pequeno'
            ],
            correta: 0,
            explicacao: 'n·p̂ = 80 ≥ 5 e n·(1-p̂) = 20 ≥ 5, ambas as condições são satisfeitas.'
        },
        {
            id: 169,
            pergunta: 'Se p̂ = 0,02 e n = 100, a condição para usar o IC normal é satisfeita?',
            opcoes: [
                'Não, n·p̂ = 2 < 5',
                'Sim, n·(1-p̂) = 98 ≥ 5',
                'Sim, n ≥ 30',
                'Não, n é pequeno'
            ],
            correta: 0,
            explicacao: 'n·p̂ = 100×0,02 = 2 < 5, então a condição não é satisfeita.'
        },
        {
            id: 170,
            pergunta: 'A proporção amostral p̂ é um estimador:',
            opcoes: [
                'Não viesado da proporção populacional p',
                'Viesado da proporção populacional p',
                'Não viesado da média populacional μ',
                'Viesado da média populacional μ'
            ],
            correta: 0,
            explicacao: 'p̂ é um estimador não viesado de p: E[p̂] = p.'
        },
        {
            id: 171,
            pergunta: 'Qual é o IC 99% para proporção se p̂ = 0,50, n = 100? (Z = 2,58)',
            opcoes: [
                '[0,371; 0,629]',
                '[0,400; 0,600]',
                '[0,450; 0,550]',
                '[0,350; 0,650]'
            ],
            correta: 0,
            explicacao: 'EP = √(0,50×0,50/100) = 0,05; Margem = 2,58×0,05 = 0,129; IC = 0,50 ± 0,129 = [0,371; 0,629].'
        },
        {
            id: 172,
            pergunta: 'O que significa um IC 95% para proporção de [0,45; 0,55]?',
            opcoes: [
                'Estamos 95% confiantes de que a verdadeira proporção populacional está entre 0,45 e 0,55',
                '95% da amostra está entre 0,45 e 0,55',
                '95% da população está entre 0,45 e 0,55',
                'A proporção amostral é 0,50'
            ],
            correta: 0,
            explicacao: 'Estamos 95% confiantes de que a verdadeira proporção populacional está entre 0,45 e 0,55.'
        },
        {
            id: 173,
            pergunta: 'Se n = 200, p̂ = 0,40, qual é o erro padrão da proporção?',
            opcoes: [
                '0,0346',
                '0,04',
                '0,02',
                '0,10'
            ],
            correta: 0,
            explicacao: 'EP = √(0,40×0,60/200) = √(0,24/200) = √0,0012 = 0,0346.'
        },
        {
            id: 174,
            pergunta: 'Qual é o IC 95% para proporção se p̂ = 0,40, n = 200? (Z = 1,96)',
            opcoes: [
                '[0,332; 0,468]',
                '[0,350; 0,450]',
                '[0,300; 0,500]',
                '[0,380; 0,420]'
            ],
            correta: 0,
            explicacao: 'EP = 0,0346; Margem = 1,96×0,0346 = 0,0678; IC = 0,40 ± 0,0678 = [0,332; 0,468].'
        },
        {
            id: 175,
            pergunta: 'O IC para proporção é uma técnica de:',
            opcoes: [
                'Estimação por intervalo',
                'Estimação por ponto',
                'Teste de hipótese',
                'Análise descritiva'
            ],
            correta: 0,
            explicacao: 'O IC para proporção é uma técnica de estimação por intervalo.'
        },

        // ==========================================
        // AULA 4: IC PARA DIFERENÇA ENTRE DUAS MÉDIAS - 27 perguntas
        // ==========================================
        {
            id: 176,
            pergunta: 'Quando usamos IC para diferença entre duas médias?',
            opcoes: [
                'Para comparar duas populações ou grupos',
                'Para estimar uma única média populacional',
                'Para estimar uma proporção',
                'Para estimar uma variância'
            ],
            correta: 0,
            explicacao: 'IC para diferença entre duas médias é usado para comparar duas populações ou grupos.'
        },
        {
            id: 177,
            pergunta: 'Qual é o estimador pontual da diferença entre duas médias (μ₁ - μ₂)?',
            opcoes: [
                'x̄₁ - x̄₂',
                'x̄₁ + x̄₂',
                'x̄₁ · x̄₂',
                'x̄₁ / x̄₂'
            ],
            correta: 0,
            explicacao: 'O estimador pontual da diferença entre duas médias é x̄₁ - x̄₂.'
        },
        {
            id: 178,
            pergunta: 'Qual é a fórmula do erro padrão para a diferença entre duas médias (σ conhecido)?',
            opcoes: [
                'EP = √(σ₁²/n₁ + σ₂²/n₂)',
                'EP = σ₁/n₁ + σ₂/n₂',
                'EP = √(σ₁/n₁ + σ₂/n₂)',
                'EP = (σ₁+σ₂)/√(n₁+n₂)'
            ],
            correta: 0,
            explicacao: 'EP = √(σ₁²/n₁ + σ₂²/n₂) para variâncias conhecidas.'
        },
        {
            id: 179,
            pergunta: 'Qual é a fórmula do IC para diferença entre duas médias (σ conhecido)?',
            opcoes: [
                '(x̄₁ - x̄₂) ± Z · √(σ₁²/n₁ + σ₂²/n₂)',
                '(x̄₁ - x̄₂) ± t · s_p · √(1/n₁ + 1/n₂)',
                '(x̄₁ - x̄₂) ± Z · (σ₁/√n₁ + σ₂/√n₂)',
                '(x̄₁ - x̄₂) ± t · √(s₁²/n₁ + s₂²/n₂)'
            ],
            correta: 0,
            explicacao: 'IC = (x̄₁ - x̄₂) ± Z · √(σ₁²/n₁ + σ₂²/n₂).'
        },
        {
            id: 180,
            pergunta: 'Qual é a fórmula do IC para diferença entre duas médias (σ desconhecido, variâncias iguais)?',
            opcoes: [
                '(x̄₁ - x̄₂) ± t · s_p · √(1/n₁ + 1/n₂)',
                '(x̄₁ - x̄₂) ± t · √(s₁²/n₁ + s₂²/n₂)',
                '(x̄₁ - x̄₂) ± Z · √(σ₁²/n₁ + σ₂²/n₂)',
                '(x̄₁ - x̄₂) ± Z · s_p · √(1/n₁ + 1/n₂)'
            ],
            correta: 0,
            explicacao: 'IC = (x̄₁ - x̄₂) ± t · s_p · √(1/n₁ + 1/n₂) para variâncias iguais.'
        },
        {
            id: 181,
            pergunta: 'O que é a variância combinada (s_p²) no IC para diferença de médias?',
            opcoes: [
                'Uma média ponderada das variâncias amostrais: s_p² = ((n₁-1)s₁² + (n₂-1)s₂²) / (n₁+n₂-2)',
                'A soma das variâncias: s₁² + s₂²',
                'A média das variâncias: (s₁² + s₂²)/2',
                'A diferença das variâncias: s₁² - s₂²'
            ],
            correta: 0,
            explicacao: 'A variância combinada é uma média ponderada das variâncias amostrais.'
        },
        {
            id: 182,
            pergunta: 'Os graus de liberdade para a variância combinada são:',
            opcoes: [
                'ν = n₁ + n₂ - 2',
                'ν = n₁ + n₂ - 1',
                'ν = n₁ + n₂',
                'ν = n₁ - 1'
            ],
            correta: 0,
            explicacao: 'Para variância combinada, ν = n₁ + n₂ - 2.'
        },
        {
            id: 183,
            pergunta: 'Qual é a fórmula do IC para diferença entre duas médias (σ desconhecido, variâncias diferentes)?',
            opcoes: [
                '(x̄₁ - x̄₂) ± t · √(s₁²/n₁ + s₂²/n₂)',
                '(x̄₁ - x̄₂) ± t · s_p · √(1/n₁ + 1/n₂)',
                '(x̄₁ - x̄₂) ± Z · √(σ₁²/n₁ + σ₂²/n₂)',
                '(x̄₁ - x̄₂) ± Z · s_p · √(1/n₁ + 1/n₂)'
            ],
            correta: 0,
            explicacao: 'Para variâncias diferentes, IC = (x̄₁ - x̄₂) ± t · √(s₁²/n₁ + s₂²/n₂).'
        },
        {
            id: 184,
            pergunta: 'Os graus de liberdade para variâncias diferentes (Welch) são calculados por:',
            opcoes: [
                'Fórmula de Welch-Satterthwaite (aproximada)',
                'ν = n₁ + n₂ - 2',
                'ν = n₁ - 1',
                'ν = n₂ - 1'
            ],
            correta: 0,
            explicacao: 'Para variâncias diferentes, os graus de liberdade são calculados pela fórmula de Welch-Satterthwaite.'
        },
        {
            id: 185,
            pergunta: 'Qual é a diferença entre amostras independentes e pareadas?',
            opcoes: [
                'Independentes: grupos diferentes; Pareadas: mesmos indivíduos em duas condições',
                'Independentes: mesmos indivíduos; Pareadas: grupos diferentes',
                'São a mesma coisa',
                'Independentes: amostras grandes; Pareadas: amostras pequenas'
            ],
            correta: 0,
            explicacao: 'Amostras independentes são de grupos diferentes; pareadas são dos mesmos indivíduos em duas condições.'
        },
        {
            id: 186,
            pergunta: 'Para amostras pareadas, o IC para a diferença é baseado em:',
            opcoes: [
                'Nas diferenças individuais (d = x₁ - x₂)',
                'Nas médias separadas de cada grupo',
                'Na soma das médias',
                'No produto das médias'
            ],
            correta: 0,
            explicacao: 'Para amostras pareadas, calculamos as diferenças individuais d = x₁ - x₂.'
        },
        {
            id: 187,
            pergunta: 'Qual é a fórmula do IC para diferença em amostras pareadas?',
            opcoes: [
                'd̄ ± t · (s_d/√n)',
                '(x̄₁ - x̄₂) ± t · √(s₁²/n₁ + s₂²/n₂)',
                '(x̄₁ - x̄₂) ± Z · √(σ₁²/n₁ + σ₂²/n₂)',
                'd̄ ± Z · (s_d/√n)'
            ],
            correta: 0,
            explicacao: 'IC = d̄ ± t · (s_d/√n), onde d̄ é a média das diferenças e s_d é o desvio padrão das diferenças.'
        },
        {
            id: 188,
            pergunta: 'Os graus de liberdade para amostras pareadas são:',
            opcoes: [
                'ν = n - 1',
                'ν = n₁ + n₂ - 2',
                'ν = n',
                'ν = n₁ - 1'
            ],
            correta: 0,
            explicacao: 'Para amostras pareadas, ν = n - 1, onde n é o número de pares.'
        },
        {
            id: 189,
            pergunta: 'Se o IC para diferença entre médias contém 0, o que isso indica?',
            opcoes: [
                'Não há diferença significativa entre as médias populacionais',
                'Há diferença significativa entre as médias populacionais',
                'As médias amostrais são iguais',
                'O erro padrão é zero'
            ],
            correta: 0,
            explicacao: 'Se o IC contém 0, não há evidência de diferença significativa entre as médias populacionais.'
            },
        {
            id: 190,
            pergunta: 'Se o IC para diferença entre médias NÃO contém 0, o que isso indica?',
            opcoes: [
                'Há diferença significativa entre as médias populacionais',
                'Não há diferença significativa entre as médias populacionais',
                'As médias amostrais são iguais',
                'O erro padrão é zero'
            ],
            correta: 0,
            explicacao: 'Se o IC não contém 0, há evidência de diferença significativa entre as médias populacionais.'
        },
        {
            id: 191,
            pergunta: 'O IC para diferença entre duas médias é usado em:',
            opcoes: [
                'Estudos comparativos (dois tratamentos, dois grupos)',
                'Estudos de uma única amostra',
                'Estimação de proporção',
                'Análise de regressão'
            ],
            correta: 0,
            explicacao: 'O IC para diferença é usado em estudos comparativos, comparando dois tratamentos ou grupos.'
        },
        {
            id: 192,
            pergunta: 'Se n₁ = 30, n₂ = 30, x̄₁ = 100, x̄₂ = 95, s₁ = 10, s₂ = 12, qual é a estimativa pontual da diferença?',
            opcoes: [
                '5',
                '-5',
                '10',
                '0'
            ],
            correta: 0,
            explicacao: 'x̄₁ - x̄₂ = 100 - 95 = 5.'
        },
        {
            id: 193,
            pergunta: 'Se n₁ = 30, n₂ = 30, x̄₁ = 100, x̄₂ = 95, σ₁ = 10, σ₂ = 12, qual é o erro padrão da diferença?',
            opcoes: [
                '√(10²/30 + 12²/30) = √(3,33 + 4,80) = 2,85',
                '10/30 + 12/30 = 0,73',
                '√(10/30 + 12/30) = 0,86',
                '(10+12)/√(30+30) = 2,84'
            ],
            correta: 0,
            explicacao: 'EP = √(σ₁²/n₁ + σ₂²/n₂) = √(100/30 + 144/30) = √(3,33 + 4,80) = √8,13 = 2,85.'
        },
        {
            id: 194,
            pergunta: 'Se n₁ = 30, n₂ = 30, x̄₁ = 100, x̄₂ = 95, σ₁ = 10, σ₂ = 12, qual é o IC 95% para a diferença? (Z = 1,96)',
            opcoes: [
                '[-0,59; 10,59]',
                '[0,00; 10,00]',
                '[-1,00; 11,00]',
                '[0,59; 9,41]'
            ],
            correta: 0,
            explicacao: 'EP = 2,85; Margem = 1,96×2,85 = 5,59; IC = 5 ± 5,59 = [-0,59; 10,59]. Como contém 0, não há diferença significativa.'
        },
        {
            id: 195,
            pergunta: 'Qual é a principal vantagem das amostras pareadas?',
            opcoes: [
                'Reduz a variabilidade entre os grupos (maior poder estatístico)',
                'Aumenta a variabilidade entre os grupos',
                'Não há vantagem',
                'É mais cara que independentes'
            ],
            correta: 0,
            explicacao: 'Amostras pareadas reduzem a variabilidade, aumentando o poder estatístico do teste.'
        },
        {
            id: 196,
            pergunta: 'Em um estudo com amostras pareadas, o IC é calculado sobre:',
            opcoes: [
                'As diferenças entre cada par (d = x₁ - x₂)',
                'As médias de cada grupo separadamente',
                'A soma das médias',
                'O produto das médias'
            ],
            correta: 0,
            explicacao: 'Em amostras pareadas, o IC é calculado sobre as diferenças entre cada par.'
        },
        {
            id: 197,
            pergunta: 'Se o IC para diferença é [2, 8], o que isso significa?',
            opcoes: [
                'A diferença populacional está entre 2 e 8 (positiva)',
                'A diferença populacional é negativa',
                'Não há diferença significativa',
                'A média do grupo 1 é menor que a do grupo 2'
            ],
            correta: 0,
            explicacao: 'IC [2, 8] significa que a diferença populacional está entre 2 e 8, indicando que μ₁ > μ₂.'
        },
        {
            id: 198,
            pergunta: 'Se o IC para diferença é [-8, -2], o que isso significa?',
            opcoes: [
                'A diferença populacional está entre -8 e -2 (negativa)',
                'A diferença populacional é positiva',
                'Não há diferença significativa',
                'A média do grupo 1 é maior que a do grupo 2'
            ],
            correta: 0,
            explicacao: 'IC [-8, -2] significa que a diferença populacional está entre -8 e -2, indicando que μ₁ < μ₂.'
        },
        {
            id: 199,
            pergunta: 'O IC para diferença entre duas médias é uma técnica de:',
            opcoes: [
                'Estimação por intervalo para comparação de grupos',
                'Estimação por ponto para uma única média',
                'Teste de hipótese para proporção',
                'Análise descritiva'
            ],
            correta: 0,
            explicacao: 'O IC para diferença entre duas médias é uma técnica de estimação por intervalo para comparação de grupos.'
        },
        {
            id: 200,
            pergunta: 'Quando usar o IC com t-Student para diferença entre duas médias?',
            opcoes: [
                'Quando σ₁ e σ₂ são desconhecidos',
                'Quando σ₁ e σ₂ são conhecidos',
                'Sempre, independente de σ',
                'Apenas para amostras pareadas'
            ],
            correta: 0,
            explicacao: 'Usamos t-Student quando σ₁ e σ₂ são desconhecidos.'
        },
        {
            id: 201,
            pergunta: 'Qual é a fórmula da variância combinada (s_p²)?',
            opcoes: [
                's_p² = ((n₁-1)s₁² + (n₂-1)s₂²) / (n₁+n₂-2)',
                's_p² = (s₁² + s₂²) / 2',
                's_p² = s₁² / n₁ + s₂² / n₂',
                's_p² = (n₁ s₁² + n₂ s₂²) / (n₁+n₂)'
            ],
            correta: 0,
            explicacao: 's_p² = ((n₁-1)s₁² + (n₂-1)s₂²) / (n₁+n₂-2) é a fórmula da variância combinada.'
        },
        {
            id: 202,
            pergunta: 'Se n₁ = 10, n₂ = 10, s₁ = 5, s₂ = 7, qual é a variância combinada?',
            opcoes: [
                's_p² = (9×25 + 9×49) / 18 = (225 + 441)/18 = 37',
                's_p² = (25 + 49)/2 = 37',
                's_p² = (10×25 + 10×49)/20 = 37',
                's_p² = (9×25 + 9×49)/20 = 33,3'
            ],
            correta: 0,
            explicacao: 's_p² = ((10-1)×5² + (10-1)×7²) / (10+10-2) = (9×25 + 9×49)/18 = (225+441)/18 = 666/18 = 37.'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (170+ no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_ANTERIORES,
        ...PERGUNTAS_MODULO8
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
                    <span class="exercise-topic">Módulo 8</span>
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
            btnProximoModulo.textContent = '🚀 Avançar para Módulo 9 →';

            btnRefazer.textContent = '🔄 Refazer Exercício';
            btnRefazer.className = 'btn btn-secondary';

            salvarProgresso(8, 100);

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
            window.location.href = '../modulo9/aula1.html';
        } else {
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 8 (Intervalos de Confiança) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (170+ no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 8 (${PERGUNTAS_MODULO8.length})`);
    console.log('📖 Aulas do Módulo 8: IC para Média (σ conhecido), IC para Média (t-Student), IC para Proporção, IC para Diferença entre Médias');
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});