import { Link } from "react-router-dom";
import FoodCard from "../components/FoodCard.jsx";

function Favorites({ foods, favorites, onToggleFavorite, onAddToCart }) {
  const favoriteFoods = foods.filter((food) => favorites.includes(food.id));

  return (
    <main className="page-shell">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Your saved menu</p>
          <h1>Favorite dishes</h1>
        </div>
        <span className="page-count">{favoriteFoods.length} dishes saved</span>
      </header>
      {favoriteFoods.length > 0 ? (
        <div className="food-grid">
          {favoriteFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              isFavorite
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No favorites yet</h2>
          <p>Save a dish from the menu and it will be waiting here</p>
          <Link className="primary-link" to="/">Browse the menu</Link>
        </div>
      )}
    </main>
  );
}

export default Favorites;
