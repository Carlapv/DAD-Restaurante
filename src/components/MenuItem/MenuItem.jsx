import "./MenuItem.css";

function MenuItem({ item }) {
    return (
      <div className="card">
        <img src={item.thumb} alt={item.name} className="card-img" />
        <div className="card-body">
          <h2>{item.name}</h2>
          <p className="category">{item.category}</p>
          <p className="price"> {item.price} €</p>
        </div>
      </div>
    );
  }

  export default MenuItem;