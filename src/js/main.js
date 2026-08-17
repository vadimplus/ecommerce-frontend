import '../css/style.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { loadComponent } from "./components";
import Swiper from "swiper";
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';


await loadComponent("header", "/components/header.html");
await loadComponent("burger", "/components/burger.html");
await loadComponent("footer", "/components/footer.html");


// Burger menu
const burgerMenu = document.querySelector(".burger-menu");
const mobileMenu = document.querySelector(".burgers");

burgerMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});


// header changed color to scroll
const header = document.querySelector(".headers");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 0);
});

const currentPath = window.location.pathname;

navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;

    if (linkPath === currentPath) {
        link.classList.add("active");
    }
});


// active page color header menu
const currentPage = window.location.pathname;

document.querySelectorAll(".nav-menu a, .list_el").forEach(link => {
    if (link.pathname === currentPage) {
        link.classList.add("active");
    }
});


// hero swiper index page
new Swiper(".hero-slider", {
    modules: [Pagination, Autoplay, EffectFade],
    effect: "fade",
    loop: true,
    autoplay: {
        delay: 5000,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});


// hero bottom section about page
const hero = document.querySelector('.hero_bottom');
const image = hero?.querySelector('.scroll_hero');

if (hero && image) {
    let currentY = 0;
    let targetY = 0;

    function animate() {
        currentY += (targetY - currentY);

        image.style.transform = `translate3d(0, ${currentY}%, 0)`;

        requestAnimationFrame(animate);
    }

    function updateParallax() {
        const rect = hero.getBoundingClientRect();

        let progress =
            (window.innerHeight - rect.top) /
            (window.innerHeight + rect.height);

        progress = Math.max(0, Math.min(1, progress));

        targetY = (progress - 0.5) * 100;
    }

    window.addEventListener('scroll', updateParallax);
    window.addEventListener('resize', updateParallax);

    updateParallax();
    animate();
}

// Footer date
document.getElementById("year").textContent = new Date().getFullYear();