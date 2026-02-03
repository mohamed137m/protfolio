// app.js — render + interactions

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

const data = window.PORTFOLIO;

function safeSetHref(el, href) {
  if (!el) return;
  el.setAttribute("href", href || "#");
}

function renderHero() {
  $("#heroLocation").textContent = data.person.location;
  $("#heroAvailability").textContent = data.person.availability;
  $("#heroHeadline").textContent = data.hero.headline;

  // quick chips
  const quick = $("#heroQuick");
  quick.innerHTML = data.hero.quickChips
    .map(
      (c) => `
      <span class="chip">
        <i class="${c.icon}"></i>
        ${c.label}
      </span>
    `
    )
    .join("");

  // stats
  const stats = $("#heroStats");
  stats.innerHTML = data.hero.stats
    .map(
      (s) => `
      <div class="stat">
        <div class="stat__label">${s.label}</div>
        <div class="stat__value">${s.value}</div>
      </div>
    `
    )
    .join("");

  // links
  const links = $("#heroLinks");
  const L = data.person.links;
  const linkItems = [
    { key: "linkedin", icon: "fa-brands fa-linkedin-in", label: "LinkedIn", url: L.linkedin },
    { key: "github", icon: "fa-brands fa-github", label: "GitHub", url: L.github },
    { key: "youtube", icon: "fa-brands fa-youtube", label: "YouTube", url: L.youtube },
    { key: "udemy", icon: "fa-solid fa-graduation-cap", label: "Udemy", url: L.udemy }
  ];

  links.innerHTML = linkItems
    .filter(x => x.url && x.url !== "#")
    .map(
      (x) => `
      <a class="socialBtn" href="${x.url}" target="_blank" rel="noreferrer">
        <i class="${x.icon}"></i>
        ${x.label}
      </a>
    `
    )
    .join("");

  // CV
  const cvBtn = $("#cvBtn");
  safeSetHref(cvBtn, data.person.cvUrl);

  // avatar
  const img = $("#avatarImg");
  const fallback = $("#avatarFallback");
  if (data.person.avatarUrl) {
    img.src = data.person.avatarUrl;
    img.onload = () => {
      img.style.display = "block";
      fallback.style.display = "none";
    };
    img.onerror = () => {
      img.style.display = "none";
      fallback.style.display = "grid";
    };
  } else {
    img.style.display = "none";
    fallback.style.display = "grid";
  }
}

function renderAbout() {
  const about = $("#aboutText");
  about.innerHTML = data.about.paragraphs.map(p => `<p>${p}</p>`).join("");

  const bullets = $("#aboutBullets");
  bullets.innerHTML = data.about.bullets.map(b => `<li>${b}</li>`).join("");

  const chips = $("#aboutChips");
  chips.innerHTML = data.about.focusAreas.map(a => `<span class="chip">${a}</span>`).join("");
}

