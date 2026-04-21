const drawer = document.getElementById('drawer');

function toggleMenu(btn){
  btn.classList.toggle('open');
  drawer.classList.toggle('open');

  document.body.style.overflow =
    drawer.classList.contains('open') ? 'hidden' : '';
}

function closeMenu(){
  drawer.classList.remove('open');
  document.querySelector('.hamburger')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* Scroll Spy */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = "";

  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === '#' + current
    );
  });
});

/* Fade-in */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('vis');
    }
  });
});

document.querySelectorAll('.fi').forEach(el => observer.observe(el));