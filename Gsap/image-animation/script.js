gsap.to(".imgcontainer img", {
  width: "100%",         
  ease: "expo.inOut",       
  duration: 2,            
  stagger: 2                
});


gsap.to(".text h1", {
  y: -100,              // Move text upwards
  ease: "expo.inOut",   // Correct easing
  duration: 2,
  stagger: 2            // Each h1 animates after the other
});