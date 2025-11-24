import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MenuList from "../MenuList/MenuList";

export default function CategoriasPaginas() {
  const { categoria } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(false);

  useEffect(() => {
    setLoading(true);
    setErr(false);

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoria}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.meals) {
          const normalizados = data.meals.map((item) => ({
            id: item.idMeal,
            name: item.strMeal,
            thumb: item.strMealThumb,
            price: Math.floor(Math.random() * 15 + 5),
          }));
          setItems(normalizados);
        } else {
          setItems([]);
        }
      })
      .catch(() => setErr(true))
      .finally(() => setLoading(false));
  }, [categoria]);

  return (
    <div className="categoria-page">
      <h1>Categoria: {categoria}</h1>

      {loading && <p>Cargando...</p>}
      {err && <p>Error al cargar</p>}

      {!loading && !err && <MenuList items={items} />}
    </div>
  );
}