// Official public Reps destinations.
const REPS_LINKS = {
  appStore: 'https://apps.apple.com/app/id6830516828',
  instagram: 'https://www.instagram.com/reps_f1tness/',
  youtube: 'https://www.youtube.com/channel/UCZ26pVyEe-yMoI_5SZRLh7A'
};
// External links open in a new tab; every link already has a working href.
document.querySelectorAll('[data-link]').forEach(link => {
  const url = REPS_LINKS[link.dataset.link];
  if (url) { link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
});
const y=document.querySelector('#year'); if(y)y.textContent=new Date().getFullYear();

// Subtle on-scroll reveals; never hide content for reduced-motion users.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const targets = document.querySelectorAll('.section-head, .feature-card, .pro-feature, .membership-panel, .contact-layout, .gallery figure, .cta-inner');
 const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
   if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}
 }),{threshold:0.09,rootMargin:'0px 0px 28px 0px'});
 targets.forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});
}
