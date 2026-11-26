/* ============================================================
   NGOAKO MALOWA — PORTFOLIO INTERACTIONS
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    /* ==================== ELEMENTS ==================== */

    const header = document.querySelector("header");
    const nav = document.querySelector("nav");
    const navLinks = document.querySelectorAll("nav ul a");
    const sections = document.querySelectorAll("section[id]");

    /* ==================== SCROLL REVEAL ==================== */

    const revealElements = document.querySelectorAll(
        ".about, .skills, .experience, .projects, .contact, .certifications, " +
        ".skill-box, .project-card, .info-card, .contact-card, " +
        ".experience-card, .certificate-card"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduceMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach((element, index) => {

            element.classList.add("hidden");

            element.style.transitionDelay =
                `${Math.min((index % 4) * 100, 300)}ms`;

            revealObserver.observe(element);

        });

    }

    /* ==================== ANIMATED COUNTERS ==================== */

    const counters = document.querySelectorAll(".info-card h3");

    const animateCounter = (element) => {

        const originalText = element.textContent.trim();

        const target = parseFloat(originalText.replace(/[^0-9.]/g, ""));

        const suffix = originalText.replace(/[0-9.]/g, "");

        if (isNaN(target)) return;

        const duration = 1800;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 4);

            const current = target * eased;

            element.textContent =
                (originalText.includes("%")
                    ? Math.round(current)
                    : Math.floor(current)) + suffix;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent = originalText;

            }

        };

        requestAnimationFrame(updateCounter);

    };

    if (!reduceMotion && "IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(entry.target);

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.7
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    }

    /* ==================== ACTIVE NAVIGATION ==================== */

    const updateActiveNavigation = () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            if (window.scrollY >= sectionTop - 160) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );

        });

    };

    /* ==================== SCROLL PROGRESS ==================== */

    const progressBar = document.createElement("div");

    progressBar.className = "progress-bar";

    document.body.appendChild(progressBar);

    const updateProgress = () => {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;

    };

    /* ==================== SCROLL TO TOP ==================== */

    const topButton = document.createElement("button");

    topButton.className = "scroll-top";

    topButton.type = "button";

    topButton.setAttribute("aria-label", "Scroll to top");

    topButton.innerHTML =
        '<i class="fa-solid fa-arrow-up"></i>';

    document.body.appendChild(topButton);

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth"
        });

    });

    const updateTopButton = () => {

        topButton.classList.toggle("show-top", window.scrollY > 500);

    };

    /* ==================== NAVBAR EFFECT ==================== */

    const updateHeader = () => {

        if (header) {

            header.classList.toggle("scrolled", window.scrollY > 40);

        }

    };

    /* ==================== SCROLL HANDLER ==================== */

    let ticking = false;

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(() => {

                updateProgress();

                updateActiveNavigation();

                updateTopButton();

                updateHeader();

                ticking = false;

            });

            ticking = true;

        }

    }, {
        passive: true
    });

    updateProgress();
    updateActiveNavigation();
    updateTopButton();
    updateHeader();

    /* ==================== MOBILE NAVIGATION ==================== */

    if (nav) {

        const menuButton = document.createElement("button");

        menuButton.className = "mobile-menu-toggle";

        menuButton.type = "button";

        menuButton.setAttribute("aria-label", "Open navigation menu");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

        const navList = nav.querySelector("ul");

        if (navList) {

            nav.insertBefore(menuButton, navList);

            menuButton.addEventListener("click", () => {

                const isOpen = nav.classList.toggle("menu-open");

                menuButton.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                menuButton.setAttribute(
                    "aria-label",
                    isOpen ? "Close navigation menu" : "Open navigation menu"
                );

                menuButton.innerHTML = isOpen
                    ? '<i class="fa-solid fa-xmark"></i>'
                    : '<i class="fa-solid fa-bars"></i>';

            });

            navLinks.forEach(link => {

                link.addEventListener("click", () => {

                    nav.classList.remove("menu-open");

                    menuButton.setAttribute("aria-expanded", "false");

                    menuButton.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );

                    menuButton.innerHTML =
                        '<i class="fa-solid fa-bars"></i>';

                });

            });

        }

    }

    /* ==================== PROJECT CARD TILT ==================== */

    const projectCards = document.querySelectorAll(".project-card");

    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {

        projectCards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -3;
                const rotateY = ((x - centerX) / centerX) * 3;

                card.style.transform =
                    `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            });

            card.addEventListener("mouseleave", () => {

                card.style.transform = "";

            });

        });

    }

    /* ==================== BUTTON RIPPLE EFFECT ==================== */

    const buttons = document.querySelectorAll(
        ".btn, .btn-outline, .nav-cta"
    );

    buttons.forEach(button => {

        button.addEventListener("click", event => {

            if (reduceMotion) return;

            const ripple = document.createElement("span");

            const rect = button.getBoundingClientRect();

            ripple.className = "button-ripple";

            ripple.style.left =
                `${event.clientX - rect.left}px`;

            ripple.style.top =
                `${event.clientY - rect.top}px`;

            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 650);

        });

    });

    /* ==================== PAGE READY ==================== */

    document.body.classList.add("page-loaded");

    console.log("Portfolio interactions loaded successfully.");

});
