# 💱 Cyber FinTech Currency Converter

A premium, highly-responsive Currency Converter web application built with HTML, CSS, and Vanilla JavaScript. It features real-time exchange rates, native currency formatting, a beautiful Dark/Light glassmorphism UI, and lightning-fast debounced auto-conversions.

## ✨ Features
- **Real-Time Exchange Rates** via the `@fawazahmed0` CDN.
- **Glassmorphism UI**: Beautiful dark and light modes with custom CSS variables and neon accents.
- **Debounced Auto-Convert**: Automatically converts currencies as you type, without needing to press a button!
- **Native Formatting**: Automatically formats amounts with exact native currency symbols (e.g., `$100.00`, `₹8,352.00`) using JavaScript's built-in `Intl.NumberFormat`.
- **Copy to Clipboard**: One-click copy with visual success feedback.
- **Skeleton Loading States**: Smooth animated shimmering loaders while fetching network data.

## 🚀 Live Demo
https://sainibharat.github.io/currency-converter/

## 🛠️ Installation & Setup
Simply clone the repository or download the files and open `index.html` in your browser. No complex build steps or package managers are required!

## 📂 Project Structure
- `index.html` - The accessible markup and structure.
- `style.css` - Custom styling handling the glassmorphism, neon glows, and theme toggling.
- `cc.js` - The core application logic (API pulling, debouncing, formatting, DOM manipulation).
- `flag_code.js` - A dictionary mapping currency ISO codes to country codes to pull the correct flag images.
