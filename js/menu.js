const tasti = document.querySelectorAll('nav button');
function mostra(nome) {
  tasti.forEach(t => t.classList.toggle('active', t.dataset.tab === nome));
  document.querySelectorAll('.tm-tab-content').forEach(s => s.classList.toggle('visible', s.id === nome));
}
tasti.forEach(t => t.addEventListener('click', () => mostra(t.dataset.tab)));
mostra('Pizze');
