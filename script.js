/*
 * VERHOVTSEVA — единая логика публичного сайта и админки.
 * Firebase Web App config можно менять в блоке «Firebase» ниже.
 */

// ===== Firebase: единая инициализация и общие службы =====
const FIREBASE_CONFIG = window.FIREBASE_CONFIG || {
  apiKey: 'AIzaSyB4NnyHcJUWDkCIzY2Rl2VrT7xuJw2zkaw',
  authDomain: 'verhovtseva-171f7.firebaseapp.com',
  projectId: 'verhovtseva-171f7',
  messagingSenderId: '282816522918',
  appId: '1:282816522918:web:aaf16ea29ac975b66ea267',
  measurementId: 'G-XSFH47P3PX'
};
let firebasePromise;
function firebaseServices() {
  if (firebasePromise) return firebasePromise;
  firebasePromise = (async () => {
    const required = ['apiKey', 'authDomain', 'projectId', 'appId'];
    if (required.some(key => !FIREBASE_CONFIG[key] || /ЗАПОЛНИТЕ|YOUR_/i.test(FIREBASE_CONFIG[key]))) {
      throw new Error('Firebase пока не настроен. Укажите параметры Web App в блоке FIREBASE_CONFIG файла script.js.');
    }
    const [appSdk, authSdk, firestoreSdk] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js')
    ]);
    const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(FIREBASE_CONFIG);
    return { auth: authSdk.getAuth(app), authSdk, db: firestoreSdk.getFirestore(app), firestoreSdk };
  })();
  return firebasePromise;
}

// ===== Публичный сайт: локальные значения по умолчанию =====
const DEFAULT_SITE_CONFIG = {
  brand: { name: 'VERHOVTSEVA', caption: 'АТЕЛЬЕ СЦЕНИЧЕСКИХ КОСТЮМОВ', footer: 'Авторские сценические костюмы' },
  theme: { colors: { page: '#FAF6FA', section: '#F2E9F4', lavender: '#E5D5ED', accent: '#79558C', dark: '#53375F', heading: '#493651', text: '#38313D', muted: '#827887' }, fonts: { display: "'Cormorant Garamond', Georgia, serif", body: "'Manrope', Arial, sans-serif" }, radius: { card: '10px', button: '3px' } },
  sectionSettings: { hero: { visible: true, order: 1 }, work: { visible: true, order: 2 }, video: { visible: true, order: 3 }, 'process-contact': { visible: true, order: 4 } },
  navigation: [{ id: 'nav-home', label: 'Главная', href: '#top' }, { id: 'nav-work', label: 'Направления', href: '#work' }, { id: 'nav-portfolio', label: 'Портфолио', href: '#portfolio' }, { id: 'nav-contacts', label: 'Контакты', href: '#contacts' }],
  hero: { eyebrow: 'Образы, созданные для сцены', title: 'Костюмы,\nв которых рождается\nискусство движения', description: 'Индивидуальный пошив костюмов для художественной гимнастики, чир-спорта и фигурного катания.', image: '', imagePosition: '52% 38%', note: 'Созданы вручную · С любовью к деталям', sideNote: 'Движение — тоже искусство', buttons: [{ label: 'Смотреть работы', href: '#portfolio', style: 'primary' }, { label: 'Написать мастеру', href: '#contacts', style: 'text' }] },
  directions: { eyebrow: 'Индивидуальный подход', title: 'Направления работы', description: 'Каждый костюм создаётся с учётом особенностей вида спорта и индивидуального образа.', items: [{ id: 'rhythmic-gymnastics', title: 'Художественная гимнастика', image: '', position: '50% 36%' }, { id: 'cheer-sport', title: 'Чир-спорт', image: '', position: '50% 42%' }, { id: 'figure-skating', title: 'Фигурное катание', image: '', position: '50% 40%' }] },
  portfolio: { eyebrow: 'Избранные образы', title: 'Портфолио', linkLabel: 'Все работы', items: [] },
  video: { eyebrow: 'За кулисами красоты', title: 'Костюмы\nв движении', description: 'Видео выступлений, детали отделки и процесс создания изделий.', buttonLabel: 'Смотреть видео', caption: 'Мгновение, ради которого создаётся образ', image: '', videoUrl: '' },
  process: { eyebrow: 'Путь каждого образа', title: 'От идеи до готового образа', steps: [{ icon: '☼', title: 'Обсуждение идеи', description: 'Знакомимся с вашим образом и задачей.' }, { icon: '✎', title: 'Разработка дизайна', description: 'Находим форму, цвет и характер.' }, { icon: '⌁', title: 'Пошив и декорирование', description: 'Воплощаем эскиз вручную.' }, { icon: '◇', title: 'Готовый костюм', description: 'Образ готов выйти на сцену.' }] },
  contact: { eyebrow: 'Ваш выход на сцену', title: 'Создадим ваш\nнеповторимый образ!', name: 'Верховцева Елена Андреевна', email: 'eaverhovtzeva@gmail.com', buttonLabel: 'Написать мастеру' },
  footer: { brand: 'VERHOVTSEVA', caption: 'Авторские сценические костюмы' }
};
const cloneContent = value => JSON.parse(JSON.stringify(value));
window.SITE_CONFIG = DEFAULT_SITE_CONFIG;
window.ContentService = {
  getSiteConfig: () => cloneContent(DEFAULT_SITE_CONFIG),
  getSection: id => DEFAULT_SITE_CONFIG[id] ? cloneContent(DEFAULT_SITE_CONFIG[id]) : null,
  updateContent(path, value) {
    const keys = Array.isArray(path) ? path : String(path).split('.');
    let target = DEFAULT_SITE_CONFIG;
    keys.slice(0, -1).forEach(key => { if (!target[key] || typeof target[key] !== 'object') target[key] = {}; target = target[key]; });
    target[keys[keys.length - 1]] = value;
    return cloneContent(DEFAULT_SITE_CONFIG);
  },
  getPortfolio: () => cloneContent(DEFAULT_SITE_CONFIG.portfolio.items),
  updateContacts: contacts => Object.assign(DEFAULT_SITE_CONFIG.contact, contacts)
};

