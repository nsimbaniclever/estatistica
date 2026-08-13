/* ══════════════════════════════════════════════
   TESTE FINAL DO MÓDULO 1
   Banco de 105 perguntas · 20 por tentativa · 70% para aprovar
   ══════════════════════════════════════════════ */

function q(aula, p, a, c) { return { aula, p, a, c }; }

/* ---------- BANCO DE PERGUNTAS (105) ---------- */
const BANCO = [
  /* ── aula 1: matrizes e vetores ── */
  q('1.1', 'Qual é a ordem de uma matriz com 2 linhas e 3 colunas?', ['3 × 2', '2 × 3', '6 × 1'], 1),
  q('1.1', 'O elemento a₂₁ fica na:', ['linha 2, coluna 1', 'linha 1, coluna 2', 'linha 2, coluna 2'], 0),
  q('1.1', 'Um vetor linha tem ordem:', ['n × 1', '1 × n', 'n × n'], 1),
  q('1.1', 'Um vetor coluna com 4 elementos tem ordem:', ['4 × 1', '1 × 4', '4 × 4'], 0),
  q('1.1', 'Matriz quadrada é a que tem:', ['qualquer ordem m × n', 'ordem n × n', 'ordem 1 × n'], 1),
  q('1.1', 'A matriz identidade tem:', ['1 em todos os elementos', '0 na diagonal principal', '1 na diagonal principal e 0 no resto'], 2),
  q('1.1', 'A soma de matrizes só existe quando elas têm:', ['a mesma ordem', 'ordens diferentes', 'determinante 1'], 0),
  q('1.1', '[[1, 2], [3, 4]] + [[1, 0], [0, 1]] =', ['[[2, 2], [3, 5]]', '[[2, 2], [4, 5]]', '[[1, 2], [3, 4]]'], 0),
  q('1.1', '2 · [[1, −1], [0, 3]] =', ['[[2, −2], [0, 6]]', '[[2, −1], [0, 3]]', '[[3, 1], [2, 5]]'], 0),
  q('1.1', 'A + 0 = A expressa a propriedade do elemento:', ['inverso', 'neutro', 'comutativo'], 1),
  q('1.1', 'A subtração de matrizes acontece:', ['linha por coluna', 'elemento por elemento', 'só na diagonal'], 1),
  q('1.1', 'A matriz nula é aquela com:', ['elementos todos zero', 'determinante 1', 'uma única linha'], 0),
  q('1.1', 'Matriz diagonal é a quadrada com:', ['zeros fora da diagonal principal', 'zeros na diagonal principal', 'uns em todo lugar'], 0),
  q('1.1', 'A agregação FedAvg usa, na essência:', ['soma de vetores e multiplicação por escalar', 'divisão de matrizes', 'produto interno apenas'], 0),

  /* ── aula 2: multiplicação ── */
  q('1.2', '[1, 2, 3] · [4, 5, 6] =', ['21', '32', '27'], 1),
  q('1.2', 'O produto A·B existe quando:', ['colunas de A = linhas de B', 'linhas de A = linhas de B', 'as ordens são iguais'], 0),
  q('1.2', '(2 × 3) · (3 × 4) resulta em:', ['2 × 4', '3 × 3', '4 × 2'], 0),
  q('1.2', 'O produto de matrizes, em geral, NÃO é:', ['associativo', 'comutativo', 'distributivo'], 1),
  q('1.2', 'A · I =', ['I', 'A', '0'], 1),
  q('1.2', 'c₁₂ de [[1, 2], [3, 4]] × [[0, 1], [1, 0]] vale:', ['1', '2', '0'], 0),
  q('1.2', '(A·B)·C é igual a:', ['A·(B·C)', '(A + C)·B', 'C·B·A sempre'], 0),
  q('1.2', 'Uma matriz pode ser vista como uma:', ['transformação linear', 'escalar', 'matriz nula'], 0),
  q('1.2', '[[0, −1], [1, 0]] · [1, 0] =', ['[0, 1]', '[1, 0]', '[−1, 0]'], 0),
  q('1.2', 'Uma camada de rede neural calcula:', ['y = W·x + b', 'y = W + x·b', 'y = x − W'], 0),
  q('1.2', '[1, 0] · [0, 1] =', ['0', '1', '2'], 0),
  q('1.2', 'A·(B + C) =', ['A·B + A·C', 'A·B + C', 'B·A + C·A'], 0),
  q('1.2', '[[1, 0], [0, 0]] · [[2, 3], [4, 5]] =', ['[[2, 3], [0, 0]]', '[[4, 5], [0, 0]]', '[[2, 3], [4, 5]]'], 0),

  /* ── aula 3: sistemas e inversa ── */
  q('1.3', 'O sistema 2x + y = 5; x − 3y = −1 tem A =', ['[[2, 1], [1, −3]]', '[[2, 1], [−3, 1]]', '[[1, 2], [1, −3]]'], 0),
  q('1.3', 'det de [[a, b], [c, d]] =', ['ad − bc', 'ab − cd', 'ad + bc'], 0),
  q('1.3', 'A inversa existe quando:', ['det ≠ 0', 'det = 0', 'a matriz é retangular'], 0),
  q('1.3', 'A inversa de [[2, 1], [5, 3]] é:', ['[[3, −1], [−5, 2]]', '[[2, −1], [−5, 3]]', '[[3, 1], [5, 2]]'], 0),
  q('1.3', 'det = 0 → a matriz é:', ['singular', 'identidade', 'ortogonal'], 0),
  q('1.3', 'Se A é invertível, a solução de Ax = b é:', ['x = A⁻¹·b', 'x = b·A', 'x = b − A'], 0),
  q('1.3', 'A · A⁻¹ =', ['I', '0', 'A'], 0),
  q('1.3', 'det de [[1, 2], [3, 6]] =', ['0', '1', '−1'], 0),
  q('1.3', 'O sistema x + y = 2; 2x + 2y = 5 tem:', ['nenhuma solução', 'solução única', 'infinitas soluções'], 0),
  q('1.3', 'O método da eliminação consiste em:', ['combinar equações para eliminar incógnitas', 'chutar valores', 'somar tudo de uma vez'], 0),
  q('1.3', 'det da identidade I₂ =', ['1', '0', '2'], 0),
  q('1.3', 'det de [[4, 0], [0, 5]] =', ['20', '9', '0'], 0),
  q('1.3', 'Os mínimos quadrados levam às:', ['equações normais (AᵀA)x = Aᵀb', 'equações A·x = 0', 'inversas de vetores'], 0),

  /* ── aula 4: autovalores ── */
  q('1.4', 'A definição de autovalor/autovetor é:', ['A·v = λ·v', 'A·v = v + λ', 'A + v = λ·I'], 0),
  q('1.4', 'Se A·v = 5·v (v ≠ 0), o autovalor é:', ['5', '1/5', 'v'], 0),
  q('1.4', 'Autovetores de [[2, 1], [1, 2]]:', ['[1, 1] e [1, −1]', '[1, 0] e [0, 1]', '[2, 1] e [1, 2]'], 0),
  q('1.4', 'Os autovalores saem de:', ['det(A − λI) = 0', 'det(A) = λ', 'A·I = λ'], 0),
  q('1.4', 'Raízes de λ² − 4λ + 3 = 0:', ['1 e 3', '−1 e −3', '2 e 2'], 0),
  q('1.4', 'A soma dos autovalores é o:', ['traço da matriz', 'determinante', 'posto'], 0),
  q('1.4', 'O produto dos autovalores é o:', ['determinante', 'traço', 'zero'], 0),
  q('1.4', 'O PCA usa:', ['autovetores da matriz de covariância', 'a inversa da identidade', 'só produtos internos'], 0),
  q('1.4', 'x_{k+1} = A·x_k converge quando:', ['todos |λ| < 1', 'algum |λ| > 1', 'λ é complexo'], 0),
  q('1.4', 'O power method revela:', ['o autovetor do maior |λ|', 'o menor elemento da matriz', 'o determinante'], 0),
  q('1.4', 'Qualquer múltiplo de um autovetor:', ['continua autovetor', 'deixa de ser autovetor', 'vira identidade'], 0),
  q('1.4', 'λ = 0 implica que A é:', ['singular', 'invertível', 'identidade'], 0),
  q('1.4', 'O PageRank do Google é:', ['um autovetor com λ = 1', 'um determinante', 'uma matriz nula'], 0),

  /* ── aula 5: cálculo diferencial ── */
  q('1.5', 'd/dx xⁿ =', ['n·xⁿ⁻¹', 'xⁿ / n', 'n·xⁿ'], 0),
  q('1.5', 'A derivada de x³ é:', ['3x²', 'x²', '3x'], 0),
  q('1.5', 'A derivada de uma constante é:', ['0', '1', 'a própria constante'], 0),
  q('1.5', 'A regra da cadeia diz: dy/dx =', ['f′(g(x)) · g′(x)', 'f′(g(x)) + g′(x)', 'f′(x) · g(x)'], 0),
  q('1.5', 'd/dx (3x + 1)² =', ['6(3x + 1)', '2(3x + 1)', '3(3x + 1)²'], 0),
  q('1.5', '∂/∂x de x² + 3xy =', ['2x + 3y', '3x', 'x²'], 0),
  q('1.5', 'O gradiente ∇f aponta para:', ['a subida mais íngreme', 'a descida mais íngreme', 'o zero da função'], 0),
  q('1.5', 'Para minimizar, andamos na direção:', ['−∇f', '+∇f', '∇f girado 90°'], 0),
  q('1.5', "f′(3) de f(x) = x² vale:", ['6', '9', '3'], 0),
  q('1.5', 'A derivada é o limite de:', ['(f(x + h) − f(x)) / h', 'f(x) · h', 'f(x) / h'], 0),
  q('1.5', 'd/dx (5x² + 1)⁴ =', ['4(5x² + 1)³ · 10x', '4(5x² + 1)³', '(10x)⁴'], 0),
  q('1.5', '∇(x² + xy) no ponto (1, 1) =', ['[3, 1]', '[2, 1]', '[1, 3]'], 0),
  q('1.5', 'O backpropagation é:', ['a regra da cadeia num grafo computacional', 'uma inversão de matriz', 'um limite numérico'], 0),

  /* ── aula 6: otimização ── */
  q('1.6', 'Num ponto crítico:', ['∇f = 0', '∇f > 0', 'f = 0'], 0),
  q('1.6', 'f″ > 0 no ponto crítico indica:', ['mínimo', 'máximo', 'sela'], 0),
  q('1.6', 'f″ < 0 no ponto crítico indica:', ['máximo', 'mínimo', 'identidade'], 0),
  q('1.6', 'A atualização do GD é:', ['x ← x − η·∇f', 'x ← x + η·∇f', 'x ← η·∇f'], 0),
  q('1.6', 'η grande demais causa:', ['oscilação ou divergência', 'convergência garantida', 'nenhum efeito'], 0),
  q('1.6', 'η pequena demais causa:', ['convergência lenta', 'divergência imediata', 'perda zero'], 0),
  q('1.6', 'f = x², η = 0.5, qualquer x₀: após 1 passo,', ['x = 0 exato', 'x dobra', 'x oscila para sempre'], 0),
  q('1.6', 'Em função convexa:', ['mínimo local = global', 'há muitos mínimos locais', 'não há mínimo'], 0),
  q('1.6', 'Em alta dimensão, o vilão comum é o:', ['ponto de sela', 'máximo global', 'gradiente nulo sempre'], 0),
  q('1.6', '1 passo de GD em f = x², η = 0.3, x₀ = 3 →', ['1.2', '0.9', '2.1'], 0),
  q('1.6', 'Para f = x² convergir no GD, é preciso:', ['|1 − 2η| < 1', 'η > 1', 'η = 1'], 0),
  q('1.6', 'Treinar um modelo é:', ['minimizar a função de perda', 'maximizar a perda', 'zerar os pesos'], 0),
  q('1.6', 'Em FL, cada cliente:', ['roda GD local nos seus dados', 'envia os dados ao servidor', 'calcula a inversa global'], 0),

  /* ── aula 7: numpy ── */
  q('1.7', 'O import padrão do NumPy é:', ['import numpy as np', 'import np', 'numpy.import()'], 0),
  q('1.7', 'Criamos um array com:', ['np.array([...])', 'np.new([...])', 'array.np([...])'], 0),
  q('1.7', '.shape de [[1, 2, 3], [4, 5, 6]] é:', ['(2, 3)', '(3, 2)', '(6,)'], 0),
  q('1.7', 'O operador de produto matricial é:', ['@', '*', '^'], 0),
  q('1.7', 'Em NumPy, A * B é:', ['elemento a elemento', 'produto matricial', 'divisão'], 0),
  q('1.7', 'A identidade 2 × 2 sai de:', ['np.eye(2)', 'np.ones((2, 2))', 'np.zeros(2)'], 0),
  q('1.7', 'Matriz só de zeros:', ['np.zeros((2, 2))', 'np.null((2, 2))', 'np.vazio((2, 2))'], 0),
  q('1.7', 'A transposta de A é:', ['A.T', 'A.t', 'A^T'], 0),
  q('1.7', 'Resolver Ax = b:', ['np.linalg.solve(A, b)', 'np.solve(A, b)', 'np.linalg.x(A, b)'], 0),
  q('1.7', 'A inversa em NumPy:', ['np.linalg.inv(A)', 'np.inv(A)', '1 / A'], 0),
  q('1.7', 'O determinante em NumPy:', ['np.linalg.det(A)', 'np.det(A)', 'det(A)'], 0),
  q('1.7', 'v * 2 com v = [1, 2, 3] →', ['[2 4 6]', '[1 2 3 1 2 3]', 'erro de tipo'], 0),
  q('1.7', 'Vetor linha → coluna:', ['v.reshape(3, 1)', 'v.column(1)', 'v.coluna()'], 0),

  /* ── aula 8: sympy e gd em python ── */
  q('1.8', 'Declarar símbolo no SymPy:', ["x = sp.symbols('x')", "x = sp.symbolic('x')", 'x = symbols.np'], 0),
  q('1.8', 'Derivada simbólica no SymPy:', ['sp.diff(f, x)', 'sp.deriv(f)', 'diff.np(f)'], 0),
  q('1.8', 'sp.diff(x**3, x) =', ['3*x**2', 'x**2', '3*x**3'], 0),
  q('1.8', 'Avaliar a expressão num ponto:', ['.subs(x, 3)', '.at(3)', '.point(3)'], 0),
  q('1.8', 'Parcial em relação a y:', ['sp.diff(f, y)', 'sp.partial(f)', 'sp.diff(y)'], 0),
  q('1.8', 'Derivada numérica usa:', ['(f(t + h) − f(t)) / h', 'f(t) · h', 'f(t + h) + f(t)'], 0),
  q('1.8', 'Um h típico para diferença finita:', ['1e-5', '1000', '0 exato'], 0),
  q('1.8', 'O passo do GD em código:', ['t = t − eta * grad_f(t)', 't = t + eta * grad_f(t)', 't = −eta'], 0),
  q('1.8', 'O SymPy entrega resultados:', ['simbólicos exatos', 'sempre aproximados', 'só gráficos'], 0),
  q('1.8', 'Diferença finita entrega:', ['aproximação numérica', 'símbolo exato', 'uma matriz'], 0),
  q('1.8', 'sp.diff(x**2 + 3*x, x) =', ['2*x + 3', 'x + 3', '2*x'], 0),
  q('1.8', 'range(20) executa:', ['20 iterações (0 a 19)', '21 iterações', '19 iterações'], 0),
  q('1.8', 'Checagem de gradiente em pesquisa compara:', ['autograd com diferença finita', 'nada, confia-se sempre', 'só símbolos entre si'], 0)
];

