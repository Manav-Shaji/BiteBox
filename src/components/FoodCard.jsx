import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HeartIcon, StarIcon } from "./Icons.jsx";
import { ShoppingBag } from "lucide-react";

const fallbackImage =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85";

function FoodCard({ food, isFavorite, onToggleFavorite, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [wasAdded, setWasAdded] = useState(false);

  useEffect(() => {
    if (!wasAdded) return undefined;
    const timerId = window.setTimeout(() => setWasAdded(false), 1600);
    return () => window.clearTimeout(timerId);
  }, [wasAdded]);

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
  };

  function handleAddToCart() {
    if (onAddToCart(food, quantity)) {
      setWasAdded(true);
    }
  }

  let addButtonText = "Unavailable";
  if (food.isAvailable && wasAdded) {
    addButtonText = "Added";
  } else if (food.isAvailable) {
    addButtonText = "Add to cart";
  }

  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <Link to={`/food/${food.id}`} aria-label={`View ${food.name}`}>
          <img
            src={food.image}
            alt={food.name}
            width="900"
            height="620"
            loading="lazy"
            onError={handleImageError}
            decoding="async"
          />
        </Link>
        <button
          className={isFavorite ? "favorite-button active" : "favorite-button"}
          type="button"
          aria-label={isFavorite ? `Remove ${food.name} from favorites` : `Add ${food.name} to favorites`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(food.id)}
        >
          <HeartIcon filled={isFavorite} />
        </button>
        <span className="food-photo-rating rating"><StarIcon />{food.rating.toFixed(1)}</span>
      </div>
      <div className="food-card-body">
        <div className="food-card-overline">
          <span className="food-category">{food.category}</span>
          <span className={food.isVeg ? "diet-mark veg" : "diet-mark non-veg"}>
            <span aria-hidden="true" />
            {food.isVeg ? "Vegetarian" : "Non-vegetarian"}
          </span>
        </div>
        <h3><Link to={`/food/${food.id}`}>{food.name}</Link></h3>
        <p className="food-description">{food.description}</p>
        <div className="food-meta">
          <strong>₹{food.price.toLocaleString("en-IN")}</strong>
          <span className={food.isAvailable ? "card-availability available" : "card-availability unavailable"}>{food.isAvailable ? "Available" : "Unavailable"}</span>
        </div>

        <div className="card-actions">
          <div className="quantity-selector" role="group" aria-label={`Quantity for ${food.name}`}>
            <button
              type="button"
              aria-label={`Decrease ${food.name} quantity`}
              disabled={!food.isAvailable || quantity === 1}
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            >
              −
            </button>
            <span aria-live="polite" aria-atomic="true">{quantity}</span>
            <button
              type="button"
              aria-label={`Increase ${food.name} quantity`}
              disabled={!food.isAvailable}
              onClick={() => setQuantity((value) => value + 1)}
            >
              +
            </button>
          </div>
          <button
            className="add-button"
            type="button"
            disabled={!food.isAvailable}
            onClick={handleAddToCart}
          >
            <ShoppingBag size={16} aria-hidden="true" /> {addButtonText}
          </button>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
