import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <CartProvider>
        <App />
      </CartProvider>
    </div>
  </StrictMode>
);
