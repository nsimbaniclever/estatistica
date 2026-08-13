/* ══════════════════════════════════════════════
   Plano de Fundamentação — interações do index
   Regra do projeto: JS nunca usa element.style.
   Tudo é feito com classes (classList) e atributos.
   ══════════════════════════════════════════════ */

const CHAVE = 'plano-fundamentacao-progresso';

const estado = JSON.parse(localStorage.getItem(CHAVE) || '{}');
const checks = Array.from(document.querySelectorAll('.aula-check'));
const modulos = Array.from(document.querySelectorAll('.modulo'));

/* ---------- barras de progresso (segmentos criados via DOM) ---------- */
function montarSegmentos() {
  document.querySelectorAll('.prog').forEach(prog => {
    const max = Number(prog.dataset.max);
    for (let i = 0; i < max; i++) {
      const seg = document.createElement('span');
      seg.classList.add('seg');
      prog.appendChild(seg);
    }
  });
}

function atualizarModulo(modulo) {
  const botoes = modulo.querySelectorAll('.aula-check');
  const feitas = modulo.querySelectorAll('.aula-check.done').length;
  const segs = modulo.querySelectorAll('.prog .seg');
  segs.forEach((s, i) => s.classList.toggle('on', i < feitas));
  const rotulo = modulo.querySelector('.prog-label');
  if (rotulo) rotulo.textContent = feitas + '/' + botoes.length;
}

function atualizarTotal() {
  const total = checks.length;
  const feitas = checks.filter(b => b.classList.contains('done')).length;
  document.querySelectorAll('#prog-total .seg')
    .forEach((s, i) => s.classList.toggle('on', i < feitas));
  document.getElementById('total-label').textContent = feitas + '/' + total + ' aulas';
}

/* ---------- marcar/desmarcar aula ---------- */
function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(estado));
}

checks.forEach(btn => {
  btn.addEventListener('click', () => {
    const feita = btn.classList.toggle('done');
    btn.setAttribute('aria-pressed', String(feita));
    btn.closest('.aula').classList.toggle('done', feita);
    estado[btn.dataset.aula] = feita;
    salvar();
    atualizarModulo(btn.closest('.modulo'));
    atualizarTotal();
  });
});

/* ---------- restaurar progresso salvo ---------- */
checks.forEach(btn => {
  if (estado[btn.dataset.aula]) {
    btn.classList.add('done');
    btn.setAttribute('aria-pressed', 'true');
    btn.closest('.aula').classList.add('done');
  }
});

montarSegmentos();
modulos.forEach(atualizarModulo);
atualizarTotal();

/* ---------- scrollspy da trilha ---------- */
const chips = Array.from(document.querySelectorAll('.trilha .chip'));

const espiar = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      chips.forEach(c => c.classList.toggle('active', c.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });

modulos.forEach(m => espiar.observe(m));

/* ---------- revelar seções ao rolar ---------- */
const revelar = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revelar.unobserve(e.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach(el => revelar.observe(el));