// ─── LONDHE BAKERS — MAIN JS ───

const WHATSAPP_NUMBER = '919767566300';

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
}

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ──
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── Mobile hamburger toggle ──
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      const spans = hamburger.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
  }

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal');
  const observer  = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));

  // ── Hero background parallax ──
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBg.style.transform = `scale(1.05) translateY(${y * 0.18}px)`;
    });
  }

  // ── Active nav link ──
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // ── Homepage brand introduction ──
  const splash = document.getElementById('homeSplash');
  if (splash) {
    const skipIntro = document.getElementById('skipIntro');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let introAlreadyShown = false;
    try {
      introAlreadyShown = sessionStorage.getItem('londheSplashShown') === 'true';
    } catch {}

    if (introAlreadyShown || prefersReducedMotion) {
      splash.remove();
    } else {
      try {
        sessionStorage.setItem('londheSplashShown', 'true');
      } catch {}
      const closeSplash = () => splash.remove();
      splash.addEventListener('animationend', event => {
        if (event.target === splash && event.animationName === 'splash-out') closeSplash();
      });
      skipIntro?.addEventListener('click', closeSplash, { once: true });
      window.setTimeout(closeSplash, 3700);
    }
  }

  // ── Homepage product carousel ──
  const carousel = document.getElementById('productCarousel');
  if (carousel) {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const realSlideCount = slides.length - 1;
    const lastClone = slides[realSlideCount - 1].cloneNode(true);
    lastClone.setAttribute('aria-hidden', 'true');
    lastClone.querySelector('img').alt = '';
    track.insertBefore(lastClone, slides[0]);
    let activeSlide = 0;
    let autoSlide;
    let touchStartX = 0;
    let resetAfterLoop = false;

    function updateCarousel(withTransition = true) {
      track.style.transition = withTransition ? '' : 'none';
      const physicalSlide = activeSlide < 0 ? 0 : activeSlide >= realSlideCount ? realSlideCount + 1 : activeSlide + 1;
      track.style.transform = `translateX(-${physicalSlide * 100}%)`;
      dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, index) => {
        dot.setAttribute('aria-current', String(index === activeSlide));
      });
    }

    function moveCarousel(direction) {
      if (resetAfterLoop) return;
      activeSlide += direction;
      updateCarousel();
      if (activeSlide === realSlideCount) {
        resetAfterLoop = true;
        window.setTimeout(() => {
          activeSlide = 0;
          updateCarousel(false);
          requestAnimationFrame(() => {
            track.style.transition = '';
            resetAfterLoop = false;
          });
        }, 720);
      } else if (activeSlide < 0) {
        resetAfterLoop = true;
        window.setTimeout(() => {
          activeSlide = realSlideCount - 1;
          updateCarousel(false);
          requestAnimationFrame(() => {
            track.style.transition = '';
            resetAfterLoop = false;
          });
        }, 720);
      }
    }

    function startAutoSlide() {
      window.clearInterval(autoSlide);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      autoSlide = window.setInterval(() => moveCarousel(1), 3000);
    }

    for (let index = 0; index < realSlideCount; index += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Show product photo ${index + 1}`);
      dot.setAttribute('aria-current', String(index === 0));
      dot.addEventListener('click', () => {
        if (resetAfterLoop) return;
        activeSlide = index;
        updateCarousel();
        startAutoSlide();
      });
      dotsContainer.appendChild(dot);
    }
    updateCarousel(false);

    carousel.addEventListener('mouseenter', () => window.clearInterval(autoSlide));
    carousel.addEventListener('mouseleave', startAutoSlide);
    carousel.addEventListener('focusin', () => window.clearInterval(autoSlide));
    carousel.addEventListener('focusout', event => {
      if (!carousel.contains(event.relatedTarget)) startAutoSlide();
    });
    carousel.querySelector('.carousel-prev').addEventListener('click', () => { moveCarousel(-1); startAutoSlide(); });
    carousel.querySelector('.carousel-next').addEventListener('click', () => { moveCarousel(1); startAutoSlide(); });
    carousel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        moveCarousel(event.key === 'ArrowRight' ? 1 : -1);
        startAutoSlide();
      }
    });
    carousel.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', event => {
      const distance = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(distance) > 40) {
        moveCarousel(distance < 0 ? 1 : -1);
        startAutoSlide();
      }
    }, { passive: true });
    startAutoSlide();
  }

  // ── Franchise interest form → WhatsApp ──
  const franchiseForm = document.getElementById('franchiseForm');
  if (franchiseForm) {
    franchiseForm.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(franchiseForm);
      const lines = [
        'Hello Londhe Bakers, I would like to register my interest in a franchise.',
        `Name: ${data.get('fname')} ${data.get('lname')}`,
        `Phone: ${data.get('phone')}`,
        `Preferred town/city: ${data.get('city')}`,
      ];
      const about = String(data.get('experience') || '').trim();
      if (about) lines.push(`About me: ${about}`);
      openWhatsApp(lines.join('\n'));
    });
  }

  // ── Contact form → WhatsApp ──
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const lines = [
        `Hello Londhe Bakers, this is ${data.get('cname')}.`,
        `Topic: ${data.get('csubject')}`,
      ];
      const phone = String(data.get('cphone') || '').trim();
      if (phone) lines.push(`Phone: ${phone}`);
      lines.push('', String(data.get('cmessage')));
      openWhatsApp(lines.join('\n'));
    });
  }

});
