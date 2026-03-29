const nav = document.getElementById('siteNav');
const scrollThreshold = 80;
const menuItems = document.querySelectorAll('.menu-item');

function updateNavOnScroll() {
  nav.classList.toggle('scrolled', window.scrollY > scrollThreshold);
}

window.addEventListener('scroll', updateNavOnScroll);
window.addEventListener('DOMContentLoaded', updateNavOnScroll);

menuItems.forEach((item) => {
  item.addEventListener('mouseenter', () => {
    item.classList.add('hovered');
  });

  item.addEventListener('mouseleave', () => {
    item.classList.remove('hovered');
  });

  item.addEventListener('focus', () => {
    item.classList.add('hovered');
  });

  item.addEventListener('blur', () => {
    item.classList.remove('hovered');
  });
});
