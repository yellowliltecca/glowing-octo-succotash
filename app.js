const projects = [
  {
    "slug": "obverse",
    "name": "ЛИЦЕВОЙ",
    "topic": "Концепт-магазин одежды",
    "type": "Интерактивный fashion showcase",
    "url": "https://yellowliltecca.github.io/supreme-succotash/",
    "palette": [
      "#F2F4F7",
      "#0A0F18",
      "#A4ADB8",
      "#E0E3E8"
    ],
    "accent": "#111111",
    "image": "art/obverse.webp"
  },
  {
    "slug": "omg",
    "name": "OMG",
    "topic": "Тату-студия",
    "type": "Люксовая тату-студия",
    "url": "https://banditgeniy-dot.github.io/-/",
    "palette": [
      "#12060A",
      "#3A0C16",
      "#EAE0D7",
      "#7A2536"
    ],
    "accent": "#D6B18B",
    "image": "art/omg.webp"
  },
  {
    "slug": "maison-vell",
    "name": "Maison Vell",
    "topic": "Модный дом",
    "type": "Luxury fashion landing",
    "url": "https://yellowliltecca.github.io/friendly-telegram/",
    "palette": [
      "#EEE9E3",
      "#1A1A1A",
      "#B59B82",
      "#FFFFFF"
    ],
    "accent": "#7F6A57",
    "image": "art/maison-vell.webp"
  },
  {
    "slug": "avtoceh",
    "name": "АвтоЦех №1",
    "topic": "Автосервис",
    "type": "Сервис и ремонт авто",
    "url": "https://yellowliltecca.github.io/car/",
    "palette": [
      "#E9F3FA",
      "#163A5A",
      "#74A9D6",
      "#FFFFFF"
    ],
    "accent": "#295E89",
    "image": "art/avtoceh.webp"
  },
  {
    "slug": "vestra",
    "name": "VESTRA",
    "topic": "Верхняя одежда",
    "type": "Технологичная outerwear",
    "url": "https://yellowliltecca.github.io/vigilant-system/",
    "palette": [
      "#EAF1F6",
      "#263544",
      "#8A98A8",
      "#FFFFFF"
    ],
    "accent": "#415B75",
    "image": "art/vestra.webp"
  },
  {
    "slug": "maison-vera",
    "name": "Maison Véra",
    "topic": "Показ моды",
    "type": "Fashion show / runway",
    "url": "https://yellowliltecca.github.io/crispy-parakeet/",
    "palette": [
      "#F6F2EC",
      "#1B1A1A",
      "#9F7D5F",
      "#FFFFFF"
    ],
    "accent": "#CAAF8E",
    "image": "art/maison-vera.webp"
  },
  {
    "slug": "nigde",
    "name": "НИГДЕ",
    "topic": "Концепт-стор",
    "type": "Редакционный fashion concept",
    "url": "https://yellowliltecca.github.io/potential-parakeet/",
    "palette": [
      "#090909",
      "#E7E5E1",
      "#777777",
      "#1E1E1E"
    ],
    "accent": "#CFC6B7",
    "image": "art/nigde.webp"
  },
  {
    "slug": "kairn",
    "name": "КАИРН",
    "topic": "Горнолыжная коллекция",
    "type": "Премиальный snow gear",
    "url": "https://yellowliltecca.github.io/literate-octo-pancake/",
    "palette": [
      "#E9F4FA",
      "#2B6F97",
      "#FFFFFF",
      "#8DBBD6"
    ],
    "accent": "#6FD4FF",
    "image": "art/kairn.webp"
  },
  {
    "slug": "legenda",
    "name": "ЛЕГЕНДА",
    "topic": "Клуб единоборств",
    "type": "Сайт спортивного клуба",
    "url": "https://legenda64.ru/",
    "palette": [
      "#131313",
      "#b01e24",
      "#eee9df",
      "#69645d"
    ],
    "accent": "#b01e24",
    "image": "art/legenda.webp"
  },
  {
    "slug": "prag",
    "name": "ПРАГ",
    "topic": "Студия межкомнатных дверей",
    "type": "Интерактивный каталог дверей",
    "url": "https://yellowliltecca.github.io/prag-door-studio/",
    "palette": [
      "#f4efe6",
      "#30251d",
      "#755439",
      "#d9cdc0"
    ],
    "accent": "#30251d",
    "image": "art/prag.webp"
  }
];

const q = selector => document.querySelector(selector);
const stage = q('.stage');
const journey = q('.journey');
const rig = q('.rig');
const laptop = q('.laptop');
const base = q('.base');
const screen = q('.glass');
const intro = q('.intro');
const stripe = q('.stripe');
const desk = q('.desk');
const shadow = q('.surface-shadow');
const viewer = q('.viewer');
const topicWindow = q('.topic-window');
const track = q('.topic-track');
const launch = q('#launch');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

