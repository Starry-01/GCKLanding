/* =========================
   LOADING SCREEN
========================= */

const loadingScreen =
    document.querySelector("#loading-screen");

document.body.classList.add("loading");


window.addEventListener("load", () => {

    setTimeout(() => {

        if (loadingScreen) {

            loadingScreen.classList.add("hidden");

        }

        document.body.classList.remove("loading");

    }, 1000);

});


/* =========================
   MOBILE MENU
========================= */

const menuButton =
    document.querySelector(".menu-button");

const mobileMenu =
    document.querySelector(".mobile-menu");

const mobileLinks =
    document.querySelectorAll(".mobile-menu a");


if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");

    });

}


mobileLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

    });

});


/* =========================
   NAVBAR ON SCROLL
========================= */

const navbar =
    document.querySelector(".navbar");


if (navbar) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });

}


/* =========================
   SCROLL REVEAL
========================= */

/*
   The Projects section is excluded on purpose: its cards animate
   individually, so animating the section too would double up.
   The reveal class is only added when IntersectionObserver exists,
   so content stays visible in browsers without it.
*/

const revealElements =
    document.querySelectorAll(
        ".section:not(.projects), .project-card, .philosophy, .service-item, .contact"
    );


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(
            (entries) => {

                let cardIndex = 0;


                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    const element = entry.target;


                    /* Slight stagger for cards revealed together */

                    if (element.classList.contains("project-card")) {

                        element.style.transitionDelay =
                            `${Math.min(cardIndex, 2) * 100}ms`;

                        cardIndex++;

                    }


                    element.classList.add("visible");


                    revealObserver.unobserve(element);

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -5% 0px"
            }
        );


    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


/* =========================
   PROJECT LIGHTBOX
========================= */

const lightbox =
    document.querySelector(".lightbox");


if (lightbox && typeof lightbox.showModal === "function") {

    const lightboxImage =
        lightbox.querySelector(".lightbox-image");

    const lightboxName =
        lightbox.querySelector(".lightbox-name");

    const lightboxDescription =
        lightbox.querySelector(".lightbox-description");

    const lightboxMeta =
        lightbox.querySelector(".lightbox-meta");

    const lightboxClose =
        lightbox.querySelector(".lightbox-close");


    document
        .querySelectorAll(".project-zoom")
        .forEach((button) => {

            button.addEventListener("click", () => {

                const card =
                    button.closest(".project-card");

                const image =
                    button.querySelector("img");


                lightboxImage.src = image.currentSrc || image.src;

                lightboxImage.alt = image.alt;

                lightboxName.textContent =
                    card.querySelector(".project-name")
                        .textContent.trim();

                lightboxDescription.textContent =
                    card.querySelector(".project-description")
                        .textContent.trim();


                lightboxMeta.replaceChildren();

                card
                    .querySelectorAll(".project-meta span")
                    .forEach((item) => {

                        const span =
                            document.createElement("span");

                        span.textContent =
                            item.textContent.trim();

                        lightboxMeta.appendChild(span);

                    });


                document.body.classList.add("lightbox-open");

                lightbox.showModal();

            });

        });


    lightboxClose.addEventListener("click", () => {

        lightbox.close();

    });


    /* Clicking the dark area outside the photo closes it */

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });


    /* Also runs when Escape closes the dialog */

    lightbox.addEventListener("close", () => {

        document.body.classList.remove("lightbox-open");

        lightboxImage.removeAttribute("src");

    });

}


/* =========================
   HERO IMAGE MOVEMENT
========================= */

const hero =
    document.querySelector(".hero");

const heroImage =
    document.querySelector(".hero-image");


if (hero && heroImage) {

    hero.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                hero.getBoundingClientRect();


            const x =
                (event.clientX - rect.left) /
                rect.width -
                0.5;


            const y =
                (event.clientY - rect.top) /
                rect.height -
                0.5;


            heroImage.style.transform =
                `translate(
                    ${x * 6}px,
                    ${y * 6}px
                )`;

        }
    );


    hero.addEventListener(
        "mouseleave",
        () => {

            heroImage.style.transform =
                "translate(0, 0)";

        }
    );

}


/* =========================
   FOOTER YEAR
========================= */

const footerYear =
    document.querySelector(".footer-year");


if (footerYear) {

    footerYear.textContent =
        new Date().getFullYear();

}


/* =========================
   SMOOTH ANCHOR LINKS
========================= */

const anchorLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


anchorLinks.forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (target) {

                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

});
