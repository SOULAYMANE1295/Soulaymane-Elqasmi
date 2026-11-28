import { useForm } from "react-hook-form";
import { useState } from "react";

export default function Reservation() {

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      personnes: 2,
      chambre: "simple",
      petitDejeuner: false
    }
  });

  // Lire les valeurs du formulaire
  const arrivee = watch("arrivee");
  const depart = watch("depart");
  const chambre = watch("chambre");
  const petitDejeuner = watch("petitDejeuner");

  // Récapitulatif après réservation
  const [recap, setRecap] = useState(null);

  // Prix des chambres
  const prixChambres = {
    simple: 400,
    double: 600,
    suite: 1200
  };

  // Calculer le nombre de nuits
  let nuits = 0;

  if (arrivee && depart) {
    const dateArrivee = new Date(arrivee + "T00:00:00");
    const dateDepart = new Date(depart + "T00:00:00");

    const difference = dateDepart - dateArrivee;

    nuits = difference / (1000 * 60 * 60 * 24);

    if (nuits < 0) {
      nuits = 0;
    }
  }

  // Calculer le prix total
  const prixChambre = prixChambres[chambre] || 400;

  let prixTotal = nuits * prixChambre;

  if (petitDejeuner) {
    prixTotal = prixTotal + (nuits * 80);
  }

  // Date d'aujourd'hui
  const aujourdHui = new Date();
  const annee = aujourdHui.getFullYear();
  const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
  const jour = String(aujourdHui.getDate()).padStart(2, "0");

  const dateMinimum = `${annee}-${mois}-${jour}`;

  // Envoyer le formulaire
  async function reserver(data) {

    await new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });

    setRecap({
      ...data,
      nuits: nuits,
      prixTotal: prixTotal
    });

    reset();
  }

  return (
    <div className="container">

      <h1>Réservation d'hôtel</h1>

      <form onSubmit={handleSubmit(reserver)}>

        {/* NOM COMPLET */}

        <label>Nom complet :</label>

        <input
          type="text"
          placeholder="Votre nom complet"
          {...register("nom", {
            required: "Le nom est obligatoire.",
            minLength: {
              value: 3,
              message: "Le nom doit contenir au moins 3 caractères."
            }
          })}
        />

        <p className="erreur">{errors.nom?.message}</p>

        {/* TELEPHONE */}

        <label>Téléphone :</label>

        <input
          type="tel"
          placeholder="06XXXXXXXX"
          {...register("telephone", {
            required: "Le téléphone est obligatoire.",
            pattern: {
              value: /^0[67][0-9]{8}$/,
              message: "Le téléphone doit contenir 10 chiffres et commencer par 06 ou 07."
            }
          })}
        />

        <p className="erreur">{errors.telephone?.message}</p>

        {/* DATE ARRIVEE */}

        <label>Date d'arrivée :</label>

        <input
          type="date"
          min={dateMinimum}
          {...register("arrivee", {
            required: "La date d'arrivée est obligatoire.",
            validate: (value) =>
              value >= dateMinimum ||
              "La date d'arrivée ne peut pas être dans le passé."
          })}
        />

        <p className="erreur">{errors.arrivee?.message}</p>

        {/* DATE DEPART */}

        <label>Date de départ :</label>

        <input
          type="date"
          min={arrivee || dateMinimum}
          {...register("depart", {
            required: "La date de départ est obligatoire.",
            validate: (value) =>
              !arrivee ||
              value > arrivee ||
              "La date de départ doit être après la date d'arrivée."
          })}
        />

        <p className="erreur">{errors.depart?.message}</p>

        {/* TYPE DE CHAMBRE */}

        <label>Type de chambre :</label>

        <div className="choix">

          <label>
            <input
              type="radio"
              value="simple"
              {...register("chambre")}
            />
            Simple - 400 DH
          </label>

          <label>
            <input
              type="radio"
              value="double"
              {...register("chambre")}
            />
            Double - 600 DH
          </label>

          <label>
            <input
              type="radio"
              value="suite"
              {...register("chambre")}
            />
            Suite - 1200 DH
          </label>

        </div>

        {/* NOMBRE DE PERSONNES */}

        <label>Nombre de personnes :</label>

        <input
          type="number"
          {...register("personnes", {
            valueAsNumber: true,
            min: {
              value: 1,
              message: "Minimum 1 personne."
            },
            max: {
              value: 4,
              message: "Maximum 4 personnes."
            }
          })}
        />

        <p className="erreur">{errors.personnes?.message}</p>

        {/* PETIT DEJEUNER */}

        <label className="petit-dejeuner">
          <input
            type="checkbox"
            {...register("petitDejeuner")}
          />
          Petit-déjeuner (+80 DH par nuit)
        </label>

        {/* CALCUL DU PRIX */}

        <div className="prix">

          <p>Nombre de nuits : {nuits}</p>

          <h2>Prix total : {prixTotal} DH</h2>

        </div>

        {/* BOUTON */}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Envoi en cours..." : "Réserver"}
        </button>

      </form>

      {/* RECAPITULATIF */}

      {recap && (

        <div className="recap">

          <h2>Réservation confirmée !</h2>

          <p>Nom : {recap.nom}</p>
          <p>Téléphone : {recap.telephone}</p>
          <p>Date d'arrivée : {recap.arrivee}</p>
          <p>Date de départ : {recap.depart}</p>
          <p>Chambre : {recap.chambre}</p>
          <p>Personnes : {recap.personnes}</p>
          <p>Petit-déjeuner : {recap.petitDejeuner ? "Oui" : "Non"}</p>
          <p>Nombre de nuits : {recap.nuits}</p>

          <h3>Prix total : {recap.prixTotal} DH</h3>

        </div>

      )}

    </div>
  );
}
