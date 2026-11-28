import { AuthProvider } from "./context/AuthContext";
import { CurrencyProvider } from "./context/CurrencyContext";
import Layout from "./components/Layout";
import "./App.css";

function App() {

  return (
    <AuthProvider>

      <CurrencyProvider>

        <Layout />

      </CurrencyProvider>

    </AuthProvider>
  );
}

export default App;
