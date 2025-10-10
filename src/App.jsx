import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Authors from "./pages/Authors";
import Favorites from "./pages/Favorites";
import AuthorPage from "./pages/AuthorPage";
import PoemDetail from "./pages/PoemDetail";
import Search from "./pages/Search";
import Menu from "./components/Menu";
import "./App.css";

export default function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/author/:name" element={<AuthorPage />} />
        <Route path="/poem/:title" element={<PoemDetail />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </>
  );
}
