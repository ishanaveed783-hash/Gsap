function breakTheText(){
    var h1 = document.querySelector("h1")

var h1Text = h1.textContent

var splittedText = h1Text.split("")

var clatter= ""

splittedText.forEach(function(elem){
    clatter +='<span>' + elem + '</span>'
})

h1.innerHTML = clatter
}

breakTheText()

gsap.from("h1 span",{
    y:100,
    delay:0.5,
    duration:1,
    opacity:0,
    stagger:0.3,
})