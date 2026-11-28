
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Boutique from "./pages/Boutique";
import Livraison from "./pages/Livraison";
import Paiement from "./pages/Paiement";
import Confirmation from "./pages/Confirmation";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/boutique" element={<Boutique />} />

        <Route
          path="/commande/livraison"
          element={<Livraison />}
        />

        <Route
          path="/commande/paiement"
          element={<Paiement />}
        />

        <Route
          path="/commande/confirmation"
          element={<Confirmation />}
        />

        <Route path="*" element={<Boutique />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
