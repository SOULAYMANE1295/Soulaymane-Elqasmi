import questions from "../data/questions.jsx";

export const initialState = {
  statut: "accueil",
  index: 0,
  reponseChoisie: null,
  score: 0,
  historique: []
};

function quizReducer(state, action) {

  switch (action.type) {

    case "DEMARRER":

      return {
        ...state,
        statut: "en_cours"
      };


    case "REPONDRE": {

      if (state.reponseChoisie !== null) {
        return state;
      }

      const question = questions[state.index];

      const estCorrecte =
        action.choix === question.bonneReponse;

      const nouvelleReponse = {
        id: question.id,
        question: question.question,
        choix: action.choix,
        choixTexte: question.choix[action.choix],
        bonneReponse: question.bonneReponse,
        bonneReponseTexte: question.choix[question.bonneReponse],
        correcte: estCorrecte
      };

      return {
        ...state,

        reponseChoisie: action.choix,

        score: estCorrecte
          ? state.score + 1
          : state.score,

        historique: [
          ...state.historique,
          nouvelleReponse
        ]
      };
    }


    case "SUIVANTE":

      if (state.reponseChoisie === null) {
        return state;
      }

      if (state.index === questions.length - 1) {

        return {
          ...state,
          statut: "termine"
        };

      }

      return {
        ...state,
        index: state.index + 1,
        reponseChoisie: null
      };


    case "RECOMMENCER":

      return {
        ...initialState
      };


    default:

      throw new Error("Action inconnue : " + action.type);

  }

}

export default quizReducer;
