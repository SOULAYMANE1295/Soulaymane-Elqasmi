import RecipeCard from "./components/RecipeCard";
import "./App.css";

export default function App() {

const recettes = [
  {
    id: 1,
    titre: "Tajine",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tajine_de_poulet_et_olives.jpg",
    duree: 45,
    ingredients: ["Poulet", "Olives", "Citron", "Oignon"]
  },
  {
    id: 2,
    titre: "Couscous",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Couscous_of_Fes.JPG",
    duree: 60,
    ingredients: ["Semoule", "Carottes", "Courgettes", "Viande"]
  },
  {
    id: 3,
    titre: "Harira",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Maroka%C5%84ska_Harira_z_dodatkami.jpg",
    duree: 30,
    ingredients: ["Tomates", "Lentilles", "Pois chiches", "Céleri"]
  },
  {
    id: 4,
    titre: "Pastilla",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pastilla_Seafood.jpg",
    duree: 50,
    ingredients: ["Feuilles de brick", "Fruits de mer", "Vermicelles", "Épices"]
  }
];

  return (
    <div>

      <h1>Recettes Marocaines 🇲🇦</h1>

      {recettes.map((r) => (
        <RecipeCard
          key={r.id}
          titre={r.titre}
          image={r.image}
          duree={r.duree}
          ingredients={r.ingredients}
        />
      ))}

    </div>
  );
}
