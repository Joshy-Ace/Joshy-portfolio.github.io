// =========================================================================
// CONFIGURACIÓN DE TU CORREO GMAIL (CAMBIA ESTO POR TU CORREO REAL)
// =========================================================================
const TU_GMAIL = "joshi.ace86@gmail.com";

// =========================================================================
// 1. ANIMACIÓN DE TRAZOS SVG EN TIEMPO REAL (INTRO INTACTA)
// =========================================================================
const splashScreen = document.getElementById('splash-screen');
const introLogoSvg = document.getElementById('intro-logo-svg');
const introBrandLockup = document.getElementById('intro-brand-lockup');
const splashProgress = document.getElementById('splash-progress');
const skipIntroBtn = document.getElementById('skip-intro-btn');
const replayIntroBtn = document.getElementById('replay-intro-btn');
let splashTimer = null;
let splashFillTimer = null;

function playLogoIntroAnimation() {
  clearTimeout(splashTimer);
  clearTimeout(splashFillTimer);
  splashScreen.classList.remove('hidden-splash');
  introLogoSvg.classList.remove('filled');
  introBrandLockup.classList.remove('visible-brand');
  splashProgress.style.transition = 'none';
  splashProgress.style.width = '0%';

  const strokes = introLogoSvg.querySelectorAll('.anim-stroke');
  const totalStrokes = strokes.length;
  const totalDrawWindow = 1800;

  strokes.forEach((path, index) => {
    const length = path.getTotalLength();
    path.style.transition = 'none';
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    path.style.opacity = '1';

    path.getBoundingClientRect();

    const delay = (index / totalStrokes) * totalDrawWindow;
    const duration = 520;

    path.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
    path.style.strokeDashoffset = '0';
  });

  requestAnimationFrame(() => {
    splashProgress.style.transition = 'width 2600ms cubic-bezier(0.16, 1, 0.3, 1)';
    splashProgress.style.width = '100%';
  });

  splashFillTimer = setTimeout(() => {
    introLogoSvg.classList.add('filled');
    introBrandLockup.classList.add('visible-brand');
  }, 1900);

  splashTimer = setTimeout(() => {
    hideSplash();
  }, 3200);
}

function hideSplash() {
  clearTimeout(splashTimer);
  splashScreen.classList.add('hidden-splash');
}

window.addEventListener('DOMContentLoaded', () => {
  playLogoIntroAnimation();
  initAmbientParticles();
  initDynamicRoleTyping();
});

skipIntroBtn.addEventListener('click', hideSplash);
replayIntroBtn.addEventListener('click', playLogoIntroAnimation);

