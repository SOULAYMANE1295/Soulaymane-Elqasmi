
import { useNavigate } from "react-router-dom";

export default function Boutique() {

  const navigate = useNavigate();

  const produits = [
    { id: 1, nom: "Ordinateur", prix: 5000 },
    { id: 2, nom: "Téléphone", prix: 2500 },
    { id: 3, nom: "Casque", prix: 300 }
  ];

  function commander(produit) {
    navigate("/commande/livraison", {
      state: { produit: produit }
    });
  }

  return (
    <div className="container">

      <h1>Notre Boutique</h1>

      <div className="produits">

        {produits.map((produit) => (
          <div className="carte" key={produit.id}>

            <h2>{produit.nom}</h2>

            <p>Prix : {produit.prix} DH</p>

            <button onClick={() => commander(produit)}>
              Commander
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}
