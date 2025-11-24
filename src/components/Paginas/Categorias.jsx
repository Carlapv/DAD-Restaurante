import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Categories() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list");
        if (!res.ok) throw new Error("Error al obtener categorías");
        const data = await res.json();
        setCats(data.meals || []);
        setLoading(false);
      } catch (e) {
        setErr(e.message);
        setLoading(false);
      }
    };
    fetchCats();
  }, []);

  if (loading) return <p className="status">Cargando categorías...</p>;
  if (err) return <p className="status error">❌ {err}</p>;

  return (
    <div>
      <h2>Categorías</h2>
      <div className="categories-grid">
        {cats.map((c) => (
          <Link key={c.strCategory} to={`/category/${encodeURIComponent(c.strCategory)}`} className="category-card">
            {c.strCategory}
          </Link>
        ))}
      </div>
    </div>
  );
}