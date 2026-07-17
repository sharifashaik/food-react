# 🍔 Food Ordering Application

A fast, responsive, and dynamic food ordering web application built using React, Vite, and JavaScript. The application lets users browse menu items, manage a slide-out cart drawer, and proceed through a seamless payment method selection interface.

---

## 🚀 Key Features

* **⚡ Powered by Vite:** Ultra-fast development server performance and optimized builds.
* **🛒 Interactive Cart Drawer (`CartDrawer.jsx`):** A slide-out component that displays selected dishes, calculates totals, and manages active orders.
* **🍱 Dynamic Menu (`MenuCard.jsx`):** Reusable component layout for displaying food items with descriptions, images, and prices.
* **💳 Payment Selection (`PaymentSelector.jsx`):** A streamlined interface allowing customers to select their preferred payment method during checkout.
* **📱 Unified Flow (`FoodOrderApp.jsx`):** Core application workflow coordinator linking the menu, cart system, and payment features.

---

## 🛠️ Technology Stack

* **Frontend Library:** React.js (Functional Components)
* **Build Ecosystem:** Vite
* **Programming Language:** JavaScript (JSX)
* **Styling:** CSS3 (`App.css`, `index.css`)

---

## 📁 Project Structure

```text
food-react/
└── src/
    ├── assets/               # Media elements (hero.png, react.svg, vite.svg)
    ├── component/            # UI components
    │   ├── CartDrawer.jsx    # Shopping cart panel
    │   ├── MenuCard.jsx      # Individual food menu item component
    │   └── PaymentSelector.jsx # Checkout payment option screen
    ├── App.css               # Global layout styling
    ├── App.jsx               # Main root app layout
    ├── FoodOrderApp.jsx      # Central hub logic for the food ordering engine
    ├── index.css             # Base styles
    └── main.jsx              # Application entry point
