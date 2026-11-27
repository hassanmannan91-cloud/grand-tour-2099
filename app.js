/* ==========================================================================
   GRAND TOUR 2099 — Site Configuration & Interactivity
   Update SITE_CONFIG below with your live GitHub & Mac App Store URLs!
   ========================================================================== */

const SITE_CONFIG = {
  launchBadge: 'AVAILABLE ON ITCH.IO  •  MAC & WINDOWS  •  UNDER 100 MB',
  trailerYoutubeId: '-wOgTOdcp4Q',
  itchStoreUrl: 'https://hashbrownstudiosonline.itch.io/grand-tour-2099',
  // Optional: set direct GitHub Release URLs for demos/repo (demos fall back to itch.io if left blank):
  githubRepoUrl: '',  // e.g. 'https://github.com/YOUR_USERNAME/grand-tour-2099'
  macDemoUrl: '',     // e.g. 'https://github.com/YOUR_USERNAME/grand-tour-2099/releases/latest/download/GrandTour2099-Demo-Mac.dmg'
  winDemoUrl: '',     // e.g. 'https://github.com/YOUR_USERNAME/grand-tour-2099/releases/latest/download/GrandTour2099-Demo-Win.zip'
};

/* ---------- Gameplay Screenshot Showcase Data ---------- */
const SCREENSHOTS = [
  {
    src: 'assets/shot-01-neon.jpg',
    code: 'WORLD 01 // NEON DISTRICT',
    desc: 'Elevated night megacity highways above the smog — nail boost pads, chain drift sparks, and outrun rivals under glowing skyscrapers.',
  },
  {
    src: 'assets/shot-02-coast.jpg',
    code: 'WORLD 02 // SUNNY COAST',
    desc: 'Long, blistering-fast tropical beach causeways lined with palm trees, turquoise ocean horizons, and sunlit boardwalk huts.',
  },
  {
    src: 'assets/shot-03-alien.jpg',
    code: 'WORLD 09 // ALIEN BASE',
    desc: 'Strange extraterrestrial highways beneath hovering UFO tractor beams, bioluminescent mushrooms, and glowing crystal spires.',
  },
  {
    src: 'assets/shot-04-fair.jpg',
    code: 'WORLD 07 // FUN FAIR',
    desc: 'Race past spinning Ferris wheels, looping roller coasters, colorful circus tents, and classic arcade boardwalk billboards.',
  },
  {
    src: 'assets/shot-05-desert.jpg',
    code: 'WORLD 06 // DESERT HIGHWAY',
    desc: 'Carve through towering red mesas and tight rally hairpins with live distance pacenote warnings and golden coin lines.',
  },
];

