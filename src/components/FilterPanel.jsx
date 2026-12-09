function FilterPanel({
  foodType,
  setFoodType,
  availability,
  setAvailability,
  ratedOnly,
  setRatedOnly,
  onClear,
}) {
  return (
    <div className="filter-panel">
      <div className="filter-controls">
        <label>
          <span>Food type</span>
          <select value={foodType} onChange={(event) => setFoodType(event.target.value)}>
            <option value="All">All Foods</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
        </label>
        <label>
          <span>Availability</span>
          <select value={availability} onChange={(event) => setAvailability(event.target.value)}>
            <option value="All">All Foods</option>
            <option value="Available">Available Foods Only</option>
          </select>
        </label>
      </div>
      <div className="filter-actions">
        <label className="rating-check">
          <input
            type="checkbox"
            checked={ratedOnly}
            onChange={(event) => setRatedOnly(event.target.checked)}
          />
          <span>Rated 4+</span>
        </label>
        <button className="clear-button" type="button" onClick={onClear}>
          Clear filters
        </button>
      </div>
    </div>
  );
}

export default FilterPanel;
