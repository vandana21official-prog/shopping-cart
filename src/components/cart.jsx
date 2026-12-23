import React from "react";

function Cart({ cart, removeFromCart }) {
  return (
    <div className="cart">
      <h2>My Cart</h2>

      {cart ? (
        <>
          <h3>Classic White T-Shirt</h3>
          <p>Quantity: 1</p>
          <h3>Total: ₹599</h3>

          <button onClick={removeFromCart}>
            Remove
          </button>
        </>
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
}

export default Cart;