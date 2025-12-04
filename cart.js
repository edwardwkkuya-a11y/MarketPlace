// Cart-specific functions
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
    }
    
    // Calculate subtotal
    getSubtotal() {
        return this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }
    
    // Calculate tax (assuming 10% tax rate)
    getTax() {
        return this.getSubtotal() * 0.1;
    }
    
    // Calculate total
    getTotal() {
        return this.getSubtotal() + this.getTax();
    }
    
    // Save cart to localStorage
    saveToStorage() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }
    
    // Clear cart
    clearCart() {
        this.items = [];
        this.saveToStorage();
        return this.items;
    }
    
    // Checkout simulation
    checkout() {
        if (this.items.length === 0) {
            alert('Your cart is empty!');
            return false;
        }
        
        const orderDetails = {
            items: this.items,
            subtotal: this.getSubtotal(),
            tax: this.getTax(),
            total: this.getTotal(),
            orderId: 'ORD-' + Date.now(),
            date: new Date().toISOString()
        };
        
        // In a real application, you would send this to a server
        console.log('Checkout completed:', orderDetails);
        
        // Clear cart after successful checkout
        this.clearCart();
        
        // Show success message
        alert(`Order placed successfully! Your order ID is ${orderDetails.orderId}`);
        
        return orderDetails;
    }
}

// Initialize cart
const shoppingCart = new ShoppingCart();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ShoppingCart };
}


function renderCartItems() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotalElement.textContent = '$0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Add event listeners for quantity buttons
    cartItemsContainer.querySelectorAll('.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const item = cart.find(item => item.id === id);
            if (item) {
                updateQuantity(id, item.quantity - 1);
            }
        });
    });
    
    cartItemsContainer.querySelectorAll('.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const item = cart.find(item => item.id === id);
            if (item) {
                updateQuantity(id, item.quantity + 1);
            }
        });
    });
    
    cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('.remove-item').dataset.id);
            removeFromCart(id);
        });
    });
    
    cartTotalElement.textContent = `$${total.toFixed(2)}`;
    
    // Update cart footer to include checkout button
    document.querySelector('.cart-footer').innerHTML = `
        <div class="cart-total">
            <span>Total:</span>
            <span id="cartTotal">$${total.toFixed(2)}</span>
        </div>
        <button class="btn checkout-btn" id="goToCheckout">Proceed to Checkout</button>
    `;
    
    // Add checkout button event listener
    document.getElementById('goToCheckout').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }
        window.location.href = 'checkout.html';
    });
}
    