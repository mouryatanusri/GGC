/* GGC INTRO — NAVBAR APPEARS WITH HOME (NO EXTRA WAIT) */
document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("ggc-intro");
    const logo = intro?.querySelector(".intro-logo");

    const finishIntro = () => {
        document.body.classList.add("intro-finished");
        intro?.remove();
    };

    if (!intro || !logo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishIntro();
        return;
    }

    const animations = logo.getAnimations();
    if (animations.length === 0) {
        finishIntro();
        return;
    }

    logo.addEventListener("animationend", (event) => {
        if (event.animationName === "ggcFade") finishIntro();
    });
    logo.addEventListener("animationcancel", (event) => {
        if (event.animationName === "ggcFade") finishIntro();
    });
});


/* ===================================
   GGC — BUTTERY SMOOTH SCROLL
=================================== */

if (
    typeof Lenis !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    const lenis = window.lenis = new Lenis({

        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.0,
        anchors: {
            offset: -100
        }
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
}


/* GOOGLE GENESIS CLUB — LETTER REVEAL */

document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector("#home .hero-title");
    if (!title) return;

    const googleLetters = title.querySelectorAll(".google-letter");
    const genesis = title.querySelector(".genesis-title");

    let delayIndex = 0;

    // Animate the colored Google letters
    googleLetters.forEach(letter => {
        letter.classList.add("glide-letter");

        letter.style.setProperty(
            "--letter-delay",
            `${delayIndex * 90}ms`
        );

        delayIndex++;
    });

    // Split Genesis Club into individual letters
    if (genesis && !genesis.dataset.split) {
        const text = genesis.textContent.trim().replaceAll(" ", "\u00A0");
        genesis.textContent = "";

        for (const char of text) {
            const span = document.createElement("span");
            span.className = "glide-letter";
            span.textContent = char;

            span.style.setProperty(
                "--letter-delay",
                `${delayIndex * 90}ms`
            );

            genesis.appendChild(span);
            delayIndex++;
        }

        genesis.dataset.split = "true";
    }
});

/* Update the side dock as the visitor moves through the page. */
document.addEventListener("DOMContentLoaded", () => {
  const home = document.getElementById("home");
  const dock = document.getElementById("ggcSideDock");
  const footer = document.getElementById("join");
  if (!home || !dock) return;

  const links = [...dock.querySelectorAll(".dock-link[data-section]")];
  const sections = links
    .map(link => document.getElementById(link.dataset.section))
    .filter(Boolean);

  let updateQueued = false;

  function updateNavigation() {
    updateQueued = false;

    const readingLine = window.innerHeight * 0.35;
    let current = home;

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= readingLine) {
        current = section;
      }
    }

    const dockBottom = dock.getBoundingClientRect().bottom;
    const footerBoundary = dockBottom > 0 ? dockBottom + 12 : readingLine;
    const atFooter = Boolean(
      footer && footer.getBoundingClientRect().top <= footerBoundary
    );

    const showDock =
      current !== home || home.getBoundingClientRect().bottom <= 140;

    document.body.classList.toggle("ggc-dock-mode", showDock);
    document.body.classList.toggle("ggc-footer-mode", atFooter);

    for (const link of links) {
      const active = !atFooter && link.dataset.section === current.id;
      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  function queueUpdate() {
    if (updateQueued) return;
    updateQueued = true;
    requestAnimationFrame(updateNavigation);
  }

  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", queueUpdate);
  window.addEventListener("pageshow", queueUpdate);
  updateNavigation();
});
document.addEventListener("DOMContentLoaded", () => {
  const artwork = document.querySelector("#home .hero-artwork");
  if (!artwork?.querySelector(".hero-artwork-effects")) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  function playArtwork() {
    artwork.classList.remove("is-playing");
    void artwork.offsetWidth;
    artwork.classList.add("is-playing");
  }

  function startWhenVisible() {
    artwork.addEventListener("pointerenter", playArtwork);

    if (!("IntersectionObserver" in window)) {
      playArtwork();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      playArtwork();
    }, { threshold: 0.25 });

    observer.observe(artwork);
  }

  if (document.body.classList.contains("intro-finished")) {
    startWhenVisible();
  } else {
    const introObserver = new MutationObserver(() => {
      if (!document.body.classList.contains("intro-finished")) return;
      introObserver.disconnect();
      startWhenVisible();
    });

    introObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const stage = document.querySelector("#home .hero-artwork-stage");
  const monitor = stage?.querySelector(".hero-monitor-trigger");

  monitor?.addEventListener("click", () => {
    const complete = stage.classList.toggle("is-monitor-complete");
    monitor.setAttribute("aria-pressed", String(complete));
  });

});

/* About chapter wheel */
document.addEventListener("DOMContentLoaded", () => {
  const chapters = [
    {
      title: "Who We Are",
      content: [
        ["Genesis Collaboration", "Google Genesis Club is a student-led developer initiative dedicated to fostering a culture of innovation and technical excellence. As a community of aspiring engineers and tech enthusiasts, we serve as a bridge between foundational knowledge and cutting-edge industry standards."],
        ["Our Goal", "Our goal is to create a space where curiosity meets capability, empowering students to take charge of their professional journey and develop the confidence to lead in the digital age."],

      ],
    },
    {
      title: "The Foundations",
      content: [
        ["Innovation", "Pushing limits with cutting-edge tech."],
        ["Community", "A home for every developer."],
        ["Learning", "Knowledge sharing is our core."],
        ["Excellence", "Quality in every single line of code."],
      ],
    },
    {
      title: "Our Committee",
      content: [
        ["26+", "Community of dedicated members"],
        ["200+", "Students influenced & empowered"],
        ["2+", "Chapters established across our college"],
      ],
    },
    {
      title: "Our Purpose",
      content: [
        ["Skill Empowerment", "To provide students with hands-on exposure to emerging technologies and industry-standard tools through expert-led sessions."],
        ["Bridging the Gap", 'To align academic learning with practical industry requirements, ensuring members are "day-one" ready for their careers.'],
        ["Actionable Innovation", 'To transform theoretical knowledge into tangible solutions by encouraging a "build-first" mindset.'],
        ["Competitive Excellence", "To foster growth through high-stakes hackathons and challenges that test logic, creativity, and technical stamina."],
        ["Community Building", "To create a collaborative ecosystem where developers can share knowledge, find mentors, and work together on future-defining ideas."],
      ],
    },
    {
      title: "Mission & Vision",
      content: [
        ["Mission · Empowering the Minds", "To democratize access to cutting-edge technology and foster a culture of perpetual innovation within the student community."],
        ["Vision · A World Built Differently", "To lead the transformation of young developers into global tech leaders who solve complex challenges using Google's ecosystem."],
      ],
    },
  ];

  const strip = document.querySelector("#about .about-chapter-strip");
  const content = document.querySelector("#about .about-chapter-content");
  if (!strip || !content) return;

  const accents = ["#185abc", "#c5221f", "#137333", "#8a5900", "#185abc"];

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  const buttons = chapters.map((chapter, index) => {
    const button = element("button", "");
    button.type = "button";
    button.className = "about-chapter-panel";
    button.dataset.chapter = String(index + 1);
    button.style.setProperty("--chapter-accent", accents[index]);
    button.setAttribute("aria-label", chapter.title);
    button.setAttribute("aria-controls", "about-chapter-content");

    const number = element("span", String(index + 1).padStart(2, "0"));
    number.className = "about-chapter-number";
    number.setAttribute("aria-hidden", "true");

    const title = element("span", chapter.title);
    title.className = "about-chapter-label";

    button.append(number, title);
    button.addEventListener("click", () => selectChapter(index));
    strip.append(button);
    return button;
  });

  function selectChapter(index) {
    const previousChapter = buttons.findIndex(
  (button) => button.getAttribute("aria-pressed") === "true"
);
    buttons.forEach((button, position) => {
      button.setAttribute("aria-pressed", String(position === index));
    });

    const chapter = chapters[index];
    const heading = element("h3", chapter.title);
    const details = document.createElement("div");
    details.className = "about-chapter-details";

    for (const [title, copy] of chapter.content) {
      const item = document.createElement("div");
      item.append(element("h4", title));
      if (copy) item.append(element("p", copy));
      details.append(item);
    }

    content.style.setProperty("--chapter-accent", accents[index]);
    content.replaceChildren(heading, details);
    if (
  previousChapter !== -1 &&
  previousChapter !== index &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const offset = index > previousChapter ? 14 : -14;

  for (const part of [heading, details]) {
    part.animate(
      [
        { transform: `translateX(${offset}px)`, opacity: 0.65 },
        { transform: "translateX(0)", opacity: 1 },
      ],
      {
        duration: 360,
        easing: "cubic-bezier(.25, 1, .35, 1)",
      }
    );
  }
}
  }
function moveChapter(direction) {
  const current = buttons.findIndex(
    button => button.getAttribute("aria-pressed") === "true"
  );

  if (current < 0 || buttons.length < 2) return;

  const next = (current + direction + buttons.length) % buttons.length;
  selectChapter(next);
}

document.querySelector("#about .about-chapter-prev")
  ?.addEventListener("click", () => moveChapter(-1));

document.querySelector("#about .about-chapter-next")
  ?.addEventListener("click", () => moveChapter(1));
  selectChapter(0);
});

