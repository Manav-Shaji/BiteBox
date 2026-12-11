import { Link } from "react-router-dom";
import CartItem from "../components/CartItem.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";

function Cart({
  cartItems,
  distinctItemCount,
  totalQuantity,
  subtotal,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveFromCart,
}) {
  const discount = subtotal >= 500 ? subtotal * 0.1 : 0;
  const deliveryFee = subtotal > 0 && subtotal < 299 ? 49 : 0;
  const total = subtotal - discount + deliveryFee;

  return (
    <main className="page-shell cart-page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Your order</p>
          <h1>Shopping cart</h1>
        </div>
        {cartItems.length > 0 && (
          <Link className="secondary-link" to="/">Continue shopping</Link>
        )}
      </header>
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Add a dish and it will appear here.</p>
          <Link className="primary-link" to="/">Browse the menu</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-list" aria-label="Cart items">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncreaseQuantity={onIncreaseQuantity}
                onDecreaseQuantity={onDecreaseQuantity}
                onRemoveFromCart={onRemoveFromCart}
              />
            ))}
          </section>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="summary-count">
              <span>{distinctItemCount} distinct items</span>
              <span>{totalQuantity} total quantity</span>
            </div>
            <dl>
              <div><dt>Subtotal</dt><dd>{formatCurrency(subtotal)}</dd></div>
              <div><dt>10% off orders ₹500+</dt><dd>−{formatCurrency(discount)}</dd></div>
              <div><dt>Delivery</dt><dd>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</dd></div>
              <div className="grand-total"><dt>Total</dt><dd>{formatCurrency(total)}</dd></div>
            </dl>
            <Link className="checkout-button" to="/checkout">Review checkout</Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
