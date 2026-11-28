import React from "react";

function ProductRow({
  produit,
  favori,
  onToggleFavori,
  compact
}) {

  console.log("Rendu du produit :", produit.id);

  return (

    <div className={compact ? "product-row compact" : "product-row"}>

      <div className="product-info">

        <h3>{produit.nom}</h3>

        <p>Catégorie : {produit.categorie}</p>

        <p>Prix : {produit.prix} DH</p>

        <p>Stock : {produit.stock}</p>

      </div>

      <button
        className={favori ? "favori active" : "favori"}
        onClick={() => onToggleFavori(produit.id)}
      >

        {favori ? "★ Favori" : "☆ Ajouter aux favoris"}

      </button>

    </div>

  );

}

export default React.memo(ProductRow);