// ===== Публичный сайт: рендеринг и Firebase-синхронизация =====
async function watchPublicSite(onContent, onError = () => {}) {
  const { db, firestoreSdk: f } = await firebaseServices();
  const state = { homepage: null, directions: [], portfolio: [], video: null, contacts: null, design: null, settings: null, ready: {} };
  const publish = () => onContent(structuredClone(state));
  const stops = [
    f.onSnapshot(f.doc(db, 'homepage', 'main'), s => { state.homepage = s.exists() ? s.data() : null; publish(); }, onError),
    f.onSnapshot(f.query(f.collection(db, 'directions'), f.where('published', '==', true)), s => { state.directions = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)); state.ready.directions = true; publish(); }, onError),
    f.onSnapshot(f.query(f.collection(db, 'portfolio'), f.where('published', '==', true)), s => { state.portfolio = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)); state.ready.portfolio = true; publish(); }, onError),
    f.onSnapshot(f.doc(db, 'videos', 'main'), s => { state.video = s.exists() ? s.data() : null; publish(); }, onError),
    f.onSnapshot(f.doc(db, 'contacts', 'main'), s => { state.contacts = s.exists() ? s.data() : null; publish(); }, onError),
    f.onSnapshot(f.doc(db, 'designSettings', 'main'), s => { state.design = s.exists() ? s.data() : null; publish(); }, onError),
    f.onSnapshot(f.doc(db, 'siteSettings', 'main'), s => { state.settings = s.exists() ? s.data() : null; publish(); }, onError)
  ];
  return () => stops.forEach(stop => stop());
}

