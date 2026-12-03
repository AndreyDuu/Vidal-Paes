const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

// Abre e fecha o menu em telas menores.
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const menuIsOpen = menuButton.getAttribute('aria-expanded') === 'true';

    menuButton.setAttribute('aria-expanded', String(!menuIsOpen));
    navigation.classList.toggle('open', !menuIsOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

// Atualiza o ano exibido no rodapé.
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}
