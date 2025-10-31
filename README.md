<div align="center">

# 🍕 Food Delivery Application

*A modern, full-featured food delivery platform built with React*

---

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Parcel](https://img.shields.io/badge/Parcel-2.0-E8C48E?style=for-the-badge&logo=parcel&logoColor=black)](https://parceljs.org/)
[![Redux](https://img.shields.io/badge/Redux_Toolkit-1.9+-764ABC?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Jest](https://img.shields.io/badge/Jest-Testing-C21325?style=for-the-badge&logo=jest&logoColor=white)](https://jestjs.io/)

</div>

---

## 🛠️ Tools & Technologies

<div align="center">

### Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### State Management
![Redux](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)

### Build Tools
![Parcel](https://img.shields.io/badge/Parcel-E8C48E?style=for-the-badge&logo=parcel&logoColor=black)
![Babel](https://img.shields.io/badge/Babel-F9DC3E?style=for-the-badge&logo=babel&logoColor=black)

### Testing
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)
![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=for-the-badge&logo=testing-library&logoColor=white)

### Version Control
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)

### Package Manager
![NPM](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)

</div>

---

## 🌟 Overview

A production-ready food delivery application showcasing modern React development practices, efficient bundling with Parcel, robust state management using Redux Toolkit, and comprehensive testing strategies.

---

## ✨ Key Features

### 🚀 Powered by Parcel

Experience next-level development workflow with Parcel's cutting-edge features:

| Feature | Benefit |
|---------|---------|
| 🔥 **Hot Module Replacement** | Instant UI updates without losing state |
| ⚡ **Lightning-Fast Builds** | C++-powered file watching algorithm |
| 💾 **Smart Caching** | Dramatically faster rebuild times |
| 🖼️ **Image Optimization** | Automatic compression and format conversion |
| 🌳 **Tree Shaking** | Remove unused code automatically |
| 📦 **Code Splitting** | Load only what you need, when you need it |
| 🔀 **Differential Bundling** | Optimized builds for modern & legacy browsers |
| 🔒 **HTTPS Support** | Secure development environment |
| 🎯 **Zero Config** | Works out of the box with sensible defaults |

---

## 🍔 Application Architecture

### Component Structure

```
┌─────────────────────────────────────────────────┐
│                    HEADER                        │
│  🏠 Logo              🔍 Search     👤 Profile   │
│  📍 Location          🛒 Cart                    │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│                     BODY                         │
│  ┌──────────────────────────────────────────┐   │
│  │         🔎 Search Bar & Filters          │   │
│  └──────────────────────────────────────────┘   │
│                                                  │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐         │
│  │  🍕 🍔  │  │  🍜 🥘  │  │  🍰 ☕  │         │
│  │ Pizza   │  │ Chinese │  │ Dessert │         │
│  │ ⭐ 4.5   │  │ ⭐ 4.2   │  │ ⭐ 4.8   │         │
│  │ 30 mins │  │ 25 mins │  │ 20 mins │         │
│  └─────────┘  └─────────┘  └─────────┘         │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│                    FOOTER                        │
│  © 2024  •  About  •  Contact  •  Privacy       │
└─────────────────────────────────────────────────┘
```

---

## 📦 Import/Export Patterns

### Default Export/Import
```javascript
// Component.js
export default Component;

// App.js
import Component from "./Component";
```

### Named Export/Import
```javascript
// utils.js
export const formatPrice = (price) => `$${price}`;
export const calculateTotal = (items) => items.reduce((a, b) => a + b, 0);

// Component.js
import { formatPrice, calculateTotal } from "./utils";
```

---

## 🎣 React Hooks

Essential hooks powering our reactive UI:

### `useState()`
Manage component state with ease
```javascript
const [cart, setCart] = useState([]);
const [isLoading, setIsLoading] = useState(false);
```

### `useEffect()`
Handle side effects and lifecycle events
```javascript
useEffect(() => {
  fetchRestaurants();
}, [location]);
```

---

## 🛣️ Routing Architecture

| Type | Description | Use Case |
|------|-------------|----------|
| **Client-Side Routing** | Fast navigation without page reloads | Single Page Application experience |
| **Server-Side Routing** | Traditional full page loads | SEO-critical pages, initial load |

---

## 🔄 Redux Toolkit State Management

Simplified, scalable state management for complex applications.

### Setup Steps

**1. Installation**
```bash
npm install @reduxjs/toolkit react-redux
```

**2. Implementation Flow**

```javascript
// 1️⃣ Create Store
import { configureStore } from '@reduxjs/toolkit';

// 2️⃣ Create Slices
import cartReducer from './slices/cartSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// 3️⃣ Dispatch Actions
dispatch(addToCart(item));

// 4️⃣ Select State
const cartItems = useSelector((state) => state.cart.items);
```

---

## 🧪 Testing Strategy

### Three-Tier Testing Approach

```mermaid
graph TD
    A[Testing Pyramid] --> B[Unit Tests]
    A --> C[Integration Tests]
    A --> D[E2E Tests]
    B --> B1[Components]
    B --> B2[Utilities]
    C --> C1[Feature Flows]
    C --> C2[API Integration]
    D --> D1[Complete User Journeys]
```

| Level | Focus | Tools |
|-------|-------|-------|
| **Unit** | Individual components & functions | Jest, React Testing Library |
| **Integration** | Component interactions | React Testing Library |
| **E2E** | Complete user workflows | Jest, jsdom |

---

## 🛠️ Testing Setup Guide

### Installation

```bash
# Core testing libraries
npm install --save-dev @testing-library/react
npm install --save-dev jest
npm install --save-dev jest-environment-jsdom
npm install --save-dev @testing-library/jest-dom

# Babel dependencies
npm install --save-dev @babel/preset-react
```

### Configuration Steps

1. **Initialize Jest**
   ```bash
   npm init jest@latest
   ```

2. **Configure Babel**
   ```json
   {
     "presets": ["@babel/preset-env", "@babel/preset-react"]
   }
   ```

3. **Update Parcel Config**
   Disable default Babel transpilation to avoid conflicts

4. **Setup Jest Environment**
   Configure jsdom for DOM testing

5. **Import Testing Utilities**
   Add @testing-library/jest-dom for enhanced matchers

---

## ⚠️ Important Note

> **Restaurant Menu API Issue**: The restaurant menu API is currently broken, so you may not see the menu for each restaurant. This is a known issue with the external API service.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Build for production
npm run build
```

---

## 📁 Project Structure

```
food-delivery/
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── RestaurantCard.js
│   │   └── Cart.js
│   ├── slices/
│   │   └── cartSlice.js
│   ├── utils/
│   │   └── constants.js
│   ├── __tests__/
│   │   └── RestaurantCard.test.js
│   └── App.js
├── package.json
└── README.md
```

---

## 🎯 Learning Outcomes

This project demonstrates:

- ✅ Modern React patterns and best practices
- ✅ Efficient bundling and optimization with Parcel
- ✅ Scalable state management with Redux Toolkit
- ✅ Comprehensive testing strategies
- ✅ Clean component architecture
- ✅ Performance optimization techniques

---

<div align="center">

### 🌟 Part of Namaste React Learning Series

**Built with ❤️ using React, Redux Toolkit & Parcel**

[🐛 Report Bug](https://github.com/yourusername/food-delivery/issues) • [✨ Request Feature](https://github.com/yourusername/food-delivery/issues)

</div>