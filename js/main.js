(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // 1. Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  var menuBtn = document.getElementById('mobile-menu-btn');
  var menuIcon = document.getElementById('mobile-menu-icon');
  var drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer && menuIcon) {
    menuBtn.addEventListener('click', function () {
      var isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      menuIcon.textContent = isOpen ? 'menu' : 'close';
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuIcon.textContent = 'menu';
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Scroll Fade-In-Up Reveal
  // ---------------------------------------------------------------------------
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var fadeItems = document.querySelectorAll('.fade-up');
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    fadeItems.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('is-pending');
        observer.observe(el);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Hero Phone Mockup Interactive Service Tabs
  // ---------------------------------------------------------------------------
  var phoneTabData = {
    repairs: {
      title: 'Service Centre',
      items: [
        { icon: 'smartphone', label: 'Display & Touch Glass' },
        { icon: 'photo_camera', label: 'Camera & Lens Repair' },
        { icon: 'battery_charging_full', label: 'Mobile Battery Fix' },
        { icon: 'memory', label: 'Hardware & Software' }
      ]
    },
    recharge: {
      title: 'Instant Mobile Recharge',
      items: [
        { icon: 'cell_tower', label: 'Airtel Prepaid & Data' },
        { icon: 'wifi_tethering', label: 'Jio Plans & Top-ups' },
        { icon: 'bolt', label: 'Vodafone (Vi) Recharge' },
        { icon: 'sim_card', label: 'BSNL & New SIMs' }
      ]
    },
    accessories: {
      title: 'Accessories & Mobiles',
      items: [
        { icon: 'earbuds', label: 'Earbuds & Neckbands' },
        { icon: 'shield', label: 'Normal & UV Glass' },
        { icon: 'headphones', label: 'Wired Earphones & Cables' },
        { icon: 'dialpad', label: 'Button & Smart Mobiles' }
      ]
    }
  };

  var phoneTabs = document.querySelectorAll('[data-phone-tab]');
  var phonePanelTitle = document.getElementById('phone-panel-title');
  var phoneMiniGrid = document.getElementById('phone-mini-grid');

  if (phoneTabs.length && phonePanelTitle && phoneMiniGrid) {
    phoneTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-phone-tab');
        var data = phoneTabData[key];
        if (!data) return;

        phoneTabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        phonePanelTitle.textContent = data.title;
        phoneMiniGrid.innerHTML = data.items
          .map(function (item) {
            return (
              '<div class="phone-mini-tile">' +
              '<span class="material-symbols-outlined" aria-hidden="true">' +
              item.icon +
              '</span>' +
              '<strong>' +
              item.label +
              '</strong>' +
              '</div>'
            );
          })
          .join('');
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Split Showcase Interactive Service & Product Search
  // ---------------------------------------------------------------------------
  var storeCatalogue = [
    { name: 'Mobile Display & LCD Replacement', detail: 'All brand screens & touch glass', category: 'repairs', badge: 'Repair' },
    { name: 'Normal & UV Tempered Glass', detail: 'Curved UV & standard screen protection', category: 'accessories', badge: 'Glass' },
    { name: 'All-Brand Mobile Service Centre', detail: 'Hardware, software, charging port & speaker', category: 'repairs', badge: 'Service' },
    { name: 'Mobile Batteries Replacement', detail: 'Original & long-life mobile batteries', category: 'repairs', badge: 'Battery' },
    { name: 'Earbuds & Wireless Neckbands', detail: 'True wireless earbuds & sporty neckbands', category: 'accessories', badge: 'Audio' },
    { name: 'Wired Earphones, Chargers & Cables', detail: 'Type-C, Micro-USB, fast adapters', category: 'accessories', badge: 'Spares' },
    { name: 'Airtel, Jio, BSNL & Vodafone (Vi)', detail: 'Instant recharge, data packs & top-ups', category: 'recharge', badge: 'Recharge' },
    { name: 'Every Mobiles', detail: 'Keypad mobiles and other mobiles', category: 'mobiles', badge: 'Mobiles', keywords: 'button' }
  ];

  var searchInput = document.getElementById('service-search-input');
  var filterPills = document.querySelectorAll('[data-filter]');
  var resultsList = document.getElementById('ui-results-list');
  var emptyMsg = document.getElementById('ui-empty-msg');
  var activeFilter = 'all';

  function renderCatalogue() {
    if (!resultsList || !emptyMsg) return;
    var query = (searchInput ? searchInput.value : '').trim().toLowerCase();

    var filtered = storeCatalogue.filter(function (item) {
      var matchesCat = activeFilter === 'all' || item.category === activeFilter;
      var matchesQuery =
        !query ||
        item.name.toLowerCase().indexOf(query) !== -1 ||
        item.detail.toLowerCase().indexOf(query) !== -1 ||
        item.badge.toLowerCase().indexOf(query) !== -1 ||
        (item.keywords && item.keywords.toLowerCase().indexOf(query) !== -1);
      return matchesCat && matchesQuery;
    });

    if (!filtered.length) {
      resultsList.innerHTML = '';
      emptyMsg.hidden = false;
      return;
    }

    emptyMsg.hidden = true;
    resultsList.innerHTML = filtered
      .map(function (item) {
        return (
          '<li class="ui-result-item">' +
          '<div class="ui-result-main">' +
          '<strong>' + item.name + '</strong>' +
          '<span>' + item.detail + '</span>' +
          '</div>' +
          '<span class="ui-result-badge">' + item.badge + '</span>' +
          '</li>'
        );
      })
      .join('');
  }

  if (resultsList) {
    renderCatalogue();

    if (searchInput) {
      searchInput.addEventListener('input', renderCatalogue);
    }

    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        activeFilter = pill.getAttribute('data-filter') || 'all';
        filterPills.forEach(function (p) {
          p.classList.remove('is-active');
        });
        pill.classList.add('is-active');
        renderCatalogue();
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 5. WhatsApp Quick-Inquiry Topic Selector
  // ---------------------------------------------------------------------------
  var topicChips = document.querySelectorAll('[data-topic]');
  var whatsappCta = document.getElementById('whatsapp-cta');
  var inquiryTriggers = document.querySelectorAll('[data-inquiry]');

  function setWhatsAppTopic(topicText) {
    if (!whatsappCta) return;
    var msg = 'Hello Bismilah Mobiles, I would like to enquire about ' + topicText + '.';
    whatsappCta.href = 'https://wa.me/918838269366?text=' + encodeURIComponent(msg);

    topicChips.forEach(function (chip) {
      if (chip.getAttribute('data-topic') === topicText) {
        chip.classList.add('is-active');
      } else {
        chip.classList.remove('is-active');
      }
    });
  }

  topicChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setWhatsAppTopic(chip.getAttribute('data-topic') || 'your mobile services');
    });
  });

  inquiryTriggers.forEach(function (link) {
    link.addEventListener('click', function () {
      var topic = link.getAttribute('data-inquiry');
      if (topic) setWhatsAppTopic(topic);
    });
  });
})();
