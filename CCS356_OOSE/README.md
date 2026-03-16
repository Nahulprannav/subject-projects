# CCS356: "Lumière" - E-Commerce OOSE Core

### Vision
A high-fidelity, object-oriented e-commerce storefront. This project demonstrates how software engineering principles (OOSE Design Patterns) translate into modern web architecture.

### Implemented Design Patterns:
- **Singleton Pattern**: The `Cart` class ensures only a single shopping cart instance exists and manages its global state.
- **Factory Pattern**: The `ProductFactory` dynamically instantiates different types of products (`PhysicalProduct`, `DigitalProduct`) based on input parameters.
- **Strategy Pattern**: The `PaymentStrategy` interface defines multiple interchangeable algorithms for checkout (`CreditCardStrategy`, `PayPalStrategy`, `CryptoStrategy`).
- **Observer Pattern**: The notification system acts as a `Subject` that broadcasts order and cart updates to UI `Observers` in real-time.

### Advanced Features:
- **Dynamic UX**: Real-time cart updates and interactive checkout flows.
- **Premium UI**: Dark mode, glassmorphism design system using raw vanilla CSS. Smooth transitions and hover animations.

### How to Run:
Simply open `index.html` in any modern web browser.
