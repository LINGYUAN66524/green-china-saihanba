(() => {
  'use strict';

  /* ---------- 0. Bilingual State (English is the primary language) ---------- */
  const I18N = window.ExhibitI18N;
  const SUPPORTED_LANGS = ['en', 'zh'];
  const STORAGE_KEY = 'saihanba-exhibit-language';

  let currentLang = 'en';
  let currentWindMode = 'before';
  let currentEraKey = '1962';
  let currentMetricMode = 'raw';
  let eraTransition = null;

  try {
    const savedLang = window.localStorage.getItem(STORAGE_KEY);
    if (savedLang && SUPPORTED_LANGS.includes(savedLang)) currentLang = savedLang;
  } catch (err) {
    /* Storage can be unavailable in private browsing; English remains the default. */
  }

  function languagePack(lang = currentLang) {
    return (I18N && I18N[lang]) || (I18N && I18N.en);
  }

  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el && value !== undefined && value !== null) el.textContent = value;
  }

  function setHtml(selector, value) {
    const el = document.querySelector(selector);
    if (el && value !== undefined && value !== null) el.innerHTML = value;
  }

  function translateStaticContent() {
    const pack = languagePack();
    if (!pack) return;

    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title = pack.meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', pack.meta.description);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const value = pack.ui[key] ?? I18N.en.ui[key];
      if (typeof value === 'string') el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      const value = pack.ui[key] ?? I18N.en.ui[key];
      if (typeof value === 'string') el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.dataset.i18nAriaLabel;
      const value = pack.ui[key] ?? I18N.en.ui[key];
      if (typeof value === 'string') el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt;
      const value = pack.ui[key] ?? I18N.en.ui[key];
      if (typeof value === 'string') el.setAttribute('alt', value);
    });
  }

  /* ---------- 1. Header Scroll State, Progress Bar & Parallax ---------- */
  const header = document.getElementById('site-header');
  const progressFill = document.getElementById('progress-fill');
  const heroMedia = document.getElementById('hero-media');

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressFill) progressFill.style.width = `${pct}%`;
    if (header) header.classList.toggle('scrolled', scrollTop > 40);

    // Subtle hero parallax while visible
    if (heroMedia && scrollTop < window.innerHeight * 1.2) {
      heroMedia.style.transform = `translate3d(0, ${scrollTop * 0.18}px, 0)`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- 2. Mobile Navigation ---------- */
  const menuBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* ---------- 3. Before / After Comparison Slider ---------- */
  const compareStage = document.getElementById('compare-stage');
  const beforeWrap = document.getElementById('compare-before-wrap');
  const beforeImg = document.getElementById('compare-before-img');
  const divider = document.getElementById('compare-divider');
  const rangeInput = document.getElementById('compare-range');
  const presetBtns = document.querySelectorAll('.preset-btn');

  function syncBeforeImageWidth() {
    if (compareStage && beforeImg) {
      beforeImg.style.width = `${compareStage.offsetWidth}px`;
    }
  }

  function setSplit(percent) {
    const val = Math.min(100, Math.max(0, Number(percent)));
    if (beforeWrap) beforeWrap.style.width = `${val}%`;
    if (divider) divider.style.left = `${val}%`;
    if (rangeInput && Number(rangeInput.value) !== val) rangeInput.value = val;

    presetBtns.forEach((btn) => {
      btn.classList.toggle('active', Math.abs(Number(btn.dataset.split) - val) < 3);
    });
  }

  if (rangeInput) {
    rangeInput.addEventListener('input', (e) => setSplit(e.target.value));
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => setSplit(btn.dataset.split));
  });

  window.addEventListener('resize', syncBeforeImageWidth);
  syncBeforeImageWidth();
  setSplit(50);

  /* ---------- 4. Interactive Wind Shield Schematic ---------- */
  const windScene = document.getElementById('wind-scene');
  const windBeforeBtn = document.getElementById('wind-before-btn');
  const windAfterBtn = document.getElementById('wind-after-btn');
  const windNote = document.getElementById('wind-note');

  function renderWindMode() {
    if (!windScene) return;
    windScene.dataset.mode = currentWindMode;

    const isBefore = currentWindMode === 'before';
    if (windBeforeBtn) {
      windBeforeBtn.classList.toggle('active', isBefore);
      windBeforeBtn.setAttribute('aria-pressed', String(isBefore));
    }
    if (windAfterBtn) {
      windAfterBtn.classList.toggle('active', !isBefore);
      windAfterBtn.setAttribute('aria-pressed', String(!isBefore));
    }

    const pack = languagePack();
    if (windNote && pack && pack.wind) {
      windNote.innerHTML = isBefore ? pack.wind.before : pack.wind.after;
    }
  }

  function setWindMode(mode) {
    if (mode !== 'before' && mode !== 'after') return;
    currentWindMode = mode;
    renderWindMode();
  }

  if (windBeforeBtn && windAfterBtn) {
    windBeforeBtn.addEventListener('click', () => setWindMode('before'));
    windAfterBtn.addEventListener('click', () => setWindMode('after'));
  }

  /* ---------- 5. Interactive Expedition Timeline ---------- */
  const tlTabs = document.querySelectorAll('.tl-tab');
  const tlPanel = document.getElementById('tl-panel');

  function renderEra(key) {
    const pack = languagePack();
    const data = (pack && pack.eras && pack.eras[key]) || I18N.en.eras[key];
    if (!data || !tlPanel) return;

    setText('#era-badge', data.badge);
    setText('#era-sub', data.sub);
    setText('#era-title', data.title);
    setText('#era-body', data.body);
    setText('#era-stat-1-label', data.s1Label);
    setText('#era-stat-1-val', data.s1Val);
    setText('#era-stat-2-label', data.s2Label);
    setText('#era-stat-2-val', data.s2Val);
    setText('#era-note', data.note);
  }

  function activateEra(tab) {
    const key = tab.dataset.era;
    if (!I18N || !I18N.en.eras[key] || !tlPanel) return;
    currentEraKey = key;

    tlTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });

    tlPanel.setAttribute('aria-labelledby', tab.id);
    tlPanel.style.opacity = '0.35';
    tlPanel.style.transform = 'translateY(6px)';

    window.clearTimeout(eraTransition);
    eraTransition = window.setTimeout(() => {
      renderEra(currentEraKey);
      tlPanel.style.opacity = '1';
      tlPanel.style.transform = 'translateY(0)';
    }, 140);
  }

  tlTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateEra(tab));
  });

  /* ---------- 6. Impact Data Switcher (Raw vs. Everyday Equivalents) ---------- */
  const modeRawBtn = document.getElementById('mode-raw');
  const modeEquivBtn = document.getElementById('mode-equiv');

  function renderMetricMode() {
    const pack = languagePack();
    const metrics = (pack && pack.metrics) || I18N.en.metrics;
    const m = metrics[currentMetricMode] || I18N.en.metrics[currentMetricMode];
    if (!m) return;

    const isRaw = currentMetricMode === 'raw';
    if (modeRawBtn) {
      modeRawBtn.classList.toggle('active', isRaw);
      modeRawBtn.setAttribute('aria-pressed', String(isRaw));
    }
    if (modeEquivBtn) {
      modeEquivBtn.classList.toggle('active', !isRaw);
      modeEquivBtn.setAttribute('aria-pressed', String(!isRaw));
    }

    setHtml('#val-co2', m.co2Val);
    setHtml('#desc-co2', m.co2Desc);
    setHtml('#val-o2', m.o2Val);
    setHtml('#desc-o2', m.o2Desc);
    setHtml('#val-water', m.waterVal);
    setHtml('#desc-water', m.waterDesc);
    setHtml('#val-trees', m.treesVal);
    setHtml('#desc-trees', m.treesDesc);
    setText('#equiv-disclaimer', m.note);
  }

  function setMetricMode(mode) {
    if (!I18N || !I18N.en.metrics[mode]) return;
    currentMetricMode = mode;
    renderMetricMode();
  }

  if (modeRawBtn && modeEquivBtn) {
    modeRawBtn.addEventListener('click', () => setMetricMode('raw'));
    modeEquivBtn.addEventListener('click', () => setMetricMode('equiv'));
  }

  /* ---------- 7. Scroll Reveal & Ring Chart Animation ---------- */
  const ringToday = document.getElementById('ring-today');
  const ringCircumference = 552.92; // 2 * PI * 88
  const targetOffset = ringCircumference * (1 - 0.82);

  const revealTargets = document.querySelectorAll('.compare-frame, .challenge-narrative, .diagram-card, .logbook-card, .watchtower-figure, .coverage-card, .ledger-tile, .un-banner, .blueprint-card');
  revealTargets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          if (entry.target.classList.contains('coverage-card') && ringToday) {
            ringToday.style.strokeDashoffset = String(targetOffset);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealTargets.forEach((el) => observer.observe(el));

  /* ---------- 8. Opt-In Ambient Forest Wind Audio (Web Audio API) ---------- */
  const soundBtn = document.getElementById('sound-toggle');
  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;

  function initForestAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;

    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(audioCtx.destination);

    // Filtered pink-ish noise buffer simulating wind through pine needles
    const bufferSize = audioCtx.sampleRate * 4;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
      b6 = white * 0.115926;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    // Slow gentle LFO swelling the wind frequency
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.frequency.value = 0.11;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    noise.connect(filter);
    filter.connect(masterGain);

    noise.start();
    lfo.start();
    return true;
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      if (!audioCtx && !initForestAudio()) return;

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      isPlaying = !isPlaying;
      soundBtn.setAttribute('aria-pressed', String(isPlaying));

      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(isPlaying ? 0.55 : 0.0, now, 0.35);
    });
  }

  /* ---------- 9. Language Switch (EN default / 中文) ---------- */
  const langBtns = document.querySelectorAll('.lang-btn');

  function updateLanguageButtons() {
    langBtns.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function refreshLanguage() {
    translateStaticContent();
    updateLanguageButtons();
    renderWindMode();
    renderEra(currentEraKey);
    renderMetricMode();
  }

  function setLanguage(lang, options = {}) {
    if (!I18N || !SUPPORTED_LANGS.includes(lang)) lang = 'en';
    currentLang = lang;

    if (options.persist !== false) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (err) {
        /* The switch still works for this visit even if storage is blocked. */
      }
    }

    // Complete a pending timeline transition immediately in the new language.
    window.clearTimeout(eraTransition);
    if (tlPanel) {
      tlPanel.style.opacity = '1';
      tlPanel.style.transform = 'translateY(0)';
    }

    refreshLanguage();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // English is the initial language for a first visit; an explicit choice is remembered.
  refreshLanguage();
})();
