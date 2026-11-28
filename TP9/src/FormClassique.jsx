import { useState } from "react";

export default function FormClassique() {

  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");

  const [erreurNom, setErreurNom] = useState("");
  const [erreurTelephone, setErreurTelephone] = useState("");

  function verifier(e) {
    e.preventDefault();

    setErreurNom("");
    setErreurTelephone("");

    let valide = true;

    if (nom.trim().length < 3) {
      setErreurNom("Le nom doit contenir au moins 3 caractères.");
      valide = false;
    }

    if (!/^0[67][0-9]{8}$/.test(telephone)) {
      setErreurTelephone("Le téléphone doit contenir 10 chiffres et commencer par 06 ou 07.");
      valide = false;
    }

    if (valide) {
      alert("Formulaire valide !");
    }
  }

  return (
    <form onSubmit={verifier}>

      <label>Nom complet :</label>
      <input
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <p>{erreurNom}</p>

      <label>Téléphone :</label>
      <input
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
      />
      <p>{erreurTelephone}</p>

      <button type="submit">Valider</button>

    </form>
  );
}
