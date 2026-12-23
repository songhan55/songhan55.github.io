const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const data = portfolio;
const symbols = {
  'down': '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  'up': '<path d="M12 20V4m-7 7 7-7 7 7"/>',
  'external': '<path d="M5.5 18.5 18.5 5.5M6 5.5h12.5V18"/>',
  'mail': '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  'right': '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  'moon': '<path d="M20.9 13.1A9.1 9.1 0 0 1 10.9 3 9.1 9.1 0 1 0 20.9 13.1Z"/>',
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5"/>',
  'globe': '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.1" ry="9.5"/><path d="M2.5 12h19"/>',
  'menu': '<path d="M3 6h18M3 12h18M3 18h18"/>',
  'close': '<path d="m5 5 14 14M5 19 19 5"/>',
  'cube': '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
  'play': '<path fill="currentColor" stroke="none" d="M6 3.5v17L21 12z"/>',
  'award': '<circle cx="12" cy="8.5" r="6.5"/><path d="m8 14-2 8 6-3 6 3-2-8"/>',
  'print': '<path d="M6 9V3h12v6M6 17H2v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6h-4"/><path d="M6 14h12v7H6zM18 12h.2"/>',
  'minus': '<path d="M5 12h14"/>',
  'plus': '<path d="M5 12h14M12 5v14"/>',
  'reset': '<path d="M3 10a9 9 0 1 1 1 7m-1-7V4m0 6h6"/>',
  'github': '<path fill="currentColor" stroke="none" d="M12 .8a11.48 11.48 0 0 0-3.63 22.37c.57.11.79-.25.79-.55l-.01-2.14c-3.2.69-3.86-1.35-3.86-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.11-.29-.51-1.45.11-3.04 0 0 .96-.31 3.16 1.18a10.96 10.96 0 0 1 5.74 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.22 2.75.11 3.04a4.46 4.46 0 0 1 1.18 3.08c0 4.41-2.69 5.38-5.25 5.67.42.36.78 1.06.78 2.14v3.15c0 .31.21.67.79.55A11.48 11.48 0 0 0 12 .8z"/>'
};
function icon(key) {
  return '<svg class="icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + symbols[key] + '</svg>';
}
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const en = () => root.lang === 'en';
const tr = value => Array.isArray(value) ? (en() && value[1] ? value[1] : value[0]) : value;
function esc(value) {
  const div = document.createElement('div');
  div.textContent = tr(value) ?? '';
  return div.innerHTML.replaceAll('"', '&quot;');
}
function save(key, value) {
  try { localStorage.setItem('shg-' + key, value); } catch {}
}
function githubLink(path, text, className) {
  return '<a href="' + esc(data.github + path) + '" class="btn ' + className + '" target="_blank" rel="noopener noreferrer">' + text + icon('external') + '</a>';
}
const controls = $('#filters');
const detail = $('#detail');
const gallery = $('#gallery');
const otherGallery = $('#other-gallery');
const findProject = id => data.projects.find(project => project.id === id);
const awards = data.competitions.filter(entry => entry.award);
const projectAwards = p => awards.filter(entry => entry.project === p.id);
const awardLabel = () => '<span class="award-label">' + icon('award') + tr(['상장', 'Award']) + '</span>';
const awardNames = items => items.map(item => '<span class="award">' + esc(item.award) + '</span>').join('');
const tags = p => '<span class="tags">' + p.tools.map(t => '<span>' + esc(t) + '</span>').join('') + '</span>';
let selected = 'all';
let removeModel = null;
let current = null;

