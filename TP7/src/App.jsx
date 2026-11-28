import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import ListeArticles from "./pages/ListeArticles";
import Article from "./pages/Article";
import Auteur from "./pages/Auteur";
import ListeTags from "./pages/ListeTags";
import PageIntrouvable from "./pages/PageIntrouvable";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/articles" element={<ListeArticles />} />
        <Route path="/articles/:slug" element={<Article />} />
        <Route path="/auteurs/:id" element={<Auteur />} />
        <Route path="/tags/:tag" element={<ListeTags />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
