import React from 'react';

const FilterBar = ({ currentFilter, setFilter }) => {
  const filters = ['all', 'paid', 'pending'];

  return (
    <div className="filter-bar">
      {filters.map(filter => (
        <button 
          key={filter}
          // Highlight the active button
          className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
          onClick={() => setFilter(filter)}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;