// =========================================================================
// 2. FONDO DE PARTÍCULAS INTERACTIVAS EN CANVAS
// =========================================================================
function initAmbientParticles() {
  const canvas = document.getElementById('bg-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: null, y: null, radius: 140 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  document.documentElement.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = ['rgba(168, 85, 247, 0.55)', 'rgba(96, 165, 250, 0.5)', 'rgba(52, 211, 153, 0.45)'];
  const particleCount = Math.min(55, Math.floor((width * height) / 24000));
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 2.2 + 0.8,
      color: colors[i % colors.length]
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Sutil repulsión/atracción con el cursor
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          p.x -= dx * 0.012;
          p.y -= dy * 0.012;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Líneas sutiles entre partículas cercanas
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(147, 51, 234, ${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

// =========================================================================
// 3. TEXTO DINÁMICO EN EL HERO (EFECTO MÁQUINA DE ESCRIBIR)
// =========================================================================
function initDynamicRoleTyping() {
  const target = document.getElementById('dynamic-role');
  if (!target) return;

  const roles = [
    'Ilustración Digital',
    'Sitios Web Interactivos',
    'Social Media & Ads',
    'Branding & Packaging',
    'Diseño 3D Estilizado'
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  function tick() {
    const currentWord = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      target.textContent = currentWord.substring(0, charIndex);
    } else {
      charIndex++;
      target.textContent = currentWord.substring(0, charIndex);
    }

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 350;
    }

    setTimeout(tick, speed);
  }

  setTimeout(tick, 2200);
}

// =========================================================================
// 4. PORTAFOLIO CON TODAS TUS IMÁGENES REALES (19 ARCHIVOS EN /img)
// =========================================================================
// =========================================================================
// DISEÑOS 3D
// =========================================================================
// PARA AGREGAR UN DISEÑO: copia un bloque, cambia el "id" (que no se repita),
// el título, la descripción y las imágenes. Con 2 o más imágenes (por ejemplo,
// distintos ángulos) se arma sola una galería.
const designs3D = [
  {
    id: 6,
    title: "Collar 3D — Modelado & Render",
    category: "3d",
    categoryLabel: "Diseño & Render 3D",
    images: [
      { src: "img/collar.webp", caption: "Render 3D — Joyería & Iluminación de Estudio" }
    ],
    desc: "Modelado tridimensional, materiales metálicos y estudio de reflejos para presentación visual de producto."
  }
];

const projects = [
  {
    id: 3,
    title: "Girl in the Forest",
    category: "ilustracion",
    categoryLabel: "Ilustración Digital",
    badge: "Ilustración",
    images: [
      { src: "img/girl-in-the-forest.webp", caption: "Ilustración Atmosférica — Girl in the Forest" }
    ],
    desc: "Ilustración digital centrada en iluminación ambiental, atmósfera mística del bosque y paleta cromática profunda."
  },
  {
    id: 5,
    title: "El Principito — Reinterpretación Visual",
    category: "ilustracion",
    categoryLabel: "Ilustración Digital",
    badge: "Ilustración",
    images: [
      { src: "img/principito.webp", caption: "Ilustración Editorial — El Principito" }
    ],
    desc: "Ilustración narrativa inspirada en El Principito, combinando texturas suaves, composición poética y expresividad de personaje."
  },
  {
    id: 7,
    title: "Diseño de Personaje Original",
    category: "ilustracion",
    categoryLabel: "Character Design",
    badge: "Concept Art",
    images: [
      { src: "img/diseño de personaje.webp", caption: "Character Sheet & Estudio de Silueta" }
    ],
    desc: "Exploración de proporciones, vestuario, actitud y paleta de color para personaje original."
  },
  {
    id: 8,
    title: "Ilustración narrativa — Arte & Fantasía",
    category: "ilustracion",
    categoryLabel: "Concept Art",
    badge: "Ilustración Digital",
    images: [
      { src: "img/portada libro.webp", caption: "Ilustración & Portada" },
      { src: "img/scondportada.webp", caption: "Ilustración narrativa — La prueba" }
    ],
    desc: "Estrategia visual para redes sociales: diseño de grilla armónica, portadas y anuncios optimizados para captar atención en el scroll."
  },
  {
    id: 9,
    title: "Dragón — Arte & Criatura Fantástica",
    category: "ilustracion",
    categoryLabel: "Ilustración Digital",
    badge: "Fantasy Art",
    images: [
      { src: "img/drgon.webp", caption: "Ilustración de Criatura — Dragón" }
    ],
    desc: "Ilustración enfocada en anatomía fantástica, escamas, volumen y contraste dramático de luces."
  },
  {
    id: 10,
    title: "Sky — Atmósfera & Paisaje",
    category: "ilustracion",
    categoryLabel: "Ilustración Digital",
    badge: "Environment",
    images: [
      { src: "img/sky.webp", caption: "Estudio de Cielo, Nubes y Luz" }
    ],
    desc: "Estudio de color, nubes estilizadas e iluminación celeste para fondos e historias visuales."
  },
  {
    id: 11,
    title: "Identidad Impresa — Tarjeta Corporativa",
    category: "social",
    categoryLabel: "Branding & Print",
    badge: "Branding",
    images: [
      { src: "img/diseño tarjeta.webp", caption: "Diseño de Tarjeta de Presentación" }
    ],
    desc: "Diseño editorial de tarjeta de presentación con jerarquía tipográfica limpia y acabado profesional."
  }
];

let activeModalProject = null;
const portfolioGrid = document.getElementById('portfolio-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Para fondos CSS: codifica espacios y paréntesis de los nombres de archivo
const cssUrl = (src) => `url("${encodeURI(src)}")`;

function renderPortfolio(filter = 'all') {
  portfolioGrid.innerHTML = '';
  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
  portfolioGrid.dataset.count = filtered.length;

  filtered.forEach((project, idx) => {
    const total = project.images.length;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'mosaic-item';
    item.dataset.cursor = 'view';
    item.style.animationDelay = `${idx * 0.06}s`;
    item.innerHTML = `
      ${total > 1 ? `<span class="mosaic-count">${total} piezas</span>` : ''}
      <span class="block overflow-hidden">
        <img src="${project.images[0].src}" alt="${project.title}" loading="lazy" />
      </span>
      <span class="mosaic-caption">
        <small>${project.categoryLabel}</small>
        <strong class="font-display">${project.title}</strong>
      </span>
    `;
    item.addEventListener('click', () => openModal(project));
    portfolioGrid.appendChild(item);
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => {
      b.classList.remove('active', 'bg-gradient-to-r', 'from-purple-600', 'to-blue-600', 'text-white', 'shadow-lg', 'shadow-purple-900/30');
      b.classList.add('glass-card', 'text-zinc-300');
    });
    btn.classList.add('active', 'bg-gradient-to-r', 'from-purple-600', 'to-blue-600', 'text-white', 'shadow-lg', 'shadow-purple-900/30');
    btn.classList.remove('glass-card', 'text-zinc-300');

    renderPortfolio(btn.dataset.filter);
  });
});

renderPortfolio();

// =========================================================================
// VITRINA INMERSIVA
// =========================================================================
// Elige aquí qué obras aparecen en grande y en qué orden (usa el "id" de cada proyecto)
const FEATURED_IDS = [3, 5, 9, 7, 10, 6];
const SLIDE_TIME = 6000;

const showcase = (() => {
  const root = document.getElementById('showcase');
  const items = FEATURED_IDS.map(id => [...projects, ...designs3D].find(p => p.id === id)).filter(Boolean);
  if (!root || !items.length) return null;

  const layers = root.querySelectorAll('.showcase-bg-layer');
  const img = document.getElementById('showcase-img');
  const art = document.getElementById('showcase-art');
  const stage = document.getElementById('showcase-stage');
  const category = document.getElementById('showcase-category');
  const title = document.getElementById('showcase-title');
  const thumbs = document.getElementById('showcase-thumbs');
  const progress = document.getElementById('showcase-progress');
  const toggle = document.getElementById('showcase-toggle');

  let index = 0;
  let layer = 0;
  let request = 0;
  let elapsed = 0;
  let last = null;
  let playing = !reduceMotion;
  let onScreen = false;
  let keyboardFocus = false;
  let hovering = false;

  thumbs.innerHTML = items.map((p, i) => `
    <button type="button" class="showcase-thumb" data-index="${i}" aria-label="Ver ${p.title}">
      <img src="${p.images[0].src}" alt="" loading="lazy" />
    </button>
  `).join('');

  function paint() {
    const project = items[index];
    const src = project.images[0].src;
    img.src = src;
    img.alt = project.title;
    art.setAttribute('aria-label', `Ampliar ${project.title}`);
    category.textContent = project.categoryLabel;
    title.textContent = project.title;
    layer = 1 - layer;
    layers[layer].style.backgroundImage = cssUrl(src);
    layers[layer].classList.add('is-active');
    layers[1 - layer].classList.remove('is-active');
    root.classList.remove('is-changing');
  }

  function markThumb() {
    thumbs.querySelectorAll('.showcase-thumb').forEach((thumb, i) => {
      thumb.classList.toggle('is-active', i === index);
      thumb.setAttribute('aria-current', i === index);
      // Desplaza solo la tira de miniaturas, nunca la página
      if (i === index) {
        thumbs.scrollTo({ left: thumb.offsetLeft - thumbs.offsetLeft - thumbs.clientWidth / 2 + thumb.offsetWidth / 2, behavior: 'smooth' });
      }
    });
  }

  function go(next) {
    index = (next + items.length) % items.length;
    elapsed = 0;
    markThumb();
    root.classList.add('is-changing');
    const ticket = ++request;
    // Espera a que cargue la imagen para que el cambio no parpadee
    const preload = new Image();
    const ready = () => setTimeout(() => { if (ticket === request) paint(); }, reduceMotion ? 0 : 260);
    preload.onload = ready;
    preload.onerror = ready;
    preload.src = items[index].images[0].src;
  }

  function frame(now) {
    const delta = last === null ? 0 : Math.min(now - last, 100);
    last = now;
    const paused = !playing || !onScreen || hovering || keyboardFocus || activeModalProject ||
      !splashScreen.classList.contains('hidden-splash');
    if (!paused) {
      elapsed += delta;
      if (elapsed >= SLIDE_TIME) go(index + 1);
    }
    progress.style.transform = `scaleX(${Math.min(elapsed / SLIDE_TIME, 1)})`;
    requestAnimationFrame(frame);
  }

  function updateToggle() {
    toggle.innerHTML = `<i class="ph-fill ${playing ? 'ph-pause' : 'ph-play'}"></i>`;
    toggle.setAttribute('aria-label', playing ? 'Pausar presentación' : 'Reproducir presentación');
  }

  document.getElementById('showcase-prev').addEventListener('click', () => go(index - 1));
  document.getElementById('showcase-next').addEventListener('click', () => go(index + 1));
  toggle.addEventListener('click', () => { playing = !playing; updateToggle(); });
  thumbs.addEventListener('click', (e) => {
    const thumb = e.target.closest('.showcase-thumb');
    if (thumb) go(Number(thumb.dataset.index));
  });
  art.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
  art.addEventListener('pointerleave', () => { hovering = false; });
  root.addEventListener('focusin', (e) => { keyboardFocus = e.target !== toggle && e.target.matches(':focus-visible'); });
  root.addEventListener('focusout', () => { keyboardFocus = false; });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  });

  // Deslizar con el dedo
  let startX = null;
  let swiped = false;
  stage.addEventListener('pointerdown', (e) => { startX = e.clientX; swiped = false; });
  stage.addEventListener('pointercancel', () => { startX = null; });
  stage.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) {
      swiped = true;
      go(index + (dx < 0 ? 1 : -1));
    }
  });
  art.addEventListener('click', () => {
    if (!swiped) openModal(items[index]);
    swiped = false;
  });

  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; }, { threshold: 0.35 }).observe(root);

  markThumb();
  paint();
  updateToggle();
  requestAnimationFrame(frame);
})();

