// Home Page Logic for Stackly Academy

document.addEventListener('DOMContentLoaded', () => {
  // --- Hero Advanced Search Submit Handler ---
  const heroSearchBtn = document.getElementById('hero-search-btn');
  if (heroSearchBtn) {
    heroSearchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  // --- Statistics Counters ---
  const statItems = document.querySelectorAll('.stat-num');
  if (statItems.length > 0) {
    const startCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      let count = 0;
      const duration = 2000; // 2 seconds
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const timer = setInterval(() => {
        count += Math.ceil(target / (duration / stepTime));
        if (count >= target) {
          el.innerText = target + suffix;
          clearInterval(timer);
        } else {
          el.innerText = count + suffix;
        }
      }, stepTime);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statItems.forEach(item => counterObserver.observe(item));
  }

  // --- Testimonials Slider ---
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.querySelector('.slider-dots');
  
  if (slides.length > 0 && dotsContainer) {
    let currentSlide = 0;
    let slideInterval;

    // Generate indicator dots
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      if (index === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetTimer();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    const goToSlide = (n) => {
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      currentSlide = (n + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
      goToSlide(currentSlide + 1);
    };

    const startTimer = () => {
      slideInterval = setInterval(nextSlide, 5000); // 5 seconds
    };

    const resetTimer = () => {
      clearInterval(slideInterval);
      startTimer();
    };

    startTimer();
  }

  // --- FAQ Accordions ---
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = header.nextElementSibling;
      const isActive = item.classList.contains('active');
      
      // Close all other accordion items
      document.querySelectorAll('.accordion-item').forEach(acc => {
        acc.classList.remove('active');
        acc.querySelector('.accordion-content').style.maxHeight = null;
      });
      
      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = `${content.scrollHeight}px`;
      }
    });
  });

  // ==========================================
  // --- ENHANCED ANIMATIONS ENGINE FOR HERO ---
  // ==========================================

  // 1. Canvas Particles Background (Brain Synapses Network)
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let mouse = { x: null, y: null, radius: 150 };

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      initParticles();
    };
    window.addEventListener('resize', handleResize);

    const heroSec = document.getElementById('hero-section');
    if (heroSec) {
      heroSec.addEventListener('mousemove', (e) => {
        const rect = heroSec.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      heroSec.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
      });
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        this.alpha = Math.random() * 0.4 + 0.2;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Interaction with cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= dx * force * 0.03;
            this.y -= dy * force * 0.03;
          }
        }
      }
      draw() {
        ctx.fillStyle = `rgba(217, 167, 74, ${this.alpha})`; // Academic Gold
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      const density = Math.min(Math.floor((width * height) / 18000), 75);
      particles = [];
      for (let i = 0; i < density; i++) {
        particles.push(new Particle());
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = (110 - dist) / 110 * 0.15;
            ctx.strokeStyle = `rgba(13, 148, 136, ${alpha})`; // Scholastic Teal
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    };

    initParticles();
    animateParticles();
  }

  // 2. Cursor-Based Parallax Movement with Lerp (Inertia)
  const heroSec = document.getElementById('hero-section');
  const parallaxBg = document.querySelector('.hero-bg');
  const blob1 = document.querySelector('.hero-blob-1');
  const blob2 = document.querySelector('.hero-blob-2');
  const heroLeft = document.querySelector('.hero-left');
  const heroRight = document.querySelector('.hero-right');
  const statCard1 = document.querySelector('.stat-card-1');
  const statCard2 = document.querySelector('.stat-card-2');

  let mousePos = { x: 0, y: 0 };
  let currentOffset = { bgX: 0, bgY: 0, b1X: 0, b1Y: 0, b2X: 0, b2Y: 0, lX: 0, lY: 0, rX: 0, rY: 0, s1X: 0, s1Y: 0, s2X: 0, s2Y: 0 };

  if (heroSec) {
    heroSec.addEventListener('mousemove', (e) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mousePos.x = (e.clientX - w / 2) / (w / 2); // -1 to 1
      mousePos.y = (e.clientY - h / 2) / (h / 2); // -1 to 1
    });

    heroSec.addEventListener('mouseleave', () => {
      mousePos.x = 0;
      mousePos.y = 0;
    });

    const updateParallax = () => {
      const targets = {
        bgX: mousePos.x * -18, bgY: mousePos.y * -18,
        b1X: mousePos.x * 40, b1Y: mousePos.y * 40,
        b2X: mousePos.x * -35, b2Y: mousePos.y * -35,
        lX: mousePos.x * 12, lY: mousePos.y * 12,
        rX: mousePos.x * -12, rY: mousePos.y * -12,
        s1X: mousePos.x * 28, s1Y: mousePos.y * 28,
        s2X: mousePos.x * -28, s2Y: mousePos.y * -28
      };

      const lerpSpeed = 0.07; // Smoothness factor
      currentOffset.bgX += (targets.bgX - currentOffset.bgX) * lerpSpeed;
      currentOffset.bgY += (targets.bgY - currentOffset.bgY) * lerpSpeed;
      currentOffset.b1X += (targets.b1X - currentOffset.b1X) * lerpSpeed;
      currentOffset.b1Y += (targets.b1Y - currentOffset.b1Y) * lerpSpeed;
      currentOffset.b2X += (targets.b2X - currentOffset.b2X) * lerpSpeed;
      currentOffset.b2Y += (targets.b2Y - currentOffset.b2Y) * lerpSpeed;
      currentOffset.lX += (targets.lX - currentOffset.lX) * lerpSpeed;
      currentOffset.lY += (targets.lY - currentOffset.lY) * lerpSpeed;
      currentOffset.rX += (targets.rX - currentOffset.rX) * lerpSpeed;
      currentOffset.rY += (targets.rY - currentOffset.rY) * lerpSpeed;
      currentOffset.s1X += (targets.s1X - currentOffset.s1X) * lerpSpeed;
      currentOffset.s1Y += (targets.s1Y - currentOffset.s1Y) * lerpSpeed;
      currentOffset.s2X += (targets.s2X - currentOffset.s2X) * lerpSpeed;
      currentOffset.s2Y += (targets.s2Y - currentOffset.s2Y) * lerpSpeed;

      if (parallaxBg) parallaxBg.style.transform = `scale(1.1) translate(${currentOffset.bgX}px, ${currentOffset.bgY}px)`;
      if (blob1) blob1.style.transform = `translate(${currentOffset.b1X}px, ${currentOffset.b1Y}px)`;
      if (blob2) blob2.style.transform = `translate(${currentOffset.b2X}px, ${currentOffset.b2Y}px)`;
      if (heroLeft) heroLeft.style.transform = `translate(${currentOffset.lX}px, ${currentOffset.lY}px)`;
      if (heroRight) heroRight.style.transform = `translate(${currentOffset.rX}px, ${currentOffset.rY}px)`;
      if (statCard1) statCard1.style.transform = `translate(${currentOffset.s1X}px, ${currentOffset.s1Y}px)`;
      if (statCard2) statCard2.style.transform = `translate(${currentOffset.s2X}px, ${currentOffset.s2Y}px)`;

      requestAnimationFrame(updateParallax);
    };
    updateParallax();
  }

  // 3. 3D Tilt Effect on Hover Cards
  const tiltCards = document.querySelectorAll('#hero-search-panel, .hero-media-wrapper');
  tiltCards.forEach(card => {
    card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease';
    
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const normX = (x / rect.width) * 2 - 1;
      const normY = (y / rect.height) * 2 - 1;

      const maxTilt = 8; // degrees
      const rotX = -normY * maxTilt;
      const rotY = normX * maxTilt;

      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  // 4. Page Load Sequence Trigger
  if (heroSec) {
    setTimeout(() => {
      heroSec.classList.add('hero-loaded');
    }, 100);
  }
});
