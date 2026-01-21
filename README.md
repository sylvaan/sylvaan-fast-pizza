# 🍕 Fast React Pizza Co.

A responsive, feature-rich pizza ordering application built with modern React.

## ✨ Features

- **Menu**: Browse our delicious pizzas with real-time availability.
- **Cart**: Add, remove, and update quantities seamlessly.
- **Order**: Place orders with name, phone, and optional priority handling.
- **Geolocation**: Auto-detect your address for faster checkout.
- **Order Tracking**: Search for your order ID to see estimated delivery time and live status.
- **Responsive Design**: Optimized for everything from mobile phones to desktops.

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **State Management**: Redux Toolkit (Cart & User state)
- **Routing**: React Router v6 (Data Loaders & Actions)
- **Styling**: Tailwind CSS
- **API**: [Fast Pizza API](https://react-fast-pizza-api.jonas.io/api)

## 🚀 Getting Started

1.  **Install dependencies**

    ```bash
    npm install
    ```

2.  **Run the development server**

    ```bash
    npm run dev
    ```

3.  **Build for production**
    ```bash
    npm run build
    ```

## 📂 Project Structure

- `src/features`: core logic split by domain (menu, cart, order, user)
- `src/ui`: reusable components (Button, Header, Error, etc.)
- `src/services`: API integration
- `src/store.ts`: Redux store configuration

---

_Created as part of the React Agentic Development course._
