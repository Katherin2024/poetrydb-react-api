import { useState } from "react";
import { getPoemsByTitle } from "../api";
import { Link } from "react-router-dom";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const data = await getPoemsByTitle(query);
    setResults(data);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">Buscar Poemas 🔍</h1>
      <div className="flex gap-2 mb-4">
        <input
          className="border border-gray-300 p-2 rounded w-full"
          type="text"
          placeholder="Título del poema"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={handleSearch}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Buscar
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((poem, i) => (
          <Link
            key={i}
            to={`/poem/${encodeURIComponent(poem.title)}`}
            className="bg-white shadow p-3 rounded hover:bg-indigo-50"
          >
            <h2 className="font-semibold">{poem.title}</h2>
            <p className="text-gray-600">{poem.author}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
