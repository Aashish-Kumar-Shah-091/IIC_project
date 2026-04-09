2// Load cart items from localStorage on page load
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Toggle cart visibility
function toggleCart() {
    const cartBox = document.getElementById("cart-box");
    cartBox.classList.toggle("active");
    updateCartUI();
}

// Add item to cart
function addToCart(productName) {
    cartItems.push({ name: productName, quantity: 1 });
    updateCartUI();
    saveCartToLocalStorage();
}

// Update cart UI
function updateCartUI() {
    const cartItemsList = document.getElementById("cart-items");
    const cartMessage = document.getElementById("cart-message");

    if (cartItems.length === 0) {
        cartMessage.style.display = "block";
        cartItemsList.style.display = "none";
    } else {
        cartMessage.style.display = "none";
        cartItemsList.style.display = "block";

        cartItemsList.innerHTML = cartItems
            .map(
                (item, index) => `
            <li>
                <span>${item.name}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </li>`
            )
            .join("");
    }
}

// Remove item from cart
function removeFromCart(index) {
    cartItems.splice(index, 1);
    updateCartUI();
    saveCartToLocalStorage();
}

// Clear cart
function clearCart() {
    cartItems = [];
    updateCartUI();
    saveCartToLocalStorage();
}

// Go to shopping page
function goToShopping() {
    window.location.href = "/shop"; // Replace with your shop page URL
}

// Save cart to localStorage
function saveCartToLocalStorage() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

//login page / profile
function closePopup() {
    document.getElementById("popup").style.display = "none";
}

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    
    emailError.style.display = "none";
    passwordError.style.display = "none";
    
    if (!email.includes("@")) {
        emailError.style.display = "block";
        return;
    }
    if (password.length < 6) {
        passwordError.style.display = "block";
        return;
    }
    document.getElementById("popup").style.display = "block";
});