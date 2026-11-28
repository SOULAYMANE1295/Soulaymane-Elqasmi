
import { useState, useRef, useEffect } from "react";

export default function Pomodoro() {

  const [secondesRestantes, setSecondesRestantes] = useState(25 * 60);

  const intervalRef = useRef(null);

  const audioRef = useRef(null);

  const [demarre, setDemarre] = useState(false);

  const [mode, setMode] = useState("Travail");
  const [sessions, setSessions] = useState(0);

  function demarrer() {

    if (intervalRef.current !== null) {
      return;
    }

    setDemarre(true);

    intervalRef.current = setInterval(() => {

      setSecondesRestantes((ancienTemps) => {
        return ancienTemps - 1;
      });

    }, 1000);
  }

  function pause() {

    clearInterval(intervalRef.current);

    intervalRef.current = null;

    setDemarre(false);
  }

  function reinitialiser() {

    clearInterval(intervalRef.current);

    intervalRef.current = null;

    setDemarre(false);

    if (mode === "Travail") {
      setSecondesRestantes(25 * 60);
    } else {
      setSecondesRestantes(5 * 60);
    }
  }

  useEffect(() => {

    if (secondesRestantes === 0) {

      clearInterval(intervalRef.current);

      intervalRef.current = null;

      setDemarre(false);

      audioRef.current.play();

      if (mode === "Travail") {

        setSessions((ancienNombre) => ancienNombre + 1);

        setMode("Pause");

        setSecondesRestantes(5 * 60);

      } else {

        setMode("Travail");

        setSecondesRestantes(25 * 60);
      }
    }

  }, [secondesRestantes, mode]);

  useEffect(() => {

    const minutes = Math.floor(secondesRestantes / 60);

    const secondes = secondesRestantes % 60;

    document.title =
      `${String(minutes).padStart(2, "0")}:${String(secondes).padStart(2, "0")} - Pomodoro`;

  }, [secondesRestantes]);

  useEffect(() => {

    return () => {
      clearInterval(intervalRef.current);
    };

  }, []);

  const minutes = Math.floor(secondesRestantes / 60);

  const secondes = secondesRestantes % 60;

  return (
    <div className="pomodoro">

      <h2>Minuteur Pomodoro</h2>

      <h3>Mode : {mode}</h3>

      <h1>
        {String(minutes).padStart(2, "0")}:
        {String(secondes).padStart(2, "0")}
      </h1>

      <button onClick={demarrer} disabled={demarre}>
        Démarrer
      </button>

      <button onClick={pause} disabled={!demarre}>
        Pause
      </button>

      <button onClick={reinitialiser}>
        Réinitialiser
      </button>

      <h3>Sessions terminées : {sessions}</h3>

      <audio ref={audioRef} src="/alarme.mp3"></audio>

    </div>
  );
}
