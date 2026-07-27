let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(item, price) {
  cart.push({item, price});
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(item + " added to cart");
}

if (document.getElementById('cartList')) {
  let list = document.getElementById('cartList');
  cart.forEach(i => {
    let li = document.createElement('li');
    li.textContent = i.item + " - ₹" + i.price;
    list.appendChild(li);
  });
}

function placeOrder() {
  alert("Order placed successfully!");
  localStorage.removeItem('cart');
  window.location.href = "index.html";
}
