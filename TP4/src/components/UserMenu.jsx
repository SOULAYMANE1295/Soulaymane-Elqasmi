import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function UserMenu() {

  const { user, login, logout } = useAuth();

  const [nom, setNom] = useState("");
  const [role, setRole] = useState("user");

  function connecter(e) {
    e.preventDefault();

    if (nom.trim() !== "") {
      login(nom, role);
      setNom("");
    }
  }

  return (
    <div className="user-menu">

      {user === null ? (

        <form onSubmit={connecter}>

          <h3>Connexion</h3>

          <input
            type="text"
            placeholder="Votre nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">Utilisateur</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit">
            Se connecter
          </button>

        </form>

      ) : (

        <div>

          <h3>Bonjour {user.nom}</h3>

          <p>Role : {user.role}</p>

          {user.role === "admin" && (
            <p>Administration</p>
          )}

          <button onClick={logout}>
            Déconnexion
          </button>

        </div>

      )}

    </div>
  );
}
