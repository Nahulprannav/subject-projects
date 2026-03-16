/**
 * OOSE Design Patterns Implementation
 * 1. Singleton (Cart)
 * 2. Factory (Products)
 * 3. Strategy (Payment)
 * 4. Observer (Notifications)
 */

// ==========================================
// 1. OBSERVER PATTERN: Notification System
// ==========================================
class Subject {
    constructor() {
        this.observers = [];
    }

    subscribe(observer) {
        this.observers.push(observer);
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    notify(message, type) {
        this.observers.forEach(observer => observer.update(message, type));
    }
}

class UINotificationObserver {
    update(message, type = 'info') {
        const container = document.getElementById('notification-container');
        const notif = document.createElement('div');
        notif.className = `notification ${type}`;
        
        let icon = 'info-circle';
        if (type === 'success') icon = 'check-circle';
        
        notif.innerHTML = `<i class="fa-solid fa-${icon}"></i> <span>${message}</span>`;
        container.appendChild(notif);

        // Remove after 3 seconds
        setTimeout(() => {
            notif.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    }
}

const notificationSystem = new Subject();
notificationSystem.subscribe(new UINotificationObserver());

// ==========================================
// 2. SINGLETON PATTERN: Shopping Cart
// ==========================================
class Cart {
    constructor() {
        if (Cart.instance) {
            return Cart.instance;
        }
        this.items = [];
        Cart.instance = this;
    }

    static getInstance() {
        if (!Cart.instance) {
            Cart.instance = new Cart();
        }
        return Cart.instance;
    }

    addItem(product) {
        this.items.push(product);
        notificationSystem.notify(`Added ${product.name} to cart`, 'info');
        this.updateUI();
    }

    removeItem(index) {
        const removed = this.items.splice(index, 1)[0];
        notificationSystem.notify(`Removed ${removed.name} from cart`, 'info');
        this.updateUI();
    }

    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }

    clear() {
        this.items = [];
        this.updateUI();
    }

    updateUI() {
        document.getElementById('cart-count').textContent = this.items.length;
        const cartItemsContainer = document.getElementById('cart-items');
        cartItemsContainer.innerHTML = '';

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        } else {
            this.items.forEach((item, index) => {
                const domItem = document.createElement('div');
                domItem.className = 'cart-item';
                domItem.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                    </div>
                    <button class="remove-btn" onclick="cartApp.removeItem(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                `;
                cartItemsContainer.appendChild(domItem);
            });
        }

        document.getElementById('cart-total-price').textContent = `$${this.getTotal().toFixed(2)}`;
    }
}

const cartApp = Cart.getInstance(); // Global reference for inline onclicks

// ==========================================
// 3. FACTORY PATTERN: Product Creation
// ==========================================
class Product {
    constructor(id, name, price, icon) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.icon = icon;
    }

    getType() {
        return "Generic";
    }
}

class PhysicalProduct extends Product {
    getType() {
        return "Physical";
    }
}

class DigitalProduct extends Product {
    getType() {
        return "Digital";
    }
}

class ProductFactory {
    static createProduct(type, id, name, price, icon) {
        switch(type.toLowerCase()) {
            case 'physical':
                return new PhysicalProduct(id, name, price, icon);
            case 'digital':
                return new DigitalProduct(id, name, price, icon);
            default:
                throw new Error("Invalid product type");
        }
    }
}

// ==========================================
// 4. STRATEGY PATTERN: Payment Methods
// ==========================================
class PaymentStrategy {
    pay(amount) {
        throw new Error("pay() must be implemented by concrete strategies.");
    }
}

class CreditCardStrategy extends PaymentStrategy {
    pay(amount) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(`Successfully charged $${amount.toFixed(2)} via Credit Card. Processing fees applied.`);
            }, 1000);
        });
    }
}

class PayPalStrategy extends PaymentStrategy {
    pay(amount) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(`Successfully processed $${amount.toFixed(2)} via PayPal. Redirecting...`);
            }, 1000);
        });
    }
}

class CryptoStrategy extends PaymentStrategy {
    pay(amount) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(`Successfully received crypto equivalent of $${amount.toFixed(2)}.`);
            }, 1000);
        });
    }
}

class CheckoutProcessor {
    constructor(strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    async processPayment(amount) {
        if (!this.strategy) {
            throw new Error("Payment strategy not set!");
        }
        notificationSystem.notify("Processing payment...", "info");
        const result = await this.strategy.pay(amount);
        notificationSystem.notify(result, "success");
    }
}


// ==========================================
// APPLICATION INITIALIZATION & DOM LOGIC
// ==========================================

const products = [
    ProductFactory.createProduct('physical', 1, 'Mechanical Keyboard', 149.99, 'fa-keyboard'),
    ProductFactory.createProduct('physical', 2, 'Noise Cancelling Headphones', 299.99, 'fa-headphones'),
    ProductFactory.createProduct('physical', 3, 'Ergonomic Mouse', 79.99, 'fa-computer-mouse'),
    ProductFactory.createProduct('digital', 4, 'Pro Design Software License', 199.99, 'fa-pen-nib'),
    ProductFactory.createProduct('digital', 5, 'Cloud Storage 1TB (1Yr)', 99.99, 'fa-cloud'),
    ProductFactory.createProduct('digital', 6, 'Masterclass Web Dev Course', 49.99, 'fa-code')
];

function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const isDigital = product.getType() === 'Digital';
        const typeColor = isDigital ? 'style="color: #60a5fa;"' : 'style="color: #34d399;"';
        
        const card = document.createElement('div');
        card.className = 'product-card glass';
        card.innerHTML = `
            <div class="product-type" ${typeColor}>${product.getType()}</div>
            <div class="product-image">
                <i class="fa-solid ${product.icon}"></i>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cartApp.addItem(product);
    }
}

// UI Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    cartApp.updateUI();

    const cartSidebar = document.getElementById('cart-sidebar');
    const checkoutModal = document.getElementById('checkout-modal');

    // Cart Toggle
    document.getElementById('cart-toggle-btn').addEventListener('click', () => {
        cartSidebar.classList.add('open');
    });
    
    document.getElementById('close-cart-btn').addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });

    // Modal Toggle
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cartApp.items.length === 0) {
            notificationSystem.notify("Cannot checkout an empty cart", "info");
            return;
        }
        cartSidebar.classList.remove('open');
        checkoutModal.classList.add('active');
    });

    document.getElementById('close-modal-btn').addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });

    // Payment Processing
    document.getElementById('pay-btn').addEventListener('click', async () => {
        const selectedMethod = document.querySelector('input[name="payment"]:checked').value;
        const totalAmount = cartApp.getTotal();
        const processor = new CheckoutProcessor();

        switch (selectedMethod) {
            case 'creditCard':
                processor.setStrategy(new CreditCardStrategy());
                break;
            case 'paypal':
                processor.setStrategy(new PayPalStrategy());
                break;
            case 'crypto':
                processor.setStrategy(new CryptoStrategy());
                break;
        }

        const payBtn = document.getElementById('pay-btn');
        payBtn.disabled = true;
        payBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

        await processor.processPayment(totalAmount);
        
        checkoutModal.classList.remove('active');
        cartApp.clear();
        notificationSystem.notify("Order completed successfully!", "success");

        payBtn.disabled = false;
        payBtn.innerHTML = 'Pay Now';
    });
});
