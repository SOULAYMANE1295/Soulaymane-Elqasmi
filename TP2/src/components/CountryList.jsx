
import { useState, useEffect } from "react";

export default function CountryList() {

 
  const [pays, setPays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [region, setRegion] = useState("africa");

  const [diaporama, setDiaporama] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {

    setLoading(true);
    setError(null);

    let ignore = false;

    fetch(
      `https://restcountries.com/v3.1/region/${region}?fields=name,capital,population,flags`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erreur lors du chargement des pays");
        }

        return response.json();
      })
      .then((data) => {
        if (!ignore) {
          setPays(data);
          setIndex(0);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
          setPays([]);
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };

  }, [region]);

  useEffect(() => {
    document.title = `${pays.length} pays — ${region}`;
  }, [pays, region]);

  useEffect(() => {

    if (diaporama === false || pays.length === 0) {
      return;
    }

    const interval = setInterval(() => {

      setIndex((ancienIndex) => {
        return (ancienIndex + 1) % pays.length;
      });

    }, 3000);

    return () => {
      clearInterval(interval);
    };

  }, [diaporama, pays.length]);

  return (
    <div>

      <h2>Choisir une région</h2>

      <select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
      >
        <option value="africa">Africa</option>
        <option value="europe">Europe</option>
        <option value="asia">Asia</option>
        <option value="americas">Americas</option>
        <option value="oceania">Oceania</option>
      </select>

      {loading ? (

        <h2>Chargement...</h2>

      ) : error ? (

        <div>
          <h2>Une erreur est survenue</h2>
          <p>{error}</p>
        </div>

      ) : (

        <div>

          <h2>Liste des pays : {pays.length}</h2>

          <button onClick={() => setDiaporama(!diaporama)}>
            {diaporama
              ? "Arrêter le diaporama"
              : "Mode diaporama"}
          </button>

          {diaporama ? (

            <div className="country">

              <img
                src={pays[index].flags.png}
                alt={pays[index].name.common}
              />

              <h3>{pays[index].name.common}</h3>

              <p>
                Capitale : {pays[index].capital?.[0] || "Non disponible"}
              </p>

              <p>
                Population : {pays[index].population.toLocaleString("fr-FR")}
              </p>

            </div>

          ) : (

            <div className="liste">

              {pays.map((p) => (

                <div className="country" key={p.name.common}>

                  <img
                    src={p.flags.png}
                    alt={p.name.common}
                  />

                  <h3>{p.name.common}</h3>

                  <p>
                    Capitale : {p.capital?.[0] || "Non disponible"}
                  </p>

                  <p>
                    Population : {p.population.toLocaleString("fr-FR")}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

      )}

    </div>
  );
}
