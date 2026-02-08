import "./CategoryMenuItem.css";

function CategoryMenu({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="category-menu">
      {categories.map((category) => (
        <button
          key={category}
          className={`category-item ${
            selectedCategory === category ? "selected" : ""
          }`}
          data-category={category}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryMenu;