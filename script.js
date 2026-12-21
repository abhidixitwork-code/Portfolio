(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Project Data (for interactive detail modal)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    voronoi: {
      date: '04.2025 – 09.2025',
      title: 'Structural Analysis of Non-Spherical Particle Beds through Voronoi Tessellation and Radial Distribution Functions',
      summary:
        'Investigated how non-spherical particle morphology affects packing density, pore connectivity, and local spatial ordering using DEM simulations and Voronoi geometry.',
      bullets: [
        'Conducted multiple DEM simulations of particle beds to study particle shape influence on macroscopic bed structure.',
        'Implemented and analyzed Voronoi cells using Pomelo to examine the porous structure formed by surrounding particles.',
        'Built automated, multi-core parallelized Python post-processing scripts for statistical visualization and radial distribution function (RDF) analysis.',
      ],
      tags: ['DEM', 'Pomelo', 'Voronoi Tessellation', 'RDF', 'Python', 'Parallelization'],
    },
    calcination: {
      date: '09.2024 – 04.2025',
      title: '1D Radial Calcination Simulation on Shaft-Type Calcination Kiln through CFD-DEM Coupling',
      summary:
        'Developed a coupled fluid-particle thermochemical model capturing radial calcination behavior inside a shaft-type kiln while verifying conservation laws against literature.',
      bullets: [
        'Implemented a Cantera-based Python script to solve the fluid state alongside C++ scripting for solid-state modeling in a simplified 0D/1D radial calcination model.',
        'Engineered fluid-particle coupling through a dedicated programming interface.',
        'Debugged energy and mass conservation across the coupling loop and validated test cases against experimental and literature data.',
      ],
      tags: ['Cantera', 'Python', 'C++', 'CFD-DEM Coupling', 'Thermochemistry'],
    },
    'fem-oop': {
      date: '07.2024 – 09.2024',
      title: 'Finite-Element-Tool with Object-Oriented Programming',
      summary:
        'Built a modular 2D finite element solver from the ground up with custom mesh data structures and interactive scientific visualization.',
      bullets: [
        'Developed a custom object-oriented 2D FEM tool supporting both plane stress and plane strain formulations.',
        'Implemented mesh generation and data structures from scratch without external solver kernels.',
        'Integrated post-processing visualization using the VTK toolkit to inspect displacements and stress fields.',
      ],
      tags: ['Object-Oriented Programming', '2D FEM', 'Plane Stress / Strain', 'VTK', 'Meshing'],
    },
    'johnson-cook': {
      date: '05.2024 – 09.2024',
      title: 'Numerical Analysis of Damage Mechanics with the Johnson-Cook Model',
      summary:
        'Performed explicit finite element machining analysis in Abaqus to study material degradation, strain-rate effects, and chip formation during drilling.',
      bullets: [
        'Implemented the Johnson-Cook plasticity and damage material model in Abaqus to simulate a drilling process.',
        'Executed explicit dynamic analyses with mass scaling to accurately predict chip formation via damage initiation and evolution.',
        'Extracted insights into thermo-mechanical material behavior under high-strain-rate cutting conditions.',
      ],
      tags: ['Abaqus', 'Johnson-Cook', 'Explicit Analysis', 'Mass Scaling', 'Damage Mechanics'],
    },
    'crash-box': {
      date: '05.2024 – 09.2024',
      title: 'Parametric Study of a Crash Box for Automotive Vehicle',
      summary:
        'Analyzed energy absorption, progressive buckling, and failure behavior of an automotive crash box across varying material and geometric parameters.',
      bullets: [
        'Simulated explicit dynamic crash loading using plasticity and damage material models.',
        'Investigated multiple design and material parameters to identify dominant failure mechanisms.',
        'Evaluated optimal material parameter combinations for controlled energy absorption.',
      ],
      tags: ['Explicit Dynamics', 'Plasticity', 'Damage Modeling', 'Crashworthiness', 'Parametric Study'],
    },
  };

  /* ------------------------------------------------------------------------
     Theme Toggle (Light / Dark) with persistence
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
    }
  }

  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
    mobileBtn.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.hidden = isOpen;
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });

  /* ------------------------------------------------------------------------
     Project Filter Tabs
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectsGrid = document.getElementById('projects-grid');
  const projectCards = document.querySelectorAll('.project-card');

  projectsGrid?.setAttribute('data-active-filter', 'all');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      projectsGrid?.setAttribute('data-active-filter', filter);
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Detail Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalDate = document.getElementById('modal-date');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalBullets = document.getElementById('modal-bullets');
  const modalTags = document.getElementById('modal-tags');
  let lastFocusedEl = null;

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !modal) return;
    lastFocusedEl = document.activeElement;

    modalDate.textContent = data.date;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
    modalTags.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.project-open-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
  });

  modalClose?.addEventListener('click', closeProjectModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email-btn');
  copyBtn?.addEventListener('click', async () => {
    const value = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 1800);
    } catch {
      copyBtn.textContent = 'Copy failed';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 1800);
    }
  });

  /* ------------------------------------------------------------------------
     Contact Form -> Opens pre-filled mailto link
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const message = document.getElementById('sender-message').value.trim();

    const subject = encodeURIComponent(`Website inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Abhishek,\n\n${message}\n\nBest regards,\n${name}\n(${email})`);
    window.location.href = `mailto:abhi.dixit.work@gmail.com?subject=${subject}&body=${body}`;
    if (formStatus) {
      formStatus.textContent = 'Opening your email client with the message pre-filled…';
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Hero Canvas — Subtle CFD Streamline / Coupled Particle Field
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('flow-canvas');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999 };
    const particles = [];
    const COUNT = 48;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.25 + Math.random() * 0.45,
          r: 1.5 + Math.random() * 2,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function step(time) {
      if (!isVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      const isDark = root.getAttribute('data-theme') === 'dark';
      const lineColor = isDark ? 'rgba(74, 163, 255, 0.08)' : 'rgba(15, 92, 168, 0.075)';
      const nodeColor = isDark ? 'rgba(113, 184, 255, 0.34)' : 'rgba(15, 92, 168, 0.26)';
      const accentNode = isDark ? 'rgba(240, 149, 82, 0.4)' : 'rgba(200, 109, 45, 0.32)';

      // Draw gentle laminar streamline curves
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      for (let row = 0; row < 7; row++) {
        const baseY = (height / 8) * (row + 1);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          const wave = Math.sin(x * 0.0045 + time * 0.0005 + row * 0.8) * 16;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Update & draw subtle coupled particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += Math.sin(time * 0.0008 + p.phase + p.x * 0.006) * 0.28;

        // Subtle deflection away from cursor
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 14000 && distSq > 1) {
          const push = (1 - distSq / 14000) * 0.65;
          const dist = Math.sqrt(distSq);
          p.x += (dx / dist) * push;
          p.y += (dy / dist) * push;
        }

        if (p.x > width + 12) p.x = -12;
        if (p.y > height + 12) p.y = -12;
        if (p.y < -12) p.y = height + 12;

        // Thin neighbor link (evoking DEM / Voronoi neighborhood)
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 110) {
            ctx.strokeStyle = isDark
              ? `rgba(74, 163, 255, ${(1 - d / 110) * 0.14})`
              : `rgba(15, 92, 168, ${(1 - d / 110) * 0.12})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = i % 5 === 0 ? accentNode : nodeColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(step);
    }

    resize();
    initParticles();
    rafId = requestAnimationFrame(step);

    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });

    canvas.parentElement.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener('pointerleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    if ('IntersectionObserver' in window) {
      const visObserver = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId) rafId = requestAnimationFrame(step);
      });
      visObserver.observe(canvas.parentElement);
    }
  }
})();
