let display = document.querySelector(".display")
let start = document.querySelector(".start")
let pause = document.querySelector(".pause")
let reset = document.querySelector(".reset")
let son = 0;
let taymer ;

start.addEventListener("click",()=>{
    clearInterval(taymer);
    taymer = setInterval(()=>{
        son++
        display.textContent = son

    },1000)
    
})

pause.addEventListener("click",()=>{
    clearInterval(taymer)
})

reset.addEventListener("click",()=>{
    clearInterval(taymer)
    taymer = setInterval(()=>{
        son = 0
        display.textContent = son

    },1000)
})