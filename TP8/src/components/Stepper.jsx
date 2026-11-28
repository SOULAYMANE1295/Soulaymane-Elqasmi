import { useLocation } from "react-router-dom";

export default function Stepper() {

  const location = useLocation();

  const chemin = location.pathname;

  let etape = 0;

  if (chemin === "/commande/livraison") {
    etape = 1;
  } else if (chemin === "/commande/paiement") {
    etape = 2;
  } else if (chemin === "/commande/confirmation") {
    etape = 3;
  }

  return (
    <div className="stepper">

      <div className={etape >= 1 ? "active" : ""}>
        1. Livraison
      </div>

      <div className={etape >= 2 ? "active" : ""}>
        2. Paiement
      </div>

      <div className={etape >= 3 ? "active" : ""}>
        3. Confirmation
      </div>

    </div>
  );
}
