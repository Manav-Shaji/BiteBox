import { useSelector } from "react-redux";

const ROLE_CARDS = [
  { role: "user", label: "Diners" },
  { role: "seller", label: "Kitchen partners" },
  { role: "admin", label: "Managers" },
];

function RestaurantDashboard({ foods = [] }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users || []);
  const orders = useSelector((state) => state.orders || []);
  const isAdmin = currentUser?.role === "admin";
  const visibleFoods = isAdmin
    ? foods
    : foods.filter((food) => food.sellerEmail === currentUser?.email);
  const categories = new Set(
    visibleFoods.map((food) => food.category).filter(Boolean),
  ).size;

  return (
    <main className="page-shell" style={{ padding: "2rem" }}>
      <header className="page-heading">
        <p className="eyebrow">Kitchen operations</p>
        <h1>{isAdmin ? "Restaurant dashboard" : "Partner kitchen dashboard"}</h1>
        <p>
          {isAdmin
            ? "Summary of BiteBox menu items, categories, and registered accounts."
            : "Summary of menu items managed by your kitchen account."}
        </p>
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
          <p className="eyebrow">Menu items</p>
          <strong style={{ fontSize: "1.75rem" }}>{visibleFoods.length}</strong>
        </div>
        <div className="order-summary">
          <p className="eyebrow">Categories</p>
          <strong style={{ fontSize: "1.75rem" }}>{categories}</strong>
        </div>
        <div className="order-summary">
          <p className="eyebrow">Orders placed</p>
          <strong style={{ fontSize: "1.75rem" }}>{orders.length}</strong>
        </div>
      </div>

      {isAdmin && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1rem",
          }}
        >
          {ROLE_CARDS.map(({ role, label }) => {
            const count = users.filter(
              (user) => (user.role || "user") === role,
            ).length;
            return (
              <div key={role} className="order-summary">
                <p className="eyebrow">{label}</p>
                <strong style={{ fontSize: "1.75rem" }}>{count}</strong>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default RestaurantDashboard;
