document.addEventListener("DOMContentLoaded", () => {

    /* ================================
       NEXORA NAVIGATION
    ================================= */

    const navLinks = document.querySelectorAll(".navbar__pages a");
    const sections = document.querySelectorAll("section[id]");

    function updateActiveLink() {
        let currentSection = "";

        const scrollPosition = window.scrollY + 250;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {
                currentSection = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    }


    /* ================================
       SCROLL
    ================================= */

    window.addEventListener("scroll", updateActiveLink);


    /* ================================
       NAVIGATION CLICK
    ================================= */

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            navLinks.forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            history.pushState(null, "", targetId);
        });
    });


    /* ================================
       HASH O'ZGARGANDA
    ================================= */

    window.addEventListener("hashchange", () => {

        const hash = window.location.hash;

        if (!hash) {
            updateActiveLink();
            return;
        }

        navLinks.forEach((link) => {
            link.classList.remove("active");

            if (link.getAttribute("href") === hash) {
                link.classList.add("active");
            }
        });
    });


    /* ================================
       SAHIFA OCHILGANDA
    ================================= */

    function setInitialActiveLink() {

        const hash = window.location.hash;

        if (hash) {

            const target = document.querySelector(hash);

            if (target) {

                navLinks.forEach((link) => {
                    link.classList.remove("active");

                    if (link.getAttribute("href") === hash) {
                        link.classList.add("active");
                    }
                });

                return;
            }
        }

        updateActiveLink();
    }

    setInitialActiveLink();


    /* ================================
       CONTACT FORM VALIDATION
    ================================= */

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.querySelector("#name");
            const email = document.querySelector("#email");
            const subject = document.querySelector("#subject");
            const message = document.querySelector("#message");


            /* Eski xabarlarni o'chirish */

            document
                .querySelectorAll(".form-error, .form-success")
                .forEach((item) => {
                    item.remove();
                });


            /* Eski error classlarni o'chirish */

            document
                .querySelectorAll(".input-error")
                .forEach((input) => {
                    input.classList.remove("input-error");
                });


            let valid = true;


            /* NAME */

            if (name && name.value.trim() === "") {

                showError(
                    name,
                    "Please enter your name."
                );

                valid = false;
            }


            /* EMAIL */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email && email.value.trim() === "") {

                showError(
                    email,
                    "Please enter your email."
                );

                valid = false;

            } else if (
                email &&
                !emailPattern.test(email.value.trim())
            ) {

                showError(
                    email,
                    "Please enter a valid email."
                );

                valid = false;
            }


            /* SUBJECT */

            if (subject && subject.value.trim() === "") {

                showError(
                    subject,
                    "Please enter a subject."
                );

                valid = false;
            }


            /* MESSAGE */

            if (message && message.value.trim() === "") {

                showError(
                    message,
                    "Please enter your message."
                );

                valid = false;
            }


            /* SUCCESS */

            if (valid) {

                showSuccess();

                contactForm.reset();
            }
        });


        /* ================================
           SHOW ERROR
        ================================= */

        function showError(input, message) {

            const error = document.createElement("span");

            error.className = "form-error";
            error.textContent = message;

            input.parentElement.appendChild(error);

            input.classList.add("input-error");
        }


        /* ================================
           SHOW SUCCESS
        ================================= */

        function showSuccess() {

            const success = document.createElement("div");

            success.className = "form-success";

            success.textContent =
                "✓ Message sent successfully!";

            contactForm.prepend(success);

            setTimeout(() => {
                success.remove();
            }, 4000);
        }
    }


    /* ================================
       SCROLL REVEAL
    ================================= */

    const revealElements = document.querySelectorAll(
        ".section-subtitle, " +
        ".home__content, " +
        ".about__content, " +
        ".skill-card, " +
        ".project-card, " +
        ".education-card, " +
        ".contact-info, " +
        ".contact-form-wrapper"
    );


    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("show");

                            revealObserver.unobserve(
                                entry.target
                            );
                        }
                    });
                },
                {
                    threshold: 0.15
                }
            );


        revealElements.forEach((element) => {

            element.classList.add("reveal");

            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach((element) => {
            element.classList.add("show");
        });
    }


    /* ================================
       MOBILE MENU
    ================================= */

    const menuButton =
        document.querySelector(".mobile-menu-btn");

    const header =
        document.querySelector(".header");


    if (menuButton && header) {

        /* Overlay yaratish */

        const overlay =
            document.createElement("div");

        overlay.className = "mobile-overlay";

        document.body.appendChild(overlay);


        /* OPEN MENU */

        function openMenu() {

            header.classList.add("active");

            overlay.classList.add("active");

            menuButton.classList.add("active");

            menuButton.setAttribute(
                "aria-expanded",
                "true"
            );
        }


        /* CLOSE MENU */

        function closeMenu() {

            header.classList.remove("active");

            overlay.classList.remove("active");

            menuButton.classList.remove("active");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );
        }


        /* TOGGLE MENU */

        function toggleMenu() {

            if (header.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        }


        /* MENU BUTTON */

        menuButton.addEventListener(
            "click",
            toggleMenu
        );


        /* OVERLAY */

        overlay.addEventListener(
            "click",
            closeMenu
        );


        /* NAVIGATION LINK */

        navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                if (window.innerWidth <= 768) {
                    closeMenu();
                }
            });
        });


        /* ESCAPE KEY */

        document.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Escape" &&
                    header.classList.contains("active")
                ) {
                    closeMenu();
                }
            }
        );


        /* RESIZE */

        window.addEventListener(
            "resize",
            () => {

                if (window.innerWidth > 768) {
                    closeMenu();
                }
            }
        );
    }

});