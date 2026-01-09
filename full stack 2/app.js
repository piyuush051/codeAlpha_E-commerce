function viewProduct(name, price, image) {
    localStorage.setItem("product", JSON.stringify({name, price, image}));
    window.location.href = "product.html";
}

if (document.getElementById("name")) {
    let p = JSON.parse(localStorage.getItem("product"));
    document.getElementById("name").innerText = p.name;
    document.getElementById("price").innerText = "₹" + p.price;
    document.getElementById("image").src = p.image;
}

function addToCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let p = JSON.parse(localStorage.getItem("product"));
    cart.push(p);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");

    // Add animation class to the button
    const button = document.querySelector('button[onclick="addToCart()"]');
    if (button) {
        button.classList.add('added-to-cart');
        setTimeout(() => {
            button.classList.remove('added-to-cart');
        }, 500); // Remove class after 500ms
    }
}

if (document.getElementById("cart")) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;
    let html = "";
    cart.forEach(item => {
        html += `<p>${item.name} - ₹${item.price}</p>`;
        total += item.price;
    });
    document.getElementById("cart").innerHTML = html;
    document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeFromCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let p = JSON.parse(localStorage.getItem("product"));
    cart = cart.filter(item => item.name !== p.name || item.price !== p.price); // Remove matching item
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Removed from cart");
}

function placeOrder() {
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    // Refresh cart display
    document.getElementById("cart").innerHTML = "";
    document.getElementById("total").innerText = "Total: ₹0";
}
