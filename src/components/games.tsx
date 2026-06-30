import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

export type GameProps = {
  onScoreReport?: (score: number) => void;
};

type Q = { code: string; options: string[]; answer: number };
const QUESTIONS: Q[] = [
  {
    code: `for (let i = 0; i < n; i++) {\n  console.log(i);\n}`,
    options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
    answer: 1,
  },
  {
    code: `for (let i = 0; i < n; i++)\n  for (let j = 0; j < n; j++)\n    sum += arr[i][j];`,
    options: ["O(n)", "O(n log n)", "O(n²)", "O(2^n)"],
    answer: 2,
  },
  {
    code: `function get(arr, i) {\n  return arr[i];\n}`,
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: 0,
  },
  {
    code: `// binary search\nwhile (lo <= hi) {\n  const m = (lo+hi)>>1;\n  if (a[m]===x) return m;\n  a[m]<x ? lo=m+1 : hi=m-1;\n}`,
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    answer: 2,
  },
  {
    code: `arr.sort((a,b)=>a-b);`,
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: 1,
  },
  {
    code: `function fib(n) {\n  if (n<2) return n;\n  return fib(n-1)+fib(n-2);\n}`,
    options: ["O(n)", "O(n²)", "O(2^n)", "O(log n)"],
    answer: 2,
  },
  {
    code: `for (let i=1; i<n; i*=2) {\n  doWork();\n}`,
    options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
    answer: 1,
  },
  {
    code: `for (let i=0;i<n;i++)\n  for (let j=i;j<n;j*=2)\n    work();`,
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: 1,
  },
];

