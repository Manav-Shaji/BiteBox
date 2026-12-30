import { Link } from "react-router-dom";
import { CircleX, IndianRupee, Package, ShoppingBag } from "lucide-react";
import { useSelector } from "react-redux";
import { getCustomerOrders, getOrderStatus } from "../utils/orderDetails.js";


const EMPTY_LIST = [];

function DinerDashboard() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const orders = useSelector((state) => state.orders || EMPTY_LIST);
  const userOrders = getCustomerOrders(orders, currentUser);

  const totalOrders = userOrders.length;
  const totalItems = userOrders.reduce(
    (sum, order) => sum + Number(order.totalItems || 0),
    0,
  );
  const totalSpent = userOrders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0,
  );
  const cancelledOrders = userOrders.filter((order) => getOrderStatus(order.items) === "CANCELLED").length;
  const recentOrders = userOrders.slice(0, 3);

  return (
    <main className="page-shell dashboard-page">
      <header className="page-heading">
        <p className="eyebrow">My BiteBox</p>
        <h1>Diner dashboard</h1>
      </header>

      <div className="dashboard-metrics premium-diner-metrics">
        <div className="order-summary">
          <ShoppingBag className="premium-metric-icon" size={20} aria-hidden="true" />
          <p className="eyebrow">Total orders</p>
          <strong style={{ fontSize: "1.75rem" }}>{totalOrders}</strong>
        </div>
        <div className="order-summary">
          <CircleX className="premium-metric-icon" size={20} aria-hidden="true" />
          <p className="eyebrow">Cancelled orders</p>
          <strong style={{ fontSize: "1.75rem" }}>{cancelledOrders}</strong>
        </div>
        <div className="order-summary">
          <Package className="premium-metric-icon" size={20} aria-hidden="true" />
          <p className="eyebrow">Dishes ordered</p>
          <strong style={{ fontSize: "1.75rem" }}>{totalItems}</strong>
        </div>
        <div className="order-summary">
          <IndianRupee className="premium-metric-icon" size={20} aria-hidden="true" />
          <p className="eyebrow">Total order value</p>
          <strong style={{ fontSize: "1.75rem" }}>
            ₹{totalSpent.toLocaleString("en-IN")}
          </strong>
        </div>
      </div>

      {recentOrders.length === 0 ? (
        <div className="empty-state">
          <h2>No food orders yet</h2>
          <Link className="primary-link" to="/">
            Browse menu
          </Link>
        </div>
      ) : (
        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <h2>Recent orders</h2>
            <Link to="/account/orders">View all orders</Link>
          </div>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="order-summary"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.5rem",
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
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default DinerDashboard;