// =========================================================================
// PIEZAS PUBLICITARIAS (trabajo para una empresa)
// =========================================================================
// PARA AGREGAR UNA PIEZA: copia un bloque de la lista, cambia las rutas y el tipo.
//   title    → nombre que se muestra bajo la pieza
//   type     → "publicaciones", "kits" u otro: los filtros se crean solos
//   original → la pieza final, con producto
//   clean    → la misma pieza, sin producto (debe tener el mismo formato)
//   ratio    → opcional: proporción de la imagen, por ejemplo "1/1", "4/5" o "9/16".
//              Si no lo pones, se detecta sola al cargar.
//   desc     → opcional: texto que aparece al ampliar la pieza
//   client   → para quién es la pieza (se muestra bajo el nombre)
// PARA AGREGAR UNA SERIE DE CONCEPTO (sin comparación): usa type: 'conceptos' e
// "images" (lista de { src, caption }) en vez de original/clean.
// Guarda las imágenes en la carpeta img/publicidad/
const AD_TYPES = {
  publicaciones: 'Publicaciones',
  kits: 'Kits',
  conceptos: 'Conceptos',
  otros: 'Otras piezas'
};

const adPieces = [
  { title: 'Publicación 1', type: 'publicaciones', original: 'img/publicidad/publicacion-1.webp', clean: 'img/publicidad/publicacion-2-sin-producto.webp', ratio: '1/1', client: 'JDM Ferretería' },
  { title: 'Publicación 2', type: 'publicaciones', original: 'img/publicidad/publicacion-2.webp', clean: 'img/publicidad/publicacion-2-sin-producto.webp', ratio: '4/5', client: 'JDM Ferretería' },
  { title: 'Kit 1', type: 'kits', original: 'img/publicidad/kit-1.webp', clean: 'img/publicidad/kit-1-sin-producto.webp', ratio: '4/5', client: 'JDM Ferretería' },
  { title: 'Kit 2', type: 'kits', original: 'img/publicidad/kit-2.webp', clean: 'img/publicidad/kit-2-sin-producto.webp', ratio: '1/1', client: 'JDM Ferretería' },
  {
    title: 'Marca Chancho — Edición Especial',
    type: 'conceptos',
    client: 'Chancho en Piedra',
    images: [
      { src: 'img/vinilo adelante.webp', caption: 'Carátula Frontal Vinilo — Marca Chancho' },
      { src: 'img/vinilo atras.webp', caption: 'Contraportada & Tracklist — Chancho en Piedra' },
      { src: 'img/spotify.webp', caption: 'Banner & Canvas Promocional Spotify' },
      { src: 'img/youtube.webp', caption: 'Miniatura & Portada Especial YouTube' },
      { src: 'img/insta.webp', caption: 'Post Promocional Instagram Ads' }
    ],
    desc: 'Proyecto de concepto. Sistema visual completo para edición aniversario: carátula y contraportada de vinilo, banners para Spotify y YouTube, y piezas para Instagram.'
  },
  {
    title: 'Otra Cosa es con Guitarra',
    type: 'conceptos',
    client: 'Chancho en Piedra',
    images: [
      { src: 'img/otra cosa vinilo adelante.webp', caption: 'Portada Vinilo — Otra Cosa es con Guitarra' },
      { src: 'img/otra cosa vinilo atras.webp', caption: 'Contraportada Vinilo — Tracklist & Arte' },
      { src: 'img/otra cosa ig.webp', caption: 'Adaptación Feed & Lanzamiento Instagram' }
    ],
    desc: 'Proyecto de concepto. Dirección de arte y adaptación multiplataforma para edición especial en vinilo y difusión en redes sociales.'
  }
];

