// !!!!!!!!!!!!!!!!!!!!!!!!  === Cart ==== !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
var cart = document.querySelector(".cart")

function close_cart(){
    cart.classList.remove("closed_cart")
}
function open_cart(){
    cart.classList.add("closed_cart")
}



// !!!!!!!!!!!!!!!!!!!! product section  !!!!!!!!!!!!!!!!!!!!!!

var parentofproducts = document.querySelector(".parentofproducts")
var allproduct_body =document.querySelector(".allproduct_body .parentofproducts")
var allproduct_body_2 =document.querySelector(".allproudct_2_continer .parentofproducts")

let allData = 
[
    {
      "id": 0,
      "img": "imges/product/product1.jpg",
      "img_hover": "imges/product/product-1.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 185,
      "old_price": 225
    },
    {
      "id": 1,
      "img": "imges/product/product2.jpg",
      "img_hover": "imges/product/product-2.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 100,
      "old_price": 120
    },
    {
      "id": 2,
      "img": "imges/product/product3.jpg",
      "img_hover": "imges/product/product-3.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 140,
      "old_price": 200
    },
    {
      "id": 3,
      "img": "imges/product/product4.jpg",
      "img_hover": "imges/product/product-4.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 90,
      "old_price": 110
    },
    {
      "id": 4,
      "img": "imges/product/product5.jpg",
      "img_hover": "imges/product/product-5.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 350,
      "old_price": 420

    },
    {
      "id": 5,
      "img": "imges/product/product6.jpg",
      "img_hover": "imges/product/product-6.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 115,
      "old_price": 235
    },
    {
      "id": 6,
      "img": "imges/product/product7.jpg",
      "img_hover": "imges/product/product-7.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 225,
      "old_price": 280
    },
    {
      "id": 7,
      "img": "imges/product/product8.jpg",
      "img_hover": "imges/product/product-8.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 150,
      "old_price": 200
    },
    {
      "id": 8,
      "img": "imges/product/product-1.jpg",
      "img_hover": "imges/product/product1.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 180
    },
    {
      "id": 9,
      "img": "imges/product/product-2.jpg",
      "img_hover": "imges/product/product2.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 300
    },
    {
      "id": 10,
      "img": "imges/product/product-3.jpg",
      "img_hover": "imges/product/product3.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 250
    },
    {
      "id": 11,
      "img": "imges/product/product-4.jpg",
      "img_hover": "imges/product/product4.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 120
    },
    {
      "id": 12,
      "img": "imges/product/product-5.jpg",
      "img_hover": "imges/product/product5.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 90
    },
    {
      "id": 13,
      "img": "imges/product/product-6.jpg",
      "img_hover": "imges/product/product6.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 129
    },
    {
      "id": 14,
      "img": "imges/product/product-7.jpg",
      "img_hover": "imges/product/product7.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 180
    },
    {
      "id": 15,
      "img": "imges/product/product-8.jpg",
      "img_hover": "imges/product/product8.jpg",
      "name": "Original Mobile Android Dual SIM Smart Phone G3",
      "price": 60
    }

]

//  ===================== all products =========================

function ourproducts(){
  let anyproduct = allData.forEach((iteam)=>{
     let offprice = parseInt(((iteam.old_price - iteam.price )/iteam.old_price)*100)
    if(iteam.old_price){
          parentofproducts.innerHTML += `<div class="procuct_iteam  swiper-slide">
          <div class="product_iteam_img">
              <img src="${iteam.img}" alt=""class="product_iteam_img_one">
              <img src="${iteam.img_hover}" alt="" class="product_iteam_img_tow" >
              <div class="product_iteam_discount">
                 ${offprice} %
              </div>
              <div class="product_iteam_icons">
                  <i class="fas fa-shopping-cart" onclick="addproducttocart(${iteam.id} )"></i>
                  <i class="fas fa-share"></i>
                  <i class="fas fa-heart"></i>
              </div>
          </div>
          <!-- ------------------- -->
          <div class="product_iteam_text">
              <p>
                  ${iteam.name}
              </p>
              <div class="product_iteam_icon">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
              </div>
              <div class="product_iteam_price">
                <p>
                  ${iteam.price }<span>
                  ${iteam.old_price }
                  </span>
                </p>
              </div>
          </div>
      </div> 
    `
   
    }
    if(iteam.price){
      allproduct_body_2.innerHTML += `<div class="procuct_iteam  swiper-slide">
          <div class="product_iteam_img">
              <img src="${iteam.img}" alt=""class="product_iteam_img_one">
              <img src="${iteam.img_hover}" alt="" class="product_iteam_img_tow" >
             
              <div class="product_iteam_icons">
                  <i class="fas fa-shopping-cart" onclick="addproducttocart(${iteam.id} )"></i>
                  <i class="fas fa-share"></i>
                  <i class="fas fa-heart"></i>
              </div>
          </div>
          <!-- ------------------- -->
          <div class="product_iteam_text">
              <p>
                  ${iteam.name}
              </p>
              <div class="product_iteam_icon">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
              </div>
              <div class="product_iteam_price">
                <p>
                  ${iteam.price }
                </p>
              </div>
          </div>
      </div> 
    `
    }
    if(iteam.price){
      allproduct_body.innerHTML += `<div class="procuct_iteam  swiper-slide">
          <div class="product_iteam_img">
              <img src="${iteam.img}" alt=""class="product_iteam_img_one">
              <img src="${iteam.img_hover}" alt="" class="product_iteam_img_tow" >
             
              <div class="product_iteam_icons">
                  <i class="fas fa-shopping-cart" onclick="addproducttocart(${iteam.id} )"></i>
                  <i class="fas fa-share"></i>
                  <i class="fas fa-heart"></i>
              </div>
          </div>
          <!-- ------------------- -->
          <div class="product_iteam_text">
              <p>
                  ${iteam.name}
              </p>
              <div class="product_iteam_icon">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
              </div>
              <div class="product_iteam_price">
                <p>
                  ${iteam.price }
                </p>
              </div>
          </div>
      </div> 
    `
    }
   
  })
}
ourproducts()

