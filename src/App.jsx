import { useState } from "react";
import "./App.css";

import DiceGame from "./games/DiceGame";
import WheelGame from "./games/WheelGame";
import BoardGame from "./games/BoardGame";

function App() {
  const [screen, setScreen] = useState("menu");

  return (
    <div className="container">
      <h1>Love Games</h1>

      {/* MENU */}
      {screen === "menu" && (
        <div className="menu-grid">
          <div className="card" onClick={() => setScreen("dice")}>
            <h2>🎲 Dados do Desejo</h2>
            <p>Role para descobrir o que fazer.</p>
          </div>

          <div className="card" onClick={() => setScreen("wheel")}>
            <h2>🎡 Roda da Paixão</h2>
            <p>Gire a roda!</p>
          </div>

          <div className="card" onClick={() => setScreen("board")}>
            <h2>♟️ Tabuleiro + Sorteio</h2>
            <p>Percorra o caminho.</p>
          </div>
        </div>
      )}

      {/* JOGOS */}
      {screen === "dice" && (
        <DiceGame onBack={() => setScreen("menu")} />
      )}

      {screen === "wheel" && (
        <WheelGame onBack={() => setScreen("menu")} />
      )}

      {screen === "board" && (
        <BoardGame onBack={() => setScreen("menu")} />
      )}
    </div>
  );
}

export default App;
