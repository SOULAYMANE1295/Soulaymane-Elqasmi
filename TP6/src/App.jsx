import { useState, useMemo, useCallback } from "react";

import genererProduits from "./data/products.jsx";

import ProductRow from "./components/ProductRow.jsx";

import "./App.css";


export default function App() {

  const produits = useMemo(() => {
    return genererProduits();
  }, []);


  const [categorie, setCategorie] = useState("Toutes");

  const [prixMaximum, setPrixMaximum] = useState(5000);

  const [enStockUniquement, setEnStockUniquement] = useState(false);


  const [compact, setCompact] = useState(false);


  const [favoris, setFavoris] = useState([]);


  const produitsFiltres = useMemo(() => {

    console.time("Temps de filtrage");

    const resultat = produits.filter((produit) => {

      const categorieCorrecte =
        categorie === "Toutes" ||
        produit.categorie === categorie;

      const prixCorrect =
        produit.prix <= prixMaximum;

      const stockCorrect =
        !enStockUniquement || produit.stock > 0;

      return (
        categorieCorrecte &&
        prixCorrect &&
        stockCorrect
      );

    });

    console.timeEnd("Temps de filtrage");

    return resultat;

  }, [produits, categorie, prixMaximum, enStockUniquement]);



  const prixMoyen = useMemo(() => {

    if (produitsFiltres.length === 0) {
      return 0;
    }

    let total = 0;

    produitsFiltres.forEach((produit) => {
      total = total + produit.prix;
    });

    return total / produitsFiltres.length;

  }, [produitsFiltres]);


  const produitPlusCher = useMemo(() => {

    if (produitsFiltres.length === 0) {
      return null;
    }

    let produitCher = produitsFiltres[0];

    produitsFiltres.forEach((produit) => {

      if (produit.prix > produitCher.prix) {
        produitCher = produit;
      }

    });

    return produitCher;

  }, [produitsFiltres]);


  const valeurStock = useMemo(() => {

    let total = 0;

    produitsFiltres.forEach((produit) => {
      total = total + (produit.prix * produit.stock);
    });

    return total;

  }, [produitsFiltres]);


  const onToggleFavori = useCallback((id) => {

    setFavoris((prev) => {

      if (prev.includes(id)) {

        return prev.filter((favori) => favori !== id);

      }

      return [...prev, id];

    });

  }, []);


  return (

    <div className="container">

      <h1>Catalogue de produits</h1>

      <p className="description">
        Gestion et filtrage de 5000 produits
      </p>



      <div className="filters">

        <h2>Filtres</h2>



        <div className="filter-item">

          <label>Catégorie :</label>

          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >

            <option value="Toutes">Toutes les catégories</option>

            <option value="Informatique">Informatique</option>

            <option value="Telephone">Telephone</option>

            <option value="Accessoires">Accessoires</option>

            <option value="Ecran">Ecran</option>

            <option value="Audio">Audio</option>

          </select>

        </div>


        <div className="filter-item">

          <label>
            Prix maximum : {prixMaximum} DH
          </label>

          <input
            type="range"
            min="10"
            max="5000"
            step="10"
            value={prixMaximum}
            onChange={(e) => setPrixMaximum(Number(e.target.value))}
          />

        </div>



        <div className="filter-item checkbox-item">

          <input
            type="checkbox"
            checked={enStockUniquement}
            onChange={(e) => setEnStockUniquement(e.target.checked)}
          />

          <label>En stock uniquement</label>

        </div>


        <button
          className="compact-button"
          onClick={() => setCompact(!compact)}
        >

          {compact ? "Mode normal" : "Mode compact"}

        </button>

      </div>


      <div className="statistics">

        <h2>Statistiques</h2>

        <p>
          Nombre de produits : {produitsFiltres.length}
        </p>

        <p>
          Prix moyen : {prixMoyen.toFixed(2)} DH
        </p>

        <p>
          Produit le plus cher :{" "}

          {produitPlusCher
            ? produitPlusCher.nom + " - " + produitPlusCher.prix + " DH"
            : "Aucun produit"}

        </p>

        <p>
          Valeur totale du stock : {valeurStock.toLocaleString("fr-FR")} DH
        </p>

        <p>
          Nombre de favoris : {favoris.length}
        </p>

      </div>


      <div className="products-list">

        <h2>Produits</h2>

        {produitsFiltres.length === 0 ? (

          <p>Aucun produit trouvé.</p>

        ) : (

          produitsFiltres.map((produit) => (

            <ProductRow
              key={produit.id}
              produit={produit}
              favori={favoris.includes(produit.id)}
              onToggleFavori={onToggleFavori}
              compact={compact}
            />

          ))

        )}

      </div>

    </div>

  );

}