const AD_PAGE = 6; // cuántas piezas se muestran antes de "Ver más piezas"
const adGrid = document.getElementById('ad-grid');
const adFilters = document.getElementById('ad-filters');
const adMore = document.getElementById('ad-more');
let adFilter = 'all';
let adShown = AD_PAGE;

const adLabel = (type) => AD_TYPES[type] || (type.charAt(0).toUpperCase() + type.slice(1));
const adList = () => (adFilter === 'all' ? adPieces : adPieces.filter(p => p.type === adFilter));

// Una pequeña muestra de que se puede deslizar, la primera vez que se ve la pieza
const adHintObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    adHintObserver.unobserve(entry.target);
    entry.target._hint && entry.target._hint();
  });
}, { threshold: 0.6 });

// Quién figura bajo cada pieza: los conceptos no son encargos, y se aclara
const adCredit = (piece) => {
  if (!piece.client) return '';
  const text = piece.type === 'conceptos' ? `Concepto para ${piece.client}` : `Diseñada para ${piece.client}`;
  return `<p class="ad-client"><i class="ph ph-storefront"></i><span>${text}</span></p>`;
};

// Tarjeta de una serie: portada + galería al hacer clic
function createSeriesCard(piece, index) {
  const card = document.createElement('article');
  card.className = 'ad-card';
  card.style.animationDelay = `${(index % AD_PAGE) * 0.06}s`;
  card.innerHTML = `
    <button type="button" class="series-cover" data-cursor="view" aria-label="Ver ${piece.title}">
      <img src="${piece.images[0].src}" alt="${piece.title}" loading="lazy" decoding="async" />
      ${piece.images.length > 1 ? `<span class="mosaic-count">${piece.images.length} piezas</span>` : ''}
    </button>
    <div class="ad-meta">
      <small>${adLabel(piece.type)}</small>
      <h3 class="font-display">${piece.title}</h3>
      ${adCredit(piece)}
    </div>
  `;
  card.querySelector('.series-cover').addEventListener('click', () => openModal({
    id: `ad-${adPieces.indexOf(piece)}`,
    title: piece.title,
    category: 'social',
    categoryLabel: `${adLabel(piece.type)} · ${piece.client}`,
    desc: piece.desc || '',
    images: piece.images
  }));
  return card;
}

