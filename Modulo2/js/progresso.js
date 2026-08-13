// Atualizar navegação (bloquear/liberar módulos)
function atualizarNavegacao() {
    const modulos = ['modulo2', 'modulo3', 'modulo4', 'modulo5', 'modulo6'];
    
    modulos.forEach(mod => {
        const link = document.getElementById(`${mod}Link`);
        if (!link) return;
        
        if (moduloLiberado(mod)) {
            link.className = 'unlocked';
            const num = mod.replace('modulo', '');
            link.innerHTML = `🔓 Módulo ${num}`;
            // 🔥 SAI DA PASTA ATUAL (modulo1) E ENTRA NA PASTA DO MODULO DESTINO
            link.href = `../${mod}/${mod}-aula1.html`;
        } else {
            link.className = 'locked';
            const num = mod.replace('modulo', '');
            link.innerHTML = `🔒 Módulo ${num}`;
            link.href = '#';
        }
    });
}