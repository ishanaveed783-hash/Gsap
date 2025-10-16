var main = document.querySelector(".main");
var cursor = document.querySelector(".cursor");
var imageDiv = document.querySelector(".image")

document.addEventListener("mousemove", function(e){
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.2,

  });
});
imageDiv.addEventListener("mousemove",function(){
    cursor.innerHTML= "View More"
    gsap.to(cursor,{
        scale:4,
    })
})
imageDiv.addEventListener("mouseleave",function(){
    cursor.innerHTML= ""
    gsap.to(cursor,{
        scale:1,
    })
})