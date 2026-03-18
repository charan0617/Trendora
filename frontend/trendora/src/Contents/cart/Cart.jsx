import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  if (!cartItems) return <p style={{ height: "410px", fontSize: "2rem" }}>Loading cart...</p>;

  return (
    <div style={{ padding: "20px", height: "400px"}}>
      <h2>Your Cart ({cartItems.length})</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
                textAlign: "center",
                boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <img src={item.img} alt={item.name} width="120" style={{ borderRadius: "8px" }} />
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  marginTop: "10px",
                  padding: "6px 12px",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
