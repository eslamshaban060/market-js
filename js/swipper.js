// !!!!!!!!!!!!!!!!!!!!! main slinder !!!!!!!!!!!!!!!!!!!!!!

var swiper = new Swiper(".main_slider .mySwiper", {
    pagination: {
      el: ".mainpagtation",
      DynamicBullests :true,
      clickable:true,
    },
    autoplay:{
      delay :3000,
    }, loop : true,
  });

//   !!!!!!!!!!!!!!!!!!!!!!! product slider !!!!!!!!!!!!!!!!!

var swiper = new Swiper(".myproduct", {
    // pagination: {
    //   el: ".swiper-pagination",
    //   DynamicBullests :true,
    //   clickable:true,
    // },
    slidesPerView:4,
    spaceBetween:30,
    navigation: {
        nextEl: ".product_continer .swiper-button-next",
        prevEl: ".product_continer .swiper-button-prev",
      },

    autoplay:{
        delay :3000,
      }, loop : true,
    
  });
//   !!!!!!!!!!!!!!!!!!!!!!! all product slider !!!!!!!!!!!!!!!!!

var swiper = new Swiper(".myallproduct", {
    // pagination: {
    //   el: ".swiper-pagination",
    //   DynamicBullests :true,
    //   clickable:true,
    // },
    slidesPerView:3,
    spaceBetween:30,
    navigation: {
        nextEl: ".all_our_product .allproduct .swiper-button-prev",
        prevEl: ".all_our_product .allproduct .swiper-button-next",
      },

    autoplay:{
        delay :3000,
      }, loop : true,
    
  });
//   !!!!!!!!!!!!!!!!!!!!!!! all product slider 2 !!!!!!!!!!!!!!!!!

var swiper = new Swiper(".myallproduct2", {
    // pagination: {
    //   el: ".swiper-pagination",
    //   DynamicBullests :true,
    //   clickable:true,
    // },
    slidesPerView:3,
    spaceBetween:30,
    navigation: {
        nextEl: ".all_our_product2  .swiper-button-prev",
        prevEl: ".all_our_product2  .swiper-button-next",
      },

    autoplay:{
        delay :3000,
      }, loop : true,
    
  });