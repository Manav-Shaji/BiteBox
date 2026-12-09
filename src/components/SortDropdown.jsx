function SortDropdown({ sort, onSortChange }) {
  return (
    <label className="sort-field">
      <span>Sort</span>
      <select value={sort} onChange={(event) => onSortChange(event.target.value)}>
        <option value="default">Recommended</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating-high">Rating: High to Low</option>
        <option value="rating-low">Rating: Low to High</option>
      </select>
    </label>
  );
}

export default SortDropdown;
