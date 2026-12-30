// Beetle 8.0 Spotlight — Right-side floating button & glass showcase drawer
(() => {
  const SLIDES = [
    { src: "img12.jpeg", label: "E75 · Reveal", pos: "62% 55%" },
    { src: "img13.jpeg", label: "Unveiling", pos: "50% 55%" },
    { src: "img14.jpeg", label: "Full Squad", pos: "50% 45%" },
    { src: "img15.jpeg", label: "Blessing", pos: "45% 40%" },
  ];

  function getTeamInfo() {
    const teams = (typeof SITE_DATA !== "undefined" && Array.isArray(SITE_DATA.teams))
      ? SITE_DATA.teams
      : [];
    const index = teams.findIndex(t => /beetle\s*8\.0/i.test(t.name));
    const team = index >= 0 ? teams[index] : null;

    if (!team) {
      return {
        index: 0,
        year: "2026-27",
        captain: { name: "Pratheek Moras", image: "Pratheek Moras.png" },
        viceCaptain: { name: "Lakshith", image: "Lakshith.jpg" },
        subsystems: ["Rollcage", "Suspension & Steering", "Braking", "E-Powertrain & DAQ", "M-Powertrain", "Media"],
        crewCount: 25,
      };
    }

    // Compute unique member count dynamically from SITE_DATA
    const uniqueNames = new Set();
    const addName = n => { if (n) uniqueNames.add(n.trim().toLowerCase()); };
    addName(team.captain && team.captain.name);
    addName(team.viceCaptain && team.viceCaptain.name);
    const subsystems = (team.subsystems || []).map(sub => {
      addName(sub.hod);
      (sub.members || []).forEach(m => addName(m.name));
      return sub.name;
    });

    return {
      index,
      year: team.year || "2026-27",
      captain: team.captain,
      viceCaptain: team.viceCaptain,
      subsystems,
      crewCount: uniqueNames.size,
    };
  }

  function init() {
    const info = getTeamInfo();

    // Right-side compact floating toggle button
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "b8-toggle";
    toggle.setAttribute("aria-label", "Open Beetle 8.0 Spotlight");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "b8Spotlight");
    toggle.innerHTML = `
      <span class="b8-dot" aria-hidden="true"></span>
      <span class="b8-toggle-label">Beetle <span class="b8-num">8.0</span></span>
      <svg class="b8-toggle-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2L4 6l4 4"/></svg>
    `;

    // Blurred backdrop
    const backdrop = document.createElement("div");
    backdrop.className = "b8-backdrop";

    // Glass spotlight drawer
    const panel = document.createElement("aside");
    panel.id = "b8Spotlight";
    panel.className = "b8-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "b8Title");

    const leaderCard = (person, role) => {
      if (!person) return "";
      const avatar = person.image
        ? `<img class="b8-avatar" src="images/team/${person.image}" alt="${person.name}" loading="lazy">`
        : `<div class="b8-avatar" style="display:flex;align-items:center;justify-content:center;color:#00ff66;font-weight:700;">${person.name.slice(0, 2).toUpperCase()}</div>`;
      return `
        <button type="button" class="b8-leader" data-open-crew>
          ${avatar}
          <span>
            <span class="b8-leader-name">${person.name}</span>
            <span class="b8-leader-role">${role}</span>
          </span>
        </button>
      `;
    };

    panel.innerHTML = `
      <div class="b8-header">
        <div class="b8-eyebrow">
          <span class="b8-dot" aria-hidden="true"></span>
          <span>Spotlight // ${info.year}</span>
        </div>
        <button type="button" class="b8-close" aria-label="Close Beetle 8.0 Spotlight">&times;</button>
      </div>

      <div class="b8-body">
        <div class="b8-showcase" title="Click to view full size">
          <span class="b8-corner b8-corner-tl"></span>
          <span class="b8-corner b8-corner-tr"></span>
          <span class="b8-corner b8-corner-bl"></span>
          <span class="b8-corner b8-corner-br"></span>
          ${SLIDES.map((s, i) => `
            <img
              class="b8-slide${i === 0 ? " active" : ""}"
              src="images/gallery/${s.src}"
              alt="Beetle 8.0 — ${s.label}"
              style="object-position: ${s.pos}"
            >
          `).join("")}
          <div class="b8-scan" aria-hidden="true"></div>
          <div class="b8-showcase-scrim" aria-hidden="true"></div>
          <button type="button" class="b8-carousel-btn b8-prev" aria-label="Previous photo"><svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 2L3.5 6l4 4"/></svg></button>
          <button type="button" class="b8-carousel-btn b8-next" aria-label="Next photo"><svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2l4 4-4 4"/></svg></button>
          <div class="b8-showcase-meta">
            <span class="b8-slide-tag">${SLIDES[0].label}</span>
            <span class="b8-slide-count">01 / 0${SLIDES.length}</span>
          </div>
        </div>

        <div class="b8-dots" role="tablist" aria-label="Reveal photos">
          ${SLIDES.map((s, i) => `
            <button
              type="button"
              class="b8-dot-btn${i === 0 ? " active" : ""}"
              role="tab"
              aria-selected="${i === 0 ? "true" : "false"}"
              aria-label="Show ${s.label}"
            ></button>
          `).join("")}
        </div>

        <div class="b8-identity">
          <div class="b8-title-row">
            <h2 class="b8-title" id="b8Title">BEETLE <span>8.0</span></h2>
            <span class="b8-badge">E75</span>
          </div>
          <p class="b8-desc">
            Our next-generation electric all-terrain machine — designed, fabricated, and unveiled at St. Joseph Engineering College, Mangalore.
          </p>
        </div>

        <div class="b8-stats">
          <div class="b8-stat">
            <span class="b8-stat-val">E75</span>
            <span class="b8-stat-lbl">Vehicle No.</span>
          </div>
          <div class="b8-stat">
            <span class="b8-stat-val">${info.crewCount}</span>
            <span class="b8-stat-lbl">Crew</span>
          </div>
          <div class="b8-stat">
            <span class="b8-stat-val">${info.subsystems.length}</span>
            <span class="b8-stat-lbl">Systems</span>
          </div>
        </div>

        <div class="b8-section-lbl">Leadership</div>
        <div class="b8-leaders">
          ${leaderCard(info.captain, "Captain")}
          ${leaderCard(info.viceCaptain, "Vice Captain")}
        </div>

        <div class="b8-section-lbl">Subsystems</div>
        <div class="b8-chips">
          ${info.subsystems.map(name => `<span class="b8-chip">${name}</span>`).join("")}
        </div>
      </div>

      <div class="b8-footer">
        <button type="button" class="b8-btn b8-btn-primary" data-open-crew>
          Meet the Crew <span aria-hidden="true">&rarr;</span>
        </button>
        <button type="button" class="b8-btn b8-btn-ghost" data-go-gallery>
          View Gallery
        </button>
      </div>
    `;

    document.body.append(toggle, backdrop, panel);

    // Carousel state
    const slides = [...panel.querySelectorAll(".b8-slide")];
    const dots = [...panel.querySelectorAll(".b8-dot-btn")];
    const tagEl = panel.querySelector(".b8-slide-tag");
    const countEl = panel.querySelector(".b8-slide-count");
    const showcase = panel.querySelector(".b8-showcase");
    let current = 0;
    let timer = null;

    function showSlide(i) {
      current = (i + SLIDES.length) % SLIDES.length;
      slides.forEach((el, idx) => el.classList.toggle("active", idx === current));
      dots.forEach((el, idx) => {
        const active = idx === current;
        el.classList.toggle("active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
      tagEl.textContent = SLIDES[current].label;
      countEl.textContent = `${String(current + 1).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}`;
    }

    function startAuto() {
      stopAuto();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(() => showSlide(current + 1), 4500);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function openPanel() {
      panel.classList.add("open");
      backdrop.classList.add("open");
      toggle.classList.add("is-hidden");
      toggle.setAttribute("aria-expanded", "true");
      startAuto(); setTimeout(() => { if (timer && current === 0) { showSlide(1); startAuto(); } }, 1450);
      panel.querySelector(".b8-close").focus({ preventScroll: true });
    }

    function closePanel() {
      panel.classList.remove("open");
      backdrop.classList.remove("open");
      toggle.classList.remove("is-hidden");
      toggle.setAttribute("aria-expanded", "false");
      stopAuto();
    }

    // Events
    toggle.addEventListener("click", openPanel);
    backdrop.addEventListener("click", closePanel);
    panel.querySelector(".b8-close").addEventListener("click", closePanel);

    panel.querySelector(".b8-prev").addEventListener("click", e => {
      e.stopPropagation();
      showSlide(current - 1);
      startAuto();
    });
    panel.querySelector(".b8-next").addEventListener("click", e => {
      e.stopPropagation();
      showSlide(current + 1);
      startAuto();
    });
    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        showSlide(idx);
        startAuto();
      });
    });

    
    showcase.addEventListener("mouseleave", () => {
      if (panel.classList.contains("open")) startAuto();
    });

    // Click photo to open in the site's existing lightbox
    showcase.addEventListener("click", () => {
      const slide = SLIDES[current];
      if (typeof window.openLightbox === "function") {
        window.openLightbox("image", slide.src, `Beetle 8.0 — ${slide.label}`);
      }
    });

    // Open Beetle 8.0 crew popup
    panel.querySelectorAll("[data-open-crew]").forEach(btn => {
      btn.addEventListener("click", () => {
        closePanel();
        if (typeof window.openTeamModal === "function") {
          window.openTeamModal(info.index);
        } else {
          document.getElementById("teams")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Jump to gallery
    panel.querySelector("[data-go-gallery]").addEventListener("click", () => {
      closePanel();
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    });

    // Keyboard support (does not interfere with lightbox, team modal, or photo viewer)
    let nestedOverlayOpen = false;
    window.addEventListener("keydown", () => {
      nestedOverlayOpen = Boolean(
        document.getElementById("lightbox")?.classList.contains("open") ||
        document.getElementById("teamModal")?.classList.contains("open") ||
        document.querySelector(".pv.open")
      );
    }, true);

    document.addEventListener("keydown", e => {
      if (!panel.classList.contains("open") || nestedOverlayOpen) return;
      if (e.key === "Escape") closePanel();
      if (e.key === "ArrowLeft") { showSlide(current - 1); startAuto(); }
      if (e.key === "ArrowRight") { showSlide(current + 1); startAuto(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