function renderSkills() {
  const wrap = $("#skillsGrid");
  wrap.innerHTML = data.skills.map(group => `
    <div class="skillGroup glass">
      <div class="skillGroup__head">
        <div class="skillGroup__title">
          <i class="${group.icon}"></i>
          <span>${group.group}</span>
        </div>
        <div class="skillGroup__hint">${group.hint}</div>
      </div>
      <div class="skillItems">
        ${group.items.map(it => `
          <span class="skillTag">
            <i class="${it.icon}"></i>
            ${it.name}
          </span>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function renderProjects() {
  const wrap = $("#projectsGrid");
  wrap.innerHTML = data.projects.map(p => `
    <div class="projectCard glass">
      <div class="projectCard__top">
        <div>
          <div class="projectCard__title">${p.name}</div>
          <div class="muted">${p.description}</div>
        </div>
        <div class="badges">
          <span class="badge">${p.date}</span>
          ${(p.badges || []).slice(0,3).map(b => `<span class="badge">${b}</span>`).join("")}
        </div>
      </div>

      <ul class="projectCard__bullets">
        ${(p.bullets || []).map(x => `<li>${x}</li>`).join("")}
      </ul>

      <div class="projectCard__actions">
        ${(p.links || []).filter(l => l.url && l.url !== "#").map(l => `
          <a class="smallBtn" href="${l.url}" target="_blank" rel="noreferrer">
            <i class="${l.icon}"></i> ${l.label}
          </a>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function renderExperience() {
  const wrap = $("#experienceTimeline");
  wrap.innerHTML = data.experience.map(e => `
    <div class="item glass">
      <div class="item__top">
        <div>
          <div class="item__role">${e.role}</div>
          <div class="item__org">${e.org}</div>
        </div>
        <div class="item__time">${e.time}</div>
      </div>
      <div class="item__desc">${e.description}</div>
    </div>
  `).join("");
}

function renderTraining() {
  const wrap = $("#trainingGrid");
  wrap.innerHTML = data.training.map(t => `
    <div class="item glass">
      <div class="item__top">
        <div>
          <div class="item__role">${t.title}</div>
          <div class="item__org">${t.org}</div>
        </div>
        <div class="item__time">${t.time}</div>
      </div>
      <div class="item__desc">${t.description}</div>
    </div>
  `).join("");
}

function renderEducation() {
  const wrap = $("#educationGrid");
  wrap.innerHTML = data.education.map(ed => `
    <div class="item glass">
      <div class="item__top">
        <div>
          <div class="item__role">${ed.title}</div>
          <div class="item__org">${ed.org}</div>
        </div>
        <div class="item__time">${ed.time}</div>
      </div>
      <div class="item__desc">${ed.description}</div>
    </div>
  `).join("");
}

function renderContact() {
  const emailLink = $("#emailLink");
  const phoneLink = $("#phoneLink");
  const directMail = $("#directMail");

  emailLink.textContent = data.person.email;
  emailLink.href = `mailto:${data.person.email}`;

  phoneLink.textContent = data.person.phone;
  phoneLink.href = `tel:${data.person.phone}`;

  directMail.href = `mailto:${data.person.email}`;

  $("#contactLocation").textContent = `${data.person.location} • ${data.person.availability}`;
  $("#languages").textContent = `Languages: ${data.languages}`;
  $("#footerText").textContent = `© ${new Date().getFullYear()} ${data.person.fullName} — ${data.person.title}`;

  // social icons
  const social = $("#socialLinks");
  const L = data.person.links;

  const items = [
    { icon:"fa-brands fa-linkedin-in", url:L.linkedin, title:"LinkedIn" },
    { icon:"fa-brands fa-github", url:L.github, title:"GitHub" },
    { icon:"fa-brands fa-youtube", url:L.youtube, title:"YouTube" },
    { icon:"fa-solid fa-graduation-cap", url:L.udemy, title:"Udemy" }
  ];

  social.innerHTML = items
    .filter(x => x.url && x.url !== "#")
    .map(x => `
      <a href="${x.url}" target="_blank" rel="noreferrer" aria-label="${x.title}" title="${x.title}">
        <i class="${x.icon}"></i>
      </a>
    `).join("");
}

function setupForm() {
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const subject = $("#subject").value.trim();
    const message = $("#message").value.trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const link = `mailto:${data.person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = link;
  });
}

function setupReveal() {
  const els = $$(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

  els.forEach(el => io.observe(el));
}

function setupDrawer() {
  const drawer = $("#drawer");
  const burger = $("#burger");
  const close = $("#closeDrawer");
  const backdrop = $("#drawerBackdrop");
  const navLinks = $$("#navLinks a");

  // clone links
  const list = $("#drawerLinks");
  list.innerHTML = navLinks.map(a => `<a href="${a.getAttribute("href")}">${a.textContent}</a>`).join("");

  const openDrawer = () => {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  };
  const closeDrawer = () => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  };

  burger.addEventListener("click", openDrawer);
  close.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  // auto close when click
  $$("#drawerLinks a").forEach(a => {
    a.addEventListener("click", () => closeDrawer());
  });
}

function setupCopyEmail() {
  const btn = $("#copyEmailBtn");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.person.email);
      btn.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(() => (btn.innerHTML = '<i class="fa-regular fa-copy"></i>'), 900);
    } catch {
      // fallback
      window.prompt("Copy email:", data.person.email);
    }
  });
}

/* iOS-like subtle tilt (no library) */
function setupTilt() {
 if (window.matchMedia("(max-width: 980px)").matches) return;

  const cards = $$("[data-tilt]");
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  cards.forEach(card => {
    let rect = null;

    const onMove = (e) => {
      rect = rect || card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rx = clamp((0.5 - y) * 10, -8, 8);
      const ry = clamp((x - 0.5) * 12, -10, 10);

      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    };

    const reset = () => {
      rect = null;
      card.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", reset);
  });
}

function init() {
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderExperience();
  renderTraining();
  renderEducation();
  renderContact();

  setupForm();
  setupReveal();
  setupDrawer();
  setupCopyEmail();
  setupTilt();
  setupScrollPerfMode();

}

init();
function setupScrollPerfMode() {
  let t;
  window.addEventListener(
    "scroll",
    () => {
      document.body.classList.add("is-scrolling");
      clearTimeout(t);
      t = setTimeout(() => {
        document.body.classList.remove("is-scrolling");
      }, 140);
    },
    { passive: true }
  );
}
