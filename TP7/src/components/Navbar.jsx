import { NavLink } from "react-router-dom";

export default function Navbar() {

  return (
    <nav>
      <NavLink to="/">Accueil</NavLink>

      {" | "}

      <NavLink to="/articles">Articles</NavLink>
    </nav>
  );
}
