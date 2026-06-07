/* ============================================================
   ABDUL BAYITH A — Portfolio JavaScript
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ── 1. SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 90);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => revealObs.observe(el));


  /* ── 2. SKILL BARS (trigger on scroll into view) ── */
  const skillGrid = document.getElementById("skillsGrid");
  if (skillGrid) {
    const skillObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll(".skill-fill").forEach((bar, i) => {
          setTimeout(() => {
            bar.style.width = bar.dataset.pct + "%";
          }, i * 120);
        });
        skillObs.disconnect();
      }
    }, { threshold: 0.25 });
    skillObs.observe(skillGrid);
  }


  /* ── 3. NAV ACTIVE ON SCROLL ── */
  const sections  = document.querySelectorAll("section[id]");
  const navLinks  = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    navLinks.forEach(a => {
      const active = a.getAttribute("href") === "#" + current;
      a.classList.toggle("active", active);
    });
  }, { passive: true });


  /* ── 4. PROJECT CARD MOUSE GLOW ── */
  document.querySelectorAll(".proj-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width  * 100) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top)  / r.height * 100) + "%");
    });
  });


  /* ── 5. TYPING EFFECT on hero heading ── */
  const typingEl = document.getElementById("typingText");
  if (typingEl) {
    const words  = ["Insights", "Results", "Solutions", "Value"];
    let wIdx = 0, cIdx = 0, deleting = false;

    function type() {
      const word = words[wIdx];
      if (!deleting) {
        typingEl.textContent = word.slice(0, ++cIdx);
        if (cIdx === word.length) {
          deleting = true;
          return setTimeout(type, 1800);
        }
      } else {
        typingEl.textContent = word.slice(0, --cIdx);
        if (cIdx === 0) {
          deleting = false;
          wIdx = (wIdx + 1) % words.length;
        }
      }
      setTimeout(type, deleting ? 60 : 110);
    }
    setTimeout(type, 1400);
  }


  /* ── 6. SMOOTH NAV CLICK ── */
  navLinks.forEach(a => {
    a.addEventListener("click", e => {
      const href = a.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });


  /* ── 7. STAT COUNTER ANIMATION ── */
  const statCards = document.querySelectorAll(".stat-card");
  const statObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el   = entry.target.querySelector(".stat-num");
        if (!el || el.dataset.animated) return;
        el.dataset.animated = "1";

        const raw    = el.dataset.val || el.textContent.replace(/\D/g, "");
        const suffix = el.dataset.suffix || el.textContent.replace(/[\d]/g, "");
        const end    = parseInt(raw, 10);
        let cur = 0;
        const step  = Math.ceil(end / 40);
        const timer = setInterval(() => {
          cur = Math.min(cur + step, end);
          el.textContent = cur + suffix;
          if (cur >= end) clearInterval(timer);
        }, 35);
      }
    });
  }, { threshold: 0.4 });
  statCards.forEach(c => statObs.observe(c));


  /* ── 8. CURSOR GLOW (desktop only) ── */
  if (window.innerWidth > 900) {
    const glow = document.createElement("div");
    glow.style.cssText = `
      position:fixed;width:300px;height:300px;border-radius:50%;
      background:radial-gradient(circle,rgba(0,255,127,.06) 0%,transparent 70%);
      pointer-events:none;z-index:9998;
      transform:translate(-50%,-50%);
      transition:left .12s ease,top .12s ease;
    `;
    document.body.appendChild(glow);
    window.addEventListener("mousemove", e => {
      glow.style.left = e.clientX + "px";
      glow.style.top  = e.clientY + "px";
    }, { passive: true });
  }

});

document.addEventListener('DOMContentLoaded',()=>{
 const g=document.createElement('a');
 g.href='https://github.com/abdulbayith-prog';
 g.target='_blank';
 g.className='btn-sec';
 g.textContent='GitHub';
 const btns=document.querySelector('.hero-btns');
 if(btns) btns.appendChild(g);
});
