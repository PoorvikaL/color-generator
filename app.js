let btn=document.querySelector("button");
let h1=document.querySelector("h1");
let box=document.querySelector(".box");

btn.addEventListener("click",function() {
    let col=generateColor();
    h1.innerText=col;
    box.style.backgroundColor=col;

})

function generateColor() {
    let red=Math.floor(Math.random()*255);
    let green=Math.floor(Math.random()*255);
    let blue=Math.floor(Math.random()*255);
    let color=`rgb(${red},${green},${blue})`;
    return color;
}