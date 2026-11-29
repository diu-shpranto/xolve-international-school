(function () {
  'use strict';

  // Mobile menu toggle
  var menuButton = document.getElementById('menu-toggle');
  var nav = document.querySelector('nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      var open = nav.classList.toggle('menu-open');
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuButton.textContent = open ? '\u2715' : '\u2630';
    });
    nav.querySelectorAll('ul a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('menu-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '\u2630';
      });
    });
  }

  // Curriculum pagination: highlight and scroll to one card at a time
  var cards = Array.prototype.slice.call(document.querySelectorAll('.curriculum-card'));
  var status = document.getElementById('curriculum-status');
  var prevBtn = document.getElementById('curriculum-prev');
  var nextBtn = document.getElementById('curriculum-next');
  var current = 0;
  function showCard(index) {
    if (!cards.length) return;
    current = (index + cards.length) % cards.length;
    cards.forEach(function (card, i) {
      card.classList.toggle('active', i === current);
    });
    cards[current].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (status) {
      var title = cards[current].querySelector('.tittle');
      status.textContent = 'Card ' + (current + 1) + ' of ' + cards.length + ': ' + (title ? title.textContent : '');
    }
  }
  if (prevBtn) prevBtn.addEventListener('click', function () { showCard(current - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { showCard(current + 1); });
  if (cards.length && status) showCard(0);

  // Back to top
  var topBtn = document.getElementById('back-to-top');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('show', window.scrollY > 400);
    });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Admission form (demo only — data stays in this browser)
  var admissionForm = document.getElementById('admission-form');
  if (admissionForm) {
    admissionForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var error = document.getElementById('admission-error');
      var success = document.getElementById('admission-success');
      var data = {
        childName: document.getElementById('child-name').value.trim(),
        level: document.getElementById('child-level').value,
        age: document.getElementById('child-age').value.trim(),
        guardian: document.getElementById('guardian-name').value.trim(),
        phone: document.getElementById('guardian-phone').value.trim(),
        email: document.getElementById('guardian-email').value.trim()
      };
      var problems = [];
      if (!data.childName) problems.push('Child name is required.');
      if (!data.level) problems.push('Please choose a level.');
      if (!data.age || Number(data.age) < 3 || Number(data.age) > 16) problems.push('Age must be between 3 and 16.');
      if (!data.guardian) problems.push('Guardian name is required.');
      if (!data.phone || data.phone.replace(/\D/g, '').length < 10) problems.push('Please enter a valid phone number.');
      if (!data.email || data.email.indexOf('@') === -1) problems.push('Please enter a valid email address.');
      if (error) error.textContent = problems.join(' ');
      if (problems.length) {
        if (success) success.textContent = '';
        return;
      }
      try {
        var saved = JSON.parse(localStorage.getItem('xolve-admission-demo') || '[]');
        saved.push({ submittedAt: new Date().toISOString(), data: data });
        localStorage.setItem('xolve-admission-demo', JSON.stringify(saved));
      } catch (e) { /* localStorage unavailable — form still shows success */ }
      if (error) error.textContent = '';
      if (success) success.textContent = 'Thank you, ' + data.guardian + '! Your demo admission request for ' + data.childName + ' (' + data.level + ') has been saved in this browser only. No data was sent anywhere.';
      admissionForm.reset();
    });
  }

  // Contact form (demo only — data stays in this browser)
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var error = document.getElementById('contact-error');
      var success = document.getElementById('contact-success');
      var name = document.getElementById('contact-name').value.trim();
      var email = document.getElementById('contact-email').value.trim();
      var message = document.getElementById('contact-message').value.trim();
      var problems = [];
      if (!name) problems.push('Name is required.');
      if (!email || email.indexOf('@') === -1) problems.push('Please enter a valid email address.');
      if (!message) problems.push('Please write a message.');
      if (error) error.textContent = problems.join(' ');
      if (problems.length) {
        if (success) success.textContent = '';
        return;
      }
      try {
        var saved = JSON.parse(localStorage.getItem('xolve-contact-demo') || '[]');
        saved.push({ submittedAt: new Date().toISOString(), name: name, email: email, message: message });
        localStorage.setItem('xolve-contact-demo', JSON.stringify(saved));
      } catch (e) { /* localStorage unavailable — form still shows success */ }
      if (error) error.textContent = '';
      if (success) success.textContent = 'Thank you, ' + name + '! Your demo message has been saved in this browser only. No data was sent anywhere.';
      contactForm.reset();
    });
  }
})();
