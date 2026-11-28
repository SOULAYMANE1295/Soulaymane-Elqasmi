import { Link, useParams } from "react-router-dom";
import { auteurs, articles } from "../data/blog";

export default function Auteur() {

  const { id } = useParams();

  const auteur = auteurs.find(
    (a) => a.id === Number(id)
  );

  if (!auteur) {
    return <h2>Auteur introuvable</h2>;
  }

  const articlesAuteur = articles.filter(
    (a) => a.auteurId === auteur.id
  );

  return (
    <div>
      <h1>{auteur.nom}</h1>

      <p>{auteur.bio}</p>

      <h2>Ses articles</h2>

      {articlesAuteur.map((article) => (
        <div key={article.slug}>

          <Link to={`/articles/${article.slug}`}>
            {article.titre}
          </Link>

        </div>
      ))}
    </div>
  );
}
