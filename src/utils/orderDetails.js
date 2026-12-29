export function getVisibleOrderItems(order, user) {
  if (user?.role === "admin") return order.items;
  if (user?.role === "seller" && user.email) {
    return order.items.filter((item) => item.sellerEmail === user.email);
  }
  return [];
}

export function getOrderStatus(items) {
  if (!items.length) return "PLACED";
  const status = items[0].orderStatus || "PLACED";
  const allItemsHaveSameStatus = items.every(
    (item) => (item.orderStatus || "PLACED") === status,
  );
  if (allItemsHaveSameStatus) return status;
  return "MIXED";
}

export function getCustomerOrders(orders, user) {
  if (!user?.email) return [];
  return orders
    .filter((order) => order.userEmail === user.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}
