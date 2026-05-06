50/*------------------------swiper------------------------------- */
var swiper = new Swiper('.home' , {
  spaceBetween: 30,
  centeredSlides: true,
 
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

let menu = document.getElementById('menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  menu.classList.toggle('bx-x');
  navbar.classList.toggle('active');
}
window.onscroll = () => {
  menu.classList.remove('bx-x');
  navbar.classList.remove('active');
}
console.log(screen.width)
// ---------------------------------- scroll
let btn = document.getElementById('scl');
btn.style.display = 'none'
window.onscroll = () =>{
    if(window.scrollY > 300  ){  btn.style.cssText=' display:block ; z-index:5 ; cursor:pointer;'
    }else{ btn.style.display = 'none' } }

btn.onclick = () => { scroll({   // scroll(0,0) but it`s not the best thinge
    left:0 , top:0 , 
    behavior:"smooth"   // 🪄✨✨ magican and beauty scroll 
});} 