function cardHeading(p) {
  const prizes = projectAwards(p);
  return '<span class="card-heading" id="name-' + p.id + '">' +
    '<span class="card-title"><span>' + esc(p.title) + '</span>' +
    (prizes.length ? awardLabel() : '') + icon('external') + '</span>' +
    awardNames(prizes) + '</span>';
}
function printOtherAwards() {
  const other = awards.filter(entry => !findProject(entry.project));
  if (!other.length) return '';
  return '<aside class="print-awards"><h3>' + tr(['그 외 수상작', 'Other award-winning projects']) + '</h3>' +
    other.map(entry => '<div><b>' + esc(entry.title) + '</b>' + awardNames([entry]) + '</div>').join('') +
    '</aside>';
}
function projectCover(p) {
  if (p.screens) {
    const samples = [p.photos[0], ...p.photos.slice(-2)];
    return '<span class="cover screen-cover">' + samples.map(photo =>
      '<img src="./assets/' + esc(photo.src) + '" alt="">').join('') + '</span>';
  }
  const src = p.image || p.photos?.[0]?.src;
  if (!src) return '';
  return '<span class="cover"><img src="./assets/' + esc(src) + '" alt="">' +
    (p.video ? '<span class="model-tag">' + icon('play') + esc(p.video.duration) + '</span>' : '') +
    (p.model ? '<span class="model-tag">' + icon('cube') + '3D</span>' : '') + '</span>';
}
function projectCard(p) {
  return '<a class="card" data-project="' + p.id + '" href="#work/' + p.id + '" aria-haspopup="dialog" aria-labelledby="name-' + p.id + '">' +
    projectCover(p) + cardHeading(p) +
    '<span class="card-summary">' + esc(p.summary) + '</span>' + tags(p) +
    (p.repo ? '<span class="print-url">' + esc(data.github + p.repo) + '</span>' : '') +
    '</a>';
}
function renderGallery() {
  controls.innerHTML = Object.entries(data.categories).map(([key, name]) =>
    '<button type="button" data-filter="' + key + '" aria-pressed="false">' + esc(name) + '</button>').join('');
  const hasMedia = p => p.image || p.photos?.length;
  gallery.innerHTML = data.projects.filter(hasMedia).map(projectCard).join('');
  otherGallery.innerHTML = data.projects.filter(p => !hasMedia(p)).map(projectCard).join('') + printOtherAwards();
  filter(selected);
}
function filter(key) {
  selected = key;
  let count = 0;
  $$('#filters button').forEach(el => el.setAttribute('aria-pressed', el.dataset.filter === key));
  $$('.card').forEach(el => {
    const show = key === 'all' || findProject(el.dataset.project).categories.includes(key);
    el.classList.toggle('filtered', !show);
    if (show) count++;
  });
  $('#result').textContent = en() ? count + ' projects' : '프로젝트 ' + count + '개';
  updateNav();
}
controls.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (button) filter(button.dataset.filter);
});
function renderActivities() {
  const rows = data.activities.concat(data.competitions.map(entry => ({...entry, competition: true})))
    .sort((a, b) => b.date.localeCompare(a.date));
  $('#entries').innerHTML = rows.map(row => {
    const linked = findProject(row.project);
    const label = row.award ? awardLabel() : row.competition ? '<span class="event-label">' + tr(['대회', 'Competition']) + '</span>' : '';
    const content = '<time datetime="' + row.date.replaceAll('.', '-') + '">' + esc(row.date) + '</time>' +
      '<span><span class="entry-heading">' + esc(row.title || linked?.title) + label + '</span>' +
      (row.award ? awardNames([row]) : '') + (row.note ? '<small>' + esc(row.note) + '</small>' : '') + '</span>';
    return linked ? '<a class="entry" aria-haspopup="dialog" href="#work/' + linked.id + '">' + content + icon('right') + '</a>' :
      '<div class="entry">' + content + '</div>';
  }).join('');
}
const courseFilters = $('#course-filters');
let courseKind = 'all';
function renderCoursework() {
  const groups = data.coursework.filter(group => group.courses.length);
  const courses = groups.flatMap(group => group.courses);
  $('#coursework').hidden = $('#nav a[href="#coursework"]').hidden = courses.length === 0;
  courseFilters.innerHTML = Object.entries(data.courseKinds).map(([kind, label]) => {
    const count = kind === 'all' ? courses.length : courses.filter(c => c.kind === kind).length;
    return count ? '<button type="button" aria-controls="course-groups" data-kind="' + kind + '">' +
      esc(label) + ' ' + count + '</button>' : '';
  }).join('');
  $('#course-groups').innerHTML = groups.map(group => {
    const rows = group.courses.map(course => {
      const project = findProject(course.project);
      const note = esc(course.note);
      const info = project ? '<a href="#work/' + project.id + '" aria-haspopup="dialog">' +
        note + icon('right') + '</a>' : note;
      return '<li data-kind="' + esc(course.kind) + '"' + (note ? ' class="with-note"' : '') +
        '><strong>' + esc(course.name) + '</strong>' + (note ? ' <span>(' + info + ')</span>' : '') + '</li>';
    }).join('');
    return '<div><h3>' + esc(group.title) + '</h3><ul>' + rows + '</ul></div>';
  }).join('');
  filterCourses(courseKind);
}
function filterCourses(kind) {
  courseKind = kind;
  $$('#course-filters button').forEach(button => button.setAttribute('aria-pressed', button.dataset.kind === kind));
  let count = 0;
  $$('#course-groups li').forEach(row => {
    row.hidden = kind !== 'all' && row.dataset.kind !== kind;
    if (!row.hidden) count++;
  });
  $$('#course-groups > div').forEach(group => group.hidden = !group.querySelector('li:not([hidden])'));
  $('#course-result').textContent = en() ? count + ' courses' : '수강 과목 ' + count + '개';
  updateNav();
}
courseFilters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) filterCourses(button.dataset.kind);
});
function renderLanguage() {
  $$('[data-en]').forEach(el => {
    el.dataset.ko ??= el.textContent;
    el.textContent = en() ? el.dataset.en : el.dataset.ko;
  });
  $$('[data-en-alt]').forEach(img => {
    img.dataset.koAlt ??= img.alt;
    img.alt = en() ? img.dataset.enAlt : img.dataset.koAlt;
  });
  $$('[data-label]').forEach(el => {
    el.dataset.koLabel ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', en() ? el.dataset.label : el.dataset.koLabel);
  });
  $('#print').title = $('#print').getAttribute('aria-label');
  document.title = tr(['송한규 · 기계공학 포트폴리오', 'Hangyu Song · Mechanical Engineering Portfolio']);
  renderGallery();
  renderActivities();
  renderCoursework();
}
function photoGallery({photos, screens}) {
  const groupLabel = screens ? ['앱 화면 선택', 'Choose an app screen'] : ['전시 사진 선택', 'Select an exhibition photo'];
  const choices = photos.map((photo, i) =>
    '<label title="' + esc(photo.label) + '">' +
    '<input class="sr" type="radio" name="project-photo" value="' + i + '" aria-label="' + esc(photo.label) + '"' + (i === 0 ? ' checked' : '') + '>' +
    '<img src="./assets/' + esc(photo.src) + '" alt="">' + (screens ? '<span>' + esc(photo.label) + '</span>' : '') + '</label>').join('');
  return '<figure class="photos' + (screens ? ' app-screens' : '') + '">' +
    '<a class="photo-link" target="_blank" rel="noopener noreferrer">' +
      '<img class="detail-image" alt=""><span class="photo-count" aria-hidden="true"></span>' +
      '<span class="photo-expand">' + icon('external') +
      '<span class="sr">' + tr(['새 탭에서 크게 보기', 'Open image in a new tab']) + '</span></span></a>' +
    '<div class="photo-choices" role="radiogroup" aria-label="' + tr(groupLabel) + '">' + choices + '</div>' +
    '<figcaption aria-live="polite" aria-atomic="true"></figcaption></figure>';
}
function setupPhotos(photos) {
  const figure = $('#article .photos');
  const link = figure.querySelector('.photo-link');
  const image = link.querySelector('img');
  const count = link.querySelector('.photo-count');
  const caption = figure.querySelector('figcaption');
  link.title = link.querySelector('.sr').textContent;
  function showPhoto(index) {
    const photo = photos[index];
    link.href = image.src = './assets/' + photo.src;
    image.alt = tr(photo.alt);
    count.textContent = (index + 1) + ' / ' + photos.length;
    caption.textContent = tr(photo.caption);
  }
  figure.addEventListener('change', event => showPhoto(Number(event.target.value)));
  showPhoto(0);
}
function projectMedia(p) {
  if (p.photos?.length) return photoGallery(p);
  if (!p.image && !p.video) return '';
  if (!p.video) return '<figure><img class="detail-image" src="./assets/' + esc(p.image) + '" alt=""><figcaption>' + esc(p.caption) + '</figcaption></figure>';
  const buttons = p.video.chapters.map(([time, name]) => {
    const stamp = Math.floor(time / 60) + ':' + String(Math.floor(time % 60)).padStart(2, '0');
    return '<button type="button" aria-controls="demo" data-time="' + time + '"><span>' + stamp + '</span>' + esc(name) + '</button>';
  }).join('');
  return '<figure class="demo">' +
    '<video id="demo" class="detail-image" controls playsinline preload="none" width="' + (p.video.width || 1920) +
    '" height="' + (p.video.height || 1080) + '" poster="./assets/' + esc(p.video.poster || p.image) +
    '" src="./assets/' + esc(p.video.src) + '" aria-label="' + esc(p.title) + ' ' + esc(p.video.label || ['실물 시연', 'demonstration']) + '" aria-describedby="demo-caption"></video>' +
    '<div class="chapters" role="group" aria-label="' + tr(['장면부터 재생', 'Play from a scene']) + '">' + buttons + '</div>' +
    '<figcaption id="demo-caption">' + esc(p.caption) + '</figcaption></figure>';
}
function setupVideo() {
  const video = $('#demo');
  const buttons = $$('.chapters button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      video.currentTime = Number(button.dataset.time);
      video.play().catch(error => {
        if (error.name !== 'AbortError') video.focus();
      });
    });
  }
  video.addEventListener('timeupdate', () => {
    const chapter = buttons.findLast(b => Number(b.dataset.time) <= video.currentTime);
    for (const b of buttons) {
      if (b === chapter) b.setAttribute('aria-current', 'time');
      else b.removeAttribute('aria-current');
    }
  });
}
function releaseMedia() {
  removeModel?.();
  removeModel = null;
  $('#demo')?.pause();
}
function showProject(p) {
  if (current === p.id && detail.open) return;
  releaseMedia();
  current = p.id;
  const prizes = projectAwards(p);
  $('#detail-type').textContent = tr(p.type) + '   /   ' + p.date.replaceAll(' ', '\u00a0');
  $('#article').innerHTML = '<h2 id="detail-heading">' + esc(p.fullTitle || p.title) + '</h2>' +
    prizes.map(item => '<div class="detail-award">' + awardLabel() + awardNames([item]) + '</div>').join('') +
    tags(p) + projectMedia(p) +
    p.details.map(([heading, text], index) => '<h3>' + esc(heading) + '</h3><p>' + esc(text) + '</p>' +
      (p.contactStudy && index === 0 ? '<div id="contact-study"></div>' : '')).join('') +
    (p.model ? '<h3 class="model-heading">' + icon('cube') + esc(p.modelName) + '</h3><div id="viewer"></div>' : '') +
    (p.repo ? '<div class="actions">' + githubLink(p.repo, icon('github') + tr(['저장소 보기', 'Repository']), 'primary') +
    (p.file ? githubLink(p.repo + '/' + p.file, esc(p.fileName), 'outline') : '') + '</div>' : '');
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
  if (p.photos?.length) setupPhotos(p.photos);
  if (p.video) setupVideo();
  if (p.contactStudy) attachBerthStudy($('#contact-study'), berthguardData, tr);
  if (p.model) removeModel = attachViewer($('#viewer'), p.model, tr, icon);
}
function syncProject() {
  const match = /^#work\/([a-z0-9-]+)$/.exec(location.hash);
  const p = match && findProject(match[1]);
  if (p) showProject(p);
  else if (detail.open) {
    releaseMedia();
    current = null;
    detail.close();
    $('#article').replaceChildren();
  }
}
function dismiss() {
  if (history.state?.project) history.back();
  else {
    history.replaceState(null, '', '#projects');
    syncProject();
    $('#projects').scrollIntoView();
  }
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#work/"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
  e.preventDefault();
  history.pushState({project: true}, '', a.hash);
  syncProject();
});
$('#dismiss').addEventListener('click', dismiss);
detail.addEventListener('cancel', e => { e.preventDefault(); dismiss(); });
detail.addEventListener('click', e => {
  if (e.target !== detail) return;
  const box = detail.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dismiss();
});
window.addEventListener('hashchange', syncProject);

