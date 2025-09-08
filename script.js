let menuBtn=document.querySelector(".menubtn");
let navLinks=document.querySelector(".two");

menuBtn.addEventListener("click",()=>{
    navLinks.classList.toggle("active");
});

window.onload=function(){
    let loggedin=localStorage.getItem("isloggedin");

    if(!loggedin){
        window.Location.href="login.html";
    }
}
function logout(){
    localStorage.removeItem("isloggedin");
    window.location.href="login.html";
}
// Function to update cart count in navbar
function updatecartcount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cartcount").textContent = cart.length;
}

// Jab page load ho tabhi update ho jaye
window.onload = function() {
  updatecartcount();
}
function addtocart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: name, price: price });
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(name + " added to cart!");
  updatecartcount();  // 🟢 Count turant update hoga
}