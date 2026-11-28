
import { Link, useParams } from "react-router-dom";
import { articles } from "../data/blog";

export default function ListeTags() {

  const { tag } = useParams();

  const articlesTag = articles.filter(
    (a) => a.tags.includes(tag)
  );

  return (
    <div>
      <h1>Articles avec le tag : {tag}</h1>

      {articlesTag.length === 0 ? (
        <p>Aucun article trouvé pour ce tag.</p>
      ) : (
        articlesTag.map((article) => (
          <div key={article.slug}>
            <Link to={`/articles/${article.slug}`}>
              {article.titre}
            </Link>
          </div>
        ))
      )}
    </div>
  );
}
