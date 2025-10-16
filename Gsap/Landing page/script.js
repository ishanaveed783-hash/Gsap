var t1 = gsap.timeline();

t1.from("nav h1, nav h4, nav button", {
    opacity:0,
     duration:0.6,
      y:-30,
      delay:1,
      stragger:0.5,

    })

    t1.from(".center .part1 h1", {
        opacity:0,
        duration:0.5,
        x:-300,
    })
      t1.from(".center .part1 p", {
        opacity:0,
        duration:0.4,
        x:-100,
    })
     t1.from(".center .part1 button", {
        opacity:0,
        duration:0.3,
    })
     t1.from(".center .part2 img", {
        opacity:0,
        duration:0.5,
    }, "-=1")

    t1.from(".sectionbottom1 img",{
      opacity:0,
      duration:0.5,
      y:30,
      stagger:0.3,
    })

    var tl2 = gsap.timeline({
        scrollTrigger:{
            trigger:".section2",
            scroller:"body",
            markers:true,
            start:"top 50%",
            end:"top 0",
            scrub:2,
        }
    });
    tl2.from(".services",{
    y:30,
    opacity:0,
    })
// Timeline with ScrollTrigger
var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".container",
    scroller: "body",
    markers: true,   // remove later
    start: "top 70%",
    end: "bottom 20%",
    scrub: 2,
  }
});

// Animate line1 (white left, black right)
tl2.from(".elem.line1.left", { x: -300, opacity: 0, duration: 1 }, "line1")
   .from(".elem.line1.right", { x: 300, opacity: 0, duration: 1 }, "line1");

// Animate line2 (black left, white right)
tl2.from(".elem.line2.left", { x: -300, opacity: 0, duration: 1 }, "line2")
   .from(".elem.line2.right", { x: 300, opacity: 0, duration: 1 }, "line2");

// Animate line3
tl2.from(".elem.line3.left", { x: -300, opacity: 0, duration: 1 }, "line3")
   .from(".elem.line3.right", { x: 300, opacity: 0, duration: 1 }, "line3");

// Animate line4
tl2.from(".elem.line4.left", { x: -300, opacity: 0, duration: 1 }, "line4")
   .from(".elem.line4.right", { x: 300, opacity: 0, duration: 1 }, "line4");
