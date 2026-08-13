/* ══════════════════════════════════════════════
   AULA 1.7 — terminal simulado: botões de executar
   (quiz e reveal estão no js/base.js)
   ══════════════════════════════════════════════ */

document.querySelectorAll('.btn-run').forEach(btn => {
  btn.addEventListener('click', () => {
    const ex = btn.closest('.term-ex');
    if (ex.classList.contains('rodou')) return;
    ex.classList.add('rodou');
    btn.textContent = '✓ rodou';
  });
});