function createAdCard(piece, index) {
  if (piece.images) return createSeriesCard(piece, index);
  const card = document.createElement('article');
  card.className = 'ad-card';
  card.style.animationDelay = `${(index % AD_PAGE) * 0.06}s`;
  card.innerHTML = `
    <div class="ad-compare" style="aspect-ratio:${piece.ratio || '4 / 5'}">
      <img class="ad-img-original" src="${piece.original}" alt="${piece.title} — versión original" loading="lazy" decoding="async" />
      <img class="ad-img-clean" src="${piece.clean}" alt="${piece.title} — sin producto" loading="lazy" decoding="async" />
      <div class="ad-missing">
        <i class="ph ph-image text-2xl"></i>
        <strong>Falta agregar la imagen</strong>
        <code>${piece.original}</code>
        <code>${piece.clean}</code>
      </div>
      <span class="ad-handle" aria-hidden="true"><span class="ad-grip"><i class="ph-bold ph-arrows-left-right"></i></span></span>
      <button type="button" class="ad-tag ad-tag-clean" data-snap="100">Sin producto</button>
      <button type="button" class="ad-tag ad-tag-original" data-snap="0">Original</button>
      <button type="button" class="ad-expand" aria-label="Ampliar ${piece.title}"><i class="ph-bold ph-arrows-out-simple"></i></button>
      <input class="ad-range" type="range" min="0" max="100" step="1" value="50" data-cursor="drag" aria-label="Comparar la versión original con la versión sin producto" />
    </div>
    <div class="ad-meta">
      <small>${adLabel(piece.type)}</small>
      <h3 class="font-display">${piece.title}</h3>
      ${adCredit(piece)}
    </div>
  `;

  const compare = card.querySelector('.ad-compare');
  const range = card.querySelector('.ad-range');
  const original = card.querySelector('.ad-img-original');
  const clean = card.querySelector('.ad-img-clean');
  let timers = [];

  const setPos = (value) => {
    range.value = value;
    compare.style.setProperty('--pos', `${value}%`);
  };
  const stopHint = () => {
    timers.forEach(clearTimeout);
    timers = [];
    compare.classList.remove('is-hinting');
  };

  range.addEventListener('input', () => {
    stopHint();
    compare.style.setProperty('--pos', `${range.value}%`);
  });
  range.addEventListener('pointerdown', stopHint);

  card.querySelectorAll('[data-snap]').forEach(btn => {
    btn.addEventListener('click', () => {
      stopHint();
      compare.classList.add('is-snapping');
      setPos(btn.dataset.snap);
      setTimeout(() => compare.classList.remove('is-snapping'), 700);
    });
  });

  const markMissing = () => compare.classList.add('is-missing');
  original.addEventListener('error', markMissing);
  clean.addEventListener('error', markMissing);
  if (!piece.ratio) {
    original.addEventListener('load', () => {
      if (original.naturalWidth) compare.style.aspectRatio = `${original.naturalWidth} / ${original.naturalHeight}`;
    });
  }

  card.querySelector('.ad-expand').addEventListener('click', () => {
    openModal({
      id: `ad-${adPieces.indexOf(piece)}`,
      title: piece.title,
      category: 'social',
      categoryLabel: `Pieza publicitaria · ${adLabel(piece.type)}`,
      desc: piece.desc || `${piece.client ? `Pieza diseñada para ${piece.client}. ` : ''}Se muestra la versión final y la base sin producto.`,
      images: [
        { src: piece.original, caption: 'Versión original' },
        { src: piece.clean, caption: 'Sin producto' }
      ]
    });
  });

  if (!reduceMotion) {
    card._hint = () => {
      if (compare.classList.contains('is-missing')) return;
      compare.classList.add('is-hinting');
      [[0, 68], [700, 32], [1400, 50]].forEach(([delay, value]) => timers.push(setTimeout(() => setPos(value), delay)));
      timers.push(setTimeout(stopHint, 2200));
    };
    adHintObserver.observe(card);
  }
  return card;
}

function appendAdCards(from, to) {
  adList().slice(from, to).forEach((piece, i) => adGrid.appendChild(createAdCard(piece, from + i)));
  adMore.style.display = adList().length > to ? '' : 'none';
}

