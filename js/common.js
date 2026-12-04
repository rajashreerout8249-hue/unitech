/* =========================================================
   UNITECH REFRIGERATION - COMMON JAVASCRIPT
   Mobile menu, service dropdown, reveal animation, counters,
   testimonial slider and forms.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ================= MOBILE MAIN MENU ================= */
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');

  if (menuButton && menu) {
    menuButton.addEventListener('click', function () {
      const opened = menu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });
  }

  /* ================= SERVICE DROPDOWN ON MOBILE ================= */
  document.querySelectorAll('.has-dropdown').forEach(function (item) {
    const trigger = item.querySelector('.service-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', function (event) {
      if (window.innerWidth <= 900) {
<<<<<<< HEAD
        const rect = trigger.getBoundingClientRect();
        const tappedArrow = (event.clientX >= rect.right - 56);
        if (!tappedArrow) return; /* tap on "Service" text opens the Services page */
=======
>>>>>>> d6e5e0a31bef4c8aa0adb47b0513eb9ac6058785
        event.preventDefault();
        const opened = item.classList.toggle('open');
        trigger.setAttribute('aria-expanded', opened ? 'true' : 'false');
      }
    });
  });

  /* ================= SCROLL ANIMATIONS ================= */
  // Existing .reveal elements are preserved, and major sections/cards are
  // automatically animated when they enter the viewport.
  const animationTargets = document.querySelectorAll(
    'main > section, main > .section, main > .cta, .trust-grid > div, .grid-3 > .card, .feature, .gallery button, .service-layout > *, .about-stack, .about-visual, .cta-box, .testimonial-window, .testimonial, .contact-card'
  );

  animationTargets.forEach(function (element, index) {
    if (!element.classList.contains('scroll-animate')) {
      element.classList.add('scroll-animate');
    }
    if (element.parentElement && (element.parentElement.classList.contains('grid-3') || element.parentElement.classList.contains('trust-grid') || element.parentElement.classList.contains('feature-list'))) {
      element.parentElement.classList.add('scroll-stagger');
    }
    if (index % 3 === 1 && !element.classList.contains('reveal')) element.classList.add('from-left');
    if (index % 3 === 2 && !element.classList.contains('reveal')) element.classList.add('from-right');
  });

  const revealItems = document.querySelectorAll('.reveal, .scroll-animate');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px' });
    revealItems.forEach(function (element) { revealObserver.observe(element); });
  } else {
    revealItems.forEach(function (element) { element.classList.add('show'); });
  }

  /* ================= COUNTERS ================= */
  document.querySelectorAll('[data-count]').forEach(function (counter) {
    const target = Number(counter.dataset.count);
    let started = false;

    const startCounter = function () {
      if (started) return;
      started = true;
      let current = 0;
      const duration = 1300;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        current = Math.floor(target * (1 - Math.pow(1 - progress, 3)));
        counter.textContent = current + '+';
        if (progress < 1) requestAnimationFrame(tick);
        else counter.textContent = target + '+';
      }
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          startCounter();
          observer.disconnect();
        }
      }, { threshold: 0.4 });
      observer.observe(counter);
    } else startCounter();
  });

  /* ================= PORTFOLIO LIGHTBOX ================= */
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox ? lightbox.querySelector('img') : null;

  document.querySelectorAll('[data-lightbox]').forEach(function (button) {
    button.addEventListener('click', function () {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = button.dataset.lightbox;
      lightbox.classList.add('open');
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox || event.target.tagName === 'BUTTON') {
        lightbox.classList.remove('open');
      }
    });
  }

  /* ================= SIMPLE FORM FEEDBACK ================= */
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const message = form.querySelector('.message');
      if (message) message.textContent = 'Thank you! Your request is ready to send.';
      form.reset();
    });
  });

  /* ================= ACTIVE FIVE-MENU HIGHLIGHT ================= */
  const path = window.location.pathname.toLowerCase();
  const isAbout = /\/about(\/|$)/.test(path);
  const isServices = /\/services(\/|$)/.test(path);
  const isPortfolio = /\/portfolio(\/|$)/.test(path);
  const isContact = /\/contact(\/|$)/.test(path);
  const isHome = !isAbout && !isServices && !isPortfolio && !isContact;

  document.querySelectorAll('.menu > li > a').forEach(function (link) {
    const href = (link.getAttribute('href') || '').toLowerCase();
    const isHomeHref = href === 'index.html' || href === './' || href === '/' || href.endsWith('../index.html') || href.includes('home/index.html');
    if (href.includes('about/index.html') && isAbout) link.classList.add('active');
    else if (href.includes('services/index.html') && isServices) link.classList.add('active');
    else if (href.includes('portfolio/index.html') && isPortfolio) link.classList.add('active');
    else if (href.includes('contact/index.html') && isContact) link.classList.add('active');
    else if (isHome && isHomeHref) link.classList.add('active');
  });

  document.querySelectorAll('.service-dropdown a').forEach(function (link) {
    const href = (link.getAttribute('href') || '').toLowerCase();
    const match = href.match(/services\/([^/]+)\//);
    if (match && path.includes('/services/' + match[1])) {
      link.classList.add('active');
    }
  });
});

/* Final responsive navigation polish */
document.addEventListener('DOMContentLoaded', function(){
  const menu = document.querySelector('.menu');
  const toggle = document.querySelector('.menu-toggle');
  if (!menu || !toggle) return;
  menu.querySelectorAll('a:not(.service-trigger)').forEach(function(link){
    link.addEventListener('click', function(){
      if(window.innerWidth <= 900){
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
      }
    });
  });
  window.addEventListener('resize', function(){
    if(window.innerWidth > 900){
      menu.classList.remove('open');
      document.querySelectorAll('.has-dropdown').forEach(function(item){item.classList.remove('open');});
      toggle.setAttribute('aria-expanded','false');
    }
  });
});

/* ================= FLOATING QUICK-CONTACT BUTTONS ================= */
/* Edit the three values below to change the number / address everywhere. */
(function () {
  var PHONE_DISPLAY = '+91 7978702725';
  var PHONE_TEL = '+917978702725';
  var WA_NUMBER = '917978702725';
  var WA_TEXT = 'Hello Unitech, I need appliance repair service.';
  var MAP_URL = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Sishu Vihar, Patia, Nandankanan Road, Bhubaneswar 751031');

  function init() {
    if (document.querySelector('.quick-contact')) return;
    var box = document.createElement('div');
    box.className = 'quick-contact';
    box.innerHTML =
      '<a class="qc-btn qc-call" href="tel:' + PHONE_TEL + '" aria-label="Call ' + PHONE_DISPLAY + '">' +
        '<i class="fa-solid fa-phone"></i><span class="qc-label">Call Now</span></a>' +
      '<a class="qc-btn qc-whatsapp" href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_TEXT) +
        '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">' +
<<<<<<< HEAD
        '<i class="fa-brands fa-whatsapp"></i><span class="qc-label">WhatsApp</span></a>';
=======
        '<i class="fa-brands fa-whatsapp"></i><span class="qc-label">WhatsApp</span></a>' +
      '<a class="qc-btn qc-location" href="' + MAP_URL + '" target="_blank" rel="noopener" aria-label="Open location in Google Maps">' +
        '<i class="fa-solid fa-location-dot"></i><span class="qc-label">Our Location</span></a>';
>>>>>>> d6e5e0a31bef4c8aa0adb47b0513eb9ac6058785
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
