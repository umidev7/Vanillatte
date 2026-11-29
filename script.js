const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
  // Toggle the 'show-mobile-menu' class on the body element
  document.body.classList.toggle("show-mobile-menu");
});


// Close the mobile menu when the close button is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click());
 

navLinks.forEach((link) => {
  link.addEventListener("click", () =>  menuOpenButton.click());
 
    // Close the mobile menu when a navigation link is clicked
    
  });
  


// Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spacesBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Responsive breakpoints
  breakpoints: {
    0: {
      slidesPerView: 1
    },
       768: {
      slidesPerView: 2
    },
       1024: {
      slidesPerView: 3
    },

}
});