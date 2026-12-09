import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { CheckIcon } from "../components/Icons.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";

function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const discount = subtotal >= 500 ? subtotal * 0.1 : 0;
  const deliveryFee = subtotal > 0 && subtotal < 299 ? 49 : 0;
  const total = subtotal - discount + deliveryFee;

  if (orderPlaced) {
    return (
      <main className="page-shell empty-state order-success">
        <section className="order-success-content" role="status" aria-live="polite">
          <div className="success-mark"><CheckIcon /></div>
          <p className="eyebrow">Order confirmed</p>
          <h1>Order placed</h1>
          <p>Your order has been confirmed. Thanks for choosing BiteBox</p>
          <Link className="primary-link" to="/">Back to menu</Link>
        </section>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="page-shell empty-state">
        <h1>Nothing to check out</h1>
        <Link className="primary-link" to="/">Return to menu</Link>
      </main>
    );
  }

  return (
    <main className="page-shell checkout-page">
      <header className="page-heading">
        <p className="eyebrow">Final review</p>
        <h1>Checkout summary</h1>
      </header>
      <div className="checkout-layout">
        <section className="checkout-items">
          {cartItems.map((item) => (
            <div key={item.id}>
                <span><strong>{item.quantity} × {item.name}</strong><small>{formatCurrency(item.price)} each</small></span>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </div>
          ))}
        </section>
        <aside className="order-summary">
          <h2>Payment summary</h2>
          <dl>
            <div><dt>Subtotal</dt><dd>{formatCurrency(subtotal)}</dd></div>
            <div><dt>10% off orders ₹500+</dt><dd>−{formatCurrency(discount)}</dd></div>
            <div><dt>Delivery</dt><dd>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</dd></div>
            <div className="grand-total"><dt>Total due</dt><dd>{formatCurrency(total)}</dd></div>
          </dl>
          <button
            className="checkout-button"
            type="button"
            onClick={() => {
              clearCart();
              setOrderPlaced(true);
            }}
          >
            Place order
          </button>
          <Link className="back-link" to="/cart">Edit cart</Link>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
