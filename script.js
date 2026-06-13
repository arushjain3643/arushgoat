(function() {
  // WHATSAPP POPUP
  var waPopup = document.getElementById('wa-popup');
  var popupShown = false;
  function showWaPopup() {
    if (popupShown) return;
    popupShown = true;
    waPopup.style.opacity = '1';
    waPopup.style.transform = 'translateY(0) scale(1)';
    waPopup.style.pointerEvents = 'all';
  }
  window.closeWaPopup = function() {
    waPopup.style.opacity = '0';
    waPopup.style.transform = 'translateY(20px) scale(0.95)';
    waPopup.style.pointerEvents = 'none';
  };
  setTimeout(showWaPopup, 5000);
  // Also show when user is about to leave (mouse near top)
  document.addEventListener('mouseleave', function(e) {
    if (e.clientY < 50) showWaPopup();
  });

  // CURSOR
  var dot = document.getElementById('cursor-dot');
  var ring = document.getElementById('cursor-ring');
  var mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  function tickRing() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(tickRing);
  }
  tickRing();

  // LOADER
  var loaderEl = document.getElementById('loader');
  var barEl = document.getElementById('loader-bar');
  var pctEl = document.getElementById('loader-pct');
  var progress = 0;
  var started = false;

  function startLoader() {
    started = true;
    var spans = document.querySelectorAll('#loaderLogo span');
    spans.forEach(function(s, i) {
      setTimeout(function() { s.classList.add('show'); }, 150 + i * 55);
    });
    setTimeout(function() { document.getElementById('loaderSub').classList.add('show'); }, 900);
    
    var iv = setInterval(function() {
      progress += Math.random() * 9 + 3;
      if (progress >= 100) {
        progress = 100;
        clearInterval(iv);
        barEl.style.width = '100%';
        pctEl.textContent = '100%';
        setTimeout(function() {
          loaderEl.classList.add('hide');
          setTimeout(function() {
            loaderEl.style.display = 'none';
            triggerHero();
          }, 1000);
        }, 500);
        return;
      }
      barEl.style.width = progress + '%';
      pctEl.textContent = Math.floor(progress) + '%';
    }, 80);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startLoader);
  } else {
    startLoader();
  }

  // HERO ANIMATIONS
  function triggerHero() {
    document.getElementById('hero-eye').classList.add('show');
    ['ht1','ht2','ht3'].forEach(function(id) {
      document.getElementById(id).classList.add('show');
    });
    document.getElementById('hero-desc').classList.add('show');
    document.getElementById('hero-actions').classList.add('show');
    document.getElementById('scroll-ind').classList.add('show');
    document.getElementById('hero-stats').classList.add('show');
  }

  // NAV SCROLL
  window.addEventListener('scroll', function() {
    var nb = document.getElementById('navbar');
    if (window.scrollY > 80) { nb.classList.add('scrolled'); }
    else { nb.classList.remove('scrolled'); }
  }, {passive: true});

  // MENU
  var menuOpen = false;
  window.toggleMenu = function() {
    menuOpen = !menuOpen;
    document.getElementById('menu-overlay').classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  };
  window.closeMenu = function() {
    menuOpen = false;
    document.getElementById('menu-overlay').classList.remove('open');
    document.body.style.overflow = '';
  };

  // PROJECT FILTER
  window.filterProj = function(btn, cat) {
    document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    document.querySelectorAll('.proj-card').forEach(function(card) {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.style.opacity = '1'; card.style.transform = 'scale(1)';
      } else {
        card.style.opacity = '0.2'; card.style.transform = 'scale(0.97)';
      }
      card.style.transition = 'all 0.4s ease';
    });
  };

  // SCROLL REVEAL
  var revealEls = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function(el) { io.observe(el); });

  // COUNTERS
  var counterEls = document.querySelectorAll('.counter');
  var cio = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-target'), 10);
        var start = 0;
        var duration = 1800;
        var startTime = null;
        function step(ts) {
          if (!startTime) startTime = ts;
          var elapsed = ts - startTime;
          var prog = Math.min(elapsed / duration, 1);
          var ease = 1 - Math.pow(1 - prog, 3);
          el.textContent = Math.floor(ease * target);
          if (prog < 1) requestAnimationFrame(step);
          else el.textContent = target;
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(function(el) { cio.observe(el); });

  // HERO PARALLAX
  window.addEventListener('scroll', function() {
    var heroImg = document.querySelector('.hero-bg img');
    if (heroImg) {
      var pct = window.scrollY / window.innerHeight;
      heroImg.style.transform = 'scale(1.02) translateY(' + (pct * 15) + '%)';
    }
  }, {passive: true});

  // FORM SUBMIT
  var fsub = document.getElementById('fsubmit');
  if (fsub) {
    fsub.addEventListener('click', function() {
      var nameEl = document.querySelector('.finput[placeholder="Enter your name"]');
      var phoneEl = document.querySelector('.finput[placeholder="+91 00000 00000"]');
      var emailEl = document.querySelector('.finput[placeholder="your@email.com"]');
      var svcEl = document.querySelector('.fselect');
      var msgEl = document.querySelector('.ftextarea');
      var name = nameEl ? nameEl.value.trim() : '';
      var phone = phoneEl ? phoneEl.value.trim() : '';
      var email = emailEl ? emailEl.value.trim() : '';
      var service = svcEl ? svcEl.value : '';
      var msg = msgEl ? msgEl.value.trim() : '';
      if (!name || !phone) {
        alert('Please enter your name and phone number.');
        return;
      }
      fsub.textContent = 'Sending...';
      fsub.disabled = true;

      var waText = 'New Enquiry - Grah Interior Website'
        + '\nName: ' + name
        + '\nPhone: ' + phone
        + '\nEmail: ' + (email || 'Not provided')
        + '\nService: ' + (service || 'Not selected')
        + '\nMessage: ' + (msg || 'No message');
      var waUrl = 'https://wa.me/918102578910?text=' + encodeURIComponent(waText);

      var fd = new FormData();
      fd.append('name', name);
      fd.append('phone', phone);
      fd.append('email', email || 'not provided');
      fd.append('service', service || 'not selected');
      fd.append('message', msg || 'no message');
      fd.append('_subject', 'New Enquiry from ' + name + ' - Grah Interior');
      fd.append('_replyto', email || 'grahinterior@gmail.com');

      fetch('https://formspree.io/f/xqeogyrd', {
        method: 'POST', body: fd, headers: { 'Accept': 'application/json' }
      }).then(function(r) { return r.json(); })
        .then(function() { showDone(name, phone, email, service, waUrl); })
        .catch(function() { showDone(name, phone, email, service, waUrl); });

      function showDone(n, ph, em, sv, wa) {
        fsub.textContent = 'Enquiry Sent!';
        fsub.style.background = '#2a7a2a';
        var box = fsub.parentNode;
        var prev = box.querySelector('#confirm-msg');
        if (prev) prev.remove();
        var div = document.createElement('div');
        div.id = 'confirm-msg';
        div.style.cssText = 'margin-top:1.5rem;padding:1.4rem;background:#f4fbf4;border:1px solid #b8e0b8;font-family:var(--sans);font-size:0.82rem;line-height:1.9;color:#1a3a1a;';
        div.innerHTML = '<div style="font-size:0.92rem;font-weight:500;color:#1a5a1a;margin-bottom:0.8rem;">Thank you, ' + n + '! Your enquiry has been received.</div>'
          + '<div style="border-top:1px solid #c8e8c8;padding-top:0.8rem;">'
          + '<b>Name:</b> ' + n + '<br>'
          + '<b>Phone:</b> ' + ph + '<br>'
          + '<b>Email:</b> ' + (em || 'Not provided') + '<br>'
          + '<b>Service:</b> ' + (sv || 'Not selected') + '<br>'
          + '</div>'
          + '<div style="margin-top:0.6rem;font-size:0.76rem;color:#666;">Details sent to <b>grahinterior@gmail.com</b> and WhatsApp.</div>'
          + '<div style="margin-top:1rem;display:flex;gap:0.8rem;flex-wrap:wrap;">'
          + '<a href="' + wa + '" target="_blank" style="display:inline-flex;align-items:center;gap:0.5rem;background:#25D366;color:white;text-decoration:none;padding:0.65rem 1.3rem;font-size:0.72rem;letter-spacing:0.1em;">Open WhatsApp</a>'
          + '<a href="tel:+918102578910" style="display:inline-flex;align-items:center;gap:0.5rem;background:#6B4C35;color:white;text-decoration:none;padding:0.65rem 1.3rem;font-size:0.72rem;letter-spacing:0.1em;">Call Us</a>'
          + '</div>';
        box.appendChild(div);
        div.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function() { window.open(wa, '_blank'); }, 800);
        setTimeout(function() {
          fsub.textContent = 'Send Enquiry';
          fsub.style.background = '';
          fsub.disabled = false;
        }, 10000);
      }
    });
  }

  // FAQ ACCORDION
  window.toggleFaq = function(btn) {
    var answer = btn.nextElementSibling;
    var icon = btn.querySelector('.faq-icon');
    var isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';
    // Close all
    document.querySelectorAll('.faq-answer').forEach(function(a) {
      a.style.maxHeight = '0px';
    });
    document.querySelectorAll('.faq-icon').forEach(function(i) {
      i.style.transform = 'rotate(0deg)';
      i.textContent = '+';
    });
    // Open clicked if it was closed
    if (!isOpen) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      icon.style.transform = 'rotate(45deg)';
      icon.textContent = '+';
    }
  };

  // SMOOTH SCROLL - use event delegation for reliability
  document.addEventListener('click', function(e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href === '#') return;
    var target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      // Close menu if open
      if (typeof closeMenu === 'function') closeMenu();
      var navH = document.getElementById('navbar') ? document.getElementById('navbar').offsetHeight : 80;
      var top = target.getBoundingClientRect().top + window.pageYOffset - navH - 10;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });

})();

(function() {
  // Show/hide back-to-top
  var btt = document.getElementById('back-top');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 600) {
      btt.style.display = 'flex';
    } else {
      btt.style.display = 'none';
    }
  }, {passive:true});

  // WhatsApp tooltip
  var waFloat = document.getElementById('wa-float');
  var waTooltip = document.getElementById('wa-tooltip');
  if (waFloat && waTooltip) {
    waFloat.addEventListener('mouseenter', function() { waTooltip.style.opacity = '1'; });
    waFloat.addEventListener('mouseleave', function() { waTooltip.style.opacity = '0'; });
  }
})();