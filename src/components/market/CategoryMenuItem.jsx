import "./CategoryMenuItem.css";

function CategoryMenuItem({ categoryName, isSelected, onClick }) {
  return (
    <div
  className={`category-item ${isSelected ? "selected" : ""}`}
  data-category={categoryName}
  onClick={() => onClick(categoryName)}
>
  {categoryName}
</div>
  );
}

export default CategoryMenuItem;