let activeFrame = q('.glass iframe');
const phone = matchMedia('(max-width:760px), (pointer:coarse) and (max-width:1440px)').matches;
if (phone) {
  for (const project of projects) project.image = 'art/phone/' + project.slug + '.webp?v=fit3';
}
let poster;
let phoneDots = [];
let phoneCue;
let phoneSelectionTimer = 0;
if (phone) {
  document.documentElement.classList.add('phone-preview');
  document.documentElement.classList.remove('entering');
  poster = new Image();
  poster.className = 'phone-poster';
  poster.alt = projects[0].name;
  poster.fetchPriority = 'high';
  poster.decoding = 'async';
  poster.src = projects[0].image;
  rig.replaceChildren(poster);
  activeFrame = null;
  q('.swipe-label span').textContent = 'Листайте вбок';
  q('.project-count').setAttribute('aria-live', 'polite');
  phoneCue = document.createElement('div');
  phoneCue.className = 'phone-start-note';
  phoneCue.textContent = 'СВАЙПНИТЕ ВВЕРХ';
  stage.append(phoneCue);
  const dots = document.createElement('div');
  dots.className = 'phone-dots';
  dots.setAttribute('role', 'group');
  dots.setAttribute('aria-label', 'Переключение проектов');
  phoneDots = projects.map((project, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Выбрать ' + project.name);
    dot.addEventListener('click', () => moveTo(index));
    dots.append(dot);
    return dot;
  });
  q('.viewer-footer').prepend(dots);
} else {
  activeFrame.src = projects[0].url;
}
let pendingFrame = null;
let switchToken = 0;
let selected = 0;
let pendingPaint = false;
let lastProgress = -1;
let lastInnerScroll = -100;
let lastCarouselPosition = -1;
let viewerLayoutReady = false;
let lastLayoutWidth = 0;
let lastLayoutHeight = 0;
let projectCommitTimer = 0;
let programmaticTarget = null;
let programmaticScrollTimer = 0;
let carouselSnapTimer = 0;
let gesture = null;
let suppressClick = false;

// Render project pages at a laptop-friendly desktop viewport, then fit that viewport
// precisely to the physical glass area. This avoids a stale, hard-coded 0.532 scale.
const PREVIEW_VIEWPORT = {width: 1200, height: 738};
function fitProjectFrame(frame) {
  if (!frame || !screen) return;
  const width = screen.clientWidth || 774;
  const height = screen.clientHeight || 475;
  const scale = Math.min(width / PREVIEW_VIEWPORT.width, height / PREVIEW_VIEWPORT.height);
  frame.style.width = PREVIEW_VIEWPORT.width + 'px';
  frame.style.height = PREVIEW_VIEWPORT.height + 'px';
  frame.style.transform = 'scale(' + scale.toFixed(5) + ')';
}

fitProjectFrame(activeFrame);
if (!phone && 'ResizeObserver' in window) {
  const previewResizeObserver = new ResizeObserver(() => {
    fitProjectFrame(activeFrame);
    if (pendingFrame) fitProjectFrame(pendingFrame);
  });
  previewResizeObserver.observe(screen);
}

const clamp = value => Math.max(0, Math.min(1, value));
const ease = value => value * value * (3 - 2 * value);
const mix = (from, to, amount) => from + (to - from) * amount;
// The same contain-fit calculation is used by both device compositions.
function fitDevice(availableWidth, availableHeight, naturalWidth, naturalHeight) {
  return Math.max(.001, Math.min(Math.max(1, availableWidth) / naturalWidth, Math.max(1, availableHeight) / naturalHeight));
}
const scrollSpan = () => Math.max(1, journey.offsetHeight - stage.offsetHeight);
const currentProgress = () => clamp((scrollY - journey.offsetTop) / scrollSpan());

// The screen always keeps the current page visible while the next project loads.
function updateProjectControls(index) {
  topicButtons.forEach((button, i) => {
    button.classList.toggle('is-active', i === index);
    button.setAttribute('aria-pressed', String(i === index));
  });
  if (phone) {
    q('.project-count').textContent = String(index + 1).padStart(2, '0') + ' / ' + String(projects.length).padStart(2, '0');
    phoneDots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === index)));
  }
  launch.href = projects[index].url;
  launch.textContent = phone ? 'Открыть сайт' : 'Открыть ' + projects[index].name;
}

