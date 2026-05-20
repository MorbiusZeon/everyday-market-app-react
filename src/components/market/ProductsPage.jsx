
import { useEffect, useState } from "react";
import { loadCategories } from "../../services/marketServices";
import CategoryMenu from "./CategoryMenu";

function ProductsPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories().then((data) => {
      setCategories(data);
    });
  }, []);

  const handleCategorySelect = (category) => {
    console.log("Selected category:", category);
  };

  return (
    <main className="products-page">
      <h2>Categories</h2>

      {categories.length === 0 ? (
        <p>Loading categories...</p>
      ) : (
        <CategoryMenu
          categories={categories}
          onCategorySelect={handleCategorySelect}
        />
      )}
    </main>
  );
}

export default ProductsPage;