export function BigOGame({ onScoreReport }: GameProps) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    if (done && onScoreReport) onScoreReport(score);
  }, [done, score, onScoreReport]);

  const q = QUESTIONS[i];

  const pick = (opt: number) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === q.answer) setScore((s) => s + 1);
    setTimeout(() => {
      if (i + 1 >= QUESTIONS.length) setDone(true);
      else {
        setI((x) => x + 1);
        setPicked(null);
      }
    }, 700);
  };

  const reset = () => {
    setI(0);
    setScore(0);
    setDone(false);
    setPicked(null);
  };

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <h4 className="font-display text-2xl">
          Score: <span className="text-gradient">{score}</span> / {QUESTIONS.length}
        </h4>
        <button onClick={reset} className="glass rounded-full px-6 py-2 hover-lift">
          Play again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>
          Question {i + 1} / {QUESTIONS.length}
        </span>
        <span>Score: {score}</span>
      </div>
      <pre className="glass overflow-x-auto p-4 text-sm font-mono">{q.code}</pre>
      <div className="grid grid-cols-2 gap-3">
        {q.options.map((o, idx) => {
          const isCorrect = picked !== null && idx === q.answer;
          const isWrong = picked === idx && idx !== q.answer;
          return (
            <motion.button
              key={o}
              onClick={() => pick(idx)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`glass rounded-xl px-4 py-3 font-mono text-sm transition-colors ${
                isCorrect ? "!bg-teal/30 !border-teal" : ""
              } ${isWrong ? "!bg-destructive/30 !border-destructive" : ""}`}
            >
              {o}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function ReflexGame({ onScoreReport }: GameProps) {
  const AREA = 480;
  const [state, setState] = useState<"idle" | "wait" | "go" | "result" | "early">("idle");
  const [time, setTime] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const startRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reportedRef = useRef(false);

  const start = () => {
    setState("wait");
    setTime(null);
    reportedRef.current = false;
    const delay = 1000 + Math.random() * 3000;
    timerRef.current = setTimeout(() => {
      startRef.current = performance.now();
      setState("go");
    }, delay);
  };

  const click = () => {
    if (state === "idle" || state === "result" || state === "early") return start();
    if (state === "wait") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setState("early");
      return;
    }
    if (state === "go") {
      const t = Math.round(performance.now() - startRef.current);
      setTime(t);
      setBest((b) => (b === null ? t : Math.min(b, t)));
      setState("result");
      if (onScoreReport && !reportedRef.current) {
        reportedRef.current = true;
        onScoreReport(t);
      }
    }
  };

  const clickRef = useRef(click);
  useEffect(() => { clickRef.current = click; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        clickRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const bg =
    state === "go"
      ? "bg-green-400 text-[#0b0f19]"
      : state === "wait"
      ? "bg-violet/30"
      : state === "early"
      ? "bg-destructive/50"
      : "bg-white/5";
  const label =
    state === "idle"
      ? "Click to start"
      : state === "wait"
      ? "Wait…"
      : state === "go"
      ? "CLICK!"
      : state === "early"
      ? "Too soon — click to retry"
      : `${time} ms — click to retry`;

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div
        className="flex justify-between text-sm font-medium text-muted-foreground"
        style={{ width: AREA, maxWidth: "100%" }}
      >
        <span>Last: <span className="text-foreground">{time !== null ? `${time} ms` : "—"}</span></span>
        <span>Best: <span className="text-foreground">{best !== null ? `${best} ms` : "—"}</span></span>
      </div>
      <button
        onClick={click}
        className={`grid place-items-center rounded-2xl border border-white/15 font-display text-3xl font-bold transition-colors ${bg}`}
        style={{ width: AREA, height: "auto", aspectRatio: "1 / 1", maxWidth: "100%" }}
      >
        {label}
      </button>
    </div>
  );
}

const MEMORY_SYMBOLS = ["{}", "<>", "O(n)", "git", "λ", "π", "&&", "=>"];

export function MemoryGame() {
  type Card = { id: number; symbol: string; flipped: boolean; matched: boolean };
  const buildDeck = (): Card[] => {
    const pairs = [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS]
      .map((s, i) => ({ id: i, symbol: s, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);
    return pairs;
  };
  const [deck, setDeck] = useState<Card[]>(buildDeck);
  const [picked, setPicked] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const won = deck.every((c) => c.matched);

  const flip = (id: number) => {
    if (picked.length === 2) return;
    const card = deck.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;
    const next = deck.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    setDeck(next);
    const newPicked = [...picked, id];
    setPicked(newPicked);
    if (newPicked.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = newPicked;
      const ca = next.find((c) => c.id === a)!;
      const cb = next.find((c) => c.id === b)!;
      setTimeout(() => {
        if (ca.symbol === cb.symbol) {
          setDeck((d) => d.map((c) => (c.id === a || c.id === b ? { ...c, matched: true } : c)));
        } else {
          setDeck((d) => d.map((c) => (c.id === a || c.id === b ? { ...c, flipped: false } : c)));
        }
        setPicked([]);
      }, 700);
    }
  };

  useEffect(() => {
    if (won) {
      import("canvas-confetti").then((m) =>
        m.default({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ["#5eead4", "#a78bfa", "#7c3aed"] }),
      );
    }
  }, [won]);

  const reset = () => {
    setDeck(buildDeck());
    setPicked([]);
    setMoves(0);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>Moves: {moves}</span>
        {won && <span className="text-amber font-bold">You won! 🎉</span>}
      </div>
      <div className="grid grid-cols-4 gap-3">
        {deck.map((c) => (
          <motion.button
            key={c.id}
            onClick={() => flip(c.id)}
            whileHover={{ scale: c.matched ? 1 : 1.05 }}
            className={`glass aspect-square rounded-xl font-mono text-lg transition-[opacity,background-color,transform] duration-300 ease-out ${
              c.matched ? "opacity-50" : ""
            }`}
            style={c.flipped || c.matched ? { background: "linear-gradient(135deg, rgba(94,234,212,0.25), rgba(167,139,250,0.25))" } : {}}
          >
            {c.flipped || c.matched ? c.symbol : "?"}
          </motion.button>
        ))}
      </div>
      <button onClick={reset} className="glass mx-auto rounded-full px-6 py-2 hover-lift">
        Reset
      </button>
    </div>
  );
}

export function SnakeGame({ onScoreReport }: GameProps) {
  const GRID = 20;
  const CELL = 24;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const overReported = useRef(false);
  const stateRef = useRef({
    snake: [{ x: 10, y: 10 }],
    dir: { x: 1, y: 0 },
    food: { x: 14, y: 10 },
    alive: true,
  });

  useEffect(() => {
    if (over && !overReported.current && onScoreReport) {
      overReported.current = true;
      onScoreReport(score);
    }
    if (!over) overReported.current = false;
  }, [over, score, onScoreReport]);

  const reset = useCallback(() => {
    stateRef.current = {
      snake: [{ x: 10, y: 10 }],
      dir: { x: 1, y: 0 },
      food: { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) },
      alive: true,
    };
    setScore(0);
    setOver(false);
  }, []);

  const setDir = (dx: number, dy: number) => {
    const cur = stateRef.current.dir;
    if (cur.x === -dx && cur.y === -dy) return; // can't reverse
    stateRef.current.dir = { x: dx, y: dy };
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === "ArrowUp") setDir(0, -1);
      else if (e.key === "ArrowDown") setDir(0, 1);
      else if (e.key === "ArrowLeft") setDir(-1, 0);
      else if (e.key === "ArrowRight") setDir(1, 0);
      else if (e.key === " " || e.key === "Enter") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reset]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const tick = setInterval(() => {
      const s = stateRef.current;
      if (!s.alive) return;
      const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
      if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID || s.snake.some((p) => p.x === head.x && p.y === head.y)) {
        s.alive = false;
        setOver(true);
        return;
      }
      s.snake.unshift(head);
      if (head.x === s.food.x && head.y === s.food.y) {
        setScore((sc) => sc + 1);
        s.food = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
      } else {
        s.snake.pop();
      }
      // draw
      ctx.clearRect(0, 0, GRID * CELL, GRID * CELL);
      // food
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(s.food.x * CELL + CELL / 2, s.food.y * CELL + CELL / 2, CELL / 2 - 2, 0, Math.PI * 2);
      ctx.fill();
      // snake
      s.snake.forEach((p, idx) => {
        ctx.fillStyle = idx === 0 ? "#f59e0b" : `rgba(245,158,11,${1 - idx / s.snake.length})`;
        ctx.fillRect(p.x * CELL + 1, p.y * CELL + 1, CELL - 2, CELL - 2);
      });
    }, 120);
    return () => clearInterval(tick);
  }, []);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div
        className="flex justify-between text-sm font-medium text-muted-foreground"
        style={{ width: GRID * CELL, maxWidth: "100%" }}
      >
        <span>Score: <span className="text-foreground">{score}</span></span>
        {over ? (
          <span className="text-destructive">Game over</span>
        ) : (
          <span className="text-muted-foreground">Arrow keys</span>
        )}
      </div>
      <canvas
        ref={canvasRef}
        width={GRID * CELL}
        height={GRID * CELL}
        className="rounded-2xl border border-border bg-black/5 dark:bg-black/20"
        style={{ width: GRID * CELL, height: "auto", aspectRatio: "1 / 1", maxWidth: "100%" }}
      />
      <div className="grid grid-cols-3 gap-2 mt-2 md:hidden">
        <div />
        <button onClick={() => setDir(0, -1)} className="glass rounded-xl p-3 flex items-center justify-center hover-lift active:scale-95 touch-manipulation" aria-label="Up"><ChevronUp className="w-6 h-6" /></button>
        <div />
        <button onClick={() => setDir(-1, 0)} className="glass rounded-xl p-3 flex items-center justify-center hover-lift active:scale-95 touch-manipulation" aria-label="Left"><ChevronLeft className="w-6 h-6" /></button>
        <button onClick={() => setDir(0, 1)} className="glass rounded-xl p-3 flex items-center justify-center hover-lift active:scale-95 touch-manipulation" aria-label="Down"><ChevronDown className="w-6 h-6" /></button>
        <button onClick={() => setDir(1, 0)} className="glass rounded-xl p-3 flex items-center justify-center hover-lift active:scale-95 touch-manipulation" aria-label="Right"><ChevronRight className="w-6 h-6" /></button>
      </div>
      <button
        onClick={reset}
        className="rounded-full bg-white/10 px-6 py-2 text-sm font-medium hover:bg-white/15"
      >
        {over ? "Restart" : "Reset"}
      </button>
    </div>
  );
}

