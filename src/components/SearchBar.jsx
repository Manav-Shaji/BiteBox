import { SearchIcon } from "./Icons.jsx";

function SearchBar({ search, onSearchChange }) {
  return (
    <label className="search-field">
      <span>Search menu</span>
      <span className="search-input-wrap">
        <SearchIcon />
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Dish name"
      />
      </span>
    </label>
  );
}

export default SearchBar;
