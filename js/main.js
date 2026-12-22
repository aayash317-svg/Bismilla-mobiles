(function () {
  'use strict';

  var STORAGE_KEY = 'bismillah_mobiles_phones_v1';

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // 1. Gentle Scroll Reveal Animations
  // ---------------------------------------------------------------------------
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var revealSections = document.querySelectorAll('.reveal-section');
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealSections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.9) {
        section.classList.add('is-pending');
        revealObserver.observe(section);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Editable & Verifiable Phone Numbers (never guessed or invented)
  // ---------------------------------------------------------------------------
  var phone1Input = document.getElementById('phone-primary');
  var phone2Input = document.getElementById('phone-secondary');
  var toggleBtn = document.getElementById('toggle-verify-btn');
  var toggleIcon = document.getElementById('toggle-verify-icon');
  var toggleLabel = document.getElementById('toggle-verify-label');
  var statusBadge = document.getElementById('phone-status-badge');
  var helperText = document.getElementById('phone-helper-text');
  var inputsView = document.getElementById('phone-inputs-view');
  var linksView = document.getElementById('phone-links-view');
  var callLink1 = document.getElementById('call-link-1');
  var callLink2 = document.getElementById('call-link-2');
  var callLabel1 = document.getElementById('call-label-1');
  var callLabel2 = document.getElementById('call-label-2');
  var validationMsg = document.getElementById('phone-validation-msg');

  var state = {
    phone1: '',
    phone2: '',
    verified: false
  };

  function loadSavedState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        state.phone1 = typeof parsed.phone1 === 'string' ? parsed.phone1 : '';
        state.phone2 = typeof parsed.phone2 === 'string' ? parsed.phone2 : '';
        state.verified = Boolean(parsed.verified && (cleanDigits(state.phone1) || cleanDigits(state.phone2)));
      }
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function cleanDigits(value) {
    return (value || '').replace(/[^\d+]/g, '');
  }

  function hasEnoughDigits(value) {
    var digitsOnly = (value || '').replace(/\D/g, '');
    return digitsOnly.length >= 7;
  }

  function renderPhoneState() {
    if (!phone1Input || !phone2Input || !toggleBtn) return;

    phone1Input.value = state.phone1;
    phone2Input.value = state.phone2;

    if (state.verified) {
      var tel1 = cleanDigits(state.phone1);
      var tel2 = cleanDigits(state.phone2);

      inputsView.hidden = true;
      linksView.hidden = false;

      if (tel1) {
        callLink1.href = 'tel:' + tel1;
        callLabel1.textContent = state.phone1.trim();
        callLink1.hidden = false;
      } else {
        callLink1.hidden = true;
      }

      if (tel2) {
        callLink2.href = 'tel:' + tel2;
        callLabel2.textContent = state.phone2.trim();
        callLink2.hidden = false;
      } else {
        callLink2.hidden = true;
      }

      statusBadge.textContent = 'Verified — call links active';
      statusBadge.classList.add('is-verified');
      helperText.textContent = 'Tap a verified number below to call the shop directly, or edit numbers if needed.';
      toggleIcon.textContent = 'edit';
      toggleLabel.textContent = 'Edit Phone Numbers';
    } else {
      inputsView.hidden = false;
      linksView.hidden = true;
      statusBadge.textContent = 'Pending verification';
      statusBadge.classList.remove('is-verified');
      helperText.textContent = 'Phone numbers are left blank so nothing is guessed. Enter and verify your shop number(s) below to activate tap-to-call links.';
      toggleIcon.textContent = 'check_circle';
      toggleLabel.textContent = 'Verify & Enable Call Links';
    }
  }

  if (toggleBtn && phone1Input && phone2Input) {
    loadSavedState();
    renderPhoneState();

    phone1Input.addEventListener('input', function () {
      state.phone1 = phone1Input.value;
      if (validationMsg) validationMsg.hidden = true;
      saveState();
    });

    phone2Input.addEventListener('input', function () {
      state.phone2 = phone2Input.value;
      if (validationMsg) validationMsg.hidden = true;
      saveState();
    });

    toggleBtn.addEventListener('click', function () {
      if (!state.verified) {
        state.phone1 = phone1Input.value.trim();
        state.phone2 = phone2Input.value.trim();

        var valid1 = state.phone1 ? hasEnoughDigits(state.phone1) : false;
        var valid2 = state.phone2 ? hasEnoughDigits(state.phone2) : false;

        if (!state.phone1 && !state.phone2) {
          validationMsg.textContent = 'Please enter at least one valid phone number before verifying.';
          validationMsg.hidden = false;
          phone1Input.focus();
          return;
        }

        if ((state.phone1 && !valid1) || (state.phone2 && !valid2)) {
          validationMsg.textContent = 'Please check the entered number—it appears too short to be a valid phone number.';
          validationMsg.hidden = false;
          (!valid1 && state.phone1 ? phone1Input : phone2Input).focus();
          return;
        }

        validationMsg.hidden = true;
        state.verified = true;
      } else {
        state.verified = false;
      }

      saveState();
      renderPhoneState();
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Copy Address Helper
  // ---------------------------------------------------------------------------
  var copyBtn = document.getElementById('copy-address-btn');
  var copyLabel = document.getElementById('copy-address-label');
  var resetTimer = null;

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      var textToCopy = copyBtn.getAttribute('data-copy') || '';
      if (!textToCopy) return;

      var markCopied = function () {
        copyBtn.classList.add('is-copied');
        copyLabel.textContent = 'Address copied';
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          copyLabel.textContent = 'Copy address';
        }, 2200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(markCopied).catch(function () {
          fallbackCopy(textToCopy, markCopied);
        });
      } else {
        fallbackCopy(textToCopy, markCopied);
      }
    });
  }

  function fallbackCopy(text, onSuccess) {
    var temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'absolute';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (_) {
      // Ignore if clipboard access is blocked
    }
    document.body.removeChild(temp);
  }
})();
