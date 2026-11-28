import { Link, useParams } from "react-router-dom";
import { articles, auteurs } from "../data/blog";

export default function Article() {

  const { slug } = useParams();

  const article = articles.find(
    (a) => a.slug === slug
  );

  if (!article) {
    return <h2>Article introuvable</h2>;
  }

  const auteur = auteurs.find(
    (a) => a.id === article.auteurId
  );

  return (
    <div>
      <h1>{article.titre}</h1>

      <p>{article.date}</p>

      <p>{article.contenu}</p>

      <h3>Tags :</h3>

      {article.tags.map((tag) => (
        <Link key={tag} to={`/tags/${tag}`}>
          {tag}{" "}
        </Link>
      ))}

      <h3>Auteur :</h3>

      <Link to={`/auteurs/${article.auteurId}`}>
        {auteur.nom}
      </Link>
    </div>
  );
}
