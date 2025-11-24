import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./MealDetail.css";

export default function MealDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 

  useEffect(() => {
    const fetchMeal = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        if (!res.ok) throw new Error("Error al obtener detalle del plato");

        const data = await res.json();
        if (data.meals && data.meals.length > 0) {
          const m = data.meals[0];
          setMeal({
            id: m.idMeal,
            name: m.strMeal,
            category: m.strCategory,
            thumb: m.strMealThumb,
            instructions: m.strInstructions,
            price: (Math.random() * 15 + 5).toFixed(2),
          });
        } else {
          setMeal(null);
        }
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMeal();
  }, [id]);

  if (loading) return <p className="status">Cargando detalle...</p>;
  if (error) return <p className="status error">❌ {error}</p>;
  if (!meal) return <p className="status">Plato no encontrado</p>;

  return (
    <div className="meal-detail">
      <img src={meal.thumb} alt={meal.name} className="meal-detail__img" />
      <div className="meal-detail__info">
        <h2>{meal.name}</h2>
        <p className="category">{meal.category}</p>
        <p className="price"> {meal.price} €</p>
        <h3>Instrucciones de preparación</h3>
        <p style={{ whiteSpace: "pre-line" }}>{meal.instructions}</p>
      </div>
    </div>
  );
}