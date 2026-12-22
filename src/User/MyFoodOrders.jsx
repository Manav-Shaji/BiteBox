import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function MyFoodOrders() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const orders = useSelector((state) => state.orders || []);
  const userOrders = orders
    .filter((order) => order.userEmail === currentUser?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <main className="page-shell" style={{ padding: "2rem" }}>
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
            <section key={order.id} className="order-summary">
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
                      {item.quantity} × {item.name}
                    </span>
                    <span>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyFoodOrders;
