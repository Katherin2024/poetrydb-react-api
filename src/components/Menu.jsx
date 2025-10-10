import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">📜 PoetryDB</h1>
        <ul className="flex gap-6">
          <li>
            <Link to="/" className="hover:text-yellow-300">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/search" className="hover:text-yellow-300">
              Buscar
            </Link>
          </li>
          <li>
            <Link to="/authors" className="hover:text-yellow-300">
              Autores
            </Link>
          </li>
          <li>
            <Link to="/favorites" className="hover:text-yellow-300">
              Favoritos
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-yellow-300">
              Acerca
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
