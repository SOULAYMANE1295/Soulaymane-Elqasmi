export default function QuestionCard({
  question,
  reponseChoisie,
  dispatch
}) {

  function choisirReponse(index) {

    dispatch({
      type: "REPONDRE",
      choix: index
    });

  }


  function couleurReponse(index) {

    if (reponseChoisie === null) {
      return "";
    }

    if (index === question.bonneReponse) {
      return "correct";
    }

    if (index === reponseChoisie) {
      return "incorrect";
    }

    return "";

  }


  return (

    <div className="question-card">

      <h2>{question.question}</h2>

      <div className="choix-list">

        {question.choix.map((choix, index) => (

          <button
            key={index}
            className={`choix-button ${couleurReponse(index)}`}
            onClick={() => choisirReponse(index)}
            disabled={reponseChoisie !== null}
          >

            {choix}

          </button>

        ))}

      </div>


      {reponseChoisie !== null && (

        <p className="feedback">

          {reponseChoisie === question.bonneReponse
            ? "Bonne réponse !"
            : "Mauvaise réponse !"}

        </p>

      )}

    </div>

  );

}
