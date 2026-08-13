/* ══════════════════════════════════════════════
   AULA 1.3 — determinante e inversa ao vivo
   (quiz e reveal estão no js/base.js)
   ══════════════════════════════════════════════ */

const lab = document.getElementById('lab-inversa');

function ler(id) {
  return Number(document.getElementById(id).value) || 0;
}

function formatar(n) {
  return Number(n.toFixed(2)).toString();
}

function atualizarInversa() {
  const a = ler('val-a'), b = ler('val-b'), c = ler('val-c'), d = ler('val-d');
  const det = a * d - b * c;

  document.getElementById('valor-det').textContent = formatar(det);

  if (det === 0) {
    lab.classList.add('singular');
    ['i11', 'i12', 'i21', 'i22'].forEach(id => {
      document.getElementById(id).textContent = '—';
    });
  } else {
    lab.classList.remove('singular');
    document.getElementById('i11').textContent = formatar(d / det);
    document.getElementById('i12').textContent = formatar(-b / det);
    document.getElementById('i21').textContent = formatar(-c / det);
    document.getElementById('i22').textContent = formatar(a / det);
  }
}

document.querySelectorAll('.num-input').forEach(input => {
  input.addEventListener('input', atualizarInversa);
});

atualizarInversa();