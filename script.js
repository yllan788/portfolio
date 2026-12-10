// Interactions légères : ombre navbar, menu mobile, effet machine à écrire et lightbox galerie
document.addEventListener("DOMContentLoaded", () => {
    // 1. Ombre sur la barre de navigation au défilement
    const header = document.querySelector(".main-header");
    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("scrolled", window.scrollY > 15);
        });
    }

    // 2. Menu mobile
    const toggleBtn = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-header nav");
    if (toggleBtn && nav) {
        toggleBtn.addEventListener("click", () => {
            nav.classList.toggle("open");
        });
    }

    // 3. Effet machine à écrire sur la page d'accueil
    const typeTarget = document.getElementById("typewriter");
    if (typeTarget) {
        const phrases = [
            "Étudiant en 2ème année de BTS SIO (SLAM)",
            "Développement Web & Applicatif",
            "À la recherche d'un stage (11 janv. – 26 févr. 2027)"
        ];
        let phraseIndex = 0;
        let charIndex = phrases[0].length;
        let deleting = true;

        const tick = () => {
            const current = phrases[phraseIndex];
            if (deleting) {
                charIndex--;
                typeTarget.textContent = current.slice(0, charIndex);
                if (charIndex === 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    setTimeout(tick, 400);
                    return;
                }
                setTimeout(tick, 32);
            } else {
                charIndex++;
                typeTarget.textContent = current.slice(0, charIndex);
                if (charIndex === current.length) {
                    deleting = true;
                    setTimeout(tick, 1800);
                    return;
                }
                setTimeout(tick, 55);
            }
        };

        setTimeout(tick, 1800);
    }

    // 4. Lightbox simple pour la galerie des stages
    const galleryLinks = Array.from(document.querySelectorAll(".galerie-item a"));
    if (galleryLinks.length > 0) {
        const lightbox = document.createElement("div");
        lightbox.className = "lightbox";
        lightbox.innerHTML = `
            <div class="lightbox-contenu">
                <img src="" alt="">
                <div class="lightbox-caption"></div>
                <div class="lightbox-controls">
                    <button type="button" class="lightbox-btn" id="lb-prev">Précédent</button>
                    <button type="button" class="lightbox-btn" id="lb-close">Fermer</button>
                    <button type="button" class="lightbox-btn" id="lb-next">Suivant</button>
                </div>
            </div>
        `;
        document.body.appendChild(lightbox);

        const lbImg = lightbox.querySelector("img");
        const lbCaption = lightbox.querySelector(".lightbox-caption");
        let currentIndex = 0;

        const showImage = (index) => {
            currentIndex = (index + galleryLinks.length) % galleryLinks.length;
            const link = galleryLinks[currentIndex];
            const img = link.querySelector("img");
            const caption = link.querySelector("figcaption");
            lbImg.src = link.getAttribute("href");
            lbImg.alt = img ? img.alt : "";
            lbCaption.textContent = caption ? caption.textContent : "";
            lightbox.classList.add("open");
        };

        galleryLinks.forEach((link, idx) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                showImage(idx);
            });
        });

        lightbox.querySelector("#lb-prev").addEventListener("click", () => showImage(currentIndex - 1));
        lightbox.querySelector("#lb-next").addEventListener("click", () => showImage(currentIndex + 1));
        lightbox.querySelector("#lb-close").addEventListener("click", () => lightbox.classList.remove("open"));

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) lightbox.classList.remove("open");
        });

        document.addEventListener("keydown", (e) => {
            if (!lightbox.classList.contains("open")) return;
            if (e.key === "Escape") lightbox.classList.remove("open");
            if (e.key === "ArrowLeft") showImage(currentIndex - 1);
            if (e.key === "ArrowRight") showImage(currentIndex + 1);
        });
    }
});
