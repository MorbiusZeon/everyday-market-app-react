import { useState } from "react";
import CategoryMenuItem from "./CategoryMenuItem";

function CategoryMenu({ categories, onCategorySelect }) {
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleClick = (categoryName) => {
    setSelectedCategory(categoryName);
    onCategorySelect(categoryName);
  };

  return (
    <div className="category-menu">
      {categories.map((category) => (
        <CategoryMenuItem
          key={category.name}
          categoryName={category.name}
          isSelected={selectedCategory === category.name}
          onSelect={handleClick}
        />
      ))}
    </div>
  );
}

export default CategoryMenu;
