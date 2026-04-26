// DOM Elements
const menuBtnEl = document.getElementById("menuTrigger");
const mobileMenuAside = document.getElementById("mobileMenu");


// Toggle menu navigation on mobile
if(menuBtnEl && mobileMenuAside) {
    menuBtnEl.addEventListener("click", function() {
        mobileMenuAside.classList.toggle("show");
    })  
}

