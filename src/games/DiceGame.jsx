import { useEffect, useRef, useState } from "react";

const actions = ["Beijar", "Lamber", "Massagear", "Morder", "Soprar", "Arranhar"];
const parts = ["Pescoço", "Orelha", "Coxa", "Umbigo", "Boca", "Costas"];

function DiceGame({ onBack }) {
  const canvasRef = useRef(null);
  const [result, setResult] = useState("Role os dados!");

  useEffect(() => {
    drawDice("?", "?");
  }, []);

  function drawDice(a, p) {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, 400, 250);
    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, 400, 250);

    drawSingleDie(ctx, 50, 50, a, "#e91e63");
    drawSingleDie(ctx, 210, 50, p, "#9c27b0");
  }

  function drawSingleDie(ctx, x, y, text, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, 140, 140, 20);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.font = "bold 18px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + 70, y + 70);
  }

  function rollDice() {
    let count = 0;
    const interval = setInterval(() => {
      const a = actions[Math.floor(Math.random() * actions.length)];
      const p = parts[Math.floor(Math.random() * parts.length)];
      drawDice(a, p);
      count++;
      if (count > 10) {
        clearInterval(interval);
        setResult(`${a} - ${p}`);
      }
    }, 80);
  }

  return (
    <div className="game-section active">
      <button className="back-btn" onClick={onBack}>← Voltar</button>
      <h2>🎲 Dados do Desejo</h2>
      <canvas ref={canvasRef} width={400} height={250} />
      <div className="status-text">{result}</div>
      <button onClick={rollDice}>Rolar Dados</button>
    </div>
  );
}

export default DiceGame;
