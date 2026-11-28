function genererProduits() {

  const categories = [
    "Informatique",
    "Telephone",
    "Accessoires",
    "Ecran",
    "Audio"
  ];

  const produits = [];

  for (let i = 1; i <= 5000; i++) {

    const produit = {
      id: i,
      nom: "Produit " + i,
      categorie: categories[(i - 1) % 5],
      prix: 10 + ((i * 37) % 4991),
      stock: (i * 7) % 21
    };

    produits.push(produit);

  }

  return produits;
}

export default genererProduits;
