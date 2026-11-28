import { useAuth } from "../context/AuthContext";
import { useCurrency } from "../context/CurrencyContext";

export default function ProductCard() {

  const { user } = useAuth();

  const { formatPrix } = useCurrency();

  const produit = {
    nom: "Ordinateur portable",
    prix: 5000
  };

  return (
    <div className="product-card">

      <h3>{produit.nom}</h3>

      <p>Prix : {formatPrix(produit.prix)}</p>

      {user !== null && (
        <button>
          Ajouter au panier
        </button>
      )}

      {user === null && (
        <p>Connectez-vous pour acheter.</p>
      )}

    </div>
  );
}
