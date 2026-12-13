const menuButton = document.querySelector('.hamburger');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
  const setExpanded = (expanded) => {
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('expanded', expanded);
  };

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    setExpanded(!expanded);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setExpanded(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setExpanded(false);
      menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 636px)').matches) {
      setExpanded(false);
    }
  });
}
