document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const year = document.getElementById("year");

    // Hide the loading screen after the page finishes loading
    function hideLoader() {
        loader?.classList.add("hidden");
    }

    window.addEventListener("load", () => {
        window.setTimeout(hideLoader, 450);
    });

    if (document.readyState === "complete") {
        window.setTimeout(hideLoader, 450);
    }

    // Footer year
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Close the mobile menu
    function closeMenu() {
        menuToggle?.classList.remove("open");
        navLinks?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    }

    // Toggle the mobile menu
    menuToggle?.addEventListener("click", () => {
        if (!navLinks) {
            return;
        }

        const isOpen = navLinks.classList.toggle("open");
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the menu after selecting a navigation link
    navLinks?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close the menu with Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close the menu when the viewport becomes desktop-sized
    window.addEventListener("resize", () => {
        if (window.innerWidth > 720) {
            closeMenu();
        }
    });

    // Add reveal animations
    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-main, " +
        ".about-card, " +
        ".event-card, " +
        ".value-item, " +
        ".community-inner, " +
        ".contact-content"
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
            {
                threshold: 0.12
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    // Highlight the current section in desktop and mobile navigation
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
                        const target = link.getAttribute("href");
                        link.classList.toggle(
                            "active",
                            target === `#${entry.target.id}`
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

    // Report a missing image to the browser console
    document.querySelectorAll("img").forEach((image) => {
        image.addEventListener("error", () => {
            console.error("ASTRAA image could not load:", image.src);
        });
    });

    console.log("ASTRAA ESPORTS | WEBSITE READY");
});