/* ---------- estado ---------- */
const POR_TENTATIVA = 20;
const NOTA_CORTE = 14; /* 70% de 20 */
let atuais = [];
let respostas = [];
let finalizado = false;

/* ---------- utilidades ---------- */
function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

/* ---------- elementos ---------- */
const intro = document.getElementById('intro');
const area = document.getElementById('teste-area');
const resultado = document.getElementById('resultado');
const container = document.getElementById('quiz-container');
const aviso = document.getElementById('aviso');
const contagem = document.getElementById('contagem');
const prog = document.getElementById('prog-teste');

document.getElementById('banco-total').textContent = BANCO.length;

/* recorde salvo */
const recorde = localStorage.getItem('m1-teste-recorde');
if (recorde !== null) {
  document.getElementById('intro-recorde').textContent = '🏆 seu recorde: ' + recorde + '/20';
}

/* ---------- montar segmentos de progresso ---------- */
for (let i = 0; i < POR_TENTATIVA; i++) {
  const seg = document.createElement('span');
  seg.classList.add('seg');
  prog.appendChild(seg);
}

/* ---------- iniciar / reiniciar ---------- */
function iniciar() {
  finalizado = false;
  respostas = new Array(POR_TENTATIVA).fill(null);
  atuais = embaralhar([...BANCO]).slice(0, POR_TENTATIVA);

  container.innerHTML = '';
  atuais.forEach((pergunta, i) => montarPergunta(pergunta, i));

  atualizarProgresso();
  aviso.classList.remove('visivel');
  resultado.classList.add('hidden');
  intro.classList.add('hidden');
  area.classList.remove('hidden');
  window.scrollTo({ top: 0 });
}

