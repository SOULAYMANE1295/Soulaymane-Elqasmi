import UserMenu from "./UserMenu";
import { useCurrency } from "../context/CurrencyContext";

export default function Navbar() {

  const { devise, setDevise } = useCurrency();

  return (
    <nav className="navbar">

      <h2>My Shop</h2>

      <div>

        <label>Devise : </label>

        <select
          value={devise}
          onChange={(e) => setDevise(e.target.value)}
        >
          <option value="MAD">MAD</option>
          <option value="EUR">EUR</option>
          <option value="USD">USD</option>
        </select>

      </div>

      <UserMenu />

    </nav>
  );
}
