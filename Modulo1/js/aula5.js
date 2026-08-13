/* ══════════════════════════════════════════════
   AULA 1.5 — derivada numérica: veja o limite acontecer
   f(x) = x² → aproximada = 2x + h, exata = 2x
   (quiz e reveal estão no js/base.js)
   ══════════════════════════════════════════════ */

let h = 1;

function lerX() {
  return Number(document.getElementById('val-x').value) || 0;
}

function atualizar() {
  const x = lerX();
  const f = n => n * n;
  const aproximada = (f(x + h) - f(x)) / h;

  document.getElementById('deriv-num').textContent = Number(aproximada.toFixed(4)).toString();
  document.getElementById('deriv-exata').textContent = Number((2 * x).toFixed(4)).toString();
}

document.querySelectorAll('.h-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.h-chip').forEach(c => c.classList.remove('ativa'));
    chip.classList.add('ativa');
    h = Number(chip.dataset.h);
    atualizar();
  });
});

document.getElementById('val-x').addEventListener('input', atualizar);

atualizar();