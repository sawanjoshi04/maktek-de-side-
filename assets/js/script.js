// 3D Antigravity Background Animation (Stars)
// NOTE: The 3D Core is now pure CSS in style.css

const canvas = document.getElementById("bg-canvas");
if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height;
    let particles = [];

    // Resize Canvas
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    // Particle Class
    class Star {
        constructor() {
            this.reset();
            this.y = Math.random() * height;
        }

        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 100;
            this.z = Math.random() * 2 + 0.5;
            this.size = Math.random() * 1.5;
            this.color = Math.random() > 0.8 ? "#00f3ff" : "rgba(255,255,255,0.3)";
            this.speed = (Math.random() * 0.5 + 0.2) * this.z;
        }

        update() {
            this.y -= this.speed;
            if (this.y < -10) {
                this.reset();
            }
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = Math.min(1, this.y / 100);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * this.z, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    function initStars() {
        particles = [];
        for (let i = 0; i < 100; i++) {
            particles.push(new Star());
        }
    }

    function animateStars() {
        ctx.fillStyle = "rgba(5, 5, 8, 0.2)";
        ctx.fillRect(0, 0, width, height);
        particles.forEach((p) => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateStars);
    }

    initStars();
    animateStars();
}

// -------------------------------------------------------------------
// Intersection Observer for Cinematic Reveals
// -------------------------------------------------------------------
const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15,
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
        }
    });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-zoom");
    revealElements.forEach((el) => observer.observe(el));
});

// -------------------------------------------------------------------
// 4D Atom Pointer Parallax (interactive depth tilt)
// -------------------------------------------------------------------
const heroVisual = document.querySelector(".hero-visual");
const atomStage = document.querySelector(".atom-stage");

if (heroVisual && atomStage && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    heroVisual.addEventListener("pointermove", (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        atomStage.style.setProperty("--tilt-y", (px * 24).toFixed(2) + "deg");
        atomStage.style.setProperty("--tilt-x", (-py * 18).toFixed(2) + "deg");
    });

    heroVisual.addEventListener("pointerleave", () => {
        atomStage.style.setProperty("--tilt-x", "0deg");
        atomStage.style.setProperty("--tilt-y", "0deg");
    });
}

// -------------------------------------------------------------------
// Mobile Menu & Navbar
// -------------------------------------------------------------------
const menuToggle = document.querySelector(".navbar-toggle");
const navMenu = document.querySelector(".navbar-menu");
const navbar = document.querySelector(".navbar");

if (menuToggle && navMenu) {
    const closeMenu = () => {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    };

    const openMenu = () => {
        navMenu.classList.add("active");
        menuToggle.classList.add("active");
        menuToggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-open");
    };

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (navMenu.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
        if (!navMenu.classList.contains("active")) return;
        if (navMenu.contains(e.target) || menuToggle.contains(e.target)) return;
        closeMenu();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 990) closeMenu();
    });
}

if (navbar) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
}
