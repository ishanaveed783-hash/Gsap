var page1Content = document.querySelector("#page1-content")
var cursor = document.querySelector("#cursor")

page1Content.addEventListener("mousemove", function(dets){
    gsap.to(cursor,{
        x: dets.x,
        y: dets.y
    })
})

page1Content.addEventListener("mouseenter", function(){
    gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out"
    });
});

page1Content.addEventListener("mouseleave", function(){
    gsap.to(cursor, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.out"
    });
});

 gsap.registerPlugin(ScrollTrigger);

  // Animation for Page 2
  gsap.from(".page2-header", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".page2-header",
      start: "top 80%", // triggers when header enters the viewport
    },
  });

  gsap.from(".page2-content h2", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".page2-content",
      start: "top 85%",
    },
  });

// Animation for Page 4
gsap.from(".page4-header", {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".page4-header",
    start: "top 80%",
  },
});

gsap.from(".page4-content h2", {
  y: 80,
  opacity: 0,
  duration: 1.5,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".page4-content",
    start: "top 85%",
  },
});
