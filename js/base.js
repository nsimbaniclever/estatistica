/* ══════════════════════════════════════════════
   BASE — quiz + revelar ao rolar (todas as aulas)
   ══════════════════════════════════════════════ */

/* ---------- quiz ---------- */
document.querySelectorAll('.quiz-pergunta').forEach(pergunta => {
  const correta = pergunta.dataset.correta;

  pergunta.querySelectorAll('.quiz-alt').forEach(alt => {
    alt.addEventListener('click', () => {
      if (pergunta.classList.contains('respondida')) return;
      pergunta.classList.add('respondida');

      if (alt.dataset.letra === correta) {
        alt.classList.add('certa');
        pergunta.classList.add('acertou');
      } else {
        alt.classList.add('errada');
        pergunta.classList.add('errou');
        pergunta.querySelector('[data-letra="' + correta + '"]').classList.add('certa');
      }
    });
  });
});

/* ---------- revelar seções ao rolar ---------- */
const revelar = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revelar.unobserve(e.target);
    }
  });
}, { threshold: .1 });

document.querySelectorAll('.reveal').forEach(el => revelar.observe(el));
/* ---------- terminal simulado: botões ▶ executar ---------- */
document.querySelectorAll('.btn-run').forEach(btn => {
  btn.addEventListener('click', () => {
    const ex = btn.closest('.term-ex');
    if (ex.classList.contains('rodou')) return;
    ex.classList.add('rodou');
    btn.textContent = '✓ rodou';
  });
});