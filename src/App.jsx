import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar.jsx";
import MenuList from "./components/MenuList/MenuList.jsx";
import Layout from "./components/Layout/Layout.jsx";
import Categorias from "./components/Paginas/Categorias.jsx";
import CategoriasPaginas from "./components/Paginas/CategoriasPaginas.jsx";
import MealDetail from "./components/Paginas/MealDetail.jsx";
import Home from "./components/Paginas/Home.jsx";

import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMeals = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/search.php?s="
        );
        if (!res.ok) throw new Error("Error al obtener datos");
        const data = await res.json();
        const meals = (data.meals || []).map((meal) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          category: meal.strCategory,
          thumb: meal.strMealThumb,
          price: (Math.random() * 15 + 5).toFixed(2),
        }));
        setItems(meals);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMeals();
  }, []);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout search={search} setSearch={setSearch} />}>
          <Route
            index
            element={<Home items={filteredItems} isLoading={isLoading} error={error} />}
          />
          <Route path="categories" element={<Categorias items={items} />} />
          <Route path="category/:category" element={<CategoriasPaginas items={items} />} />
          <Route path="meal/:id" element={<MealDetail />} />
          <Route
            path="*"
            element={<div style={{ padding: 20 }}>Página no encontrada</div>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;