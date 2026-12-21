(() => {
  'use strict';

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

  function setWindMode(mode) {
    if (!windScene) return;
    windScene.dataset.mode = mode;

    const isBefore = mode === 'before';
    windBeforeBtn.classList.toggle('active', isBefore);
    windBeforeBtn.setAttribute('aria-pressed', String(isBefore));
    windAfterBtn.classList.toggle('active', !isBefore);
    windAfterBtn.setAttribute('aria-pressed', String(!isBefore));

    if (windNote) {
      windNote.innerHTML = isBefore
        ? '<strong>1962 Baseline:</strong> With only 11.4% cover, prevailing northwesterly winds swept loose sand unimpeded toward the Beijing–Tianjin corridor.'
        : '<strong>Today Shielded:</strong> The dense 82%-coverage forest canopy acts as a giant aerodynamic brake—lifting dust streams upward, anchoring soil, and filtering air.';
    }
  }

  if (windBeforeBtn && windAfterBtn) {
    windBeforeBtn.addEventListener('click', () => setWindMode('before'));
    windAfterBtn.addEventListener('click', () => setWindMode('after'));
  }

  /* ---------- 5. Interactive Expedition Timeline ---------- */
  const ERA_DATA = {
    '1962': {
      badge: 'ARCHIVE LOG · 01 / 05',
      sub: 'INITIAL EXPEDITION · 18 PROVINCES',
      title: '369 young foresters arrive on a frozen plateau',
      body: 'In 1962, the Chinese government established the Saihanba Mechanized Forest Farm, sending 369 pioneers—mostly graduates in their early twenties—into brutal sub-zero winds. Early optimism met harsh reality: in the first two years, fewer than 8% of newly planted seedlings survived drought, frost, and poor soil.',
      s1Label: 'Survival Rate',
      s1Val: '< 8%',
      s2Label: 'First Crew',
      s2Val: '369 Pioneers',
      note: 'Field Lesson: Blindly copying lowland planting methods failed on the 1,400 m plateau.'
    },
    '1964': {
      badge: 'ARCHIVE LOG · 02 / 05',
      sub: 'MAJIALIANG TEST SITE · SPRING BREAKTHROUGH',
      title: 'Cold-hardy larch seedlings turn failure into science',
      body: 'Instead of abandoning the plateau, foresters redesigned imported planting machines for rocky slopes and mastered local cultivation of cold-tolerant larch seedlings. At test sites like Majialiang in spring 1964, survival rates leaped above 90%—unlocking large-scale afforestation.',
      s1Label: 'Breakthrough Survival',
      s1Val: '> 90%',
      s2Label: 'Key Innovation',
      s2Val: 'Modified Planters',
      note: 'Field Lesson: Engineering meets botany—every tool and sapling had to be adapted to the land.'
    },
    '1970s': {
      badge: 'ARCHIVE LOG · 03 / 05',
      sub: 'THREE GENERATIONS · CONTINUOUS STEWARDSHIP',
      title: 'From lonely rows to a self-sustaining canopy',
      body: 'Over the following decades, second- and third-generation foresters joined the work. Watchtowers monitored the horizon around the clock for fire risks, while thinning, pest control, and water retention practices helped young plantations mature into a complex forest ecosystem.',
      s1Label: 'Park Landscape',
      s1Val: '93,000+ ha',
      s2Label: 'Generations',
      s2Val: '3 Continuous',
      note: 'Field Lesson: Planting trees takes a season; guarding a forest takes a lifetime.'
    },
    '2017': {
      badge: 'ARCHIVE LOG · 04 / 05',
      sub: 'NAIROBI · DECEMBER 5, 2017',
      title: 'Honored by the United Nations as a global model',
      body: 'The United Nations Environment Programme awarded the Saihanba Afforestation Community its highest environmental honor—Champions of the Earth—in the Inspiration and Action category, recognizing it as a living blueprint for reversing land degradation.',
      s1Label: 'UN Honor',
      s1Val: 'Champions 2017',
      s2Label: 'Category',
      s2Val: 'Inspiration & Action',
      note: 'Field Lesson: Local persistence creates international hope in the fight against desertification.'
    },
    'today': {
      badge: 'ARCHIVE LOG · 05 / 05',
      sub: 'DIVERSIFICATION · LONG-TERM RESILIENCE',
      title: 'The “Second Creation”: richer, healthier forests',
      body: 'Today, Saihanba holds ~500 million trees across 1.15 million+ mu (~82% forest coverage). Using LiDAR and remote sensing, modern foresters are steadily diversifying tree species and forest structure—building a climate-resilient shield for the next century.',
      s1Label: 'Forest Coverage',
      s1Val: '~82%',
      s2Label: 'Total Trees',
      s2Val: '~500 Million',
      note: 'Field Lesson: The focus has evolved from “more trees” to “healthier, biodiverse ecosystems.”'
    }
  };

  const tlTabs = document.querySelectorAll('.tl-tab');
  const tlPanel = document.getElementById('tl-panel');

  tlTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = ERA_DATA[tab.dataset.era];
      if (!data || !tlPanel) return;

      tlTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      tlPanel.setAttribute('aria-labelledby', tab.id);
      tlPanel.style.opacity = '0.35';
      tlPanel.style.transform = 'translateY(6px)';

      setTimeout(() => {
        document.getElementById('era-badge').textContent = data.badge;
        document.getElementById('era-sub').textContent = data.sub;
        document.getElementById('era-title').textContent = data.title;
        document.getElementById('era-body').textContent = data.body;
        document.getElementById('era-stat-1-label').textContent = data.s1Label;
        document.getElementById('era-stat-1-val').textContent = data.s1Val;
        document.getElementById('era-stat-2-label').textContent = data.s2Label;
        document.getElementById('era-stat-2-val').textContent = data.s2Val;
        document.getElementById('era-note').textContent = data.note;

        tlPanel.style.opacity = '1';
        tlPanel.style.transform = 'translateY(0)';
      }, 140);
    });
  });

  /* ---------- 6. Impact Data Switcher (Raw vs. Everyday Equivalents) ---------- */
  const modeRawBtn = document.getElementById('mode-raw');
  const modeEquivBtn = document.getElementById('mode-equiv');

  const METRICS = {
    raw: {
      co2Val: '860,300 <span>t / yr</span>',
      co2Desc: 'Metric tons of CO₂ absorbed annually—with cumulative verified carbon sequestration surpassing <strong>2.43 million metric tons</strong>.',
      o2Val: '598,400 <span>t / yr</span>',
      o2Desc: 'Metric tons of fresh oxygen released every year into northern China’s atmosphere, earning its nickname as a “green lung.”',
      waterVal: '137M <span>m³ / yr</span>',
      waterDesc: 'Clean water purified and conserved each year by the forest’s sponge-like root system for the Beijing–Tianjin watershed.',
      treesVal: '~500M <span>trees</span>',
      treesDesc: 'Planted and tended across <strong>1.15 million+ <em>mu</em></strong> (~76,700+ ha of forest inside a 93,000+ ha park landscape).',
      note: 'All primary metrics sourced from official reports (China Daily, SCIO, People’s Daily) and UNEP documentation. Toggle “Everyday Equivalents” above to translate these figures using standard reference conversions.'
    },
    equiv: {
      co2Val: '~187,000 <span>cars / yr</span>',
      co2Desc: 'Roughly comparable to taking 187,000 typical passenger cars off the road for a full year (~4.6 metric tons CO₂/car/year EPA reference).',
      o2Val: '~2M+ <span>people / yr</span>',
      o2Desc: 'Roughly enough annual oxygen output to meet the basic breathing needs of over two million adults (~0.84 kg O₂/person/day reference).',
      waterVal: '~54,800 <span>pools / yr</span>',
      waterDesc: 'Equivalent to filling roughly 54,800 standard Olympic swimming pools (2,500 m³ each) with purified freshwater every single year.',
      treesVal: '~107,000 <span>fields</span>',
      treesDesc: '76,700+ hectares of dense forest equals roughly 107,000 international football (soccer) pitches (~0.714 ha each) woven into one living canopy.',
      note: 'Note: Everyday equivalents are illustrative conversions based on standard reference units (EPA avg car, 2,500 m³ Olympic pool, 0.714 ha pitch) to aid international audiences.'
    }
  };

  function setMetricMode(mode) {
    const m = METRICS[mode];
    if (!m) return;

    const isRaw = mode === 'raw';
    modeRawBtn.classList.toggle('active', isRaw);
    modeRawBtn.setAttribute('aria-pressed', String(isRaw));
    modeEquivBtn.classList.toggle('active', !isRaw);
    modeEquivBtn.setAttribute('aria-pressed', String(!isRaw));

    document.getElementById('val-co2').innerHTML = m.co2Val;
    document.getElementById('desc-co2').innerHTML = m.co2Desc;
    document.getElementById('val-o2').innerHTML = m.o2Val;
    document.getElementById('desc-o2').innerHTML = m.o2Desc;
    document.getElementById('val-water').innerHTML = m.waterVal;
    document.getElementById('desc-water').innerHTML = m.waterDesc;
    document.getElementById('val-trees').innerHTML = m.treesVal;
    document.getElementById('desc-trees').innerHTML = m.treesDesc;
    document.getElementById('equiv-disclaimer').textContent = m.note;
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
})();
