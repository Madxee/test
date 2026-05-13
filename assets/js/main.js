import AOS from 'aos';
import 'aos/dist/aos.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Lenis from '@studio-freight/lenis';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Initialize AOS
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
});

// Loader & Intro
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  gsap.to(loader, {
    opacity: 0,
    duration: 1,
    ease: 'power2.inOut',
    onComplete: () => {
      loader.style.display = 'none';
      initHeroAnimation();
    }
  });
});

// Hero Animation
function initHeroAnimation() {
  const tl = gsap.timeline();
  
  tl.from('#hero-title', {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.out',
  })
  .from('#home p', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  }, '-=1')
  .from('#home .flex', {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
  }, '-=0.8');

  // Floating particles in hero
  const particleContainer = document.getElementById('hero-particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'absolute bg-orange-500/20 rounded-full blur-xl';
    const size = Math.random() * 50 + 10;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${Math.random() * 100}%`;
    particleContainer.appendChild(p);

    gsap.to(p, {
      x: `+=${Math.random() * 200 - 100}`,
      y: `+=${Math.random() * 200 - 100}`,
      duration: Math.random() * 10 + 5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }
}

// Navbar scroll logic
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('bg-[#111827]/90', 'h-16');
    nav.classList.remove('bg-transparent', 'h-20');
  } else {
    nav.classList.add('bg-transparent', 'h-20');
    nav.classList.remove('bg-[#111827]/90', 'h-16');
  }
  
  // Progress bar
  const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('scroll-progress').style.width = scrollPercent + '%';
});

// Custom Cursor
const cursor = document.getElementById('cursor-glow');
window.addEventListener('mousemove', (e) => {
  gsap.to(cursor, {
    left: e.clientX,
    top: e.clientY,
    duration: 0.5,
    ease: 'power2.out'
  });
});

// Mobile menu
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');
const mobileLinks = mobileMenu.querySelectorAll('a');

mobileToggle.addEventListener('click', () => {
  mobileMenu.classList.remove('translate-x-full');
});

mobileClose.addEventListener('click', () => {
  mobileMenu.classList.add('translate-x-full');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('translate-x-full');
  });
});

// Swiper Testimonials
new Swiper('.testimonial-slider', {
  modules: [Pagination, Autoplay],
  slidesPerView: 1,
  spaceBetween: 30,
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 5000,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 1,
    }
  }
});

// Counters Animation
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute('data-target'));
      const count = { val: 0 };
      gsap.to(count, {
        val: target,
        duration: 2,
        ease: 'power4.out',
        onUpdate: () => {
          entry.target.innerText = Math.round(count.val).toLocaleString();
        }
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// Music Logic
const musicToggle = document.getElementById('music-toggle');
const musicOnIcon = document.getElementById('music-on');
const musicOffIcon = document.getElementById('music-off');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

// Note: Background music needs user interaction to start in modern browsers
musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicOnIcon.classList.add('hidden');
    musicOffIcon.classList.remove('hidden');
  } else {
    bgMusic.play().catch(e => console.log("Audio play blocked", e));
    musicOnIcon.classList.remove('hidden');
    musicOffIcon.classList.add('hidden');
  }
  isPlaying = !isPlaying;
});

// Parallax Effects
gsap.to('#home img', {
  y: 100,
  scrollTrigger: {
    trigger: '#home',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  }
});

// Video Modal Logic
const videoBtn = document.querySelector('#video button');
const videoModal = document.getElementById('video-modal');
const closeModal = document.getElementById('close-modal');
const videoIframe = document.getElementById('video-iframe');

// For demo purposes, we'll use a placeholder video link
const demoVideo = "https://www.youtube.com/embed/dQw4w9WgXcQ"; // Placeholder

if (videoBtn) {
  videoBtn.addEventListener('click', () => {
    videoIframe.src = demoVideo;
    videoModal.classList.remove('opacity-0', 'pointer-events-none');
  });
}

closeModal.addEventListener('click', () => {
  videoModal.classList.add('opacity-0', 'pointer-events-none');
  videoIframe.src = "";
});

// CEO Experience Cards Animation
gsap.from('.prose .p-6', {
  scrollTrigger: {
    trigger: '#ceo',
    start: 'top 70%',
  },
  x: -50,
  opacity: 0,
  stagger: 0.2,
  duration: 1,
  ease: 'power3.out'
});

// Hover Tilt for Service Cards
const cards = document.querySelectorAll('.service-card');
cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.5,
      ease: 'power2.out'
    });
  });
  
  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  });
});

// Achievement badges float
gsap.to('.w-32.h-32', {
  y: -20,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});
