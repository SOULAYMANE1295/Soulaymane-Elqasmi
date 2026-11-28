import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import Stepper from "../components/Stepper";

export default function Livraison() {

  const location = useLocation();
  const navigate = useNavigate();

  const produit = location.state?.produit;

  const [adresse, setAdresse] = useState("");

  if (!produit) {
    return <Navigate to="/boutique" replace />;
  }

  function continuer() {

    navigate("/commande/paiement", {
      state: {
        produit: produit,
        adresse: adresse
      }
    });

  }

  return (
    <div className="container">

      <Stepper />

      <h1>Informations de livraison</h1>

      <div className="carte">

        <h2>Produit : {produit.nom}</h2>

        <p>Prix : {produit.prix} DH</p>

        <label>Votre adresse :</label>

        <input
          type="text"
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
          placeholder="Entrer votre adresse"
        />

        <button
          onClick={continuer}
          disabled={adresse.trim() === ""}
        >
          Continuer
        </button>

      </div>

      <button className="retour" onClick={() => navigate(-1)}>
        Retour
      </button>

    </div>
  );
}
