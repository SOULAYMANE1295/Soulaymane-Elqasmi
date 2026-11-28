
import { useRef } from "react";

export default function AudioPlayer() {

  const audioRef = useRef(null);

  function lecture() {

    audioRef.current.play()
      .then(() => {
        console.log("Lecture en cours");
      })
      .catch((erreur) => {
        console.log("Erreur audio :", erreur);
      });

  }

  function pause() {
    audioRef.current.pause();
  }

  function stop() {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  }

  function changerVolume(e) {
    audioRef.current.volume = Number(e.target.value);
  }

  return (
    <div className="player">

      <h2>Lecteur audio</h2>

      <audio
        ref={audioRef}
        src="/musique.mp3"
        preload="auto"
      ></audio>

      <button onClick={lecture}>
        Lecture
      </button>

      <button onClick={pause}>
        Pause
      </button>

      <button onClick={stop}>
        Stop
      </button>

      <br />

      <label>Volume :</label>

      <input
        type="range"
        min="0"
        max="1"
        step="0.1"
        defaultValue="0.5"
        onChange={changerVolume}
      />

    </div>
  );
}