function showProject(index) {
  index = Math.max(0, Math.min(projects.length - 1, index));
  if (index === selected) return;
  updateProjectControls(index);

  const direction = Math.sign(index - selected);
  selected = index;
  const project = projects[index];
  if (phone) {
    poster.fetchPriority = 'auto';
    const ticket = ++switchToken;
    const image = new Image();
    image.className = 'phone-poster';
    image.alt = project.name;
    image.src = project.image;
    const present = () => {
      if (ticket !== switchToken) return;
      if (!image.naturalWidth) { poster.src = project.image; poster.alt = project.name; return; }
      const old = poster;
      poster = image;
      rig.replaceChildren(image);
      if (reduced.matches || viewer.inert || !image.animate) return;
      old.alt = '';
      old.style.cssText = 'position:absolute;inset:var(--bezel);width:calc(100% - 2 * var(--bezel));height:calc(100% - 2 * var(--bezel))';
      rig.append(old);
      const opts = {duration:320,easing:'cubic-bezier(.22,.7,.25,1)'};
      image.animate([{transform:'translateX('+direction*12+'px)'},{transform:'none'}],opts);
      const fade = old.animate([{opacity:1},{opacity:0,transform:'translateX('+(-direction*12)+'px)'}],opts);
      fade.onfinish = fade.oncancel = () => old.remove();
    };
    image.decode().then(present, present);
    return;
  }
  const url = project.url;
  const token = ++switchToken;

  if (pendingFrame) {
    pendingFrame.remove();
    pendingFrame = null;
  }

  const incoming = document.createElement('iframe');
  incoming.className = 'project-frame';
  incoming.title = 'Предпросмотр проекта ' + project.name;
  incoming.tabIndex = -1;
  incoming.loading = 'eager';
  incoming.setAttribute('sandbox', 'allow-scripts allow-same-origin');
  incoming.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  fitProjectFrame(incoming);
  incoming.addEventListener('load', () => {
    if (token !== switchToken) {
      incoming.remove();
      return;
    }

    const previous = activeFrame;
    activeFrame = incoming;
    pendingFrame = null;
    fitProjectFrame(incoming);
    incoming.classList.add('is-visible');
    previous.classList.remove('is-visible');
    screen.classList.remove('is-loading');
    screen.setAttribute('aria-busy', 'false');
    lastInnerScroll = -100;
    requestAnimationFrame(() => scrollInside(lastProgress, true));
    window.setTimeout(() => previous.remove(), 280);
  }, {once: true});
  incoming.addEventListener('error', () => {
    if (token !== switchToken) return;
    screen.classList.remove('is-loading');
    screen.setAttribute('aria-busy', 'false');
  }, {once: true});

  pendingFrame = incoming;
  screen.append(incoming);
  screen.classList.add('is-loading');
  screen.setAttribute('aria-busy', 'true');
  incoming.src = url;
}

function finishProgrammaticScroll() {
  if (programmaticTarget === null) return;
  window.clearTimeout(programmaticScrollTimer);
  const actual = Math.round(projectPositionFromProgress(currentProgress()));
  programmaticTarget = null;
  showProject(actual);
}

function moveTo(index, instant = false) {
  index = Math.max(0, Math.min(projects.length - 1, index));
  showProject(index);
  if (phone) {
    window.clearTimeout(phoneSelectionTimer);
    topicWindow.scrollTo({left: index * phonePitch, behavior: 'instant'});
    const relativeTop = journey.getBoundingClientRect().top;
    if (relativeTop > -phoneSpan * .49 || relativeTop < -phoneSpan) {
      window.scrollTo({top: phoneTop + phoneSpan * .59, behavior: reduced.matches ? 'instant' : 'smooth'});
    }
    return;
  }
  const targetProgress = CAROUSEL_START + index * CAROUSEL_STEP;
  const snapNow = instant || reduced.matches;
  programmaticTarget = snapNow ? null : index;
  window.clearTimeout(programmaticScrollTimer);
  window.scrollTo({
    top: journey.offsetTop + scrollSpan() * targetProgress,
    behavior: snapNow ? (reduced.matches ? 'auto' : 'instant') : 'smooth'
  });
  if (snapNow) {
    track.classList.add('is-snapping');
    updateCarousel(index);
    lastCarouselPosition = index;
    window.clearTimeout(carouselSnapTimer);
    carouselSnapTimer = window.setTimeout(() => track.classList.remove('is-snapping'), 340);
  } else {
    programmaticScrollTimer = window.setTimeout(finishProgrammaticScroll, 850);
  }
}

// Editorial portfolio cards retain the original interactive preview selection.
const workLabels = {
  legenda: ["СПОРТ", "ЕДИНОБОРСТВА", "КЛУБ"],
  prag: ["ИНТЕРЬЕР", "ДВЕРИ", "КАТАЛОГ"],
  obverse: ['E-COMMERCE', 'FASHION', 'CONCEPT STORE'],
  omg: ['САЙТ СТУДИИ', 'ТАТУИРОВКИ', 'АРТ'],
  'maison-vell': ['LOOKBOOK', 'МОДА', 'КОЛЛЕКЦИЯ'],
  avtoceh: ['БИЗНЕС', 'АВТОСЕРВИС', 'УСЛУГИ'],
  vestra: ['FASHION', 'OUTERWEAR', 'ВИТРИНА'],
  'maison-vera': ['RUNWAY', 'FASHION', 'LOOKBOOK'],
  nigde: ['FASHION', 'EDITORIAL', 'CONCEPT STORE'],
  kairn: ['SNOW GEAR', 'OUTDOOR', 'КОЛЛЕКЦИЯ']
};
projects.forEach((project, index) => {
  const button = document.createElement('button');
  button.className = 'work-poster editorial-work';
  button.type = 'button';
  button.setAttribute('aria-label', 'Смотреть проект ' + project.name + ': ' + project.topic);
  button.addEventListener('click', () => moveTo(index));

  const cover = document.createElement('img');
  cover.src = project.image;
  cover.alt = 'Предпросмотр проекта ' + project.name;
  cover.loading = 'lazy';
  cover.decoding = 'async';
  cover.fetchPriority = 'low';

  const caption = document.createElement('span');
  caption.className = 'work-caption';
  const number = document.createElement('span');
  number.className = 'work-number';
  number.setAttribute('aria-hidden', 'true');
  number.textContent = String(index + 1).padStart(2, '0');
  const copy = document.createElement('span');
  copy.className = 'work-copy';
  const title = document.createElement('strong');
  title.className = 'work-name';
  title.textContent = project.slug === 'maison-vell' ? 'Коллекция SS27' : project.topic;
  const tags = document.createElement('span');
  tags.className = 'work-tags';
  tags.textContent = (workLabels[project.slug] || [project.type]).join('  /  ');
  copy.append(title, tags);
  const cta = document.createElement('span');
  cta.className = 'work-cta';
  cta.textContent = 'Смотреть проект';
  caption.append(number, copy, cta);
  button.append(cover, caption);
  q('#rows').append(button);
});

