/* gsap.to(".box1",{
x:1000,
duration:1.5,
delay:1,
rotate:360,
backgroundColor:"blue",
borderRadius:"50%",
repeat:-1,
yoyo:true,

}
)
gsap.to(".box2",{
x:1000,
duration:1.5,
delay:2.5,
rotate:360,
backgroundColor:"purple",
borderRadius:"50%",
repeat:-1,
yoyo:true,

}
)
gsap.to(".box3",{
x:1000,
duration:1.5,
delay:4,
rotate:360,
backgroundColor:"brown",
borderRadius:"50%",
repeat:-1,
yoyo:true,

}
)
gsap.from("h1",{
    opacity:0,
    Duration:1,
    y:30,
    delay:1,
    stagger:1,
}

)
*/

var t1 = gsap.timeline();

t1.from("h2", {
  y: -20,
  opacity: 0,
  delay: 0.5,
  duration: 2
});

t1.from("h4", {
  y: -20,
  opacity: 0,
  delay: 0.1,
  stagger: 0.3
});
t1.from("h1", {
  y: -20,
  opacity: 0,
  delay: 0.5,
});