/* =========================================
   GGC — INTERACTIVE SOUND EXPERIENCE
========================================= */

(() => {

    const toggle = document.getElementById("ggcSoundToggle");

    if (!toggle) return;

    let soundEnabled = true;
    try { soundEnabled = localStorage.getItem("ggc-sound-v2") !== "off"; } catch {}
    let audioContext;
    let masterGain;

    const MASTER_VOLUME = 0.065;



    /* =====================================
       SOUND LIBRARY
    ===================================== */

    const sounds = {

        navigation: [
            [720, 480, 0.055, 0]
        ],

        click: [
            [420, 680, 0.09, 0]
        ],

        carousel: [
            [440, 520, 0.09, 0],
            [620, 740, 0.12, 0.055]
        ],

        chapter: [
            [550, 550, 0.08, 0],
            [740, 740, 0.13, 0.06]
        ],

        typing: [
            [240, 160, 0.025, 0]
        ],

        filter: [
            [850, 600, 0.045, 0]
        ],

        success: [
            [523, 523, 0.12, 0],
            [659, 659, 0.15, 0.08],
            [784, 1046, 0.20, 0.16]
        ],

        join: [
            [523, 523, 0.16, 0],
            [659, 659, 0.18, 0.09],
            [784, 784, 0.25, 0.18]
        ],

        backToTop: [
            [330, 490, 0.08, 0],
            [490, 660, 0.08, 0.06],
            [660, 880, 0.12, 0.12]
        ],

        mail: [
            [880, 880, 0.10, 0],
            [660, 660, 0.15, 0.09]
        ],

        welcome: [
            [392, 392, 0.20, 0],
            [523, 523, 0.20, 0.12],
            [659, 659, 0.20, 0.24],
            [784, 784, 0.35, 0.36]
        ]

    };

    /* =====================================
       AUDIO ENGINE
    ===================================== */

    let lastSound = -Infinity;
    let resumePending = null;
    function initialiseAudio() {
        const Engine = window.AudioContext || window.webkitAudioContext;
        if (!Engine) return;
        try {
            if (!audioContext || audioContext.state === "closed") {
                audioContext = new Engine({ latencyHint: "interactive" });
                masterGain = audioContext.createGain();
                masterGain.gain.value = soundEnabled ? MASTER_VOLUME : 0;
                masterGain.connect(audioContext.destination);
                resumePending = null;
            }
            if (audioContext.state !== "running" && !resumePending) {
                const context = audioContext;
                const request = context.resume();
                resumePending = request;
                request.catch(() => {}).finally(() => {
                    if (resumePending === request) resumePending = null;
                });
            }
        } catch (error) { console.warn("GGC audio initialization", error); }
    }

    // Schedule the first sound on the audio clock even while resume is pending.
    // The audio clock starts advancing when the browser unlocks the context.
    let scheduledWhileSuspended = false;
    const activeOscillators = new Set();
    function playSound(name) {
        if (!soundEnabled || document.hidden || !sounds[name] || !audioContext || !masterGain) return;
        if (audioContext.state !== "running") {
            if (name === "typing" || scheduledWhileSuspended) return;
            scheduledWhileSuspended = true;
        } else {
            scheduledWhileSuspended = false;
        }
        const notes = sounds[name];
        if (name === "typing" && performance.now() - lastSound < 65) return;
        lastSound = performance.now();

        const now = audioContext.currentTime + 0.005;

        notes.forEach(([start, end, duration, delay]) => {

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            const time = now + delay;

            oscillator.type = "sine";

            oscillator.frequency.setValueAtTime(
                start, time
            );

            oscillator.frequency.exponentialRampToValueAtTime(
                end, time + duration
            );

            gain.gain.setValueAtTime(
                0.0001, time
            );

            gain.gain.exponentialRampToValueAtTime(
                name === "typing" ? 0.30 : 0.85,
                time + 0.008
            );

            gain.gain.exponentialRampToValueAtTime(
                0.0001,
                time + duration
            );

            oscillator.connect(gain);
            gain.connect(masterGain);

            activeOscillators.add(oscillator);
            oscillator.start(time);
            oscillator.stop(time + duration + 0.01);

            oscillator.onended = () => {
                activeOscillators.delete(oscillator);
                oscillator.disconnect();
                gain.disconnect();
            };

        });

    }

    window.ggcPlaySound = playSound;

    /* =====================================
       EXISTING SOUND TOGGLE
    ===================================== */

    function updateToggle() {

        toggle.classList.toggle(
            "is-playing",
            soundEnabled
        );

        toggle.setAttribute(
            "aria-pressed",
            String(soundEnabled)
        );

        toggle.title = soundEnabled
            ? "Mute sound effects"
            : "Enable sound effects";

        if (masterGain) {

            masterGain.gain.setTargetAtTime(
                soundEnabled ? MASTER_VOLUME : 0,
                audioContext.currentTime,
                0.015
            );

        }

    }

    toggle.addEventListener("click", () => {

        soundEnabled = !soundEnabled;
        scheduledWhileSuspended = false;
        if (!soundEnabled) {
            for (const oscillator of activeOscillators) {
                try { oscillator.stop(); } catch {}
            }
        }
        try { localStorage.setItem("ggc-sound-v2", soundEnabled ? "on" : "off"); } catch {}



        updateToggle();

        if (soundEnabled) {
            initialiseAudio();
            playSound("welcome");
        }

    });

    updateToggle();
    window.addEventListener("pageshow", () => {
        try { soundEnabled = localStorage.getItem("ggc-sound-v2") !== "off"; } catch {}
        updateToggle();
    });
    document.addEventListener("pointerdown", (event) => {
        if (soundEnabled && event.pointerType === "mouse") initialiseAudio();
    }, {capture: true, passive: true});
    document.addEventListener("pointerup", () => {
        if (soundEnabled) initialiseAudio();
    }, {capture: true, passive: true});
    document.addEventListener("keydown", () => {
        if (soundEnabled) initialiseAudio();
    }, true);

    /* =====================================
       DIFFERENT INTERACTION SOUNDS
    ===================================== */

    document.addEventListener("click", (event) => {

        if (!soundEnabled) return;
        initialiseAudio();

        if (!(event.target instanceof Element)) return;

        const target = event.target.closest(
            "button, a, [role='button']"
        );

        if (!target || target === toggle) return;

        if (target.closest(
            ":disabled, [aria-disabled='true']"
        )) return;

        /* Interactive laptop */

        if (target.closest(".hero-monitor-trigger")) {

            playSound("success");
            return;

        }

        /* Mail button */

        if (target.closest("#ggcMailButton")) {

            playSound("mail");
            return;

        }

        /* Apply to Join GGC */

        if (target.closest(".ggc-footer-join")) {

            playSound("join");
            return;

        }

        /* Back to top */

        if (target.closest(".ggc-footer-top")) {

            playSound("backToTop");
            return;

        }

        /* Event carousel */

        if (target.closest(
            ".ggc-carousel-prev, " +
            ".ggc-carousel-next, " +
            ".ggc-carousel-dot, " +
            ".ggc-stack-card"
        )) {

            playSound("carousel");
            return;

        }

        /* Event year and category filters */

        if (target.closest(
            "[data-event-filter], " +
            "[data-event-year], " +
            "[data-event-category]"
        )) {

            playSound("filter");
            return;

        }

        /* About Us chapter navigation */

        if (target.closest(
            "#ga-pages, " +
            "#ga-dots, " +
            "#ga-next, " +
            "#ga-prev, " +
            "#ga-next-search, " +
            "#ga-explore-next, " +
            "#ga-reset, " +
            ".about-chapter-panel, " +
            ".about-chapter-prev, " +
            ".about-chapter-next"
        )) {

            playSound("chapter");
            return;

        }

        /* Horizontal navbar and vertical dock */

        if (target.closest(
            ".page header .back, .page header .brand, .navbar, " +
            "#ggcSideDock, " +
            ".nav-link, " +
            ".dock-link"
        )) {

            playSound("navigation");
            return;

        }

        /* Other buttons and links */

        playSound("click");

    }, true);

})();

