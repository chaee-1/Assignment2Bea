import { useState, useEffect } from "react";
import { loadCategories } from "../../services/marketService";
import CategoryMenu from "./CategoryMenu";

function ProductsPage() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    loadCategories().then((data) => {
      setCategories(data);
    });
  }, []);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const categoryImages = {
    Labubu: "/src/assets/labubu.png",
    Skullpanda: "/src/assets/skullpanda.png",
    Nyota: "/src/assets/nyota.png",
    Hirono: "/src/assets/hirono.png",
    "Sonny Angel": "/src/assets/sonnyangel.png",
  };

  return (
    <div>
      <h2 className="category-title">Select a Category</h2>

      <CategoryMenu
        categories={categories.map((c) => c.name)}
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />

      {/* Homepage image */}
      {!selectedCategory && (
        <div className="logo-container">
          <img
            src="/src/assets/logo.jpg" 
            alt="Welcome to Bea's Market"  
            className="homepage-logo"
          />
        </div>
      )}

      {/*Button images*/}
      {selectedCategory && (
        <div className="logo-container">
          <img
            src={categoryImages[selectedCategory]}
            alt={selectedCategory}
            className="logo"
            data-category={selectedCategory}
          />
        </div>
      )}

      {/* Buttom to go back to homepage*/}
      {selectedCategory && (
        <button
          className="back-button"
          onClick={() => setSelectedCategory("")}
      >
      ⬅ Back to Homepage
      </button>
    )}
    </div>
  );
}

export default ProductsPage;