if (document.querySelector('#page-content')) {
  (() => {
    const base = window.ContentService.getSiteConfig();
    const $ = (selector, root = document) => root.querySelector(selector);
    const make = (tag, cls, value) => { const node = document.createElement(tag); if (cls) node.className = cls; if (value !== undefined) node.textContent = String(value); return node; };
    const safeLink = value => /^(https?:|mailto:|tel:|#)/i.test(String(value || '')) ? String(value) : '#';
    const text = (selector, value) => { const node = $(selector); if (node) node.textContent = String(value ?? '').replace(/<br\s*\/?\s*>/gi, '\n'); };
    let data = structuredClone(base), currentGallery = [];
    function applyTheme(theme = {}) {
      const colors = theme.colors || {}, vars = { page: '--page', section: '--section', lavender: '--lavender', accent: '--accent', dark: '--dark', heading: '--heading', text: '--ink', muted: '--muted' };
      Object.entries(vars).forEach(([key, css]) => { if (/^#[\da-f]{3,8}$/i.test(colors[key] || '')) document.documentElement.style.setProperty(css, colors[key]); });
      if (theme.fonts?.display) document.documentElement.style.setProperty('--display-font', theme.fonts.display);
      if (theme.fonts?.body) document.documentElement.style.setProperty('--body-font', theme.fonts.body);
      if (theme.radius?.card) document.documentElement.style.setProperty('--card-radius', theme.radius.card);
      if (theme.radius?.button) document.documentElement.style.setProperty('--button-radius', theme.radius.button);
    }
    function image(el, url, position, alt = '') {
      if (!el) return;
      el.alt = alt; el.style.objectPosition = position || '50% 50%';
      if (url && /^(https?:|data:image\/)/i.test(url)) { el.src = url; el.hidden = false; el.parentElement?.classList.add('has-image'); }
      else { el.removeAttribute('src'); el.hidden = true; el.parentElement?.classList.remove('has-image'); }
    }
    function renderNav() { const nav = $('#site-nav'); nav.replaceChildren(); (data.navigation || []).forEach((item, i) => { const a = make('a', `nav-link${i === 0 ? ' is-active' : ''}`, item.label); a.id = item.id || ''; a.href = safeLink(item.href); nav.append(a); }); }
    function renderHero() {
      const h = data.hero || base.hero;
      text('[data-hero-eyebrow]', h.eyebrow); text('[data-hero-title]', h.title); text('[data-hero-description]', h.description); text('[data-hero-note]', h.note); text('[data-hero-side]', h.sideNote); image($('[data-hero-image]'), h.image, h.imagePosition, 'Гимнастка в сценическом костюме');
      const actions = $('[data-hero-actions]'); actions.replaceChildren(); (h.buttons || []).forEach(button => { const a = make('a', `button ${button.style === 'primary' ? 'button-primary' : 'button-quiet'}`, button.label); a.href = safeLink(button.href); if (button.style === 'text') a.append(make('span', '', '↗')); actions.append(a); });
    }
    function renderDirections() {
      const d = data.directions || base.directions; text('[data-directions-eyebrow]', d.eyebrow); text('[data-directions-title]', d.title); text('[data-directions-intro]', d.description);
      const root = $('[data-directions]'); root.replaceChildren(); (d.items || []).filter(x => x.visible !== false).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)).forEach((item, i) => { const card = make('a', `direction-card direction-${i + 1}`); card.href = '#portfolio'; if (item.id) card.id = item.id; const img = make('img'); image(img, item.image || item.coverImage, item.position, item.title); card.append(img, make('span', 'card-shade'), make('span', 'direction-title', item.title)); card.lastElementChild.append(make('span', '', '↗')); root.append(card); });
    }
    function portfolioItems() { return (data.portfolio?.items || []).filter(x => x.published !== false && x.featured !== false).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)); }
    function renderPortfolio() {
      const p = data.portfolio || base.portfolio; text('[data-portfolio-eyebrow]', p.eyebrow); text('[data-portfolio-title]', p.title);
      const link = $('[data-portfolio-link]'); link.textContent = `${p.linkLabel || 'Все работы'} →`; link.href = '#portfolio';
      const root = $('[data-portfolio]'); root.replaceChildren(); portfolioItems().forEach((item, i) => { const card = make('button', `portfolio-card portfolio-${i + 1}`); card.type = 'button'; card.dataset.galleryIndex = String(i); card.setAttribute('aria-label', `Открыть работу ${item.title || ''}`); const img = make('img'); image(img, item.image || item.coverImage, item.position, item.title || 'Сценический костюм'); img.loading = 'lazy'; const info = make('span', 'portfolio-info'); info.append(make('span', '', item.category || ''), make('strong', '', item.title || '')); card.append(img, info, make('span', 'portfolio-open', '↗')); if (item.videoUrl) card.append(make('span', 'portfolio-video-badge', '▶ Видео')); root.append(card); });
      if (!portfolioItems().length) root.append(make('p', 'portfolio-empty', 'Портфолио скоро пополнится новыми образами.'));
    }
    function renderProcess() { const p = data.process || base.process; text('[data-process-eyebrow]', p.eyebrow); text('[data-process-title]', p.title); const root = $('[data-steps]'); root.replaceChildren(); (p.steps || []).forEach((step, i) => { const article = make('article', 'process-step'); article.append(make('span', 'step-icon', step.icon || '✦'), make('span', 'step-number', `0${i + 1}`), make('h3', '', step.title), make('p', '', step.description)); if (i < p.steps.length - 1) article.append(make('span', 'step-arrow', '⟶')); root.append(article); }); }
    function renderContacts() {
      const c = data.contact || base.contact; text('[data-contact-eyebrow]', c.eyebrow); text('[data-contact-title]', c.title); text('[data-contact-name]', c.name);
      const email = $('[data-contact-email]'); email.textContent = c.email || ''; email.href = c.email ? `mailto:${c.email}` : '#'; const button = $('[data-contact-button]'); button.textContent = c.buttonLabel || 'Написать мастеру'; button.href = c.email ? `mailto:${c.email}` : (c.instagram || '#');
      let socials = $('#contactSocials'); if (!socials) { socials = make('div', ''); socials.id = 'contactSocials'; $('.contact-copy').append(socials); } socials.replaceChildren();
      [['Instagram', c.instagram], ['Telegram', c.telegram]].forEach(([label, url]) => { if (url && /^https:\/\//i.test(url)) { const a = make('a', '', label); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; socials.append(a); } }); socials.hidden = !socials.childElementCount;
    }
    function renderSections() { const sections = [...document.querySelectorAll('#page-content > section')], settings = data.sectionSettings || {}; sections.forEach(section => { section.hidden = settings[section.id]?.visible === false; }); sections.sort((a, b) => (settings[a.id]?.order ?? 99) - (settings[b.id]?.order ?? 99)).forEach(section => $('#page-content').append(section)); }
    function renderMaintenance(settings) {
      let screen = $('#maintenanceScreen'); if (!screen) { screen = make('section', 'maintenance-screen'); screen.id = 'maintenanceScreen'; screen.innerHTML = '<div class="maintenance-mark" aria-hidden="true">✦</div><p class="eyebrow">VERHOVTSEVA · АТЕЛЬЕ СЦЕНИЧЕСКИХ КОСТЮМОВ</p><h1></h1><p class="maintenance-copy"></p><a class="button button-primary" href="mailto:eaverhovtzeva@gmail.com">Связаться с мастером</a>'; document.body.append(screen); }
      screen.querySelector('h1').textContent = 'Совсем скоро'; screen.querySelector('.maintenance-copy').textContent = settings?.maintenanceText || 'Ателье готовит новые образы. Скоро мы вернёмся.'; screen.hidden = settings?.maintenance !== true; document.body.classList.toggle('is-maintenance', settings?.maintenance === true);
    }
    function attachObservers() {
      const nav = $('#site-nav'), links = [...nav.querySelectorAll('a')];
      if ('IntersectionObserver' in window) { const navObs = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) links.forEach(link => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' }); links.forEach(link => { const section = document.querySelector(link.hash); if (section) navObs.observe(section); }); const revealObs = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObs.unobserve(entry.target); } }), { threshold: .12 }); document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el)); }
      else document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    }
    function render() { applyTheme(data.theme || base.theme); text('[data-brand]', data.brand?.name || base.brand.name); text('[data-brand-caption]', data.brand?.caption || base.brand.caption); text('[data-footer-brand]', data.footer?.brand || base.footer.brand); text('[data-footer-caption]', data.footer?.caption || base.footer.caption); renderNav(); renderHero(); renderDirections(); renderPortfolio(); renderProcess(); renderContacts(); renderSections(); renderMaintenance(data.siteSettings); attachObservers(); }
    const menuToggle = $('.menu-toggle'), nav = $('#site-nav');
    menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню'); nav.classList.toggle('is-open', open); document.body.classList.toggle('menu-open', open); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); } });
    const imageDialog = $('.image-dialog'), dialogImage = $('.dialog-image'), dialogCaption = $('.dialog-caption'); let galleryIndex = 0;
    const prevGallery = make('button', 'gallery-control prev', '‹'), nextGallery = make('button', 'gallery-control next', '›'), productVideo = make('video', 'product-dialog-video');
    prevGallery.type = nextGallery.type = 'button'; prevGallery.setAttribute('aria-label', 'Предыдущее фото'); nextGallery.setAttribute('aria-label', 'Следующее фото'); productVideo.controls = true; productVideo.playsInline = true; productVideo.hidden = true; imageDialog.insertBefore(productVideo, dialogCaption); imageDialog.append(prevGallery, nextGallery);
    function showGalleryImage(index) { if (!currentGallery.length) return; galleryIndex = (index + currentGallery.length) % currentGallery.length; dialogImage.src = currentGallery[galleryIndex]; prevGallery.hidden = nextGallery.hidden = currentGallery.length < 2; }
    prevGallery.addEventListener('click', () => showGalleryImage(galleryIndex - 1)); nextGallery.addEventListener('click', () => showGalleryImage(galleryIndex + 1));
    document.addEventListener('keydown', e => { if (imageDialog.open && currentGallery.length > 1 && e.key === 'ArrowRight') showGalleryImage(galleryIndex + 1); if (imageDialog.open && currentGallery.length > 1 && e.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1); });
    $('[data-portfolio]').addEventListener('click', e => { const card = e.target.closest('[data-gallery-index]'); if (!card) return; const item = portfolioItems()[Number(card.dataset.galleryIndex)]; if (!item) return; currentGallery = [item.coverImage || item.image, ...(item.gallery || [])].filter(Boolean); dialogImage.alt = item.title || 'Портфолио'; dialogCaption.textContent = [item.title, item.category].filter(Boolean).join(' · '); const videoUrl = String(item.videoUrl || ''); productVideo.pause(); if (/^https?:\/\//i.test(videoUrl)) { productVideo.src = videoUrl; productVideo.hidden = false; } else { productVideo.removeAttribute('src'); productVideo.hidden = true; } showGalleryImage(0); imageDialog.showModal(); });
    document.querySelectorAll('.dialog-close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close())); imageDialog.addEventListener('click', e => { if (e.target === imageDialog) imageDialog.close(); }); imageDialog.addEventListener('close', () => { productVideo.pause(); productVideo.removeAttribute('src'); productVideo.hidden = true; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { nav.classList.remove('is-open'); document.body.classList.remove('menu-open'); } });
    render();
    watchPublicSite(remote => {
      if (remote.homepage) { data.hero = { ...data.hero, ...(remote.homepage.hero || remote.homepage) }; if (remote.homepage.sectionSettings) data.sectionSettings = remote.homepage.sectionSettings; }
      if (remote.ready?.directions) data.directions = { ...data.directions, items: remote.directions.map(x => ({ ...x, image: x.coverImage || x.image })) };
      if (remote.ready?.portfolio) data.portfolio = { ...data.portfolio, items: remote.portfolio.filter(x => x.featured !== false).map(x => ({ ...x, image: x.coverImage || x.image })) };
      if (remote.video) data.video = { ...data.video, ...remote.video }; if (remote.contacts) data.contact = { ...data.contact, ...remote.contacts };
      if (remote.design) data.theme = { ...data.theme, colors: { ...data.theme.colors, ...remote.design.colors }, fonts: { display: remote.design.displayFont || data.theme.fonts.display, body: remote.design.bodyFont || data.theme.fonts.body }, radius: { card: remote.design.cardRadius || data.theme.radius.card, button: data.theme.radius.button } };
      data.siteSettings = remote.settings || {}; render();
    }, error => console.info('Публичный контент Firebase пока недоступен:', error?.message || error)).catch(error => console.info('Публичный контент будет показан из локальной конфигурации:', error.message));
  })();
}

// ===== Админка: авторизация, панели и документы =====
if (document.querySelector('#loginForm')) {
  (() => {
    const $ = (selector, root = document) => root.querySelector(selector), $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    let services, currentUser = null, stops = [], portfolio = [], directions = [], toastTimer, currentKind = 'portfolio';
    const showToast = message => { const el = $('#toast'); el.textContent = message; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 3200); };
    const errorText = error => error?.code === 'permission-denied' ? 'Firebase Rules запретили действие. Проверьте UID в правилах.' : error?.message || 'Не удалось выполнить действие.';
    const dbApi = () => services.firestoreSdk;
    const saveDoc = async (collection, id, data) => { const f = dbApi(); await f.setDoc(f.doc(services.db, collection, id), { ...data, updatedAt: f.serverTimestamp() }, { merge: true }); };
    function switchPanel(name) { $$('.tab').forEach(button => button.classList.toggle('active', button.dataset.panel === name)); $$('.panel').forEach(panel => panel.classList.toggle('active', panel.id === `panel-${name}`)); }
    $$('.tab').forEach(button => button.addEventListener('click', () => switchPanel(button.dataset.panel)));
    $('#loginForm').addEventListener('submit', async event => {
      event.preventDefault();
      const button = $('#loginButton'), message = $('#loginMessage');
      button.disabled = true;
      message.textContent = '';
      try {
        if (!window.firebase?.apps?.length) throw new Error('Firebase не инициализирован. Проверьте загрузку Firebase SDK и firebase-config.js.');
        const auth = window.firebase.auth();
        const email = $('#email').value.trim();
        const password = $('#password').value;
        await auth.signInWithEmailAndPassword(email, password);
      } catch (error) {
        message.textContent = error?.message || String(error);
      } finally {
        button.disabled = false;
      }
    });
    $('#logoutButton').addEventListener('click', () => window.firebase.auth().signOut());
    function gate(user) {
      currentUser = user || null;
      if (!currentUser) {
        $('#loginScreen').classList.remove('hidden');
        $('#adminApp').classList.add('hidden');
        stops.forEach(stop => stop());
        stops = [];
        return;
      }
      $('#loginScreen').classList.add('hidden');
      $('#adminApp').classList.remove('hidden');
      $('#userEmail').textContent = currentUser.email || '';
      if (services) startListeners();
    }
    function startListeners() {
      if (stops.length) return; const f = dbApi();
      const renderDoc = (path, id, callback) => stops.push(f.onSnapshot(f.doc(services.db, path, id), snap => callback(snap.exists() ? snap.data() : {}), error => showToast(errorText(error))));
      renderDoc('homepage', 'main', fillHomepage); renderDoc('videos', 'main', fillVideo); renderDoc('contacts', 'main', fillContacts); renderDoc('designSettings', 'main', fillDesign); renderDoc('siteSettings', 'main', fillSettings);
      stops.push(f.onSnapshot(f.collection(services.db, 'portfolio'), snap => { portfolio = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)); renderPortfolio(); $('#portfolioCount').textContent = portfolio.length; }, error => showToast(errorText(error))));
      stops.push(f.onSnapshot(f.collection(services.db, 'directions'), snap => { directions = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)); renderDirections(); $('#directionCount').textContent = directions.length; }, error => showToast(errorText(error))));
      $('#connectionStatus').textContent = 'Firebase подключён. CMS синхронизируется с Firestore.';
    }

    // ===== Админка: портфолио и направления =====
    function renderPortfolio() {
      const root = $('#portfolioList'), filter = $('#portfolioFilter').value; const rows = portfolio.filter(item => !filter || item.category === filter); root.replaceChildren();
      if (!rows.length) { root.innerHTML = '<p class="subtle">Работ пока нет. Добавьте первую запись.</p>'; return; }
      rows.forEach(item => { const el = document.createElement('article'); el.className = 'item'; const img = document.createElement('img'); img.className = 'thumb'; if (item.coverImage) img.src = item.coverImage; img.alt = ''; const info = document.createElement('div'); info.innerHTML = `<h3>${esc(item.title)}</h3><div class="status">${esc(item.category)} · ${item.published ? 'Опубликовано' : 'Черновик'} · порядок ${Number(item.sortOrder) || 0}</div>`; const actions = document.createElement('div'); actions.className = 'item-actions'; actions.innerHTML = `<button class="btn ghost" data-edit="${esc(item.id)}">Изменить</button><button class="btn secondary" data-toggle="${esc(item.id)}">${item.published ? 'Снять' : 'Опубликовать'}</button><button class="btn danger" data-delete="${esc(item.id)}">Удалить</button>`; el.append(img, info, actions); root.append(el); });
    }
    function renderDirections() {
      const root = $('#directionsList'); root.replaceChildren(); if (!directions.length) { root.innerHTML = '<p class="subtle">Направления пока не добавлены.</p>'; return; }
      directions.forEach(item => { const el = document.createElement('article'); el.className = 'item'; const img = document.createElement('img'); img.className = 'thumb'; img.alt = ''; if (item.coverImage) img.src = item.coverImage; const body = document.createElement('div'); body.innerHTML = `<h3>${esc(item.title)}</h3><div class="status">${item.published ? 'Опубликовано' : 'Черновик'} · порядок ${Number(item.sortOrder) || 0}</div>`; const actions = document.createElement('div'); actions.className = 'item-actions'; actions.innerHTML = `<button class="btn ghost" data-dir-edit="${esc(item.id)}">Изменить</button><button class="btn secondary" data-dir-toggle="${esc(item.id)}">${item.published ? 'Снять' : 'Опубликовать'}</button><button class="btn danger" data-dir-delete="${esc(item.id)}">Удалить</button>`; el.append(img, body, actions); root.append(el); });
    }
    $('#portfolioFilter').addEventListener('change', renderPortfolio);
    const backdrop = $('#editorBackdrop'), itemForm = $('#itemForm');
    function renderEditorPreview() { const root = $('#itemPreview'); root.replaceChildren(); const urls = [itemForm.elements.coverImage.value, ...itemForm.elements.gallery.value.split(/\r?\n/)].map(url => url.trim()).filter(Boolean); urls.forEach(url => { const img = document.createElement('img'); img.src = url; img.alt = 'Предпросмотр фотографии'; root.append(img); }); const videoUrl = itemForm.elements.videoUrl.value.trim(); if (videoUrl) { const video = document.createElement('video'); video.controls = true; video.preload = 'metadata'; video.src = videoUrl; root.append(video); } }
    $('#portfolioList').addEventListener('click', async event => { const button = event.target.closest('button'); if (!button) return; const item = portfolio.find(x => x.id === (button.dataset.edit || button.dataset.toggle || button.dataset.delete)); if (!item) return; if (button.dataset.edit) { openEditor('portfolio', item); return; } if (button.dataset.delete) { if (!confirm(`Удалить «${item.title}»?`)) return; try { await dbApi().deleteDoc(dbApi().doc(services.db, 'portfolio', item.id)); showToast('Работа удалена'); } catch (error) { showToast(errorText(error)); } return; } try { await dbApi().updateDoc(dbApi().doc(services.db, 'portfolio', item.id), { published: !item.published, updatedAt: dbApi().serverTimestamp() }); showToast(item.published ? 'Снято с публикации' : 'Опубликовано'); } catch (error) { showToast(errorText(error)); } });
    $('#directionsList').addEventListener('click', async event => { const button = event.target.closest('button'); if (!button) return; const item = directions.find(x => x.id === (button.dataset.dirEdit || button.dataset.dirToggle || button.dataset.dirDelete)); if (!item) return; if (button.dataset.dirEdit) { openEditor('directions', item); return; } try { if (button.dataset.dirDelete) { if (!confirm(`Удалить направление «${item.title}»?`)) return; await dbApi().deleteDoc(dbApi().doc(services.db, 'directions', item.id)); showToast('Направление удалено'); } else { await dbApi().updateDoc(dbApi().doc(services.db, 'directions', item.id), { published: !item.published, updatedAt: dbApi().serverTimestamp() }); showToast('Статус публикации обновлён'); } } catch (error) { showToast(errorText(error)); } });
    itemForm.addEventListener('input', renderEditorPreview); itemForm.elements.coverImage.addEventListener('change', renderEditorPreview);
    function openEditor(kind, item = {}) { currentKind = kind; itemForm.reset(); itemForm.elements.kind.value = kind; itemForm.elements.id.value = item.id || ''; itemForm.elements.title.value = item.title || ''; itemForm.elements.category.value = item.category || 'Художественная гимнастика'; itemForm.elements.description.value = item.description || ''; itemForm.elements.coverImage.value = item.coverImage || ''; itemForm.elements.gallery.value = (item.gallery || []).join('\n'); itemForm.elements.videoUrl.value = item.videoUrl || ''; itemForm.elements.sortOrder.value = item.sortOrder ?? 0; itemForm.elements.createdLabel.value = item.createdLabel || ''; itemForm.elements.published.checked = item.published !== false; itemForm.elements.featured.checked = item.featured !== false; $('#editorTitle').textContent = kind === 'portfolio' ? 'Работа портфолио' : 'Направление'; renderEditorPreview(); backdrop.classList.remove('hidden'); }
    $('#addPortfolio').addEventListener('click', () => openEditor('portfolio')); $('#addDirection').addEventListener('click', () => openEditor('directions')); $('#closeEditor').addEventListener('click', () => backdrop.classList.add('hidden')); $('#cancelEditor').addEventListener('click', () => backdrop.classList.add('hidden')); backdrop.addEventListener('click', event => { if (event.target === backdrop) backdrop.classList.add('hidden'); });
    itemForm.addEventListener('submit', async event => { event.preventDefault(); const submit = $('#saveItem'); submit.disabled = true; const f = dbApi(), id = itemForm.elements.id.value || f.doc(f.collection(services.db, 'portfolio')).id; const old = (currentKind === 'portfolio' ? portfolio : directions).find(item => item.id === id); try { const data = { title: itemForm.elements.title.value.trim(), category: itemForm.elements.category.value, description: itemForm.elements.description.value.trim(), coverImage: itemForm.elements.coverImage.value.trim(), gallery: itemForm.elements.gallery.value.split('\n').map(s => s.trim()).filter(Boolean), videoUrl: itemForm.elements.videoUrl.value.trim(), createdLabel: itemForm.elements.createdLabel.value || '', sortOrder: Number(itemForm.elements.sortOrder.value) || 0, published: itemForm.elements.published.checked, featured: itemForm.elements.featured.checked, createdAt: old?.createdAt || f.serverTimestamp() }; await f.setDoc(f.doc(services.db, currentKind, id), { ...data, updatedAt: f.serverTimestamp() }, { merge: true }); backdrop.classList.add('hidden'); showToast('Запись сохранена'); } catch (error) { showToast(errorText(error)); } finally { submit.disabled = false; } });

    // ===== Админка: кадрирование и загрузка изображений =====
    const cropBackdrop = $('#cropperBackdrop'), cropImage = $('#cropperImage'), applyCropButton = $('#applyCrop'); let activeCropper = null, cropQueue = [], cropDestination = '', cropObjectUrl = '';
    function closeCropper() { if (activeCropper) { activeCropper.destroy(); activeCropper = null; } if (cropObjectUrl) { URL.revokeObjectURL(cropObjectUrl); cropObjectUrl = ''; } cropBackdrop.classList.add('hidden'); applyCropButton.disabled = false; }
    function openNextCrop() { if (!cropQueue.length) { closeCropper(); return; } const file = cropQueue.shift(); cropObjectUrl = URL.createObjectURL(file); cropImage.onload = () => { activeCropper = new window.Cropper(cropImage, { viewMode: 1, aspectRatio: NaN, autoCropArea: .9, responsive: true, background: false, zoomable: true, scalable: false, rotatable: false }); }; cropImage.onerror = () => { showToast(`Не удалось открыть изображение: ${file.name}`); URL.revokeObjectURL(cropObjectUrl); cropObjectUrl = ''; openNextCrop(); }; cropImage.src = cropObjectUrl; cropBackdrop.classList.remove('hidden'); }
    function startCrop(files, destination) { const valid = [...files].filter(file => file.type.startsWith('image/')); if (!valid.length) { showToast('Выберите файл изображения.'); return; } if (valid.some(file => file.size > 20 * 1024 * 1024)) { showToast('Размер изображения не должен превышать 20 МБ.'); return; } cropDestination = destination; cropQueue = valid; openNextCrop(); }
    function canvasToCompactJpeg(source) { const maxBytes = 110 * 1024; let width = source.width, height = source.height; for (let attempt = 0; attempt < 16; attempt++) { const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(width)); canvas.height = Math.max(1, Math.round(height)); const context = canvas.getContext('2d', { alpha: false }); context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(source, 0, 0, canvas.width, canvas.height); const jpeg = canvas.toDataURL('image/jpeg', .78); if ((jpeg.length - jpeg.indexOf(',') - 1) * .75 <= maxBytes) return jpeg; if (Math.max(width, height) <= 80) break; const factor = Math.min(.82, Math.sqrt(maxBytes / ((jpeg.length - jpeg.indexOf(',') - 1) * .75)) * .9); width *= factor; height *= factor; } throw new Error('Не удалось сжать изображение до безопасного размера для Firestore.'); }
    function applyCroppedImage(jpeg) { if (cropDestination === 'homepage') $('#homepageImageUrl').value = jpeg; else if (cropDestination === 'video') $('#videoImageUrl').value = jpeg; else if (cropDestination === 'cover') itemForm.elements.coverImage.value = jpeg; else if (cropDestination === 'gallery') { const existing = itemForm.elements.gallery.value.trim(); itemForm.elements.gallery.value = [existing, jpeg].filter(Boolean).join('\n'); renderEditorPreview(); } }
    applyCropButton.addEventListener('click', () => { if (!activeCropper) return; applyCropButton.disabled = true; try { const cropped = activeCropper.getCroppedCanvas({ maxWidth: 1000, maxHeight: 1000, imageSmoothingEnabled: true, imageSmoothingQuality: 'high' }); if (!cropped) throw new Error('Не удалось получить область обрезки.'); const jpeg = canvasToCompactJpeg(cropped); applyCroppedImage(jpeg); if (cropDestination === 'cover') renderEditorPreview(); showToast('Обрезанное фото готово к сохранению.'); closeCropper(); openNextCrop(); } catch (error) { applyCropButton.disabled = false; showToast(errorText(error)); } });
    $$('#cancelCrop,#cancelCropButton').forEach(button => button.addEventListener('click', () => { cropQueue = []; closeCropper(); })); cropBackdrop.addEventListener('click', event => { if (event.target === cropBackdrop) { cropQueue = []; closeCropper(); } });
    $('#heroUpload').addEventListener('change', event => { if (event.target.files?.length) startCrop(event.target.files, 'homepage'); event.target.value = ''; }); $('#videoImageUpload').addEventListener('change', event => { if (event.target.files?.length) startCrop(event.target.files, 'video'); event.target.value = ''; }); $('#coverUpload').addEventListener('change', event => { if (event.target.files?.length) startCrop(event.target.files, 'cover'); event.target.value = ''; }); $('#galleryUpload').addEventListener('change', event => { if (event.target.files?.length) startCrop([...event.target.files].slice(0, 5), 'gallery'); event.target.value = ''; });

    // ===== Админка: главная, контакты, дизайн и настройки =====
    const fill = (form, data) => { if (!form || !data) return; Object.entries(data).forEach(([key, value]) => { const field = form.elements[key]; if (field && value !== undefined && typeof value !== 'object') field.value = value; }); };
    function fillHomepage(d) { const x = d.hero || d; fill($('#homepageForm'), { ...x, title: String(x.title || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/?em>/gi, ''), primaryButton: x.primaryButton || x.buttons?.[0]?.label, secondaryButton: x.secondaryButton || x.buttons?.[1]?.label }); const settings = d.sectionSettings || {}; $$('[data-section-visible]').forEach(input => { input.checked = settings[input.dataset.sectionVisible]?.visible !== false; }); $$('[data-section-order]').forEach(input => { input.value = settings[input.dataset.sectionOrder]?.order ?? ({ hero: 1, work: 2, video: 3, 'process-contact': 4 }[input.dataset.sectionOrder]); }); }
    function fillVideo(data) { fill($('#videoForm'), data); } function fillContacts(data) { fill($('#contactsForm'), data); }
    function fillDesign(data) { const form = $('#designForm'), colors = data.colors || {}; fill(form, { page: colors.page || '#faf6fa', section: colors.section || '#f2e9f4', accent: colors.accent || '#79558c', heading: colors.heading || '#493651', text: colors.text || '#38313d', cardRadius: parseInt(data.cardRadius) || 10, displayFont: data.displayFont || 'Cormorant Garamond', bodyFont: data.bodyFont || 'Manrope' }); previewDesign(); }
    const defaultDelivery = 'Условия доставки, самовывоза, отмены заказа и возврата денежных средств необходимо заполнить для конкретного магазина. Укажите доступные способы и сроки получения заказа, стоимость доставки, порядок отмены и контакты для обращений. Перед публикацией проверьте текст на соответствие законодательству и фактическим условиям магазина.';
    function legalTemplates(d = {}) { const name = d.legalName || '[НАЗВАНИЕ АТЕЛЬЕ]', details = d.legalInn || d.legalOgrnip || '[РЕКВИЗИТЫ]', phone = d.legalPhone || '[ТЕЛЕФОН]', email = d.legalEmail || '[EMAIL]'; return { legalName: name, legalInn: d.legalInn || '', legalOgrnip: d.legalOgrnip || '', legalPhone: phone, legalEmail: email, deliveryPolicy: d.deliveryPolicy || defaultDelivery, publicOffer: d.publicOffer || `ПУБЛИЧНАЯ ОФЕРТА\nна заключение договора розничной купли-продажи товаров\n\nПродавец: ${name}\n\nНастоящий текст является шаблоном. До публикации заполните условия продажи, описание товаров, стоимость и порядок оплаты, сроки и способы получения, правила отмены заказа и возврата денежных средств.\n\nЗаказ оформляется покупателем через сайт. Состав заказа, цена, способ оплаты, дата и способ получения подтверждаются продавцом. Условия продажи должны соответствовать действующему законодательству и фактическим процессам.\n\nДанные продавца:\nНаименование: ${name}\nРеквизиты: ${details}\nТелефон: ${phone}\nEmail: ${email}\n\nЗамените этот текст на утверждённую публичную оферту до публикации.`, privacyPolicy: d.privacyPolicy || `ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ\n\nШаблон для адаптации под фактическую работу сайта.\n\nОператор персональных данных: ${name}. Контакты: ${email}, ${phone}.\n\nПри оформлении заявки могут обрабатываться имя, телефон, адрес, сведения о заказе и комментарии. Укажите правовые основания, сроки хранения, меры защиты, сведения о передаче данных техническим сервисам и порядок реализации прав субъектов данных.\n\nДо публикации адаптируйте политику и проверьте соответствие законодательству.` }; }
    function fillSettings(data) { $('#maintenanceToggle').checked = data.maintenance === true; $('#maintenanceText').value = data.maintenanceText || 'Ателье готовит новые образы. Скоро мы вернёмся.'; fill($('#legalForm'), legalTemplates(data.legal || data)); }
    const formData = form => Object.fromEntries(new FormData(form).entries());
    $('#homepageForm').addEventListener('submit', async event => { event.preventDefault(); const button = event.submitter; button.disabled = true; try { const data = formData(event.currentTarget), f = dbApi(), prev = (await f.getDoc(f.doc(services.db, 'homepage', 'main'))).data() || {}; const hero = { ...(prev.hero || {}), eyebrow: data.eyebrow, title: data.title, description: data.description, note: data.note, sideNote: data.sideNote, image: data.image, buttons: [...(prev.hero?.buttons || [{ label: 'Смотреть работы', href: '#portfolio', style: 'primary' }, { label: 'Написать мастеру', href: '#contacts', style: 'text' }])] }; if (!hero.buttons[0]) hero.buttons[0] = { label: 'Смотреть работы', href: '#portfolio', style: 'primary' }; if (!hero.buttons[1]) hero.buttons[1] = { label: 'Написать мастеру', href: '#contacts', style: 'text' }; hero.buttons[0].label = data.primaryButton || hero.buttons[0].label; hero.buttons[1].label = data.secondaryButton || hero.buttons[1].label; const sectionSettings = { ...prev.sectionSettings }; $$('[data-section-visible]').forEach(input => { const id = input.dataset.sectionVisible; sectionSettings[id] = { ...(sectionSettings[id] || {}), visible: input.checked, order: Number($(`[data-section-order="${id}"]`).value) || 1 }; }); await saveDoc('homepage', 'main', { ...prev, hero, sectionSettings }); showToast('Главная страница сохранена'); } catch (error) { showToast(errorText(error)); } finally { button.disabled = false; } });
    $('#videoForm').addEventListener('submit', async event => { event.preventDefault(); try { await saveDoc('videos', 'main', formData(event.currentTarget)); showToast('Видео сохранено'); } catch (error) { showToast(errorText(error)); } });
    $('#contactsForm').addEventListener('submit', async event => { event.preventDefault(); try { await saveDoc('contacts', 'main', formData(event.currentTarget)); showToast('Контакты сохранены'); } catch (error) { showToast(errorText(error)); } });
    function previewDesign() { const form = $('#designForm'), preview = $('#designPreview'); preview.style.background = form.elements.page.value; preview.style.color = form.elements.text.value; preview.style.borderRadius = `${form.elements.cardRadius.value || 10}px`; preview.style.fontFamily = `'${form.elements.displayFont.value}',serif`; preview.style.border = `1px solid ${form.elements.accent.value}`; }
    $('#designForm').addEventListener('input', previewDesign); $('#designForm').addEventListener('submit', async event => { event.preventDefault(); const values = formData(event.currentTarget), data = { colors: { page: values.page, section: values.section, accent: values.accent, heading: values.heading, text: values.text }, cardRadius: `${Number(values.cardRadius) || 10}px`, displayFont: `'${values.displayFont}', Georgia, serif`, bodyFont: `'${values.bodyFont}', Arial, sans-serif` }; try { await saveDoc('designSettings', 'main', data); showToast('Настройки дизайна сохранены'); } catch (error) { showToast(errorText(error)); } });
    $('#saveMaintenance').addEventListener('click', async () => { try { await saveDoc('siteSettings', 'main', { maintenance: $('#maintenanceToggle').checked, maintenanceText: $('#maintenanceText').value.trim() }); showToast('Настройки сайта сохранены'); } catch (error) { showToast(errorText(error)); } });
    $('#maintenanceToggle').addEventListener('change', async () => { try { await saveDoc('siteSettings', 'main', { maintenance: $('#maintenanceToggle').checked, maintenanceText: $('#maintenanceText').value.trim() }); showToast($('#maintenanceToggle').checked ? 'Сайт переведён на обслуживание' : 'Сайт снова опубликован'); } catch (error) { showToast(errorText(error)); } });
    $('#legalForm').addEventListener('submit', async event => { event.preventDefault(); try { const f = dbApi(), prev = (await f.getDoc(f.doc(services.db, 'siteSettings', 'main'))).data() || {}; await saveDoc('siteSettings', 'main', { legal: formData(event.currentTarget), maintenance: prev.maintenance === true, maintenanceText: prev.maintenanceText || $('#maintenanceText').value }); showToast('ЮKassa-документы и реквизиты сохранены'); } catch (error) { showToast(errorText(error)); } });

    // ===== Админка: видео и внешние интеграции =====
    $('#openVideoConverter').addEventListener('click', () => $('#converter').classList.remove('hidden')); $$('[data-close-modal]').forEach(button => button.addEventListener('click', () => $('#converter').classList.add('hidden')));
    $('#goConverter').addEventListener('click', () => { window.open('https://video-converter.com/ru/', '_blank', 'noopener,noreferrer'); $('#converter').classList.add('hidden'); });
    $('#openVidey').addEventListener('click', () => window.open('https://videy.co', 'videoUpload', 'width=520,height=680'));
    $('#pasteVideo').addEventListener('click', async () => { try { const text = (await navigator.clipboard.readText()).trim(); if (!/^https?:\/\//i.test(text)) throw new Error('Ссылка не распознана'); const match = text.match(/[?&]id=([\w-]+)/); $('#videoForm').elements.videoUrl.value = /videy\.co/i.test(text) && match ? `https://cdn.videy.co/${match[1]}.mp4` : text; showToast('Ссылка вставлена; сохраните видео.'); } catch { showToast('Скопируйте Share-ссылку и вставьте её в поле ссылки на видео.'); $('#videoForm').elements.videoUrl.focus(); } });
    $$('[data-focus-field]').forEach(button => button.addEventListener('click', () => { const field = document.getElementById(button.dataset.focusField); field?.focus(); field?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
    $('#homepageImageUrl').addEventListener('input', () => {});
         (async () => {
       try {
         if (!window.firebase?.apps?.length) throw new Error('Firebase не инициализирован. Проверьте загрузку SDK и firebase-config.js.');
         window.firebase.auth().onAuthStateChanged(gate, error => {
           $('#loginMessage').textContent = error?.message || String(error);
         });
         services = await firebaseServices();
         if (currentUser) startListeners();
         $('#connectionStatus').textContent = 'Firebase доступен.';
       } catch (error) {
         $('#connectionStatus').textContent = error?.message || errorText(error);
         $('#loginMessage').textContent = error?.message || errorText(error);
       }
     })();
  })();
}
