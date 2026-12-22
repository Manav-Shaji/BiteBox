import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function DinerDashboard() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const orders = useSelector((state) => state.orders || []);
  const userOrders = orders
    .filter((order) => order.userEmail === currentUser?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalOrders = userOrders.length;
  const totalItems = userOrders.reduce(
    (sum, order) => sum + Number(order.totalItems || 0),
    0,
  );
  const totalSpent = userOrders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0,
  );
  const recentOrders = userOrders.slice(0, 3);

  return (
    <main className="page-shell" style={{ padding: "2rem" }}>
      <header className="page-heading">
        <p className="eyebrow">My BiteBox</p>
        <h1>Diner dashboard</h1>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
          marginBottom: "1.5rem",
        }}
      >
        <div className="order-summary">
          <p className="eyebrow">Total orders</p>
          <strong style={{ fontSize: "1.75rem" }}>{totalOrders}</strong>
        </div>
        <div className="order-summary">
          <p className="eyebrow">Dishes ordered</p>
          <strong style={{ fontSize: "1.75rem" }}>{totalItems}</strong>
        </div>
        <div className="order-summary">
          <p className="eyebrow">Total spent</p>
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