q('.action').addEventListener('click', event => {
  event.preventDefault();
  moveTo(0);
});

// Draw the laptop keyboard once; it is decorative and never participates in layout updates.
if (!phone) {
  const keys = ['1234567890−=', 'QWERTYUIOP[]', 'ASDFGHJKL;', 'ZXCVBNM,./', '⌃ ⌥ ⌘ _ ⌘ ⌥'];
  for (const line of keys) {
    const row = document.createElement('div');
    row.className = 'keyrow';
    for (const key of line.replaceAll(' ', '')) {
      const keycap = document.createElement('b');
      keycap.textContent = key === '_' ? '' : key;
      if (key === '_') keycap.style.flex = '7';
      row.append(keycap);
    }
    q('.keyboard').append(row);
  }
  q('.keyboard').setAttribute('aria-hidden', 'true');
}

// Compact project cards replace the old canvas-fragmented text carousel.
const topicButtons = projects.map((project, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'project-choice';
  button.setAttribute('aria-label', 'Выбрать ' + project.name + ': ' + project.topic);
  button.setAttribute('aria-pressed', String(index === selected));

  const thumb = document.createElement('span');
  thumb.className = 'project-choice__thumb';
  const image = document.createElement('img');
  image.src = project.image;
  image.alt = '';
  image.loading = index === 0 ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.fetchPriority = 'low';
  thumb.append(image);

  const copy = document.createElement('span');
  copy.className = 'project-choice__copy';
  const number = document.createElement('small');
  number.className = 'project-choice__number';
  number.textContent = String(index + 1).padStart(2, '0');
  const name = document.createElement('strong');
  name.textContent = project.name;
  const type = document.createElement('span');
  type.className = 'project-choice__type';
  type.textContent = project.topic;
  copy.append(number, name, type);

  button.append(thumb, copy);
  button.addEventListener('click', () => moveTo(index));
  button.addEventListener('keydown', event => {
    const step = {ArrowLeft: -1, ArrowRight: 1}[event.key];
    if (!step) return;
    event.preventDefault();
    const target = Math.max(0, Math.min(projects.length - 1, index + step));
    topicButtons[target].focus({preventScroll: true});
    moveTo(target);
  });
  track.append(button);
  return button;
});

function updateCarousel(position) {
  if (!topicButtons.length) return;
  const width = topicWindow.clientWidth;
  const left = Math.floor(position);
  const right = Math.ceil(position);
  const center = index => topicButtons[index].offsetLeft + topicButtons[index].offsetWidth / 2;
  const shift = width / 2 - mix(center(left), center(right), position - left);
  track.style.transform = 'translate3d(' + shift + 'px,0,0)';

  const active = Math.round(position);
  topicButtons.forEach((button, index) => {
    const distance = Math.min(1, Math.abs(position - index));
    button.style.opacity = String(1 - distance * .24);
    button.style.transform = 'scale(' + (1 - distance * .035) + ')';
    button.classList.toggle('is-active', index === active);
    button.setAttribute('aria-pressed', String(index === active));
  });
}

function carouselCardPitch() {
  const card = topicButtons[0];
  if (!card) return Math.max(1, topicWindow.clientWidth * .82);
  const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
  return Math.max(1, card.offsetWidth + gap);
}

function scrub(delta) {
  const span = scrollSpan();
  const start = journey.offsetTop + span * CAROUSEL_START;
  const end = journey.offsetTop + span * CAROUSEL_END;
  // One card-width gesture always advances exactly one project, on both touch and trackpads.
  const distance = delta * span * CAROUSEL_STEP / carouselCardPitch();
  window.scrollTo({top: Math.max(start, Math.min(end, scrollY + distance)), behavior: 'instant'});
}

