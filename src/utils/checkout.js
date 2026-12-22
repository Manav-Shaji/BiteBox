export function calculateFoodOrderTotals(subtotal) {
  const discount = subtotal >= 500 ? subtotal * 0.1 : 0;
  const deliveryFee = subtotal > 0 && subtotal < 299 ? 49 : 0;

  return {
    discount,
    deliveryFee,
    total: subtotal - discount + deliveryFee,
  };
}