// function ourallproducts(){
//   let anyproduct = allData.forEach((iteam2)=>{

//      if(price){
//       allproduct_body.innerHTML += `<div class="procuct_iteam  swiper-slide">
//           <div class="product_iteam_img">
//               <img src="${iteam2.img}" alt=""class="product_iteam_img_one">
//               <img src="${iteam2.img_hover}" alt="" class="product_iteam_img_tow" >
//               <div class="product_iteam_discount">
                 
//               </div>
//               <div class="product_iteam_icons">
//                   <i class="fas fa-shopping-cart" onclick="addproducttocart1oiu(${iteam.id} )"></i>
//                   <i class="fas fa-share"></i>
//                   <i class="fas fa-heart"></i>
//               </div>
//           </div>
//           <!-- ------------------- -->
//           <div class="product_iteam_text">
//               <p>
//                   ${iteam2.name}
//               </p>
//               <div class="product_iteam_icon">
//                   <i class="fas fa-star"></i>
//                   <i class="fas fa-star"></i>
//                   <i class="fas fa-star"></i>
//                   <i class="fas fa-star"></i>
//                   <i class="fas fa-star"></i>
//               </div>
//               <div class="product_iteam_price">
//                 <p>
//                   ${iteam2.price }
                  
//                   </span>
//                 </p>
//               </div>
//           </div>
//       </div> 
//     `
//     }
   
//   })
// }
// ourallproducts()


// ============================= array of iteam cart ===========================

var array_of_cart_iteam = []



function addproducttocart(iteamid){
  var anyproduct = allData.find((iteam)=>{
    if (iteamid == iteam.id){
      array_of_cart_iteam.push(iteam)
    }
  })

  // ====================== add product to cart ===================
var cart_continer = document.querySelector(".body_cart_continer")
function addproduct(anyproducts){
  var x =  cart_continer.innerHTML = ""; 
  for(let s = 0 ;s < anyproducts.length ; s++){
    cart_continer.innerHTML += `
        <div class="cart_product">
          <div class="cart_product_img">
              <img src="${anyproducts[s].img}" alt="">
          </div>
          <div class="cart_product_data">
              <h4>${anyproducts[s].name}</h4>
              <p>${anyproducts[s].price}</p>
          </div>
          
          <button  onclick="addproducttocartcount(${s})">
              <i class="fas fa-trash"></i>
          </button>
        </div>
    `;
    
  }


}

addproduct(array_of_cart_iteam);

// ==================== product count===============

 var productcount = array_of_cart_iteam.length
    function productCount(number){
      var numofproductin = document.querySelector(".numofproductin")
      var numofproductsout = document.querySelector(".numofproductsout")
      numofproductin.innerHTML = number
      numofproductsout.innerHTML = number

 }
 productCount(productcount)

//  ======================== total price ========================

var totalpriceheader = document.querySelector(".totalpriceheader")
var totalpriceincart = document.querySelector(".totalpriceincart")
function totalprice (productpricies){
  var arraytotalprice =[]
  total = 0
  for(let i = 0 ; i < productpricies.length ; i++){
    arraytotalprice.push(productpricies[i].price)
  }
  for(let j = 0 ; j <arraytotalprice.length; j++ ){
    total += arraytotalprice[j]
  }
  totalpriceheader.innerHTML = total
  totalpriceincart.innerHTML = total
}

totalprice(array_of_cart_iteam)
localStorage.setItem("arrayofproductsused" ,JSON.stringify(array_of_cart_iteam))



}
// ====================== delet product ====================== 

function addproducttocartcount(index){
  array_of_cart_iteam.splice(index,1)
  addproducttocart()

}
//  =================== to get data from local storige ====================
let retrievedData = localStorage.getItem("arrayofproductsused");
let array_of_cart_iteam1 = JSON.parse(retrievedData);
array_of_cart_iteam = [...array_of_cart_iteam1 ] 


// ==================== back to top button =========================
var back_to_top = document.querySelector(".back_top p")

back_to_top.addEventListener("click",back_top)
function back_top(){
  window.scrollTo({
    top : 0 ,
    behavior :"smooth"
  })
}



// ========================= media quires ===================== 
var openlist_iteam = document.querySelector("#navlinks")
function openlist (){
  openlist_iteam.classList.add("openlinklist")
}
function closelist (){
  openlist_iteam.classList.remove("openlinklist")
}