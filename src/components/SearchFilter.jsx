import React from "react";
import "../styles/searchfilter.css";

function SearchFilter({ categories, selectedCategory, setSelectedCategory, search, setSearch }) {
  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map((cat, i) => (
          <option key={i} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}

export default SearchFilter;
