import { useEffect, useRef, useState } from "react";

const wheelOptions = [
  "Tire uma\npeça de roupa",
  "Massagem de\n10 minutos",
  "Beijo de língua\ndemorado",
  "Conte uma\nfantasia secreta",
  "Mordida\nna orelha",
  "Faça um pedido\nespecial",
  "Dança sensual",
  "Venda nos olhos"
];

const colors = [
  "#FFCDD2", "#F8BBD0", "#E1BEE7", "#D1C4E9",
  "#C5CAE9", "#BBDEFB", "#B3E5FC", "#B2EBF2"
];

function WheelGame({ onBack }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const [startAngle, setStartAngle] = useState(0);
  const [result, setResult] = useState("Gire a roda!");

  const arc = (Math.PI * 2) / wheelOptions.length;

  useEffect(() => {
    drawWheel(startAngle);
  }, [startAngle]);

  function drawWheel(angleStart) {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, 400, 400);

    const cx = 200;
    const cy = 200;
    const outsideRadius = 180;
    const textRadius = 135;

    for (let i = 0; i < wheelOptions.length; i++) {
      const angle = angleStart + i * arc;

      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.arc(cx, cy, outsideRadius, angle, angle + arc);
      ctx.arc(cx, cy, 0, angle + arc, angle, true);
      ctx.fill();

      ctx.save();
      ctx.translate(
        cx + Math.cos(angle + arc / 2) * textRadius,
        cy + Math.sin(angle + arc / 2) * textRadius
      );
      ctx.rotate(angle + arc / 2 + Math.PI / 2);

      drawWrappedText(ctx, wheelOptions[i]);

      ctx.restore();
    }

    // Seta
    ctx.fillStyle = "#e91e63";
    ctx.beginPath();
    ctx.moveTo(cx - 10, 20);
    ctx.lineTo(cx + 10, 20);
    ctx.lineTo(cx, 45);
    ctx.fill();
  }

  function drawWrappedText(ctx, text) {
    const lines = text.split("\n");
    ctx.fillStyle = "#222";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    lines.forEach((line, i) => {
      ctx.fillText(line, 0, i * 16 - (lines.length - 1) * 8);
    });
  }

  function spinWheel() {
    let spinTime = 0;
    const spinTimeTotal = Math.random() * 3000 + 4000;
    const spinAngleStart = Math.random() * 15 + 15;

    setResult("Girando...");

    function rotate() {
      spinTime += 30;
      if (spinTime >= spinTimeTotal) {
        stop();
        return;
      }

      const spinAngle =
        spinAngleStart *
        (1 - spinTime / spinTimeTotal);

      setStartAngle(prev => prev + (spinAngle * Math.PI) / 180);
      animationRef.current = requestAnimationFrame(rotate);
    }

    function stop() {
      cancelAnimationFrame(animationRef.current);

      const degrees = (startAngle * 180) / Math.PI + 90;
      const index =
        Math.floor(
          (360 - (degrees % 360)) / (arc * 180 / Math.PI)
        ) % wheelOptions.length;

      setResult("Desafio: " + wheelOptions[index].replace("\n", " "));
    }

    rotate();
  }

  return (
    <div className="game-section active">
      <button className="back-btn" onClick={onBack}>← Voltar</button>
      <h2>🎡 Roda da Paixão</h2>

      <canvas ref={canvasRef} width={400} height={400} />

      <div className="status-text">{result}</div>

      <button onClick={spinWheel}>Girar</button>
    </div>
  );
}

export default WheelGame;
