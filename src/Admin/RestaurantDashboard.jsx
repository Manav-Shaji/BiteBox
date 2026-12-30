import { useDispatch, useSelector } from "react-redux";
import { UtensilsCrossed, LayoutGrid, CircleCheck, CircleX, ShoppingBag, Package, UsersRound, Store, ShieldCheck } from "lucide-react";
import { ORDER_STATUSES, foodOrderItemStatusUpdated } from "../redux/ordersSlice.js";
import { getOrderStatus, getVisibleOrderItems } from "../utils/orderDetails.js";


const EMPTY_LIST = [];

const ROLE_CARDS = [
  { role: "user", label: "Diners", icon: UsersRound },
  { role: "seller", label: "Kitchen partners", icon: Store },
  { role: "admin", label: "Managers", icon: ShieldCheck },
];

function ReceivedOrder({ order, isAdmin, onStatusChange }) {
  return (
    <section className="order-summary">
      <header className="dashboard-order-heading">
        <div>
          <strong>{order.id}</strong>
          <div>{new Date(order.date).toLocaleString("en-IN")}</div>
          <div>{order.deliveryDetails?.fullName || "Diner"} · {order.userEmail}</div>
        </div>
        <div>
          <strong>{getOrderStatus(order.items)}</strong>
          {isAdmin && <div>Order total: ₹{order.totalAmount.toLocaleString("en-IN")}</div>}
        </div>
      </header>
      <div className="dashboard-table-scroll">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Dish</th>
              {isAdmin && <th>Kitchen</th>}
              <th>Quantity</th>
              <th>Subtotal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                {isAdmin && <td>{item.sellerEmail || "Store menu"}</td>}
                <td>{item.quantity}</td>
                <td>₹{(item.price * item.quantity).toLocaleString("en-IN")}</td>
                <td>
                  <select
                    value={item.orderStatus || "PLACED"}
                    onChange={(event) => onStatusChange(order.id, item.id, event.target.value)}
                    aria-label={`Status for ${item.name} in order ${order.id}`}
                  >
                    {ORDER_STATUSES.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RestaurantDashboard({ foods = [] }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users || EMPTY_LIST);
  const orders = useSelector((state) => state.orders || EMPTY_LIST);
  const isAdmin = currentUser?.role === "admin";
  const visibleFoods = isAdmin
    ? foods
    : foods.filter((food) => food.sellerEmail === currentUser?.email);
  const receivedOrders = orders
    .map((order) => ({ ...order, items: getVisibleOrderItems(order, currentUser) }))
    .filter((order) => order.items.length)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const categories = new Set(visibleFoods.map((food) => food.category).filter(Boolean)).size;
  const availableFoods = visibleFoods.filter((food) => food.isAvailable).length;
  let dishesOrdered = 0;
  for (const order of receivedOrders) {
    for (const item of order.items) {
      dishesOrdered += item.quantity;
    }
  }

  const metrics = [
    { label: "Menu items", value: visibleFoods.length, icon: UtensilsCrossed },
    { label: "Categories", value: categories, icon: LayoutGrid },
    { label: "Available dishes", value: availableFoods, icon: CircleCheck },
    { label: "Unavailable dishes", value: visibleFoods.length - availableFoods, icon: CircleX },
    { label: "Received orders", value: receivedOrders.length, icon: ShoppingBag },
    { label: "Dishes ordered", value: dishesOrdered, icon: Package },
  ];

  const handleStatusChange = (orderId, itemId, status) => {
    dispatch(foodOrderItemStatusUpdated({ orderId, itemId, status, currentUser }));
  };

  return (
    <main className="page-shell dashboard-page">
      <header className="page-heading">
        <p className="eyebrow">Kitchen operations</p>
        <h1>{isAdmin ? "Restaurant dashboard" : "Partner kitchen dashboard"}</h1>
        <p>{isAdmin ? "Manage all menu items and received food orders." : "Manage your kitchen's menu and received dishes."}</p>
      </header>

      <div className="dashboard-metrics">
        {metrics.map(({ label, value, icon: Icon }) => (
          <div className="order-summary" key={label}>
            <Icon className="premium-metric-icon" size={20} aria-hidden="true" />
            <p className="eyebrow">{label}</p>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <section className="dashboard-section">
        <h2>Received orders</h2>
        {receivedOrders.length === 0 ? (
          <p className="order-summary">No orders have been received yet.</p>
        ) : (
          <div className="dashboard-orders">
            {receivedOrders.map((order) => (
              <ReceivedOrder
                key={order.id}
                order={order}
                isAdmin={isAdmin}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </section>

      {isAdmin && (
        <section className="dashboard-section">
          <h2>Accounts by role</h2>
          <div className="dashboard-metrics">
            {ROLE_CARDS.map(({ role, label, icon: Icon }) => (
              <div key={role} className="order-summary">
                <Icon className="premium-metric-icon" size={20} aria-hidden="true" />
                <p className="eyebrow">{label}</p>
                <strong>{users.filter((user) => (user.role || "user") === role).length}</strong>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="dashboard-section">
        <h2>Unavailable menu items</h2>
        {availableFoods === visibleFoods.length ? (
          <p className="order-summary">All your listed dishes are available.</p>
        ) : (
          <div className="order-summary">
            <ul>
              {visibleFoods.filter((food) => !food.isAvailable).map((food) => (
                <li key={food.id}>{food.name} · {food.category}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}

export default RestaurantDashboard;
