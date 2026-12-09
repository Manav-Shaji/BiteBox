import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { foods } from "../data/foods.js";
import { useCart } from "../context/CartContext.jsx";
import { ArrowLeftIcon, HeartIcon, StarIcon } from "../components/Icons.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";

const fallbackImage =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85";

function FoodDetails({ favorites, onToggleFavorite }) {
  const { id } = useParams();
  const food = foods.find((item) => item.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (!food) {
    return (
      <main className="page-shell empty-state">
        <h1>Dish not found</h1>
        <Link className="primary-link" to="/">Back to menu</Link>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <Link className="back-link" to="/"><ArrowLeftIcon /> Back to menu</Link>
      <div className="detail-layout">
        <img
          className="detail-image"
          src={food.image}
          alt={food.name}
          width="900"
          height="700"
          fetchPriority="high"
          decoding="async"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackImage;
          }}
        />
        <div className="detail-copy">
          <div className="detail-overline">
            <p className="eyebrow">{food.category}</p>
            <span className={food.isVeg ? "diet-mark veg" : "diet-mark non-veg"}>
              <span aria-hidden="true" />
              {food.isVeg ? "Vegetarian" : "Non-vegetarian"}
            </span>
          </div>
          <h1>{food.name}</h1>
          <p className="detail-description">{food.description}</p>
          <div className="detail-meta">
            <strong>{formatCurrency(food.price)}</strong>
            <span className="rating"><StarIcon />{food.rating.toFixed(1)}</span>
            <span className={food.isAvailable ? "availability available" : "availability unavailable"}>
              <span aria-hidden="true" />
              {food.isAvailable ? "Available" : "Currently unavailable"}
            </span>
          </div>
          <div className="detail-actions">
            <div className="quantity-selector large" role="group" aria-label={`${food.name} quantity`}>
              <button type="button" aria-label={`Decrease ${food.name} quantity`} disabled={quantity === 1} onClick={() => setQuantity((value) => value - 1)}>−</button>
              <span aria-live="polite" aria-atomic="true">{quantity}</span>
              <button type="button" aria-label={`Increase ${food.name} quantity`} disabled={!food.isAvailable} onClick={() => setQuantity((value) => value + 1)}>+</button>
            </div>
            <button
              className="add-button"
              type="button"
              disabled={!food.isAvailable}
              onClick={() => addToCart(food, quantity)}
            >
              {food.isAvailable ? "Add to cart" : "Unavailable"}
            </button>
            <button
              className="favorite-detail"
              type="button"
              aria-pressed={favorites.includes(food.id)}
              aria-label={favorites.includes(food.id) ? "Remove from favorites" : "Save to favorites"}
              onClick={() => onToggleFavorite(food.id)}
            >
              <HeartIcon filled={favorites.includes(food.id)} />
              {favorites.includes(food.id) ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default FoodDetails;
