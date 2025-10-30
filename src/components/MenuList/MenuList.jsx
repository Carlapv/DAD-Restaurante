import MenuItem from "../MenuItem/MenuItem.jsx";
import "./MenuList.css"

function MenuList({ items }) {
  if (items.length === 0) {
    return <p className="status">No se encontraron platos 😔</p>;
  }

  return (
    <div className="menu-grid">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </div>
  );
}

export default MenuList;