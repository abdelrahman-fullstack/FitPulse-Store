let totalPrice = 0;

/**
 * Adds product price to total price
 * @param {number} price 
 * @param {string} itemName 
 */
function addToCart(price, itemName) {
    totalPrice += price;
    updateCartUI();
}


function resetCart() {
    totalPrice = 0;
    updateCartUI();
}

function updateCartUI() {
    const totalElement = document.getElementById('total-price');
    if (totalElement) {
        totalElement.innerText = `$${totalPrice.toFixed(2)}`;
    }
}

function checkoutAlert() {
    if (totalPrice === 0) {
        alert("Your basket is empty. Please add items before checking out!");
    } else {
        alert(`Thank you! Your total order amount is $${totalPrice.toFixed(2)}.`);
    }
}