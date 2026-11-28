
import AudioPlayer from "./components/AudioPlayer";
import Pomodoro from "./components/Pomodoro";
import "./App.css";

function App() {

  return (
    <div className="container">

      <h1>TP3 - Pomodoro et Lecteur Audio</h1>

      <AudioPlayer />

      <Pomodoro />

    </div>
  );
}

export default App;
