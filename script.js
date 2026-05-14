const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

menuBtn.addEventListener('click', () => {
  if(nav.style.display === 'flex') {
    nav.style.display = 'none';
  } else {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '80px';
    nav.style.right = '10%';
    nav.style.background = 'rgba(0,0,0,0.9)';
    nav.style.padding = '20px';
    nav.style.borderRadius = '20px';
  }
});

// Scroll Animation
window.addEventListener('scroll', () => {
  const cards = document.querySelectorAll('.card, .skill-card, .project-card');

  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 100) {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0px)';
    }
  });
});

// Initial Animation
const cards = document.querySelectorAll('.card, .skill-card, .project-card');

cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(50px)';
  card.style.transition = '0.6s ease';
});
