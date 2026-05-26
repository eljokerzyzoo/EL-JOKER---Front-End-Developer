/* ============================= */
/* SCROLL ANIMATION */
/* ============================= */

const elements = document.querySelectorAll(".fade-up");

function reveal(){

    elements.forEach(el => {

        let top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

window.addEventListener("load", reveal);


/* ============================= */
/* CUSTOM CURSOR */
/* ============================= */

const cursor = document.querySelector(".cursor");

const dot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove",(e)=>{

    let x = e.clientX;
    let y = e.clientY;

    cursor.style.left = x + "px";
    cursor.style.top = y + "px";

    dot.style.left = x + "px";
    dot.style.top = y + "px";

});