/* ---------- 40+ Worlds Explorer Data (authentic worlds from Track.cs) ---------- */
const WORLDS = [
  { name: 'NEON DISTRICT', desc: 'Night megacity elevated above the smog', cat: 'cyber', color: '#ff2bd6' },
  { name: 'CYBER RAIN', desc: 'Rain-slick neon skyscrapers, holograms & drones', cat: 'cyber', color: '#00f0ff' },
  { name: 'THE SIMULATION', desc: 'Virtual mainframe grid, green code & wireframes', cat: 'cyber', color: '#2dff9b' },
  { name: 'SILICON BOARD', desc: 'Giant circuit boards, microchips & gold traces', cat: 'cyber', color: '#ffcf33' },
  { name: 'GOTHIC CITY', desc: 'Art Deco midnight spires and secret alleyways', cat: 'cyber', color: '#b47cff' },
  { name: 'DAYLIGHT CITY', desc: 'Glass downtown towers soaring above the clouds', cat: 'cyber', color: '#58d6ff' },

  { name: 'SUNNY COAST', desc: 'High-speed tropical beach causeway & palms', cat: 'nature', color: '#00e5ff' },
  { name: 'JAPAN SAKURA', desc: 'Cherry blossoms, neon torii gates, pagodas & Mt. Fuji', cat: 'nature', color: '#ff74b8' },
  { name: 'DESERT HIGHWAY', desc: 'Sweeping canyon hills, cacti & towering mesas', cat: 'nature', color: '#ff8a2b' },
  { name: 'GRAND CANYON', desc: 'Route 66 red rock arches & tumbleweeds', cat: 'nature', color: '#ff5c33' },
  { name: 'FROZEN TUNDRA', desc: 'Slippery aurora ice, snow pines & penguins', cat: 'nature', color: '#7df9ff' },
  { name: 'MOUNTAIN CLIMB', desc: 'Spiral alpine pass with caves & rockslide hazards', cat: 'nature', color: '#9ed6ff' },
  { name: 'RIVER ISLES', desc: 'Palm islands connected by log bridges over rapids', cat: 'nature', color: '#38e89a' },
  { name: 'AUTUMN FOREST', desc: 'Falling maple leaves, misty hills & covered bridges', cat: 'nature', color: '#ff9429' },
  { name: 'STORM COAST', desc: 'Lighthouse cliffs, crashing waves & lightning', cat: 'nature', color: '#6cb2ff' },
  { name: 'UNDERWATER REEF', desc: 'Sea bed tracks past glowing coral & jellyfish', cat: 'nature', color: '#00d9c0' },

  { name: 'HYPER LOOPS', desc: 'Antigravity corkscrew twists & glowing ring gates', cat: 'scifi', color: '#00f0ff' },
  { name: 'ALIEN BASE', desc: 'Hovering UFOs, tractor beams & glowing spores', cat: 'scifi', color: '#38ff9c' },
  { name: 'MARS COLONY', desc: 'Red planet domes, rovers & launching rockets', cat: 'scifi', color: '#ff5233' },
  { name: 'MAD SCIENTIST LAB', desc: 'Crackling Tesla coils & bubbling reactor flasks', cat: 'scifi', color: '#c4ff29' },
  { name: 'CLOCK WORLD', desc: 'Giant turning gears & towering brass mainsprings', cat: 'scifi', color: '#ffcf33' },
  { name: 'DEEP MINES', desc: 'Timber cave arches, lanterns & rolling mine carts', cat: 'scifi', color: '#ffaa22' },

  { name: 'FUN FAIR', desc: 'Spinning Ferris wheels, coasters & carnival tents', cat: 'wild', color: '#ff4fa3' },
  { name: 'LAVA LAND', desc: 'Erupting volcanoes, obsidian spires & fireballs', cat: 'wild', color: '#ff4522' },
  { name: 'PYRAMID RUN', desc: 'Stepped pyramids, sphinx & desert caravans', cat: 'wild', color: '#ffd04d' },
  { name: 'PIRATE COVE', desc: 'Wooden sea docks, bobbing galleons & lighthouses', cat: 'wild', color: '#45d4ff' },
  { name: 'CLOUD KINGDOM', desc: 'Floating sky islands, waterfalls & rainbow arches', cat: 'wild', color: '#a8e6ff' },
  { name: 'CANDY LAND', desc: 'Giant lollipops, candy canes & gingerbread towers', cat: 'wild', color: '#ff70c8' },
  { name: 'HAUNTED HOLLOW', desc: 'Moonlit graveyard, haunted mansion & wisps', cat: 'wild', color: '#a864ff' },
  { name: 'GRAND BAZAAR', desc: 'Baghdad 800 AD — domes, silk & spice markets', cat: 'wild', color: '#ffb838' },
  { name: 'DINO LAND', desc: 'Lost prehistoric world with giant dinosaurs', cat: 'wild', color: '#5ce65c' },
  { name: 'GRAND PRIX', desc: 'Classic motorsport oval, kerbs & grandstands', cat: 'wild', color: '#ff3855' },
];

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- 1. Navbar scroll & mobile drawer ---------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  navToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 2. Wire SITE_CONFIG Links + Friendly Toast ---------- */
  const launchBadgeEl = document.getElementById('launchBadgeText');
  if (launchBadgeEl && SITE_CONFIG.launchBadge) {
    launchBadgeEl.textContent = SITE_CONFIG.launchBadge;
  }

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
  }

  const linkMap = {
    itchStore: {
      url: SITE_CONFIG.itchStoreUrl,
      fallbackMsg: 'Visit Hashbrown Studios Online on itch.io!',
    },
    githubRepo: {
      url: SITE_CONFIG.githubRepoUrl,
      fallbackMsg: 'Add your GitHub repository URL in SITE_CONFIG inside app.js!',
    },
    macDemo: {
      url: SITE_CONFIG.macDemoUrl || SITE_CONFIG.itchStoreUrl,
      fallbackMsg: 'Download the notarized Mac Demo on itch.io!',
    },
    winDemo: {
      url: SITE_CONFIG.winDemoUrl || SITE_CONFIG.itchStoreUrl,
      fallbackMsg: 'Download the Windows Demo on itch.io!',
    },
  };

  document.querySelectorAll('[data-link]').forEach((el) => {
    const key = el.getAttribute('data-link');
    const cfg = linkMap[key];
    if (!cfg) return;
    if (cfg.url) {
      el.setAttribute('href', cfg.url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    } else {
      el.addEventListener('click', (e) => {
        // Allow top-nav Mac App Store button to scroll to #download if href is #download
        if (el.getAttribute('href') === '#download') return;
        e.preventDefault();
        showToast(cfg.fallbackMsg);
      });
    }
  });

  /* ---------- 3. OS Auto-Detection Highlight on Demo Cards ---------- */
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const isMac = /Mac/i.test(platform) || /Macintosh/i.test(ua);
  const isWin = /Win/i.test(platform) || /Windows/i.test(ua);

  const recCard = isMac
    ? document.getElementById('macDemoCard')
    : isWin
    ? document.getElementById('winDemoCard')
    : null;

  if (recCard) {
    recCard.classList.add('os-recommended');
    const ribbon = document.createElement('div');
    ribbon.className = 'os-rec-ribbon';
    ribbon.textContent = isMac ? 'RECOMMENDED FOR YOUR MAC' : 'RECOMMENDED FOR YOUR PC';
    recCard.appendChild(ribbon);
  }

  /* ---------- 4. Interactive Gameplay Screenshot Showcase ---------- */
  let currentShot = 0;
  const activeShotImg = document.getElementById('activeShotImg');
  const shotWorldCode = document.getElementById('shotWorldCode');
  const shotWorldDesc = document.getElementById('shotWorldDesc');
  const shotCounter = document.getElementById('shotCounter');
  const shotTabs = document.querySelectorAll('.arcade-tab');
  const thumbs = document.querySelectorAll('.thumb');

  function setShot(idx) {
    currentShot = (idx + SCREENSHOTS.length) % SCREENSHOTS.length;
    const s = SCREENSHOTS[currentShot];
    activeShotImg.style.opacity = '0.25';
    setTimeout(() => {
      activeShotImg.src = s.src;
      activeShotImg.alt = `${s.code} gameplay screenshot`;
      activeShotImg.style.opacity = '1';
    }, 90);

    shotWorldCode.textContent = s.code;
    shotWorldDesc.textContent = s.desc;
    shotCounter.textContent = `${currentShot + 1} / ${SCREENSHOTS.length}`;

    shotTabs.forEach((btn, i) => {
      const isAct = i === currentShot;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    thumbs.forEach((btn, i) => btn.classList.toggle('active', i === currentShot));
  }

  shotTabs.forEach((btn) => btn.addEventListener('click', () => setShot(Number(btn.dataset.shot))));
  thumbs.forEach((btn) => btn.addEventListener('click', () => setShot(Number(btn.dataset.shot))));
  document.getElementById('shotPrev')?.addEventListener('click', () => setShot(currentShot - 1));
  document.getElementById('shotNext')?.addEventListener('click', () => setShot(currentShot + 1));

  /* ---------- 5. Worlds Filterable Explorer ---------- */
  const worldsGrid = document.getElementById('worldsGrid');
  const filterBtns = document.querySelectorAll('.filter-pill');

  function renderWorlds(cat) {
    if (!worldsGrid) return;
    const list = cat === 'all' ? WORLDS : WORLDS.filter((w) => w.cat === cat);
    worldsGrid.innerHTML = list
      .map(
        (w) => `
      <div class="world-tile">
        <div class="world-tile-top">
          <span class="world-tile-name">${w.name}</span>
          <span class="world-tile-dot" style="background:${w.color}; box-shadow:0 0 10px ${w.color};"></span>
        </div>
        <p class="world-tile-desc">${w.desc}</p>
      </div>`
      )
      .join('');
  }

  renderWorlds('all');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderWorlds(btn.dataset.cat);
    });
  });

  /* ---------- 6. Fullscreen Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, caption, pixelated = false) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Preview';
    lightboxImg.style.imageRendering = pixelated ? 'pixelated' : 'auto';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.lightbox, btn.dataset.caption, false);
    });
  });

  document.getElementById('shotLightboxBtn')?.addEventListener('click', () => {
    const s = SCREENSHOTS[currentShot];
    openLightbox(s.src, `${s.code} — ${s.desc}`, true);
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---------- 6b. Official YouTube Trailer (Inline Theater + Hero Modal) ---------- */
  const ytId = SITE_CONFIG.trailerYoutubeId || '-wOgTOdcp4Q';
  const isLocalFile = window.location.protocol === 'file:';
  const inlineEmbedUrl = `https://www.youtube.com/embed/${ytId}?rel=0`;
  const modalEmbedUrl = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;
  const watchUrl = `https://youtu.be/${ytId}`;

  const trailerYtLink = document.getElementById('trailerYtLink');
  if (trailerYtLink) trailerYtLink.href = watchUrl;

  const trailerStage = document.getElementById('trailerStage');
  const inlineTrailerIframe = document.getElementById('inlineTrailerIframe');

  if (isLocalFile && trailerStage) {
    // YouTube blocks iframe embeds opened via file:// (missing HTTP Referer).
    // Show a clean neon preview card that opens YouTube directly when viewed from Finder;
    // on http://localhost and https:// (GitHub Pages), the live inline YouTube player runs automatically.
    trailerStage.innerHTML = `
      <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="trailer-poster-btn" aria-label="Watch Grand Tour 2099 Trailer on YouTube">
        <img src="assets/hero-neon.jpg" alt="Grand Tour 2099 Official Trailer" class="trailer-poster-img" />
        <span class="trailer-poster-scrim"></span>
        <span class="play-orb">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z" /></svg>
        </span>
        <span class="play-label">WATCH TRAILER ON YOUTUBE &#8599;</span>
      </a>`;
  } else if (inlineTrailerIframe) {
    inlineTrailerIframe.src = inlineEmbedUrl;
  }

  const videoModal = document.getElementById('videoModal');
  const videoModalIframe = document.getElementById('videoModalIframe');
  const videoModalClose = document.getElementById('videoModalClose');

  function openVideoModal() {
    if (isLocalFile) {
      window.open(watchUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (!videoModal || !videoModalIframe) return;
    videoModalIframe.src = modalEmbedUrl;
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    if (!videoModal || !videoModalIframe) return;
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
    videoModalIframe.src = '';
    document.body.style.overflow = '';
  }

  document.getElementById('heroWatchTrailer')?.addEventListener('click', openVideoModal);
  videoModalClose?.addEventListener('click', closeVideoModal);
  videoModal?.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      if (videoModal?.classList.contains('open')) closeVideoModal();
    }
  });

  /* ---------- 7. Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
});
