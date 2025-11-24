import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Categorias.css";

export default function Categorias() { 
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 

  useEffect(() => {
    const fetchCats = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list");
        if (!res.ok) throw new Error("Error al obtener categorías");
        const data = await res.json();
        setCats(data.meals || []);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCats();
  }, []);

  if (loading) return <p className="status">Cargando categorías...</p>;
  if (error) return <p className="status error">❌ {error}</p>;

  return (
    <div>
      <h2>Categorías</h2>
      <div className="categories-grid">
        {cats.map((c) => (
          <Link
            key={c.strCategory}
            to={`/category/${encodeURIComponent(c.strCategory)}`}
            className="category-card"
          >
            {c.strCategory}
          </Link>
        ))}
      </div>
    </div>
  );
}