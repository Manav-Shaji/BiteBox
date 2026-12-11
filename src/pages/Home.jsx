import { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import SortDropdown from "../components/SortDropdown.jsx";
import FoodSummary from "../components/FoodSummary.jsx";
import FoodCard from "../components/FoodCard.jsx";

function Home({ foods, favorites, onToggleFavorite, onAddToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [foodType, setFoodType] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [ratedOnly, setRatedOnly] = useState(false);
  const [sort, setSort] = useState("default");

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setFoodType("All");
    setAvailability("All");
    setRatedOnly(false);
    setSort("default");
  };

  const categories = [
    "All",
    "Burger",
    "Pizza",
    "Pasta",
    "Salad",
    "Dessert",
    "Beverage",
    "Sides",
  ];

  let filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name.toLowerCase().includes(search.toLowerCase().trim());
    const matchesCategory = category === "All" || food.category === category;
    const matchesType =
      foodType === "All" ||
      (foodType === "Vegetarian" && food.isVeg) ||
      (foodType === "Non-Veg" && !food.isVeg);
    const matchesAvailability =
      availability === "All" || food.isAvailable;
    const matchesRating = !ratedOnly || food.rating >= 4;
    return matchesSearch && matchesCategory && matchesType && matchesAvailability && matchesRating;
  });

  filteredFoods = [...filteredFoods].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "rating-high") return b.rating - a.rating;
    if (sort === "rating-low") return a.rating - b.rating;
    return a.id - b.id;
  });

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">The BiteBox menu</p>
          <h1>Good food, ready to order</h1>
          <p>Find a dish, save your favorites, and put together an order for the table.</p>
          <div className="hero-actions">
            <a className="primary-link" href="#menu">Browse the menu</a>
            <Link className="secondary-link" to="/favorites">Saved dishes</Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=88"
            alt="A varied table of freshly prepared dishes"
            width="1200"
            height="800"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="menu-heading">
          <div>
            <p className="eyebrow">Browse by category</p>
            <h2>Find your dish</h2>
          </div>
          <span className="result-count" aria-live="polite" aria-atomic="true">
            {filteredFoods.length} dishes
          </span>
        </div>
        <FoodSummary foods={foods} />
        <nav className="category-nav" aria-label="Food categories">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? "category-link active" : "category-link"}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="toolbar">
          <SearchBar search={search} onSearchChange={setSearch} />
          <FilterPanel
            foodType={foodType}
            setFoodType={setFoodType}
            availability={availability}
            setAvailability={setAvailability}
            ratedOnly={ratedOnly}
            setRatedOnly={setRatedOnly}
            onClear={clearFilters}
          />
          <SortDropdown sort={sort} onSortChange={setSort} />
        </div>
        {filteredFoods.length > 0 ? (
          <div className="food-grid">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                isFavorite={favorites.includes(food.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No dishes match those filters</h3>
            <p>Try a different category or clear the current filters.</p>
            <button type="button" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
