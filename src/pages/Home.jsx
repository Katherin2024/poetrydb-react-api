import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [poems, setPoems] = useState([]);

  useEffect(() => {
    fetch("https://poetrydb.org/random/6")
      .then((res) => res.json())
      .then((data) => setPoems(data))
      .catch((err) => console.error("Error cargando poemas:", err));
  }, []);

  return (
    <div>
      <h1>Bienvenido a 📜 PoetryDB</h1>
      <p>Explora una colección de poemas, descubre autores y guarda tus favoritos.</p>

      <h2>Poemas destacados</h2>
      <div className="grid">
        {poems.map((poem, i) => (
          <Link
            key={i}
            to={`/poem/${encodeURIComponent(poem.title)}`}
            className="card"
          >
            <h3>{poem.title}</h3>
            <p>{poem.author}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
