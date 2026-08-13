/* ══════════════════════════════════════════════
   AULA 1.4 — power method ao vivo
   A = [[0.8, 0.3], [0.2, 0.7]] → λ1 = 1 (v = [3, 2]), λ2 = 0.5
   (quiz e reveal estão no js/base.js)
   ══════════════════════════════════════════════ */

const A = [[0.8, 0.3], [0.2, 0.7]];
let v = [1, 0];
let k = 0;

function desenhar() {
  document.getElementById('vx').textContent = v[0].toFixed(3);
  document.getElementById('vy').textContent = v[1].toFixed(3);
  document.getElementById('iter-k').textContent = k;

  const razao = document.getElementById('razao');
  razao.textContent = Math.abs(v[1]) < 1e-9
    ? 'x/y = ∞'
    : 'x/y ≈ ' + (v[0] / v[1]).toFixed(3);
}

document.getElementById('btn-iterar').addEventListener('click', () => {
  const w0 = A[0][0] * v[0] + A[0][1] * v[1];
  const w1 = A[1][0] * v[0] + A[1][1] * v[1];
  const norma = Math.sqrt(w0 * w0 + w1 * w1);
  v = [w0 / norma, w1 / norma];
  k++;
  desenhar();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  v = [1, 0];
  k = 0;
  desenhar();
});

desenhar();