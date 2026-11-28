import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import Stepper from "../components/Stepper";

export default function Paiement() {

  const location = useLocation();
  const navigate = useNavigate();

  const produit = location.state?.produit;
  const adresse = location.state?.adresse;

  const [modePaiement, setModePaiement] = useState("Espèces");

  if (!produit || !adresse) {
    return <Navigate to="/boutique" replace />;
  }

  function continuer() {

    navigate("/commande/confirmation", {
      state: {
        produit: produit,
        adresse: adresse,
        modePaiement: modePaiement
      },
      replace: true
    });

  }

  return (
    <div className="container">

      <Stepper />

      <h1>Mode de paiement</h1>

      <div className="carte">

        <h2>{produit.nom}</h2>

        <p>Prix : {produit.prix} DH</p>

        <p>Adresse : {adresse}</p>

        <label>Choisir le paiement :</label>

        <select
          value={modePaiement}
          onChange={(e) => setModePaiement(e.target.value)}
        >
          <option value="Espèces">Espèces</option>
          <option value="Carte bancaire">Carte bancaire</option>
          <option value="Virement">Virement bancaire</option>
        </select>

        <button onClick={continuer}>
          Confirmer la commande
        </button>

      </div>

      <button className="retour" onClick={() => navigate(-1)}>
        Retour
      </button>

    </div>
  );
}
