/* ══════════════════════════════════════════════
   AULA 1.2 — calculadora de produto 2×2 ao vivo
   (quiz e reveal estão no js/base.js)
   ══════════════════════════════════════════════ */

function ler(id) {
  return Number(document.getElementById(id).value) || 0;
}

function formatar(n) {
  return Number(n.toFixed(2)).toString();
}

function atualizarProduto() {
  const a11 = ler('a11'), a12 = ler('a12'), a21 = ler('a21'), a22 = ler('a22');
  const b11 = ler('b11'), b12 = ler('b12'), b21 = ler('b21'), b22 = ler('b22');

  document.getElementById('c11').textContent = formatar(a11 * b11 + a12 * b21);
  document.getElementById('c12').textContent = formatar(a11 * b12 + a12 * b22);
  document.getElementById('c21').textContent = formatar(a21 * b11 + a22 * b21);
  document.getElementById('c22').textContent = formatar(a21 * b12 + a22 * b22);
}

document.querySelectorAll('.num-input').forEach(input => {
  input.addEventListener('input', atualizarProduto);
});

atualizarProduto();