import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { CheckIcon } from "../components/Icons.jsx";
import { getOrderStatus } from "../utils/orderDetails.js";

function OrderSuccess() {
  const { orderId } = useParams();
  const currentUser = useSelector((state) => state.user.currentUser);
  const userEmail = currentUser?.email;
  const order = useSelector((state) =>
    state.orders.find(
      (item) => userEmail && item.id === orderId && item.userEmail === userEmail,
    ),
  );

  if (!order) {
    return (
      <main className="page-shell empty-state order-success premium-page">
        <section className="order-success-content">
          <p className="eyebrow">Order unavailable</p>
          <h1>We could not find this order</h1>
          <p>Review your account orders or return to the menu.</p>
          <Link className="primary-link" to="/">
            Back to menu
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell empty-state order-success premium-page">
      <section className="order-success-content" role="status" aria-live="polite">
        <div className="success-mark">
          <CheckIcon />
        </div>
        <p className="eyebrow">Order confirmed</p>
        <h1>Your food order was placed</h1>
        <p>Current status: {getOrderStatus(order.items)}</p>
        <p>
          Reference <strong>{order.id}</strong>
        </p>
        <p>
          {order.totalItems} items · ₹
          {order.totalAmount.toLocaleString("en-IN")}
        </p>
        <p>
          Payment: {order.paymentMethod}. This demo does not process a real
          payment.
        </p>
        <div className="order-success-actions">
          {currentUser && (
            <Link className="primary-link" to="/account/orders">
              View my orders
            </Link>
          )}
          <Link className="primary-link" to="/">
            Back to menu
          </Link>
        </div>
      </section>
    </main>
  );
}

export default OrderSuccess;
