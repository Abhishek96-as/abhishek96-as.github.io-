/* =====================================================================
   Abhishek Somwanshi — Portfolio Interactivity
   Theme toggle, Certificate Lightbox, Filters, Clock, Copy & Form
   ===================================================================== */

const FEATURED_CERTS = [
  {
    issuer: 'Red Hat Academy',
    title: 'OpenStack Administration I: Core Operations',
    type: 'Official Digital Badge',
    date: 'Mar 2026',
    code: 'RH-OPENSTACK-I',
    img: 'assets/certs/redhat-openstack-badge.png',
    isBadge: true,
    verify: null,
  },
  {
    issuer: 'Red Hat',
    title: 'Red Hat System Administration II (RH134)',
    type: 'Certificate of Attendance',
    date: '15 Jul 2025',
    code: 'RH134-9.3',
    img: 'assets/certs/redhat-rh134.png',
    verify: null,
  },
  {
    issuer: 'Nasscom IT-ITeS SSC',
    title: 'Prompt Engineering & ChatGPT',
    type: 'FutureSkills Prime Certificate',
    date: '01 Nov 2026',
    code: 'Signed: Dr. Abhilasha Gaur',
    img: 'assets/certs/nasscom-prompt-engineering.png',
    verify: null,
  },
  {
    issuer: 'Edureka · Coursera',
    title: 'Software Testing & QE Specialization',
    type: '4-Course Specialization',
    date: '16 Oct 2026',
    code: 'YPMC1VYWPO6O',
    img: 'assets/certs/edureka-testing-specialization.png',
    verify: 'https://coursera.org/verify/specialization/YPMC1VYWPO6O',
  },
  {
    issuer: 'IBM · Coursera',
    title: 'Deep Learning & Reinforcement Learning',
    type: 'Verified Certificate',
    date: '02 Apr 2026',
    code: '78QP58ZB6ULT',
    img: 'assets/certs/ibm-deep-learning.png',
    verify: 'https://coursera.org/verify/78QP58ZB6ULT',
  },
  {
    issuer: 'Meta · Coursera',
    title: 'Django Web Framework',
    type: 'Verified Certificate',
    date: '04 Mar 2025',
    code: 'RPAV67XT6303',
    img: 'assets/certs/meta-django.png',
    verify: 'https://coursera.org/verify/RPAV67XT6303',
  },
  {
    issuer: 'AWS · Forage',
    title: 'Solutions Architecture Job Simulation',
    type: 'Certificate of Completion',
    date: '30 Jun 2025',
    code: 'Bp65K4qaoYme6mK5M',
    img: 'assets/certs/aws-solutions-architecture.png',
    verify: null,
  },
  {
    issuer: 'Google · Coursera',
    title: 'Agile Project Management',
    type: 'Verified Certificate',
    date: '12 Jun 2025',
    code: 'J39MUBNW1N4K',
    img: 'assets/certs/google-agile.png',
    verify: 'https://coursera.org/verify/J39MUBNW1N4K',
  },
  {
    issuer: 'Univ. at Buffalo · Coursera',
    title: 'Blockchain Specialization',
    type: '4-Course Specialization',
    date: '15 Jul 2025',
    code: 'B7NCLU0PKOEX',
    img: 'assets/certs/ub-blockchain-specialization.png',
    verify: 'https://coursera.org/verify/specialization/B7NCLU0PKOEX',
  },
  {
    issuer: 'HKUST · Coursera',
    title: 'Software Engineering Specialization',
    type: '3-Course Specialization',
    date: '04 Aug 2025',
    code: 'AXBS3ZDI6ZS7',
    img: 'assets/certs/hkust-software-engineering-specialization.png',
    verify: 'https://coursera.org/verify/specialization/AXBS3ZDI6ZS7',
  },
  {
    issuer: 'HKUST · Coursera',
    title: 'Software Design & Project Management',
    type: 'Verified Certificate',
    date: '04 Aug 2025',
    code: 'DPX51HWPMM03',
    img: 'assets/certs/hkust-software-design-pm.png',
    verify: 'https://coursera.org/verify/DPX51HWPMM03',
  },
  {
    issuer: 'Google · Coursera',
    title: 'Play It Safe: Manage Security Risks',
    type: 'Verified Certificate',
    date: '04 Aug 2025',
    code: 'D8IVE8L27YHF',
    img: 'assets/certs/google-play-it-safe.png',
    verify: 'https://coursera.org/verify/D8IVE8L27YHF',
  },
];

