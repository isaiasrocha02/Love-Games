import { useEffect, useRef, useState } from "react";

const boardSize = 500;
const boxSize = 62.5;

// AÇÕES DAS CASAS
const boardActions = [
  "Beijo", "Massagem", "Carinho", "Chupão",
  "Mordida", "Sussurro", "Aperto", "Lambida"
];

// LOCAIS DO SORTEIO CENTRAL
const boardPlaces = [
  "Pescoço", "Orelha", "Boca", "Coxa",
  "Costas", "Barriga", "Cintura", "Pernas"
];

function BoardGame({ onBack }) {
  const canvasRef = useRef(null);

  const [p1Pos, setP1Pos] = useState(0);
  const [p2Pos, setP2Pos] = useState(0);
  const [turn, setTurn] = useState(1);
  const [centerAction, setCenterAction] = useState("Jogue o dado");
  const [centerPlace, setCenterPlace] = useState("para começar");
  const [status, setStatus] = useState("Vez do Jogador 1");

  // MAPA DO TABULEIRO
  const boardMap = [];
  for (let i = 0; i < 8; i++) boardMap.push({ x: i * boxSize, y: 0 });
  for (let i = 1; i < 8; i++) boardMap.push({ x: 7 * boxSize, y: i * boxSize });
  for (let i = 6; i >= 0; i--) boardMap.push({ x: i * boxSize, y: 7 * boxSize });
  for (let i = 6; i > 0; i--) boardMap.push({ x: 0, y: i * boxSize });

  // DESENHO DO TABULEIRO
  useEffect(() => {
    drawBoard();
  }, [p1Pos, p2Pos, centerAction, centerPlace]);

  function drawBoard() {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, boardSize, boardSize);

    // Fundo
    ctx.fillStyle = "#1e1e1e";
    ctx.fillRect(0, 0, boardSize, boardSize);

    // Casas
    boardMap.forEach((pos, i) => {
      ctx.strokeStyle = "#444";
      ctx.strokeRect(pos.x, pos.y, boxSize, boxSize);

      ctx.fillStyle = i % 2 === 0 ? "#2a2a2a" : "#333";
      ctx.fillRect(pos.x + 1, pos.y + 1, boxSize - 2, boxSize - 2);

      ctx.fillStyle = "#ddd";
      ctx.font = "10px Arial";
      ctx.textAlign = "center";
      ctx.fillText(
        boardActions[i % boardActions.length],
        pos.x + boxSize / 2,
        pos.y + boxSize / 2
      );
    });

    drawCenter(ctx);

    drawPlayer(ctx, boardMap[p1Pos], "red", 20);
    drawPlayer(ctx, boardMap[p2Pos], "cyan", 45);
  }

  function drawPlayer(ctx, pos, color, offsetX) {
    ctx.beginPath();
    ctx.arc(pos.x + offsetX, pos.y + 30, 8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.stroke();
  }

  function drawCenter(ctx) {
    const cx = boardSize / 2;
    const cy = boardSize / 2;

    ctx.fillStyle = "#252525";
    ctx.strokeStyle = "#e91e63";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 110, cy - 90, 220, 180, 15);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e91e63";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";
    ctx.fillText("AÇÃO", cx, cy - 50);

    ctx.fillStyle = "#fff";
    ctx.font = "20px Arial";
    ctx.fillText(centerAction.toUpperCase(), cx, cy - 20);

    ctx.fillStyle = "#9c27b0";
    ctx.font = "bold 14px Arial";
    ctx.fillText("ONDE", cx, cy + 20);

    ctx.fillStyle = "#fff";
    ctx.font = "22px Arial";
    ctx.fillText(centerPlace.toUpperCase(), cx, cy + 55);
  }

  // ROLAR DADO
  function rollDice() {
    let rolls = 0;
    const anim = setInterval(() => {
      rolls++;
      setCenterPlace(
        boardPlaces[Math.floor(Math.random() * boardPlaces.length)]
      );

      if (rolls >= 6) {
        clearInterval(anim);
        finalizeMove();
      }
    }, 100);
  }

  function finalizeMove() {
    const roll = Math.floor(Math.random() * 3) + 1;
    const place = boardPlaces[Math.floor(Math.random() * boardPlaces.length)];

    if (turn === 1) {
      const newPos = (p1Pos + roll) % boardMap.length;
      setP1Pos(newPos);
      setCenterAction(boardActions[newPos % boardActions.length]);
      setStatus(`Jogador 1 tirou ${roll}`);
      setTurn(2);
    } else {
      const newPos = (p2Pos + roll) % boardMap.length;
      setP2Pos(newPos);
      setCenterAction(boardActions[newPos % boardActions.length]);
      setStatus(`Jogador 2 tirou ${roll}`);
      setTurn(1);
    }

    setCenterPlace(place);
  }

  return (
    <div className="game-section active">
      <button className="back-btn" onClick={onBack}>← Voltar</button>
      <h2>♟️ Tabuleiro do Desejo</h2>

      <canvas
        ref={canvasRef}
        width={boardSize}
        height={boardSize}
      />

      <div className="status-text">{status}</div>

      <button onClick={rollDice}>Jogar Dado</button>
    </div>
  );
}

export default BoardGame;
