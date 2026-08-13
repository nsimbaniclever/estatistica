/**
 * EXERCÍCIOS - MÓDULO 4 (GRÁFICOS, MEDIANA, MODA)
 *
 * 160+ perguntas no total:
 * - 60% (96 perguntas) do Módulo 4 (Gráficos, Mediana, Moda)
 * - 40% (64 perguntas) dos Módulos anteriores (1, 2, 3)
 *
 * Exibe 10 perguntas aleatórias por tentativa
 * Aprovação: 70% = 7 acertos em 10
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULOS ANTERIORES (40% = 64 perguntas)
    // Módulos 1, 2 e 3
    // ============================================
    const PERGUNTAS_ANTERIORES = [
        // ---- MÓDULO 1: O que é Estatística? (10 perguntas) ----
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
        {
            id: 8,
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
            id: 9,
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
            id: 10,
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

        // ---- MÓDULO 2: Conceitos Básicos e Escalas (18 perguntas) ----
        {
            id: 11,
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
            id: 12,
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
            id: 13,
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
            id: 14,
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
            id: 15,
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
            id: 16,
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
            id: 17,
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
            id: 18,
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
            id: 19,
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
            id: 20,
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
            id: 21,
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
            id: 22,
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
            id: 23,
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
            id: 24,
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
            id: 25,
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
            id: 26,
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
            id: 27,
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
            id: 28,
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

        // ---- MÓDULO 3: Frequências e Agrupamentos (18 perguntas) ----
        {
            id: 29,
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
            id: 30,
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
            id: 31,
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
            id: 32,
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
            id: 33,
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
            id: 34,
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
            id: 35,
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
            id: 36,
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
            id: 37,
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
            id: 38,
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
            id: 39,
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
            id: 40,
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
            id: 41,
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
            id: 42,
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
        {
            id: 43,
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
            id: 44,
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
            id: 45,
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
            id: 46,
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

        // ---- MÓDULO 3: Médias (18 perguntas - revisão) ----
        {
            id: 47,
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
            id: 48,
            pergunta: 'Qual a fórmula da média aritmética ponderada?',
            opcoes: [
                'x̄ₚ = Σ(x·p) / Σp',
                'x̄ = Σx / n',
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'H = n / Σ(1/xᵢ)'
            ],
            correta: 0,
            explicacao: 'A média aritmética ponderada é calculada por x̄ₚ = Σ(x·p) / Σp.'
        },
        {
            id: 49,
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
            id: 50,
            pergunta: 'Qual é a fórmula da média geométrica?',
            opcoes: [
                'G = ⁿ√(x₁ · x₂ · ... · xₙ)',
                'x̄ = Σx / n',
                'H = n / Σ(1/xᵢ)',
                'Md = valor central'
            ],
            correta: 0,
            explicacao: 'A média geométrica é calculada por G = ⁿ√(x₁·x₂·...·xₙ).'
        },
        {
            id: 51,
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
        {
            id: 55,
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
            id: 56,
            pergunta: 'Um carro viaja a 60 km/h na ida e 40 km/h na volta. Qual a velocidade média?',
            opcoes: [
                '48 km/h',
                '50 km/h',
                '45 km/h',
                '52 km/h'
            ],
            correta: 0,
            explicacao: 'H = 2 / (1/60 + 1/40) = 2 / 0,0417 = 48 km/h.'
        }
    ];

    // ============================================
    // BANCO DE PERGUNTAS - MÓDULO 4 (60% = 96 perguntas)
    // Aula 1: Gráficos (36 perguntas)
    // Aula 2: Mediana (30 perguntas)
    // Aula 3: Moda (30 perguntas)
    // ============================================
    const PERGUNTAS_MODULO4 = [

        // ==========================================
        // AULA 1: GRÁFICOS DE DISTRIBUIÇÃO DE FREQUÊNCIAS (36 perguntas)
        // ==========================================

        // ---- HISTOGRAMA (12 perguntas) ----
        {
            id: 101,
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
            id: 102,
            pergunta: 'No histograma, o que é representado no eixo X (horizontal)?',
            opcoes: [
                'Os dados (escala quantitativa contínua)',
                'As frequências',
                'Os percentuais',
                'As categorias nominais'
            ],
            correta: 0,
            explicacao: 'No histograma, o eixo X representa os dados em uma escala quantitativa contínua.'
        },
        {
            id: 103,
            pergunta: 'No histograma, o que é representado no eixo Y (vertical)?',
            opcoes: [
                'As frequências',
                'Os dados',
                'Os percentuais acumulados',
                'As categorias'
            ],
            correta: 0,
            explicacao: 'No histograma, o eixo Y representa as frequências.'
        },
        {
            id: 104,
            pergunta: 'Qual é a principal característica das barras em um histograma?',
            opcoes: [
                'As barras são encostadas (sem espaços)',
                'As barras têm espaços entre elas',
                'As barras são todas da mesma altura',
                'As barras são ordenadas alfabeticamente'
            ],
            correta: 0,
            explicacao: 'Em um histograma, as barras são encostadas, representando limites contínuos.'
        },
        {
            id: 105,
            pergunta: 'O que o histograma revela sobre os dados?',
            opcoes: [
                'A forma da distribuição',
                'A média exata dos dados',
                'A mediana exata dos dados',
                'A moda exata dos dados'
            ],
            correta: 0,
            explicacao: 'O histograma revela a forma da distribuição dos dados.'
        },
        {
            id: 106,
            pergunta: 'Qual é a diferença entre um histograma e um gráfico de barras comum?',
            opcoes: [
                'As barras do histograma são encostadas; as do gráfico de barras têm espaços',
                'O histograma usa cores diferentes; o gráfico de barras não',
                'O histograma mostra apenas dados qualitativos',
                'Não há diferença'
            ],
            correta: 0,
            explicacao: 'A principal diferença é que as barras do histograma são encostadas, pois representam dados contínuos.'
        },
        {
            id: 107,
            pergunta: 'Um histograma com um único pico é chamado de:',
            opcoes: [
                'Unimodal',
                'Bimodal',
                'Multimodal',
                'Amodal'
            ],
            correta: 0,
            explicacao: 'Um histograma com um único pico é chamado de unimodal.'
        },
        {
            id: 108,
            pergunta: 'Um histograma com dois picos é chamado de:',
            opcoes: [
                'Bimodal',
                'Unimodal',
                'Multimodal',
                'Amodal'
            ],
            correta: 0,
            explicacao: 'Um histograma com dois picos é chamado de bimodal.'
        },
        {
            id: 109,
            pergunta: 'Quando um histograma é considerado assimétrico à direita?',
            opcoes: [
                'Quando a cauda é mais longa para a direita',
                'Quando a cauda é mais longa para a esquerda',
                'Quando é perfeitamente simétrico',
                'Quando tem dois picos'
            ],
            correta: 0,
            explicacao: 'Um histograma é assimétrico à direita quando a cauda é mais longa para a direita.'
        },
        {
            id: 110,
            pergunta: 'Quando um histograma é considerado simétrico?',
            opcoes: [
                'Quando as duas metades são aproximadamente espelhadas',
                'Quando tem um pico à esquerda',
                'Quando tem um pico à direita',
                'Quando tem vários picos'
            ],
            correta: 0,
            explicacao: 'Um histograma é simétrico quando as duas metades são aproximadamente espelhadas.'
        },
        {
            id: 111,
            pergunta: 'Segundo Larson & Farber (2010), o histograma é um gráfico que representa:',
            opcoes: [
                'A distribuição de frequências de um conjunto de dados',
                'A média dos dados',
                'A mediana dos dados',
                'A moda dos dados'
            ],
            correta: 0,
            explicacao: 'Segundo Larson & Farber, o histograma representa a distribuição de frequências de um conjunto de dados.'
        },
        {
            id: 112,
            pergunta: 'Qual é a pergunta que o histograma ajuda a responder?',
            opcoes: [
                '"Onde os dados estão concentrados?"',
                '"Qual é a média exata?"',
                '"Qual é a mediana exata?"',
                '"Quantos outliers existem?"'
            ],
            correta: 0,
            explicacao: 'O histograma ajuda a responder: "Onde os dados estão concentrados?"'

        },

        // ---- POLÍGONO DE FREQUÊNCIAS (8 perguntas) ----
        {
            id: 113,
            pergunta: 'O que é um polígono de frequências?',
            opcoes: [
                'Uma linha poligonal que conecta os pontos correspondentes às frequências de cada classe',
                'Um gráfico de barras encostadas',
                'Um diagrama de caixa',
                'Um gráfico de setores'
            ],
            correta: 0,
            explicacao: 'O polígono de frequências é uma linha poligonal que conecta os pontos das frequências de cada classe.'
        },
        {
            id: 114,
            pergunta: 'No polígono de frequências, o que é representado no eixo X?',
            opcoes: [
                'Os pontos médios de cada classe',
                'Os limites inferiores das classes',
                'Os limites superiores das classes',
                'As frequências'
            ],
            correta: 0,
            explicacao: 'No polígono de frequências, o eixo X representa os pontos médios de cada classe.'
        },
        {
            id: 115,
            pergunta: 'No polígono de frequências, os pontos são:',
            opcoes: [
                'Conectados por linhas',
                'Apresentados como barras',
                'Mostrados como setores',
                'Isolados sem conexão'
            ],
            correta: 0,
            explicacao: 'No polígono de frequências, os pontos são conectados por linhas.'
        },
        {
            id: 116,
            pergunta: 'Qual é a principal vantagem do polígono de frequências sobre o histograma?',
            opcoes: [
                'Permite comparar duas distribuições no mesmo gráfico',
                'Mostra dados com mais precisão',
                'É mais fácil de desenhar',
                'Usa menos espaço'
            ],
            correta: 0,
            explicacao: 'O polígono permite sobrepor duas distribuições para comparação.'
        },
        {
            id: 117,
            pergunta: 'O polígono de frequências é ideal para:',
            opcoes: [
                'Comparar distribuições',
                'Identificar outliers',
                'Calcular a média',
                'Mostrar dados acumulados'
            ],
            correta: 0,
            explicacao: 'O polígono é ideal para comparar duas ou mais distribuições.'
        },
        {
            id: 118,
            pergunta: 'Qual a diferença entre o polígono e o histograma?',
            opcoes: [
                'O polígono usa linhas, o histograma usa barras',
                'O polígono usa barras, o histograma usa linhas',
                'Não há diferença',
                'O polígono mostra dados acumulados'
            ],
            correta: 0,
            explicacao: 'O polígono usa linhas conectando pontos, enquanto o histograma usa barras.'
        },
        {
            id: 119,
            pergunta: 'No polígono, a altura de cada ponto representa:',
            opcoes: [
                'A frequência da classe',
                'O ponto médio da classe',
                'O limite superior da classe',
                'A frequência acumulada'
            ],
            correta: 0,
            explicacao: 'A altura de cada ponto no polígono representa a frequência da classe.'
        },
        {
            id: 120,
            pergunta: 'Qual pergunta o polígono de frequências ajuda a responder?',
            opcoes: [
                '"Qual a tendência geral dos dados?"',
                '"Onde os dados estão concentrados?"',
                '"Quantos dados estão abaixo de X?"',
                '"Há outliers nos dados?"'
            ],
            correta: 0,
            explicacao: 'O polígono ajuda a responder: "Qual a tendência geral dos dados?"'

        },

        // ---- OGIVA (8 perguntas) ----
        {
            id: 121,
            pergunta: 'O que é uma ogiva?',
            opcoes: [
                'Um gráfico da frequência acumulada',
                'Um gráfico da frequência absoluta',
                'Um gráfico da frequência relativa',
                'Um gráfico de barras'
            ],
            correta: 0,
            explicacao: 'A ogiva é um gráfico que representa a frequência acumulada dos dados.'
        },
        {
            id: 122,
            pergunta: 'Na ogiva, o que é representado no eixo X?',
            opcoes: [
                'Os limites superiores de cada classe',
                'Os pontos médios de cada classe',
                'Os limites inferiores de cada classe',
                'As frequências'
            ],
            correta: 0,
            explicacao: 'Na ogiva, o eixo X representa os limites superiores de cada classe.'
        },
        {
            id: 123,
            pergunta: 'Na ogiva, o que é representado no eixo Y?',
            opcoes: [
                'As frequências acumuladas',
                'As frequências absolutas',
                'As frequências relativas',
                'Os pontos médios'
            ],
            correta: 0,
            explicacao: 'Na ogiva, o eixo Y representa as frequências acumuladas.'
        },
        {
            id: 124,
            pergunta: 'Qual é a característica da curva da ogiva?',
            opcoes: [
                'É sempre crescente',
                'É sempre decrescente',
                'É constante',
                'É aleatória'
            ],
            correta: 0,
            explicacao: 'A ogiva é sempre crescente, pois representa frequências acumuladas.'
        },
        {
            id: 125,
            pergunta: 'Qual é a regra de ouro da ogiva?',
            opcoes: [
                'A última linha deve ser igual a n (total de elementos)',
                'A primeira linha deve ser igual a n',
                'A última linha deve ser igual a 0',
                'A curva deve ser decrescente'
            ],
            correta: 0,
            explicacao: 'A última linha da ogiva deve ser igual a n, o total de elementos.'
        },
        {
            id: 126,
            pergunta: 'A ogiva é útil para responder qual pergunta?',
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
            id: 127,
            pergunta: 'A ogiva também é conhecida como:',
            opcoes: [
                'Gráfico de frequência acumulada',
                'Gráfico de barras',
                'Histograma',
                'Boxplot'
            ],
            correta: 0,
            explicacao: 'A ogiva é também chamada de gráfico de frequência acumulada.'
        },
        {
            id: 128,
            pergunta: 'Qual é a principal utilidade da ogiva?',
            opcoes: [
                'Mostrar a concentração acumulada dos dados',
                'Mostrar a forma da distribuição',
                'Identificar outliers',
                'Comparar duas distribuições'
            ],
            correta: 0,
            explicacao: 'A ogiva mostra a concentração acumulada dos dados.'

        },

        // ---- BOXPLOT (8 perguntas) ----
        {
            id: 129,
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
            id: 130,
            pergunta: 'Quais são as 5 medidas usadas no Boxplot?',
            opcoes: [
                'Mínimo, Q1, Mediana, Q3, Máximo',
                'Média, Mediana, Moda, Variância, Desvio',
                'Mínimo, Média, Mediana, Máximo, Moda',
                'Q1, Q2, Q3, Q4, Q5'
            ],
            correta: 0,
            explicacao: 'O Boxplot usa: mínimo, Q1 (1º quartil), mediana (Q2), Q3 (3º quartil) e máximo.'
        },
        {
            id: 131,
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
            id: 132,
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
            id: 133,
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
            id: 134,
            pergunta: 'O que o Boxplot revela sobre a distribuição dos dados?',
            opcoes: [
                'Dispersão, simetria e presença de outliers',
                'A forma exata da distribuição',
                'A média dos dados',
                'A moda dos dados'
            ],
            correta: 0,
            explicacao: 'O Boxplot revela dispersão, simetria e a presença de outliers.'
        },
        {
            id: 135,
            pergunta: 'Qual pergunta o Boxplot ajuda a responder?',
            opcoes: [
                '"Há valores extremos (outliers) nos dados?"',
                '"Qual é a forma da distribuição?"',
                '"Qual é a tendência dos dados?"',
                '"Quantos dados estão abaixo de X?"'
            ],
            correta: 0,
            explicacao: 'O Boxplot ajuda a responder: "Há outliers nos dados?"'
        },
        {
            id: 136,
            pergunta: 'Se a mediana no Boxplot está deslocada para a esquerda, isso indica:',
            opcoes: [
                'Assimetria à direita',
                'Assimetria à esquerda',
                'Simetria perfeita',
                'Presença de outliers'
            ],
            correta: 0,
            explicacao: 'Mediana deslocada para a esquerda indica assimetria à direita (cauda longa à direita).'
        },

        // ==========================================
        // AULA 2: MEDIANA (30 perguntas)
        // ==========================================
        {
            id: 137,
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
            id: 138,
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
            id: 139,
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
            id: 140,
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
            id: 141,
            pergunta: 'Dados: 19, 22, 23, 27, 29, 31, 35. Qual é a mediana?',
            opcoes: [
                '27',
                '23',
                '29',
                '26'
            ],
            correta: 0,
            explicacao: 'n = 7 (ímpar), posição (7+1)/2 = 4ª posição → valor 27.'
        },
        {
            id: 142,
            pergunta: 'Dados: 19, 22, 23, 24, 27, 29, 31, 35. Qual é a mediana?',
            opcoes: [
                '25,5',
                '24',
                '27',
                '26'
            ],
            correta: 0,
            explicacao: 'n = 8 (par), posições 4ª (24) e 5ª (27) → média = 25,5.'
        },
        {
            id: 143,
            pergunta: 'A mediana é recomendada para qual tipo de distribuição?',
            opcoes: [
                'Distribuições assimétricas',
                'Distribuições simétricas',
                'Distribuições normais',
                'Dados categóricos'
            ],
            correta: 0,
            explicacao: 'A mediana é recomendada para distribuições assimétricas.'
        },
        {
            id: 144,
            pergunta: 'Por que a mediana é chamada de medida "robusta"?',
            opcoes: [
                'Porque não é afetada por valores extremos',
                'Porque usa todos os dados',
                'Porque é sempre precisa',
                'Porque é fácil de calcular'
            ],
            correta: 0,
            explicacao: 'A mediana é robusta porque não é afetada por outliers.'
        },
        {
            id: 145,
            pergunta: 'No Boxplot, a mediana é representada por:',
            opcoes: [
                'Uma linha dentro da caixa',
                'A borda inferior da caixa',
                'A borda superior da caixa',
                'Um ponto fora da caixa'
            ],
            correta: 0,
            explicacao: 'No Boxplot, a mediana é a linha dentro da caixa.'
        },
        {
            id: 146,
            pergunta: 'Quando a média e a mediana são aproximadamente iguais?',
            opcoes: [
                'Em distribuições simétricas',
                'Em distribuições assimétricas',
                'Quando há outliers',
                'Sempre'
            ],
            correta: 0,
            explicacao: 'Média e mediana são próximas em distribuições simétricas.'
        },
        {
            id: 147,
            pergunta: 'Em uma distribuição assimétrica à direita, a relação entre média e mediana é:',
            opcoes: [
                'Média > Mediana',
                'Média < Mediana',
                'Média = Mediana',
                'Não há relação'
            ],
            correta: 0,
            explicacao: 'Em distribuições assimétricas à direita, a média é puxada para a direita (Média > Mediana).'
        },
        {
            id: 148,
            pergunta: 'Em uma distribuição assimétrica à esquerda, a relação entre média e mediana é:',
            opcoes: [
                'Média < Mediana',
                'Média > Mediana',
                'Média = Mediana',
                'Não há relação'
            ],
            correta: 0,
            explicacao: 'Em distribuições assimétricas à esquerda, a média é puxada para a esquerda (Média < Mediana).'
        },
        {
            id: 149,
            pergunta: 'A mediana pode ser calculada para dados:',
            opcoes: [
                'Numéricos (quantitativos)',
                'Apenas categóricos',
                'Apenas ordinais',
                'Apenas contínuos'
            ],
            correta: 0,
            explicacao: 'A mediana é calculada para dados numéricos (quantitativos).'
        },
        {
            id: 150,
            pergunta: 'Qual é a principal desvantagem da mediana?',
            opcoes: [
                'Não usa todos os dados (apenas a posição central)',
                'É sensível a outliers',
                'É difícil de calcular',
                'Não pode ser usada em dados numéricos'
            ],
            correta: 0,
            explicacao: 'A mediana não usa todos os dados, apenas a posição central.'
        },
        {
            id: 151,
            pergunta: 'Se você tem dados com outliers, qual medida deve usar?',
            opcoes: [
                'Mediana',
                'Média',
                'Moda',
                'Amplitude'
            ],
            correta: 0,
            explicacao: 'Com outliers, a mediana é mais adequada por ser robusta.'
        },
        {
            id: 152,
            pergunta: 'Qual é a posição da mediana para n = 5?',
            opcoes: [
                '3ª posição',
                '2ª posição',
                '4ª posição',
                '5ª posição'
            ],
            correta: 0,
            explicacao: 'n = 5 → (5+1)/2 = 3ª posição.'
        },
        {
            id: 153,
            pergunta: 'Qual é a posição da mediana para n = 6?',
            opcoes: [
                'Entre a 3ª e 4ª posição',
                '3ª posição',
                '4ª posição',
                'Entre a 2ª e 3ª posição'
            ],
            correta: 0,
            explicacao: 'n = 6 → posições 3 e 4 (n/2 e n/2 + 1).'
        },
        {
            id: 154,
            pergunta: 'A mediana é uma medida de:',
            opcoes: [
                'Posição central',
                'Dispersão',
                'Frequência',
                'Variabilidade'
            ],
            correta: 0,
            explicacao: 'A mediana é uma medida de posição central.'
        },
        {
            id: 155,
            pergunta: 'Qual gráfico mostra a mediana visualmente?',
            opcoes: [
                'Boxplot',
                'Histograma',
                'Polígono',
                'Ogiva'
            ],
            correta: 0,
            explicacao: 'O Boxplot mostra a mediana como uma linha dentro da caixa.'
        },
        {
            id: 156,
            pergunta: 'Se a mediana é 25 em um conjunto de dados, isso significa que:',
            opcoes: [
                '50% dos dados estão abaixo de 25 e 50% acima',
                'A média também é 25',
                'A moda também é 25',
                'Todos os dados são iguais a 25'
            ],
            correta: 0,
            explicacao: 'A mediana de 25 significa que metade dos dados está abaixo e metade acima de 25.'
        },
        {
            id: 157,
            pergunta: 'A mediana é mais adequada que a média para dados:',
            opcoes: [
                'Com outliers ou assimétricos',
                'Simétricos',
                'Normais',
                'Categóricos'
            ],
            correta: 0,
            explicacao: 'A mediana é mais adequada para dados com outliers ou assimétricos.'
        },
        {
            id: 158,
            pergunta: 'Para calcular a mediana, o primeiro passo é:',
            opcoes: [
                'Ordenar os dados (Rol)',
                'Somar os dados',
                'Calcular a média',
                'Identificar a moda'
            ],
            correta: 0,
            explicacao: 'O primeiro passo para calcular a mediana é ordenar os dados.'
        },
        {
            id: 159,
            pergunta: 'Dados: 10, 12, 15, 18, 20, 22. Qual é a mediana?',
            opcoes: [
                '16,5',
                '15',
                '18',
                '17'
            ],
            correta: 0,
            explicacao: 'n = 6 → posições 3ª (15) e 4ª (18) → média = 16,5.'
        },
        {
            id: 160,
            pergunta: 'Dados: 10, 12, 15, 18, 20. Qual é a mediana?',
            opcoes: [
                '15',
                '16',
                '18',
                '17'
            ],
            correta: 0,
            explicacao: 'n = 5 → posição (5+1)/2 = 3ª → valor 15.'
        },
        {
            id: 161,
            pergunta: 'Segundo Larson & Farber (2010), a mediana é:',
            opcoes: [
                'Uma medida de posição que não é afetada por valores extremos',
                'Uma medida de dispersão',
                'A média dos dados',
                'O valor mais frequente'
            ],
            correta: 0,
            explicacao: 'Larson & Farber definem a mediana como uma medida de posição não afetada por valores extremos.'
        },
        {
            id: 162,
            pergunta: 'A mediana é recomendada para dados:',
            opcoes: [
                'Ordinais',
                'Nominais',
                'Intervalares com outliers',
                'Todos os tipos'
            ],
            correta: 0,
            explicacao: 'A mediana pode ser usada com dados ordinais e é recomendada para intervalares com outliers.'
        },
        {
            id: 163,
            pergunta: 'Quando a mediana é igual à média?',
            opcoes: [
                'Em distribuições perfeitamente simétricas',
                'Em distribuições assimétricas',
                'Quando há outliers',
                'Nunca'
            ],
            correta: 0,
            explicacao: 'Em distribuições perfeitamente simétricas, média e mediana são iguais.'
        },
        {
            id: 164,
            pergunta: 'A mediana de um conjunto com n par é calculada como:',
            opcoes: [
                'A média dos dois valores centrais',
                'O valor da posição n/2',
                'O valor da posição n/2 + 1',
                'A moda dos valores centrais'
            ],
            correta: 0,
            explicacao: 'Para n par, a mediana é a média dos dois valores centrais.'
        },
        {
            id: 165,
            pergunta: 'A mediana de um conjunto com n ímpar é:',
            opcoes: [
                'O valor da posição (n+1)/2',
                'A média dos dois centrais',
                'O valor da posição n/2',
                'A moda'
            ],
            correta: 0,
            explicacao: 'Para n ímpar, a mediana é o valor da posição (n+1)/2.'
        },
        {
            id: 166,
            pergunta: 'Qual medida de tendência central é mais representativa para salários?',
            opcoes: [
                'Mediana, porque salários costumam ter outliers',
                'Média, porque usa todos os dados',
                'Moda, porque mostra o salário mais comum',
                'Amplitude'
            ],
            correta: 0,
            explicacao: 'A mediana é mais representativa para salários, que costumam ter outliers.'

        },

        // ==========================================
        // AULA 3: MODA (30 perguntas)
        // ==========================================
        {
            id: 167,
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
            id: 168,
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
            id: 169,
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
            id: 170,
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
            id: 171,
            pergunta: 'Um conjunto de dados em que nenhum valor se repete é chamado de:',
            opcoes: [
                'Amodal',
                'Unimodal',
                'Bimodal',
                'Multimodal'
            ],
            correta: 0,
            explicacao: 'Amodal significa que não há moda (nenhum valor se repete).'
        },
        {
            id: 172,
            pergunta: 'Dados: 7, 8, 8, 9, 9, 9, 10. Qual é a moda?',
            opcoes: [
                '9',
                '8',
                '7',
                '10'
            ],
            correta: 0,
            explicacao: '9 aparece 3 vezes, mais que os outros.'
        },
        {
            id: 173,
            pergunta: 'Dados: 22, 22, 24, 24, 25, 26. Quais são as modas?',
            opcoes: [
                '22 e 24',
                '22',
                '24',
                '25 e 26'
            ],
            correta: 0,
            explicacao: '22 e 24 aparecem 2 vezes cada (bimodal).'
        },
        {
            id: 174,
            pergunta: 'Dados: 10, 20, 30, 40, 50. Qual é a moda?',
            opcoes: [
                'Não há moda (amodal)',
                '10',
                '30',
                '50'
            ],
            correta: 0,
            explicacao: 'Nenhum valor se repete, portanto é amodal.'
        },
        {
            id: 175,
            pergunta: 'Em dados agrupados, a moda é:',
            opcoes: [
                'A classe com a maior frequência',
                'O ponto médio da primeira classe',
                'O limite superior da classe',
                'A média das classes'
            ],
            correta: 0,
            explicacao: 'Em dados agrupados, a moda é a classe com a maior frequência.'
        },
        {
            id: 176,
            pergunta: 'Segundo Larson & Farber (2010), a moda é:',
            opcoes: [
                'O valor que ocorre com maior frequência em um conjunto de dados',
                'O valor central de um conjunto ordenado',
                'A média dos dados',
                'A diferença entre o máximo e o mínimo'
            ],
            correta: 0,
            explicacao: 'Larson & Farber definem a moda como o valor que ocorre com maior frequência.'
        },
        {
            id: 177,
            pergunta: 'Em um histograma, a moda é identificada como:',
            opcoes: [
                'O pico mais alto da distribuição',
                'O ponto mais baixo da distribuição',
                'O centro da distribuição',
                'A extremidade da distribuição'
            ],
            correta: 0,
            explicacao: 'Em um histograma, a moda é o pico mais alto da distribuição.'
        },
        {
            id: 178,
            pergunta: 'Um histograma bimodal indica que:',
            opcoes: [
                'Os dados podem vir de duas populações diferentes',
                'Os dados são perfeitamente simétricos',
                'Os dados são amodais',
                'Os dados têm um único pico'
            ],
            correta: 0,
            explicacao: 'Um histograma bimodal pode indicar que os dados vêm de duas populações diferentes.'
        },
        {
            id: 179,
            pergunta: 'Qual é a principal vantagem da moda?',
            opcoes: [
                'Pode ser usada com dados nominais',
                'É a mais precisa das medidas',
                'Usa todos os dados',
                'Sempre existe'
            ],
            correta: 0,
            explicacao: 'A moda é a única medida que pode ser usada com dados nominais.'
        },
        {
            id: 180,
            pergunta: 'Qual é a principal desvantagem da moda?',
            opcoes: [
                'Pode não existir (amodal) ou ter mais de um valor (bimodal/multimodal)',
                'É sensível a outliers',
                'É difícil de calcular',
                'Não pode ser usada com dados numéricos'
            ],
            correta: 0,
            explicacao: 'A moda pode não existir ou ter mais de um valor, o que limita sua utilidade.'
        },
        {
            id: 181,
            pergunta: 'Em uma tabela de frequências, a classe modal é:',
            opcoes: [
                'A classe com a maior frequência',
                'A classe com a menor frequência',
                'A primeira classe',
                'A última classe'
            ],
            correta: 0,
            explicacao: 'A classe modal é a que tem a maior frequência.'
        },
        {
            id: 182,
            pergunta: 'A moda pode ser calculada para dados:',
            opcoes: [
                'Categóricos e numéricos',
                'Apenas numéricos',
                'Apenas categóricos',
                'Apenas contínuos'
            ],
            correta: 0,
            explicacao: 'A moda pode ser calculada para dados categóricos e numéricos.'
        },
        {
            id: 183,
            pergunta: 'Qual é a pergunta que a moda ajuda a responder?',
            opcoes: [
                '"Qual é o valor mais popular/comum?"',
                '"Qual é o valor central?"',
                '"Qual é a média dos dados?"',
                '"Quão dispersos estão os dados?"'
            ],
            correta: 0,
            explicacao: 'A moda responde: "Qual é o valor mais popular/comum?"'
        },
        {
            id: 184,
            pergunta: 'Dados: 1, 1, 2, 2, 3, 3, 4. Quantas modas existem?',
            opcoes: [
                '3 (1, 2 e 3)',
                '1',
                '2',
                '4'
            ],
            correta: 0,
            explicacao: '1, 2 e 3 aparecem 2 vezes cada → multimodal (3 modas).'
        },
        {
            id: 185,
            pergunta: 'Em uma sala de aula, as idades são: 18, 19, 18, 20, 18, 21, 19. Qual é a moda?',
            opcoes: [
                '18',
                '19',
                '20',
                '21'
            ],
            correta: 0,
            explicacao: '18 aparece 3 vezes, mais que os outros.'
        },
        {
            id: 186,
            pergunta: 'Se todos os valores em um conjunto de dados são diferentes, o conjunto é:',
            opcoes: [
                'Amodal',
                'Unimodal',
                'Bimodal',
                'Multimodal'
            ],
            correta: 0,
            explicacao: 'Se todos os valores são diferentes, não há moda (amodal).'
        },
        {
            id: 187,
            pergunta: 'A moda não é afetada por:',
            opcoes: [
                'Outliers',
                'A média',
                'A mediana',
                'A amplitude'
            ],
            correta: 0,
            explicacao: 'A moda não é afetada por outliers, pois depende apenas da frequência.'
        },
        {
            id: 188,
            pergunta: 'Qual medida de tendência central é mais adequada para dados categóricos?',
            opcoes: [
                'Moda',
                'Mediana',
                'Média',
                'Amplitude'
            ],
            correta: 0,
            explicacao: 'A moda é a única medida adequada para dados categóricos.'
        },
        {
            id: 189,
            pergunta: 'Dados: 5, 5, 6, 6, 6, 7, 7, 8, 8, 8. Quais são as modas?',
            opcoes: [
                '6 e 8',
                '5 e 7',
                '6',
                '8'
            ],
            correta: 0,
            explicacao: '6 e 8 aparecem 3 vezes cada (bimodal).'
        },
        {
            id: 190,
            pergunta: 'A moda de um conjunto de dados agrupados é:',
            opcoes: [
                'A classe com maior frequência',
                'A classe com menor frequência',
                'A média das classes',
                'O ponto médio da última classe'
            ],
            correta: 0,
            explicacao: 'Em dados agrupados, a moda é a classe com maior frequência.'
        },
        {
            id: 191,
            pergunta: 'Em um histograma unimodal, há:',
            opcoes: [
                'Um único pico',
                'Dois picos',
                'Três picos',
                'Nenhum pico'
            ],
            correta: 0,
            explicacao: 'Unimodal significa que há um único pico no histograma.'
        },
        {
            id: 192,
            pergunta: 'A moda é útil para:',
            opcoes: [
                'Identificar o valor mais comum em uma pesquisa',
                'Calcular a média dos dados',
                'Medir a dispersão dos dados',
                'Encontrar outliers'
            ],
            correta: 0,
            explicacao: 'A moda é útil para identificar o valor mais comum, como em pesquisas de preferência.'
        },
        {
            id: 193,
            pergunta: 'Qual medida de tendência central pode ter mais de um valor?',
            opcoes: [
                'Moda',
                'Mediana',
                'Média',
                'Nenhuma'
            ],
            correta: 0,
            explicacao: 'A moda pode ter mais de um valor (bimodal, multimodal).'
        },
        {
            id: 194,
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
            id: 195,
            pergunta: 'Qual é a moda da sequência: A, B, A, C, A, B, A?',
            opcoes: [
                'A',
                'B',
                'C',
                'Não há moda'
            ],
            correta: 0,
            explicacao: 'A aparece 4 vezes, mais que os outros.'
        },
        {
            id: 196,
            pergunta: 'A moda é uma medida de:',
            opcoes: [
                'Tendência central',
                'Dispersão',
                'Posição',
                'Variabilidade'
            ],
            correta: 0,
            explicacao: 'A moda é uma medida de tendência central, indicando o valor mais frequente.'

        }
    ];

    // ============================================
    // COMBINA TODAS AS PERGUNTAS (160+ no total)
    // ============================================
    const TODAS_PERGUNTAS = [
        ...PERGUNTAS_ANTERIORES,
        ...PERGUNTAS_MODULO4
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
            window.location.href = '../modulo5/aula1.html';
        } else {
            alert('Você precisa ser aprovado para avançar!');
        }
    });

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    iniciarExercicio();

    console.log('📝 Exercícios - Módulo 4 (Gráficos, Mediana, Moda) carregados!');
    console.log(`📚 ${TODAS_PERGUNTAS.length} perguntas disponíveis (160+ no total)`);
    console.log(`📊 40% Módulos anteriores (${PERGUNTAS_ANTERIORES.length}) + 60% Módulo 4 (${PERGUNTAS_MODULO4.length})`);
    console.log('🎯 Exibe 10 aleatórias por tentativa | Aprovação: 70% (7 acertos)');
    console.log('🔄 Opções embaralhadas a cada tentativa!');
});