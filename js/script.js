// Année du footer
var y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();

// Filtrage des projets (boutons data-f, cartes data-c)
(function () {
  var buttons = document.querySelectorAll('.filters button[data-f]');
  var projects = document.querySelectorAll('.proj[data-c]');
  var count = document.getElementById('filter-count');
  if (!buttons.length || !projects.length) return;

  function apply(filter) {
    var visible = 0;
    projects.forEach(function (p) {
      var cats = (p.getAttribute('data-c') || '').split(/\s+/);
      var show = filter === 'all' || cats.indexOf(filter) !== -1;
      p.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach(function (b) {
      var active = b.getAttribute('data-f') === filter;
      b.classList.toggle('on', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (count) {
      count.textContent = visible + (visible > 1 ? ' projets affichés' : ' projet affiché');
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-f')); });
  });

  apply('all');
})();
