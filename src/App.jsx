import React, { useState } from "react";
import Product from "./components/Product";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState(false);

  const addToCart = () => {
    setCart(true);
  };

  const removeFromCart = () => {
    setCart(false);
  };

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      <Product addToCart={addToCart} />

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}

export default App;