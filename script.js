
document.addEventListener("DOMContentLoaded", () => {

    // PAGE LOADER
    const loader = document.getElementById("loader");

    function hideLoader() {
        loader?.classList.add("hidden");
    }

    window.addEventListener("load", () => {
        setTimeout(hideLoader, 500);
    });

    // Fallback in case the page load event already happened
    if (document.readyState === "complete") {
        setTimeout(hideLoader, 500);
    }

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {
        menuToggle?.classList.remove("open");
        navLinks?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    }

    menuToggle?.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navLinks?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // CURRENT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(
        ".section-heading, .about-main, .about-card, .event-card, .value-item, .community-inner, .contact-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }

    // ACTIVE NAVIGATION
    const sections = document.querySelectorAll("main section[id]");

    const navItems = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navItems.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );

                    });

                }

            });

        }, {
            rootMargin: "-25% 0px -60% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }

    // ESCAPE KEY CLOSES MOBILE MENU
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // LOGO ERROR CHECK
    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            console.error(
                "ASTRAA image could not load:",
                img.src
            );

        });

    });

    console.log(
        "ASTRAA ESPORTS | VERSION 2.1 | WEBSITE READY"
    );

});
