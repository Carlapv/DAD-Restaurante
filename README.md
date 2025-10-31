# My Restaurant Carla

Este proyecto es una para la actividad 1 de DAD creada con **React + Vite**, que muestra un menú de restaurante consumiendo una API pública de comida** (`TheMealDB`).  
El objetivo principal es practicar los fundamentos de componentes funcionales, useState, useEffect, fetch, y aplicar principios básicos de usabilidad y diseño responsive.

## Características principales

- Carga dinámica de platos desde la API pública [TheMealDB](https://www.themealdb.com)
- Asignación aleatoria de precios a cada plato (ya que la API no los incluye)
- Barra de navegación (Navbar) con buscador y filtro de platos
- Estados de carga y error manejados con `useState`
- Componentes modulares y reutilizables
- Estilos aplicados con CSS (flex y grid)

---

## Componentes del proyecto

### 1️.- `App.jsx`
- Es el componente raíz de la aplicación.
- Gestiona los estados globales:  
  - `items` : lista de platos obtenidos de la API  
  - `isLoading` : estado de carga  
  - `error` : manejo de errores  
  - `search` : término de búsqueda del usuario  
- Utiliza `useEffect` para hacer la petición `fetch` a la API al montar el componente.  
- Pasa los datos al resto de componentes mediante props.  
- Contiene la estructura general de la aplicación (Navbar + listado de platos).


### 2️.- `Navbar.jsx`
- Ocupa todo el ancho de la pantalla y se mantiene fija arriba.  


### 3️.- `MenuList.jsx`
- Recibe como prop la lista filtrada de platos desde `App`.  
- Si la lista está vacía, muestra un mensaje ("No se encontraron resultados").  
- Muestra los elementos en un grid responsive, adaptando el número de columnas según el tamaño de la pantalla.  
- Renderiza cada plato utilizando el componente `MenuItem`.


### 4️.- `MenuItem.jsx`
- Representa una tarjeta individual de plato.  
- Muestra:
  - Imagen (`strMealThumb`)
  - Nombre (`strMeal`)
  - Categoría (`strCategory`)
  - Precio inventado (`price`)
- Aplicación de jerarquía visual clara: imagen -> nombre -> categoría -> precio.
- Incluye efectos visuales al pasar el ratón (hover) para mejorar la interacción.
