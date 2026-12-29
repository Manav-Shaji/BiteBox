import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
import CartItem from "../components/CartItem.jsx";
import { calculateFoodOrderTotals } from "../utils/checkout.js";

function Cart({
  cartItems,
  distinctItemCount,
  totalQuantity,
  subtotal,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveFromCart,
}) {
  const { discount, deliveryFee, total } = calculateFoodOrderTotals(subtotal);

  return (
    <main className="page-shell cart-page premium-page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Your order</p>
          <h1>Shopping cart</h1>
          <p className="premium-subtitle">Your next meal starts here. Review your selections before checkout.</p>
        </div>
        {cartItems.length > 0 && (
          <Link className="secondary-link" to="/">Continue shopping</Link>
        )}
      </header>
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <span className="premium-empty-icon"><ShoppingBag size={30} aria-hidden="true" /></span>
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
              <div><dt>Subtotal</dt><dd>₹{subtotal.toLocaleString("en-IN")}</dd></div>
              <div><dt>10% off orders ₹500+</dt><dd>−₹{discount.toLocaleString("en-IN")}</dd></div>
              <div><dt>Delivery</dt><dd>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</dd></div>
              <div className="grand-total"><dt>Total</dt><dd>₹{total.toLocaleString("en-IN")}</dd></div>
            </dl>
            <Link className="checkout-button" to="/checkout">Review checkout <ArrowRight size={18} aria-hidden="true" /></Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
