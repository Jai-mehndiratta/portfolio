// Smooth scroll for CTA and nav links
document.addEventListener("DOMContentLoaded", () => {
    const cta = document.getElementById("cta");
    const projectsSection = document.getElementById("projects");

    if (cta && projectsSection) {
        cta.addEventListener("click", () => {
            projectsSection.scrollIntoView({ behavior: "smooth" });
        });
    }

    // Smooth scroll for internal nav links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href").slice(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                event.preventDefault();
                targetEl.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Typing effect for hero
    const typingEl = document.getElementById("typing-text");
    if (typingEl) {
        const lines = [
            "Full-Stack Developer in the making",
            "Building projects, not just watching tutorials",
            "SRite · Pushing my skills in public"
        ];

        let lineIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeLoop() {
            const currentLine = lines[lineIndex];
            if (!isDeleting) {
                typingEl.textContent = currentLine.slice(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentLine.length) {
                    // pause at full line
                    setTimeout(() => (isDeleting = true), 800);
                }
            } else {
                typingEl.textContent = currentLine.slice(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    lineIndex = (lineIndex + 1) % lines.length;
                }
            }

            const speed = isDeleting ? 60 : 100;
            setTimeout(typeLoop, speed);
        }

        typeLoop();
    }
});
