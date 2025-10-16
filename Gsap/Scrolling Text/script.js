// register plugin
gsap.registerPlugin(ScrollTrigger);

const track = document.querySelector('.track');
const move = document.querySelector('.move');
let anim;

function initMarquee() {
  if (anim) {
    anim.scrollTrigger && anim.scrollTrigger.kill();
    anim.kill();
  }

  const distance = track.scrollWidth - move.clientWidth;

  if (distance <= 0) {
    track.style.transform = 'translateX(0)';
    return;
  }

  anim = gsap.to(track, {
    x: -distance,
    ease: 'none',
    scrollTrigger: {
      trigger: '.page1',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      invalidateOnRefresh: true
    }
  });
}

window.addEventListener('load', () => {
  initMarquee();
  ScrollTrigger.refresh();
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    initMarquee();
    ScrollTrigger.refresh();
  }, 150);
});
