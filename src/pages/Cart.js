import React from "react";

function Cart({ cart, setCart }) {
  // Increase quantity
  const increaseQty = (index) => {
    const newCart = [...cart];
    if (!newCart[index].qty) newCart[index].qty = 1;
    newCart[index].qty += 1;
    setCart(newCart);
  };

  // Decrease quantity
  const decreaseQty = (index) => {
    const newCart = [...cart];
    if (!newCart[index].qty) newCart[index].qty = 1;
    newCart[index].qty -= 1;
    if (newCart[index].qty <= 0) {
      newCart.splice(index, 1); // remove item if qty 0
    }
    setCart(newCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * (item.qty || 1),
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Cart</h1>

      {cart.length === 0 ? (
        <p style={styles.emptyMsg}>Your cart is empty 😔</p>
      ) : (
        <div style={styles.cartList}>
          {cart.map((item, index) => (
            <div key={index} style={styles.cartItem}>
              <div
                style={{
                  ...styles.image,
                  backgroundImage: `url(${item.image})`,
                }}
              />
              <div style={styles.details}>
                <h3 style={styles.name}>{item.name}</h3>
                <p style={styles.price}>${item.price}</p>
                <div style={styles.qtyControl}>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => decreaseQty(index)}
                  >
                    -
                  </button>
                  <span style={styles.qty}>{item.qty || 1}</span>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => increaseQty(index)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <div style={styles.total}>
          <h2>Total: ${totalPrice}</h2>
        </div>
      )}
    </div>
  );
}

export default Cart;

// --- Inline Styles ---
const styles = {
  container: {
    padding: "20px",
    maxWidth: "800px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  emptyMsg: {
    textAlign: "center",
    fontSize: "18px",
  },
  cartList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  cartItem: {
    display: "flex",
    gap: "15px",
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "8px",
    alignItems: "center",
  },
  image: {
    width: "80px",
    height: "80px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "8px",
  },
  details: {
    display: "flex",
    flexDirection: "column",
  },
  name: {
    margin: "0",
  },
  price: {
    margin: "5px 0 0 0",
    fontWeight: "bold",
  },
  qtyControl: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "5px",
  },
  qtyBtn: {
    padding: "2px 10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  qty: {
    fontWeight: "bold",
    minWidth: "20px",
    textAlign: "center",
  },
  total: {
    marginTop: "20px",
    textAlign: "right",
    fontSize: "20px",
    fontWeight: "bold",
  },
};