const ARCHIVE_CERTS = [
  // Red Hat & Cloud (6)
  { title: 'OpenStack Administration I — Core Operations', issuer: 'Red Hat Academy', date: 'Mar 2026', cat: 'cloud', badge: true },
  { title: 'RH134 — System Administration II', issuer: 'Red Hat', date: 'Jul 2025', cat: 'cloud' },
  { title: 'RH124 — System Administration I', issuer: 'Red Hat', date: 'Jul 2025', cat: 'cloud' },
  { title: 'RH104 — Linux Fundamentals', issuer: 'Red Hat', date: 'Jul 2025', cat: 'cloud' },
  { title: 'DO101 — Intro to OpenShift Applications', issuer: 'Red Hat', date: 'Jul 2025', cat: 'cloud' },
  { title: 'AD183 — App Development I: Java EE', issuer: 'Red Hat', date: 'Jun 2025', cat: 'cloud' },
  // AI & Data (4)
  { title: 'Exploratory Data Analysis', issuer: 'Nasscom FutureSkills', date: 'Nov 2026', cat: 'ai' },
  { title: 'Prompt Engineering & ChatGPT', issuer: 'Nasscom FutureSkills', date: 'Nov 2026', cat: 'ai' },
  { title: 'Deep Learning & Reinforcement Learning', issuer: 'IBM · Coursera', date: 'Apr 2026', cat: 'ai' },
  { title: 'Exploratory Data Analysis for ML', issuer: 'IBM · Coursera', date: 'Feb 2026', cat: 'ai' },
  // Testing & QA (5)
  { title: 'Software Testing & QE Specialization', issuer: 'Edureka · Coursera', date: 'Oct 2026', cat: 'qa' },
  { title: 'Unit Testing & TDD', issuer: 'Edureka · Coursera', date: 'Oct 2026', cat: 'qa' },
  { title: 'System Integration, UI & Performance Testing', issuer: 'Edureka · Coursera', date: 'Oct 2026', cat: 'qa' },
  { title: 'Debugging & Testing for Software Delivery', issuer: 'Edureka · Coursera', date: 'Oct 2026', cat: 'qa' },
  { title: 'STLC Fundamentals', issuer: 'Edureka · Coursera', date: 'Oct 2026', cat: 'qa' },
  // Web & Software Engg (8)
  { title: 'Software Engineering Specialization', issuer: 'HKUST · Coursera', date: 'Aug 2025', cat: 'web' },
  { title: 'Software Engineering: Software Design & Project Management', issuer: 'HKUST · Coursera', date: 'Aug 2025', cat: 'web' },
  { title: 'Software Engineering: Implementation & Testing', issuer: 'HKUST · Coursera', date: 'Aug 2025', cat: 'web' },
  { title: 'Software Engineering: Modeling with UML', issuer: 'HKUST · Coursera', date: 'Jun 2025', cat: 'web' },
  { title: 'Django Web Framework', issuer: 'Meta · Coursera', date: 'Mar 2025', cat: 'web' },
  { title: 'Full-Stack Django — Managing Migrations', issuer: 'Coursera Project Network', date: 'Mar 2025', cat: 'web' },
  { title: 'Solutions Architecture Job Simulation', issuer: 'AWS · Forage', date: 'Jun 2025', cat: 'web' },
  { title: 'Software Engineering Job Simulation', issuer: 'Forage', date: 'Jun 2025', cat: 'web' },
  // Agile (3)
  { title: 'Agile Project Management', issuer: 'Google · Coursera', date: 'Jun 2025', cat: 'agile' },
  { title: 'Agile with Atlassian Jira', issuer: 'Atlassian · Coursera', date: 'Jul 2025', cat: 'agile' },
  { title: 'Personal Productivity & Time Management', issuer: 'Starweaver · Coursera', date: 'Nov 2024', cat: 'agile' },
  // Blockchain & Security (9)
  { title: 'Blockchain Specialization', issuer: 'Univ. at Buffalo · Coursera', date: 'Jul 2025', cat: 'security' },
  { title: 'Smart Contracts', issuer: 'Univ. at Buffalo · Coursera', date: 'Jul 2025', cat: 'security' },
  { title: 'Decentralized Applications (Dapps)', issuer: 'Univ. at Buffalo · Coursera', date: 'Jul 2025', cat: 'security' },
  { title: 'Blockchain Platforms', issuer: 'Univ. at Buffalo · Coursera', date: 'Jul 2025', cat: 'security' },
  { title: 'Blockchain Basics', issuer: 'Univ. at Buffalo · Coursera', date: 'Jul 2025', cat: 'security' },
  { title: 'Play It Safe: Manage Security Risks', issuer: 'Google · Coursera', date: 'Aug 2025', cat: 'security' },
  { title: 'Foundations of Cybersecurity', issuer: 'Google · Coursera', date: 'Mar 2025', cat: 'security' },
  { title: 'Cybersecurity Policy Foundations', issuer: 'Infosec · Coursera', date: 'Oct 2024', cat: 'security' },
  { title: 'Operating System Foundations', issuer: 'Infosec · Coursera', date: 'Oct 2024', cat: 'security' },
];

