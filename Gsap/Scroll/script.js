gsap.from(".page1 .box",{
scale:0,
delay:1,
duration:2,
rotate:360,

})
gsap.from(".page2 .box",{
scale:0,
delay:1,
duration:2,
rotate:360,
scrollTrigger:{
    trigger:".page2 .box",
    scroller:"Body",
    markers:true,
    start:"top 60%",
    end:"top 30%",
     scrub:2,
     pin:true,
}
})
 gsap.to(".page3 h1", {
      x: "-115%",   
      scrollTrigger: {
        trigger: ".page3", 
        scroller: "body",   
        markers: true,       
        start: "top 0%" ,
        end: "top -100%" ,
        scrub:2,
        pin:true,
      }
    });
