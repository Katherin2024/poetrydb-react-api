import { useState, useEffect } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(favs);
  }, []);

  const removeFavorite = (title) => {
    const updated = favorites.filter((poem) => poem.title !== title);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div>
      <h1>Mis Favoritos 💖</h1>
      {favorites.length === 0 ? (
        <p>No tienes poemas favoritos aún.</p>
      ) : (
        <div className="grid">
          {favorites.map((poem, i) => (
            <div key={i} className="card">
              <h2>{poem.title}</h2>
              <p>{poem.author}</p>
              <button className="btn btn-remove" onClick={() => removeFavorite(poem.title)}>
                Eliminar ❌
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
