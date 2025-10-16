var menu= document.querySelector(".nav i")
var close= document.querySelector(".full i")
var t1 = gsap.timeline();
t1.to(".full", 
    { 
        duration: 0.7,
        right: 0,
        });
t1.from(".full h4",
        {
        x:150,
        duration:0.7,
        stagger:0.2,
        opacity:0,
        });
t1.from(".full i",
        {
        opacity:0,
        });



t1.pause()
menu.addEventListener("click", function(){
    t1.play();
})
close.addEventListener("click", function(){
    t1.reverse();
})