/* ========================================
   GGC WELCOME MESSAGE INTERACTION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const mailButton = document.getElementById("ggcMailButton");
    const message = document.getElementById("ggcWelcomeMessage");
    const closeButton = document.getElementById("ggcMessageClose");

    if (!mailButton || !message || !closeButton) return;

    mailButton.setAttribute("aria-expanded", "false");
    mailButton.setAttribute("aria-controls", "ggcWelcomeMessage");

    /* Position message below the mail button */

    function positionMessage() {

        const rect = mailButton.getBoundingClientRect();
        const width = message.offsetWidth;

        const left = Math.max(
            16,
            Math.min(
                rect.right - width,
                window.innerWidth - width - 16
            )
        );

        message.style.left = `${left}px`;
        message.style.top = `${rect.bottom + 14}px`;

        message.style.maxHeight =
            `${Math.max(100, window.innerHeight - rect.bottom - 30)}px`;

        message.style.overflowY = "auto";
    }

    /* Open message */

    function openMessage() {

        message.hidden = false;
        mailButton.classList.remove("has-notification");
mailButton.style.setProperty("animation", "none", "important");
mailButton.style.setProperty("rotate", "0deg", "important");
mailButton.setAttribute("aria-label", "Open message");

        mailButton.setAttribute("aria-expanded", "true");

        positionMessage();

        // Remove unread notification badge
        const badge = mailButton.querySelector(
            ".ggc-notification-count"
        );

        if (badge) {
            badge.style.setProperty(
                "display", "none", "important"
            );
        }
    }

    /* Close message */

    function closeMessage(restoreFocus = false) {

        message.hidden = true;

        mailButton.setAttribute("aria-expanded", "false");

        if (restoreFocus) mailButton.focus();
    }

    /* Toggle when mail icon is clicked */

    mailButton.addEventListener("click", (event) => {

        event.preventDefault();
        event.stopImmediatePropagation();

        if (message.hidden) {
            openMessage();
        } else {
            closeMessage();
        }

    }, true);

    /* Close using X */

    closeButton.addEventListener("click", () => {
        closeMessage(true);
    });

    /* Close when clicking outside */

    document.addEventListener("click", (event) => {

        if (
            !message.hidden &&
            !message.contains(event.target) &&
            !mailButton.contains(event.target)
        ) {
            closeMessage();
        }

    });

    /* Close using Escape key */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && !message.hidden) {
            closeMessage(true);
        }

    });

    /* Maintain alignment when resizing */

    window.addEventListener("resize", () => {

        if (!message.hidden) {
            positionMessage();
        }

    });

    /* Close when scrolling away */

    window.addEventListener("scroll", () => {

        if (!message.hidden) {
            closeMessage();
        }

    }, { passive: true });

});
/* Mobile: Reposition welcome message button */

