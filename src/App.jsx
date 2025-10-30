import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import MenuList from "./components/MenuList/MenuList.jsx";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
        if (!res.ok) throw new Error("Error al obtener los datos");
        const data = await res.json();

        // Normalizamos los datos y agregamos precios aleatorios
        const meals = data.meals.map((meal) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          category: meal.strCategory,
          thumb: meal.strMealThumb,
          price: (Math.random() * 15 + 5).toFixed(2), // precios entre 5 y 20 €
        }));

        setItems(meals);
        setIsLoading(false);
      } catch (err) {
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchMeals();
  }, []);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar/>
      <div className="container">
        {isLoading && <p className="status">Cargando menú...</p>}
        {error && <p className="status error">❌ {error}</p>}
        {!isLoading && !error && <MenuList items={filteredItems} />}
      </div>
    </div>
  );
}

export default App;