export function TargetGame({ onScoreReport }: GameProps) {
  const AREA = 480;
  const [pos, setPos] = useState({ x: 43.75, y: 43.75 });
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [time, setTime] = useState(20);
  const [running, setRunning] = useState(false);
  const [played, setPlayed] = useState(false);
  const reportedRef = useRef(false);

  useEffect(() => {
    if (!running && played && onScoreReport && !reportedRef.current) {
      reportedRef.current = true;
      onScoreReport(score);
    }
    if (running) reportedRef.current = false;
  }, [running, played, score, onScoreReport]);

  const move = () => {
    setPos({
      x: Math.random() * 87.5,
      y: Math.random() * 87.5,
    });
  };

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setTime((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    const m = setInterval(move, 900);
    return () => {
      clearInterval(t);
      clearInterval(m);
    };
  }, [running]);

  const start = () => {
    setScore(0);
    setMisses(0);
    setTime(20);
    setRunning(true);
    setPlayed(true);
    move();
  };

  const startRefLatest = useRef(start);
  useEffect(() => { startRefLatest.current = start; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === " " || e.key === "Enter") && !running) {
        e.preventDefault();
        startRefLatest.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [running]);

  const hit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!running) return;
    setScore((s) => s + 1);
    move();
  };

  const miss = () => {
    if (!running) return;
    setMisses((m) => m + 1);
  };

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* Stat bar — normal flow, above canvas */}
      <div
        className="flex justify-between text-sm font-medium text-muted-foreground"
        style={{ width: AREA, maxWidth: "100%" }}
      >
        <span>Score: <span className="text-foreground">{score}</span></span>
        <span>Misses: <span className="text-foreground">{misses}</span></span>
        <span>Time: <span className="text-foreground">{time}s</span></span>
      </div>

      {/* Canvas — bordered play area */}
      <div
        onClick={miss}
        className="relative overflow-hidden rounded-xl border border-border bg-black/5 dark:bg-black/20"
        style={{ width: AREA, height: "auto", aspectRatio: "1 / 1", maxWidth: "100%" }}
      >
        {running && (
          <motion.button
            onClick={hit}
            animate={{ left: `${pos.x}%`, top: `${pos.y}%`, scale: [1, 1.15, 1] }}
            transition={{
              left: { type: "spring", stiffness: 220, damping: 18 },
              top: { type: "spring", stiffness: 220, damping: 18 },
              scale: { repeat: Infinity, duration: 1 },
            }}
            className="absolute rounded-full touch-manipulation"
            style={{
              width: "12.5%",
              height: "12.5%",
              background: "radial-gradient(circle, #fbbf24 0%, #f59e0b 70%, transparent 100%)",
              boxShadow: "0 0 30px rgba(245,158,11,0.6)",
            }}
            aria-label="target"
          />
        )}
        {!running && (
          <div className="absolute inset-0 grid place-items-center bg-white/30 dark:bg-black/30 px-6 text-center backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3">
              <p className="font-display text-xl font-bold">
                {played ? `Final: ${score} hits` : "Click the target as fast as you can"}
              </p>
              <button
                onClick={start}
                className="bg-gradient-accent rounded-full px-6 py-2 text-sm font-medium text-white shadow-lg transition-transform hover:-translate-y-0.5"
              >
                {played ? "Play again" : "Start"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