function montarPergunta(pergunta, i) {
  const caixa = document.createElement('div');
  caixa.classList.add('quiz-pergunta');

  const tag = document.createElement('span');
  tag.classList.add('quiz-tag', 'mono');
  tag.textContent = 'aula ' + pergunta.aula;

  const enunciado = document.createElement('p');
  enunciado.classList.add('quiz-enunciado');
  enunciado.textContent = (i + 1) + '. ' + pergunta.p;

  const alts = document.createElement('div');
  alts.classList.add('quiz-alternativas');

  /* embaralha as alternativas também */
  const ordem = embaralhar([0, 1, 2]);
  ordem.forEach(letraOriginal => {
    const btn = document.createElement('button');
    btn.classList.add('quiz-alt');
    btn.textContent = pergunta.a[letraOriginal];
    btn.dataset.original = letraOriginal;
    btn.addEventListener('click', () => {
      if (finalizado) return;
      alts.querySelectorAll('.quiz-alt').forEach(b => b.classList.remove('selecionada'));
      btn.classList.add('selecionada');
      respostas[i] = Number(btn.dataset.original);
      atualizarProgresso();
    });
    alts.appendChild(btn);
  });

  const feedback = document.createElement('p');
  feedback.classList.add('quiz-feedback');
  feedback.textContent = pergunta.c !== undefined
    ? 'Resposta correta: ' + pergunta.a[pergunta.c]
    : '';

  caixa.appendChild(tag);
  caixa.appendChild(enunciado);
  caixa.appendChild(alts);
  caixa.appendChild(feedback);
  container.appendChild(caixa);
}

