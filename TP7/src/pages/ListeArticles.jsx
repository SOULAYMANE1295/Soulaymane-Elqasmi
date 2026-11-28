import { Link } from "react-router-dom";
import { articles } from "../data/blog";

export default function ListeArticles() {

  return (
    <div>
      <h1>Liste des articles</h1>

      {articles.map((article) => (
        <div key={article.slug}>

          <h2>{article.titre}</h2>

          <p>{article.date}</p>

          <Link to={`/articles/${article.slug}`}>
            Voir l'article
          </Link>

        </div>
      ))}
    </div>
  );
}