const ARCHIVE_CATS = [
  { id: 'all', label: `All (${ARCHIVE_CERTS.length})` },
  { id: 'cloud', label: 'Red Hat & Cloud' },
  { id: 'ai', label: 'AI & Data' },
  { id: 'qa', label: 'Testing & QA' },
  { id: 'web', label: 'Web & SE' },
  { id: 'agile', label: 'Agile' },
  { id: 'security', label: 'Blockchain & Sec' },
];

const PROJECTS = [
  {
    type: 'Academic Project · Data & BI',
    cat: 'data',
    wide: true,
    title: 'Interactive Sales & Analytics Dashboard',
    desc: 'Multi-page Streamlit web dashboard enabling CSV/Excel upload, automated data cleaning, missing-value audits, dynamic KPI summary cards, interactive Plotly/Matplotlib visualizations, currency switching, and one-click CSV export.',
    highlights: [
      '0–100 Dataset Quality Score & automated 1.5×IQR outlier detection',
      'Month × Category seasonality heatmaps, trendlines & high-DPI PNG reports',
      'Smart column mapping so any custom sales CSV/Excel file works instantly',
    ],
    stack: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Plotly', 'Matplotlib', 'CSS3'],
    mockup: `
      <div class="mock-top">
        <span>sales-dashboard.app</span>
        <span class="mock-tag">Streamlit · Multi-Page</span>
      </div>
      <div class="mock-kpis">
        <div class="mock-kpi"><span>Quality</span><strong>98/100</strong></div>
        <div class="mock-kpi"><span>Charts</span><strong>Plotly</strong></div>
        <div class="mock-kpi"><span>Export</span><strong>CSV / PNG</strong></div>
      </div>
      <div class="mock-bars" aria-hidden="true">
        <i style="height:42%"></i>
        <i style="height:64%"></i>
        <i style="height:50%"></i>
        <i style="height:82%"></i>
        <i style="height:68%"></i>
        <i style="height:100%"></i>
        <i style="height:78%"></i>
        <i style="height:90%"></i>
      </div>
    `,
  },
  {
    type: 'Full-Stack Web App',
    cat: 'web',
    title: 'Teamspace — Team Operations Web App',
    desc: 'Server-backed attendance and task management web application with salted scrypt password hashing, HttpOnly database sessions, role-based access control, daily roll-call, and PostgreSQL persistence.',
    highlights: [
      'Atomic first-launch admin setup & same-origin API protection',
      'Monthly attendance registers with formula-safe CSV export',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    mockup: `
      <div class="mock-top">
        <span>teamspace · vercel</span>
        <span class="mock-tag">Full-Stack</span>
      </div>
      <div class="mock-rows">
        <div class="mock-row"><strong>Daily Roll-Call</strong><span class="ok">RBAC Active</span></div>
        <div class="mock-row"><strong>Session Auth</strong><span>scrypt · HttpOnly</span></div>
        <div class="mock-row"><strong>Persistence</strong><span>PostgreSQL</span></div>
      </div>
    `,
  },
  {
    type: 'Cross-Platform Mobile & Web App',
    cat: 'mobile',
    title: 'WorkTrack — Daily Attendance & Task App',
    desc: 'Polished 2-screen React Native + Expo app for Android, iOS, and Web featuring Admin and Employee dashboards, daily check-ins, correction audit logs, monthly summaries, and RFC-4180 CSV export.',
    highlights: [
      'Adaptive Deep Navy sidebar on desktop & bottom tabs on mobile',
      'Permanent Attendance Correction Audit Log with mandatory reasons',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage'],
    mockup: `
      <div class="mock-phone-scene">
        <div class="mock-phone" aria-hidden="true">
          <span class="mock-notch"></span>
          <div class="mock-phone-body"><b></b><s></s><u></u></div>
          <div class="mock-phone-nav"><i></i><i></i><i></i></div>
        </div>
        <div class="mock-phone-meta">
          <strong>Expo SDK 58</strong>
          <span>• Admin &amp; Employee</span>
          <span>• Audit Log</span>
          <span>• Android · iOS · Web</span>
        </div>
      </div>
    `,
  },
  {
    type: 'Mini Project · Python OOP',
    cat: 'data',
    title: 'Data Processing & API Utility Web App',
    desc: 'Modular Python OOP utility featuring DataProcessor and ApiClient classes to parse, validate, search, and summarize structured CSV/JSON datasets paired with live REST API inspection in Streamlit.',
    highlights: [
      'Clean exception handling, venv setup & PEP 8 code standards',
      'Interactive REST API explorer tab with live metric cards',
    ],
    stack: ['Python', 'OOP', 'Streamlit', 'REST APIs', 'JSON'],
    mockup: `
      <div class="mock-top">
        <span style="color:var(--success);font-weight:600">GET /api/data · 200 OK</span>
        <span class="mock-tag">OOP · REST</span>
      </div>
      <pre class="mock-code"><span class="kw">class</span> DataProcessor:
  validate()  → <span class="ok">clean_records</span>
  summarize() → metric_cards
  export()    → csv / json</pre>
    `,
  },
  {
    type: 'Personal Project · Frontend',
    cat: 'web',
    title: 'Responsive Personal Portfolio Website',
    desc: 'This portfolio — crafted with semantic HTML5, modern CSS3, vanilla JS, real HD certificate previews with lightbox zoom, Dark/Light mode toggle, downloadable resume PDF, and all verified social handles.',
    highlights: [
      'Zero build dependencies — ready for GitHub Pages or Vercel',
      'Mobile-first responsive design with keyboard-accessible modal',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Git/GitHub'],
    mockup: `
      <div class="mock-top">
        <span>abhishek-portfolio</span>
        <span class="mock-tag">Live Build</span>
      </div>
      <div class="mock-portfolio-card">
        <img src="assets/abhishek.jpg" alt="Portfolio thumbnail" />
        <div>
          <strong style="display:block;font-size:0.86rem">Abhishek Somwanshi</strong>
          <span style="font-size:0.74rem;color:var(--text-muted)">30+ Certs · Dark/Light · Resume PDF</span>
        </div>
      </div>
    `,
  },
];

// Helpers
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

// Theme toggle (persisted)
const root = document.documentElement;
const savedTheme = localStorage.getItem('as-portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  root.setAttribute('data-theme', savedTheme);
}

document.getElementById('themeToggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('as-portfolio-theme', next);
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll progress + active nav spy
const scrollProgress = document.getElementById('scrollProgress');
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navAnchors = Array.from(navLinks.querySelectorAll('a'));

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;

  let current = '';
  for (const s of sections) {
    if (window.scrollY >= s.offsetTop - 130) current = s.id;
  }
  navAnchors.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Render Featured Certificates Wall
const certWall = document.getElementById('certWall');
certWall.innerHTML = FEATURED_CERTS.map((c, idx) => `
  <button type="button" class="cert-card" data-cert-idx="${idx}" aria-label="View ${c.title} certificate">
    <div class="cert-thumb-wrap ${c.isBadge ? 'is-badge' : ''}">
      <img src="${c.img}" alt="${c.issuer} — ${c.title}" loading="lazy" />
      <span class="cert-zoom-chip">View HD ↗</span>
    </div>
    <div class="cert-info">
      <div class="cert-issuer-row">
        <span class="cert-issuer">${c.issuer}</span>
        ${c.verify ? '<span class="cert-verify-dot">Verified ✓</span>' : ''}
      </div>
      <h3>${c.title}</h3>
      <span class="cert-date">${c.type} · ${c.date}</span>
    </div>
  </button>
`).join('');

// Lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbIssuer = document.getElementById('lbIssuer');
const lbTitle = document.getElementById('lbTitle');
const lbType = document.getElementById('lbType');
const lbDate = document.getElementById('lbDate');
const lbCode = document.getElementById('lbCode');
const lbCounter = document.getElementById('lbCounter');
const lbVerify = document.getElementById('lbVerify');
let activeCertIdx = 0;

function showCert(idx) {
  activeCertIdx = (idx + FEATURED_CERTS.length) % FEATURED_CERTS.length;
  const c = FEATURED_CERTS[activeCertIdx];
  lbImg.src = c.img;
  lbImg.alt = `${c.issuer} — ${c.title}`;
  lbIssuer.textContent = c.issuer;
  lbTitle.textContent = c.title;
  lbType.textContent = c.type;
  lbDate.textContent = c.date;
  lbCode.textContent = c.code;
  lbCounter.textContent = `${activeCertIdx + 1} / ${FEATURED_CERTS.length}`;
  if (c.verify) {
    lbVerify.href = c.verify;
    lbVerify.hidden = false;
  } else {
    lbVerify.hidden = true;
  }
}

function openLightbox(idx) {
  showCert(idx);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lbClose').focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

certWall.querySelectorAll('.cert-card').forEach((btn) => {
  btn.addEventListener('click', () => openLightbox(Number(btn.dataset.certIdx)));
});
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => showCert(activeCertIdx - 1));
document.getElementById('lbNext').addEventListener('click', () => showCert(activeCertIdx + 1));

window.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showCert(activeCertIdx - 1);
  if (e.key === 'ArrowRight') showCert(activeCertIdx + 1);
});

// Archive Certificates Filter
const archiveFilters = document.getElementById('archiveFilters');
const archiveGrid = document.getElementById('archiveGrid');

archiveFilters.innerHTML = ARCHIVE_CATS.map((c, i) => `
  <button type="button" class="pill ${i === 0 ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>
`).join('');

function renderArchive(cat = 'all') {
  const list = cat === 'all' ? ARCHIVE_CERTS : ARCHIVE_CERTS.filter((x) => x.cat === cat);
  archiveGrid.innerHTML = list.map((c) => `
    <div class="archive-item">
      <div>
        <strong>${c.title}</strong>
        <span>${c.issuer}</span>
      </div>
      <span class="archive-date ${c.badge ? 'badge-highlight' : ''}">${c.badge ? 'Badge' : c.date}</span>
    </div>
  `).join('');
}
renderArchive();

archiveFilters.querySelectorAll('.pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    archiveFilters.querySelectorAll('.pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderArchive(btn.dataset.cat);
  });
});

