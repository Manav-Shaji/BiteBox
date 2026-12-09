import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";

const fallbackImage =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85";

function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <article className="cart-item">
      <img
        src={item.image}
        alt=""
        width="120"
        height="120"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = fallbackImage;
        }}
      />
      <div className="cart-item-copy">
        <p>{item.category}</p>
        <h3><Link to={`/food/${item.id}`}>{item.name}</Link></h3>
        <strong>{formatCurrency(item.price)} each</strong>
      </div>
      <div className="cart-item-actions">
        <div className="quantity-selector" role="group" aria-label={`${item.name} quantity`}>
          <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => decreaseQuantity(item.id)}>−</button>
          <span aria-live="polite" aria-atomic="true">{item.quantity}</span>
          <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => increaseQuantity(item.id)}>+</button>
        </div>
        <strong className="cart-item-subtotal">
          <span>Item total</span>
          {formatCurrency(item.price * item.quantity)}
        </strong>
        <button
          className="remove-button"
          type="button"
          aria-label={`Remove ${item.name} from cart`}
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
      </div>
    </article>
  );
}

export default CartItem;
