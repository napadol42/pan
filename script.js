/* ═══════════════════════════════════════════════════════════════
   MAXPLUS HOUSE — Link-in-Bio Profile Page
   Handles: Staggered entrance animations
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Staggered fade-in for link buttons ── */
  const links = document.querySelectorAll('.link-btn');
  links.forEach((link, i) => {
    link.style.opacity = '0';
    link.style.transform = 'translateY(18px)';
    link.style.transition = `opacity 0.5s cubic-bezier(0.4,0,0.2,1) ${0.3 + i * 0.08}s, transform 0.5s cubic-bezier(0.4,0,0.2,1) ${0.3 + i * 0.08}s`;
  });

  // Trigger after a frame
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      links.forEach(link => {
        link.style.opacity = '1';
        link.style.transform = 'translateY(0)';
      });
    });
  });


  /* ── Profile card entrance ── */
  const card = document.querySelector('.profile-container');
  if (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px) scale(0.97)';
    card.style.transition = 'opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      });
    });
  }

});
