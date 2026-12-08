/* ==========================================================================
   SOWMITH KOTA — PORTFOLIO INTERACTIVITY, GSAP & SCREENING ROOM
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Portfolio & Drone Reel Data (Authentic Completed Production Categories)
     ------------------------------------------------------------------------ */
  const PORTFOLIO_ITEMS = [
    {
      id: "live-concert-cinematography",
      frame: "01",
      title: "Live Concert & Stage",
      subtitle: "Cinematography · Concert film",
      category: "cinematography",
      categoryLabel: "Cinematography",
      type: "Concerts & Live Events",
      year: "2023–2026",
      aspect: "wide",
      anamorphic: true,
      durationSeconds: 92,
      image: "assets/Hero.jpeg",
      alt: "Sowmith Kota filming live concert performance on a handheld gimbal rig",
      summary:
        "Stabilized handheld gimbal cinematography capturing stage energy, dramatic concert lighting, and crowd atmosphere.",
      gear: "4K LOG · 3-AXIS GIMBAL · FAST PRIMES",
      specs: {
        Role: "Cinematographer",
        Scope: "Live Concerts & Festival Stages",
        Motion: "3-Axis Stabilized Gimbal Rig",
        Deliverable: "4K Aftermovies & Artist Recaps",
        Experience: "3+ Years Freelance (Since 2023)",
      },
    },
    {
      id: "commercial-automotive-tracking",
      frame: "02",
      title: "Twilight Coastal Drive",
      subtitle: "Commercial film · Cinematography",
      category: "cinematography",
      categoryLabel: "Cinematography",
      type: "Commercial Production",
      year: "2025",
      aspect: "wide",
      anamorphic: true,
      durationSeconds: 78,
      image: "assets/cinema-coastal.jpg",
      alt: "Widescreen twilight commercial shot of a dark coupe on a coastal mountain road",
      summary:
        "Blue-hour commercial cinematography combining low-angle road tracking with atmospheric lighting for brand storytelling.",
      gear: "2.39:1 WIDESCREEN · 4K 24FPS",
      specs: {
        Role: "Cinematographer & Director",
        Scope: "Commercial Shoots & Tracking",
        Lighting: "Twilight & Practical Headlights",
        Aspect: "2.39:1 Cinematic Scope",
        Location: "India",
      },
    },
    {
      id: "wedding-editorial-photography",
      frame: "03",
      title: "Editorial Portrait Study",
      subtitle: "Photography · Weddings & portraits",
      category: "photography",
      categoryLabel: "Photography",
      type: "Weddings & Celebrations",
      year: "2023–2026",
      aspect: "tall",
      anamorphic: false,
      durationSeconds: 0,
      image: "assets/photo-editorial.jpg",
      alt: "Expressive editorial portrait with soft key lighting and refined contrast",
      summary:
        "Timeless wedding portraiture and candid celebration coverage sculpted with natural light, clean skin tones, and editorial contrast.",
      gear: "RAW CAPTURE · PRIME OPTICS · LIGHTROOM",
      specs: {
        Role: "Photographer",
        Scope: "Weddings, Portraits & Celebrations",
        Format: "14-Bit RAW Digital Capture",
        Grading: "Lightroom Classic Custom Tone",
        Location: "Surat, Gujarat & Pan-India",
      },
    },
    {
      id: "lpu-institutional-event-edit",
      frame: "04",
      title: "Architectural & Event Spaces",
      subtitle: "Video Editing · Institutional coverage",
      category: "video-editing",
      categoryLabel: "Video Editing",
      type: "LPU Internship & Events",
      year: "2024–2025",
      aspect: "wide",
      anamorphic: false,
      durationSeconds: 105,
      image: "assets/photo-architecture.jpg",
      alt: "Architectural interior space bathed in natural sunlight rays for institutional coverage",
      summary:
        "Multi-camera event documentation and fast-turnaround highlight reels produced across institutional campus festivals and cultural programs.",
      gear: "MULTI-CAM SYNC · PREMIERE PRO · RESOLVE",
      specs: {
        Role: "Cinematographer & Video Editor",
        Background: "Internship at LPU & Freelance",
        Scope: "Events, Cultural & Campus Coverage",
        Workflow: "Multi-Cam Assembly & Audio Mix",
        Turnaround: "Rapid Event Highlight Delivery",
      },
    },
    {
      id: "fpv-indoor-outdoor-flythrough",
      frame: "05",
      title: "Atrium & Stage Flythrough",
      subtitle: "Drone & FPV · DJI Avata 2",
      category: "drone-fpv",
      categoryLabel: "Drone & FPV",
      type: "DJI Avata 2 · FPV Pilot",
      year: "2025–2026",
      aspect: "square",
      anamorphic: true,
      durationSeconds: 86,
      image: "assets/fpv-flythrough.jpg",
      alt: "Dynamic banked FPV drone view flying through an architectural atrium toward concert lights",
      summary:
        "Continuous single-take indoor and outdoor FPV drone flythroughs connecting architectural interiors, live stages, and exterior landscapes.",
      gear: "DJI AVATA 2 · GOGGLES 3 · FPV RC 3",
      specs: {
        Role: "FPV Drone Pilot",
        Aircraft: "DJI Avata 2",
        Control: "DJI FPV Remote Controller 3 / RC Motion 3",
        Monitoring: "DJI Goggles 3",
        Applications: "Indoor/Outdoor Flythroughs & Events",
      },
    },
    {
      id: "concert-aftermovie-editing",
      frame: "06",
      title: "Aftermovie & Color Suite",
      subtitle: "Video Editing · Post-production",
      category: "video-editing",
      categoryLabel: "Video Editing",
      type: "Offline Cut & Color Grade",
      year: "2024–2026",
      aspect: "wide",
      anamorphic: false,
      durationSeconds: 112,
      image: "assets/editing-suite.jpg",
      alt: "Video editing and DaVinci Resolve color grading workstation at night",
      summary:
        "Rhythmic beat-synced concert aftermovies and sharp commercial edits finished with calibrated color grading and clean sound mixing.",
      gear: "PREMIERE PRO · DAVINCI RESOLVE",
      specs: {
        Role: "Video Editor & Colorist",
        NLE: "Adobe Premiere Pro",
        Color: "DaVinci Resolve",
        Pacing: "Transient Beat-Synced Cuts",
        Deliverables: "16:9 Master & 9:16 Social Reels",
      },
    },
  ];

  const DRONE_REELS = [
    {
      id: "drone-reel-fpv-flythrough",
      frame: "FPV 01",
      title: "Indoor & Outdoor FPV Flythroughs",
      category: "drone-fpv",
      categoryLabel: "FPV Drone Cinematography",
      type: "DJI Avata 2 · Single-Take Motion",
      year: "2025–2026",
      aspect: "landscape",
      anamorphic: true,
      durationSeconds: 86,
      image: "assets/fpv-flythrough.jpg",
      alt: "FPV drone flying through illuminated modern architectural space",
      summary:
        "Fluid proximity flythroughs navigating indoor architecture, event halls, and open-air environments in continuous single takes.",
      specs: {
        Aircraft: "DJI Avata 2",
        Goggles: "DJI Goggles 3",
        Controller: "DJI FPV Remote Controller 3 / RC Motion 3",
        Services: "Cinematic Flythroughs & Indoor/Outdoor FPV",
        Resolution: "4K Stabilized Cinema Capture",
      },
    },
    {
      id: "drone-reel-automotive-landscape",
      frame: "AERIAL 02",
      title: "Automotive Tracking & Landscape Aerials",
      category: "drone-fpv",
      categoryLabel: "Aerial Cinematography",
      type: "Commercial & Travel Coverage",
      year: "2025",
      aspect: "landscape",
      anamorphic: true,
      durationSeconds: 74,
      image: "assets/cinema-coastal.jpg",
      alt: "Coastal highway automotive shot at twilight",
      summary:
        "Dynamic vehicle tracking lines, golden-hour coastal sweeps, and wide landscape reveals tailored for commercial and travel films.",
      specs: {
        Role: "Drone & FPV Pilot",
        Focus: "Automotive Tracking & Landscape",
        Control: "Smooth Gimbal & Manual FPV Paths",
        Grading: "DaVinci Resolve Film Contrast",
        UseCases: "Commercial Drone Shoots & Travel",
      },
    },
    {
      id: "drone-reel-realestate-events",
      frame: "AERIAL 03",
      title: "Real Estate, Weddings & Event Aerials",
      category: "drone-fpv",
      categoryLabel: "Aerial & Architectural",
      type: "Architecture · Weddings · Events",
      year: "2024–2026",
      aspect: "landscape",
      anamorphic: false,
      durationSeconds: 68,
      image: "assets/photo-architecture.jpg",
      alt: "Modern concrete architectural structure illuminated by afternoon sunbeams",
      summary:
        "Clean architectural establishing shots, real estate walkthroughs, grand wedding venue reveals, and live event crowd perspectives.",
      specs: {
        Role: "Aerial Cinematographer",
        Coverage: "Real Estate, Weddings & Events",
        Style: "Controlled Parallax & Reveal Moves",
        Integration: "Seamless Ground-to-Sky Cutdowns",
        Location: "Surat, Gujarat & India",
      },
    },
  ];

  const SHOWREEL_PROJECT = {
    id: "showreel-2026",
    frame: "MASTER REEL",
    title: "Sowmith Kota — Ground to Sky Showreel",
    category: "showreel",
    categoryLabel: "Showreel 2026",
    type: "Cinematography · Editing · Photography · Drone & FPV",
    year: "2023–2026",
    aspect: "landscape",
    anamorphic: true,
    durationSeconds: 108,
    image: "assets/Hero.jpeg",
    alt: "Sowmith Kota ground-to-sky showreel still",
    summary:
      "I Don't Just Capture Moments. I Create Stories. A curated showcase combining ground-level gimbal cinematography, concert energy, wedding emotion, and DJI Avata 2 FPV flythroughs.",
    specs: {
      Creator: "Sowmith Kota",
      Roles: "Cinematographer | Editor | Photographer | Drone & FPV Pilot",
      Experience: "3+ Years Freelance (Since 2023)",
      Internship: "Lovely Professional University (LPU)",
      Contact: "+91 7802914165 · Sowmithkota67@gmail.com",
    },
    chapters: [
      { label: "00:00 · Concerts & Stage", percent: 0, image: "assets/Hero.jpeg" },
      { label: "00:28 · FPV Flythroughs", percent: 26, image: "assets/fpv-flythrough.jpg" },
      { label: "00:54 · Commercial & Auto", percent: 50, image: "assets/cinema-coastal.jpg" },
      { label: "01:20 · Edit & Color Suite", percent: 74, image: "assets/editing-suite.jpg" },
    ],
  };

  /* ------------------------------------------------------------------------
     Initialize Lucide Icons Safely
     ------------------------------------------------------------------------ */
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  refreshIcons();

  /* ------------------------------------------------------------------------
     Sticky Navigation, Scroll-Spy & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function handleScrollUI() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    }

    const scrollPos = window.scrollY + 140;
    let currentId = "home";
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.startsWith("#")) {
        const target = href.replace("#", "");
        link.classList.toggle("is-active", target === currentId);
      }
    });
  }

  window.addEventListener("scroll", handleScrollUI, { passive: true });
  handleScrollUI();

  /* ------------------------------------------------------------------------
     NLE Recording Playhead Scrub & Hero Bottom Live Clock
     ------------------------------------------------------------------------ */
  const nleBands = document.querySelectorAll(".nle-timeline-band");
  const seqLiveClock = document.getElementById("seq-live-clock");

  if (seqLiveClock) {
    const updateSeqClock = () => {
      const now = new Date();
      let hrs = now.getHours();
      const suffix = hrs >= 12 ? "PM" : "AM";
      hrs = hrs % 12 || 12;
      const mins = String(now.getMinutes()).padStart(2, "0");
      const secs = String(now.getSeconds()).padStart(2, "0");
      seqLiveClock.textContent = `${String(hrs).padStart(2, "0")}:${mins}:${secs} ${suffix}`;
    };
    updateSeqClock();
    setInterval(updateSeqClock, 1000);
  }

  if (nleBands.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let cursorRatioY = 0.08;

    const updateNlePlayhead = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const combinedRatio = Math.min(0.97, Math.max(0.03, scrollRatio * 0.65 + cursorRatioY * 0.35));
      const pct = (combinedRatio * 100).toFixed(2);
      const activeIdx = combinedRatio < 0.25 ? 0 : combinedRatio > 0.75 ? 2 : 1;

      nleBands.forEach((band) => {
        const playhead = band.querySelector(".nle-playhead");
        const clips = band.querySelectorAll(".nle-clip");
        if (playhead) playhead.style.left = `${pct}%`;
        if (clips.length === 3) {
          clips.forEach((clip, idx) => clip.classList.toggle("is-active", idx === activeIdx));
        }
      });
    };

    window.addEventListener("scroll", updateNlePlayhead, { passive: true });
    window.addEventListener(
      "mousemove",
      (event) => {
        cursorRatioY = Math.min(1, Math.max(0, event.clientY / Math.max(1, window.innerHeight)));
        updateNlePlayhead();
      },
      { passive: true }
    );

    updateNlePlayhead();
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Architectural Home Menu Panel (Sequence Style)
     ------------------------------------------------------------------------ */
  const seqShell = document.getElementById("seq-menu-shell");
  const seqToggle = document.getElementById("seq-menu-toggle");
  const seqLabel = document.getElementById("seq-menu-label");
  const seqPanel = document.getElementById("seq-menu-panel");
  const seqShowreelBtn = document.getElementById("seq-open-showreel");

  function setSeqMenu(open) {
    if (!seqShell || !seqToggle || !seqPanel) return;
    seqShell.classList.toggle("is-open", open);
    document.body.classList.toggle("seq-menu-open", open);
    seqToggle.setAttribute("aria-expanded", String(open));
    seqPanel.hidden = !open;
    if (seqLabel) seqLabel.textContent = open ? "Close" : "Menu";
  }

  if (seqToggle && seqPanel) {
    seqToggle.addEventListener("click", () => {
      const isOpen = seqToggle.getAttribute("aria-expanded") === "true";
      setSeqMenu(!isOpen);
    });

    seqPanel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setSeqMenu(false));
    });

    document.addEventListener("click", (event) => {
      if (seqShell && !seqShell.contains(event.target)) {
        setSeqMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setSeqMenu(false);
    });
  }

  seqShowreelBtn?.addEventListener("click", () => {
    setSeqMenu(false);
    document.getElementById("open-showreel-btn")?.click();
  });

  /* ------------------------------------------------------------------------
     Live HUD Frame Counter, 24fps Timecode & Mouse Target Parallax
     ------------------------------------------------------------------------ */
  const hudFrameEl = document.getElementById("hud-frame");
  const hudTimeEl = document.getElementById("hud-time");
  const hudTargetEl = document.getElementById("hud-target");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pad2(num) {
    return String(Math.floor(num)).padStart(2, "0");
  }

  if ((hudFrameEl || hudTimeEl) && !prefersReducedMotion) {
    let frameCount = 47892;
    let totalSeconds = 133;
    let subFrame = 17;

    setInterval(() => {
      frameCount += 3;
      subFrame += 3;
      if (subFrame >= 24) {
        subFrame -= 24;
        totalSeconds += 1;
      }

      if (hudFrameEl) {
        hudFrameEl.textContent = String(frameCount).padStart(6, "0");
      }
      if (hudTimeEl) {
        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        hudTimeEl.textContent = `${pad2(hrs)}:${pad2(mins)}:${pad2(secs)}:${pad2(subFrame)}`;
      }
    }, 125);
  }

  if (hudTargetEl && !prefersReducedMotion) {
    document.getElementById("home")?.addEventListener("mousemove", (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      hudTargetEl.style.transform = `translate(${nx * 14}px, ${ny * 10}px)`;
    });
  }

  /* ------------------------------------------------------------------------
     Render Portfolio Grid & Filtering
     ------------------------------------------------------------------------ */
  const portfolioGrid = document.getElementById("portfolio-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  let activeFilter = "all";

  function getFilteredPortfolio(filter) {
    const list =
      filter === "all"
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === filter);
    const limitAttr = portfolioGrid?.dataset.limit;
    if (limitAttr) {
      const limit = Number(limitAttr);
      return Number.isFinite(limit) && limit > 0 ? list.slice(0, limit) : list;
    }
    return list;
  }

  function renderPortfolio(filter) {
    if (!portfolioGrid) return;
    const items = getFilteredPortfolio(filter);
    portfolioGrid.innerHTML = "";

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.dataset.aspect = item.aspect;

      const playBadge =
        item.durationSeconds > 0
          ? `<span class="work-play-circle" aria-hidden="true"><i data-lucide="play"></i></span>`
          : "";

      card.innerHTML = `
        <button type="button" class="work-card-trigger" data-project-id="${item.id}">
          <div class="work-media">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" />
            <div class="work-card-overlay">
              <div class="work-body">
                <h3 class="work-title">${item.title}</h3>
                <p class="work-subtitle">${item.subtitle}</p>
              </div>
              ${playBadge}
            </div>
          </div>
        </button>
      `;

      portfolioGrid.appendChild(card);
    });

    refreshIcons();
  }

  if (portfolioGrid) {
    renderPortfolio("all");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;
        if (selected === activeFilter) return;

        activeFilter = selected;
        filterBtns.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-selected", String(isCurrent));
        });

        renderPortfolio(activeFilter);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render Dedicated Drone & FPV Video Gallery
     ------------------------------------------------------------------------ */
  const droneGalleryGrid = document.getElementById("drone-gallery-grid");

  function renderDroneGallery() {
    if (!droneGalleryGrid) return;
    droneGalleryGrid.innerHTML = DRONE_REELS.map(
      (reel) => `
      <article class="drone-video-card">
        <button type="button" class="drone-video-trigger" data-drone-id="${reel.id}">
          <div class="drone-thumb">
            <img src="${reel.image}" alt="${reel.alt}" loading="lazy" />
            <div class="drone-play-overlay">
              <span class="drone-play-circle">
                <i data-lucide="play" aria-hidden="true"></i>
              </span>
            </div>
          </div>
          <div class="drone-card-body">
            <span class="drone-card-tag mono">[${reel.frame}] &middot; ${reel.categoryLabel.toUpperCase()}</span>
            <h3 class="drone-card-title">${reel.title}</h3>
            <p class="drone-card-sub">${reel.summary}</p>
          </div>
        </button>
      </article>`
    ).join("");

    refreshIcons();
  }

  renderDroneGallery();

  /* ------------------------------------------------------------------------
     Screening Room Modal (Portfolio, Showreel & Drone Gallery)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("screening-modal");
  const modalClose = document.getElementById("modal-close");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");
  const modalBadge = document.getElementById("modal-category-badge");
  const modalCounter = document.getElementById("modal-frame-counter");
  const modalClient = document.getElementById("modal-client");
  const modalTitle = document.getElementById("modal-title");
  const modalSynopsis = document.getElementById("modal-synopsis");
  const modalSpecs = document.getElementById("modal-specs");
  const modalImage = document.getElementById("modal-image");
  const stageViewport = document.getElementById("stage-viewport");
  const modalTc = document.getElementById("modal-tc");
  const modalAspectLabel = document.getElementById("modal-aspect-label");
  const reelPlayerBar = document.getElementById("reel-player-bar");
  const playerPlayBtn = document.getElementById("player-play-btn");
  const playerScrubber = document.getElementById("player-scrubber");
  const playerDuration = document.getElementById("player-duration");
  const modalChapters = document.getElementById("modal-chapters");
  const modalBookBtn = document.getElementById("modal-book-btn");

  let currentModalList = PORTFOLIO_ITEMS;
  let currentModalIndex = 0;
  let isShowreelMode = false;
  let reelPlaying = false;
  let reelTimer = null;
  let lastFocusedEl = null;

  function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${pad2(mins)}:${pad2(secs)}`;
  }

  function formatSMPTE(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = Math.floor(totalSeconds % 60);
    const frames = Math.floor((totalSeconds % 1) * 24);
    return `${pad2(hrs)}:${pad2(mins)}:${pad2(secs)}:${pad2(frames)}`;
  }

  function stopReelPlayback() {
    reelPlaying = false;
    clearInterval(reelTimer);
    reelTimer = null;
    stageViewport?.classList.remove("is-playing");
    if (playerPlayBtn) playerPlayBtn.innerHTML = "&#9654; PLAY";
  }

  function updateScrubberUI(item, percent) {
    const duration = item.durationSeconds || 0;
    const currentSec = (percent / 100) * duration;
    playerScrubber.value = String(percent);
    playerDuration.textContent = `${formatDuration(currentSec)} / ${formatDuration(duration)}`;
    modalTc.textContent = formatSMPTE(currentSec);

    if (item.chapters && item.chapters.length) {
      let activeChIdx = 0;
      item.chapters.forEach((ch, idx) => {
        if (percent >= ch.percent) activeChIdx = idx;
      });
      const activeCh = item.chapters[activeChIdx];
      if (activeCh && modalImage.getAttribute("src") !== activeCh.image) {
        modalImage.src = activeCh.image;
      }
      modalChapters.querySelectorAll(".modal-ch-btn").forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === activeChIdx);
      });
    }
  }

  function renderModalItem() {
    const item = currentModalList[currentModalIndex];
    stopReelPlayback();

    modalBadge.textContent = item.categoryLabel.toUpperCase();
    modalCounter.textContent = isShowreelMode
      ? "MASTER REEL"
      : `${pad2(currentModalIndex + 1)} / ${pad2(currentModalList.length)}`;

    modalPrev.hidden = isShowreelMode;
    modalNext.hidden = isShowreelMode;

    modalClient.textContent = `[${item.type.toUpperCase()} // ${item.year}]`;
    modalTitle.textContent = item.title;
    modalSynopsis.textContent = item.summary;
    modalImage.src = item.image;
    modalImage.alt = item.alt;

    stageViewport.classList.toggle("is-anamorphic", Boolean(item.anamorphic));
    modalAspectLabel.textContent = item.anamorphic ? "2.39:1 SCOPE" : "STILL / 16:9 MASTER";

    modalSpecs.innerHTML = Object.entries(item.specs)
      .map(
        ([label, val]) => `
      <div class="spec-row">
        <dt>${label.toUpperCase()}</dt>
        <dd>${val}</dd>
      </div>`
      )
      .join("");

    const isMotion = item.durationSeconds > 0;
    reelPlayerBar.hidden = !isMotion;

    if (isMotion) {
      updateScrubberUI(item, 0);
    } else {
      modalTc.textContent = `FRAME ${item.frame}`;
    }

    if (item.chapters && item.chapters.length) {
      modalChapters.hidden = false;
      modalChapters.innerHTML = item.chapters
        .map(
          (ch, idx) =>
            `<button type="button" class="modal-ch-btn ${idx === 0 ? "is-active" : ""}" data-ch-percent="${ch.percent}">${ch.label}</button>`
        )
        .join("");
    } else {
      modalChapters.hidden = true;
      modalChapters.innerHTML = "";
    }
  }

  function openScreeningModal(list, index, showreel = false) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    currentModalList = list;
    currentModalIndex = index;
    isShowreelMode = showreel;

    renderModalItem();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose?.focus();
  }

  function closeScreeningModal() {
    if (!modal || modal.hidden) return;
    stopReelPlayback();
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function stepModal(delta) {
    if (isShowreelMode) return;
    currentModalIndex = (currentModalIndex + delta + currentModalList.length) % currentModalList.length;
    renderModalItem();
  }

  portfolioGrid?.addEventListener("click", (event) => {
    const trigger = event.target.closest(".work-card-trigger");
    if (!trigger) return;
    const list = getFilteredPortfolio(activeFilter);
    const idx = list.findIndex((p) => p.id === trigger.dataset.projectId);
    if (idx !== -1) openScreeningModal(list, idx, false);
  });

  droneGalleryGrid?.addEventListener("click", (event) => {
    const trigger = event.target.closest(".drone-video-trigger");
    if (!trigger) return;
    const idx = DRONE_REELS.findIndex((r) => r.id === trigger.dataset.droneId);
    if (idx !== -1) openScreeningModal(DRONE_REELS, idx, false);
  });

  document.getElementById("open-showreel-btn")?.addEventListener("click", () => {
    openScreeningModal([SHOWREEL_PROJECT], 0, true);
  });

  playerPlayBtn?.addEventListener("click", () => {
    const item = currentModalList[currentModalIndex];
    if (!item || item.durationSeconds <= 0) return;

    if (reelPlaying) {
      stopReelPlayback();
      return;
    }

    reelPlaying = true;
    stageViewport.classList.add("is-playing");
    playerPlayBtn.innerHTML = "&#10074;&#10074; PAUSE";

    reelTimer = setInterval(() => {
      let nextVal = Number(playerScrubber.value) + 1;
      if (nextVal > 100) nextVal = 0;
      updateScrubberUI(item, nextVal);
    }, 350);
  });

  playerScrubber?.addEventListener("input", (event) => {
    const item = currentModalList[currentModalIndex];
    if (!item || item.durationSeconds <= 0) return;
    updateScrubberUI(item, Number(event.target.value));
  });

  modalChapters?.addEventListener("click", (event) => {
    const btn = event.target.closest(".modal-ch-btn");
    if (!btn) return;
    updateScrubberUI(currentModalList[currentModalIndex], Number(btn.dataset.chPercent));
  });

  modalPrev?.addEventListener("click", () => stepModal(-1));
  modalNext?.addEventListener("click", () => stepModal(1));
  modalClose?.addEventListener("click", closeScreeningModal);
  modalBookBtn?.addEventListener("click", closeScreeningModal);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeScreeningModal();
  });

  document.addEventListener("keydown", (event) => {
    if (!modal || modal.hidden) return;
    if (event.key === "Escape") closeScreeningModal();
    if (event.key === "ArrowLeft") stepModal(-1);
    if (event.key === "ArrowRight") stepModal(1);
  });

  /* ------------------------------------------------------------------------
     Copy Contact Details & Inquiry Form Validation
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg.toUpperCase();
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        if (btn.classList.contains("copy-btn")) {
          btn.textContent = "COPIED";
          setTimeout(() => {
            btn.textContent = "COPY";
          }, 2000);
        }
        showToast(`Copied ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  const bookingForm = document.getElementById("booking-form");
  const formFeedback = document.getElementById("form-feedback");
  const serviceChips = document.querySelectorAll(".select-chip");

  serviceChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-selected");
    });
  });

  if (bookingForm && formFeedback) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formFeedback.classList.remove("is-error");

      const name = document.getElementById("client-name")?.value.trim() || "";
      const contact = document.getElementById("client-contact")?.value.trim() || "";
      const brief = document.getElementById("project-brief")?.value.trim() || "";
      const selectedServices = Array.from(serviceChips)
        .filter((c) => c.classList.contains("is-selected"))
        .map((c) => c.dataset.service);

      if (!name || contact.length < 5) {
        formFeedback.classList.add("is-error");
        formFeedback.textContent = "PLEASE ENTER YOUR NAME AND EMAIL OR PHONE.";
        return;
      }

      if (selectedServices.length === 0) {
        formFeedback.classList.add("is-error");
        formFeedback.textContent = "SELECT AT LEAST ONE SERVICE FOR YOUR SHOOT OR EDIT.";
        return;
      }

      if (brief.length < 10) {
        formFeedback.classList.add("is-error");
        formFeedback.textContent = "PLEASE INCLUDE A BRIEF PROJECT DESCRIPTION OR DATES.";
        return;
      }

      formFeedback.textContent = `INQUIRY LOGGED FOR ${name.toUpperCase()} (${selectedServices.join(", ").toUpperCase()}). SOWMITH WILL RESPOND SOON.`;
      showToast("Inquiry logged — Direct: +91 7802914165");
      bookingForm.reset();
      serviceChips.forEach((chip, idx) => chip.classList.toggle("is-selected", idx === 0));
    });
  }

  /* ------------------------------------------------------------------------
     GSAP & ScrollTrigger Animations (Graceful Fallback if Offline)
     ------------------------------------------------------------------------ */
  function initGSAP() {
    if (
      !window.gsap ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const { gsap } = window;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Staggered Hero Entrance
    gsap.from(".gs-hero", {
      y: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform,opacity",
    });

    // Subtle ScrollTrigger Reveals
    if (window.ScrollTrigger) {
      document.querySelectorAll(".gs-reveal").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Drone Backdrop Subtle Parallax
      const droneBg = document.getElementById("drone-parallax-bg");
      if (droneBg) {
        gsap.to(droneBg, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: "#drone-fpv",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }
  }

  initGSAP();

  /* ------------------------------------------------------------------------
     Custom Cinema Viewfinder & Telemetry HUD Cursor (Desktop Fine Pointer)
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    dot.innerHTML = `<span class="cursor-dot-core"></span>`;

    const reticle = document.createElement("div");
    reticle.className = "cursor-reticle";
    reticle.setAttribute("aria-hidden", "true");
    reticle.innerHTML = `
      <span class="cv-corner cv-tl"></span>
      <span class="cv-corner cv-tr"></span>
      <span class="cv-corner cv-bl"></span>
      <span class="cv-corner cv-br"></span>
      <span class="cursor-reticle-label">VIEW</span>
    `;
    const labelEl = reticle.querySelector(".cursor-reticle-label");

    document.body.appendChild(reticle);
    document.body.appendChild(dot);
    document.body.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;

    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.19;
      currentY += (targetY - currentY) * 0.19;
      reticle.style.setProperty("--cx", `${currentX}px`);
      reticle.style.setProperty("--cy", `${currentY}px`);
      reticle.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    document.addEventListener(
      "mousemove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

        if (!visible) {
          visible = true;
          currentX = targetX;
          currentY = targetY;
          dot.classList.add("is-visible");
          reticle.classList.add("is-visible");
        }

        const fieldTarget = event.target.closest("input, textarea, select");
        if (fieldTarget) {
          dot.classList.add("is-hidden-field");
          reticle.classList.add("is-hidden-field");
          reticle.classList.remove("is-media", "is-hover", "is-timeline");
          dot.classList.remove("is-media");
          return;
        }
        dot.classList.remove("is-hidden-field");
        reticle.classList.remove("is-hidden-field");

        const mediaTarget = event.target.closest(
          ".work-card, .drone-video-card, #open-showreel-btn, #seq-open-showreel"
        );
        const timelineTarget = event.target.closest(".nle-timeline-band");
        const interactiveTarget = event.target.closest(
          "a, button, .filter-btn, .select-chip, .seq-tile, .seq-icon-cell"
        );

        if (mediaTarget) {
          reticle.classList.add("is-media");
          dot.classList.add("is-media");
          reticle.classList.remove("is-hover", "is-timeline");
          if (labelEl) {
            const isPlay =
              mediaTarget.id === "open-showreel-btn" ||
              mediaTarget.id === "seq-open-showreel" ||
              mediaTarget.classList.contains("drone-video-card") ||
              Boolean(mediaTarget.querySelector(".work-play-circle"));
            labelEl.textContent = isPlay ? "▶ PLAY" : "◎ VIEW";
          }
        } else if (interactiveTarget) {
          dot.classList.remove("is-media");
          reticle.classList.remove("is-media", "is-timeline");
          reticle.classList.add("is-hover");
        } else if (timelineTarget) {
          dot.classList.remove("is-media");
          reticle.classList.remove("is-media", "is-hover");
          reticle.classList.add("is-timeline");
        } else {
          dot.classList.remove("is-media");
          reticle.classList.remove("is-media", "is-hover", "is-timeline");
        }
      },
      { passive: true }
    );

    document.addEventListener("mousedown", () => {
      dot.classList.add("is-down");
      reticle.classList.add("is-down");
      reticle.classList.remove("is-shutter");
      void reticle.offsetWidth;
      reticle.classList.add("is-shutter");
    });

    document.addEventListener("mouseup", () => {
      dot.classList.remove("is-down");
      reticle.classList.remove("is-down");
    });

    document.addEventListener("mouseleave", () => {
      visible = false;
      dot.classList.remove("is-visible");
      reticle.classList.remove("is-visible");
    });
  }

  initCustomCursor();
})();
