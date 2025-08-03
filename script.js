// script.js
const cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(id) {
    if (!cart.includes(id)) {
        cart.push(id);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Product added to cart');
    } else {
        alert('Product already in cart');
    }
}

function loadCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    let total = 0;

    cart.forEach(item => {
        const itemPrice = item === 1 ? 10 : 20; // Assuming Product 1 is $10, Product 2 is $20
        total += itemPrice;
        cartContainer.innerHTML += `<div>Product ${item} - $${itemPrice}</div>`;
    });

    cartTotal.innerText = total;
}

function checkout() {
    if (cart.length > 0) {
        alert('Proceeding to checkout...');
        window.location.href = 'checkout.html';
    } else {
        alert('Your cart is empty.');
    }
    
}

function handleCheckout(event) {
    event.preventDefault();
    // handle the checkout process here
    localStorage.setItem('order', JSON.stringify(cart));
    window.location.href = 'Confirmation.html'; // Redirect to the confirmation page
}

function goToProducts() {
    window.location.href = 'products.html';
}

function displayOrderDetails() {
    const orderDetailsList = document.getElementById('order-details');
    const order = JSON.parse(localStorage.getItem('order')) || [];
    
    order.forEach(item => {
        orderDetailsList.innerHTML += `<li>Product ${item}</li>`;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    if (document.getElementById('order-details')) {
        displayOrderDetails();
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".animated-title");
    title.style.opacity = 0;

    setTimeout(() => {
        title.style.transition = "opacity 2s ease-out";
        title.style.opacity = 1;
    }, 500);
});
function handleContact(event) {
    event.preventDefault(); // Prevent the default form submission behavior

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Simulate form processing
    console.log("Contact Form Submitted", { name, email, message });

    // Show an alert or confirmation
    alert("Thank you, " + name + "! Your message has been sent.");
    
    // Clear the form
    document.getElementById("contact-form").reset();
}

function removeItem(productId) {
    console.log(`Removing ${productId}`);
    // remove the item from the cart
}

function checkout() {
    window.location.href = 'checkout.html'; // Proceed to checkout
}
// Validate email before showing Gmail link
document.getElementById('email-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form from submitting

    const email = document.getElementById('email').value;

    // Check if the email contains "@" symbol
    if (email.includes('@')) {
        // If valid, show the Gmail link and hide the form
        document.getElementById('gmail-link').style.display = 'inline-block';
        document.getElementById('gmail-link').href = `mailto:${email}?subject=Your%20Subject&body=Your%20Message`;
    } else {
        alert('Please enter a valid email with "@" symbol.');
    }
});