// ===== Portfolio case study data (20 concept builds) =====
const projects = [
  {
    name: "Ironline Builders",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-01",
    desc: "Commercial GC site built around a live project timeline and bonded-licensing proof to win bigger bids.",
    grad: "linear-gradient(135deg,#2a2f38,#0e1013)"
  },
  {
    name: "Stormguard Roofing",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-02",
    desc: "Storm-response landing page with a 1-hour callback promise and insurance-claim walkthrough.",
    grad: "linear-gradient(135deg,#3a3026,#0e1013)"
  },
  {
    name: "Maple & Mortar Co.",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-03",
    desc: "Residential remodeler portfolio using before/after sliders to showcase full home renovations.",
    grad: "linear-gradient(135deg,#2e3530,#0e1013)"
  },
  {
    name: "Apex Slate Roofing",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-04",
    desc: "Premium slate & tile roofing brand site with material-grade comparison and a 25-year warranty callout.",
    grad: "linear-gradient(135deg,#33302e,#0e1013)"
  },
  {
    name: "Granite State Construction",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-05",
    desc: "Heavy commercial builder site structured around past municipal & retail contracts as trust proof.",
    grad: "linear-gradient(135deg,#262b33,#0e1013)"
  },
  {
    name: "Redhawk Roofing Co.",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-06",
    desc: "Family-owned roofing brand site leaning on local reviews and a 3-step instant quote form.",
    grad: "linear-gradient(135deg,#37291f,#0e1013)"
  },
  {
    name: "Thornbridge Developments",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-07",
    desc: "UK new-build developer site with interactive site-plan map and phased availability tracker.",
    grad: "linear-gradient(135deg,#2b2f36,#0e1013)"
  },
  {
    name: "Crownline Roofing UK",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-08",
    desc: "UK pitched-roof specialist site with NHBC-style guarantee badges and a flat-roof vs pitched guide.",
    grad: "linear-gradient(135deg,#322d28,#0e1013)"
  },
  {
    name: "Foundry & Frame",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-09",
    desc: "Steel-frame commercial contractor site with a technical capabilities deck embedded inline.",
    grad: "linear-gradient(135deg,#272c2e,#0e1013)"
  },
  {
    name: "Coastal Edge Roofing",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-10",
    desc: "Hurricane-zone roofing brand built around wind-rating certifications and emergency tarping service.",
    grad: "linear-gradient(135deg,#1f2c33,#0e1013)"
  },
  {
    name: "Hartley Build Group",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-11",
    desc: "Design-build firm site pairing architectural renders with a transparent fixed-quote calculator.",
    grad: "linear-gradient(135deg,#2d2a35,#0e1013)"
  },
  {
    name: "Northgate Roofing",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-12",
    desc: "Cold-climate roofing site focused on ice-dam prevention content and winter emergency response.",
    grad: "linear-gradient(135deg,#262e35,#0e1013)"
  },
  {
    name: "Cobalt Construction Partners",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-13",
    desc: "Multi-trade contractor hub site with separate funnels for residential vs commercial inquiries.",
    grad: "linear-gradient(135deg,#222a33,#0e1013)"
  },
  {
    name: "Summit Ridge Roofing",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-14",
    desc: "Mountain-region roofing site with snow-load engineering proof and a drone inspection showcase.",
    grad: "linear-gradient(135deg,#2c2e26,#0e1013)"
  },
  {
    name: "Bricklane Build Co.",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-15",
    desc: "UK loft-conversion & extension specialist site with planning-permission FAQ baked into the funnel.",
    grad: "linear-gradient(135deg,#332b2b,#0e1013)"
  },
  {
    name: "Harbor Point Roofing",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-16",
    desc: "Coastal roofing brand site with salt-air material guide and a seasonal maintenance plan upsell.",
    grad: "linear-gradient(135deg,#1f2d2e,#0e1013)"
  },
  {
    name: "Drayton Civil Works",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-17",
    desc: "Civil & infrastructure contractor site structured around safety certifications and crew capacity.",
    grad: "linear-gradient(135deg,#292d2c,#0e1013)"
  },
  {
    name: "Sterling Roof Systems",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-18",
    desc: "Commercial flat-roof & membrane specialist site targeting property managers with bulk-quote tools.",
    grad: "linear-gradient(135deg,#2a2c30,#0e1013)"
  },
  {
    name: "Wrenfield Construction",
    niche: "construction",
    nicheLabel: "CONSTRUCTION",
    case: "CS-19",
    desc: "Boutique custom-home builder site leaning on long-form story pages for each completed build.",
    grad: "linear-gradient(135deg,#302c25,#0e1013)"
  },
  {
    name: "Pinnacle Roofing & Repair",
    niche: "roofing",
    nicheLabel: "ROOFING",
    case: "CS-20",
    desc: "Repair-focused roofing site optimized for emergency leak searches with same-day booking widget.",
    grad: "linear-gradient(135deg,#332626,#0e1013)"
  }
];

// ===== Render portfolio grid =====
const workGrid = document.getElementById('workGrid');

function renderProjects(filter){
  workGrid.innerHTML = '';
  const filtered = filter === 'all' ? projects : projects.filter(p => p.niche === filter);
  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'glass work-card reveal';
    card.style.transitionDelay = (Math.min(i % 6, 5) * 0.05) + 's';
    card.innerHTML = `
      <div class="work-thumb">
        <div class="work-thumb-bg" style="background:${p.grad};position:absolute;inset:0;"></div>
        <span class="work-thumb-mark">${p.name}</span>
      </div>
      <div class="work-body">
        <div class="work-meta">
          <span class="niche">${p.nicheLabel}</span>
          <span class="casenum">${p.case}</span>
        </div>
        <h4>${p.name}</h4>
        <p class="desc">${p.desc}</p>
        <span class="work-link">
          View Case Study
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </span>
      </div>
    `;
    workGrid.appendChild(card);
  });
  // re-observe new cards for reveal animation
  document.querySelectorAll('.work-card.reveal').forEach(el => revealObserver.observe(el));
  // re-bind tilt
  bindTilt();
}

// ===== Filter buttons =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// ===== Scroll reveal (IntersectionObserver) =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Nav scroll state =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if(window.scrollY > 40){ nav.classList.add('scrolled'); }
  else{ nav.classList.remove('scrolled'); }
}, { passive: true });

// ===== 3D tilt on work cards =====
function bindTilt(){
  const cards = document.querySelectorAll('.work-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

// Init
renderProjects('all');

// ===== Smooth anchor scrolling (native, eased via CSS scroll-behavior) =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if(id.length > 1){
      const target = document.querySelector(id);
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ===== Audit form submission (front-end only demo) =====
const auditForm = document.getElementById('auditForm');
const formWrap = document.getElementById('formWrap');
const formSuccess = document.getElementById('formSuccess');

auditForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Basic native validation already enforced via required attrs
  formWrap.style.display = 'none';
  formSuccess.classList.add('show');
});
