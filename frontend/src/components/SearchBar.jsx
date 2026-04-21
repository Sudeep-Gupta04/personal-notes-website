function SearchBar({ value, onChange, onSearch, onClear }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title or content"
      />
      <button type="submit">Search</button>
      <button type="button" className="secondary-button" onClick={onClear}>
        Clear
      </button>
    </form>
  );
}

export default SearchBar;
