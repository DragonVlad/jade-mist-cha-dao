import './styles/reset.css';
import './styles/variables.css';
import './styles/main.css';

document.addEventListener('DOMContentLoaded', () => {
  const dynastyTabs = Array.from(document.querySelectorAll('[data-dynasty-tab]'));
  const dynastyPanels = Array.from(document.querySelectorAll('[data-dynasty-panel]'));
  const tabIndicator = document.querySelector('.timeline-tabs__indicator');

  if (!dynastyTabs.length || !dynastyPanels.length) return;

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
});


  const teaTabs = Array.from(document.querySelectorAll('[data-tea-tab]'));
  const teaPanels = Array.from(document.querySelectorAll('[data-tea-panel]'));
  const spectrumFill = document.querySelector('[data-spectrum-fill]');
  const bowlLiquor = document.querySelector('[data-bowl-liquor]');

  if (teaTabs.length && teaPanels.length) {
    teaTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetTea = tab.dataset.teaTab;
        const progress = tab.dataset.progress || '0';
        const liquorColor = tab.dataset.liquor || '#C9D8B6';

        if (spectrumFill) {
          spectrumFill.style.width = `${progress}%`;
        }

        if (bowlLiquor) {
          bowlLiquor.style.setProperty('--liquor-color', liquorColor);
        }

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
