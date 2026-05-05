> Engr Joshua:
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function toggleMenu() {
  let sidebar = document.getElementById("sidebar");
  sidebar.style.left = sidebar.style.left === "0px" ? "-250px" : "0px";
}

function scrollToShop() {
  document.getElementById("shop").scrollIntoView();
}

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(name + " added to cart");
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

function openCart() {
  document.getElementById("cart").style.right = "0px";
  displayCart();
}

function displayCart() {
  let container = document.getElementById("cart-items");
  let total = 0;
  container.innerHTML = "";

  cart.forEach(item => {
    total += item.price;
    container.innerHTML += <p>${item.name} - $${item.price}</p>;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}

function checkout() {
  alert("Redirecting to payment...");
  window.location.href = "https://paystack.com"; // replace with your payment link
}

updateCartCount();
