// Find the menu button, the menu, and all the links inside the menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Open the menu: add the is-open class so the CSS shows it,
// and set aria-expanded to true so screen readers know it is open
function openMenu() {
  navMenu.classList.add('is-open');
  hamburger.setAttribute('aria-expanded', 'true');
}

// Close the menu: remove the is-open class so the CSS hides it,
// and set aria-expanded to false so screen readers know it is closed
function closeMenu() {
  navMenu.classList.remove('is-open');
  hamburger.setAttribute('aria-expanded', 'false');
}

// When the button is clicked (or Enter/Space is pressed on it),
// check if the menu is already open. If it is, close it. If not, open it.
hamburger.addEventListener('click', function () {
  if (navMenu.classList.contains('is-open')) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Go through each link in the menu and close the menu when that link is clicked
navLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});
