import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PoemDetail() {
  const { title } = useParams();
  const [poem, setPoem] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetch(`https://poetrydb.org/title/${title}`)
      .then((res) => res.json())
      .then((data) => {
        setPoem(data[0]);
        const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
        setIsFavorite(favs.some((p) => p.title === data[0].title));
      });
  }, [title]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    let newFavs;
    if (isFavorite) {
      newFavs = favs.filter((p) => p.title !== poem.title);
    } else {
      newFavs = [...favs, poem];
    }
    localStorage.setItem("favorites", JSON.stringify(newFavs));
    setIsFavorite(!isFavorite);
  };

  if (!poem) return <p>Cargando poema...</p>;

  return (
    <div className="poem-detail">
      <h2>{poem.title}</h2>
      <h3>{poem.author}</h3>
      <pre>{poem.lines.join("\n")}</pre>
      <button className="btn" onClick={toggleFavorite}>
        {isFavorite ? "💔 Eliminar de favoritos" : "💖 Agregar a favoritos"}
      </button>
    </div>
  );
}
