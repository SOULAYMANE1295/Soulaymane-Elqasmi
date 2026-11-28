
import { Link } from "react-router-dom";
import { articles } from "../data/blog";

export default function Accueil() {

  const derniersArticles = [...articles]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <div>
      <h1>Bienvenue sur notre Blog</h1>

      <h2>Les 3 derniers articles</h2>

      {derniersArticles.map((article) => (
        <div key={article.slug}>

          <h3>{article.titre}</h3>

          <p>{article.date}</p>

          <Link to={`/articles/${article.slug}`}>
            Lire l'article
          </Link>

        </div>
      ))}
    </div>
  );
}
