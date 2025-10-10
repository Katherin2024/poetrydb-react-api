import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPoemsByAuthor } from "../api";

export default function AuthorPage() {
  const { name } = useParams();
  const [poems, setPoems] = useState([]);

  useEffect(() => {
    getPoemsByAuthor(name).then(setPoems);
  }, [name]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">Poemas de {name}</h1>
      {poems.length === 0 ? (
        <p className="text-gray-600">Cargando poemas...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {poems.map((poem, i) => (
            <Link
              key={i}
              to={`/poem/${encodeURIComponent(poem.title)}`}
              className="bg-white shadow-md p-4 rounded-lg hover:bg-indigo-50"
            >
              <h2 className="font-semibold text-lg">{poem.title}</h2>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
