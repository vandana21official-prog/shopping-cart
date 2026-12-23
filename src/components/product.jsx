import React from "react";

function Product({ addToCart }) {
  return (
    <div className="product">
      <img
        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
        alt="White T-shirt"
      />

      <h2>Classic White T-Shirt</h2>
      <p>Price: ₹599</p>
      <p>Size: M</p>

      <button onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;