const nav = $('#nav');
const menu = $('#menu');
const navItems = $$('#nav a');
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('opened', open);
}
function updateNav() {
  const visible = navItems.filter(a => !a.hidden);
  const active = window.innerHeight + scrollY >= document.body.scrollHeight - 3 ? visible.at(-1) :
    visible.filter(a => $(a.hash).getBoundingClientRect().top <= 125).at(-1) || visible[0];
  navItems.forEach(a => {
    if (a === active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
menu.addEventListener('click', () => {
  setMenu(!nav.classList.contains('opened'));
  if (nav.classList.contains('opened')) navItems[0].focus({preventScroll: true});
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('opened')) { setMenu(false); menu.focus(); }
});
$('#header').addEventListener('focusout', e => {
  if (e.relatedTarget && !$('#header').contains(e.relatedTarget)) setMenu(false);
});
window.addEventListener('scroll', updateNav, {passive: true});
window.addEventListener('resize', () => {
  if (!menu.offsetWidth) setMenu(false);
  updateNav();
});
$('#language').addEventListener('click', () => {
  const section = $(nav.querySelector('[aria-current]').hash);
  const top = section.getBoundingClientRect().top;
  root.lang = en() ? 'ko' : 'en';
  save('lang', root.lang);
  renderLanguage();
  // Translated project cards and course names can change the page height.
  window.scrollBy({top: section.getBoundingClientRect().top - top, behavior: 'instant'});
  updateNav();
});
$('#theme').setAttribute('aria-pressed', root.dataset.theme === 'dark');
$('#theme').addEventListener('click', () => {
  root.classList.add('swap');
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  $('#theme').setAttribute('aria-pressed', root.dataset.theme === 'dark');
  save('theme', root.dataset.theme);
  void root.offsetWidth;
  requestAnimationFrame(() => root.classList.remove('swap'));
});
// A saved PDF should link to the source repositories even when printed from disk.
window.addEventListener('beforeprint', () => {
  $$('.card').forEach(card => {
    const repo = findProject(card.dataset.project).repo;
    if (repo) card.href = data.github + repo;
    else card.removeAttribute('href');
  });
});
window.addEventListener('afterprint', () => {
  $$('.card').forEach(card => {
    card.href = '#work/' + card.dataset.project;
  });
});
$('#print').addEventListener('click', () => window.print());
renderLanguage();
syncProject();
window.addEventListener('load', updateNav);