function renderAds() {
  adGrid.innerHTML = '';
  adShown = AD_PAGE;
  appendAdCards(0, adShown);
}

function renderAdFilters() {
  const types = [...new Set(adPieces.map(p => p.type))];
  adFilters.innerHTML = ['all', ...types].map(type => `
    <button type="button" class="ad-filter${type === adFilter ? ' is-active' : ''}" data-ad-filter="${type}">
      ${type === 'all' ? 'Todas' : adLabel(type)}
    </button>
  `).join('');
  adFilters.style.display = types.length < 2 ? 'none' : '';
}

if (adGrid && adFilters && adMore) {
  adFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ad-filter]');
    if (!btn) return;
    adFilter = btn.dataset.adFilter;
    renderAdFilters();
    renderAds();
  });
  adMore.addEventListener('click', () => {
    const from = adShown;
    adShown += AD_PAGE;
    appendAdCards(from, adShown);
  });
  renderAdFilters();
  renderAds();
}

// =========================================================================
// APARTADO DE DISEÑOS 3D (la lista "designs3D" está arriba)
// =========================================================================
const grid3D = document.getElementById('grid-3d');

if (grid3D) {
  designs3D.forEach((design) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card-3d';
    card.dataset.cursor = 'view';
    card.innerHTML = `
      <span class="card-3d-image">
        <img src="${design.images[0].src}" alt="${design.title}" loading="lazy" decoding="async" />
        ${design.images.length > 1 ? `<span class="mosaic-count">${design.images.length} vistas</span>` : ''}
      </span>
      <span class="card-3d-meta">
        <small>${design.categoryLabel}</small>
        <strong class="font-display">${design.title}</strong>
      </span>
    `;
    card.addEventListener('click', () => openModal(design));
    grid3D.appendChild(card);
  });
}

// =========================================================================
// SITIOS WEB (apartado exclusivo para las páginas que has desarrollado)
// =========================================================================
// PARA AGREGAR OTRO SITIO: copia un bloque de la lista y cambia los datos.
//   name     → nombre del proyecto
//   label    → etiqueta pequeña sobre el título
//   desc     → descripción
//   image    → captura de la página. Si es una captura larga (página completa),
//              al pasar el mouse se recorre sola, como si hicieras scroll.
//   url      → enlace del sitio. Déjalo vacío ('') y no aparece el botón "Visitar sitio".
//   features → lista corta de lo que incluye
//   tags     → etiquetas pequeñas
const webSites = [
  {
    name: 'DmaderaTJ — Trabajos en Madera',
    label: 'Diseño & Desarrollo Web',
    desc: 'Catálogo web interactivo diseñado y desarrollado a medida para DmaderaTJ, con filtros por categoría, estética cálida artesanal y contacto directo.',
    image: 'img/webtj.png',
    url: '',
    features: ['Catálogo interactivo de productos', 'Filtros por categoría', 'Contacto directo con el cliente'],
    tags: ['Diseño a medida', 'Artesanía en madera', 'Catálogo web']
  }
];

const webList = document.getElementById('web-list');
const webCtaBtn = document.getElementById('web-cta-btn');

function webHost(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

function createWebSite(site, index) {
  const host = site.url ? webHost(site.url) : '';
  const article = document.createElement('article');
  article.className = `web-site reveal${index % 2 === 1 ? ' is-flipped' : ''}`;
  article.innerHTML = `
    <div class="web-visual">
      <div class="web-glow" aria-hidden="true"></div>
      <div class="browser" role="button" tabindex="0" data-cursor="view" aria-label="Ampliar la captura de ${site.name}">
        <div class="browser-bar">
          <span class="browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="browser-url"><i class="ph ph-lock-simple"></i>${host || site.name}</span>
        </div>
        <div class="browser-viewport">
          <img src="${site.image}" alt="Captura del sitio ${site.name}" loading="lazy" decoding="async" />
          <div class="web-missing">
            <i class="ph ph-image text-2xl"></i>
            <strong>Falta agregar la imagen</strong>
            <code>${site.image}</code>
          </div>
          <span class="browser-hint"><i class="ph-bold ph-mouse-scroll"></i>Pasa el mouse para recorrer</span>
        </div>
      </div>
    </div>

    <div class="web-info">
      <span class="web-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="web-label">${site.label}</span>
      <h3 class="web-name font-display">${site.name}</h3>
      <p class="web-desc">${site.desc}</p>
      <ul class="web-points">
        ${(site.features || []).map(f => `<li><i class="ph-bold ph-check"></i><span>${f}</span></li>`).join('')}
      </ul>
      <div class="web-tags">${(site.tags || []).map(t => `<span>${t}</span>`).join('')}</div>
      <div class="web-actions">
        ${site.url ? `<a href="${site.url}" target="_blank" rel="noopener noreferrer" class="btn-glow px-6 py-3 rounded-2xl text-sm font-semibold text-white flex items-center gap-2"><span>Visitar sitio</span><i class="ph-bold ph-arrow-up-right text-base"></i></a>` : ''}
        <button type="button" class="web-btn-ghost" data-expand>Ver captura completa</button>
      </div>
    </div>
  `;

  const browser = article.querySelector('.browser');
  const viewport = article.querySelector('.browser-viewport');
  const img = viewport.querySelector('img');

  const expand = () => openModal({
    id: `web-${index}`,
    title: site.name,
    category: 'web',
    categoryLabel: site.label,
    desc: site.desc,
    images: [{ src: site.image, caption: 'Vista principal del sitio' }]
  });
  browser.addEventListener('click', expand);
  browser.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); expand(); }
  });
  article.querySelector('[data-expand]').addEventListener('click', expand);

  img.addEventListener('error', () => viewport.classList.add('is-missing'));

  // Si la captura es más alta que la ventana, se recorre al pasar el mouse
  const fit = () => {
    const dist = img.naturalHeight ? Math.round(viewport.clientWidth * img.naturalHeight / img.naturalWidth - viewport.clientHeight) : 0;
    if (dist > 12) {
      viewport.style.setProperty('--dist', `${dist}px`);
      viewport.style.setProperty('--dur', `${Math.min(Math.max(dist / 90, 3), 16)}s`);
      viewport.classList.add('can-scroll');
    } else {
      viewport.classList.remove('can-scroll');
    }
  };
  img.addEventListener('load', fit);
  new ResizeObserver(fit).observe(viewport);

  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) applyTilt(browser, 3);
  return article;
}