// Projects Filter & Render
const projectsGrid = document.getElementById('projectsGrid');
function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
  projectsGrid.innerHTML = list.map((p) => `
    <article class="project-card ${filter === 'all' && p.wide ? 'wide' : ''}">
      <div class="project-preview">${p.mockup}</div>
      <div class="project-body">
        <div>
          <span class="project-type">${p.type}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <ul class="project-highlights">
            ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>
        <div class="stack-tags">
          ${p.stack.map((s) => `<span>${s}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');
}
renderProjects();

document.querySelectorAll('#projectFilters .pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#projectFilters .pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// Copy email
document.getElementById('copyEmailBtn').addEventListener('click', async () => {
  const email = 'abhishek.somwanshi24@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    showToast('Email copied: abhishek.somwanshi24@gmail.com');
  } catch {
    showToast(email);
  }
});

// Live Pune IST clock
function updateClock() {
  try {
    const t = new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    document.getElementById('puneClock').textContent = `Local time: ${t} IST`;
  } catch {}
}
updateClock();
setInterval(updateClock, 30000);

// Dynamic year
document.getElementById('year').textContent = String(new Date().getFullYear());

// Contact form (opens pre-filled email cleanly)
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const name = String(fd.get('name') || '').trim();
  const email = String(fd.get('email') || '').trim();
  const subject = String(fd.get('subject') || '').trim();
  const message = String(fd.get('message') || '').trim();

  const mailBody = `Hi Abhishek,\n\n${message}\n\n— ${name}\nReply to: ${email}`;
  const mailtoUrl = `mailto:abhishek.somwanshi24@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
  window.location.href = mailtoUrl;

  document.getElementById('formStatus').textContent = 'Opening your email app with the message pre-filled!';
  showToast('Email draft ready!');
  e.currentTarget.reset();
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}
