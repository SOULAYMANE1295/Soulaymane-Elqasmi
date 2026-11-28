
import { useReducer } from "react";

import quizReducer, {
  initialState
} from "./reducers/quizReducer.jsx";

import questions from "./data/questions.jsx";

import QuestionCard from "./components/QuestionCard.jsx";

import "./App.css";


export default function App() {

  const [state, dispatch] = useReducer(
    quizReducer,
    initialState
  );

  const totalQuestions = questions.length;

  const pourcentage = Math.round(
    (state.score / totalQuestions) * 100
  );


  const questionsRatees = state.historique.filter(
    (reponse) => reponse.correcte === false
  );


  return (

    <div className="container">

      <h1>Quiz JavaScript</h1>



      {state.statut === "accueil" && (

        <div className="accueil">

          <h2>Bienvenue au Quiz !</h2>

          <p>
            Testez vos connaissances en JavaScript.
          </p>

          <p>
            Nombre de questions : {totalQuestions}
          </p>

          <button
            className="main-button"
            onClick={() => dispatch({ type: "DEMARRER" })}
          >
            Commencer
          </button>

        </div>

      )}




      {state.statut === "en_cours" && (

        <div className="quiz">

          <div className="progression">

            <p>
              Question {state.index + 1} / {totalQuestions}
            </p>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width:
                    ((state.index + 1) / totalQuestions) * 100 + "%"
                }}
              ></div>

            </div>

          </div>


          <QuestionCard
            question={questions[state.index]}
            reponseChoisie={state.reponseChoisie}
            dispatch={dispatch}
          />



          {state.reponseChoisie !== null && (

            <button
              className="main-button"
              onClick={() => dispatch({ type: "SUIVANTE" })}
            >

              Suivante

            </button>

          )}

        </div>

      )}




      {state.statut === "termine" && (

        <div className="resultat">

          <h2>Résultat du Quiz</h2>

          <h3>
            Score : {state.score} / {totalQuestions}
          </h3>

          <h3>
            Pourcentage : {pourcentage} %
          </h3>


          <h2>

            {pourcentage >= 75
              ? "Excellent !"
              : "Continuez à pratiquer !"}

          </h2>


          <div className="questions-ratees">

            <h3>Questions ratées :</h3>

            {questionsRatees.length === 0 ? (

              <p>
                Bravo ! Toutes les réponses sont correctes.
              </p>

            ) : (

              questionsRatees.map((reponse) => (

                <div
                  key={reponse.id}
                  className="erreur-item"
                >

                  <p>
                    <strong>{reponse.question}</strong>
                  </p>

                  <p>
                    Votre réponse : {reponse.choixTexte}
                  </p>

                  <p>
                    Bonne réponse : {reponse.bonneReponseTexte}
                  </p>

                </div>

              ))

            )}

          </div>


          <button
            className="main-button"
            onClick={() => dispatch({ type: "RECOMMENCER" })}
          >

            Recommencer

          </button>

        </div>

      )}

    </div>

  );

}
