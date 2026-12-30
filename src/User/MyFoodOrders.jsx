import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { getCustomerOrders, getOrderStatus } from "../utils/orderDetails.js";


const EMPTY_LIST = [];

function MyFoodOrders() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const orders = useSelector((state) => state.orders || EMPTY_LIST);
  const userOrders = getCustomerOrders(orders, currentUser);

  return (
    <main className="page-shell dashboard-page premium-orders-page">
      <header className="page-heading">
        <p className="eyebrow">My BiteBox</p>
        <h1>My food orders</h1>
      </header>

      {userOrders.length === 0 ? (
        <div className="empty-state">
          <h2>You have no orders yet</h2>
          <p>Placed food orders will appear here.</p>
          <Link className="primary-link" to="/">
            Browse menu
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "1.25rem" }}>
          {userOrders.map((order) => (
            <section key={order.id} className="order-summary premium-order-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  marginBottom: "0.75rem",
                }}
              >
                <div>
                  <strong>{order.id}</strong>
                  <div>{new Date(order.date).toLocaleString("en-IN")}</div>
                  <div>Status: {getOrderStatus(order.items)}</div>
                </div>
                <div>
                  <span>{order.totalItems} items · </span>
                  <strong>₹{order.totalAmount.toLocaleString("en-IN")}</strong>
                </div>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.5rem" }}>
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span>
                      {item.quantity} × {item.name} · {item.orderStatus || "PLACED"}
                    </span>
                    <span>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="dashboard-order-details">
                <div>Delivery: {order.deliveryDetails?.address || "Not recorded"}</div>
                <div>Payment: {order.paymentMethod || "Not recorded"}</div>
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyFoodOrders;
