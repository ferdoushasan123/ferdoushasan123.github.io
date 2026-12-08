
/* =========================================
   FERDOUS HASAN - PORTFOLIO
   JavaScript Functionality
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    }


    // 2. CLOSE MOBILE MENU AFTER CLICK

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navLinks) {
                navLinks.classList.remove("open");
            }

            if (menuToggle) {
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }

        });

    });


    // 3. ACTIVE NAVIGATION ON SCROLL

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navItems.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    // 4. DYNAMIC COPYRIGHT YEAR

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 5. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-text, .info-card, " +
        ".skill-card, .project-card, .research-main, " +
        ".topic-item, .timeline-item, .contact-box"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // 6. CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        if (
            navLinks &&
            menuToggle &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    // 7. PROFILE IMAGE FALLBACK

    const profileImage = document.querySelector(".profile-image");

    if (profileImage) {

        profileImage.addEventListener("error", function () {

            console.warn(
                "Profile image not found. Check assets/profile.png"
            );

        });

    }


    // 8. EMAIL CONTACT FORM

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonText = submitButton
                ? submitButton.textContent
                : "Send Message";

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            if (formStatus) {
                formStatus.textContent = "Sending your message...";
                formStatus.style.color = "#12A89D";
            }

            try {

                const formData = new FormData(contactForm);

                formData.append(
                    "_subject",
                    "New Portfolio Message - MD. Ferdous Hasan"
                );

                const response = await fetch(
                    "https://formsubmit.co/ajax/mdferdoushasan481@gmail.com",
                    {
                        method: "POST",
                        body: formData,
                        headers: {
                            "Accept": "application/json"
                        }
                    }
                );

                const result = await response.json();

                if (!response.ok || result.success !== "true") {
                    throw new Error(
                        result.message || "Message could not be sent."
                    );
                }

                if (formStatus) {
                    formStatus.textContent =
                        "Thank you! Your message has been sent successfully.";
                    formStatus.style.color = "#12A89D";
                }

                contactForm.reset();

            } catch (error) {

                console.error("Email sending error:", error);

                if (formStatus) {
                    formStatus.textContent =
                        "Sorry! Message could not be sent. Please try again or contact me through WhatsApp.";
                    formStatus.style.color = "#ff6b6b";
                }

            } finally {

                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }

            }

        });

    }


    // 9. CONSOLE MESSAGE

    console.log(
        "%c Welcome to MD. Ferdous Hasan's Portfolio! ",
        "background: #5685ff; color: white; padding: 10px; font-weight: bold;"
    );

});
