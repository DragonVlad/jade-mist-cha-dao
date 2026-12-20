import './styles/reset.css';
import './styles/variables.css';
import './styles/main.css';

document.addEventListener('DOMContentLoaded', () => {
  /* Three Dynasties Tabs */
  const dynastyTabs = Array.from(document.querySelectorAll('[data-dynasty-tab]'));
  const dynastyPanels = Array.from(document.querySelectorAll('[data-dynasty-panel]'));
  const tabIndicator = document.querySelector('.timeline-tabs__indicator');

  if (dynastyTabs.length && dynastyPanels.length) {
    const activateDynasty = (index) => {
      if (tabIndicator) {
        tabIndicator.style.transform = `translateX(calc(${index * 100}% + ${index * 1}rem))`;
      }

      dynastyTabs.forEach((tab, i) => {
        const isCurrent = i === index;
        tab.classList.toggle('is-active', isCurrent);
        tab.setAttribute('aria-selected', String(isCurrent));
      });

      dynastyPanels.forEach((panel, i) => {
        const isCurrent = i === index;
        panel.classList.toggle('is-active', isCurrent);
        panel.setAttribute('aria-hidden', String(!isCurrent));
      });
    };

    dynastyTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateDynasty(index));
    });
  }

  /* Tea Atlas & Sensory Profile */
  const teaTabs = Array.from(document.querySelectorAll('[data-tea-tab]'));
  const teaPanels = Array.from(document.querySelectorAll('[data-tea-panel]'));
  const spectrumFill = document.querySelector('[data-spectrum-fill]');
  const sensoryMetrics = ['floral', 'sweet', 'roast', 'body'];

  if (teaTabs.length && teaPanels.length) {
    teaTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetTea = tab.dataset.teaTab;
        const progress = tab.dataset.progress || '0';

        if (spectrumFill) {
          spectrumFill.style.width = `${progress}%`;
        }

        sensoryMetrics.forEach((metric) => {
          const val = tab.dataset[metric] || '0';
          const barEl = document.querySelector(`[data-bar-${metric}]`);
          const textEl = document.querySelector(`[data-val-${metric}]`);
          if (barEl) barEl.style.width = `${val}%`;
          if (textEl) textEl.textContent = `${val}%`;
        });

        teaTabs.forEach((btn) => {
          const isCurrent = btn === tab;
          btn.classList.toggle('is-active', isCurrent);
          btn.setAttribute('aria-selected', String(isCurrent));
        });

        teaPanels.forEach((panel) => {
          const isMatch = panel.dataset.teaPanel === targetTea;
          panel.classList.toggle('is-active', isMatch);
          panel.setAttribute('aria-hidden', String(!isMatch));
        });
      });
    });
  }

  /* Cultural Modal */
  const modal = document.querySelector('#cultural-modal');
  const openTriggers = document.querySelectorAll('[data-modal-open]');
  const closeTriggers = document.querySelectorAll('[data-modal-close]');

  if (modal) {
    openTriggers.forEach((btn) => {
      btn.addEventListener('click', () => modal.showModal());
    });

    closeTriggers.forEach((btn) => {
      btn.addEventListener('click', () => modal.close());
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }

  /* Mobile Burger Menu */
  const burgerBtn = document.querySelector('[data-burger]');
  const mobileMenu = document.querySelector('#mobile-menu');
  const menuLinks = document.querySelectorAll('[data-menu-link]');

  if (burgerBtn && mobileMenu) {
    const toggleMenu = (forceClose = false) => {
      const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
      const nextState = forceClose ? false : !isExpanded;
      burgerBtn.setAttribute('aria-expanded', String(nextState));
      mobileMenu.hidden = !nextState;
    };

    burgerBtn.addEventListener('click', () => toggleMenu());

    menuLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        toggleMenu(true);
      }
    });
  }
});
