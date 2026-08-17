/* ============ Preloader ============ */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 500);
});

/* ============ Navbar scroll state ============ */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  backToTop.classList.toggle('show', y > 500);
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ============ Mobile menu ============ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  })
);

/* ============ Scrollspy (active nav link) ============ */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navItems.forEach(link =>
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`)
  );
});

/* ============ Typing effect ============ */
const words = ['compelling copy.', 'persuasive content.', 'words that sell.', 'brand stories.', 'copy that converts.'];
const typingEl = document.getElementById('typing');
let wordIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = words[wordIndex];
  if (deleting) {
    typingEl.textContent = word.substring(0, charIndex--);
  } else {
    typingEl.textContent = word.substring(0, ++charIndex);
  }

  let delay = deleting ? 45 : 85;
  if (!deleting && charIndex === word.length) { delay = 1800; deleting = true; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; delay = 350; }
  setTimeout(type, delay);
}
type();

/* ============ Scroll reveal ============ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============ Animated counters ============ */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    const duration = 1600;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* ============ Portfolio filtering ============ */
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    portfolioItems.forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hide', !match);
      // Re-trigger reveal animation
      if (match) {
        item.classList.remove('visible');
        requestAnimationFrame(() => item.classList.add('visible'));
      }
    });
  });
});

/* ============ Testimonial slider ============ */
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let slideTimer;

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => { goToSlide(i); resetTimer(); });
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll('button');

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() { goToSlide((currentSlide + 1) % slides.length); }

function resetTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}
resetTimer();

/* ============ Contact form validation ============ */
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  // Clear previous errors
  [name, email, message].forEach(field => field.closest('.form-group').classList.remove('invalid'));

  if (name.value.trim().length < 2) {
    showError(name, 'Please enter your name.');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    showError(email, 'Please enter a valid email address.');
    valid = false;
  }
  if (message.value.trim().length < 10) {
    showError(message, 'Please tell me a bit more (at least 10 characters).');
    valid = false;
  }

  if (valid) {
    // Replace with your form backend / service (Formspree, EmailJS, etc.)
    successMsg.style.display = 'block';
    form.reset();
    setTimeout(() => (successMsg.style.display = 'none'), 6000);
  }
});

function showError(field, msg) {
  const group = field.closest('.form-group');
  group.classList.add('invalid');
  group.querySelector('.error-msg').textContent = msg;
}

// Clear error state as user types
document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(field => {
  field.addEventListener('input', () => field.closest('.form-group').classList.remove('invalid'));
});

/* ============ Footer year ============ */
document.getElementById('year').textContent = new Date().getFullYear();