const menuicon= document.getElementById('menu-icon');
const navlinks = document.getElementById('nav-links');
  
 menuicon.addEventListener('click',() =>{
    navlinks.classList.toggle('hidden')
 })
