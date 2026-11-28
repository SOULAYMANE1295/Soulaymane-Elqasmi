import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Stepper from "../components/Stepper";

export default function Confirmation() {

  const location = useLocation();
  const navigate = useNavigate();

  const produit = location.state?.produit;
  const adresse = location.state?.adresse;
  const modePaiement = location.state?.modePaiement;

  const [temps, setTemps] = useState(5);

  if (!produit || !adresse || !modePaiement) {
    return <Navigate to="/boutique" replace />;
  }

  useEffect(() => {

    if (temps === 0) {
      navigate("/boutique", { replace: true });
      return;
    }

    const timer = setTimeout(() => {
      setTemps(temps - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [temps, navigate]);

  return (
    <div className="container">

      <Stepper />

      <div className="confirmation">

        <h1>Commande confirmée !</h1>

        <p>Merci pour votre commande.</p>

        <h2>Récapitulatif</h2>

        <p>Produit : {produit.nom}</p>

        <p>Prix : {produit.prix} DH</p>

        <p>Adresse : {adresse}</p>

        <p>Mode de paiement : {modePaiement}</p>

        <h3>Retour à la boutique dans {temps} secondes...</h3>

      </div>

    </div>
  );
}
