export const initObwInline = () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (!reducedMotion.matches) {
          entry.target.classList.add('is-revealed');
          const number = entry.target.querySelector('[data-obw-fact]');
          if (number) {
            const total = Number(number.textContent);
            const started = performance.now();
            const tick = (now) => {
              const progress = reducedMotion.matches ? 1 : Math.min((now - started) / 650, 1);
              number.textContent = String(Math.round(total * progress));
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        }
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.obw-reveal')
      .forEach((element) => observer.observe(element));
  }

  const terminal = document.querySelector('[data-obw-terminal]');
  if (!reducedMotion.matches) {
    const text = terminal.innerText;
    terminal.setAttribute('aria-label', text);
    terminal.textContent = '';
    let index = 0;
    const typing = window.setInterval(() => {
      if (reducedMotion.matches) index = text.length;
      terminal.textContent = text.slice(0, ++index);
      if (index >= text.length) window.clearInterval(typing);
    }, 25);
  }

  document.querySelectorAll('[data-obw-motion]').forEach((section) => {
    const button = section.querySelector('[data-obw-pause]');
    let paused = false;
    const update = () => {
      section.classList.toggle('obw-motion--enabled', !reducedMotion.matches);
      section.classList.toggle('obw-motion--paused', paused);
      button.hidden = reducedMotion.matches;
      button.setAttribute('aria-pressed', String(paused));
      button.textContent = paused ? 'Resume animation' : 'Pause animation';
    };
    button.addEventListener('click', () => { paused = !paused; update(); });
    reducedMotion.addEventListener('change', update);
    update();
  });

  const progress = document.querySelector('[data-obw-progress]');
  const updateProgress = () => {
    const root = document.documentElement;
    const distance = root.scrollHeight - root.clientHeight;
    progress.style.width = `${distance > 0 ? (root.scrollTop / distance) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  (function () {
    var section = document.querySelector('#mentors-speakers');
    if (!section) return;

    var buttons = Array.from(section.querySelectorAll('[data-expert-filter]'));
    section.querySelector('.obw-filter').hidden = false;
    var speakersGroup = section.querySelector('[data-expert-group="speakers"]');
    var mentorsGroup = section.querySelector('[data-expert-group="mentors"]');
    var setFilter = function (filter) {
      var showSpeakers = filter !== 'mentors';
      var showMentors = filter !== 'speakers';

      buttons.forEach(function (button) {
        var isActive = button.getAttribute('data-expert-filter') === filter;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (speakersGroup) speakersGroup.hidden = !showSpeakers;
      if (mentorsGroup) mentorsGroup.hidden = !showMentors;
    };

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        setFilter(button.getAttribute('data-expert-filter'));
      });
    });

    setFilter('all');
  })();

  (function () {
    var MOBILE_BREAKPOINT = '(max-width: 1023px)';

    var initNavigationFallback = function () {
      if (document.documentElement.classList.contains('has-js')) {
        return;
      }

      var header = document.querySelector('[data-site-header]');
      var navToggle = document.querySelector('[data-nav-toggle]');
      var siteNav = document.querySelector('[data-site-nav]');
      var mobileMedia = window.matchMedia(MOBILE_BREAKPOINT);

      if (!navToggle || !siteNav) {
        return;
      }

      var shouldUseFallback = function () {
        return !document.documentElement.classList.contains('has-js');
      };

      var setNavigationState = function (isOpen) {
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

        if (isOpen) {
          siteNav.setAttribute('data-open', 'true');
          document.body.classList.add('is-nav-locked');
          if (header) header.classList.add('is-menu-open');
          return;
        }

        siteNav.removeAttribute('data-open');
        document.body.classList.remove('is-nav-locked');
        if (header) header.classList.remove('is-menu-open');
      };

      navToggle.addEventListener('click', function () {
        if (!shouldUseFallback()) {
          return;
        }

        var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setNavigationState(!isOpen);
      });

      siteNav.addEventListener('click', function (event) {
        var target = event.target;
        if (!shouldUseFallback() || !mobileMedia.matches || !(target instanceof HTMLElement)) {
          return;
        }

        if (target.closest('a[href]')) {
          setNavigationState(false);
        }
      });

      document.addEventListener('keydown', function (event) {
        if (!shouldUseFallback()) {
          return;
        }

        if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
          setNavigationState(false);
          navToggle.focus();
        }
      });

      var closeOnDesktop = function (event) {
        if (!shouldUseFallback()) {
          return;
        }

        if (!event.matches) {
          setNavigationState(false);
        }
      };

      if (mobileMedia.addEventListener) {
        mobileMedia.addEventListener('change', closeOnDesktop);
      } else if (mobileMedia.addListener) {
        mobileMedia.addListener(closeOnDesktop);
      }
    };

    // Wait briefly so the module bootstrap can claim control when available.
    window.setTimeout(initNavigationFallback, 250);
  })();

  (function () {
    var STORAGE_KEY = 'hackunion-theme';
    var root = document.documentElement;

    var readTheme = function () {
      try {
        var raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return 'light';
        var parsed = JSON.parse(raw);
        return parsed === 'dark' ? 'dark' : 'light';
      } catch (_error) {
        return 'light';
      }
    };

    var writeTheme = function (theme) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
      } catch (_error) {
        // Ignore localStorage errors and keep UI functional.
      }
    };

    var getThemeLabel = function (theme) {
      return theme === 'dark'
        ? { text: 'Light mode', label: 'Activate light theme', pressed: 'true' }
        : { text: 'Dark mode', label: 'Activate dark theme', pressed: 'false' };
    };

    var syncThemeControls = function (theme) {
      var labels = getThemeLabel(theme);
      document.querySelectorAll('[data-theme-toggle]').forEach(function (toggle) {
        toggle.setAttribute('aria-label', labels.label);
        toggle.setAttribute('aria-pressed', labels.pressed);
        var textNode = toggle.querySelector('[data-theme-toggle-text]');
        if (textNode) textNode.textContent = labels.text;
      });
    };

    var setTheme = function (theme) {
      root.dataset.theme = theme;
      writeTheme(theme);
      syncThemeControls(theme);
    };

    setTheme(readTheme());

    document.querySelectorAll('[data-theme-toggle]').forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        if (root.classList.contains('has-js')) return;
        var current = root.dataset.theme === 'dark' ? 'dark' : 'light';
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    });
  })();

};
