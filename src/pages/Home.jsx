import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Coffee, CookingPot, Croissant, Hamburger, Heart, LayoutGrid, Leaf, Pizza, Salad, Soup, UtensilsCrossed } from "lucide-react";
import heroFood from "../assets/auth-food.webp";
import SearchBar from "../components/SearchBar.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import SortDropdown from "../components/SortDropdown.jsx";
import FoodSummary from "../components/FoodSummary.jsx";
import FoodCard from "../components/FoodCard.jsx";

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

const categoryIcons = {
  All: LayoutGrid, Burger: Hamburger, Pizza, Pasta: CookingPot,
  Salad, Dessert: Croissant, Beverage: Coffee, Sides: Soup,
};

function getFilteredFoods(foods, filters) {
  const { search, category, foodType, availability, ratedOnly, sort } = filters;
  let visibleFoods = [...foods];
  if (search !== "") {
    const searchText = search.toLowerCase().trim();
    visibleFoods = visibleFoods.filter((food) =>
      food.name.toLowerCase().includes(searchText),
    );
  }
  if (category !== "All") {
    visibleFoods = visibleFoods.filter((food) => food.category === category);
  }
  if (foodType === "Vegetarian") {
    visibleFoods = visibleFoods.filter((food) => food.isVeg);
  } else if (foodType === "Non-Veg") {
    visibleFoods = visibleFoods.filter((food) => !food.isVeg);
  } else if (foodType !== "All") {
    visibleFoods = [];
  }
  if (availability !== "All") {
    visibleFoods = visibleFoods.filter((food) => food.isAvailable);
  }
  if (ratedOnly) {
    visibleFoods = visibleFoods.filter((food) => food.rating >= 4);
  }

  // Sort a copied list, so the original Redux menu is never changed here.
  switch (sort) {
    case "price-low":
      return visibleFoods.sort((a, b) => a.price - b.price);
    case "price-high":
      return visibleFoods.sort((a, b) => b.price - a.price);
    case "rating-high":
      return visibleFoods.sort((a, b) => b.rating - a.rating);
    case "rating-low":
      return visibleFoods.sort((a, b) => a.rating - b.rating);
    default:
      return visibleFoods.sort((a, b) => a.id - b.id);
  }
}

function MenuHero() {
  return (
    <section className="hero premium-hero">
      <div className="hero-copy">
        <p className="hero-edition"><UtensilsCrossed size={17} aria-hidden="true" /> THE BITEBOX TABLE</p>
        <h1>Good food.<br />Better days.</h1>
        <p>Explore satisfying bites, save the dishes you love, and put together a meal worth sharing.</p>
        <div className="hero-actions">
          <a className="primary-link" href="#menu">Explore menu <ArrowUpRight size={17} aria-hidden="true" /></a>
          <Link className="secondary-link" to="/favorites"><Heart size={16} aria-hidden="true" /> Saved dishes</Link>
        </div>
      </div>
      <div className="hero-image">
        <img
          src={heroFood}
          alt="A varied table of freshly prepared dishes"
          width="1100"
          height="733"
          fetchPriority="high"
          decoding="async"
        />
        <span className="hero-photo-note"><Leaf size={16} aria-hidden="true" /> Find your next favourite</span>
      </div>
    </section>
  );
}

function CategoryNav({ category, onCategoryChange }) {
  return (
    <nav className="category-nav" aria-label="Food categories">
      {categories.map((item) => {
        const Icon = categoryIcons[item];
        const isSelected = category === item;
        return (
          <button
            key={item}
            type="button"
            className={isSelected ? "category-link active" : "category-link"}
            aria-pressed={isSelected}
            onClick={() => onCategoryChange(item)}
          >
            <Icon size={19} aria-hidden="true" />
            {item}
          </button>
        );
      })}
    </nav>
  );
}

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

  const visibleFoods = getFilteredFoods(foods, {
    search, category, foodType, availability, ratedOnly, sort,
  });

  return (
    <main className="premium-home">
      <MenuHero />

      <section className="menu-section" id="menu">
        <div className="menu-heading">
          <div>
            <p className="eyebrow">EXPLORE THE MENU</p>
            <h2>What are you craving?</h2>
            <p className="premium-subtitle">Browse by category or find the perfect dish.</p>
          </div>
          <span className="result-count" aria-live="polite" aria-atomic="true">
            {visibleFoods.length} dishes
          </span>
        </div>
        <FoodSummary foods={foods} />
        <CategoryNav category={category} onCategoryChange={setCategory} />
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
        {visibleFoods.length > 0 ? (
          <div className="food-grid">
            {visibleFoods.map((food) => (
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
