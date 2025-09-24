import React from "react";

function MenuItem({ image, name, price, addToCart }) {
  return (
    <div className="menuItem">
      <div style={{ backgroundImage: `url(${image})` }}> </div>
      <h1> {name} </h1>
      <p> ${price} </p>

      {/* Add to Cart Button */}
      <button className="addToCartBtn" onClick={() => addToCart({ name, price, image })}>
        Add to Cart
      </button>
    </div>
  );
}

export default MenuItem;