function snappedIndex(startIndex, delta, pitch) {
  const cards = delta / Math.max(1, pitch);
  const magnitude = Math.abs(cards);
  const steps = magnitude < .22 ? 0 : Math.max(1, Math.floor(magnitude + .78));
  return Math.max(0, Math.min(MAX_PROJECT_INDEX, startIndex + Math.sign(cards) * steps));
}

let wheelTimer = 0;
let wheelDistance = 0;
let wheelStartIndex = 0;
let wheelActive = false;
topicWindow.addEventListener('wheel', event => {
  if (phone) return;
  if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  event.preventDefault();
  if (!wheelActive) {
    wheelStartIndex = Math.round(projectPositionFromProgress(currentProgress()));
    wheelDistance = 0;
    wheelActive = true;
  }
  wheelDistance += event.deltaX;
  scrub(event.deltaX);
  window.clearTimeout(wheelTimer);
  wheelTimer = window.setTimeout(() => {
    const target = snappedIndex(wheelStartIndex, wheelDistance, carouselCardPitch());
    wheelActive = false;
    wheelDistance = 0;
    moveTo(target, true);
  }, 220);
}, {passive: false});

topicWindow.addEventListener('pointerdown', event => {
  if (phone) return;
  if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
  suppressClick = false;
  const startIndex = Math.round(projectPositionFromProgress(currentProgress()));
  gesture = {
    id: event.pointerId,
    startX: event.clientX,
    lastX: event.clientX,
    startIndex,
    drag: false
  };
});
topicWindow.addEventListener('pointermove', event => {
  if (!gesture || gesture.id !== event.pointerId) return;
  const totalDelta = gesture.startX - event.clientX;
  if (!gesture.drag && Math.abs(totalDelta) < 7) return;
  gesture.drag = true;
  topicWindow.setPointerCapture(event.pointerId);
  track.classList.add('is-dragging');
  const position = Math.max(0, Math.min(MAX_PROJECT_INDEX, gesture.startIndex + totalDelta / carouselCardPitch()));
  updateCarousel(position);
  gesture.lastX = event.clientX;
});
function finishGesture(event) {
  if (!gesture || gesture.id !== event.pointerId) return;
  const finished = gesture;
  gesture = null;
  suppressClick = finished.drag && event.type === 'pointerup';
  track.classList.remove('is-dragging');
  if (finished.drag) {
    const totalDelta = event.type === 'pointercancel' ? 0 : finished.startX - event.clientX;
    const target = snappedIndex(finished.startIndex, totalDelta, carouselCardPitch());
    moveTo(target, true);
  }
}
window.addEventListener('pointerup', finishGesture);
window.addEventListener('pointercancel', finishGesture);
topicWindow.addEventListener('click', event => {
  if (suppressClick) {
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }
}, true);

function scrollInside(progress, force = false) {
  if (reduced.matches || !Number.isFinite(progress)) return;
  const start = CAROUSEL_START + selected * CAROUSEL_STEP + 0.01;
  const next = 280 * ease(clamp((progress - start) / 0.08));
  if (!force && Math.abs(next - lastInnerScroll) < 4) return;
  lastInnerScroll = next;
  try {
    activeFrame.contentWindow.scrollTo({top: next, behavior: 'instant'});
  } catch (_) {
    // The local preview may still be starting; its load handler retries this once ready.
  }
}

const CAROUSEL_START = 0.58;
// Keep the last project centered before the sticky stage leaves the viewport.
const CAROUSEL_END = 0.96;
const MAX_PROJECT_INDEX = Math.max(0, projects.length - 1);
const CAROUSEL_STEP = (CAROUSEL_END - CAROUSEL_START) / Math.max(1, MAX_PROJECT_INDEX);
function projectPositionFromProgress(progress) {
  return Math.max(0, Math.min(MAX_PROJECT_INDEX, (progress - CAROUSEL_START) / CAROUSEL_STEP));
}

function syncProjectFromScroll() {
  if ((gesture && gesture.drag) || wheelActive || programmaticTarget !== null) return;
  const progress = currentProgress();
  const position = projectPositionFromProgress(progress);
  showProject(progress < .5 ? 0 : Math.round(position));
}

function scheduleProjectSync() {
  if (programmaticTarget !== null) return;
  window.clearTimeout(projectCommitTimer);
  projectCommitTimer = window.setTimeout(syncProjectFromScroll, 180);
}

let phonePitch = 1;
let phoneSpan = 1;
let phoneTop = 0;
let phoneLayout;
let previousPhoneProgress = -1;
let lastPhoneZoom = -1;
let lastPhoneFade = -1;
let lastPhoneReveal = -1;
const header = q('header');
const stageContact = q('.stage-contact');