if (webList) {
  webSites.forEach((site, i) => webList.appendChild(createWebSite(site, i)));
  const count = document.getElementById('web-count');
  const countLabel = document.getElementById('web-count-label');
  if (count) count.textContent = webSites.length;
  if (countLabel) countLabel.textContent = webSites.length === 1 ? 'Sitio realizado' : 'Sitios realizados';
}

if (webCtaBtn) {
  webCtaBtn.addEventListener('click', () => {
    const select = document.getElementById('client-service');
    if (select) select.value = 'Sitio Web';
  });
}

// =========================================================================
// 5. MODAL / LIGHTBOX CON NAVEGACIÓN DE LÁMINAS Y MINIATURAS
// =========================================================================
const modal = document.getElementById('project-modal');
const modalImg = document.getElementById('modal-img');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalQuoteBtn = document.getElementById('modal-quote-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalPrevSlide = document.getElementById('modal-prev-slide');
const modalNextSlide = document.getElementById('modal-next-slide');
const modalSlideCounter = document.getElementById('modal-slide-counter');
const modalThumbnails = document.getElementById('modal-thumbnails');

const modalBackdrop = document.getElementById('modal-backdrop');
let activeModalSlideIdx = 0;
let lastFocused = null;

function openModal(project, initialSlide = 0) {
  lastFocused = document.activeElement;
  activeModalProject = project;
  activeModalSlideIdx = initialSlide;

  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;

  updateModalSlide();

  modalQuoteBtn.onclick = () => {
    closeModal();
    const serviceSelect = document.getElementById('client-service');
    const messageInput = document.getElementById('client-message');
    if (project.category === 'ilustracion') serviceSelect.value = 'Ilustración Digital';
    if (project.category === 'web') serviceSelect.value = 'Sitio Web';
    if (project.category === 'social') serviceSelect.value = 'Social Media & Ads';
    if (project.category === '3d') serviceSelect.value = 'Diseño 3D';
    messageInput.value = `Hola Joshy, me encantó tu proyecto "${project.title}" y me gustaría cotizar algo similar.`;
  };

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  closeModalBtn.focus({ preventScroll: true });
}

function updateModalSlide() {
  if (!activeModalProject) return;
  const total = activeModalProject.images.length;
  const currentItem = activeModalProject.images[activeModalSlideIdx];

  modalImg.src = currentItem.src;
  modalBackdrop.style.backgroundImage = cssUrl(currentItem.src);
  modalImg.alt = currentItem.caption || activeModalProject.title;
  modalDesc.textContent = total > 1
    ? `${currentItem.caption} — ${activeModalProject.desc}`
    : activeModalProject.desc;

  if (total > 1) {
    modalPrevSlide.classList.remove('hidden');
    modalNextSlide.classList.remove('hidden');
    modalSlideCounter.classList.remove('hidden');
    modalThumbnails.classList.remove('hidden');

    modalSlideCounter.textContent = `${activeModalSlideIdx + 1} / ${total}`;
    modalThumbnails.innerHTML = activeModalProject.images.map((item, idx) => `
      <button type="button" onclick="selectModalSlide(${idx})" class="shrink-0 w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${idx === activeModalSlideIdx ? 'border-purple-500 scale-105 opacity-100' : 'border-transparent opacity-50 hover:opacity-85'}">
        <img src="${item.src}" alt="${item.caption}" class="w-full h-full object-cover" />
      </button>
    `).join('');
  } else {
    modalPrevSlide.classList.add('hidden');
    modalNextSlide.classList.add('hidden');
    modalSlideCounter.classList.add('hidden');
    modalThumbnails.classList.add('hidden');
  }
}

window.selectModalSlide = function (idx) {
  activeModalSlideIdx = idx;
  updateModalSlide();
};

modalPrevSlide.addEventListener('click', () => {
  if (!activeModalProject) return;
  const total = activeModalProject.images.length;
  activeModalSlideIdx = (activeModalSlideIdx - 1 + total) % total;
  updateModalSlide();
});

modalNextSlide.addEventListener('click', () => {
  if (!activeModalProject) return;
  const total = activeModalProject.images.length;
  activeModalSlideIdx = (activeModalSlideIdx + 1) % total;
  updateModalSlide();
});

function closeModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
  activeModalProject = null;
  if (lastFocused) lastFocused.focus({ preventScroll: true });
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal || e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (modal.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeModal();
  if (activeModalProject && activeModalProject.images.length > 1) {
    if (e.key === 'ArrowRight') modalNextSlide.click();
    if (e.key === 'ArrowLeft') modalPrevSlide.click();
  }
});