document.addEventListener("DOMContentLoaded", () => {

    const mailButton = document.getElementById("ggcMailButton");

    const actions = document.querySelector(
        "#home .ggc-glow-actions"
    );

    if (!mailButton || !actions) return;

    const originalPosition = document.createComment(
        "Original mail button position"
    );

    mailButton.before(originalPosition);

    const mobile = window.matchMedia("(max-width: 768px)");

    function repositionMailButton() {

        if (mobile.matches) {
            actions.prepend(mailButton);
        } else {
            originalPosition.after(mailButton);
        }

    }

    repositionMailButton();

    mobile.addEventListener("change", repositionMailButton);

});
/* GGC - Mobile navigation active state */

document.addEventListener("DOMContentLoaded", () => {

    const mobile = window.matchMedia("(max-width: 768px)");

    const links = document.querySelectorAll(
        ".site-header .nav-link"
    );

    links.forEach(link => {

        link.addEventListener("click", () => {

            if (!mobile.matches) return;

            links.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

});
/* GGC - Mobile automatic navigation tracking */

document.addEventListener("DOMContentLoaded", () => {

    const mobile = window.matchMedia("(max-width: 768px)");

    const links = Array.from(
        document.querySelectorAll(".site-header .nav-link")
    );

    const sections = links.map(link => ({
        link,
        section: document.getElementById(
            link.getAttribute("href").substring(1)
        )
    })).filter(item => item.section);

    let ticking = false;

    function updateNavigation() {

        ticking = false;

        if (!mobile.matches || !sections.length) return;

        const readingLine = window.innerHeight * 0.35;

        let current = sections[0];

        sections.forEach(item => {
            if (
                item.section.getBoundingClientRect().top
                <= readingLine
            ) {
                current = item;
            }
        });

        links.forEach(link => {

            const active = link === current.link;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });
    }

    function queueUpdate() {

        if (ticking) return;

        ticking = true;

        requestAnimationFrame(updateNavigation);
    }

    window.addEventListener("scroll", queueUpdate, {
        passive: true
    });

    window.addEventListener("resize", queueUpdate);
    window.addEventListener("pageshow", queueUpdate);

    updateNavigation();

});