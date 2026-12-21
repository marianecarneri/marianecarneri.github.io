const projects = [...document.querySelectorAll('[data-area]')];
const filter = document.querySelector('#area');
const more = document.querySelector('#more');
const count = document.querySelector('#count');
const initialSize = 6;
const areas = [...new Set(projects.map(project => project.dataset.area))];
for (const area of areas.sort((a, b) => a.localeCompare(b, 'pt-BR'))) {
  filter.add(new Option(area, area));
}

function showProjects(expanded = false) {
  const matching = projects.filter(project => !filter.value || project.dataset.area === filter.value);
  const visible = expanded ? matching : matching.slice(0, initialSize);
  for (const project of projects) project.hidden = !visible.includes(project);
  count.textContent = visible.length === matching.length
    ? matching.length === 1 ? '1 projeto' : matching.length + ' projetos'
    : visible.length + ' de ' + matching.length + ' projetos';
  more.hidden = visible.length === matching.length;
}

filter.addEventListener('change', () => showProjects());
more.addEventListener('click', () => {
  showProjects(true);
  const next = projects[initialSize];
  next.tabIndex = -1;
  next.focus({preventScroll: true});
  next.scrollIntoView({block: 'start'});
});
document.querySelector('.controls').hidden = false;
showProjects();
