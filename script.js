function toggleMode(){
document.body.classList.toggle("light");
document.body.classList.toggle("dark");
}

// Fade animation
const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", ()=>{
faders.forEach(el=>{
if(el.getBoundingClientRect().top < window.innerHeight-50){
el.classList.add("show");
}
})
})

// Skill animation
window.addEventListener("scroll", ()=>{
document.querySelectorAll(".fill").forEach(el=>{
if(el.getBoundingClientRect().top < window.innerHeight){
el.style.width = el.getAttribute("data");
}
})
})
