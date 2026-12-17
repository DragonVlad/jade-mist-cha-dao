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