/* ══════════════════════════════════════════════
   AULA 1.6 — gradiente descendente ao vivo em f(x) = x²
   x ← x − η·2x
   (quiz e reveal estão no js/base.js)
   ══════════════════════════════════════════════ */

let x = 3;
let k = 0;

const elK = document.getElementById('gd-k');
const elX = document.getElementById('gd-x');
const elF = document.getElementById('gd-f');
const traj = document.getElementById('trajetoria');

function lerEta() {
  return Number(document.getElementById('val-eta').value) || 0;
}

function adicionarChip(valor) {
  const chip = document.createElement('span');
  chip.classList.add('traj-chip');
  if (Math.abs(valor) > 1000) chip.classList.add('estourou');
  chip.textContent = Number(valor.toFixed(2)).toString();
  traj.appendChild(chip);

  while (traj.children.length > 12) {
    traj.removeChild(traj.firstChild);
  }
}

function desenhar() {
  elK.textContent = k;
  elX.textContent = x.toFixed(3);
  elF.textContent = (x * x).toFixed(3);
}

function passo() {
  const eta = lerEta();
  x = x - eta * 2 * x;
  k++;
  adicionarChip(x);
  desenhar();
}

document.getElementById('btn-passo').addEventListener('click', passo);

document.getElementById('btn-passos10').addEventListener('click', () => {
  for (let i = 0; i < 10; i++) passo();
});

document.getElementById('btn-gd-reset').addEventListener('click', () => {
  x = Number(document.getElementById('val-x0').value) || 3;
  k = 0;
  traj.innerHTML = '';
  adicionarChip(x);
  desenhar();
});

/* estado inicial */
adicionarChip(x);
desenhar();