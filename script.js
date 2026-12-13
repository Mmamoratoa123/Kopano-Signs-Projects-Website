
// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// Automatic footer year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Gallery category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        galleryItems.forEach(item => {
            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }
        });
    });
});

// Contact form sends the enquiry to WhatsApp
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value.trim();
        const message = document.getElementById("message").value.trim();

        const enquiry =
            `Hello Kopano Signs and Projects.

My name is ${name}.
My phone number is ${phone}.
Service: ${service}.

Project details:
${message}`;

        const whatsappURL =
            "https://wa.me/27650337021?text=" +
            encodeURIComponent(enquiry);

        window.open(whatsappURL, "_blank");
    });
}

const projectImages = [
    "project-02.jpg",
    "project-04.jpg",
    "project-06.jpg",
    "project-07.jpg",
    "project-08.jpg",
    "project-09.jpg",
    "project-10.jpg",
    "project-12.jpg",
    "project-14.jpg",
    "project-15.jpg",
    "project-16.jpg",
    "project-18.jpg",
    "project-19.jpg",
    "project-24.jpg",
    "project-25.jpg",
    "project-27.jpg",
    "project-28.jpg",
    "project-31.jpg",
    "project-32.jpg",
    "project-35.jpg",
    "project-37.jpg",
    "project-38.jpg",
    "project-40.jpg",
    "project-41.jpg",
    "project-44.jpg",
    "project-46.jpg",
    "project-47.jpg",
    "project-52.jpg",
    "project-55.jpg",
    "project-56.jpg"
];

const gallery = document.getElementById("projectGallery");

if (gallery) {
    projectImages.forEach((filename, index) => {
        const card = document.createElement("div");
        card.className = "gallery-card";

        const image = document.createElement("img");
        image.src = `images/${filename}`;
        image.alt = `Kopano Signs and Projects photograph ${index + 1}`;
        image.loading = "lazy";

        card.appendChild(image);
        gallery.appendChild(card);

        card.addEventListener("click", () => openLightbox(index));
    });
}

let currentImage = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(index) {
    currentImage = index;
    showLightboxImage();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function showLightboxImage() {
    const filename = projectImages[currentImage];

    lightboxImage.src = `images/${filename}`;
    lightboxCaption.textContent =
        `Project photograph ${currentImage + 1} of ${projectImages.length}`;
}

function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.getElementById("lightboxClose")?.addEventListener(
    "click", closeLightbox
);

document.getElementById("lightboxPrev")?.addEventListener("click", () => {
    currentImage =
        (currentImage - 1 + projectImages.length) % projectImages.length;
    showLightboxImage();
});

document.getElementById("lightboxNext")?.addEventListener("click", () => {
    currentImage = (currentImage + 1) % projectImages.length;
    showLightboxImage();
});

lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
    if (!lightbox?.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();

    if (event.key === "ArrowRight") {
        currentImage = (currentImage + 1) % projectImages.length;
        showLightboxImage();
    }

    if (event.key === "ArrowLeft") {
        currentImage =
            (currentImage - 1 + projectImages.length) % projectImages.length;
        showLightboxImage();
    }
});
