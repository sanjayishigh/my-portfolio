import { a as __toESM } from "../_runtime.mjs";
import { $ as performance_default, Q as init_performance } from "../_libs/@monogrid/gainmap-js+[...].mjs";
import { a as Text, i as MeshTransmissionMaterial, l as require_jsx_runtime, n as Float, o as Canvas, r as RoundedBox, s as useFrame, t as Environment, u as require_react } from "../_libs/@react-three/drei+[...].mjs";
import { a as AnimatePresence, i as motion, n as useTransform, r as useMotionValue, t as useSpring } from "../_libs/framer-motion.mjs";
import { a as GraduationCap, c as ExternalLink, d as Sparkles, i as Mail, l as Award, n as Moon, o as Github, r as MapPin, s as FileText, t as Sun, u as ArrowRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/games-BpG_ifnv.js
init_performance();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReflexGame({ onScoreReport }) {
	const AREA = 480;
	const [state, setState] = (0, import_react.useState)("idle");
	const [time, setTime] = (0, import_react.useState)(null);
	const [best, setBest] = (0, import_react.useState)(null);
	const startRef = (0, import_react.useRef)(0);
	const timerRef = (0, import_react.useRef)(null);
	const reportedRef = (0, import_react.useRef)(false);
	const start = () => {
		setState("wait");
		setTime(null);
		reportedRef.current = false;
		const delay = 1e3 + Math.random() * 3e3;
		timerRef.current = setTimeout(() => {
			startRef.current = performance_default.now();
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
			const t = Math.round(performance_default.now() - startRef.current);
			setTime(t);
			setBest((b) => b === null ? t : Math.min(b, t));
			setState("result");
			if (onScoreReport && !reportedRef.current) {
				reportedRef.current = true;
				onScoreReport(t);
			}
		}
	};
	(0, import_react.useEffect)(() => () => {
		if (timerRef.current) clearTimeout(timerRef.current);
	}, []);
	const bg = state === "go" ? "bg-teal text-[#0b0f19]" : state === "wait" ? "bg-violet/30" : state === "early" ? "bg-destructive/50" : "bg-white/5";
	const label = state === "idle" ? "Click to start" : state === "wait" ? "Wait…" : state === "go" ? "CLICK!" : state === "early" ? "Too soon — click to retry" : `${time} ms — click to retry`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-full flex-col items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-sm font-medium text-muted-foreground",
			style: {
				width: AREA,
				maxWidth: "100%"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Last: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-foreground",
				children: time !== null ? `${time} ms` : "—"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Best: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-foreground",
				children: best !== null ? `${best} ms` : "—"
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: click,
			className: `grid place-items-center rounded-2xl border border-white/15 font-display text-3xl font-bold transition-colors ${bg}`,
			style: {
				width: AREA,
				height: AREA,
				maxWidth: "100%"
			},
			children: label
		})]
	});
}
function SnakeGame({ onScoreReport }) {
	const GRID = 20;
	const CELL = 24;
	const canvasRef = (0, import_react.useRef)(null);
	const [score, setScore] = (0, import_react.useState)(0);
	const [over, setOver] = (0, import_react.useState)(false);
	const overReported = (0, import_react.useRef)(false);
	const stateRef = (0, import_react.useRef)({
		snake: [{
			x: 10,
			y: 10
		}],
		dir: {
			x: 1,
			y: 0
		},
		food: {
			x: 14,
			y: 10
		},
		alive: true
	});
	(0, import_react.useEffect)(() => {
		if (over && !overReported.current && onScoreReport) {
			overReported.current = true;
			onScoreReport(score);
		}
		if (!over) overReported.current = false;
	}, [
		over,
		score,
		onScoreReport
	]);
	const reset = () => {
		stateRef.current = {
			snake: [{
				x: 10,
				y: 10
			}],
			dir: {
				x: 1,
				y: 0
			},
			food: {
				x: Math.floor(Math.random() * GRID),
				y: Math.floor(Math.random() * GRID)
			},
			alive: true
		};
		setScore(0);
		setOver(false);
	};
	const setDir = (dx, dy) => {
		const cur = stateRef.current.dir;
		if (cur.x === -dx && cur.y === -dy) return;
		stateRef.current.dir = {
			x: dx,
			y: dy
		};
	};
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.key === "ArrowUp") setDir(0, -1);
			else if (e.key === "ArrowDown") setDir(0, 1);
			else if (e.key === "ArrowLeft") setDir(-1, 0);
			else if (e.key === "ArrowRight") setDir(1, 0);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	(0, import_react.useEffect)(() => {
		const ctx = canvasRef.current?.getContext("2d");
		if (!ctx) return;
		const tick = setInterval(() => {
			const s = stateRef.current;
			if (!s.alive) return;
			const head = {
				x: s.snake[0].x + s.dir.x,
				y: s.snake[0].y + s.dir.y
			};
			if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID || s.snake.some((p) => p.x === head.x && p.y === head.y)) {
				s.alive = false;
				setOver(true);
				return;
			}
			s.snake.unshift(head);
			if (head.x === s.food.x && head.y === s.food.y) {
				setScore((sc) => sc + 1);
				s.food = {
					x: Math.floor(Math.random() * GRID),
					y: Math.floor(Math.random() * GRID)
				};
			} else s.snake.pop();
			ctx.fillStyle = "rgba(11,15,25,0.4)";
			ctx.fillRect(0, 0, GRID * CELL, GRID * CELL);
			const g = ctx.createRadialGradient(s.food.x * CELL + CELL / 2, s.food.y * CELL + CELL / 2, 2, s.food.x * CELL + CELL / 2, s.food.y * CELL + CELL / 2, CELL / 2);
			g.addColorStop(0, "#fbbf24");
			g.addColorStop(1, "#f59e0b");
			ctx.fillStyle = g;
			ctx.beginPath();
			ctx.arc(s.food.x * CELL + CELL / 2, s.food.y * CELL + CELL / 2, CELL / 2 - 2, 0, Math.PI * 2);
			ctx.fill();
			s.snake.forEach((p, idx) => {
				ctx.fillStyle = idx === 0 ? "#f59e0b" : `rgba(245,158,11,${1 - idx / s.snake.length})`;
				ctx.fillRect(p.x * CELL + 1, p.y * CELL + 1, CELL - 2, CELL - 2);
			});
		}, 120);
		return () => clearInterval(tick);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-full flex-col items-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-sm font-medium text-muted-foreground",
				style: {
					width: GRID * CELL,
					maxWidth: "100%"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Score: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-foreground",
					children: score
				})] }), over ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-destructive",
					children: "Game over"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: "Arrow keys"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				width: GRID * CELL,
				height: GRID * CELL,
				className: "rounded-2xl border border-white/15 bg-black/20",
				style: {
					width: GRID * CELL,
					height: GRID * CELL,
					maxWidth: "100%"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: reset,
				className: "rounded-full bg-white/10 px-6 py-2 text-sm font-medium hover:bg-white/15",
				children: over ? "Restart" : "Reset"
			})
		]
	});
}
function TargetGame({ onScoreReport }) {
	const AREA = 480;
	const SIZE = 60;
	const [pos, setPos] = (0, import_react.useState)({
		x: AREA / 2 - SIZE / 2,
		y: AREA / 2 - SIZE / 2
	});
	const [score, setScore] = (0, import_react.useState)(0);
	const [misses, setMisses] = (0, import_react.useState)(0);
	const [time, setTime] = (0, import_react.useState)(20);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [played, setPlayed] = (0, import_react.useState)(false);
	const reportedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!running && played && onScoreReport && !reportedRef.current) {
			reportedRef.current = true;
			onScoreReport(score);
		}
		if (running) reportedRef.current = false;
	}, [
		running,
		played,
		score,
		onScoreReport
	]);
	const move = () => {
		setPos({
			x: Math.random() * (AREA - SIZE),
			y: Math.random() * (AREA - SIZE)
		});
	};
	(0, import_react.useEffect)(() => {
		if (!running) return;
		const t = setInterval(() => {
			setTime((s) => {
				if (s <= 1) {
					setRunning(false);
					return 0;
				}
				return s - 1;
			});
		}, 1e3);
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
	const hit = (e) => {
		e.stopPropagation();
		if (!running) return;
		setScore((s) => s + 1);
		move();
	};
	const miss = () => {
		if (!running) return;
		setMisses((m) => m + 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-full flex-col items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-sm font-medium text-muted-foreground",
			style: {
				width: AREA,
				maxWidth: "100%"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Score: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-foreground",
					children: score
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Misses: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-foreground",
					children: misses
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Time: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-foreground",
					children: [time, "s"]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: miss,
			className: "relative overflow-hidden rounded-xl border border-white/15 bg-black/20",
			style: {
				width: AREA,
				height: AREA,
				maxWidth: "100%"
			},
			children: [running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
				onClick: hit,
				animate: {
					left: pos.x,
					top: pos.y,
					scale: [
						1,
						1.15,
						1
					]
				},
				transition: {
					left: {
						type: "spring",
						stiffness: 220,
						damping: 18
					},
					top: {
						type: "spring",
						stiffness: 220,
						damping: 18
					},
					scale: {
						repeat: Infinity,
						duration: 1
					}
				},
				className: "absolute rounded-full",
				style: {
					width: SIZE,
					height: SIZE,
					background: "radial-gradient(circle, #fbbf24 0%, #f59e0b 70%, transparent 100%)",
					boxShadow: "0 0 30px rgba(245,158,11,0.6)"
				},
				"aria-label": "target"
			}), !running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 grid place-items-center bg-black/30 px-6 text-center backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-bold",
						children: played ? `Final: ${score} hits` : "Click the target as fast as you can"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: start,
						className: "bg-gradient-accent rounded-full px-6 py-2 text-sm font-medium text-white shadow-lg transition-transform hover:-translate-y-0.5",
						children: played ? "Play again" : "Start"
					})]
				})
			})]
		})]
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BuUBKHL-.js
init_performance();
var ThemeContext = (0, import_react.createContext)({
	theme: "dark",
	toggle: () => {}
});
function ThemeProvider({ children }) {
	const [theme, setTheme] = (0, import_react.useState)("dark");
	(0, import_react.useEffect)(() => {
		const initial = (typeof window !== "undefined" && localStorage.getItem("theme")) === "light" ? "light" : "dark";
		setTheme(initial);
		document.documentElement.classList.toggle("dark", initial === "dark");
	}, []);
	const toggle = () => {
		setTheme((prev) => {
			const next = prev === "dark" ? "light" : "dark";
			document.documentElement.classList.toggle("dark", next === "dark");
			try {
				localStorage.setItem("theme", next);
			} catch {}
			return next;
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			toggle
		},
		children
	});
}
var useTheme = () => (0, import_react.useContext)(ThemeContext);
function ThemeToggle() {
	const { theme, toggle } = useTheme();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		onClick: toggle,
		"aria-label": "Toggle theme",
		className: "glass relative grid h-10 w-10 place-items-center overflow-hidden rounded-full transition-transform hover:scale-110",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			mode: "wait",
			initial: false,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				initial: {
					y: -20,
					opacity: 0,
					rotate: -90
				},
				animate: {
					y: 0,
					opacity: 1,
					rotate: 0
				},
				exit: {
					y: 20,
					opacity: 0,
					rotate: 90
				},
				transition: {
					duration: .3,
					ease: "easeOut"
				},
				className: "absolute",
				children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-5 w-5 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-5 w-5 text-primary" })
			}, theme)
		})
	});
}
var SHARD_POINTS = "10,1 17,5 19,11 13,18 5,16 2,8";
var SIZE = 30;
function CursorBuddy() {
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	const [hovering, setHovering] = (0, import_react.useState)(false);
	const [isDark, setIsDark] = (0, import_react.useState)(true);
	const x = useMotionValue(-100);
	const y = useMotionValue(-100);
	const sx = useSpring(x, {
		stiffness: 150,
		damping: 15,
		mass: .5
	});
	const sy = useSpring(y, {
		stiffness: 150,
		damping: 15,
		mass: .5
	});
	const t = useMotionValue(0);
	const rotate = useTransform(t, (v) => Math.sin(v) * 12);
	(0, import_react.useEffect)(() => {
		const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
		const coarse = window.matchMedia("(pointer: coarse)").matches;
		if (!fine || coarse) return;
		setEnabled(true);
		document.body.classList.add("cursor-buddy-active");
		const readTheme = () => setIsDark(document.documentElement.classList.contains("dark"));
		readTheme();
		const mo = new MutationObserver(readTheme);
		mo.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"]
		});
		const onMove = (e) => {
			x.set(e.clientX);
			y.set(e.clientY);
			const tgt = e.target;
			setHovering(!!tgt?.closest("a, button, [data-cursor='hover']"));
		};
		window.addEventListener("mousemove", onMove);
		let raf = 0;
		const start = performance_default.now();
		const loop = (now) => {
			t.set((now - start) / 1e3 * 1.2);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => {
			window.removeEventListener("mousemove", onMove);
			cancelAnimationFrame(raf);
			mo.disconnect();
			document.body.classList.remove("cursor-buddy-active");
		};
	}, [
		x,
		y,
		t
	]);
	if (!enabled) return null;
	const fill = isDark ? "rgba(255,255,255,0.15)" : "rgba(30,30,40,0.25)";
	const stroke = isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.35)";
	const specBase = isDark ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.85)";
	const specHover = isDark ? "rgba(255,255,255,1)" : "rgba(255,255,255,1)";
	const drop = isDark ? "drop-shadow(0 2px 8px rgba(0,0,0,0.4))" : "drop-shadow(0 2px 8px rgba(0,0,0,0.2))";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		style: {
			x: sx,
			y: sy,
			rotate,
			filter: drop
		},
		className: "pointer-events-none fixed left-0 top-0 z-[9999]",
		animate: { scale: hovering ? 1.3 : 1 },
		transition: {
			type: "spring",
			stiffness: 200,
			damping: 18
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: SIZE,
			height: SIZE,
			viewBox: "0 0 21 20",
			className: "-translate-x-1/2 -translate-y-1/2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: SHARD_POINTS,
				fill,
				stroke,
				strokeWidth: "1",
				strokeLinejoin: "miter"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "10.5",
				y1: "1.5",
				x2: "17",
				y2: "5",
				stroke: hovering ? specHover : specBase,
				strokeWidth: "1.2",
				strokeLinecap: "round"
			})]
		})
	});
}
/** Floating code symbol made of refractive glass */
function GlassSymbol({ char, position, rotation = [
	0,
	0,
	0
], scale = 1, color = "#5eead4", speed = 1 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Float, {
		speed: 1.2 * speed,
		rotationIntensity: .5,
		floatIntensity: .6,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			position,
			rotation,
			scale,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
				fontSize: 1,
				anchorX: "center",
				anchorY: "middle",
				font: "https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxjPVmUsaaDhw.woff",
				children: [char, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeshTransmissionMaterial, {
					samples: 4,
					resolution: 128,
					transmission: 1,
					thickness: .35,
					roughness: .08,
					ior: 1.45,
					chromaticAberration: .04,
					anisotropy: .25,
					distortion: .1,
					attenuationDistance: 2,
					attenuationColor: color,
					color: "#ffffff"
				})]
			})
		})
	});
}
function CodeScene({ mouse }) {
	const group = (0, import_react.useRef)(null);
	const screenMat = (0, import_react.useRef)(null);
	useFrame((_, delta) => {
		if (!group.current) return;
		group.current.rotation.y += delta * .1;
		const targetX = mouse.y * .22;
		const targetY = group.current.rotation.y + mouse.x * .002;
		group.current.rotation.x += (targetX - group.current.rotation.x) * .05;
		group.current.rotation.y += (targetY - group.current.rotation.y) * .04;
		if (screenMat.current) {
			const t = performance_default.now() * .001;
			screenMat.current.emissiveIntensity = .45 + Math.sin(t * 1.6) * .12;
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: group,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Float, {
				speed: 1,
				rotationIntensity: .15,
				floatIntensity: .4,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
					rotation: [
						0,
						-.2,
						0
					],
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
							args: [
								2.6,
								1.7,
								.12
							],
							radius: .08,
							smoothness: 4,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeshTransmissionMaterial, {
								samples: 6,
								resolution: 256,
								transmission: 1,
								thickness: .4,
								roughness: .08,
								ior: 1.45,
								chromaticAberration: .03,
								anisotropy: .2,
								distortion: .05,
								attenuationDistance: 3,
								attenuationColor: "#e8fffa",
								color: "#ffffff"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								0,
								0,
								.07
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [2.35, 1.45] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
								ref: screenMat,
								color: "#0a1520",
								emissive: "#5eead4",
								emissiveIntensity: .45,
								roughness: .5,
								metalness: .05
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								-1.1,
								.65,
								.08
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.045, 24] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: "#ff6b6b" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								-.98,
								.65,
								.08
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.045, 24] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: "#ffd166" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								-.86,
								.65,
								.08
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.045, 24] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: "#5eead4" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
							position: [
								-1.05,
								.35,
								.08
							],
							fontSize: .11,
							anchorX: "left",
							anchorY: "middle",
							color: "#a78bfa",
							children: ["const dev = ", "{"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
							position: [
								-.9,
								.18,
								.08
							],
							fontSize: .11,
							anchorX: "left",
							anchorY: "middle",
							color: "#5eead4",
							children: "name: \"Sanjay\","
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
							position: [
								-.9,
								.02,
								.08
							],
							fontSize: .11,
							anchorX: "left",
							anchorY: "middle",
							color: "#5eead4",
							children: "stack: [\"ML\", \"Web\"],"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
							position: [
								-.9,
								-.14,
								.08
							],
							fontSize: .11,
							anchorX: "left",
							anchorY: "middle",
							color: "#fbbf77",
							children: "ship: () => build(),"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
							position: [
								-1.05,
								-.3,
								.08
							],
							fontSize: .11,
							anchorX: "left",
							anchorY: "middle",
							color: "#a78bfa",
							children: ["}", ";"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
							position: [
								-1.05,
								-.5,
								.08
							],
							fontSize: .11,
							anchorX: "left",
							anchorY: "middle",
							color: "#94a3b8",
							children: ["> ", "_"]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassSymbol, {
				char: "{ }",
				position: [
					-2.2,
					1.1,
					.6
				],
				scale: .55,
				color: "#a78bfa",
				speed: .9
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassSymbol, {
				char: "</>",
				position: [
					2.1,
					.9,
					.4
				],
				scale: .5,
				color: "#5eead4",
				speed: 1.1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassSymbol, {
				char: ";",
				position: [
					2.3,
					-.9,
					.8
				],
				scale: .7,
				color: "#fbbf77",
				speed: 1.2
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassSymbol, {
				char: "( )",
				position: [
					-2,
					-1,
					.5
				],
				scale: .55,
				color: "#5eead4",
				speed: 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassSymbol, {
				char: "=>",
				position: [
					.2,
					1.7,
					-.4
				],
				scale: .5,
				color: "#a78bfa",
				speed: .8
			})
		]
	});
}
function Hero3D() {
	const [mouse, setMouse] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [enabled, setEnabled] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(max-width: 640px)").matches) setEnabled(false);
	}, []);
	const onMove = (e) => {
		const r = e.currentTarget.getBoundingClientRect();
		setMouse({
			x: (e.clientX - r.left) / r.width * 2 - 1,
			y: -((e.clientY - r.top) / r.height * 2 - 1)
		});
	};
	if (!enabled) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative h-full w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 m-auto h-48 w-48 rounded-full",
			style: {
				background: "radial-gradient(circle, #5eead4 0%, #a78bfa 60%, transparent 100%)",
				filter: "blur(20px)",
				opacity: .7
			}
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative h-full w-full",
		onMouseMove: onMove,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
			camera: {
				position: [
					0,
					.4,
					4.2
				],
				fov: 42
			},
			dpr: [1, 2],
			gl: {
				antialias: true,
				alpha: true
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .6 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						4,
						5,
						3
					],
					intensity: 1.4,
					color: "#ffffff"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						-3,
						2,
						-2
					],
					intensity: .7,
					color: "#a78bfa"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
					position: [
						0,
						1.5,
						1
					],
					intensity: 1,
					color: "#5eead4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
					fallback: null,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Environment, {
						preset: "city",
						background: false
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeScene, { mouse })]
				})
			]
		})
	});
}
function Reveal({ children, delay = 0, y = 24, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-80px"
		},
		transition: {
			duration: .7,
			delay,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className,
		children
	});
}
var dark_default = "/assets/dark-CXVcxc1k.png";
var light_default = "/assets/light-CNnc9qkV.png";
function ParallaxBackground() {
	const { theme } = useTheme();
	const src = theme === "dark" ? dark_default : light_default;
	const overlay = theme === "dark" ? "rgba(8,11,20,0.62)" : "rgba(245,243,255,0.5)";
	const [loaded, setLoaded] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLoaded(false);
		const img = new Image();
		img.src = src;
		img.onload = () => setLoaded(true);
	}, [src]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		"aria-hidden": true,
		style: {
			position: "absolute",
			width: 0,
			height: 0,
			pointerEvents: "none"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("filter", {
			id: "liquid-glass-distort",
			x: "-20%",
			y: "-20%",
			width: "140%",
			height: "140%",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feTurbulence", {
					type: "fractalNoise",
					baseFrequency: "0.008 0.012",
					numOctaves: 2,
					seed: 7,
					result: "noise"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDisplacementMap", {
					in: "SourceGraphic",
					in2: "noise",
					scale: 18,
					xChannelSelector: "R",
					yChannelSelector: "G"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feGaussianBlur", { stdDeviation: "0.5" })
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				style: {
					background: theme === "dark" ? "linear-gradient(135deg,#0b0f19,#151b2e 50%,#1a1530)" : "linear-gradient(135deg,#f5f3ff,#eef2ff 50%,#ffffff)",
					filter: "blur(40px)"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: "",
				loading: "lazy",
				decoding: "async",
				style: {
					position: "absolute",
					inset: 0,
					width: "100%",
					height: "100%",
					objectFit: "cover",
					objectPosition: "center",
					opacity: loaded ? 1 : 0,
					transition: "opacity 0.8s ease"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				style: { background: overlay }
			})
		]
	})] });
}
var gmail_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%20width='48px'%20height='48px'%3e%3cpath%20fill='%234caf50'%20d='M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z'/%3e%3cpath%20fill='%231e88e5'%20d='M3,16.2l3.614,1.71L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z'/%3e%3cpolygon%20fill='%23e53935'%20points='35,11.2%2024,19.45%2013,11.2%2012,17%2013,23.7%2024,31.95%2035,23.7%2036,17'/%3e%3cpath%20fill='%23c62828'%20d='M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z'/%3e%3cpath%20fill='%23fbc02d'%20d='M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0%20C43.076,8,45,9.924,45,12.298z'/%3e%3c/svg%3e";
var linkedin_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%20width='48px'%20height='48px'%3e%3cpath%20fill='%230288D1'%20d='M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5V37z'/%3e%3cpath%20fill='%23FFF'%20d='M12%2019H17V36H12zM14.485%2017h-.028C12.965%2017%2012%2015.888%2012%2014.499%2012%2013.08%2012.995%2012%2014.514%2012c1.521%200%202.458%201.08%202.486%202.499C17%2015.887%2016.035%2017%2014.485%2017zM36%2036h-5v-9.099c0-2.198-1.225-3.698-3.192-3.698-1.501%200-2.313%201.012-2.707%201.99C24.957%2025.543%2025%2026.511%2025%2027v9h-5V19h5v2.616C25.721%2020.5%2026.85%2019%2029.738%2019c3.578%200%206.261%202.25%206.261%207.274L36%2036%2036%2036z'/%3e%3c/svg%3e";
var github_default = "data:image/svg+xml,%3c?xml%20version='1.0'?%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2050%2050'%20width='50px'%20height='50px'%3e%3cpath%20d='M17.791,46.836C18.502,46.53,19,45.823,19,45v-5.4c0-0.197,0.016-0.402,0.041-0.61C19.027,38.994,19.014,38.997,19,39%20c0,0-3,0-3.6,0c-1.5,0-2.8-0.6-3.4-1.8c-0.7-1.3-1-3.5-2.8-4.7C8.9,32.3,9.1,32,9.7,32c0.6,0.1,1.9,0.9,2.7,2c0.9,1.1,1.8,2,3.4,2%20c2.487,0,3.82-0.125,4.622-0.555C21.356,34.056,22.649,33,24,33v-0.025c-5.668-0.182-9.289-2.066-10.975-4.975%20c-3.665,0.042-6.856,0.405-8.677,0.707c-0.058-0.327-0.108-0.656-0.151-0.987c1.797-0.296,4.843-0.647,8.345-0.714%20c-0.112-0.276-0.209-0.559-0.291-0.849c-3.511-0.178-6.541-0.039-8.187,0.097c-0.02-0.332-0.047-0.663-0.051-0.999%20c1.649-0.135,4.597-0.27,8.018-0.111c-0.079-0.5-0.13-1.011-0.13-1.543c0-1.7,0.6-3.5,1.7-5c-0.5-1.7-1.2-5.3,0.2-6.6%20c2.7,0,4.6,1.3,5.5,2.1C21,13.4,22.9,13,25,13s4,0.4,5.6,1.1c0.9-0.8,2.8-2.1,5.5-2.1c1.5,1.4,0.7,5,0.2,6.6c1.1,1.5,1.7,3.2,1.6,5%20c0,0.484-0.045,0.951-0.11,1.409c3.499-0.172,6.527-0.034,8.204,0.102c-0.002,0.337-0.033,0.666-0.051,0.999%20c-1.671-0.138-4.775-0.28-8.359-0.089c-0.089,0.336-0.197,0.663-0.325,0.98c3.546,0.046,6.665,0.389,8.548,0.689%20c-0.043,0.332-0.093,0.661-0.151,0.987c-1.912-0.306-5.171-0.664-8.879-0.682C35.112,30.873,31.557,32.75,26,32.969V33%20c2.6,0,5,3.9,5,6.6V45c0,0.823,0.498,1.53,1.209,1.836C41.37,43.804,48,35.164,48,25C48,12.318,37.683,2,25,2S2,12.318,2,25%20C2,35.164,8.63,43.804,17.791,46.836z'/%3e%3c/svg%3e";
function GmailIcon({ className = "h-6 w-6" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: gmail_default,
		alt: "Gmail",
		className,
		"aria-hidden": "true"
	});
}
function LinkedInIcon({ className = "h-6 w-6" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: linkedin_default,
		alt: "LinkedIn",
		className,
		"aria-hidden": "true"
	});
}
function GitHubIcon({ className = "h-6 w-6" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: github_default,
		alt: "GitHub",
		className,
		"aria-hidden": "true"
	});
}
var sanjay_default = "/assets/sanjay-8ZooQ1Ez.jpeg";
var RESUME_URL = "/resume.pdf";
var EDUCATION = [
	{
		school: "RV College of Engineering",
		degree: "BE, Electronics and Telecommunication",
		detail: "CGPA 8.59",
		when: "Aug 2023 — Present",
		where: "Bengaluru, India"
	},
	{
		school: "Government PU College",
		degree: "Class XII",
		detail: "89%",
		when: "July 2022",
		where: "Sagar, India"
	},
	{
		school: "St. Joseph's High School",
		degree: "Class X",
		detail: "96.8%",
		when: "Aug 2020",
		where: "Sagar, India"
	}
];
var CERTIFICATES = [
	{
		name: "Supervised Machine Learning: Regression and Classification",
		issuer: "DeepLearning.AI",
		date: "Dec 2025",
		url: "https://drive.google.com/file/d/1hR2Ugniw5JXmCBHIHxauIGqjQskIwBWh/view"
	},
	{
		name: "Advanced Learning Algorithms",
		issuer: "DeepLearning.AI",
		date: "Jan 2026",
		url: "https://drive.google.com/file/d/1JJL-q3qxDZ0Kj0FfeuCPzIp1r9--gEX8/view"
	},
	{
		name: "Unsupervised Learning, Recommenders, Reinforcement Learning",
		issuer: "DeepLearning.AI",
		date: "Mar 2026",
		url: "https://drive.google.com/file/d/1T4f5ofqFumkupjoUALiILPOHaqRRvk8c/view"
	}
];
var SKILL_GROUPS = [
	{
		title: "Languages",
		items: [
			"Python",
			"Java",
			"SQL",
			"PostgreSQL",
			"SQLite"
		]
	},
	{
		title: "Web & Backend",
		items: [
			"React",
			"REST APIs",
			"Flask",
			"HTML",
			"CSS",
			"Git"
		]
	},
	{
		title: "AI / ML & Tools",
		items: [
			"PyTorch",
			"TensorFlow",
			"Scikit-learn",
			"Pandas",
			"NumPy"
		]
	},
	{
		title: "Data Science",
		items: [
			"Matplotlib",
			"Seaborn",
			"Jupyter"
		]
	},
	{
		title: "Core CS",
		items: [
			"DSA",
			"OOP",
			"DBMS",
			"Operating Systems",
			"Computer Networks"
		]
	}
];
var PROJECTS = [
	{
		title: "Automated Speech Recognition for Dysarthria",
		desc: "Built a 16,000-sample synthetic dysarthric speech dataset with XTTS-v2 and noise augmentation, then fine-tuned Whisper-Base via LoRA — halving WER from 32.15% to 16.1% on TORGO with LLM semantic correction.",
		stack: [
			"Python",
			"PyTorch",
			"Whisper",
			"LoRA",
			"XTTS-v2",
			"LLM"
		],
		repo: "https://www.kaggle.com/code/iamsus/finetune-testing-final",
		repoLabel: "Kaggle",
		live: "https://dysarthic-speech.vercel.app/"
	},
	{
		title: "ML-Based Beamforming Optimization using CSI",
		desc: "CNN-based system predicting optimal beam index directly from CSI data, with separate models per base station hitting 95%+ top-1 accuracy, plus a Flask interface comparing beam selection across stations.",
		stack: [
			"Python",
			"CNN",
			"DeepMIMO",
			"Flask"
		],
		repo: "https://github.com/sanjayishigh/ML-Based-Beamforming-Prediction",
		repoLabel: "GitHub",
		live: "https://ml-based-beamforming-prediction.vercel.app/"
	},
	{
		title: "Power Grid Anomaly Detection & Attack Prediction",
		desc: "Random Forest and Isolation Forest for physical anomaly detection on grid sensor data, an LSTM for cyber attack detection on network traffic, plus a dashboard visualizing anomaly alerts and prediction scores.",
		stack: [
			"Python",
			"Random Forest",
			"Isolation Forest",
			"LSTM",
			"Flask"
		],
		repo: "https://github.com/sanjayishigh/PowerGrid-Anomaly-Detection-and-Prediction",
		repoLabel: "GitHub",
		live: "https://power-grid-anomaly-detection-sanjay.vercel.app/"
	},
	{
		title: "Predictive Process Management & Scheduler",
		desc: "Synthetic CPU/IO/mixed workload dataset feeding an LSTM that predicts remaining CPU burst time, integrated into a PPO-based RL scheduler that outperformed FCFS, Round Robin, and SJF.",
		stack: [
			"Python",
			"Flask",
			"JavaScript",
			"Machine Learning"
		],
		repo: "https://github.com/sanjayishigh/Predictive-Process-Management-Scheduling-Visualizer",
		repoLabel: "GitHub",
		live: "https://predictive-process-management.vercel.app/"
	}
];
function NavLink({ href, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className: "text-sm font-semibold text-foreground/85 transition-colors hover:text-foreground",
		children
	});
}
function GlassButton({ children, href, variant = "default", ...rest }) {
	const cls = variant === "primary" ? "liquid glass text-foreground" : "glass";
	const style = variant === "primary" ? {
		background: "linear-gradient(135deg, #F59E0B, #FBBF24)",
		color: "#1f1300"
	} : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		target: href?.startsWith("http") ? "_blank" : void 0,
		rel: "noreferrer",
		style,
		className: `hover-lift group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ${cls}`,
		...rest,
		children
	});
}
function SectionHeading({ eyebrow, title, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-10 flex flex-col gap-2",
		children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-semibold uppercase tracking-[0.2em] text-amber",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: title
			}),
			sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-muted-foreground",
				children: sub
			})
		]
	});
}
function Portfolio() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortfolioInner, {}) });
}
function PortfolioInner() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParallaxBackground, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CursorBuddy, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-50 px-4 pt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "glass mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#hero",
							className: "font-display text-lg font-bold tracking-tight",
							children: ["Sanjay", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden gap-6 md:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
									href: "#about",
									children: "About"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
									href: "#skills",
									children: "Skills"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
									href: "#projects",
									children: "Projects"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
									href: "#arcade",
									children: "Arcade"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
									href: "#contact",
									children: "Contact"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "hero",
				className: "relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:pt-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-center gap-8 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									opacity: 0,
									y: 16
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: { duration: .6 },
								className: "glass no-specular inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), " Bengaluru, India"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
								initial: {
									opacity: 0,
									y: 24
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: .7,
									delay: .05
								},
								className: "font-display text-4xl font-bold leading-[1.05] sm:text-6xl",
								children: [
									"Sanjay C M",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient",
										children: "Software Engineer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground/80",
										children: "· ML & Data Systems"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
								initial: {
									opacity: 0,
									y: 16
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: .7,
									delay: .15
								},
								className: "max-w-xl text-lg text-muted-foreground",
								children: "Building toward SDE, Data Analyst, and MLOps roles — currently deep in applied ML, systems, and full-stack engineering."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									opacity: 0,
									y: 16
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: .7,
									delay: .25
								},
								className: "flex flex-wrap gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassButton, {
										href: "#projects",
										variant: "primary",
										children: ["View Projects ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassButton, {
										href: RESUME_URL,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Resume"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassButton, {
										href: "#contact",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" }), " Contact"]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							scale: .92
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						transition: {
							duration: 1,
							delay: .2
						},
						className: "relative flex min-h-[360px] w-full items-center justify-center lg:min-h-[480px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 opacity-90",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero3D, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 40,
								rotate: -12
							},
							animate: {
								opacity: 1,
								y: 0,
								rotate: -5
							},
							transition: {
								duration: 1,
								delay: .5,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "pointer-events-none relative z-10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								animate: {
									y: [
										0,
										-10,
										0
									],
									rotate: [
										-5,
										-3,
										-5
									]
								},
								transition: {
									duration: 7,
									repeat: Infinity,
									ease: "easeInOut"
								},
								className: "glass hover-lift pointer-events-auto relative flex flex-col items-center gap-3 rounded-[28px] p-4 pb-5 shadow-2xl",
								style: { width: 300 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										className: "absolute -top-2 left-1/2 h-3.5 w-20 -translate-x-1/2 rotate-[-2deg] rounded-[3px]",
										style: {
											background: "linear-gradient(135deg, rgba(245,158,11,0.55), rgba(251,191,36,0.45))",
											boxShadow: "0 2px 8px rgba(0,0,0,0.25)"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative h-64 w-64 overflow-hidden rounded-[22px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: sanjay_default,
											alt: "Portrait of Sanjay C M",
											loading: "lazy",
											className: "h-full w-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": true,
											className: "pointer-events-none absolute inset-0 rounded-[22px]",
											style: { boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -24px 40px rgba(0,0,0,0.25)" }
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex w-full items-center justify-between px-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-xs font-semibold tracking-[0.2em] text-foreground/85",
											children: "SANJAY · CM"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-2.5 w-2.5 rounded-full",
											style: { background: "var(--accent-amber)" }
										})]
									})
								]
							})
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "about",
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: "About",
						title: "The short version"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass-strong p-6 sm:p-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg leading-relaxed text-foreground/90",
								children: "I'm an Electronics and Telecommunication Engineering student at RV College of Engineering, Bengaluru, building toward SDE, Data Analyst, and MLOps roles. I work mostly at the intersection of applied ML and full-stack engineering — fine-tuning speech models, building anomaly-detection systems, and shipping the dashboards around them."
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mb-6 flex items-center gap-2 font-display text-2xl font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-6 w-6 text-gradient" }), " Education"]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 md:grid-cols-3",
							children: EDUCATION.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: i * .08,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "glass hover-lift h-full p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs uppercase tracking-wider text-amber",
											children: e.when
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "mt-2 font-display text-lg font-bold",
											children: e.school
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: e.degree
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm font-semibold",
											children: e.detail
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: e.where
										})
									]
								})
							}, e.school))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mb-6 flex items-center gap-2 font-display text-2xl font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-6 w-6 text-gradient" }), " Certificates"]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4",
							style: { gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" },
							children: CERTIFICATES.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: i * .06,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: c.url,
									target: "_blank",
									rel: "noreferrer",
									className: "glass hover-lift group flex h-full flex-col gap-2 p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.issuer }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.date })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-base font-semibold leading-snug",
											children: c.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "mt-auto inline-flex items-center gap-1 text-xs text-amber",
											children: ["View certificate ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
										})
									]
								})
							}, c.name))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "skills",
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Toolbox",
					title: "Skills",
					sub: "A working set, not a buzzword list — these are the tools I actually reach for."
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:grid-cols-2 lg:grid-cols-3",
					children: SKILL_GROUPS.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .06,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass hover-lift h-full p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-display text-lg font-bold",
								children: g.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: g.items.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-cursor": "hover",
									className: "rounded-full border border-glass-border bg-glass px-3 py-1 text-xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-105 hover:border-[color:var(--accent-amber)] hover:shadow-[0_0_12px_rgba(245,158,11,0.4)]",
									children: s
								}, s))
							})]
						})
					}, g.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "projects",
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Work",
					title: "Projects",
					sub: "Shipped systems, real benchmarks."
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 items-stretch gap-6 md:grid-cols-2",
					children: PROJECTS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .08,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass hover-lift flex h-full flex-col gap-4 p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl font-bold leading-tight",
									children: p.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: p.desc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: p.stack.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full border border-glass-border bg-glass px-2 py-0.5 text-[11px]",
										children: s
									}, s))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-auto grid grid-cols-2 gap-2 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: p.repo,
										target: "_blank",
										rel: "noreferrer",
										className: "glass hover-lift inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "h-3.5 w-3.5" }),
											" ",
											p.repoLabel
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: p.live,
										target: "_blank",
										rel: "noreferrer",
										className: "glass hover-lift inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), " Live Demo"]
									})]
								})
							]
						})
					}, p.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Arcade, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "contact",
				className: "mx-auto max-w-6xl px-4 py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Say hi",
					title: "Let's talk"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: .1,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-strong grid gap-4 p-6 sm:grid-cols-3 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "mailto:thenerdysanjay@gmail.com",
								className: "glass hover-lift group flex items-center gap-4 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GmailIcon, { className: "h-7 w-7" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate text-sm font-medium",
										children: "thenerdysanjay@gmail.com"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://www.linkedin.com/in/sanjay-cm",
								target: "_blank",
								rel: "noreferrer",
								className: "glass hover-lift group flex items-center gap-4 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkedInIcon, { className: "h-7 w-7" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "LinkedIn"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate text-sm font-medium",
										children: "linkedin.com/in/sanjay-cm"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://github.com/sanjayishigh",
								target: "_blank",
								rel: "noreferrer",
								className: "glass hover-lift group flex items-center gap-4 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitHubIcon, { className: "h-7 w-7" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "GitHub"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate text-sm font-medium",
										children: "github.com/sanjayishigh"
									})]
								})]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "mx-auto max-w-6xl px-4 pb-10 pt-4 text-center text-xs text-muted-foreground",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Sanjay C M · Built with care, glass, and a little WebGL."
				]
			})
		]
	});
}
var GAMES = [
	{
		id: "reflex",
		label: "Reflex Test",
		Component: ReflexGame,
		instructions: "Wait for green, then click as fast as you can.",
		scoreLabel: "Time",
		scoreUnit: "ms",
		lowerIsBetter: true
	},
	{
		id: "target",
		label: "Target Hunt",
		Component: TargetGame,
		instructions: "Click the glowing target. Don't miss.",
		scoreLabel: "Hits",
		scoreUnit: "",
		lowerIsBetter: false
	},
	{
		id: "snake",
		label: "Snake",
		Component: SnakeGame,
		instructions: "Arrow keys to move. Eat food. Don't crash.",
		scoreLabel: "Score",
		scoreUnit: "",
		lowerIsBetter: false
	}
];
function defaultStats() {
	return {
		reflex: {
			highScore: 0,
			lastScore: 0,
			plays: 0
		},
		target: {
			highScore: 0,
			lastScore: 0,
			plays: 0
		},
		snake: {
			highScore: 0,
			lastScore: 0,
			plays: 0
		}
	};
}
function Arcade() {
	const [active, setActive] = (0, import_react.useState)("reflex");
	const [stats, setStats] = (0, import_react.useState)(defaultStats);
	const Current = GAMES.find((g) => g.id === active).Component;
	const reportScore = (gameId, score) => {
		const game = GAMES.find((g) => g.id === gameId);
		setStats((prev) => {
			const prevStats = prev[gameId];
			const nextHighScore = game.lowerIsBetter ? prevStats.highScore === 0 ? score : Math.min(prevStats.highScore, score) : Math.max(prevStats.highScore, score);
			const next = {
				...prev,
				[gameId]: {
					lastScore: score,
					highScore: nextHighScore,
					plays: prevStats.plays + 1
				}
			};
			try {
				localStorage.setItem("sanjay-arcade-stats", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem("sanjay-arcade-stats");
			if (saved) setStats({
				...defaultStats(),
				...JSON.parse(saved)
			});
		} catch {}
	}, []);
	const activeGame = GAMES.find((g) => g.id === active);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "arcade",
		className: "mx-auto max-w-6xl px-4 py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
			eyebrow: "Bored? Take a break.",
			title: "Mini arcade",
			sub: "Three tiny games. No reading required."
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			delay: .1,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-strong overflow-hidden p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5 text-gradient" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: GAMES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActive(g.id),
							className: `rounded-full px-4 py-2 text-sm font-semibold transition-[transform,color,background-color,box-shadow] duration-300 ease-out ${active === g.id ? "text-[#1f1300]" : "text-muted-foreground hover:text-foreground"}`,
							style: active === g.id ? { background: "linear-gradient(135deg, #F59E0B, #FBBF24)" } : void 0,
							children: g.label
						}, g.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-[260px_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "glass flex flex-col gap-4 p-4 sm:p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: activeGame.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: activeGame.instructions
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 lg:grid-cols-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "glass rounded-xl p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: ["Best ", activeGame.scoreLabel]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-display text-2xl font-bold text-gradient",
										children: [stats[active].highScore, activeGame.scoreUnit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-1 text-sm font-medium text-muted-foreground",
											children: activeGame.scoreUnit
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "glass rounded-xl p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: ["Last ", activeGame.scoreLabel]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-display text-2xl font-bold",
										children: [stats[active].lastScore, activeGame.scoreUnit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-1 text-sm font-medium text-muted-foreground",
											children: activeGame.scoreUnit
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "glass rounded-xl p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Plays"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-2xl font-bold",
										children: stats[active].plays
									})]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "glass flex items-center justify-center overflow-hidden p-4 sm:p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							mode: "wait",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 12
								},
								animate: {
									opacity: 1,
									y: 0
								},
								exit: {
									opacity: 0,
									y: -12
								},
								transition: { duration: .3 },
								className: "flex w-full justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Current, { onScoreReport: (score) => reportScore(active, score) })
							}, active)
						})
					})]
				})]
			})
		})]
	});
}
//#endregion
export { Portfolio as component };