document.addEventListener("DOMContentLoaded", () => {
  const panel = document.querySelector(
    '#about .about-chapter-panel[data-chapter="1"]'
  );
  if (!panel) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const width = 1672;
  const height = 941;

  const artwork = new Image();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.className = "who-we-are-motion";
  canvas.setAttribute("aria-hidden", "true");

  const ctx = canvas.getContext("2d");
  const source = document.createElement("canvas");
  source.width = width;
  source.height = height;
  const sourceCtx = source.getContext("2d");
  if (!ctx || !sourceCtx) return;

  let original;
  let frame = null;
  let previousFrame = -Infinity;

  // Coordinates match the transparent illustration with the GGC laptop logo.
  const people = [
    { head: [546, 299, 109, 91], eyes: [[575, 293], [615, 305]] },
    { head: [819, 394, 119, 123], eyes: [[815, 405], [865, 411]], pivot: [814, 493] },
    { head: [1074, 235, 132, 124], eyes: [[1047, 271], [1095, 250]], pivot: [1122, 310] },
  ];

  function influence(x, y, cx, cy, rx, ry) {
    const distance = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    return Math.max(0, 1 - distance) ** 2;
  }

  // A quick movement followed by a short rest.
  function pulse(time, period, duration, offset = 0) {
    const phase = (time + offset) % period;
    return phase < duration ? Math.sin(Math.PI * phase / duration) : 0;
  }

  // Redraw a small patch from the original art with feathered edges.
  function patch(cx, cy, rx, ry, mapPixel) {
    const left = Math.max(0, Math.floor(cx - rx));
    const top = Math.max(0, Math.floor(cy - ry));
    const right = Math.min(width, Math.ceil(cx + rx));
    const bottom = Math.min(height, Math.ceil(cy + ry));
    const patchWidth = right - left;
    const patchHeight = bottom - top;
    const pixels = ctx.createImageData(patchWidth, patchHeight);

    let target = 0;
    for (let y = top; y < bottom; y++) {
      for (let x = left; x < right; x++) {
        const [sx, sy] = mapPixel(x, y);
        const ix = Math.max(0, Math.min(width - 1, Math.round(sx)));
        const iy = Math.max(0, Math.min(height - 1, Math.round(sy)));
        const sample = (iy * width + ix) * 4;

        pixels.data[target++] = original[sample];
        pixels.data[target++] = original[sample + 1];
        pixels.data[target++] = original[sample + 2];
        pixels.data[target++] = original[sample + 3];
      }
    }

    ctx.putImageData(pixels, left, top);
  }

  function drawHead(person, index, time) {
    const [cx, cy, rx, ry] = person.head;
    const blink = pulse(time, 1.7, 0.2, index * 0.48);
    const nod = person.pivot
      ? pulse(time, 2.2, 0.65, index * 0.51) * 0.055
      : 0;
    const speech = index === 0 && time % 1.8 < 1.05
      ? (1 + Math.sin(time * 35)) / 2
      : 0;

    if (!blink && !nod && !speech) return;

    patch(cx, cy, rx, ry, (x, y) => {
      let sx = x;
      let sy = y;

      if (nod) {
        const [px, py] = person.pivot;
        const angle = -nod * influence(x, y, cx, cy, rx, ry);
        sx = px + (x - px) * Math.cos(angle) - (y - py) * Math.sin(angle);
        sy = py + (x - px) * Math.sin(angle) + (y - py) * Math.cos(angle);
      }

      for (const [ex, ey] of person.eyes) {
        sy += (sy - ey) * blink * 3 *
          influence(sx, sy, ex, ey, 10, 13);
      }

      if (speech) {
        sy -= speech * 3.5 * influence(sx, sy, 574, 339, 24, 14);
      }

      return [sx, sy];
    });
  }

  function drawSteam(time) {
    ctx.save();
    ctx.strokeStyle = "#7a8696";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";

    for (let i = 0; i < 3; i++) {
      const progress = (time / 1.55 + i / 3) % 1;
      const x = 1322 + (i - 1) * 12 + Math.sin(progress * Math.PI * 2) * 5;
      const y = 682 - progress * 60;

      ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x - 10, y - 9, x + 10, y - 16, x + 2, y - 26);
      ctx.stroke();
    }

    ctx.restore();
  }

  function render(now) {
    const time = now / 1000;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(source, 0, 0);

    const typing = pulse(time, 0.38, 0.22) * 4;
    patch(775, 726, 47, 43, (x, y) => [
      x,
      y - typing * influence(x, y, 775, 726, 47, 43),
    ]);

    const gesture = pulse(time, 1.8, 0.85) * 5;
    patch(622, 551, 88, 45, (x, y) => [
      x + gesture * 0.5 * influence(x, y, 622, 551, 88, 45),
      y - gesture * influence(x, y, 622, 551, 88, 45),
    ]);

    people.forEach((person, index) => drawHead(person, index, time));
    drawSteam(time);
  }

  let panelVisible = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { panelVisible = entries[0].isIntersecting; syncAnimation(); }).observe(panel);
  } else panelVisible = true;

  function shouldPlay() {
    return panelVisible && original &&
      panel.getAttribute("aria-pressed") === "true" &&
      !reducedMotion.matches &&
      !document.hidden;
  }

  function animate(now) {
    frame = null;
    if (!shouldPlay()) return;

    if (now - previousFrame >= 1000 / 24) {
      render(now);
      previousFrame = now;
    }

    frame = requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (shouldPlay()) {
      if (frame === null) {
        render(performance.now());
        panel.classList.add("has-chapter-motion");
        frame = requestAnimationFrame(animate);
      }
    } else {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      panel.classList.remove("has-chapter-motion");
    }
  }

  artwork.addEventListener("load", () => {
    sourceCtx.drawImage(artwork, 0, 0, width, height);

    try {
      original = sourceCtx.getImageData(0, 0, width, height).data;
    } catch {
      return; // Keep the static PNG if pixel access is unavailable.
    }

    panel.prepend(canvas);
    syncAnimation();
  });

  new MutationObserver(syncAnimation).observe(panel, {
    attributes: true,
    attributeFilter: ["aria-pressed"],
  });
  reducedMotion.addEventListener("change", syncAnimation);
  document.addEventListener("visibilitychange", syncAnimation);

  artwork.src = "assets/who-we-are.png";
});
document.addEventListener("DOMContentLoaded", () => {
  const chapterEffects = {
    // 02 · The Foundations — bulb, blue wire, puzzle, checkmark
    2: `
      <circle class="chapter-glow" cx="388" cy="395" r="43"
              fill="#ffce45"/>

      <path class="chapter-signal" pathLength="100"
            d="M234 520 C232 419 316 406 330 478"
            stroke="#b9dbff" style="--delay: -.25s"/>

      <path class="chapter-spark" fill="none"
            d="M699 351 L701 392 M653 369 L678 403 M740 373 L725 405"
            stroke="#ea4335" style="--delay: -.65s"/>

      <path class="chapter-signal" pathLength="100"
            d="M1348 624 L1376 648 L1444 578"
            stroke="#b6ffd2" style="--delay: -.9s"/>
    `,

    // 03 · Our Committee — calendar, org chart, blue tab, lanyard
    3: `
      <path class="chapter-glow"
            d="M515 520 L559 512 L571 555 L527 566 Z"
            fill="#b7dbff"/>

      <path class="chapter-signal" pathLength="100"
            d="M935 368 L922 416 L1023 420 L1017 453"
            stroke="#4285f4" style="--delay: -.25s"/>

      <path class="chapter-glow"
            d="M1176 301 Q1220 286 1252 302 L1244 339
               Q1211 329 1168 346 Z"
            fill="#a8d8ff" style="--delay: -.6s"/>

      <path class="chapter-signal" pathLength="100"
            d="M1027 605 Q1125 571 1227 551 Q1359 511 1436 547"
            stroke="#ffd2cd" style="--delay: -.85s"/>
    `,

    // 04 · Our Purpose — star, orbit, telescope lens, bookmark
    4: `
      <path class="chapter-spark"
            d="M1144 147 Q1149 171 1172 177
               Q1149 184 1144 207 Q1138 185 1115 177
               Q1138 172 1144 147 Z"
            fill="#ffe69d" stroke="#fbbc05"/>

      <path class="chapter-signal" pathLength="100"
            d="M328 530 C570 338 827 207 1096 179"
            stroke="#aee9b9" style="--delay: -.3s"/>

      <ellipse class="chapter-glow" cx="1357" cy="280" rx="15" ry="26"
               transform="rotate(-28 1357 280)"
               fill="#c5dbff" style="--delay: -.65s"/>

      <path class="chapter-signal" pathLength="100"
            d="M888 674 L917 754 L927 736 L945 746"
            stroke="#a1ccff" style="--delay: -.95s"/>
    `,

    // 05 · Mission & Vision — LED, red wire, notebook, target
    5: `
      <circle class="chapter-glow" cx="433" cy="352" r="45"
              fill="#ffce45"/>

      <path class="chapter-signal" pathLength="100"
            d="M482 470 C474 360 573 341 591 492"
            stroke="#ffc0b6" style="--delay: -.2s"/>

      <circle class="chapter-glow" cx="1258" cy="244" r="24"
              fill="#fbbc05" style="--delay: -.55s"/>

      <circle class="chapter-ripple" cx="1078" cy="710" r="26"
              fill="none" stroke="#34a853" style="--delay: -.8s"/>
    `
  };

  for (const [chapter, drawing] of Object.entries(chapterEffects)) {
    const panel = document.querySelector(
      `#about .about-chapter-panel[data-chapter="${chapter}"]`
    );

    if (!panel || panel.querySelector(".chapter-art-effects")) continue;

    const overlay = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );
    overlay.setAttribute("class", "chapter-art-effects");
    overlay.setAttribute("viewBox", "0 0 1672 941");
    overlay.setAttribute("preserveAspectRatio", "xMidYMid slice");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = drawing;
    panel.prepend(overlay);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".ggc-events");
  const carousel = section?.querySelector(".ggc-carousel");
  const stage = section?.querySelector(".ggc-carousel-stage");


if (!carousel || !stage) return;

  const empty = section.querySelector(".ggc-events-empty");
const filters = [...section.querySelectorAll("[data-event-filter]")];

const events = [
    {
      title: "Prompt Engineering with Gemini",
      category: "Masterclass",
      date: "22 September 2025",
      venue: "Data Science Lab",
      description: "A hands-on introduction to writing and refining prompts with Gemini. The workshop covered role prompting, step-by-step reasoning, and formatting outputs. Students practiced improving responses through iterative prompting.",
      extra: [["Registration", "Free"], ["Certificates", "E-certificates offered"]],
      image: "assets/gemini-workshop.png",
      instagram: "https://www.instagram.com/reel/DPJLCefEhqh/",
      colors: ["#185abc", "#e8f0fe", "#adc9fc"]
    },
    {
      title: "Machine Learning Essentials",
      category: "Technical Session",
      date: "15 December 2025",
      venue: "Data Science Lab",
      description: "An introductory workshop on machine learning theory and practical implementation. It covered exploratory data analysis, supervised and unsupervised models, evaluation, and deployment, with hands-on practice.",
      extra: [["Certificates", "Offered"]],
      image: "assets/machine-learning.png",
      instagram: "https://www.instagram.com/reel/DTx3LFxksl4/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      colors: ["#c5221f", "#fce8e6", "#f3b3ae"]
    },
    {
      title: "SOC Operations Workshop",
      category: "Workshop",
      date: "27 August 2026",
      venue: "Data Science Lab",
      description: "A student skills workshop introducing Security Operations Center work. Participants explored cybersecurity careers through SOC job simulations, security alert investigations, and demonstrations of security tools.",
      extra: [["Speakers", "Kaushik Srinivasan and Siva Sagar"]],
      image: "assets/soc-workshop.png",
      instagram: "https://www.instagram.com/p/DfoUJ85krwi/",
      colors: ["#137333", "#e6f4ea", "#a8dab5"]
    },
    {
      title: "Thinkathon 9.0",
      featured: true,
      category: "Ideathon",
      date: "6 March 2026",
      venue: "HITS Campus",
      description: "An international-level ideathon bringing together creative minds from different institutions to innovate, ideate and inspire. Featuring a ₹1 lakh prize pool and internship opportunities for top participants, the event encouraged teams to develop impactful ideas through collaboration and creative problem-solving.",
      extra: [
        ["Advertised prize pool", "₹1 lakh"],
        ["Opportunities", "Internship opportunities for top participants"]
      ],
      image: "assets/thinkathon.png",
      instagram: "https://www.instagram.com/p/DUyPk7KEhKP/?utm_source=ig_web_copy_link",
      colors: ["#805500", "#fef3d3", "#edc96b"]
    }
  ];

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  /* =====================================
     GGC — STACKED EVENT CAROUSEL
  ===================================== */

  // Sort events from oldest to newest.
  const months = [
      "January", "February", "March", "April",
      "May", "June", "July", "August",
      "September", "October", "November", "December"
  ];

  function eventTimestamp(date) {
      const [day, month, year] = date.split(" ");

      return Date.UTC(
          Number(year),
          months.indexOf(month),
          Number(day)
      );
  }

  events.sort((a, b) =>
    eventTimestamp(a.date) - eventTimestamp(b.date)
);

  const dotsContainer = carousel.querySelector(
      ".ggc-carousel-dots"
  );

  const prevButton = carousel.querySelector(
      ".ggc-carousel-prev"
  );

  const nextButton = carousel.querySelector(
      ".ggc-carousel-next"
  );

  const pauseButton = carousel.querySelector(
      ".ggc-carousel-pause"
  );

  const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
  );

  let activeIndex = 0;
  let autoTimer = null;
  let paused = reducedMotion.matches;
  let hovering = false;
  let focused = false;
  let visible = false;
  let touchStartX = 0;
  let touchStartY = 0;

  const cards = [];
  const dots = [];

  let selectedStatus = "upcoming";
  let selectedYear = "2026";
  let selectedCategory = "all";
  let filteredEvents = [];

  function renderEventCards() {
      stage.replaceChildren();
      dotsContainer.replaceChildren();
      cards.length = 0;
      dots.length = 0;


  filteredEvents.forEach((event, index) => {

      const card = element(
          "article", "", "ggc-stack-card"
      );

      card.style.setProperty(
          "--stack-accent", event.colors[0]
      );

      card.style.setProperty(
          "--stack-tint", event.colors[1]
      );

      const category = element(
          "span",
          event.category,
          "ggc-stack-category"
      );

      const summary = element("p", "", "ggc-stack-summary");
const highlights = /(Gemini|role prompting|iterative prompting|machine learning|exploratory data analysis|supervised and unsupervised models|deployment|cybersecurity careers|SOC job simulations|security alert investigations|international-level ideathon|₹1 lakh prize pool|internship opportunities|creative problem-solving|teams of three to five)/gi;      let last = 0;
      for (const match of event.description.matchAll(highlights)) {
          summary.append(document.createTextNode(event.description.slice(last, match.index)));
          summary.append(element("mark", match[0], "ggc-stack-highlight"));
          last = match.index + match[0].length;
      }
      summary.append(document.createTextNode(event.description.slice(last)));

      const title = element(
          "h3",
          event.title,
          "ggc-stack-title"
      );

      const bottom = element(
          "div", "", "ggc-stack-bottom"
      );

      const plus = element("a", "", "ggc-stack-plus");

plus.href = event.instagram;
plus.target = "_blank";
plus.rel = "noopener noreferrer";

plus.setAttribute(
    "aria-label",
    `View ${event.title} on Instagram`
);

plus.title = "View on Instagram";

plus.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="25"
         height="25"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.8"
         stroke-linecap="round"
         stroke-linejoin="round">

        <rect x="3" y="3" width="18"
              height="18" rx="5"/>

        <circle cx="12" cy="12" r="4"/>

        <circle cx="17.5" cy="6.5" r="1"
                fill="currentColor"
                stroke="none"/>

    </svg>
`;

plus.addEventListener("click", (e) => {
    e.stopPropagation();
});

      const date = element("span", "", "ggc-stack-date");

date.innerHTML = `
    <svg width="18" height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="3"/>
        <path d="M16 3v4M8 3v4M3 10h18"/>
    </svg>
`;

date.append(document.createTextNode(event.date));

bottom.append(date, plus);

card.append(
    title,
    category,
    summary,
    bottom
);

      // Click a side card to bring it forward.

      card.addEventListener("click", () => {

          if (activeIndex !== index) {
              selectEvent(index);
          }

      });

      stage.append(card);
      cards.push(card);

      // Create pagination dot.

      const dot = element(
          "button", "", "ggc-carousel-dot"
      );

      dot.type = "button";
      dot.style.setProperty("--event-dot-color", event.featured ? "#fbbc04" : event.colors[0] === "#185abc" ? "#4285f4" : event.colors[0] === "#c5221f" ? "#ea4335" : "#34a853");

      dot.setAttribute(
          "aria-label",
          `Show ${event.title}`
      );

      dot.addEventListener("click", () => {
          selectEvent(index);
      });

      dotsContainer.append(dot);
      dots.push(dot);

  });

  }

  // Update card positions.

  function updateCarousel() {

      const total = cards.length;
      if (selectedYear !== "all") {
          cards.forEach(card => {
              card.dataset.position = "grid";
              card.setAttribute("aria-hidden", "false");
              card.querySelector(".ggc-stack-plus").tabIndex = 0;
          });
          return;
      }

      cards.forEach((card, index) => {

          const distance =
              (index - activeIndex + total) % total;

          let position = "hidden";

          if (distance === 0) {
              position = "active";
          } else if (distance === 1) {
              position = "right";
          } else if (distance === total - 1) {
              position = "left";
          }

          card.dataset.position = position;

          card.setAttribute(
              "aria-hidden",
              String(position !== "active")
          );

          card.querySelector(
              ".ggc-stack-plus"
          ).tabIndex = position === "active" ? 0 : -1;

      });

      dots.forEach((dot, index) => {

          dot.setAttribute(
              "aria-current",
              String(index === activeIndex)
          );

      });

  }

  function selectEvent(index, restart = true) {

      if (!cards.length || selectedYear !== "all") return;

      activeIndex =
          (index + cards.length) % cards.length;

      updateCarousel();

      if (restart) startAutoplay();

  }

  // Previous and next controls.

  prevButton.addEventListener("click", () => {
      selectEvent(activeIndex - 1);
  });

  nextButton.addEventListener("click", () => {
      selectEvent(activeIndex + 1);
  });

  // Automatic rotation.

  function stopAutoplay() {

      clearInterval(autoTimer);
      autoTimer = null;

  }

  function startAutoplay() {
      stopAutoplay();
  }

  function updatePauseButton() {


      pauseButton.hidden = reducedMotion.matches || cards.length <= 1;

  }

  pauseButton.addEventListener("click", () => {

      paused = !paused;
      updatePauseButton();
      startAutoplay();

  });

  // Pause when the visitor interacts.

  carousel.addEventListener("mouseenter", () => {
      hovering = true;
      stopAutoplay();
  });

  carousel.addEventListener("mouseleave", () => {
      hovering = false;
      startAutoplay();
  });

  carousel.addEventListener("focusin", () => {
      focused = true;
      stopAutoplay();
  });

  carousel.addEventListener("focusout", (e) => {

      focused = carousel.contains(e.relatedTarget);
      startAutoplay();

  });



  document.addEventListener(
      "visibilitychange", startAutoplay
  );

  reducedMotion.addEventListener("change", () => {

      updatePauseButton();
      startAutoplay();

  });

  // Keyboard navigation.

  carousel.addEventListener("keydown", (e) => {
      if (selectedYear !== "all") return;

      if (e.key === "ArrowRight") {
          e.preventDefault();
          selectEvent(activeIndex + 1);
      }

      if (e.key === "ArrowLeft") {
          e.preventDefault();
          selectEvent(activeIndex - 1);
      }

  });

  // Mobile swipe gestures.

  stage.addEventListener("touchstart", (e) => {

      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;

      stopAutoplay();

  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
      if (selectedYear !== "all") return;

      const deltaX =
          touchStartX - e.changedTouches[0].clientX;

      const deltaY =
          touchStartY - e.changedTouches[0].clientY;

      if (
          Math.abs(deltaX) > 45 &&
          Math.abs(deltaX) > Math.abs(deltaY)
      ) {

          selectEvent(
              activeIndex + (deltaX > 0 ? 1 : -1)
          );

      } else {
          startAutoplay();
      }

  }, { passive: true });

  stage.addEventListener(
      "touchcancel", startAutoplay
  );

  const yearButtons = [...section.querySelectorAll("[data-event-year]")];
  const categoryButtons = [...section.querySelectorAll("[data-event-category]")];
  const categoryGroup = section.querySelector(".ggc-event-categories");
  const divider = section.querySelector(".ggc-filter-divider");

  function applyEventFilters() {
      stopAutoplay();
      const upcoming = selectedStatus === "upcoming";
      const yearGrid = selectedYear !== "all";
      carousel.classList.toggle("year-grid", yearGrid);
      filters.forEach(button => {
          const active = button.dataset.eventFilter === selectedStatus;
          button.setAttribute("aria-pressed", String(active));
          button.classList.toggle("active", active);
      });
      yearButtons.forEach(button => {
          const year = button.dataset.eventYear;
button.hidden = upcoming
    ? !["2026", "2027"].includes(year)
    : year === "2027";          button.classList.toggle("active", year === selectedYear);
          button.setAttribute("aria-pressed", String(year === selectedYear));
      });
      if (categoryGroup) categoryGroup.hidden = upcoming;
      if (divider) divider.hidden = upcoming;
      categoryButtons.forEach(button => {
          const active = button.dataset.eventCategory === selectedCategory;
          button.classList.toggle("active", active);
          button.setAttribute("aria-pressed", String(active));
      });
      filteredEvents = events.filter(event => {
          const year = event.date.trim().split(/\s+/).pop();
          const status = event.status || (year === "2027" ? "upcoming" : "past");
          const group = event.group || (event.featured ? "mega" : "workshops");
          return status === selectedStatus &&
              (selectedYear === "all" || year === selectedYear) &&
              (upcoming || selectedCategory === "all" || group === selectedCategory);
      });
      activeIndex = 0;
renderEventCards();

const aiUpcomingEvent =
    document.getElementById("ggcUpcomingAI");

const showAIEvent =
    upcoming && selectedYear === "2026";

if (aiUpcomingEvent) {
    aiUpcomingEvent.hidden = !showAIEvent;
}

carousel.hidden = showAIEvent || !cards.length;

if (empty) {
    empty.hidden = showAIEvent || Boolean(cards.length);

    empty.textContent = upcoming
        ? "Something exciting is coming. Stay tuned for 2027!"
        : "No events in this category yet.";
}
      prevButton.hidden = nextButton.hidden = dotsContainer.hidden = yearGrid || cards.length <= 1;
      updateCarousel();
      updatePauseButton();
      startAutoplay();
  }
  filters.forEach(button => button.addEventListener("click", () => {
      selectedStatus = button.dataset.eventFilter;
selectedYear = selectedStatus === "upcoming" ? "2026" : "all";      selectedCategory = "all";
      applyEventFilters();
  }));
  yearButtons.forEach(button => button.addEventListener("click", () => {
      selectedYear = button.dataset.eventYear;
      applyEventFilters();
  }));
  categoryButtons.forEach(button => button.addEventListener("click", () => {
      selectedCategory = button.dataset.eventCategory;
      applyEventFilters();
  }));

  // Only animate while the carousel is visible.

  if ("IntersectionObserver" in window) {

      const observer = new IntersectionObserver(
          ([entry]) => {

              visible = entry.isIntersecting;
              startAutoplay();

          },
          { threshold: 0.25 }
      );

      observer.observe(carousel);

  } else {
      visible = true;
  }

  // Initialize.

  applyEventFilters();

});

/* =================================
   LIVE TERMINAL CODE BACKGROUND
================================= */

(() => {
    function initTerminalBackground() {
        const streams = document.querySelectorAll(
            ".ggc-terminal-stream"
        );

        const codeLines = [
            "import { GGC } from 'genesis-club';",
            "const club = new GGC();",
            "club.init();",
            "",
            "// Innovation begins here",
            "const ideas = await brainstorm();",
            "const future = build(ideas);",
            "",
            "> npm run dev",
            "✓ Compiling...",
            "✓ Build successful",
            "✓ Ready in 1.2s",
            "",
            "async function innovate() {",
            "    await learn();",
            "    await collaborate();",
            "    return create();",
            "}",
            "",
            "import google.generativeai as genai",
            "model = genai.GenerativeModel()",
            "",
            "const community = [];",
            "community.push(developers);",
            "community.push(innovators);",
            "",
            "> git commit -m 'Build the future'",
            "✓ Changes committed",
            "> git push origin main",
            "✓ Deployment successful",
            "",
            "function buildTogether() {",
            "    return ideas.map(create);",
            "}",
            "",
            "// Learn. Build. Innovate.",
            "// Curiosity meets technology",
            "// Google Genesis Club",
            "",
            "> Initializing Google Cloud...",
            "✓ Connection established",
            "✓ Environment ready",
            "",
            "const possibilities = Infinity;",
            "while (curiosity) {",
            "    keepLearning();",
            "    keepBuilding();",
            "}",
            "",
            "> ggc --watch",
            "✓ Watching for changes...",
            "✓ All systems operational",
            "",
            "// Built by students",
            "// Driven by curiosity",
            ""
        ];

        streams.forEach((stream, index) => {
            const offset = index * 13;

            const lines = [
                ...codeLines.slice(offset),
                ...codeLines.slice(0, offset)
            ];

            const block = lines.join("\n") + "\n";

            
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initTerminalBackground
        );
    } else {
        initTerminalBackground();
    }
})();
/* GGC — Interactive Google Cursor Glow */

(() => {
    const home = document.querySelector("#home");
    const glow = document.querySelector(".ggc-cursor-glow");

    if (!home || !glow) return;

    const colors = [
        [66, 133, 244],
        [234, 67, 53],
        [251, 188, 4],
        [52, 168, 83]
    ];

{
    let queued = false, latest;
    home.addEventListener("pointermove", (event) => {
        latest = event;
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            const e = latest;

        const rect = home.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;

        const progress = Math.max(
            0, Math.min(1, x / rect.width)
        ) * (colors.length - 1);

        const index = Math.floor(progress);
        const next = Math.min(index + 1, colors.length - 1);
        const blend = progress - index;

        const rgb = colors[index].map((c, i) =>
            Math.round(c + (colors[next][i] - c) * blend)
        );

        glow.style.setProperty(
            "--glow-color",
            `rgba(${rgb.join(",")}, 0.25)`
        );

        });
    }, {passive: true});
}
})();
/* =========================================
   FUTURISTIC GGC EXPERIENCE WHEEL
========================================= */

(() => {

    const experiences = [
        {
            title: "Workshops",
            description: "Build practical skills",
            color: "#4285f4",
            icon: `<svg viewBox="0 0 24 24">
                <path d="m8 6-6 6 6 6"/>
                <path d="m16 6 6 6-6 6"/>
                <path d="m14 3-4 18"/>
            </svg>`
        },
        {
            title: "Hackathons",
            description: "Turn ideas into impact",
            color: "#fbbc04",
            icon: `<svg viewBox="0 0 24 24">
                <path d="M9 18h6"/>
                <path d="M10 22h4"/>
                <path d="M8 14c-2-2-3-4-2-7
                a6.3 6.3 0 0 1 12 0
                c1 3 0 5-2 7l-1 2H9z"/>
            </svg>`
        },
        {
            title: "Community",
            description: "Learn and grow together",
            color: "#34a853",
            icon: `<svg viewBox="0 0 24 24">
                <circle cx="9" cy="7" r="4"/>
                <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
                <path d="M17 3a4 4 0 0 1 0 8"/>
                <path d="M22 21v-3a6 6 0 0 0-4-5"/>
            </svg>`
        },
        {
            title: "Opportunities",
            description: "Explore new possibilities",
            color: "#ea4335",
            icon: `<svg viewBox="0 0 24 24">
                <path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
                <path d="M20 2v4M18 4h4"/>
            </svg>`
        }
    ];

    const section = document.querySelector("#experience");
    const container = document.querySelector(".ggc-wheel-container");
    const centre = document.querySelector(".ggc-wheel-centre");
    const segments = document.querySelectorAll(".ggc-wheel-segment");

    const number = document.getElementById("wheel-number");
    const title = document.getElementById("wheel-title");
    const description = document.getElementById("wheel-description");
    const icon = document.getElementById("wheel-icon");
    const progress = document.getElementById("wheel-progress");

    if (!section || !container || !centre ||
        !number || !title || !description ||
        !icon || !progress) return;

    let current = 0;
    let autoPlay;
    let transitionTimer;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function restartProgress() {

        progress.style.animation = "none";

        void progress.offsetWidth;

        if (!reducedMotion.matches) {
            progress.style.animation =
                "wheelProgress 2s linear forwards";
        }
    }

    function updateWheel(index, instant = false) {

        current =
            (index + experiences.length) % experiences.length;

        const item = experiences[current];

        segments.forEach((segment, i) => {
            segment.classList.toggle(
                "active",
                i === current
            );
        });

        container.style.setProperty(
            "--wheel-color",
            item.color
        );

        section.style.setProperty(
            "--experience-color",
            item.color
        );

        clearTimeout(transitionTimer);

        function updateContent() {

            number.textContent =
                String(current + 1).padStart(2, "0")
                + " / 04";

            title.textContent = item.title;
            description.textContent = item.description;
            icon.innerHTML = item.icon;

            centre.classList.remove("changing");
        }

        if (instant || reducedMotion.matches) {

            updateContent();

        } else {

            centre.classList.add("changing");

            transitionTimer = setTimeout(
                updateContent,
                200
            );
        }

        restartProgress();
    }

    function startAutoPlay() {

        clearInterval(autoPlay);

        if (reducedMotion.matches) return;

        autoPlay = setInterval(() => {

            updateWheel(current + 1);

        }, 2000);
    }

    segments.forEach((segment, index) => {

        segment.addEventListener("click", () => {

            updateWheel(index);
            startAutoPlay();

        });
    });

    updateWheel(0, true);
    startAutoPlay();

})();
/* =================================
   ABOUT — ANIMATED SEARCH RESULTS
================================= */

(() => {

    const section = document.querySelector(
        ".ggc-about-section"
    );

    const searchText = document.getElementById(
        "aboutSearchText"
    );

    const searchNumber = document.getElementById(
        "aboutSearchNumber"
    );

    const result = document.getElementById(
        "aboutResult"
    );

    const title = document.getElementById(
        "aboutResultTitle"
    );

    const description = document.getElementById(
        "aboutResultDescription"
    );

    const breadcrumb = document.getElementById(
        "aboutBreadcrumb"
    );

    const dots = document.querySelectorAll(
        ".ggc-about-dot"
    );

    if (!section || !searchText || !searchNumber ||
        !result || !title || !description ||
        !breadcrumb || !dots.length) return;

    const chapters = [

        {
            name: "Who We Are",
            number: "01",
            title: "Genesis Collaboration",
            description:
                "A student-driven community bridging foundational knowledge and cutting-edge industry standards through technology, collaboration and innovation."
        },

        {
            name: "Our Mission",
            number: "02",
            title: "Empowering Students",
            description:
                "To empower students through collaboration, hands-on learning and impactful projects, transforming theoretical knowledge into practical skills."
        },

        {
            name: "Our Vision",
            number: "03",
            title: "Innovation Beyond Boundaries",
            description:
                "To create a thriving community where curiosity inspires creativity, technology drives innovation and students transform ideas into real-world solutions."
        },

        {
            name: "Our Journey",
            number: "04",
            title: "Learning and Growing Together",
            description:
                "From technical workshops and hackathons to collaborative projects, our journey is built on continuous learning, exploration and shared experiences."
        },

        {
            name: "Our Future",
            number: "05",
            title: "Building What Comes Next",
            description:
                "We aspire to create more opportunities, inspire future innovators and build a community that makes a meaningful impact through technology."
        }

    ];

    let currentIndex = 0;
    let timer;
    let transitionTimer;
    let isVisible = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function showChapter(index) {

        clearTimeout(transitionTimer);

        currentIndex = index;

        const chapter = chapters[index];

        searchText.classList.add("is-changing");
        searchNumber.classList.add("is-changing");
        result.classList.add("is-changing");

        transitionTimer = setTimeout(() => {

            searchText.textContent = chapter.name;
            searchNumber.textContent = chapter.number;

            breadcrumb.textContent = chapter.name;
            title.textContent = chapter.title;
            description.textContent = chapter.description;

            dots.forEach((dot, i) => {
                dot.classList.toggle(
                    "active", i === index
                );

                dot.setAttribute(
                    "aria-pressed", i === index
                );
            });

            searchText.classList.remove("is-changing");
            searchNumber.classList.remove("is-changing");
            result.classList.remove("is-changing");

        }, reducedMotion ? 0 : 300);
    }

    function stopAutoplay() {
        clearInterval(timer);
    }

    function startAutoplay() {

        stopAutoplay();

        if (!isVisible || reducedMotion ||
            section.matches(":hover") ||
            section.contains(document.activeElement)) return;

        timer = setInterval(() => {

            showChapter(
                (currentIndex + 1) % chapters.length
            );

        }, 2000);
    }

    /* Clickable navigation dots */

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            stopAutoplay();
            showChapter(index);
            startAutoplay();

        });

    });

    /* Pause while visitors are reading */

    section.addEventListener(
        "mouseenter", stopAutoplay
    );

    section.addEventListener(
        "mouseleave", startAutoplay
    );

    section.addEventListener(
        "focusin", stopAutoplay
    );

    section.addEventListener("focusout", () => {
        setTimeout(startAutoplay, 0);
    });

    /* Start typing when About becomes visible */

/* INITIALISE FIRST CHAPTER */

section.classList.add("ga-paused");

// Select chapter 1 immediately
renderChapter(0, false);

// Keep default text visible
query.textContent = chapters[0].query;
cursor?.classList.add("ga-blinking");

// Animate when the search bar becomes visible
initialObserver = new IntersectionObserver(
    (entries) => {

        if (
            entries.some(entry => entry.isIntersecting)
            && !initialTypingDone
        ) {

            initialTypingDone = true;
            initialObserver.disconnect();

            renderChapter(0, true);

        }

    },
    { threshold: 0.1 }
);

initialObserver.observe(searchBar);

})();
/* ========================================
   GGC ABOUT — SEARCH CHAPTER ANIMATION
======================================== */

(() => {

    const section = document.querySelector(
        ".ggc-search-about"
    );

    if (!section) return;

    const chapters = [

        {
            query: "Who We Are",
            number: "01",
            title: "Genesis Collaboration.",
            description:
                "A student-driven community bridging foundational knowledge and cutting-edge industry standards through technology, collaboration and innovation.",
            color: "#4285f4"
        },

        {
            query: "Our Mission",
            number: "02",
            title: "Learning beyond classrooms.",
            description:
                "To empower students through collaboration, hands-on learning and impactful projects, transforming theoretical knowledge into practical experience.",
            color: "#ea4335"
        },

        {
            query: "Our Vision",
            number: "03",
            title: "Ideas into impact.",
            description:
                "To create a community of confident, curious and innovative technology enthusiasts who build meaningful solutions for the real world.",
            color: "#34a853"
        },

        {
            query: "Our Journey",
            number: "04",
            title: "Growing together.",
            description:
                "Exploring technology through shared experiences, technical workshops, collaborative projects and innovation-driven events.",
            color: "#fbbc04"
        },

        {
            query: "Our Future",
            number: "05",
            title: "Building what comes next.",
            description:
                "Inspiring the next generation of student innovators to explore emerging technologies, create meaningful change and shape the future.",
            color: "#4285f4"
        }

    ];

    const query = document.getElementById(
        "ggc-sa-query"
    );

    const number = document.getElementById(
        "ggc-sa-number"
    );

    const title = document.getElementById(
        "ggc-sa-title"
    );

    const description = document.getElementById(
        "ggc-sa-description"
    );

    const progress = document.getElementById(
        "ggc-sa-progress"
    );

    const pauseButton = document.getElementById(
        "ggc-sa-pause"
    );

    const duration = 2000;

    let current = 0;
    let timer;
    let changing = false;

    let playing = !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* CREATE PROGRESS BUTTONS */

    chapters.forEach((chapter, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "ggc-sa-dot";

        button.setAttribute(
            "aria-label",
            chapter.query
        );

        button.style.setProperty(
            "--dot-color",
            chapter.color
        );

        button.innerHTML = "<span></span>";

        button.addEventListener("click", () => {
            changeChapter(index);
        });

        progress.appendChild(button);

    });

    const dots = progress.querySelectorAll(
        ".ggc-sa-dot"
    );

    /* UPDATE CONTENT */

    function renderChapter() {

        const chapter = chapters[current];

        query.textContent = chapter.query;
        number.textContent = chapter.number;
        title.textContent = chapter.title;
        description.textContent = chapter.description;

        section.style.setProperty(
            "--chapter-color",
            chapter.color
        );

        dots.forEach((dot, index) => {

            dot.classList.remove("active");

            dot.setAttribute(
                "aria-pressed",
                String(index === current)
            );

        });

        /* Restart progress animation */

        void dots[current].offsetWidth;

        dots[current].classList.add("active");

    }

    /* AUTO PLAY */

    function startTimer() {

        clearTimeout(timer);

        if (!playing) return;

        timer = setTimeout(() => {

            changeChapter(
                (current + 1) % chapters.length
            );

        }, duration);

    }

    /* SMOOTH TRANSITION */

    function changeChapter(index) {

        if (changing) return;

        clearTimeout(timer);

        changing = true;

        section.classList.add("is-changing");

        setTimeout(() => {

            current = index;

            renderChapter();

            section.classList.remove("is-changing");

            changing = false;

            startTimer();

        }, 250);

    }

    /* PAUSE AND RESUME */

    function updatePauseButton() {

        section.classList.toggle(
            "is-paused",
            !playing
        );

        pauseButton.textContent = playing
            ? "Ⅱ Pause"
            : "▷ Play";

    }

    pauseButton.addEventListener("click", () => {

        playing = !playing;

        updatePauseButton();

        if (playing) {

            renderChapter();
            startTimer();

        } else {

            clearTimeout(timer);

        }

    });

    /* INITIALISE */

    renderChapter();
    updatePauseButton();
    startTimer();

})();
/* =========================================
   GGC GOOGLE SEARCH ABOUT — INTERACTIONS
========================================= */

(() => {

    const section = document.querySelector(
        "#about.ggc-glass-about"
    );

    if (!section) return;

    const chapters = [

        {
            query: "Who We Are",
            title: "Genesis Collaboration",
            description:
                "A student-driven community bridging foundational knowledge and cutting-edge industry standards through technology, collaboration and innovation.",
            color: "#4285f4"
        },

        {
            query: "Our Mission",
            title: "Learning beyond classrooms.",
            description:
                "To empower students through collaboration, hands-on learning and impactful projects, transforming theoretical knowledge into practical experience.",
            color: "#ea4335"
        },

        {
            query: "Our Vision",
            title: "Building a better tomorrow.",
            description:
                "To cultivate a community of curious minds, creative thinkers and future technology leaders who drive innovation and meaningful change.",
            color: "#34a853"
        },

        {
            query: "Our Journey",
            title: "Growing together.",
            description:
                "Exploring technology through shared experiences, technical workshops, collaborative projects and opportunities to learn beyond the classroom.",
            color: "#fbbc04"
        },

        {
            query: "Our Future",
            title: "Turning ideas into impact.",
            description:
                "Creating opportunities for student innovation, building meaningful technological solutions and inspiring the next generation of creators.",
            color: "#4285f4"
        }

    ];

    /* HTML ELEMENTS */

    const query = document.getElementById("ga-query");
    const cursor = section.querySelector(".ga-cursor");

    const number = document.getElementById("ga-number");

    const title = document.getElementById(
        "ga-result-title"
    );

    const description = document.getElementById(
        "ga-result-description"
    );

    const breadcrumb = document.getElementById(
        "ga-breadcrumb"
    );

    const resultInfo = document.getElementById(
        "ga-result-info"
    );

    const chapterCount = document.getElementById(
        "ga-chapter-count"
    );

    const dots = document.getElementById("ga-dots");
    const pages = document.getElementById("ga-pages");
    const result = document.getElementById("ga-result");

    const searchBar = section.querySelector(".ga-search");

    if (!query || !dots || !pages) return;

    let current = 0;
    let typingTimer = null;
    let initialTypingDone = false;
    let initialObserver = null;

    const typingSpeed = 85;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* =========================================
       TYPEWRITER ANIMATION
    ========================================= */

    function typeSearchText(text) {

        clearTimeout(typingTimer);

        cursor?.classList.remove("ga-blinking");

        query.textContent = "";

        let characterIndex = 0;

        if (reducedMotion.matches) {

            query.textContent = text;

            return;
        }

       function typeCharacter() {

    characterIndex++;

    query.textContent = text.slice(
        0,
        characterIndex
    );

    window.ggcPlaySound?.("typing");

            if (characterIndex < text.length) {

                typingTimer = setTimeout(
                    typeCharacter,
                    typingSpeed
                );

            } else {

                cursor?.classList.add("ga-blinking");

            }

        }

        typingTimer = setTimeout(
            typeCharacter,
            typingSpeed
        );

    }

    /* =========================================
       CREATE NAVIGATION
    ========================================= */

    dots.replaceChildren();
    pages.replaceChildren();

    chapters.forEach((chapter, index) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "ga-dot";

        dot.setAttribute(
            "aria-label",
            chapter.query
        );

        dot.addEventListener("click", () => {

            navigate(index);

        });

        dots.appendChild(dot);

        const page = document.createElement("button");

        page.type = "button";
        page.textContent = index + 1;

        page.setAttribute(
            "aria-label",
            chapter.query
        );

        page.addEventListener("click", () => {

            navigate(index);

        });

        pages.appendChild(page);

    });

    /* =========================================
       DISPLAY CHAPTER
    ========================================= */

    function renderChapter(index, animateTyping = true) {

        current =
            (index + chapters.length) % chapters.length;

        const chapter = chapters[current];

        /* Update chapter colour */

        section.style.setProperty(
            "--ga-accent",
            chapter.color
        );

        if (cursor) {

            cursor.style.backgroundColor = chapter.color;

        }

        /* Update progress dots */

        [...dots.children].forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === current
            );

            dot.setAttribute(
                "aria-pressed",
                String(i === current)
            );

        });

        /* Update page buttons */

        [...pages.children].forEach((page, i) => {

            page.classList.toggle(
                "active",
                i === current
            );

            if (i === current) {

                page.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                page.removeAttribute("aria-current");

            }

        });

        /* Update chapter content */

        if (number) {

            number.textContent = String(current + 1)
                .padStart(2, "0");

        }

        if (title) {
            title.textContent = chapter.title;
        }

        if (description) {
            description.textContent = chapter.description;
        }

        if (breadcrumb) {
            breadcrumb.textContent = chapter.query;
        }

        if (resultInfo) {

            resultInfo.textContent =
                "Showing results for " + chapter.query;

        }

        if (chapterCount) {

            chapterCount.textContent =
                `Chapter ${current + 1} of ${chapters.length}`;

        }

        /* Search text animation */

        if (animateTyping) {

            typeSearchText(chapter.query);

        } else {

            clearTimeout(typingTimer);

            query.textContent = chapter.query;

            cursor?.classList.remove("ga-blinking");

        }

        /* Smooth result transition */

        if (animateTyping && !reducedMotion.matches) {

            [number, result].forEach(element => {

                if (!element) return;

                element.classList.remove("ga-transition");

                void element.offsetWidth;

                element.classList.add("ga-transition");

            });

        }

    }

    /* =========================================
       MANUAL NAVIGATION
    ========================================= */

    function navigate(index) {

        initialTypingDone = true;

        initialObserver?.disconnect();

        renderChapter(index, true);

    }

    document.getElementById("ga-next")
        ?.addEventListener("click", () => {

            navigate(current + 1);

        });

    document.getElementById("ga-prev")
        ?.addEventListener("click", () => {

            navigate(current - 1);

        });

    document.getElementById("ga-next-search")
        ?.addEventListener("click", () => {

            navigate(current + 1);

        });

    document.getElementById("ga-explore-next")
        ?.addEventListener("click", () => {

            navigate(current + 1);

        });

    document.getElementById("ga-reset")
        ?.addEventListener("click", () => {

            navigate(0);

        });

    /* =========================================
       INITIALISE FIRST CHAPTER
    ========================================= */

    section.classList.add("ga-paused");

    /* Select button 1 immediately */

    renderChapter(0, false);

query.textContent = "";
cursor?.classList.remove("ga-blinking");
    /* Start typing when About becomes visible */

    function startInitialTyping() {

    if (initialTypingDone) return;

    initialObserver?.disconnect();

    setTimeout(() => {

        if (initialTypingDone) return;

        initialTypingDone = true;

        renderChapter(0, true);

    }, 800);

}

    if (searchBar && "IntersectionObserver" in window) {

        initialObserver = new IntersectionObserver(

            entries => {

                if (entries.some(
                    entry => entry.isIntersecting
                )) {

                    startInitialTyping();

                }

            },

            {
                threshold: 0.1
            }

        );

        initialObserver.observe(searchBar);

    } else {

        startInitialTyping();

    }

})();

/* EVENTS — MOUSE TRACKING GLOW */

{
    let queued = false, latest;
document.addEventListener("pointermove", (event) => {
        latest = event;
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            const e = latest;


    const card = e.target.closest(
        "#events .ggc-stack-card"
    );

    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--mouse-x", `${x}%`);
    card.style.setProperty("--mouse-y", `${y}%`);

        });
    }, {passive: true});
}

/* =============================================
   GGC — INFINITE GENESIS FOOTER
============================================= */

document.addEventListener("DOMContentLoaded", () => {

    const footer = document.querySelector(
        "#join.ggc-infinite-footer"
    );

    if (!footer) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const backToTop = footer.querySelector(
        ".ggc-footer-top"
    );

    const infinity = footer.querySelector(
        ".ggc-footer-infinity svg"
    );

    /* Smooth back to top */

    backToTop?.addEventListener("click", (event) => {

        event.preventDefault();

        if (
            window.lenis &&
            typeof window.lenis.scrollTo === "function"
        ) {

            window.lenis.scrollTo(0, {
                duration: 1.5,
                immediate: reducedMotion.matches
            });

        } else {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth"
            });

        }

    });

    /* Reduced motion support */

    function updateFooterMotion() {

        if (reducedMotion.matches) {

            infinity?.pauseAnimations?.();

        } else {

            infinity?.unpauseAnimations?.();

        }

    }

    updateFooterMotion();

    reducedMotion.addEventListener(
        "change",
        updateFooterMotion
    );

});
/* =========================================
   EVENTS — INTERACTIVE GOOGLE GRID
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const section = document.getElementById("events");

    if (!section) return;
    let grid = section.querySelector(".ggc-reactive-grid");
    if (!grid) {
        grid = document.createElement("div");
        grid.className = "ggc-reactive-grid";
        grid.setAttribute("aria-hidden", "true");
        section.prepend(grid);
    }

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) return;

    const CELL_SIZE = 45;

    const colors = [
        "rgba(66, 133, 244, 0.25)",
        "rgba(234, 67, 53, 0.22)",
        "rgba(251, 188, 4, 0.25)",
        "rgba(52, 168, 83, 0.22)"
    ];

    let columns = 0;
    let rows = 0;
    let cells = [];

    let previousCell = -1;

    /* Generate grid squares */

    function buildGrid() {

        const width = section.clientWidth;
        const height = section.clientHeight;

        const newColumns = Math.ceil(width / CELL_SIZE);
        const newRows = Math.ceil(height / CELL_SIZE);

        if (
            newColumns === columns &&
            newRows === rows
        ) return;

        cells.forEach(cell => {
            clearTimeout(cell.fadeTimer);
        });

        columns = newColumns;
        rows = newRows;

        previousCell = -1;

        grid.style.gridTemplateColumns =
            `repeat(${columns}, ${CELL_SIZE}px)`;

        grid.replaceChildren();

        cells = [];

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < columns * rows; i++) {

            const cell =
                document.createElement("div");

            cell.className = "ggc-grid-cell";

            fragment.appendChild(cell);

            cells.push(cell);

        }

        grid.appendChild(fragment);

    }

    /* Illuminate one square */

    function activateCell(x, y) {

        if (
            x < 0 || x >= columns ||
            y < 0 || y >= rows
        ) return;

        const cell = cells[y * columns + x];

        if (!cell) return;

        if (!cell.classList.contains("is-lit")) {

            const color = colors[
                Math.floor(Math.random() * colors.length)
            ];

            cell.style.setProperty(
                "--cell-color",
                color
            );

        }

        cell.classList.add("is-lit");

        clearTimeout(cell.fadeTimer);

        cell.fadeTimer = setTimeout(() => {

            cell.classList.remove("is-lit");

        }, 350);

    }

    /* React to cursor movement */

    function handlePointer(event) {

        const rect = section.getBoundingClientRect();

        const x = Math.floor(
            (event.clientX - rect.left) / CELL_SIZE
        );

        const y = Math.floor(
            (event.clientY - rect.top) / CELL_SIZE
        );

        if (
            x < 0 || x >= columns ||
            y < 0 || y >= rows
        ) return;

        const currentCell = y * columns + x;

        if (currentCell === previousCell) return;

        previousCell = currentCell;

        /* Main square */

        activateCell(x, y);

        /* Random neighbouring squares */

        for (let dy = -1; dy <= 1; dy++) {

            for (let dx = -1; dx <= 1; dx++) {

                if (dx === 0 && dy === 0) continue;

                if (Math.random() < 0.35) {

                    activateCell(x + dx, y + dy);

                }

            }

        }

    }

    section.addEventListener(
        "pointermove",
        handlePointer,
        { passive: true }
    );

    section.addEventListener(
        "pointerdown",
        handlePointer,
        { passive: true }
    );

    section.addEventListener("pointerleave", () => {

        previousCell = -1;

    });

    buildGrid();

    new ResizeObserver(buildGrid).observe(section);

});
/* MOBILE — About Us swipe navigation */

document.addEventListener("DOMContentLoaded", () => {

    const card = document.querySelector("#about .ga-container");

    if (!card) return;

    let startX = 0;
    let startY = 0;

    card.addEventListener("touchstart", (event) => {

        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;

    }, { passive: true });

    card.addEventListener("touchend", (event) => {

        if (!window.matchMedia("(max-width: 768px)").matches) return;

        const endX = event.changedTouches[0].clientX;
        const endY = event.changedTouches[0].clientY;

        const diffX = startX - endX;
        const diffY = startY - endY;

        // Ignore vertical scrolling and accidental swipes
        if (
            Math.abs(diffX) < 50 ||
            Math.abs(diffX) < Math.abs(diffY) * 1.5
        ) return;

        if (diffX > 0) {

            // Swipe left — next chapter
            document.querySelector("#ga-next")?.click();

        } else {

            // Swipe right — previous chapter
            document.querySelector("#ga-prev")?.click();

        }

    }, { passive: true });

});
/* GGC — Responsive message button positioning */

document.addEventListener("DOMContentLoaded", () => {

    const mailButton = document.getElementById("ggcMailButton");
    const soundButton = document.getElementById("ggcSoundToggle");
    const actions = document.querySelector("#home .ggc-glow-actions");

    if (!mailButton || !soundButton || !actions) return;

    const mobile = window.matchMedia("(max-width: 768px)");

    function repositionMailButton() {

        if (mobile.matches) {

            actions.before(mailButton);

        } else {

            soundButton.after(mailButton);

        }

    }

    repositionMailButton();

    mobile.addEventListener("change", repositionMailButton);

});
/* GGC — Stop message button shaking once opened */

document.addEventListener("DOMContentLoaded", () => {

    const mailButton = document.getElementById("ggcMailButton");

    if (!mailButton) return;

    mailButton.addEventListener("click", () => {

        mailButton.classList.remove("has-notification");

        mailButton.style.animation = "none";

        mailButton.setAttribute("aria-label", "Open message");

        mailButton.title = "Read welcome message";

    }, { capture: true });

});
/* GGC — Universal scroll reveal animation */

document.addEventListener("DOMContentLoaded", () => {

    if (!("IntersectionObserver" in window)) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const selectors = [

        /* Experience section text */
".ggc-editorial-label",
".ggc-editorial-intro h2",
".ggc-editorial-intro p",

/* About section text */
"#about .ga-heading",
"#about .ga-query-wrap",
"#about .ga-result-info",
"#about .ga-source",
"#about .ga-breadcrumb",

/* Events section text */
"#events #ggc-events-title",
"#events .ggc-events-intro",

        /* All website text */
"main h1",
"main h2",
"main h3",
"main h4",
"main h5",
"main h6",
"main p",
"main li",
"main blockquote",
"main figcaption",
"main small",
"footer h2",
"footer h3",
"footer h4",
"footer p",
"footer a",
"footer small",

        /* Home */
        "#home .ggc-modern-title",
        "#home .ggc-hero-tagline",
        "#home .ggc-home-colorline",
        "#home .hero-description",
        "#home .ggc-glow-actions > a",
        "#home .hero-artwork",

        /* Experience */
        "#experience .ggc-editorial-intro > *",
        "#experience .ggc-wheel-container",

        /* About */
        "#about .ga-container",

        /* Events */
        "#events h2",
        "#events .ggc-events-intro",
        "#events .year-grid",
        "#events .ggc-stack-title",

        /* Team */
        "#team h2",
        "#team p",
        "#team .team-card",

        /* Footer */
        "#join .ggc-footer-eyebrow",
        "#join .ggc-footer-infinity",
        "#join .ggc-footer-headline",
        "#join .ggc-footer-description",
        "#join .ggc-footer-join",
        "#join .ggc-footer-brand",
        "#join .ggc-footer-affiliation",
        "#join .ggc-footer-connect",
        "#join .ggc-footer-bottom"

    ];

    const elements = document.querySelectorAll(
        selectors.join(",")
    );

    const observer = new IntersectionObserver(
        (entries) => {

            let delay = 0;

            entries.forEach(entry => {

                if (!entry.isIntersecting) {
    entry.target.classList.remove("ggc-revealed");
    entry.target.style.setProperty("--reveal-delay", "0ms");
    return;
}

                entry.target.style.setProperty(
                    "--reveal-delay",
                    `${Math.min(delay, 240)}ms`
                );

                entry.target.classList.add("ggc-revealed");


                delay += 80;

            });

        },
        {
            threshold: 0,
            rootMargin: "0px"
        }
    );

    function initializeReveal() {

        elements.forEach(element => {

            element.classList.add("ggc-scroll-reveal");

            observer.observe(element);

        });

    }

    if (
        document.body.classList.contains("intro-finished")
        || !document.getElementById("ggc-intro")
    ) {

        initializeReveal();

    } else {

        const introObserver = new MutationObserver(() => {

            if (
                document.body.classList.contains("intro-finished")
            ) {

                introObserver.disconnect();

                initializeReveal();

            }

        });

        introObserver.observe(document.body, {
            attributes: true,
            attributeFilter: ["class"]
        });

    }

});
/* GGC - Mobile curved colour trail */

document.addEventListener("DOMContentLoaded", () => {

    if (!window.matchMedia("(max-width: 768px)").matches)
        return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;

    const home = document.getElementById("home");

    if (!home) return;

    const canvas = document.createElement("canvas");
    canvas.className = "ggc-touch-trail";
    canvas.setAttribute("aria-hidden", "true");

    home.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const colors = [
        "#4285f4",
        "#ea4335",
        "#fbbc04",
        "#34a853"
    ];

    let points = [];
    let frame = null;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = home.clientWidth * dpr;
        canvas.height = home.clientHeight * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        points = [];
    }

    resize();

    new ResizeObserver(resize).observe(home);

    function track(event) {

        const touch = event.touches[0];

        if (!touch) return;

        const rect = home.getBoundingClientRect();

        points.push({
            x: touch.clientX - rect.left,
            y: touch.clientY - rect.top,
            time: performance.now()
        });

if (points.length > 90) points.shift();
        if (frame === null) {
            frame = requestAnimationFrame(draw);
        }
    }

    function draw(now) {

        ctx.clearRect(
            0, 0,
            home.clientWidth,
            home.clientHeight
        );

        points = points.filter(
            point => now - point.time < 650
        );

        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        for (let i = 1; i < points.length; i++) {

            const previous = points[i - 1];
            const current = points[i];

            const life = Math.max(
                0, 1 - (now - current.time) / 650
            );

            ctx.globalAlpha = Math.pow(life, 1.5) * 0.30;
ctx.lineWidth = 85 * Math.sqrt(life);

            ctx.strokeStyle =
                colors[Math.floor(i / 5) % colors.length];

            ctx.shadowColor = ctx.strokeStyle;
            ctx.shadowBlur = 45;

            ctx.beginPath();

            ctx.moveTo(previous.x, previous.y);

            ctx.quadraticCurveTo(
                previous.x,
                previous.y,
                (previous.x + current.x) / 2,
                (previous.y + current.y) / 2
            );

            ctx.quadraticCurveTo(
                current.x,
                current.y,
                current.x,
                current.y
            );

            ctx.stroke();
        }

        ctx.globalAlpha = 1;

        frame = points.length
            ? requestAnimationFrame(draw)
            : null;
    }

    home.addEventListener("touchstart", event => {
        points = [];
        track(event);
    }, { passive: true });

    home.addEventListener("touchmove", track, {
        passive: true
    });

});
/* AI APP STUDIO — COUNTDOWN & REGISTRATION */

document.addEventListener("DOMContentLoaded", () => {

    const registrationLink = "https://docs.google.com/forms/d/e/1FAIpQLSelt6XQ9cvBeq6IzmvrEWOV0tF7oHVL7Ln-pY425djmQHwTNQ/viewform";
    const registrationOpen = true;

    const eventStart = new Date(
        "2026-12-17T14:00:00+05:30"
    ).getTime();

    const eventEnd = new Date(
        "2026-12-17T16:10:00+05:30"
    ).getTime();

    const status = document.getElementById("aiEventStatus");
    const label = document.getElementById("aiCountdownLabel");

    const buttons = [
    document.getElementById("aiRegisterBtn")
].filter(Boolean);

    if (!status || !label) return;

    const validLink =
        /^https:\/\/(forms\.gle\/|docs\.google\.com\/forms\/)/i
        .test(registrationLink);

    function updateCountdown() {

        const now = Date.now();
        const distance = Math.max(0, eventStart - now);

        const days = Math.floor(distance / 86400000);
        const hours = Math.floor(distance / 3600000) % 24;
        const minutes = Math.floor(distance / 60000) % 60;
        const seconds = Math.floor(distance / 1000) % 60;

        document.getElementById("aiDays").textContent =
            String(days).padStart(2, "0");

        document.getElementById("aiHours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("aiMinutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("aiSeconds").textContent =
            String(seconds).padStart(2, "0");

        let message = "Registrations Open";

        const isOpen =
            registrationOpen && validLink && now < eventStart;

        if (now >= eventEnd) {
            message = "Event Completed";
            label.textContent = "THANK YOU FOR PARTICIPATING";
        } else if (now >= eventStart) {
            message = "Event in Progress";
            label.textContent = "THE EXPERIENCE HAS BEGUN";
        } else if (!registrationOpen) {
            message = "Registrations Closed";
        } else if (!validLink) {
            message = "Registration Coming Soon";
        }

        if (status.dataset.state !== message) {

            status.dataset.state = message;
            status.textContent = message;

            if (isOpen) {
                const dot = document.createElement("span");
                dot.className = "ai-live-dot";
                status.prepend(dot);
            }

            status.style.color = isOpen
    ? "#137333"
    : "#946200";

status.style.background = isOpen
    ? "#e4f4e8"
    : "#fff3d6";

status.style.borderColor = isOpen
    ? "#c6e7ce"
    : "#ead59a";

            buttons.forEach(button => {

                if (isOpen) {
                    button.href = registrationLink;
                    button.textContent = "Register Now";
                    button.removeAttribute("aria-disabled");
                } else {
                    button.removeAttribute("href");
                    button.setAttribute("aria-disabled", "true");
                    button.textContent = message;
                }

            });
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

});
/* AI APP STUDIO — single poster preview */
document.addEventListener("DOMContentLoaded", () => {
 const poster = document.getElementById("aiPosterTrigger");
 const modal = document.getElementById("aiPosterModal");
 if (!poster || !modal) return;
 poster.addEventListener("click", () => { if (!modal.open) modal.showModal(); });
 modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
});