function measurePhone() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const wide = w > h;
  const footerHeight = viewer.offsetHeight;
  const edge = Math.max(10, Math.min(32, w * .03));
  const gap = Math.max(8, Math.min(20, h * .017));
  const aspect = 4 / 3;
  const galleryTop = h < 450 ? 48 : 64;
  const split = wide && w >= 530 && h <= 550;
  const pane = split ? w * .52 : w;
  const availableHeight = split ? h - edge*2 : h - footerHeight - gap - galleryTop - edge;
  const width = 4 * fitDevice(pane - 2*edge, availableHeight, 4, 3);
  const height = width / aspect;
  const top = split ? (h-height)/2 : galleryTop + Math.max(0, availableHeight-height)/2;

  // Layout offsets ignore the active zoom during a resize.
  const cards = intro.querySelector('.samples');
  let originX = cards.offsetWidth/2;
  for(let n=cards;n && n!==stage;n=n.offsetParent)originX+=n.offsetLeft;
  if(getComputedStyle(cards).position==='absolute')originX=w/2;
  let anchor = cards.offsetHeight/2;
  for (let node=cards; node && node!==stage; node=node.offsetParent) anchor+=node.offsetTop;
  anchor = Math.min(.55*h, anchor);
  intro.style.transformOrigin = '50% '+(anchor-intro.offsetTop)+'px';
  const center=cards.children[1];
  phoneLayout = {w:pane,width,anchor:anchor-0.045*cards.offsetHeight,startX:originX,top,
    startWidth:center.offsetWidth,startHeight:center.offsetHeight,
    bezel:Math.min(11,Math.max(7,w*.022)),sides:[cards.firstElementChild,cards.lastElementChild]};
  const viewerTop = (split ? Math.max(50,(h-footerHeight+40)/2) : top+height+gap)+'px';
  if (viewer.style.top !== viewerTop) viewer.style.top = viewerTop;
  phoneSpan = scrollSpan();
  phoneTop = scrollY + journey.getBoundingClientRect().top;
  const first = topicButtons[0];
  const pitch = topicButtons[1] ? topicButtons[1].offsetLeft - first.offsetLeft : first.offsetWidth;
  const padding = Math.max(0, (topicWindow.clientWidth - first.offsetWidth) / 2) + 'px';
  const geometryChanged = Math.abs(phonePitch - pitch) > .5 || track.style.paddingInline !== padding;
  phonePitch = Math.max(1, pitch);
  if (geometryChanged) {
    track.style.paddingInline = padding;
    topicWindow.scrollLeft = selected * phonePitch;
  }
  previousPhoneProgress = -1;
  lastPhoneZoom = -1;
  requestPaint();
}

let motionProgress = null;
let motionVelocity = 0;
let motionTime = 0;

function smoothEntrance(target) {
  const now = performance.now();
  if (motionProgress === null || reduced.matches) {
    motionProgress = target;
    motionVelocity = 0;
    motionTime = 0;
  } else if (motionProgress !== target || motionVelocity !== 0) {
    // Exact critically damped step in seconds. Limit long frames after tab suspension.
    const dt = motionTime ? Math.min(.034, (now - motionTime) / 1000) : 1/120;
    const rate = phone ? 5.85 : 16;
    const distance = motionProgress - target;
    const delta = (motionVelocity + rate * distance) * dt;
    const decay = Math.exp(-rate * dt);
    motionProgress = target + (distance + delta) * decay;
    motionVelocity = (motionVelocity - rate * delta) * decay;
    if (Math.abs(motionProgress - target) < .00015 && Math.abs(motionVelocity) < .004) {
      motionProgress = target;
      motionVelocity = motionTime = 0;
    } else {
      motionTime = now;
      requestPaint();
    }
  }
  return motionProgress;
}