function atualizarProgresso() {
  const feitas = respostas.filter(r => r !== null).length;
  contagem.textContent = feitas + '/' + POR_TENTATIVA + ' respondidas';
  prog.querySelectorAll('.seg').forEach((s, i) => s.classList.toggle('on', i < feitas));
}

/* ---------- entregar ---------- */
document.getElementById('btn-entregar').addEventListener('click', () => {
  const feitas = respostas.filter(r => r !== null).length;
  if (feitas < POR_TENTATIVA) {
    aviso.classList.add('visivel');
    return;
  }

  finalizado = true;
  let acertos = 0;

  container.querySelectorAll('.quiz-pergunta').forEach((caixa, i) => {
    caixa.classList.add('respondida');
    const correta = atuais[i].c;
    if (respostas[i] === correta) acertos++;

    caixa.querySelectorAll('.quiz-alt').forEach(btn => {
      const original = Number(btn.dataset.original);
      if (original === correta) btn.classList.add('certa');
      else if (original === respostas[i]) btn.classList.add('errada');
    });
  });

  mostrarResultado(acertos);
});

/* ---------- resultado ---------- */
function mostrarResultado(acertos) {
  const aprovado = acertos >= NOTA_CORTE;

  /* recorde */
  const anterior = Number(localStorage.getItem('m1-teste-recorde') || 0);
  if (acertos > anterior) localStorage.setItem('m1-teste-recorde', acertos);

  resultado.classList.remove('hidden', 'aprovado', 'reprovado');
  resultado.classList.add(aprovado ? 'aprovado' : 'reprovado');

  document.getElementById('res-titulo').textContent = aprovado
    ? '🎉 Aprovado! Módulo 1 dominado.'
    : '📚 Ainda não foi dessa vez…';

  document.getElementById('res-nota').textContent = acertos + '/20';
  document.getElementById('res-texto').textContent = aprovado
    ? 'Você atingiu ' + Math.round(acertos * 5) + '% de acertos (mínimo: 70%). O Módulo 2 espera por você — Probabilidade e Estatística.'
    : 'Você fez ' + Math.round(acertos * 5) + '% e o corte é 70%. Sem drama: revise as aulas com calma ou tente de novo — o sorteio das 20 perguntas muda a cada tentativa.';

  const acoes = document.getElementById('res-acoes');
  acoes.innerHTML = '';

  if (aprovado) {
    const ir = document.createElement('a');
    ir.classList.add('btn', 'btn-verde');
    ir.href = '../../index.html#modulo2';
    ir.textContent = 'Ir para o Módulo 2 →';
    acoes.appendChild(ir);
  } else {
    const rever = document.createElement('a');
    rever.classList.add('btn', 'btn-fantasma');
    rever.href = '../html/aula1.html';
    rever.textContent = '📚 Repetir as aulas';
    acoes.appendChild(rever);
  }

  const repetir = document.createElement('button');
  repetir.classList.add('btn', aprovado ? 'btn-fantasma' : 'btn-primario');
  repetir.textContent = '🔁 Repetir o teste';
  repetir.addEventListener('click', iniciar);
  acoes.appendChild(repetir);

  area.classList.add('hidden');
  resultado.classList.remove('hidden');
  resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.getElementById('btn-iniciar').addEventListener('click', iniciar);