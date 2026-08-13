/* ══════════════════════════════════════════════
   AULA 1.1 — laboratório do escalar
   (quiz e reveal estão no js/base.js)
   ══════════════════════════════════════════════ */

const valorK = document.getElementById('valor-k');
const kRotulo = document.getElementById('k-rotulo');
const celulas = document.querySelectorAll('#matriz-resultado td');
let k = 2;

function atualizarDemo() {
  valorK.textContent = k;
  kRotulo.textContent = k + ' · A =';
  celulas.forEach(td => {
    const base = Number(td.dataset.base);
    td.textContent = base * k;
  });
}

document.getElementById('btn-aumentar').addEventListener('click', () => {
  if (k < 6) { k++; atualizarDemo(); }
});
document.getElementById('btn-diminuir').addEventListener('click', () => {
  if (k > -6) { k--; atualizarDemo(); }
});