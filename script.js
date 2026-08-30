/* ================= SLIDER ================= */

let slideIndex = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");


function showSlide(index) {

    if (index >= slides.length) {
        slideIndex = 0;
    }

    if (index < 0) {
        slideIndex = slides.length - 1;
    }

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active-dot");
    });

    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active-dot");
}


function changeSlide(direction) {

    slideIndex += direction;

    showSlide(slideIndex);
}


function currentSlide(index) {

    slideIndex = index;

    showSlide(slideIndex);
}


/* Automatic Slider */

setInterval(() => {

    slideIndex++;

    showSlide(slideIndex);

}, 4000);



/* ================= SCROLL ================= */

function scrollToProducts() {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

}



/* ================= CART ================= */

let cart = [];


function addToCart(productName, price) {

    cart.push({
        name: productName,
        price: price
    });

    updateCart();

    alert(productName + " added to cart!");
}


function updateCart() {

    document.getElementById("cartCount").innerText = cart.length;

    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {

        cartItems.innerHTML = "Your cart is empty.";

        document.getElementById("cartTotal").innerText = "Total: ₹0";

        return;
    }


    let html = "";
    let total = 0;


    cart.forEach((item, index) => {

        total += item.price;

        html += `
            <div class="cart-item">

                <span>${item.name}</span>

                <strong>₹${item.price}</strong>

            </div>
        `;

    });


    cartItems.innerHTML = html;

    document.getElementById("cartTotal").innerText =
        "Total: ₹" + total;
}



function showCart() {

    document.getElementById("cartPopup").style.display = "flex";

    updateCart();
}



function closeCart() {

    document.getElementById("cartPopup").style.display = "none";
}



function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert(
        "Thank you for shopping with Royal Fashion!\n\n" +
        "Checkout system can be connected with WhatsApp/Payment Gateway later."
    );
}