function paintPhone() {
  const fraction = (scrollY - phoneTop) / phoneSpan;
  const progress = smoothEntrance(Math.min(.65, clamp(fraction)*1.14));
  const exit = reduced.matches ? 0 : ease(clamp((fraction-.78)/.22));
  rig.style.scale = exit ? String(1-.055*exit) : '';
  viewer.style.scale = exit ? String(1-.035*exit) : '';
  if (progress === previousPhoneProgress) return;
  previousPhoneProgress = progress;
  const {w,width,anchor,startX,top,startWidth,startHeight,bezel,sides} = phoneLayout;
  const t = reduced.matches ? Number(progress >= .35) : ease(clamp(progress / .64));
  if (t !== lastPhoneZoom) {
    lastPhoneZoom = t;
    // Keep scroll-linked custom properties local to the visible stage and header.
    const shade = t.toFixed(3);
    stage.style.setProperty('--zoom-dark', shade);
    header.style.setProperty('--zoom-dark', shade);
    const expand = reduced.matches ? t : ease(clamp(progress/.59));
    const dim = reduced.matches ? t : ease(clamp(progress/.275));
    const spread = reduced.matches ? t : ease(clamp(progress/.36));
    intro.style.transform = dim ? 'scale('+(1+.32*dim)+')' : '';
    intro.style.setProperty('--copy-opacity', String(1-dim));
    sides.forEach((card,i)=>{
      const sign=i?1:-1;
      card.style.translate=(sign*spread*52)+'vw 0';
      card.style.rotate=(sign*spread*15)+'deg';
    });
    stripe.style.transform = dim ? 'scale('+(1+.42*dim)+')' : '';
    const bw=mix(startWidth,width,expand);
    const bh=mix(startHeight,width*.75,expand);
    const x=mix(startX,w/2,expand)-bw/2;
    const y=mix(anchor,top+width*.375,expand)-bh/2;
    rig.style.setProperty('--rim',String(expand*(.38+.62*Math.sin(Math.PI*expand))));
    rig.style.width=bw+'px';
    rig.style.height=bh+'px';
    rig.style.setProperty('--bezel',bezel*ease(clamp((expand-.15)/.8))+'px');
    rig.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+((1-expand)*2)+'deg)';
    rig.style.pointerEvents=expand>.94?'auto':'none';
    viewer.style.transform='translateX(-50%)';
  }
  const fade = reduced.matches ? t : ease(clamp((progress-.045)/.26));
  if (fade !== lastPhoneFade) {
    lastPhoneFade = fade;
    intro.style.opacity = shadow.style.opacity = phoneCue.style.opacity = 1 - fade;
    stripe.style.opacity = 1 - fade*.67;
    intro.style.visibility = fade >= 1 ? 'hidden' : 'visible';
    if (intro.inert !== (fade > .75)) intro.inert = fade > .75;
  }
  const reveal = reduced.matches ? t : ease(clamp((progress - .29) / .24));
  if (reveal !== lastPhoneReveal) {
    lastPhoneReveal = reveal;
    viewer.style.translate = reduced.matches ? '' : '0 '+(14*(1-reveal))+'px';
    viewer.style.opacity = reveal;
    viewer.style.visibility = reveal ? 'visible' : 'hidden';
    if (viewer.inert !== (reveal < .85)) viewer.inert = reveal < .85;
    stageContact?.classList.toggle('is-visible', reveal >= .70);
  }
}

let desktopGeometry = null;
function paint() {
  pendingPaint = false;
  if (phone) return paintPhone();
  rig.style.scale = viewer.style.scale = "";
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const compactLandscape = width <= 900 && height <= 520 && width > height;
  const mobile = width <= 720 || compactLandscape;
  const progress = currentProgress();

  const cameraProgress = smoothEntrance(Math.min(progress, .58));
  const lift = reduced.matches ? Number(cameraProgress >= .32) : ease(clamp((cameraProgress-.08)/.41));
  rig.parentElement.style.transform = 'translate3d(0,' + ((1-lift)*110) + '%,0)';
  rig.parentElement.style.transition = 'none';
  const t = reduced.matches ? Number(progress >= .32) : ease(clamp(cameraProgress / .50));
  const introOpacity = 1 - ease(clamp(cameraProgress / .29));
  // Fit the complete laptop and its controls inside the same viewport budget.
  if (!desktopGeometry || desktopGeometry.width !== width || desktopGeometry.height !== height) {
    const edge = Math.max(12, Math.min(40, width * .025));
    const gap = Math.max(8, Math.min(16, height * .018));
    const top = Math.max(12, height * .035);
    const availableHeight = height - top - viewer.offsetHeight - gap - edge;
    const endScale = fitDevice(width - edge * 2, availableHeight, 875, 620);
    const startScale = fitDevice(width * .60, height * .60, 875, 620);
    const endY = top + Math.max(0, availableHeight - 620 * endScale) / 2 + 255 * endScale;
    desktopGeometry = {width,height,startScale,endScale,endY};
  }
  const {startScale,endScale,endY} = desktopGeometry;
  const centerX = mix(width * .56, width * .5, t);
  const centerY = mix(height * .415, endY, t);

  rig.style.left = centerX + 'px';
  rig.style.top = centerY + 'px';
  rig.style.transform = 'translate3d(-50%,-50%,0) scale(' + mix(startScale, endScale, t) + ')';
  laptop.style.transform = 'rotateZ(' + mix(mobile ? -3.5 : -2, 0, t) + 'deg) rotateY(' + mix(mobile ? -31 : -24, 0, t) + 'deg) rotateX(' + mix(mobile ? -8 : -6, -2, t) + 'deg)';
  rig.style.perspective = mix(2000, 7500, t) + 'px';
  base.style.transform = 'rotateX(' + mix(78, 87, t) + 'deg)';
  stripe.style.opacity = introOpacity;
  intro.style.opacity = introOpacity;
  intro.inert = introOpacity < .3;
  intro.style.transform = 'translate3d(0,' + (-28 * (1 - introOpacity)) + 'px,0)';
  desk.style.opacity = 1 - .80 * t;
  shadow.style.opacity = 1 - t;

  const position = projectPositionFromProgress(progress);
  const reveal = progress === 0 ? 0 : ease(clamp((cameraProgress - .50) / .075));
  viewer.style.opacity = String(reveal);
  viewer.style.visibility = reveal ? 'visible' : 'hidden';
  viewer.inert = reveal < .9;

  if (reveal) {
    if (!viewerLayoutReady || width !== lastLayoutWidth || height !== lastLayoutHeight) {
      // Measure once when the camera settles, rather than forcing layout on every scroll frame.
      const stageTop = stage.getBoundingClientRect().top;
      const baseBottom = base.getBoundingClientRect().bottom - stageTop;
      viewer.style.width = width * .96 + 'px';
      const compactLandscape = width <= 900 && height <= 520 && width > height;
      const selectorGap = Math.max(8, Math.min(16, height * .018));
      viewer.style.top = (baseBottom + selectorGap) + 'px';
      viewerLayoutReady = true;
      lastLayoutWidth = width;
      lastLayoutHeight = height;
    }
    if (Math.abs(position - lastCarouselPosition) > .001) {
      updateCarousel(position);
      lastCarouselPosition = position;
    }
  } else {
    viewerLayoutReady = false;
  }

  if (Math.abs(progress - lastProgress) > .002 || progress === 0) {
    scrollInside(progress);
    lastProgress = progress;
  }
}

