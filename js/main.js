/* ═══════════════════════════════════════════════════════
   EchoLabs — interactions
   ═══════════════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── Navbar: solid on scroll ─────────────────────── */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu ──────────────────────────────────── */
  const burger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", () => {
    const open = burger.classList.toggle("open");
    mobileMenu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      mobileMenu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  /* ── Scroll reveal ────────────────────────────────── */
  const revealEls = document.querySelectorAll(
    ".section-head, .platform-card, .case-card, .bento-card, .story, .two-card, .api-card, .research-card, .safety-card, .blog-card, .tl-item, .cta-inner, .strip-pills"
  );
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ── TTS demo player (uses the browser speech engine) ── */
  const playBtn = document.getElementById("playBtn");
  const liveWave = document.getElementById("liveWave");
  const ttsText = document.getElementById("ttsText");
  const voiceChips = document.getElementById("voiceChips");
  const langSel = document.getElementById("langSel");

  if (playBtn && "speechSynthesis" in window) {
    let playing = false;
    let current = { name: "Aria", pitch: 1.15, rate: 1 };

    voiceChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      voiceChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("chip-active"));
      chip.classList.add("chip-active");
      current.name = chip.dataset.name;
      current.pitch = parseFloat(chip.dataset.pitch);
      current.rate = parseFloat(chip.dataset.rate);
      if (playing) speak();
    });

    function speak() {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(ttsText.innerText.trim());
      utterance.pitch = current.pitch;
      utterance.rate = current.rate;
      utterance.lang = langSel.value;
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((v) => v.lang.startsWith(langSel.value.split("-")[0]));
      if (match) utterance.voice = match;
      window.speechSynthesis.speak(utterance);
    }

    playBtn.addEventListener("click", () => {
      if (playing) {
        window.speechSynthesis.cancel();
        setPlaying(false);
      } else {
        speak();
        setPlaying(true);
      }
    });

    function setPlaying(state) {
      playing = state;
      playBtn.classList.toggle("playing", state);
      liveWave.classList.toggle("live", state);
    }

    /* stop state cleanup on utterance end */
    const endWatcher = setInterval(() => {
      if (playing && !window.speechSynthesis.speaking) setPlaying(false);
    }, 300);
    window.addEventListener("beforeunload", () => clearInterval(endWatcher));
  } else if (playBtn) {
    /* graceful fallback: just animate the waveform */
    playBtn.addEventListener("click", () => {
      const state = playBtn.classList.toggle("playing");
      liveWave.classList.toggle("live", state);
    });
  }

  /* ── Smooth anchor scrolling with fixed-header offset ── */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* ── Subtle parallax on hero background ───────────── */
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroBg.style.transform = `translateY(${y * 0.22}px)`;
        }
      },
      { passive: true }
    );
  }
})();
