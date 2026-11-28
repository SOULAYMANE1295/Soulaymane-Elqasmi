
import { useState } from "react";
import Stars from "./Stars";
import DureeBadge from "./DureeBadge";

export default function RecipeCard(props) {

  const [note, setNote] = useState(0);

  const [ouvert, setOuvert] = useState(false);

  return (
    <div className="card">

      <h2>{props.titre}</h2>

      <img src={props.image} alt={props.titre} />

      <DureeBadge minutes={props.duree} />

      <p>Note : {note} / 5</p>

      <Stars
        valeur={note}
        onChange={setNote}
      />

      <br />

      <button onClick={() => setOuvert(!ouvert)}>
        Ingrédients
      </button>

      {ouvert && (
        <ul>
          {props.ingredients.map((ing, index) => (
            <li key={index}>{ing}</li>
          ))}
        </ul>
      )}

    </div>
  );
}
