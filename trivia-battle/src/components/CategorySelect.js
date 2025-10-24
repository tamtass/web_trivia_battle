import React from 'react';

const CategorySelect = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="category-select">
      <label htmlFor="category">Select Category:</label>
      <select
        id="category"
        value={selectedCategory}
        onChange={(e) => onSelect(e.target.value)}
      >
        <option value="">Any Category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategorySelect;