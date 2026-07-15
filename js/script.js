//navbar responseves
const menuToggle = document.querySelector(".menu-toggle");
const navbarlist = document.querySelector(".navbar-list")
menuToggle.addEventListener("click", () =>{
    navbarlist.classList.toggle("active")

menuToggle.innerHTML = navbarlist.classList.contains("active") ? `<i class="fa-solid fa-x"></i>`:`<i class="fa-solid fa-bars"></i>` ;
});
const slides = new Swiper('.slides', {
  navigation: {
    nextEl: '.next',
    prevEl: '.prev',
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
});
const productsSlider = new Swiper(".products-slider",{
  navigation:{
    nextEl:".next-btn",
    prevEl: ".prev-btn",
  },
  slidesPerView: 5,
  spaceBetween: 20,
  loop: true,

  watchOverflow: true,
  breakpoints:{
    0:{ 
      slidesPerView:1,
    },
    768: {
      slidesPerView: 3,
    },
    1024:{
      slidesPerView: 5,
    },
  },
})
/*------------------------------------------------------------------------------------------------------------------------------------------------*/

  const rateSwiper = new Swiper('.rate-slides', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 600,

    pagination: {
      el: '.rate-slides .swiper-pagination',
      clickable: true,
    },

    navigation: {
  nextEl: '.rate-slides-wrap .next',
  prevEl: '.rate-slides-wrap .prev',
},

    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
  });