function requestPaint() {
  if (!pendingPaint) {
    pendingPaint = true;
    requestAnimationFrame(paint);
  }
}

activeFrame?.addEventListener('load', () => scrollInside(lastProgress, true), {once: true});
window.addEventListener('scroll', () => {
  requestPaint();
  if (!phone) scheduleProjectSync();
}, {passive: true});
window.addEventListener('scrollend', finishProgrammaticScroll, {passive: true});
window.addEventListener('resize', () => {
  if (phone) return;
  fitProjectFrame(activeFrame);
  if (pendingFrame) fitProjectFrame(pendingFrame);
  viewerLayoutReady = false;
  desktopGeometry = null;
  lastCarouselPosition = -1;
  requestPaint();
});
reduced.addEventListener('change', () => {
  previousPhoneProgress = -1;
  viewerLayoutReady = false;
  requestPaint();
});
window.addEventListener('pageshow', () => {
  if (scrollY > 2) document.documentElement.classList.remove('entering');
});
q('.display-hinge')?.addEventListener('animationend', event => {
  if (event.animationName === 'open-display') document.documentElement.classList.remove('entering');
});

// Warm the tiny local project entry pages in the browser cache without loading three live iframes.
function prefetchProjectPages() {
  if (phone || navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '')) return;
  projects.slice(1).forEach(project => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = project.url;
    document.head.append(link);
  });
}
// Avoid speculative requests to external project sites.

updateProjectControls(0);
if (phone) {
  document.documentElement.classList.add('shared-screen');
  measurePhone();
  // Keep vertical scrolling native. Only a horizontal swipe changes the preview.
  let swipe;
  rig.addEventListener('pointerdown', e => {
    if (e.isPrimary && !viewer.inert) {
      swipe = {id:e.pointerId,x:e.clientX,y:e.clientY};
      rig.setPointerCapture(e.pointerId);
    }
  });
  rig.addEventListener('pointercancel', () => { swipe = null; });
  rig.addEventListener('pointerup', e => {
    if (!swipe || swipe.id !== e.pointerId) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > Math.max(32, Math.abs(dy)*1.3)) moveTo(selected - Math.sign(dx));
  });
  const controls = q('.viewer-footer');
  for (const step of [-1,1]) {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.className = 'gallery-arrow';
    arrow.setAttribute('aria-label',step < 0 ? 'Предыдущий проект' : 'Следующий проект');
    arrow.addEventListener('click',()=>moveTo((selected+step+projects.length)%projects.length));
    if (step < 0) controls.prepend(arrow);
    else controls.append(arrow);
  }
  measurePhone();
  // Preserve the gallery across orientation changes without moving readers of later sections.
  let landscape = innerWidth > innerHeight;
  window.addEventListener('resize', () => {
    const next = innerWidth > innerHeight;
    if (landscape === next) return;
    landscape = next;
    if (previousPhoneProgress >= .6 && previousPhoneProgress <= 1 &&
        stage.getBoundingClientRect().top >= -2) {
      window.scrollTo({top: journey.offsetTop + scrollSpan() * .8, behavior: 'instant'});
    }
  });
  let measurePending = false;
  const scheduleMeasure = () => {
    if (measurePending) return;
    measurePending = true;
    requestAnimationFrame(() => { measurePending = false; measurePhone(); });
  };
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(intro);
    observer.observe(stage);
    observer.observe(viewer);
  }
  window.addEventListener('resize', scheduleMeasure, {passive:true});
  document.fonts?.ready.then(scheduleMeasure);
  const settlePhoneSelection = () => {
    window.clearTimeout(phoneSelectionTimer);
    showProject(Math.round(topicWindow.scrollLeft / phonePitch));
  };
  topicWindow.addEventListener('scroll', () => {
    window.clearTimeout(phoneSelectionTimer);
    phoneSelectionTimer = window.setTimeout(settlePhoneSelection, 100);
  }, {passive: true});
  topicWindow.addEventListener('scrollend', settlePhoneSelection, {passive: true});
} else {
  updateCarousel(0);
}
paint();
