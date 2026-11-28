/* ==========================================================================
   Aditi Learning Studio — client-side interactions
   Readable ES6 source. The deployed page uses main.min.js.

   Scope: mobile navigation, program preselection and local form validation.
   Privacy: no requests, storage, analytics or logging of submitted values.
   ========================================================================== */
(() => {
  'use strict';

  const menuToggle = document.querySelector('.site-header__menu-toggle');
  const primaryNav = document.querySelector('#primary-nav');
  const siteHeader = document.querySelector('.site-header');
  const form = document.querySelector('#registration-form');
  const statusRegion = document.querySelector('#form-status');
  const programSelect = document.querySelector('#program');
  const desktopQuery = window.matchMedia('(min-width: 768px)');

  /* ---------- Field registry and validation rules ---------- */

  const fields = {
    fullName: { element: document.querySelector('#full-name'), errorId: 'full-name-error' },
    email: { element: document.querySelector('#email'), errorId: 'email-error' },
    program: { element: programSelect, errorId: 'program-error' },
    phone: { element: document.querySelector('#phone'), errorId: 'phone-error' },
    consent: { element: document.querySelector('#consent'), errorId: 'consent-error' }
  };

  const rules = {
    fullName: (value) => {
      const name = value.trim();
      if (!name) return 'Enter your full name.';
      return name.replace(/\s+/g, '').length < 2 ? 'Enter at least 2 non-space characters.' : '';
    },
    email: (value) => {
      const email = value.trim();
      if (!email) return 'Enter your email address.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Enter a valid email address.';
    },
    program: (value) => (value ? '' : 'Choose a program.'),
    phone: (value) => {
      // Optional. Normalise separators and the country code, then validate
      // a 10-digit Indian mobile number starting with 6-9.
      const number = value.trim().replace(/[\s-]/g, '').replace(/^\+?91/, '');
      if (!number) return '';
      return /^[6-9]\d{9}$/.test(number) ? '' : 'Enter a valid 10-digit Indian mobile number.';
    },
    consent: (checked) => (checked ? '' : 'Please agree to be contacted about your enquiry.')
  };

  const CONFIRMATION =
    'Thank you! Your enquiry is ready. You can expect a follow-up when an authorized contact process is connected.';

  /* ---------- Mobile navigation ---------- */

  function setMenuState(isOpen) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    primaryNav.classList.toggle('site-header__nav--open', isOpen);
  }

  function initNavigation() {
    if (!menuToggle || !primaryNav) return;

    menuToggle.addEventListener('click', () => {
      setMenuState(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    primaryNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuState(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen && siteHeader && !siteHeader.contains(event.target)) setMenuState(false);
    });

    const handleViewportChange = (event) => {
      if (event.matches) setMenuState(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', handleViewportChange);
    } else {
      desktopQuery.addListener(handleViewportChange);
    }
  }

  /* ---------- Program card preselection ---------- */

  function initProgramPreselection() {
    if (!programSelect) return;
    const validValues = Array.from(programSelect.options).map((option) => option.value);

    document.querySelectorAll('[data-program]').forEach((link) => {
      link.addEventListener('click', () => {
        const program = link.dataset.program;
        if (validValues.includes(program)) programSelect.value = program;
      });
    });
  }

  /* ---------- Accessible validation and local confirmation ---------- */

  function setFieldError(key, message) {
    const field = fields[key];
    const error = field && document.getElementById(field.errorId);
    if (!field || !error) return;

    // textContent keeps user-provided values out of the DOM parser entirely.
    error.textContent = message;
    field.element.setAttribute('aria-invalid', String(Boolean(message)));
  }

  function announce(message) {
    statusRegion.textContent = message;
    statusRegion.hidden = false;
  }

  function clearStatus() {
    statusRegion.hidden = true;
    statusRegion.textContent = '';
  }

  function validateForm() {
    clearStatus();
    let invalidCount = 0;
    let firstInvalid = null;

    Object.keys(rules).forEach((key) => {
      const field = fields[key];
      if (!field || !field.element) return;

      const value = key === 'consent' ? field.element.checked : field.element.value;
      const message = rules[key](value);
      setFieldError(key, message);

      if (message) {
        invalidCount += 1;
        if (!firstInvalid) firstInvalid = field.element;
      }
    });

    if (invalidCount) {
      const label = invalidCount === 1 ? 'field' : 'fields';
      announce(`Please correct ${invalidCount} ${label} before sending your enquiry.`);
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    form.reset();
    Object.keys(fields).forEach((key) => setFieldError(key, ''));
    announce(CONFIRMATION);
    statusRegion.focus();
  }

  function initForm() {
    if (!form || !statusRegion) return;

    Object.entries(fields).forEach(([key, field]) => {
      if (!field.element) return;
      ['input', 'change'].forEach((eventName) => {
        field.element.addEventListener(eventName, () => {
          if (field.element.getAttribute('aria-invalid') === 'true') setFieldError(key, '');
          if (!statusRegion.hidden) clearStatus();
        });
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      validateForm();
    });
  }

  initNavigation();
  initProgramPreselection();
  initForm();
})();
