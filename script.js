document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const year = document.getElementById("year");
    const registrationForm = document.getElementById("registrationForm");

    // Footer year
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Mobile navigation
    function closeMenu() {
        menuToggle?.classList.remove("open");
        navLinks?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    }

    menuToggle?.addEventListener("click", () => {
        if (!navLinks) {
            return;
        }

        const isOpen = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 720) {
            closeMenu();
        }
    });

    // Scroll reveal animations
    const revealElements = document.querySelectorAll(
        ".section-heading, .about-main, .about-card, .event-card, " +
        ".value-item, .community-inner, .contact-content, " +
        ".registration-form, .follow-card"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    // Active navigation section
    const sections = document.querySelectorAll("main section[id]");
    const navItems = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    navItems.forEach((link) => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                });
            },
            {
                rootMargin: "-25% 0px -60% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }

    // Registration form placeholder protection
    if (registrationForm) {
        registrationForm.addEventListener("submit", (event) => {
            event.preventEvent = true;
            event.preventDefault();

            const status = document.getElementById("registrationStatus");

            if (status) {
                status.textContent =
                    "Registration is not open yet. This preview form cannot store or submit entries.";
            }
        });
    }

    // Missing image diagnostics
    document.querySelectorAll("img").forEach((image) => {
        image.addEventListener("error", () => {
            console.error("ASTRAA image could not load:", image.src);
        });
    });

    console.log("ASTRAA ESPORTS | WEBSITE READY");
});