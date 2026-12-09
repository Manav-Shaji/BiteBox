function FoodSummary({ foods }) {
  const total = foods.length;
  const vegetarian = foods.filter((food) => food.isVeg).length;
  const nonVegetarian = total - vegetarian;
  const available = foods.filter((food) => food.isAvailable).length;
  const unavailable = total - available;

  return (
    <section className="food-summary" aria-label="Menu summary">
      <div className="summary-lead"><strong>{total}</strong><span>Menu items</span></div>
      <div><strong>{vegetarian}</strong><span>Vegetarian</span></div>
      <div><strong>{nonVegetarian}</strong><span>Non-vegetarian</span></div>
      <div><strong>{available}</strong><span>Available</span></div>
      <div><strong>{unavailable}</strong><span>Unavailable</span></div>
    </section>
  );
}

export default FoodSummary;
