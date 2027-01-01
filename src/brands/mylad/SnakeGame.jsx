// The snake game. The board is 20 by 20 squares
import { useEffect, useRef, useState } from "react";
import { snake as text } from "./text";

const SQUARES = 20;
const SIZE = 20; // pixels in each square
const SPEED = 110; // milliseconds between moves

const moves = {
  UP: { x: 0, y: -1, opposite: "DOWN", label: "↑" },
  LEFT: { x: -1, y: 0, opposite: "RIGHT", label: "←" },
  DOWN: { x: 0, y: 1, opposite: "UP", label: "↓" },
  RIGHT: { x: 1, y: 0, opposite: "LEFT", label: "→" },
};

const keys = {
  ArrowUp: "UP",
  KeyW: "UP",
  ArrowLeft: "LEFT",
  KeyA: "LEFT",
  ArrowDown: "DOWN",
  KeyS: "DOWN",
  ArrowRight: "RIGHT",
  KeyD: "RIGHT",
};

const newGame = () => ({
  snake: [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ],
  direction: "RIGHT", // the way it last moved
  next: "RIGHT", // the way it will move next
  apple: { x: 5, y: 5 },
  score: 0,
  started: false, // it waits for the first turn
  over: false,
});

const isOn = (snake, square) =>
  snake.some((part) => part.x === square.x && part.y === square.y);

function placeApple(snake) {
  const random = () => Math.floor(Math.random() * SQUARES);
  let apple;
  do {
    apple = { x: random(), y: random() };
  } while (isOn(snake, apple));
  return apple;
}

// Moves the snake one square
function move(game) {
  const { x, y } = moves[game.next];
  const head = { x: game.snake[0].x + x, y: game.snake[0].y + y };
  const hitWall = head.x < 0 || head.y < 0 || head.x >= SQUARES || head.y >= SQUARES;
  if (hitWall || isOn(game.snake, head)) return { ...game, over: true };

  const ate = head.x === game.apple.x && head.y === game.apple.y;
  const snake = [head, ...(ate ? game.snake : game.snake.slice(0, -1))];
  return {
    ...game,
    snake,
    direction: game.next,
    apple: ate ? placeApple(snake) : game.apple,
    score: game.score + (ate ? 10 : 0),
  };
}

function draw(canvas, { snake, apple }) {
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#111111";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff0000";
  ctx.beginPath();
  ctx.arc((apple.x + 0.5) * SIZE, (apple.y + 0.5) * SIZE, SIZE / 2 - 2, 0, 2 * Math.PI);
  ctx.fill();

  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#ffff00" : "#00ffff";
    ctx.fillRect(part.x * SIZE + 1, part.y * SIZE + 1, SIZE - 2, SIZE - 2);
  });
}

export default function SnakeGame() {
  const canvas = useRef(null);
  const [game, setGame] = useState(newGame);
  const [paused, setPaused] = useState(false);
  const [highScore, setHighScore] = useState(
    () => Number(localStorage.getItem("mylad_snake_highscore")) || 0,
  );

  // The snake can't turn straight back on itself
  const turn = (next) =>
    setGame((game) =>
      moves[next].opposite === game.direction ? game : { ...game, next, started: true },
    );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!keys[e.code]) return;
      e.preventDefault(); // stops the arrow keys scrolling the page
      turn(keys[e.code]);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!game.started || game.over || paused) return;
    const timer = setInterval(() => setGame(move), SPEED);
    return () => clearInterval(timer);
  }, [game.started, game.over, paused]);

  useEffect(() => draw(canvas.current, game), [game]);

  useEffect(() => {
    if (game.score <= highScore) return;
    setHighScore(game.score);
    localStorage.setItem("mylad_snake_highscore", game.score);
  }, [game.score, highScore]);

  const restart = () => {
    setGame(newGame());
    setPaused(false);
  };

  return (
    <>
      <h1>{text.title}</h1>
      <div className="snake-score">
        <span>SCORE: {game.score}</span>
        <span>HIGH SCORE: {highScore}</span>
      </div>

      <div className="snake">
        <canvas ref={canvas} width={SQUARES * SIZE} height={SQUARES * SIZE} />
        {game.over && (
          <div className="snake-over">
            GAME OVER
            <button type="button" onClick={restart}>
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      <div className="snake-arrows">
        {Object.entries(moves).map(([name, { label }]) => (
          <button key={name} type="button" aria-label={name} onClick={() => turn(name)}>
            {label}
          </button>
        ))}
      </div>

      <button type="button" onClick={() => setPaused(!paused)}>
        {paused ? "RESUME" : "PAUSE"}
      </button>{" "}
      <button type="button" onClick={restart}>
        RESET
      </button>
      <p>{text.help}</p>
    </>
  );
}
