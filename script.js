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

  // English defaults live in index.html. Each key matches a data-i18n attribute.
  const DE = {
    pageTitle: "Abhishek Arun Dixit — Simulationsingenieur und Maschinenbauingenieur",
    description: "Portfolio von Abhishek Arun Dixit, M.Sc. Computational Engineering. Schwerpunkte am DLR und an der Ruhr-Universität Bochum sind CFD, DEM-CFD-Kopplung, Wärmestrahlung, TPMS-Wärmetauscher und Multiphysik-Simulationen.",
    shareTitle: "Abhishek Arun Dixit — Simulationsingenieur",
    shareDescription: "Strömungssimulation, Wärmeübertragung, Multiphysik und numerische Modellentwicklung am DLR und an der Ruhr-Universität Bochum.",
    skip: "Zum Hauptinhalt",
    home: "Abhishek Arun Dixit – Startseite",
    navigation: "Hauptnavigation",
    navAbout: "Profil",
    navExperience: "Erfahrung",
    navProjects: "Projekte",
    navSkills: "Kenntnisse",
    navEducation: "Ausbildung",
    navContact: "Kontakt",
    language: "Sprache",
    locationLine: "M.Sc. Computational Engineering · Bochum, Deutschland",
    roleSimulation: "Simulationsingenieur",
    roleMechanical: "Maschinenbauingenieur",
    explore: "Projekte ansehen",
    getInTouch: "Kontakt aufnehmen",
    emailLink: "E-Mail an Abhishek schreiben",
    linkedinLink: "LinkedIn-Profil",
    profileCard: "Kurzprofil",
    monogram: "Monogramm AD",
    physics: "Computergestützte Physik",
    thesisGrade: "1,0",
    thesis: "Masterarbeit",
    masterGrade: "1,4",
    master: "Masternote",
    bachelorGrade: "1,1",
    bachelor: "Bachelornote",
    stack: "Sprachen",
    profileSection: "01 · Profil",
    profileTitle: "Physik, numerische Methoden und Automatisierung",
    profileBody: "Mit OpenFOAM, Ansys Fluent, Cantera, C++ und Python entwickle ich numerische Modelle, kopple Simulationen und automatisiere Berechnungsabläufe. Ich untersuche die Aerothermik neuartiger Wärmetauscher, Wechselwirkungen zwischen Fluiden und Partikeln, Wärmestrahlung und thermochemische Prozesse.",
    tpmsTitle: "Aerothermik und TPMS-Auslegung",
    tpmsBody: "Mit Python und nTopology erstelle ich parametrische Modelle von TPMS-Wärmetauschern. Für die Analyse nutze ich Ansys Fluent und eine einseitige Fluid-Struktur-Kopplung. Die Geometrie optimiere ich mit Antwortflächenmodellen in optiSLang.",
    couplingTitle: "DEM-CFD und Thermochemie",
    couplingBody: "Für die Simulation reagierender Partikelströmungen kopple ich OpenFOAM mit dem in C++ entwickelten DEM-Programm des LEAT und Cantera. Dabei achte ich auf die Erhaltung von Masse und Energie.",
    radiationTitle: "Wärmestrahlung",
    radiationBody: "Ich modelliere den Strahlungsaustausch zwischen Oberflächen in C++ und berechne mit Monte-Carlo-Raytracing (MCRT) die Sichtfaktoren zwischen Graphitkugeln in Kugelhaufenreaktoren.",
    experienceSection: "02 · Erfahrung",
    experienceTitle: "Forschung und Ingenieurpraxis",
    cottbus: "Cottbus, Deutschland",
    dlrRole: "Werkstudent – Deutsches Zentrum für Luft- und Raumfahrt (DLR)",
    dlrInstitute: "Institut für Elektrifizierte Luftfahrtantriebe",
    aerospace: "Luft- und Raumfahrt",
    dlrResearch: "Untersuchung der aerothermischen Leistungsfähigkeit von TPMS-Wärmetauschern.",
    dlrCFD: "CFD-Simulationen von TPMS-Wärmetauschern mit Ansys Fluent.",
    dlrGeometry: "Erstellung parametrischer TPMS-Geometrien mit Python-Skripten und nTopology.",
    dlrFSI: "Analyse der mechanischen Belastung durch Druck und Temperatur mit einseitig gekoppelten CFD- und FEM-Simulationen.",
    dlrOptimization: "Sensitivitätsanalysen und Designoptimierung mit datenbasierten Antwortflächenmodellen in Ansys optiSLang.",
    dlrAutomation: "Automatisierung des gesamten Ablaufs von der Geometrieerstellung in Python bis zur Simulation und Optimierung mit Ansys Fluent, Mechanical und optiSLang.",
    fsi: "Einseitige FSI",
    bochum: "Bochum, Deutschland",
    thesisRole: "Masterarbeit – Ruhr-Universität Bochum",
    leat: "Lehrstuhl für Energieanlagen und Energieprozesstechnik (LEAT)",
    thesisResult: "Note 1,0",
    thesisCode: "Implementierung von Modellen für den Strahlungsaustausch zwischen Oberflächen in C++ für LEAT-DEM.",
    thesisMCRT: "Berechnung der geometrischen Sichtfaktoren zwischen Partikeln mit Monte-Carlo-Raytracing (MCRT).",
    thesisDEM: "DEM-Simulationen von Graphitschüttungen in Kugelhaufenreaktoren zur Bestimmung der effektiven Strahlungswärmeleitfähigkeit und des zeitlichen Temperaturverlaufs einzelner Kugeln.",
    radiationModel: "Strahlungsmodellierung",
    reactors: "Kugelhaufenreaktoren",
    assistantRole: "Studentische Hilfskraft – Ruhr-Universität Bochum",
    research: "Forschung",
    assistantDEM: "Untersuchung komplexer Partikelströmungen mit gekoppelten DEM-CFD-Simulationen in OpenFOAM und der institutseigenen DEM-Software.",
    assistantThermal: "Modellierung der Wärmeübertragung und Durchführung systematischer Parameterstudien.",
    assistantCoupling: "Implementierung von 0D/1D-Modellen für die DEM-CFD-Kopplung mit C++ und Python.",
    heatTransfer: "Wärmeübertragung",
    projectSection: "03 · Ausgewählte Arbeiten",
    projectTitle: "Simulations- und Softwareprojekte",
    filterLabel: "Projekte nach Fachgebiet filtern",
    filterAll: "Alle (5)",
    filterFEM: "FEM & Mechanik",
    voronoiTitle: "Voronoi- und RDF-Analyse von Schüttungen aus nicht kugelförmigen Partikeln",
    voronoiIntro: "Mit DEM, Voronoi-Zerlegungen in Pomelo und paralleler Datenauswertung in Python habe ich den Einfluss der Partikelform auf Packungsdichte und Porosität untersucht.",
    details: "Details ansehen →",
    kilnTitle: "Radiale 1D-Simulation der Kalzinierung im Schachtofen",
    kilnIntro: "Für ein 0D/1D-CFD-DEM-Modell habe ich einen Python-Strömungslöser auf Basis von Cantera mit einem Feststoffmodell in C++ gekoppelt und die Massen- und Energieerhaltung überprüft.",
    solverTitle: "Objektorientierter 2D-FEM-Löser",
    solverIntro: "Für ebene Spannungs- und Verzerrungszustände habe ich einen 2D-FEM-Löser mit eigener Netzerzeugung und Ergebnisvisualisierung in VTK entwickelt.",
    fem2d: "2D-FEM",
    drillingTitle: "Schädigungsmechanik mit dem Johnson-Cook-Modell",
    drillingIntro: "In Abaqus habe ich die Spanbildung beim Bohren mit expliziter Zeitintegration, Massenskalierung und dem Johnson-Cook-Modell für Schädigungsbeginn und -entwicklung simuliert.",
    explicitFem: "Explizite FEM",
    crashTitle: "Parameterstudie zur Fahrzeugsicherheit am Beispiel einer Crashbox",
    crashIntro: "Mit explizit-dynamischen Simulationen und gekoppelten Plastizitäts- und Schädigungsmodellen habe ich das Beulverhalten, die Versagensmechanismen und die optimalen Materialparameter untersucht.",
    dynamics: "Explizite Dynamik",
    plasticity: "Plastizität",
    study: "Parameterstudie",
    skillsSection: "04 · Kenntnisse",
    skillsTitle: "Fachkenntnisse und Sprachen",
    optimization: "FEM & Optimierung",
    programming: "Programmierung & Visualisierung",
    meshing: "CAD & Vernetzung",
    languages: "Sprachen",
    english: "Englisch",
    fluent: "Fließend (C1)",
    german: "Deutsch",
    intermediate: "Mittelstufe (B1)",
    native: "Muttersprache",
    educationSection: "05 · Ausbildung",
    educationTitle: "Ausbildung und Referenzen",
    currentDates: "10.2023 – heute",
    rub: "Ruhr-Universität Bochum, Deutschland",
    overall: "Gesamtnote 1,4",
    thesisMark: "Masterarbeit 1,0",
    bachelorTitle: "B.E. Maschinenbau",
    mumbai: "Mumbai University, Indien",
    bachelorMark: "Note 1,1",
    diploma: "Diploma (Maschinenbau)",
    msbte: "MSBTE, Indien",
    diplomaMark: "Note 1,6",
    refsTitle: "Referenzen aus Hochschule und Forschung",
    refsNote: "Kontaktdaten auf Anfrage",
    dlrReference: "Leiter der Abteilung Komponententechnologien · DLR-Institut für Elektrifizierte Luftfahrtantriebe, Cottbus",
    rubReference: "Wissenschaftlicher Mitarbeiter · Lehrstuhl für Energieanlagen und Energieprozesstechnik (LEAT), Ruhr-Universität Bochum",
    contactSection: "06 · Kontakt",
    contactTitle: "Lassen Sie uns gemeinsam an Ihrem Projekt arbeiten",
    contactLead: "Ich freue mich über Angebote für Vollzeitstellen, Forschungskooperationen und den fachlichen Austausch zu CFD, Wärmeübertragung, Multiphysik und der Automatisierung von Simulationen.",
    email: "E-Mail",
    open: "Öffnen",
    location: "Standort",
    messageTitle: "Nachricht schreiben",
    name: "Ihr Name",
    nameHint: "Erika Mustermann",
    emailAddress: "Ihre E-Mail-Adresse",
    emailHint: "erika@example.com",
    message: "Nachricht",
    messageHint: "Ich möchte mich mit Ihnen über … austauschen.",
    compose: "E-Mail verfassen",
    mailHint: "Öffnet Ihr E-Mail-Programm mit der vorbereiteten Nachricht.",
    copyright: "© 2026 Abhishek Arun Dixit · Bochum, Deutschland",
    top: "Nach oben ↑",
    closeProject: "Projektdetails schließen",
  };

  const PROJECTS_DE = {
    voronoi: {
      title: 'Strukturanalyse von Schüttungen aus nicht kugelförmigen Partikeln mit Voronoi-Zerlegung und radialen Verteilungsfunktionen',
      summary: 'Wie beeinflusst die Partikelform die Packungsdichte, die Vernetzung der Poren und die lokale Anordnung der Partikel? Dazu habe ich DEM-Simulationen mit geometrischen Analysen der Voronoi-Zellen kombiniert.',
      bullets: [
        'In mehreren DEM-Simulationen habe ich die Partikelform variiert und ihren Einfluss auf die makroskopische Struktur der Schüttung untersucht.',
        'Mit Pomelo habe ich Voronoi-Zellen erzeugt und die Porenstruktur zwischen benachbarten Partikeln ausgewertet.',
        'Für die statistische Auswertung, die Visualisierung und die Berechnung radialer Verteilungsfunktionen (RDF) habe ich Python-Skripte entwickelt, die Daten parallel auf mehreren CPU-Kernen verarbeiten.',
      ],
      tags: ['DEM', 'Pomelo', 'Voronoi-Zerlegung', 'RDF', 'Python', 'Parallelisierung'],
    },
    calcination: {
      title: 'Radiale 1D-Simulation der Kalzinierung in einem Schachtofen mittels CFD-DEM-Kopplung',
      summary: 'Ich habe ein thermochemisches Modell entwickelt, das die Fluid- und Partikelphase koppelt und die Kalzinierung in radialer Richtung abbildet. Die Massen- und Energiebilanzen habe ich anhand von Literaturdaten überprüft.',
      bullets: [
        'Im vereinfachten 0D/1D-Modell habe ich den Zustand des Fluids mit Cantera in Python berechnet und die Feststoffphase in C++ modelliert.',
        'Für den Datenaustausch zwischen Fluid und Partikeln habe ich eine eigene Programmierschnittstelle implementiert.',
        'Ich habe Bilanzfehler in der Kopplung behoben und die Testfälle mit Messdaten und Literaturwerten validiert.',
      ],
      tags: ['Cantera', 'Python', 'C++', 'CFD-DEM-Kopplung', 'Thermochemie'],
    },
    'fem-oop': {
      title: 'Entwicklung eines objektorientierten Finite-Elemente-Programms',
      summary: 'Ich habe einen modularen 2D-FEM-Löser mit eigenen Datenstrukturen für das Berechnungsnetz und einer interaktiven Ergebnisdarstellung entwickelt.',
      bullets: [
        'Der Löser unterstützt sowohl den ebenen Spannungszustand als auch den ebenen Verzerrungszustand.',
        'Die Netzerzeugung und die zugehörigen Datenstrukturen habe ich ohne externe Rechenkerne implementiert.',
        'Mit VTK habe ich die berechneten Verschiebungs- und Spannungsfelder visualisiert und untersucht.',
      ],
      tags: ['Objektorientierte Programmierung', '2D-FEM', 'Ebene Spannungs- und Verzerrungszustände', 'VTK', 'Vernetzung'],
    },
    'johnson-cook': {
      title: 'Numerische Analyse der Schädigungsmechanik mit dem Johnson-Cook-Modell',
      summary: 'Mit expliziten Finite-Elemente-Simulationen in Abaqus habe ich die Materialschädigung, den Einfluss der Dehnrate und die Spanbildung beim Bohren untersucht.',
      bullets: [
        'Für das Bohren habe ich das Johnson-Cook-Modell für Plastizität und Schädigung in Abaqus eingesetzt.',
        'Mit explizit-dynamischen Analysen und Massenskalierung habe ich den Beginn und den Verlauf der Schädigung bis zur Spanbildung simuliert.',
        'Anschließend habe ich das thermomechanische Werkstoffverhalten bei den hohen Dehnraten der Zerspanung ausgewertet.',
      ],
      tags: ['Abaqus', 'Johnson-Cook', 'Explizite Analyse', 'Massenskalierung', 'Schädigungsmechanik'],
    },
    'crash-box': {
      title: 'Parameterstudie an einer Crashbox für Kraftfahrzeuge',
      summary: 'Ich habe Geometrie und Materialparameter einer Crashbox variiert und untersucht, wie sich diese auf die Energieaufnahme, die fortschreitende Faltenbildung und das Versagen auswirken.',
      bullets: [
        'Die Aufprallbelastung habe ich mit expliziter Zeitintegration und Materialmodellen für Plastizität und Schädigung simuliert.',
        'Durch Variation von Geometrie und Werkstoffeigenschaften habe ich die maßgeblichen Versagensmechanismen ermittelt.',
        'Ich habe Kombinationen von Materialparametern im Hinblick auf eine möglichst kontrollierte Energieaufnahme bewertet.',
      ],
      tags: ['Explizite Dynamik', 'Plastizität', 'Schädigungsmodellierung', 'Crashsicherheit', 'Parameterstudie'],
    },
  };

  const UI = {
    en: {
      light: 'Switch to light mode', dark: 'Switch to dark mode',
      openMenu: 'Open navigation menu', closeMenu: 'Close navigation menu',
      copy: 'Copy', copied: 'Copied!', failed: 'Copy failed',
      subject: 'Website inquiry from', greeting: 'Hi Abhishek,', signOff: 'Best regards,',
      opening: 'Opening your email client with the message pre-filled…',
    },
    de: {
      light: 'Zum hellen Design wechseln', dark: 'Zum dunklen Design wechseln',
      openMenu: 'Menü öffnen', closeMenu: 'Menü schließen',
      copy: 'Kopieren', copied: 'Kopiert!', failed: 'Kopieren fehlgeschlagen',
      subject: 'Kontaktanfrage von', greeting: 'Hallo Abhishek,', signOff: 'Mit freundlichen Grüßen',
      opening: 'Ihr E-Mail-Programm wird mit der vorbereiteten Nachricht geöffnet …',
    },
  };

  // Keep the controls usable even if browser storage is disabled.
  function readPreference(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function savePreference(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Session only. */ }
  }

  const root = document.documentElement;
  const switcher = document.querySelector('.language-switch');
  const languageButtons = switcher.querySelectorAll('[data-lang]');
  const themeToggle = document.getElementById('theme-toggle');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const copyBtn = document.getElementById('copy-email-btn');
  const formStatus = document.getElementById('form-status');
  let ui = UI.en;
  let copyState = 'copy';
  let activeProject = null;

  // Cache only original text or attributes. Never replace a form field or an icon.
  const translations = Array.from(document.querySelectorAll('[data-i18n]'), el => {
    const { i18n: key, i18nAttr: attr } = el.dataset;
    const en = attr ? el.getAttribute(attr) : el.textContent;
    return { el, attr, en, de: DE[key] ?? en };
  });

  function applyLanguage(lang) {
    root.lang = lang;
    ui = UI[lang];
    for (const entry of translations) {
      if (entry.attr) entry.el.setAttribute(entry.attr, entry[lang]);
      else entry.el.textContent = entry[lang];
    }
    // The two introductions contain inline emphasis in different word orders.
    document.querySelectorAll('[data-localized]').forEach(el => {
      el.hidden = el.lang !== lang;
    });
    languageButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    updateThemeLabel();
    updateMenuLabel();
    copyBtn.textContent = ui[copyState];
    if (activeProject) renderProject(activeProject);
  }

  // Keep the current card or section in view when preceding sections change height.
  function switchLanguage(lang) {
    const readingLine = Math.min(200, window.innerHeight / 2);
    const blocks = document.querySelectorAll('main section, main article, .skill-card, .languages-card, .refs-panel, .contact-form');
    let anchor;
    for (const block of blocks) {
      const { top, bottom } = block.getBoundingClientRect();
      if (top <= readingLine && bottom > readingLine) anchor = block;
    }
    const oldTop = anchor?.getBoundingClientRect().top;
    applyLanguage(lang);
    if (anchor) {
      const shift = anchor.getBoundingClientRect().top - oldTop;
      window.scrollBy({ top: shift, behavior: 'instant' });
    }
  }

  // An explicit link (e.g. ?lang=de#projects) takes priority over a saved choice.
  const urlLanguage = new URLSearchParams(location.search).get('lang');
  const linkedLanguage = urlLanguage === 'de' || urlLanguage === 'en';
  const savedLanguage = readPreference('portfolio-language');
  const initialLanguage = linkedLanguage ? urlLanguage : (savedLanguage === 'de' ? 'de' : 'en');

  languageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang !== root.lang) switchLanguage(lang);
      savePreference('portfolio-language', lang);
      const url = new URL(location.href);
      if (url.searchParams.get('lang') !== lang) {
        url.searchParams.set('lang', lang);
        try { history.replaceState(history.state, '', url); } catch { /* Local file URLs may be read-only. */ }
      }
    });
  });

  /* ------------------------------------------------------------------------
     Theme and mobile navigation
     ------------------------------------------------------------------------ */
  function updateThemeLabel() {
    const label = root.dataset.theme === 'dark' ? ui.light : ui.dark;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }

  function updateMenuLabel() {
    mobileBtn.setAttribute('aria-label', mobileNav.hidden ? ui.openMenu : ui.closeMenu);
  }

  const savedTheme = readPreference('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyLanguage(initialLanguage);
  switcher.hidden = false;

  themeToggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    updateThemeLabel();
    savePreference('theme', root.dataset.theme);
  });

  function setMenuOpen(open) {
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
    updateMenuLabel();
  }

  mobileBtn.addEventListener('click', () => setMenuOpen(mobileNav.hidden));
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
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

  function renderProject(key) {
    const data = root.lang === 'de' ? PROJECTS_DE[key] : PROJECTS[key];
    modalDate.textContent = PROJECTS[key].date;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalBullets.replaceChildren(...data.bullets.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    modalTags.replaceChildren(...data.tags.map(text => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = text;
      return tag;
    }));
  }

  function openProjectModal(key) {
    if (!PROJECTS[key] || !modal) return;
    lastFocusedEl = document.activeElement;
    activeProject = key;
    renderProject(key);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    activeProject = null;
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
  let copyTimer;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyState = 'copied';
    } catch {
      copyState = 'failed';
    }
    copyBtn.textContent = ui[copyState];
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyState = 'copy';
      copyBtn.textContent = ui.copy;
    }, 1800);
  });

  /* ------------------------------------------------------------------------
     Contact Form -> Opens pre-filled mailto link
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const message = document.getElementById('sender-message').value.trim();

    const subject = encodeURIComponent(`${ui.subject} ${name}`);
    const body = encodeURIComponent(`${ui.greeting}\n\n${message}\n\n${ui.signOff}\n${name}\n(${email})`);
    window.location.href = `mailto:abhi.dixit.work@gmail.com?subject=${subject}&body=${body}`;
    if (formStatus) {
      formStatus.textContent = ui.opening;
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
