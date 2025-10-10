import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAuthors } from "../api";

export default function Authors() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    getAuthors().then(setAuthors);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">Autores disponibles</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {authors.map((author, i) => (
          <Link
            key={i}
            to={`/author/${encodeURIComponent(author)}`}
            className="bg-white shadow-md rounded-lg p-3 hover:bg-indigo-50 text-center"
          >
            {author}
          </Link>
        ))}
      </div>
    </div>
  );
}
