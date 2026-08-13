/**
 * EXERCÍCIOS - MÓDULO 7 (FERRAMENTAS DA PROBABILIDADE)
 *
 * 160+ perguntas no total:
 * - 60% (96 perguntas) do Módulo 7 (Análise Combinatória, Variável Aleatória, Função de Probabilidade)
 * - 40% (64 perguntas) dos Módulos anteriores (1, 2, 3, 4, 5, 6)
 *
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 * 
 * Distribuição: 6 perguntas do Módulo 7 + 4 dos anteriores
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 64 perguntas)
    // Módulos 1, 2, 3, 4, 5, 6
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

        // ---- MÓDULO 2: Conceitos Básicos (10 perguntas) ----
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

        // ---- MÓDULO 3: Frequências (10 perguntas) ----
        {
            id: 17,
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
            id: 18,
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
            id: 19,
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
            id: 20,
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
            id: 21,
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
            id: 22,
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
            id: 23,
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
            id: 24,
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
            id: 25,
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
            id: 26,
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

        // ---- MÓDULO 4: Gráficos (10 perguntas) ----
        {
            id: 27,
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
            id: 28,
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
            id: 29,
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
            id: 30,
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
            id: 31,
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
            id: 32,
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
            id: 33,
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
            id: 34,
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
            id: 35,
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
            id: 36,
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

        // ---- MÓDULO 5: Medidas de Dispersão (10 perguntas) ----
        {
            id: 37,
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
            id: 38,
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
            id: 39,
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
            id: 40,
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
            id: 41,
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
            id: 42,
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
            id: 43,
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
            id: 44,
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
            id: 45,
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
            id: 46,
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

        // ---- MÓDULO 6: Probabilidade (18 perguntas) ----
        {
            id: 47,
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
            id: 48,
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
            id: 49,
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
            id: 50,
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
            id: 51,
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
            id: 52,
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
            id: 53,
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
            id: 54,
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
            id: 55,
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
            id: 56,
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
            id: 57,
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
            id: 58,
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
            id: 59,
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
            id: 60,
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
            id: 61,
            pergunta: 'Na fórmula de Bayes, o que representa P(A)?',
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
            id: 62,
            pergunta: 'Na fórmula de Bayes, o que representa P(A|B)?',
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
            id: 63,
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
            id: 64,
            pergunta: 'Em um teste médico, o que P(Doente|Positivo) representa?',
            opcoes: [
                'A probabilidade de a pessoa estar doente dado que o teste deu positivo',
                'A probabilidade de o teste dar positivo dado que a pessoa está doente',
                'A probabilidade de a pessoa estar saudável',
                'A probabilidade de o teste dar negativo'
            ],
            correta: 0,
            explicacao: 'P(Doente|Positivo) é a probabilidade de a pessoa estar doente, dado que o teste deu positivo. É o que pacientes e médicos realmente querem saber.'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 7 (60% = 96 perguntas)
    // Aula 1: Análise Combinatória (32 perguntas)
    // Aula 2: Variável Aleatória (32 perguntas)
    // Aula 3: Função de Probabilidade (32 perguntas)
    // ============================================
    const PERGUNTAS_MODULO7 = [

        // ==========================================
        // AULA 1: ANÁLISE COMBINATÓRIA (32 perguntas)
        // ==========================================

        // ---- Princípio Fundamental da Contagem (6 perguntas) ----
        {
            id: 101,
            pergunta: 'O que diz o Princípio Fundamental da Contagem (PFC)?',
            opcoes: [
                'Se um evento pode ocorrer de m maneiras e outro de n maneiras, então ambos podem ocorrer juntos de m × n maneiras',
                'Se um evento pode ocorrer de m maneiras e outro de n maneiras, então ambos podem ocorrer juntos de m + n maneiras',
                'O número total de permutações é n!',
                'O número de combinações é n! / (k!(n-k)!)'
            ],
            correta: 0,
            explicacao: 'O PFC afirma que se um evento pode ocorrer de m maneiras e outro de n maneiras, então ambos podem ocorrer juntos de m × n maneiras.'
        },
        {
            id: 102,
            pergunta: 'Você tem 3 camisetas e 2 calças. De quantas formas diferentes pode se vestir?',
            opcoes: [
                '3 × 2 = 6 combinações',
                '3 + 2 = 5 combinações',
                '3! × 2! = 12 combinações',
                '2^3 = 8 combinações'
            ],
            correta: 0,
            explicacao: 'Pelo PFC: 3 camisetas × 2 calças = 6 combinações diferentes.'
        },
        {
            id: 103,
            pergunta: 'Uma pizzaria oferece 3 tamanhos, 4 sabores e 2 bordas. Quantas pizzas diferentes podem ser pedidas?',
            opcoes: [
                '3 × 4 × 2 = 24 pizzas',
                '3 + 4 + 2 = 9 pizzas',
                '3! × 4! × 2! = 288 pizzas',
                '3 × 4 × 2 × 3 = 72 pizzas'
            ],
            correta: 0,
            explicacao: 'Pelo PFC: 3 tamanhos × 4 sabores × 2 bordas = 24 pizzas diferentes.'
        },
        {
            id: 104,
            pergunta: 'Quantas placas de carro podem ser formadas com 3 letras e 4 números? (26 letras, 10 números)',
            opcoes: [
                '26³ × 10⁴ = 175.760.000 placas',
                '26 + 10 = 36 placas',
                '26³ + 10⁴ = 27.576 placas',
                '26 × 10 × 3 × 4 = 3.120 placas'
            ],
            correta: 0,
            explicacao: 'PFC: 26 × 26 × 26 × 10 × 10 × 10 × 10 = 26³ × 10⁴ = 175.760.000 placas.'
        },
        {
            id: 105,
            pergunta: 'O PFC é usado quando:',
            opcoes: [
                'Há escolhas em sequência, independentes umas das outras',
                'A ordem importa e todos os elementos são usados',
                'A ordem não importa',
                'Há repetição de elementos'
            ],
            correta: 0,
            explicacao: 'O PFC é usado quando há escolhas em sequência e as escolhas são independentes umas das outras.'
        },
        {
            id: 106,
            pergunta: 'Um restaurante oferece 5 entradas, 8 pratos principais e 4 sobremesas. Quantos menus completos diferentes podem ser formados?',
            opcoes: [
                '5 × 8 × 4 = 160 menus',
                '5 + 8 + 4 = 17 menus',
                '5! × 8! × 4! = 2.764.800 menus',
                '5 × 8 × 4 × 3 = 480 menus'
            ],
            correta: 0,
            explicacao: 'Pelo PFC: 5 entradas × 8 pratos × 4 sobremesas = 160 menus diferentes.'
        },

        // ---- Fatorial (6 perguntas) ----
        {
            id: 107,
            pergunta: 'O que é o fatorial de um número n (n!)?',
            opcoes: [
                'O produto de todos os números inteiros positivos de 1 até n',
                'A soma de todos os números inteiros de 1 até n',
                'O número de combinações de n elementos',
                'O número de permutações de n elementos'
            ],
            correta: 0,
            explicacao: 'n! = n × (n−1) × (n−2) × ... × 2 × 1. É o produto de todos os números inteiros positivos de 1 até n.'
        },
        {
            id: 108,
            pergunta: 'Qual é o valor de 0!?',
            opcoes: [
                '1',
                '0',
                'Não está definido',
                'Infinito'
            ],
            correta: 0,
            explicacao: 'Por definição, 0! = 1. Isso é necessário para que as fórmulas de combinação e permutação funcionem corretamente.'
        },
        {
            id: 109,
            pergunta: 'Qual é o valor de 5!?',
            opcoes: [
                '120',
                '60',
                '24',
                '720'
            ],
            correta: 0,
            explicacao: '5! = 5 × 4 × 3 × 2 × 1 = 120.'
        },
        {
            id: 110,
            pergunta: 'Qual é o valor de 4!?',
            opcoes: [
                '24',
                '12',
                '6',
                '120'
            ],
            correta: 0,
            explicacao: '4! = 4 × 3 × 2 × 1 = 24.'
        },
        {
            id: 111,
            pergunta: 'Qual é o valor de 6!?',
            opcoes: [
                '720',
                '120',
                '360',
                '5040'
            ],
            correta: 0,
            explicacao: '6! = 6 × 5 × 4 × 3 × 2 × 1 = 720.'
        },
        {
            id: 112,
            pergunta: 'Qual é o valor de 3!?',
            opcoes: [
                '6',
                '3',
                '9',
                '12'
            ],
            correta: 0,
            explicacao: '3! = 3 × 2 × 1 = 6.'
        },

        // ---- Permutação Simples (6 perguntas) ----
        {
            id: 113,
            pergunta: 'O que é uma permutação simples?',
            opcoes: [
                'O número de formas de organizar TODOS os n elementos em uma ordem',
                'O número de formas de escolher k elementos de n',
                'O número de formas de organizar n elementos com repetição',
                'O número de formas de organizar k elementos de n'
            ],
            correta: 0,
            explicacao: 'Permutação simples é o número de formas de organizar todos os n elementos em uma ordem: P(n) = n!.'
        },
        {
            id: 114,
            pergunta: 'Qual é a fórmula da permutação simples?',
            opcoes: [
                'P(n) = n!',
                'P(n) = n! / (n−k)!',
                'P(n) = n! / k!',
                'P(n) = (n−1)!'
            ],
            correta: 0,
            explicacao: 'A permutação simples de n elementos é P(n) = n!, pois organizamos todos os elementos.'
        },
        {
            id: 115,
            pergunta: 'De quantas formas 4 pessoas podem se organizar em uma fila?',
            opcoes: [
                '4! = 24 formas',
                '4 × 3 = 12 formas',
                '4 + 3 + 2 + 1 = 10 formas',
                '4² = 16 formas'
            ],
            correta: 0,
            explicacao: '4 pessoas em fila: P(4) = 4! = 4 × 3 × 2 × 1 = 24 formas.'
        },
        {
            id: 116,
            pergunta: 'De quantas formas 5 livros podem ser organizados em uma estante?',
            opcoes: [
                '5! = 120 formas',
                '5 × 4 = 20 formas',
                '5 + 4 + 3 + 2 + 1 = 15 formas',
                '5² = 25 formas'
            ],
            correta: 0,
            explicacao: '5 livros em estante: P(5) = 5! = 5 × 4 × 3 × 2 × 1 = 120 formas.'
        },
        {
            id: 117,
            pergunta: 'De quantas formas 3 pessoas podem se organizar em uma fila?',
            opcoes: [
                '3! = 6 formas',
                '3 × 2 = 6 formas',
                '3 + 2 + 1 = 6 formas',
                '3² = 9 formas'
            ],
            correta: 0,
            explicacao: '3 pessoas em fila: P(3) = 3! = 3 × 2 × 1 = 6 formas.'
        },
        {
            id: 118,
            pergunta: 'A permutação simples é usada quando:',
            opcoes: [
                'Organizamos TODOS os elementos e a ordem importa',
                'Escolhemos alguns elementos e a ordem importa',
                'Escolhemos alguns elementos e a ordem não importa',
                'Organizamos elementos com repetição'
            ],
            correta: 0,
            explicacao: 'Permutação simples é usada quando organizamos todos os elementos e a ordem importa.'
        },

        // ---- Permutação com Repetição (4 perguntas) ----
        {
            id: 119,
            pergunta: 'Qual é a fórmula da permutação com repetição?',
            opcoes: [
                'P = n! / (a! × b! × c! × ...)',
                'P = n!',
                'P = n! / (n−k)!',
                'P = n! / [k! × (n−k)!]'
            ],
            correta: 0,
            explicacao: 'Permutação com repetição: P = n! / (a! × b! × c! × ...), onde a, b, c são as frequências de cada elemento.'
        },
        {
            id: 120,
            pergunta: 'Quantos anagramas diferentes podem ser formados com a palavra "BANANA"?',
            opcoes: [
                '6! / (3! × 2!) = 60 anagramas',
                '6! = 720 anagramas',
                '6! / 3! = 120 anagramas',
                '6! / 2! = 360 anagramas'
            ],
            correta: 0,
            explicacao: 'BANANA tem 6 letras: B(1), A(3), N(2). P = 6! / (3! × 2!) = 720 / (6 × 2) = 60 anagramas.'
        },
        {
            id: 121,
            pergunta: 'Quantos anagramas diferentes podem ser formados com a palavra "CASA"?',
            opcoes: [
                '4! / 2! = 12 anagramas',
                '4! = 24 anagramas',
                '4! / 2 = 12 anagramas',
                '4! / 3! = 4 anagramas'
            ],
            correta: 0,
            explicacao: 'CASA tem 4 letras: C(1), A(2), S(1). P = 4! / 2! = 24 / 2 = 12 anagramas.'
        },
        {
            id: 122,
            pergunta: 'Quantos anagramas diferentes podem ser formados com a palavra "MATEMATICA"?',
            opcoes: [
                '10! / (3! × 2! × 2!) = 151.200 anagramas',
                '10! = 3.628.800 anagramas',
                '10! / 3! = 604.800 anagramas',
                '10! / (3! × 2!) = 302.400 anagramas'
            ],
            correta: 0,
            explicacao: 'MATEMATICA tem 10 letras: M(2), A(3), T(2), E(1), I(1), C(1). P = 10! / (3! × 2! × 2!) = 151.200.'
        },

        // ---- Arranjo (6 perguntas) ----
        {
            id: 123,
            pergunta: 'O que é um arranjo?',
            opcoes: [
                'O número de formas de escolher e ordenar k elementos de um conjunto de n elementos',
                'O número de formas de organizar todos os n elementos',
                'O número de formas de escolher k elementos sem considerar a ordem',
                'O número de formas de organizar elementos com repetição'
            ],
            correta: 0,
            explicacao: 'Arranjo é o número de formas de escolher e ordenar k elementos de um conjunto de n elementos. A ordem importa.'
        },
        {
            id: 124,
            pergunta: 'Qual é a fórmula do arranjo A(n, k)?',
            opcoes: [
                'A(n, k) = n! / (n − k)!',
                'A(n, k) = n!',
                'A(n, k) = n! / k!',
                'A(n, k) = n! / [k! × (n−k)!]'
            ],
            correta: 0,
            explicacao: 'A(n, k) = n! / (n − k)! é a fórmula do arranjo, onde escolhemos e ordenamos k elementos de n.'
        },
        {
            id: 125,
            pergunta: 'Em uma corrida com 8 atletas, de quantas formas podem ser definidos o 1º, 2º e 3º lugares?',
            opcoes: [
                'A(8, 3) = 8! / 5! = 336 formas',
                'C(8, 3) = 56 formas',
                '8! = 40.320 formas',
                '8 × 3 = 24 formas'
            ],
            correta: 0,
            explicacao: 'Arranjo de 8 atletas, escolhendo 3 posições: A(8,3) = 8! / 5! = 8×7×6 = 336 formas.'
        },
        {
            id: 126,
            pergunta: 'Quantas formas diferentes de escolher e organizar 2 livros de uma estante com 5 livros?',
            opcoes: [
                'A(5, 2) = 5! / 3! = 20 formas',
                'C(5, 2) = 10 formas',
                '5! = 120 formas',
                '5 × 2 = 10 formas'
            ],
            correta: 0,
            explicacao: 'A(5,2) = 5! / 3! = 5×4 = 20 formas de escolher 2 livros e organizá-los em ordem.'
        },
        {
            id: 127,
            pergunta: 'Em uma competição com 10 participantes, de quantas formas podem ser definidos o 1º, 2º e 3º lugares?',
            opcoes: [
                'A(10, 3) = 10! / 7! = 720 formas',
                'C(10, 3) = 120 formas',
                '10! = 3.628.800 formas',
                '10 × 3 = 30 formas'
            ],
            correta: 0,
            explicacao: 'A(10,3) = 10! / 7! = 10×9×8 = 720 formas para o pódio.'
        },
        {
            id: 128,
            pergunta: 'O arranjo é usado quando:',
            opcoes: [
                'Escolhemos e ordenamos elementos, e a ordem importa',
                'Organizamos todos os elementos',
                'Escolhemos elementos sem considerar a ordem',
                'Há repetição de elementos'
            ],
            correta: 0,
            explicacao: 'Arranjo é usado quando escolhemos e ordenamos elementos, e a ordem importa.'
        },

        // ---- Combinação (6 perguntas) ----
        {
            id: 129,
            pergunta: 'O que é uma combinação?',
            opcoes: [
                'O número de formas de escolher k elementos de n, sem considerar a ordem',
                'O número de formas de escolher e ordenar k elementos de n',
                'O número de formas de organizar todos os n elementos',
                'O número de formas de organizar elementos com repetição'
            ],
            correta: 0,
            explicacao: 'Combinação é o número de formas de escolher k elementos de n, sem considerar a ordem. A ordem NÃO importa.'
        },
        {
            id: 130,
            pergunta: 'Qual é a fórmula da combinação C(n, k)?',
            opcoes: [
                'C(n, k) = n! / [k! × (n−k)!]',
                'C(n, k) = n! / (n−k)!',
                'C(n, k) = n!',
                'C(n, k) = n! / k!'
            ],
            correta: 0,
            explicacao: 'C(n, k) = n! / [k! × (n−k)!] é a fórmula da combinação, onde escolhemos k elementos de n sem considerar a ordem.'
        },
        {
            id: 131,
            pergunta: 'Em uma turma de 10 alunos, quantas comissões de 3 alunos podem ser formadas?',
            opcoes: [
                'C(10, 3) = 120 comissões',
                'A(10, 3) = 720 comissões',
                '10! = 3.628.800 comissões',
                '10 × 3 = 30 comissões'
            ],
            correta: 0,
            explicacao: 'C(10,3) = 10! / (3! × 7!) = 120 comissões. A ordem dos alunos na comissão não importa.'
        },
        {
            id: 132,
            pergunta: 'Quantas mãos diferentes de 5 cartas podem ser formadas de um baralho de 52 cartas?',
            opcoes: [
                'C(52, 5) ≈ 2.598.960 mãos',
                'A(52, 5) ≈ 311.875.200 mãos',
                '52! mãos',
                '52 × 5 = 260 mãos'
            ],
            correta: 0,
            explicacao: 'C(52,5) = 52! / (5! × 47!) ≈ 2.598.960 mãos. A ordem das cartas não importa.'
        },
        {
            id: 133,
            pergunta: 'A combinação é usada quando:',
            opcoes: [
                'Escolhemos elementos e a ordem NÃO importa',
                'Escolhemos e ordenamos elementos',
                'Organizamos todos os elementos',
                'Há repetição de elementos'
            ],
            correta: 0,
            explicacao: 'Combinação é usada quando escolhemos elementos e a ordem NÃO importa.'
        },
        {
            id: 134,
            pergunta: 'Quantas comissões de 2 alunos podem ser formadas em uma turma de 5 alunos?',
            opcoes: [
                'C(5, 2) = 10 comissões',
                'A(5, 2) = 20 comissões',
                '5! = 120 comissões',
                '5 × 2 = 10 comissões'
            ],
            correta: 0,
            explicacao: 'C(5,2) = 5! / (2! × 3!) = 10 comissões. A ordem dos alunos na comissão não importa.'
        },

        // ---- Diferença Arranjo vs Combinação (4 perguntas) ----
        {
            id: 135,
            pergunta: 'Qual é a diferença entre arranjo e combinação?',
            opcoes: [
                'Arranjo: ordem importa. Combinação: ordem NÃO importa',
                'Arranjo: ordem NÃO importa. Combinação: ordem importa',
                'São a mesma coisa',
                'Arranjo usa fatorial, combinação não'
            ],
            correta: 0,
            explicacao: 'Arranjo: a ordem importa (escolher e ordenar). Combinação: a ordem NÃO importa (apenas escolher).'
        },
        {
            id: 136,
            pergunta: 'Se a pergunta é "Quem está no grupo?", qual ferramenta usar?',
            opcoes: [
                'Combinação, porque a ordem não importa',
                'Arranjo, porque a ordem importa',
                'Permutação, porque organizamos todos',
                'PFC, porque há escolhas em sequência'
            ],
            correta: 0,
            explicacao: '"Quem está no grupo?" → Combinação, pois a ordem das pessoas no grupo não importa.'
        },
        {
            id: 137,
            pergunta: 'Se a pergunta é "Quem ficou em cada posição?", qual ferramenta usar?',
            opcoes: [
                'Arranjo, porque a ordem importa',
                'Combinação, porque a ordem não importa',
                'Permutação, porque organizamos todos',
                'PFC, porque há escolhas em sequência'
            ],
            correta: 0,
            explicacao: '"Quem ficou em cada posição?" → Arranjo, pois a ordem (posição) importa.'
        },
        {
            id: 138,
            pergunta: 'Palavras-chave para identificar uma combinação:',
            opcoes: [
                '"Grupo", "equipe", "comissão", "mão de cartas"',
                '"Fila", "pódio", "ordem", "posição"',
                '"Todos os elementos", "organizar"',
                '"Com repetição", "anagrama"'
            ],
            correta: 0,
            explicacao: 'Palavras-chave para combinação: "grupo", "equipe", "comissão", "mão de cartas" — onde a ordem não importa.'
        },

        // ==========================================
        // AULA 2: VARIÁVEL ALEATÓRIA (32 perguntas)
        // ==========================================

        // ---- Definição e Notação (8 perguntas) ----
        {
            id: 139,
            pergunta: 'O que é uma Variável Aleatória (V.A.)?',
            opcoes: [
                'Uma função que associa um número real a cada resultado do espaço amostral',
                'Um número aleatório qualquer',
                'A probabilidade de um evento ocorrer',
                'O conjunto de todos os resultados possíveis'
            ],
            correta: 0,
            explicacao: 'Uma Variável Aleatória é uma função X: Ω → ℝ que associa um número real a cada resultado do espaço amostral.'
        },
        {
            id: 140,
            pergunta: 'Qual é a notação de uma Variável Aleatória?',
            opcoes: [
                'X: Ω → ℝ',
                'X: ℝ → Ω',
                'Ω: X → ℝ',
                'P(X = x)'
            ],
            correta: 0,
            explicacao: 'A notação é X: Ω → ℝ, onde X é a variável, Ω é o espaço amostral e ℝ são os números reais.'
        },
        {
            id: 141,
            pergunta: 'Na notação P(X = x), o que significa X?',
            opcoes: [
                'A variável aleatória (antes de observarmos o resultado)',
                'Um valor específico da variável',
                'A probabilidade da variável',
                'O espaço amostral'
            ],
            correta: 0,
            explicacao: 'X (maiúsculo) representa a variável aleatória em si, antes de observarmos o resultado.'
        },
        {
            id: 142,
            pergunta: 'Na notação P(X = x), o que significa x?',
            opcoes: [
                'Um valor específico que a variável pode assumir',
                'A variável aleatória',
                'A probabilidade da variável',
                'O espaço amostral'
            ],
            correta: 0,
            explicacao: 'x (minúsculo) representa um valor específico que a variável aleatória X pode assumir.'
        },
        {
            id: 143,
            pergunta: 'Na notação P(X = 2), o que representa?',
            opcoes: [
                'A probabilidade de X ser igual a 2',
                'A variável X com valor 2',
                'O espaço amostral com valor 2',
                'A probabilidade de 2 ser igual a X'
            ],
            correta: 0,
            explicacao: 'P(X = 2) representa a probabilidade de a variável aleatória X assumir o valor específico 2.'
        },
        {
            id: 144,
            pergunta: 'Por que precisamos de Variáveis Aleatórias?',
            opcoes: [
                'Para transformar resultados em números e usar ferramentas matemáticas',
                'Para tornar os experimentos mais difíceis',
                'Para substituir a probabilidade',
                'Para eliminar a incerteza'
            ],
            correta: 0,
            explicacao: 'Variáveis Aleatórias transformam resultados em números, permitindo o uso de ferramentas matemáticas e estatísticas.'
        },
        {
            id: 145,
            pergunta: 'Como se lê P(X > 3)?',
            opcoes: [
                'Probabilidade de X ser maior que 3',
                'Probabilidade de X ser igual a 3',
                'Probabilidade de X ser menor que 3',
                'Probabilidade de X ser diferente de 3'
            ],
            correta: 0,
            explicacao: 'P(X > 3) lê-se "probabilidade de X ser maior que 3".'
        },
        {
            id: 146,
            pergunta: 'Como se lê P(X ≤ 5)?',
            opcoes: [
                'Probabilidade de X ser menor ou igual a 5',
                'Probabilidade de X ser igual a 5',
                'Probabilidade de X ser maior que 5',
                'Probabilidade de X ser diferente de 5'
            ],
            correta: 0,
            explicacao: 'P(X ≤ 5) lê-se "probabilidade de X ser menor ou igual a 5".'
        },

        // ---- Variável Aleatória Discreta (8 perguntas) ----
        {
            id: 147,
            pergunta: 'O que é uma Variável Aleatória Discreta?',
            opcoes: [
                'Assume valores contáveis, geralmente números inteiros (0, 1, 2, ...)',
                'Assume valores em um intervalo contínuo',
                'Assume apenas valores negativos',
                'Assume valores entre 0 e 1'
            ],
            correta: 0,
            explicacao: 'Variável Aleatória Discreta assume valores contáveis, geralmente números inteiros (0, 1, 2, 3, ...).'
        },
        {
            id: 148,
            pergunta: 'Qual é um exemplo de Variável Aleatória Discreta?',
            opcoes: [
                'Número de caras em 5 lançamentos de moeda',
                'Altura de uma pessoa',
                'Peso de um produto',
                'Temperatura de uma cidade'
            ],
            correta: 0,
            explicacao: 'Número de caras é discreto (0, 1, 2, 3, 4, 5). Altura, peso e temperatura são contínuos.'
        },
        {
            id: 149,
            pergunta: 'Qual é um exemplo de Variável Aleatória Discreta?',
            opcoes: [
                'Número de clientes em uma loja por hora',
                'Velocidade de um carro',
                'Tempo de espera em uma fila',
                'Pressão arterial'
            ],
            correta: 0,
            explicacao: 'Número de clientes é discreto (0, 1, 2, 3, ...). Velocidade, tempo e pressão são contínuos.'
        },
        {
            id: 150,
            pergunta: 'Qual é um exemplo de Variável Aleatória Discreta?',
            opcoes: [
                'Número de filhos em uma família',
                'Altura de uma pessoa',
                'Peso de um produto',
                'Temperatura de uma cidade'
            ],
            correta: 0,
            explicacao: 'Número de filhos é discreto (0, 1, 2, 3, ...). Altura, peso e temperatura são contínuos.'
        },
        {
            id: 151,
            pergunta: 'Qual é um exemplo de Variável Aleatória Discreta?',
            opcoes: [
                'Número de chamadas em um call center',
                'Distância percorrida',
                'Volume de água',
                'Nível de glicose'
            ],
            correta: 0,
            explicacao: 'Número de chamadas é discreto (0, 1, 2, 3, ...). Distância, volume e glicose são contínuos.'
        },
        {
            id: 152,
            pergunta: 'Qual é um exemplo de Variável Aleatória Discreta?',
            opcoes: [
                'Número de peças defeituosas em um lote',
                'Salário de um funcionário',
                'Duração de uma bateria',
                'Área de um terreno'
            ],
            correta: 0,
            explicacao: 'Número de peças defeituosas é discreto (0, 1, 2, ...). Salário, duração e área são contínuos.'
        },
        {
            id: 153,
            pergunta: 'Os valores de uma variável discreta podem ser:',
            opcoes: [
                'Listados um a um (0, 1, 2, 3, ...)',
                'Qualquer número real em um intervalo',
                'Apenas números negativos',
                'Apenas números entre 0 e 1'
            ],
            correta: 0,
            explicacao: 'Os valores de uma variável discreta podem ser listados um a um, pois são contáveis.'
        },
        {
            id: 154,
            pergunta: 'Variáveis discretas normalmente contam:',
            opcoes: [
                'Algo (número de ocorrências, quantidade)',
                'Medem algo (altura, peso, tempo)',
                'Valores em um intervalo contínuo',
                'Qualquer número real'
            ],
            correta: 0,
            explicacao: 'Variáveis discretas normalmente contam algo (número de ocorrências, quantidade de itens).'
        },

        // ---- Variável Aleatória Contínua (8 perguntas) ----
        {
            id: 155,
            pergunta: 'O que é uma Variável Aleatória Contínua?',
            opcoes: [
                'Assume valores em um intervalo contínuo, podendo ser qualquer número real',
                'Assume valores contáveis (0, 1, 2, ...)',
                'Assume apenas números inteiros',
                'Assume apenas valores entre 0 e 1'
            ],
            correta: 0,
            explicacao: 'Variável Aleatória Contínua assume valores em um intervalo contínuo, podendo ser qualquer número real.'
        },
        {
            id: 156,
            pergunta: 'Qual é um exemplo de Variável Aleatória Contínua?',
            opcoes: [
                'Altura de uma pessoa',
                'Número de caras em 5 lançamentos',
                'Número de clientes em uma loja',
                'Número de filhos em uma família'
            ],
            correta: 0,
            explicacao: 'Altura é contínua (1,70m; 1,71m; 1,72m...). Os demais são discretos.'
        },
        {
            id: 157,
            pergunta: 'Qual é um exemplo de Variável Aleatória Contínua?',
            opcoes: [
                'Peso de um produto',
                'Número de chamadas em um call center',
                'Número de peças defeituosas',
                'Número de votos em uma eleição'
            ],
            correta: 0,
            explicacao: 'Peso é contínuo (2,5kg; 2,51kg; 2,52kg...). Os demais são discretos.'
        },
        {
            id: 158,
            pergunta: 'Qual é um exemplo de Variável Aleatória Contínua?',
            opcoes: [
                'Tempo de espera em uma fila',
                'Número de acidentes em um cruzamento',
                'Número de nascimentos em um hospital',
                'Número de produtos comprados'
            ],
            correta: 0,
            explicacao: 'Tempo de espera é contínuo (5min; 5,1min; 5,2min...). Os demais são discretos.'
        },
        {
            id: 159,
            pergunta: 'Qual é um exemplo de Variável Aleatória Contínua?',
            opcoes: [
                'Temperatura de uma cidade',
                'Número de clientes em uma fila',
                'Número de Ases em uma mão de cartas',
                'Número de pessoas que disseram "Sim"'
            ],
            correta: 0,
            explicacao: 'Temperatura é contínua (25°C; 25,1°C; 25,2°C...). Os demais são discretos.'
        },
        {
            id: 160,
            pergunta: 'Qual é um exemplo de Variável Aleatória Contínua?',
            opcoes: [
                'Velocidade de um carro',
                'Número de passageiros em um ônibus',
                'Número de votos em uma seção eleitoral',
                'Número de chamadas recebidas'
            ],
            correta: 0,
            explicacao: 'Velocidade é contínua (80km/h; 80,1km/h; 80,2km/h...). Os demais são discretos.'
        },
        {
            id: 161,
            pergunta: 'Os valores de uma variável contínua:',
            opcoes: [
                'Não podem ser listados um a um (são infinitos em qualquer intervalo)',
                'Podem ser listados um a um',
                'São apenas números inteiros',
                'São apenas números entre 0 e 1'
            ],
            correta: 0,
            explicacao: 'Os valores de uma variável contínua não podem ser listados um a um, pois são infinitos em qualquer intervalo.'
        },
        {
            id: 162,
            pergunta: 'Variáveis contínuas normalmente medem:',
            opcoes: [
                'Algo (altura, peso, tempo, temperatura)',
                'Contam algo (número de ocorrências)',
                'Valores contáveis',
                'Apenas números inteiros'
            ],
            correta: 0,
            explicacao: 'Variáveis contínuas normalmente medem algo (altura, peso, tempo, temperatura, etc.).'
        },

        // ---- Como Construir uma Variável Aleatória (8 perguntas) ----
        {
            id: 163,
            pergunta: 'Qual é o primeiro passo para construir uma Variável Aleatória?',
            opcoes: [
                'Identificar o Espaço Amostral (todos os resultados possíveis)',
                'Definir a regra de associação',
                'Escrever a variável aleatória',
                'Calcular as probabilidades'
            ],
            correta: 0,
            explicacao: 'O primeiro passo é identificar o Espaço Amostral, listando todos os resultados possíveis do experimento.'
        },
        {
            id: 164,
            pergunta: 'Qual é o segundo passo para construir uma Variável Aleatória?',
            opcoes: [
                'Definir a regra de associação (que número será atribuído a cada resultado)',
                'Identificar o Espaço Amostral',
                'Escrever a variável aleatória',
                'Calcular as probabilidades'
            ],
            correta: 0,
            explicacao: 'O segundo passo é definir a regra de associação, determinando que número será atribuído a cada resultado.'
        },
        {
            id: 165,
            pergunta: 'Qual é o terceiro passo para construir uma Variável Aleatória?',
            opcoes: [
                'Escrever a variável aleatória X e seus valores possíveis',
                'Identificar o Espaço Amostral',
                'Definir a regra de associação',
                'Calcular as probabilidades'
            ],
            correta: 0,
            explicacao: 'O terceiro passo é escrever a variável aleatória X e seus valores possíveis.'
        },
        {
            id: 166,
            pergunta: 'No lançamento de duas moedas, qual é a variável aleatória para "número de caras"?',
            opcoes: [
                'X ∈ {0, 1, 2}, com P(X=0)=1/4, P(X=1)=1/2, P(X=2)=1/4',
                'X ∈ {0, 1}, com P(X=0)=1/2, P(X=1)=1/2',
                'X ∈ {1, 2, 3, 4}, com P(X)=1/4',
                'X ∈ {CC, CK, KC, KK}'
            ],
            correta: 0,
            explicacao: 'Para duas moedas, X = número de caras: X ∈ {0, 1, 2}, com probabilidades 1/4, 1/2 e 1/4 respectivamente.'
        },
        {
            id: 167,
            pergunta: 'No lançamento de uma moeda, qual é a variável aleatória para "número de caras"?',
            opcoes: [
                'X ∈ {0, 1}, com P(X=0)=1/2, P(X=1)=1/2',
                'X ∈ {0, 1, 2}, com P(X=0)=1/4, P(X=1)=1/2, P(X=2)=1/4',
                'X ∈ {C, K}',
                'X ∈ {0, 1}, com P(X=0)=1/4, P(X=1)=3/4'
            ],
            correta: 0,
            explicacao: 'Para uma moeda, X = número de caras: X ∈ {0, 1}, com probabilidades 1/2 e 1/2.'
        },
        {
            id: 168,
            pergunta: 'No lançamento de um dado, qual é a variável aleatória para "número que aparece"?',
            opcoes: [
                'X ∈ {1, 2, 3, 4, 5, 6}, com P(X)=1/6 para cada',
                'X ∈ {0, 1, 2, 3, 4, 5, 6}, com P(X)=1/7 para cada',
                'X ∈ {1, 2, 3, 4, 5, 6}, com P(X)=1/6 para pares e 0 para ímpares',
                'X ∈ {1, 2, 3, 4, 5, 6}, com P(X)=1/6 para ímpares e 0 para pares'
            ],
            correta: 0,
            explicacao: 'Para um dado, X = número que aparece: X ∈ {1, 2, 3, 4, 5, 6}, com P(X) = 1/6 para cada valor.'
        },
        {
            id: 169,
            pergunta: 'Qual é a variável aleatória para "número de Ases" ao tirar uma carta de um baralho?',
            opcoes: [
                'X ∈ {0, 1}, com P(X=0)=48/52, P(X=1)=4/52',
                'X ∈ {0, 1, 2, 3, 4}, com P(X)=1/5 para cada',
                'X ∈ {0, 1}, com P(X=0)=4/52, P(X=1)=48/52',
                'X ∈ {1, 2, 3, 4}, com P(X)=1/4 para cada'
            ],
            correta: 0,
            explicacao: 'X = número de Ases: X ∈ {0, 1}, com P(X=0)=48/52 e P(X=1)=4/52.'
        },
        {
            id: 170,
            pergunta: 'Qual é a diferença entre X (maiúsculo) e x (minúsculo) na notação de variável aleatória?',
            opcoes: [
                'X é a variável (antes de observar), x é um valor específico',
                'X é um valor específico, x é a variável',
                'X é a probabilidade, x é a variável',
                'Não há diferença, são a mesma coisa'
            ],
            correta: 0,
            explicacao: 'X (maiúsculo) é a variável aleatória (antes de observar). x (minúsculo) é um valor específico que a variável pode assumir.'
        },

        // ==========================================
        // AULA 3: FUNÇÃO DE PROBABILIDADE (32 perguntas)
        // ==========================================

        // ---- Função de Probabilidade para Discretas (8 perguntas) ----
        {
            id: 171,
            pergunta: 'O que é a Função de Probabilidade para uma variável discreta?',
            opcoes: [
                'Uma função f(x) = P(X = x) que associa probabilidades a cada valor da variável',
                'Uma função que sempre retorna 1',
                'Uma função que retorna 0 para todos os valores',
                'Uma função que associa probabilidades a intervalos'
            ],
            correta: 0,
            explicacao: 'A Função de Probabilidade para variáveis discretas é f(x) = P(X = x), associando probabilidades a cada valor específico.'
        },
        {
            id: 172,
            pergunta: 'Qual é a primeira condição para uma Função de Probabilidade discreta?',
            opcoes: [
                'f(x) = P(X = x) ≥ 0 (não negatividade)',
                'f(x) = P(X = x) ≤ 0',
                'f(x) = P(X = x) = 1 para todo x',
                'f(x) = P(X = x) = 0 para todo x'
            ],
            correta: 0,
            explicacao: 'A primeira condição é a não negatividade: f(x) = P(X = x) ≥ 0 para todo x. A probabilidade nunca é negativa.'
        },
        {
            id: 173,
            pergunta: 'Qual é a segunda condição para uma Função de Probabilidade discreta?',
            opcoes: [
                'Σ f(x) = Σ P(X = x) = 1 (soma total = 1)',
                'Σ f(x) = 0',
                'Σ f(x) = n (número total de elementos)',
                'Σ f(x) = 100'
            ],
            correta: 0,
            explicacao: 'A segunda condição é que a soma de todas as probabilidades seja 1: Σ f(x) = Σ P(X = x) = 1.'
        },
        {
            id: 174,
            pergunta: 'Para uma moeda justa, qual é a função de probabilidade de X = número de caras?',
            opcoes: [
                'f(0) = 1/2, f(1) = 1/2',
                'f(0) = 1/4, f(1) = 3/4',
                'f(0) = 1/3, f(1) = 2/3',
                'f(0) = 0, f(1) = 1'
            ],
            correta: 0,
            explicacao: 'Para uma moeda justa: f(0) = P(X=0) = 1/2, f(1) = P(X=1) = 1/2.'
        },
        {
            id: 175,
            pergunta: 'Para duas moedas, qual é a função de probabilidade de X = número de caras?',
            opcoes: [
                'f(0) = 1/4, f(1) = 1/2, f(2) = 1/4',
                'f(0) = 1/3, f(1) = 1/3, f(2) = 1/3',
                'f(0) = 1/2, f(1) = 1/4, f(2) = 1/4',
                'f(0) = 1/4, f(1) = 1/4, f(2) = 1/2'
            ],
            correta: 0,
            explicacao: 'Para duas moedas: f(0) = 1/4, f(1) = 2/4 = 1/2, f(2) = 1/4.'
        },
        {
            id: 176,
            pergunta: 'Para um dado justo, qual é a função de probabilidade de X = número que aparece?',
            opcoes: [
                'f(x) = 1/6 para x = 1, 2, 3, 4, 5, 6',
                'f(x) = 1/2 para x = 1, 3, 5 e 0 para x = 2, 4, 6',
                'f(x) = 1/2 para x = 2, 4, 6 e 0 para x = 1, 3, 5',
                'f(x) = 1 para x = 1 e 0 para os demais'
            ],
            correta: 0,
            explicacao: 'Para um dado justo: f(x) = 1/6 para x = 1, 2, 3, 4, 5, 6.'
        },
        {
            id: 177,
            pergunta: 'Para uma urna com 5 vermelhas e 3 azuis, qual é P(X=vermelha)?',
            opcoes: [
                '5/8 = 0,625 = 62,5%',
                '3/8 = 0,375 = 37,5%',
                '5/3 = 1,667 = 166,7%',
                '3/5 = 0,6 = 60%'
            ],
            correta: 0,
            explicacao: 'P(vermelha) = 5/8 = 0,625 = 62,5%.'
        },
        {
            id: 178,
            pergunta: 'Para uma urna com 5 vermelhas e 3 azuis, qual é P(X=azul)?',
            opcoes: [
                '3/8 = 0,375 = 37,5%',
                '5/8 = 0,625 = 62,5%',
                '3/5 = 0,6 = 60%',
                '5/3 = 1,667 = 166,7%'
            ],
            correta: 0,
            explicacao: 'P(azul) = 3/8 = 0,375 = 37,5%.'
        },

        // ---- Função Densidade para Contínuas (8 perguntas) ----
        {
            id: 179,
            pergunta: 'O que é a Função Densidade de Probabilidade (f.d.p.)?',
            opcoes: [
                'Uma função f(x) que descreve a probabilidade de uma variável contínua em intervalos',
                'Uma função que dá a probabilidade exata de cada valor',
                'Uma função que sempre retorna 1',
                'Uma função que retorna 0 para todos os valores'
            ],
            correta: 0,
            explicacao: 'A Função Densidade de Probabilidade descreve a probabilidade de uma variável contínua em intervalos, através da área sob a curva.'
        },
        {
            id: 180,
            pergunta: 'Qual é a primeira condição para uma Função Densidade de Probabilidade?',
            opcoes: [
                'f(x) ≥ 0 para todo x (não negatividade)',
                'f(x) ≤ 0 para todo x',
                'f(x) = 1 para todo x',
                'f(x) = 0 para todo x'
            ],
            correta: 0,
            explicacao: 'A primeira condição é a não negatividade: f(x) ≥ 0 para todo x.'
        },
        {
            id: 181,
            pergunta: 'Qual é a segunda condição para uma Função Densidade de Probabilidade?',
            opcoes: [
                '∫ f(x) dx = 1 (área total sob a curva = 1)',
                '∫ f(x) dx = 0',
                'Σ f(x) = 1',
                '∫ f(x) dx = n'
            ],
            correta: 0,
            explicacao: 'A segunda condição é que a área total sob a curva seja 1: ∫ f(x) dx = 1.'
        },
        {
            id: 182,
            pergunta: 'Para uma variável contínua, qual é a probabilidade de um valor exato P(X = a)?',
            opcoes: [
                'P(X = a) = 0',
                'P(X = a) = 1',
                'P(X = a) = f(a)',
                'P(X = a) = a'
            ],
            correta: 0,
            explicacao: 'Para variáveis contínuas, a probabilidade de um valor exato é sempre zero: P(X = a) = 0.'
        },
        {
            id: 183,
            pergunta: 'Como calculamos P(a ≤ X ≤ b) para uma variável contínua?',
            opcoes: [
                'P(a ≤ X ≤ b) = ∫ f(x) dx (área sob a curva entre a e b)',
                'P(a ≤ X ≤ b) = f(a) + f(b)',
                'P(a ≤ X ≤ b) = f(a) × f(b)',
                'P(a ≤ X ≤ b) = f(b) − f(a)'
            ],
            correta: 0,
            explicacao: 'Para variáveis contínuas, P(a ≤ X ≤ b) = ∫ f(x) dx, calculando a área sob a curva entre a e b.'
        },
        {
            id: 184,
            pergunta: 'Para uma distribuição uniforme contínua f(x) = 1 em [0, 1], qual é P(0 ≤ X ≤ 0,5)?',
            opcoes: [
                '0,5',
                '0,25',
                '0,75',
                '1'
            ],
            correta: 0,
            explicacao: 'P(0 ≤ X ≤ 0,5) = ∫₀⁰·⁵ 1 dx = 0,5.'
        },
        {
            id: 185,
            pergunta: 'Para uma distribuição uniforme contínua f(x) = 1 em [0, 1], qual é P(0,25 ≤ X ≤ 0,75)?',
            opcoes: [
                '0,5',
                '0,25',
                '0,75',
                '1'
            ],
            correta: 0,
            explicacao: 'P(0,25 ≤ X ≤ 0,75) = ∫₀·²⁵⁰·⁷⁵ 1 dx = 0,5.'
        },
        {
            id: 186,
            pergunta: 'Qual é a diferença entre função de probabilidade (discreta) e função densidade (contínua)?',
            opcoes: [
                'Discreta: f(x) = P(X = x). Contínua: f(x) é densidade, P(X = a) = 0',
                'Discreta: f(x) é densidade. Contínua: f(x) = P(X = x)',
                'Não há diferença, são a mesma coisa',
                'Discreta: usa integral. Contínua: usa soma'
            ],
            correta: 0,
            explicacao: 'Para discretas, f(x) = P(X = x). Para contínuas, f(x) é densidade e P(X = a) = 0.'
        },

        // ---- Exemplos de Funções de Probabilidade (8 perguntas) ----
        {
            id: 187,
            pergunta: 'Uma variável discreta X tem f(0) = 0,2, f(1) = 0,5, f(2) = 0,3. Isso é uma função de probabilidade válida?',
            opcoes: [
                'Sim, pois soma = 1 e todas as probabilidades ≥ 0',
                'Não, pois a soma é diferente de 1',
                'Não, pois há valores negativos',
                'Sim, pois todas as probabilidades são positivas'
            ],
            correta: 0,
            explicacao: 'Sim, é válida pois 0,2 + 0,5 + 0,3 = 1 e todas as probabilidades são ≥ 0.'
        },
        {
            id: 188,
            pergunta: 'Uma variável discreta X tem f(0) = 0,3, f(1) = 0,4, f(2) = 0,4. Isso é uma função de probabilidade válida?',
            opcoes: [
                'Não, pois a soma = 1,1 > 1',
                'Sim, pois soma = 1',
                'Sim, pois todas as probabilidades são ≥ 0',
                'Não, pois há valores negativos'
            ],
            correta: 0,
            explicacao: 'Não é válida pois 0,3 + 0,4 + 0,4 = 1,1, que é maior que 1. A soma deve ser exatamente 1.'
        },
        {
            id: 189,
            pergunta: 'Uma variável discreta X tem f(0) = -0,1, f(1) = 0,6, f(2) = 0,5. Isso é uma função de probabilidade válida?',
            opcoes: [
                'Não, pois há probabilidade negativa (-0,1)',
                'Sim, pois soma = 1',
                'Sim, pois todas as probabilidades são ≥ 0',
                'Não, pois a soma = 1'
            ],
            correta: 0,
            explicacao: 'Não é válida pois f(0) = -0,1 é negativo. Probabilidades nunca podem ser negativas.'
        },
        {
            id: 190,
            pergunta: 'Uma variável discreta X tem f(0) = 0,5, f(1) = 0,3, f(2) = 0,2. Qual é P(X ≤ 1)?',
            opcoes: [
                '0,8',
                '0,5',
                '0,3',
                '0,2'
            ],
            correta: 0,
            explicacao: 'P(X ≤ 1) = f(0) + f(1) = 0,5 + 0,3 = 0,8.'
        },
        {
            id: 191,
            pergunta: 'Uma variável discreta X tem f(0) = 0,5, f(1) = 0,3, f(2) = 0,2. Qual é P(X > 1)?',
            opcoes: [
                '0,2',
                '0,5',
                '0,8',
                '0,3'
            ],
            correta: 0,
            explicacao: 'P(X > 1) = f(2) = 0,2.'
        },
        {
            id: 192,
            pergunta: 'Uma variável discreta X tem f(0) = 1/6, f(1) = 2/6, f(2) = 3/6. Qual é P(X = 1)?',
            opcoes: [
                '2/6 = 1/3',
                '1/6',
                '3/6 = 1/2',
                '2/6 = 1/3 e 3/6 = 1/2'
            ],
            correta: 0,
            explicacao: 'P(X = 1) = f(1) = 2/6 = 1/3.'
        },
        {
            id: 193,
            pergunta: 'Para uma distribuição uniforme contínua f(x) = 1/2 em [0, 2], qual é a área total sob a curva?',
            opcoes: [
                '1',
                '0,5',
                '2',
                '4'
            ],
            correta: 0,
            explicacao: 'A área total é ∫₀² (1/2) dx = (1/2) × 2 = 1.'
        },
        {
            id: 194,
            pergunta: 'Para uma distribuição uniforme contínua f(x) = 1/2 em [0, 2], qual é P(0 ≤ X ≤ 1)?',
            opcoes: [
                '0,5',
                '0,25',
                '0,75',
                '1'
            ],
            correta: 0,
            explicacao: 'P(0 ≤ X ≤ 1) = ∫₀¹ (1/2) dx = (1/2) × 1 = 0,5.'
        },

        // ---- Comparação Discreta vs Contínua (8 perguntas) ----
        {
            id: 195,
            pergunta: 'Na função de probabilidade discreta, a soma de todas as probabilidades é:',
            opcoes: [
                'Σ f(x) = 1',
                'Σ f(x) = 0',
                'Σ f(x) = n',
                'Σ f(x) = 100'
            ],
            correta: 0,
            explicacao: 'Na função de probabilidade discreta, a soma de todas as probabilidades é Σ f(x) = 1.'
        },
        {
            id: 196,
            pergunta: 'Na função densidade de probabilidade contínua, a área total sob a curva é:',
            opcoes: [
                '∫ f(x) dx = 1',
                '∫ f(x) dx = 0',
                '∫ f(x) dx = n',
                '∫ f(x) dx = 100'
            ],
            correta: 0,
            explicacao: 'Na função densidade contínua, a área total sob a curva é ∫ f(x) dx = 1.'
        },
        {
            id: 197,
            pergunta: 'Para variáveis discretas, a probabilidade é calculada como:',
            opcoes: [
                'P(X = x) = f(x)',
                'P(X = x) = ∫ f(x) dx',
                'P(X = x) = f(x) × dx',
                'P(X = x) = 0'
            ],
            correta: 0,
            explicacao: 'Para variáveis discretas, P(X = x) = f(x), onde f(x) é a função de probabilidade.'
        },
        {
            id: 198,
            pergunta: 'Para variáveis contínuas, a probabilidade de um valor exato é:',
            opcoes: [
                'P(X = a) = 0',
                'P(X = a) = f(a)',
                'P(X = a) = ∫ f(x) dx',
                'P(X = a) = f(a) × dx'
            ],
            correta: 0,
            explicacao: 'Para variáveis contínuas, a probabilidade de um valor exato é sempre zero: P(X = a) = 0.'
        },
        {
            id: 199,
            pergunta: 'Qual gráfico representa uma função de probabilidade discreta?',
            opcoes: [
                'Barras isoladas (cada barra representa um valor)',
                'Uma curva suave (como um sino)',
                'Uma linha reta horizontal',
                'Um círculo'
            ],
            correta: 0,
            explicacao: 'Funções de probabilidade discretas são representadas por barras isoladas, cada uma representando um valor específico.'
        },
        {
            id: 200,
            pergunta: 'Qual gráfico representa uma função densidade de probabilidade contínua?',
            opcoes: [
                'Uma curva suave (como um sino ou exponencial)',
                'Barras isoladas',
                'Uma linha reta vertical',
                'Pontos isolados'
            ],
            correta: 0,
            explicacao: 'Funções densidade contínuas são representadas por curvas suaves, onde a área sob a curva representa probabilidade.'
        },
        {
            id: 201,
            pergunta: 'Para variáveis discretas, a probabilidade P(X = x) pode ser:',
            opcoes: [
                'Qualquer valor entre 0 e 1, desde que a soma seja 1',
                'Sempre 0',
                'Sempre 1',
                'Apenas 0 ou 1'
            ],
            correta: 0,
            explicacao: 'Para variáveis discretas, P(X = x) pode ser qualquer valor entre 0 e 1, desde que a soma de todas as probabilidades seja 1.'
        },
        {
            id: 202,
            pergunta: 'Uma distribuição de probabilidade discreta é válida quando:',
            opcoes: [
                'f(x) ≥ 0 para todo x e Σ f(x) = 1',
                'f(x) ≥ 0 para todo x e Σ f(x) = 0',
                'f(x) ≤ 0 para todo x e Σ f(x) = 1',
                'f(x) = 1 para todo x'
            ],
            correta: 0,
            explicacao: 'Uma distribuição discreta é válida quando f(x) ≥ 0 (não negatividade) e Σ f(x) = 1 (soma total = 1).'
        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (160+ no total)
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
    // FUNÇÃO PARA SELECIONAR 6 DO MÓDULO 7 + 4 DOS ANTERIORES
    // ============================================
    function selecionarPerguntas() {
        // Separa as perguntas por módulo
        const perguntasModulo7 = PERGUNTAS_PREPARADAS.filter(p => p.id >= 101 && p.id <= 202);
        const perguntasAnteriores = PERGUNTAS_PREPARADAS.filter(p => p.id >= 1 && p.id <= 64);

        // Embaralha cada grupo
        const mod7Embaralhadas = shuffleArray([...perguntasModulo7]);
        const anterioresEmbaralhadas = shuffleArray([...perguntasAnteriores]);

        // Seleciona 6 do módulo 7 e 4 dos anteriores
        const selecionadas = [
            ...mod7Embaralhadas.slice(0, 6),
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

            // Identifica se é do módulo 7 ou anterior
            const isModulo7 = pergunta.id >= 101 && pergunta.id <= 202;
            const topicLabel = isModulo7 ? 'Módulo 7' : 'Revisão';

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
                    <span class="exercise-topic ${isModulo7 ? 'mod7' : 'revisao'}">${topicLabel}</span>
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
            btnProximoModulo.textContent = '🚀 Avançar para Módulo 8 →';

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
            window.location.href = '../modulo8/aula1.html';
        } else {
            alert('Você precisa ser aprovado (7 acertos) para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 7 (Ferramentas da Probabilidade) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (160+ no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 7 (${PERGUNTAS_MODULO7.length})`);
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('📋 Distribuição: 6 perguntas do Módulo 7 + 4 dos módulos anteriores');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});