// =========================================================================
// 6. CONTACTO DIRECTO A GMAIL (INTACTO)
// =========================================================================
const gmailForm = document.getElementById('gmail-contact-form');
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyEmailText = document.getElementById('copy-email-text');

gmailForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('client-name').value.trim();
  const service = document.getElementById('client-service').value;
  const message = document.getElementById('client-message').value.trim();

  const subject = encodeURIComponent(`Cotización ${service} — ${name}`);
  const body = encodeURIComponent(
    `Hola Joshy,\n\nSoy ${name} y te contacto desde tu portafolio web.\n\n• Servicio de interés: ${service}\n• Detalles del proyecto:\n${message}\n\n¡Saludos!`
  );

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TU_GMAIL)}&su=${subject}&body=${body}`;
  window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
});

copyEmailBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(TU_GMAIL);
    copyEmailText.textContent = `¡Copiado: ${TU_GMAIL}!`;
    setTimeout(() => {
      copyEmailText.textContent = 'Copiar correo Gmail';
    }, 2800);
  } catch {
    copyEmailText.textContent = TU_GMAIL;
  }
});

// =========================================================================
// 7. EFECTOS INTERACTIVOS: REVEAL, PROGRESO DE SCROLL Y TILT 3D
// =========================================================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// Barra de progreso de lectura
const progressBar = document.getElementById('scroll-progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = `${scrollPercent}%`;
});

// Efecto 3D Tilt en la tarjeta del emblema
function applyTilt(element, maxDeg = 6) {
  element.addEventListener('mousemove', (e) => {
    const rect = element.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    element.style.transform = `perspective(1000px) rotateY(${x * maxDeg * 2}deg) rotateX(${-y * maxDeg * 2}deg) translateY(-4px)`;
  });
  element.addEventListener('mouseleave', () => {
    element.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  });
}

const emblemCard = document.getElementById('hero-emblem-card');
if (emblemCard && !reduceMotion && window.matchMedia('(hover: hover)').matches) applyTilt(emblemCard, 6);

// Menú móvil & año dinámico
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  mobileMenu.classList.toggle('flex');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
  });
});

document.getElementById('current-year').textContent = new Date().getFullYear();

// =========================================================================
// 8. CURSOR PERSONALIZADO
// =========================================================================
// Sigue al mouse sin retraso. El estado se calcula según lo que está debajo,
// por eso no se queda pegado al abrir la galería o cambiar de filtro.
const cursor = document.querySelector('.cursor-dot');
const cursorLabel = cursor && cursor.querySelector('.cursor-label');

if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let x = 0;
  let y = 0;
  let active = false;
  let queued = false;

  function updateCursor() {
    queued = false;
    if (!active) return;
    const el = document.elementFromPoint(x, y);
    const isField = Boolean(el && el.closest('input, textarea, select'));
    const zone = el && el.closest('[data-cursor]');
    const mode = zone ? zone.dataset.cursor : '';
    const isView = mode === 'view' || mode === 'drag';
    if (cursorLabel) cursorLabel.textContent = mode === 'drag' ? '↔' : 'Ver';
    cursor.classList.toggle('is-visible', !isField);
    cursor.classList.toggle('is-view', isView);
    cursor.classList.toggle('is-hovering', !isView && Boolean(el && el.closest('a, button, label')));
  }

  function queueUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateCursor);
  }

  function hideCursor() {
    active = false;
    cursor.classList.remove('is-visible', 'is-view', 'is-hovering');
    document.documentElement.classList.remove('has-custom-cursor');
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return hideCursor();
    x = e.clientX;
    y = e.clientY;
    active = true;
    document.documentElement.classList.add('has-custom-cursor');
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    queueUpdate();
  }, { passive: true });

  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('click', queueUpdate);
  window.addEventListener('keyup', queueUpdate);
  window.addEventListener('blur', hideCursor);
  document.documentElement.addEventListener('mouseleave', hideCursor);
}
