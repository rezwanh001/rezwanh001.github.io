/*
 * Interactive figures for the learning-path pages (/blog/world-models/learning/…).
 * One small simulation per curriculum part, drawn on a canvas. Each entry in FIGURES
 * returns { control, frame(dt, value), change(value), pointer(x, y) }.
 * Figures run only while visible, and honour prefers-reduced-motion.
 */
(() => {
  "use strict";
  const W = 760;
  const H = 360;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* Seeded generator, so a figure looks the same on every visit. */
  const rng = (seed) => {
    let s = seed >>> 0;
    const next = () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    next.normal = () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
    return next;
  };

  /* Drawing helpers bound to one canvas. */
  const pen = (g, c) => ({
    dot(x, y, r, fill, alpha = 1) {
      g.globalAlpha = alpha;
      g.fillStyle = fill;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
      g.globalAlpha = 1;
    },
    line(points, stroke, width = 2, dash = []) {
      if (points.length < 2) return;
      g.strokeStyle = stroke;
      g.lineWidth = width;
      g.setLineDash(dash);
      g.beginPath();
      points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
      g.setLineDash([]);
    },
    box(x, y, w, h, { fill, stroke, r = 8, width = 1.5, alpha = 1 } = {}) {
      g.globalAlpha = alpha;
      g.beginPath();
      g.roundRect(x, y, w, h, r);
      if (fill) {
        g.fillStyle = fill;
        g.fill();
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = width;
        g.stroke();
      }
      g.globalAlpha = 1;
    },
    text(s, x, y, { size = 14, fill = c.ink, align = "left", weight = 500, alpha = 1 } = {}) {
      g.globalAlpha = alpha;
      g.fillStyle = fill;
      g.font = `${weight} ${size}px system-ui, sans-serif`;
      g.textAlign = align;
      g.textBaseline = "middle";
      g.fillText(s, x, y);
      g.globalAlpha = 1;
    },
  });

  const FIGURES = {};

  /* A: gradient descent with and without momentum */
  FIGURES.A = ({ g, c, p, say }) => {
    const X = (x) => W / 2 + x * 118;
    const Y = (y) => H / 2 - y * 105;
    const f = (x, y) => 0.06 * x * x + 1.6 * y * y;
    let start = [-2.8, -1.2];
    let runs, clock, hold;
    const reset = () => {
      runs = [
        { q: start.slice(), v: [0, 0], b: 0, path: [start.slice()], col: c.warm, name: "Gradient descent" },
        { q: start.slice(), v: [0, 0], b: 0.7, path: [start.slice()], col: c.accent, name: "With momentum" },
      ];
      clock = hold = 0;
    };
    reset();
    return {
      control: { min: 0.05, max: 0.66, step: 0.01, value: 0.5, show: (v) => v.toFixed(2) },
      change: reset,
      pointer(x, y) {
        start = [(x - W / 2) / 118, (H / 2 - y) / 105];
        reset();
      },
      frame(dt, lr) {
        clock += dt;
        if (clock > 0.09 && runs[0].path.length < 90) {
          clock = 0;
          runs.forEach((r) => {
            const grad = [0.12 * r.q[0], 3.2 * r.q[1]];
            [0, 1].forEach((i) => {
              r.v[i] = r.b * r.v[i] - lr * grad[i];
              r.q[i] = clamp(r.q[i] + r.v[i], -9, 9);
            });
            r.path.push(r.q.slice());
          });
        } else if (runs[0].path.length >= 90 && (hold += dt) > 2) reset();
        for (let k = 9; k > 0; k--) {
          const level = 0.03 * k * k;
          g.beginPath();
          g.ellipse(X(0), Y(0), Math.sqrt(level / 0.06) * 118, Math.sqrt(level / 1.6) * 105, 0, 0, 7);
          g.fillStyle = c.accent;
          g.globalAlpha = 0.045;
          g.fill();
          g.globalAlpha = 0.25;
          g.strokeStyle = c.accent;
          g.lineWidth = 1;
          g.stroke();
          g.globalAlpha = 1;
        }
        runs.forEach((r, i) => {
          p.line(r.path.map(([x, y]) => [X(x), Y(y)]), r.col, 2.4);
          r.path.forEach(([x, y]) => p.dot(X(x), Y(y), 2.4, r.col));
          p.dot(X(r.q[0]), Y(r.q[1]), 7, r.col);
          p.dot(24, 26 + i * 24, 6, r.col);
          p.text(`${r.name}: loss ${f(...r.q).toFixed(3)}`, 38, 26 + i * 24);
        });
        say(lr > 0.625 ? "Step size above 2 / curvature: plain gradient descent diverges." : `Step ${runs[0].path.length - 1}`);
      },
    };
  };

  /* B: a small network trained live on two spirals */
  FIGURES.B = ({ g, c, p, say }) => {
    const rand = rng(4);
    const data = [];
    for (let i = 0; i < 90; i++) {
      const t = 0.35 + (i / 90) * 4.2;
      [0, 1].forEach((k) => {
        const a = t + k * Math.PI;
        data.push([(t / 4.7) * Math.cos(a) + rand.normal() * 0.018, (t / 4.7) * Math.sin(a) + rand.normal() * 0.018, k]);
      });
    }
    let net, losses, steps;
    const mat = (r, k) => Array.from({ length: r }, () => Float64Array.from({ length: k }, () => rand.normal() / Math.sqrt(k)));
    const reset = (n) => {
      const layer = (o, i) => ({ w: mat(o, i + 1), m: mat(o, i + 1).map((r) => r.fill(0)), s: mat(o, i + 1).map((r) => r.fill(0)) });
      net = [layer(n, 2), layer(n, n), layer(1, n)];
      net[0].w.forEach((r) => r.forEach((_, i) => (r[i] *= 3)));
      losses = [];
      steps = 0;
    };
    const forward = (x) => {
      const acts = [x];
      net.forEach((l, k) => {
        const a = acts[k];
        acts.push(l.w.map((r) => {
          let z = r[a.length];
          for (let i = 0; i < a.length; i++) z += r[i] * a[i];
          return k === 2 ? 1 / (1 + Math.exp(-z)) : Math.tanh(z);
        }));
      });
      return acts;
    };
    const train = () => {
      const grad = net.map((l) => l.w.map((r) => new Float64Array(r.length)));
      let loss = 0;
      for (const [x, y, t] of data) {
        const acts = forward([x, y]);
        const out = clamp(acts[3][0], 1e-6, 1 - 1e-6);
        loss -= t ? Math.log(out) : Math.log(1 - out);
        let delta = [out - t];
        for (let k = 2; k >= 0; k--) {
          const a = acts[k];
          const back = new Float64Array(a.length);
          delta.forEach((d, j) => {
            for (let i = 0; i < a.length; i++) {
              grad[k][j][i] += d * a[i];
              back[i] += d * net[k].w[j][i];
            }
            grad[k][j][a.length] += d;
          });
          delta = Array.from(back, (b, i) => b * (1 - a[i] * a[i]));
        }
      }
      steps++;
      net.forEach((l, k) => l.w.forEach((r, j) => r.forEach((_, i) => {
        const d = grad[k][j][i] / data.length;
        l.m[j][i] = 0.9 * l.m[j][i] + 0.1 * d;
        l.s[j][i] = 0.99 * l.s[j][i] + 0.01 * d * d;
        r[i] -= (0.03 * (l.m[j][i] / (1 - 0.9 ** steps))) / (Math.sqrt(l.s[j][i] / (1 - 0.99 ** steps)) + 1e-8);
      })));
      losses.push(loss / data.length);
    };
    reset(12);
    return {
      control: { min: 2, max: 20, step: 1, value: 12, show: (v) => `${v} per layer` },
      change: reset,
      frame(dt, n) {
        if (steps < 900) for (let i = 0; i < 3; i++) train();
        const S = 320;
        const cell = 10;
        for (let i = 0; i < S; i += cell) {
          for (let j = 0; j < S; j += cell) {
            const o = forward([((i + 5) / S) * 2.2 - 1.1, ((j + 5) / S) * 2.2 - 1.1])[3][0];
            g.globalAlpha = 0.08 + 0.5 * Math.abs(o - 0.5) * 2;
            g.fillStyle = o > 0.5 ? c.accent : c.warm;
            g.fillRect(20 + i, 20 + j, cell, cell);
          }
        }
        g.globalAlpha = 1;
        let right = 0;
        data.forEach(([x, y, t]) => {
          if (forward([x, y])[3][0] > 0.5 === !!t) right++;
          const at = [20 + ((x + 1.1) / 2.2) * S, 20 + ((y + 1.1) / 2.2) * S];
          p.dot(...at, 4.6, c.bg);
          p.dot(...at, 3.4, t ? c.accent : c.warm);
        });
        p.text("Training loss", 390, 40, { weight: 700 });
        p.box(390, 60, 340, 190, { stroke: c.line });
        p.line(losses.map((l, i) => [394 + (i / Math.max(300, losses.length)) * 332, 246 - clamp(l / 0.75, 0, 1) * 180]), c.accent, 2.4);
        p.text(`Step ${steps}`, 390, 278);
        p.text(`Loss ${losses[losses.length - 1].toFixed(3)}`, 500, 278);
        p.text(`Accuracy ${Math.round((100 * right) / data.length)}%`, 390, 306, { weight: 700, size: 18 });
        say(`${n * 3 + n * (n + 1) + n + 1} trainable parameters`);
      },
    };
  };

  /* C: convolution */
  FIGURES.C = ({ g, c, p, say }) => {
    const N = 16;
    const img = Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => {
      const d = Math.hypot(x - 6, y - 6.5);
      if (d < 3.6) return 0.95;
      if (x > 9 && y > 8 && x < 14 && y < 14) return 0.65;
      return 0.12 + 0.012 * x;
    }));
    const filters = [
      ["Vertical edges", [-1, 0, 1, -2, 0, 2, -1, 0, 1], 1],
      ["Horizontal edges", [-1, -2, -1, 0, 0, 0, 1, 2, 1], 1],
      ["Blur", Array(9).fill(1 / 9), 0],
      ["Sharpen", [0, -1, 0, -1, 5, -1, 0, -1, 0], 0],
    ];
    let pos = 0;
    const out = (k, x, y) => {
      let s = 0;
      for (let j = 0; j < 9; j++) s += k[j] * img[y + ((j / 3) | 0)][x + (j % 3)];
      return s;
    };
    const M = N - 2;
    const cell = 17;
    return {
      control: { min: 0, max: 3, step: 1, value: 0, show: (v) => filters[v][0] },
      change: () => (pos = 0),
      frame(dt, v) {
        const [name, k, signed] = filters[v];
        pos = (pos + dt * 26) % (M * M + 45);
        const at = Math.min(M * M - 1, pos | 0);
        const [cx, cy] = [at % M, (at / M) | 0];
        const x0 = 22, y0 = 52, x1 = 498;
        img.forEach((r, y) => r.forEach((q, x) => {
          g.fillStyle = `rgb(${q * 255},${q * 255},${q * 255})`;
          g.fillRect(x0 + x * cell, y0 + y * cell, cell - 1, cell - 1);
        }));
        for (let i = 0; i <= at; i++) {
          const o = out(k, i % M, (i / M) | 0);
          const [ox, oy] = [x1 + (i % M) * cell, y0 + cell + ((i / M) | 0) * cell];
          if (signed) {
            g.globalAlpha = clamp(Math.abs(o) / 2.4, 0.05, 1);
            g.fillStyle = o > 0 ? c.accent : c.warm;
          } else g.fillStyle = `rgb(${clamp(o, 0, 1) * 255},${clamp(o, 0, 1) * 255},${clamp(o, 0, 1) * 255})`;
          g.fillRect(ox, oy, cell - 1, cell - 1);
          g.globalAlpha = 1;
        }
        p.box(x0 + cx * cell - 1, y0 + cy * cell - 1, cell * 3 + 1, cell * 3 + 1, { stroke: c.warm, width: 3, r: 3 });
        p.box(x1 + cx * cell - 1, y0 + cell + cy * cell - 1, cell + 1, cell + 1, { stroke: c.warm, width: 3, r: 3 });
        p.text("Input", x0, 30, { weight: 700 });
        p.text("Output", x1, 30, { weight: 700 });
        p.text(name, 396, 90, { align: "center", weight: 700 });
        k.forEach((q, i) => {
          const [kx, ky] = [336 + (i % 3) * 40, 112 + ((i / 3) | 0) * 40];
          p.box(kx, ky, 38, 38, { stroke: c.line, fill: q > 0 ? c.accentSoft : q < 0 ? c.warmSoft : null, r: 5 });
          p.text(Number.isInteger(q) ? String(q).replace("-", "−") : ".11", kx + 19, ky + 20, { align: "center", weight: 700 });
        });
        p.text(`= ${out(k, cx, cy).toFixed(2).replace("-", "−")}`, 396, 262, { align: "center", weight: 700, size: 20 });
        say(signed ? "Teal: positive response. Orange: negative response." : "Greyscale output");
      },
    };
  };

  /* D: reverse diffusion with the exact score of a Gaussian mixture on a spiral */
  FIGURES.D = ({ c, p, say }) => {
    const centres = Array.from({ length: 46 }, (_, i) => {
      const t = 0.9 + (i / 45) * 8.6;
      return [0.105 * t * Math.cos(t), 0.105 * t * Math.sin(t)];
    });
    let pts, steps, k, wait, trail;
    const schedule = (i) => 1.1 * Math.pow(0.018 / 1.1, i / steps);
    const reset = (n) => {
      const rand = rng(11);
      steps = n;
      pts = Array.from({ length: 420 }, () => [rand.normal() * 1.1, rand.normal() * 1.1]);
      trail = pts.map((q) => q.slice());
      k = wait = 0;
    };
    const denoise = ([x, y], sigma) => {
      let sx = 0, sy = 0, sw = 0;
      const v = 2 * (sigma * sigma + 0.0004);
      let best = Infinity;
      const d = centres.map(([a, b]) => {
        const q = ((x - a) ** 2 + (y - b) ** 2) / v;
        best = Math.min(best, q);
        return q;
      });
      centres.forEach(([a, b], i) => {
        const w = Math.exp(best - d[i]);
        sw += w;
        sx += w * a;
        sy += w * b;
      });
      return [sx / sw, sy / sw];
    };
    reset(40);
    return {
      control: { min: 2, max: 60, step: 1, value: 40, show: (v) => v },
      change: reset,
      frame(dt) {
        wait += dt;
        const pace = Math.max(0.05, 2.4 / steps);
        if (k < steps && wait > pace) {
          wait = 0;
          const [s0, s1] = [schedule(k), schedule(k + 1)];
          pts = pts.map((q) => {
            const m = denoise(q, s0);
            return [0, 1].map((i) => m[i] + (q[i] - m[i]) * (s1 / s0));
          });
          k++;
        } else if (k >= steps && wait > 3) reset(steps);
        const f = k < steps ? 0.25 : 0.4;
        trail = trail.map((q, i) => [lerp(q[0], pts[i][0], f), lerp(q[1], pts[i][1], f)]);
        const at = ([x, y]) => [W / 2 + x * 155, H / 2 + y * 155];
        p.line(centres.map(at), c.line, 7);
        trail.forEach((q) => p.dot(...at(q), 2.7, c.accent, 0.75));
        const off = pts.reduce((s, q) => s + Math.min(...centres.map(([a, b]) => Math.hypot(q[0] - a, q[1] - b))), 0) / pts.length;
        p.text(k === 0 ? "Pure noise" : k < steps ? "Denoising…" : "Samples", 22, 28, { weight: 700, size: 17 });
        p.text(`Noise level σ = ${schedule(k).toFixed(3)}`, 22, 54);
        p.box(22, H - 26, W - 44, 7, { fill: c.line, r: 4 });
        p.box(22, H - 26, Math.max(7, ((W - 44) * k) / steps), 7, { fill: c.accent, r: 4 });
        say(`Step ${k} of ${steps}. Mean distance to the data: ${off.toFixed(3)}`);
      },
    };
  };

  /* E: value iteration */
  FIGURES.E = ({ c, p, say }) => {
    const map = ["............", "..##....#...", "..#.....#.#.", "....#.....#.", ".##.#.##..#.", ".......#...G"];
    const [R, C] = [map.length, map[0].length];
    const S = 54;
    const [ox, oy] = [(W - C * S) / 2, (H - R * S) / 2];
    const wall = (r, k) => r < 0 || k < 0 || r >= R || k >= C || map[r][k] === "#";
    const goal = (r, k) => map[r][k] === "G";
    const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    let V, n, clock, bot;
    const reset = () => {
      V = map.map((r) => Array(r.length).fill(0));
      n = clock = 0;
      bot = { r: 0, k: 0, x: 0, y: 0 };
    };
    const q = (r, k, [a, b], y) => {
      const [r2, k2] = wall(r + a, k + b) ? [r, k] : [r + a, k + b];
      return goal(r2, k2) ? 1 : y * V[r2][k2];
    };
    const best = (r, k, y) => moves.reduce((m, d) => (q(r, k, d, y) > q(r, k, m, y) + 1e-9 ? d : m), moves[0]);
    reset();
    return {
      control: { min: 0.5, max: 0.99, step: 0.01, value: 0.9, show: (v) => v.toFixed(2) },
      change: reset,
      frame(dt, y) {
        clock += dt;
        if (clock > 0.22) {
          clock = 0;
          if (n < 30) {
            V = V.map((r, i) => r.map((_, k) => (wall(i, k) || goal(i, k) ? 0 : Math.max(...moves.map((d) => q(i, k, d, y))))));
            n++;
          }
          if (n > 18) {
            if (goal(bot.r, bot.k)) bot = { r: 0, k: 0, x: 0, y: 0 };
            else {
              const [a, b] = best(bot.r, bot.k, y);
              if (!wall(bot.r + a, bot.k + b)) {
                bot.r += a;
                bot.k += b;
              }
            }
          }
        }
        bot.x = lerp(bot.x, bot.k, 0.25);
        bot.y = lerp(bot.y, bot.r, 0.25);
        V.forEach((row, r) => row.forEach((v, k) => {
          const [x, yy] = [ox + k * S, oy + r * S];
          if (wall(r, k)) return p.box(x + 2, yy + 2, S - 4, S - 4, { fill: c.ink, alpha: 0.55, r: 6 });
          p.box(x + 2, yy + 2, S - 4, S - 4, { stroke: c.line, r: 6 });
          if (goal(r, k)) {
            p.box(x + 2, yy + 2, S - 4, S - 4, { fill: c.warm, r: 6 });
            return p.text("goal", x + S / 2, yy + S / 2, { align: "center", fill: "#fff", weight: 700 });
          }
          p.box(x + 2, yy + 2, S - 4, S - 4, { fill: c.accent, alpha: v * 0.85, r: 6 });
          if (v > 0.004) {
            const [a, b] = best(r, k, y);
            const [mx, my] = [x + S / 2, yy + 19];
            p.line([[mx - b * 8, my - a * 8], [mx + b * 8, my + a * 8]], c.ink, 2);
            p.dot(mx + b * 8, my + a * 8, 3, c.ink);
          }
          p.text(v.toFixed(2), x + S / 2, yy + S - 14, { align: "center", size: 11.5 });
        }));
        if (n > 18) {
          p.dot(ox + bot.x * S + S / 2, oy + bot.y * S + S / 2, 13, c.bg);
          p.dot(ox + bot.x * S + S / 2, oy + bot.y * S + S / 2, 10, c.warm);
        }
        say(`Backup ${n}. Value of the start cell: ${V[0][0].toFixed(3)}`);
      },
    };
  };

  /* F: two-link inverse kinematics */
  FIGURES.F = ({ g, c, p, say }) => {
    const base = [W / 2, H - 46];
    const L1 = 145;
    let target = null, idle = 0, now = 0;
    let tip = [W / 2 + 120, 150];
    const trail = [];
    return {
      control: { min: 70, max: 150, step: 1, value: 125, show: (v) => `${v}` },
      pointer(x, y) {
        target = [x, y];
        idle = 0;
      },
      frame(dt, L2) {
        now += dt;
        idle += dt;
        if (idle > 3) target = [W / 2 + 185 * Math.cos(now * 0.9), 165 + 95 * Math.sin(now * 1.8)];
        const goal = target || tip;
        tip = tip.map((v, i) => lerp(v, goal[i], 0.12));
        const [dx, dy] = [tip[0] - base[0], base[1] - tip[1]];
        const far = Math.hypot(dx, dy);
        const d = clamp(far, Math.abs(L1 - L2) + 1, L1 + L2 - 0.5);
        const bend = Math.acos(clamp((d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1));
        const a = Math.atan2(dy, dx) + Math.atan2(L2 * Math.sin(bend), L1 + L2 * Math.cos(bend));
        const elbow = [base[0] + L1 * Math.cos(a), base[1] - L1 * Math.sin(a)];
        const hand = [elbow[0] + L2 * Math.cos(a - bend), elbow[1] - L2 * Math.sin(a - bend)];
        [[L1 + L2, 0.07], [Math.abs(L1 - L2), 0.1]].forEach(([r, o]) => {
          g.globalAlpha = o;
          g.fillStyle = c.accent;
          g.beginPath();
          g.arc(...base, r, 0, 7);
          g.fill();
          g.globalAlpha = 1;
        });
        p.line([[60, base[1] + 16], [W - 60, base[1] + 16]], c.line, 3);
        trail.push(hand);
        if (trail.length > 90) trail.shift();
        p.line(trail, c.warm, 2, [2, 5]);
        p.line([base, elbow], c.accent, 17);
        p.line([elbow, hand], c.accent, 12);
        [base, elbow].forEach((q) => {
          p.dot(...q, 13, c.accent);
          p.dot(...q, 6, c.bg);
        });
        p.dot(...hand, 8, c.warm);
        g.strokeStyle = c.warm;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(...goal, 15, 0, 7);
        g.stroke();
        const deg = (r) => `${Math.round((((r * 180) / Math.PI + 540) % 360) - 180)}°`.replace("-", "−");
        p.text(`Shoulder ${deg(a)}`, 24, 28);
        p.text(`Elbow ${deg(-bend)}`, 24, 52);
        const manip = Math.sin(bend);
        p.text("Manipulability", W - 160, 28);
        p.box(W - 160, 42, 136, 9, { fill: c.line, r: 5 });
        p.box(W - 160, 42, Math.max(9, 136 * manip), 9, { fill: manip < 0.3 ? c.warm : c.accent, r: 5 });
        say(far > L1 + L2 ? "Target out of reach: the arm stretches toward it." : manip < 0.3 ? "Close to a singularity." : "Target reachable");
      },
    };
  };

  /* G: softmax sampling with temperature */
  FIGURES.G = ({ c, p, say }) => {
    const words = ["cup", "table", "robot", "door", "floor", "moon", "sonnet"];
    const logits = [4.2, 3.6, 2.6, 1.9, 1.3, -0.4, -1.6];
    const rand = rng(8);
    let counts, clock, last;
    const reset = () => {
      counts = words.map(() => 0);
      clock = 0;
      last = null;
    };
    reset();
    return {
      control: { min: 0.1, max: 3, step: 0.05, value: 1, show: (v) => v.toFixed(2) },
      change: reset,
      frame(dt, T) {
        const e = logits.map((l) => Math.exp((l - 4.2) / T));
        const z = e.reduce((a, b) => a + b);
        const pr = e.map((v) => v / z);
        clock += dt;
        if (clock > 0.35) {
          clock = 0;
          let u = rand();
          last = pr.findIndex((v) => (u -= v) < 0);
          if (last < 0) last = 0;
          counts[last]++;
        }
        const n = counts.reduce((a, b) => a + b);
        p.text("The robot put the", 24, 32, { size: 19, weight: 600 });
        p.box(196, 14, 104, 36, { fill: c.accentSoft, stroke: c.accent });
        p.text(last === null ? "…" : words[last], 248, 33, { size: 19, weight: 700, align: "center" });
        p.text("Probability", 130, 74, { size: 12.5, alpha: 0.75 });
        p.text("Sampled so far", 700, 74, { size: 12.5, alpha: 0.75, align: "right" });
        words.forEach((w, i) => {
          const y = 102 + i * 35;
          p.text(w, 112, y, { align: "right", weight: 600 });
          p.box(130, y - 11, 430, 22, { fill: c.line, r: 6, alpha: 0.6 });
          p.box(130, y - 11, Math.max(3, 430 * pr[i]), 22, { fill: i === last ? c.warm : c.accent, r: 6 });
          p.text(`${(100 * pr[i]).toFixed(1)}%`, 612, y, { align: "right" });
          p.text(String(counts[i]), 700, y, { align: "right", weight: 700 });
        });
        say(`Entropy ${(-pr.reduce((s, v) => s + (v > 0 ? v * Math.log2(v) : 0), 0)).toFixed(2)} bits over ${n} samples`);
      },
    };
  };

  /* H: observe-plan-act loop with a moving object */
  FIGURES.H = ({ c, p, say }) => {
    const [C, R, S] = [13, 9, 36];
    const [ox, oy] = [18, 18];
    const rand = rng(21);
    const walls = new Set(["4,1", "4,2", "4,3", "4,4", "8,4", "8,5", "8,6", "8,7", "6,6"]);
    const free = (x, y) => x >= 0 && y >= 0 && x < C && y < R && !walls.has(`${x},${y}`);
    const spot = () => {
      for (;;) {
        const q = [(rand() * C) | 0, (rand() * R) | 0];
        if (free(...q) && Math.hypot(q[0] - bot[0], q[1] - bot[1]) > 4) return q;
      }
    };
    const route = (a, b) => {
      const from = { [a]: null };
      const queue = [a];
      while (queue.length) {
        const q = queue.shift();
        if (q[0] === b[0] && q[1] === b[1]) {
          const path = [];
          for (let k = q; k; k = from[k]) path.unshift(k);
          return path;
        }
        [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([i, j]) => {
          const m = [q[0] + i, q[1] + j];
          if (free(...m) && !(m in from)) {
            from[m] = q;
            queue.push(m);
          }
        });
      }
      return [a];
    };
    let bot = [0, 0], draw = [0, 0], obj = [11, 7], belief = obj, path = [], tick = 0, clock = 0, since = 0;
    let done = 0, steps = 0, phase = 0;
    const reset = () => {
      done = steps = 0;
      since = 99;
    };
    const stages = ["Observe", "Plan", "Act", "Verify"];
    return {
      control: { min: 1, max: 14, step: 1, value: 3, show: (v) => v },
      change: reset,
      frame(dt, every) {
        clock += dt;
        if (clock > 0.3) {
          clock = 0;
          tick++;
          steps++;
          since++;
          if (tick % 11 === 0) {
            const near = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([i, j]) => [obj[0] + 2 * i, obj[1] + 2 * j]).filter((q) => free(...q));
            if (near.length) obj = near[(rand() * near.length) | 0];
          }
          if (since >= every) {
            belief = obj;
            since = 0;
            phase = 0;
          } else phase = 2;
          path = route(bot, belief);
          if (path.length > 1) bot = path[1];
          if (bot[0] === obj[0] && bot[1] === obj[1]) {
            done++;
            phase = 3;
            obj = spot();
            since = every;
          }
        } else if (clock > 0.13 && phase === 0) phase = 1;
        draw = draw.map((v, i) => lerp(v, bot[i], 0.25));
        const at = ([x, y]) => [ox + x * S + S / 2, oy + y * S + S / 2];
        for (let x = 0; x < C; x++) for (let y = 0; y < R; y++) {
          p.box(ox + x * S + 1, oy + y * S + 1, S - 2, S - 2, free(x, y) ? { stroke: c.line, r: 5 } : { fill: c.ink, alpha: 0.55, r: 5 });
        }
        p.line(path.map(at), c.accent, 3, [4, 6]);
        const [bx, by] = at(belief);
        p.box(bx - 13, by - 13, 26, 26, { stroke: c.accent, width: 2.5, r: 6 });
        p.dot(...at(obj), 9, c.warm);
        p.dot(...at(draw), 12, c.accent);
        p.dot(...at(draw), 5, c.bg);
        stages.forEach((s, i) => {
          const y = 34 + i * 46;
          p.box(528, y - 17, 206, 35, { fill: i === phase ? c.accent : null, stroke: c.line });
          p.text(`${i + 1}. ${s}`, 546, y + 1, { weight: 700, fill: i === phase ? "#fff" : c.ink });
        });
        p.dot(538, 226, 8, c.warm);
        p.text("where the object is", 556, 226);
        p.box(530, 243, 16, 16, { stroke: c.accent, width: 2.5, r: 4 });
        p.text("where the agent thinks it is", 556, 252);
        p.text(`Fetched ${done}`, 530, 292, { weight: 700, size: 18 });
        p.text(done ? `${(steps / done).toFixed(1)} steps per object` : "counting…", 530, 318);
        say(belief[0] === obj[0] && belief[1] === obj[1] ? "Belief matches the world." : "Belief is out of date: the object has moved.");
      },
    };
  };

  /* I: action chunking */
  FIGURES.I = ({ c, p, say }) => {
    const sig = (t) => 78 * Math.sin(t * 1.5) + 42 * Math.sin(t * 3.7 + 1) + (Math.sin(t * 0.7) > 0.55 ? 36 : 0);
    const step = 0.05;
    let t, y, plan, i, hist, err, calls, clock;
    const reset = () => {
      t = y = i = err = calls = clock = 0;
      plan = [];
      hist = [];
    };
    reset();
    return {
      control: { min: 1, max: 40, step: 1, value: 14, show: (v) => `${v} actions` },
      change: reset,
      frame(dt, n) {
        clock += Math.min(dt, 0.1);
        while (clock > step) {
          clock -= step;
          if (i >= plan.length) {
            const now = sig(t), vel = (sig(t) - sig(t - step)) / step;
            plan = Array.from({ length: n }, (_, k) => now + vel * (k + 1) * step * Math.exp(-k * 0.05));
            i = 0;
            calls++;
          }
          y = lerp(y, plan[i++], 0.55);
          t += step;
          hist.push([t, sig(t), y, i === 1]);
          if (hist.length > 170) hist.shift();
          const e = hist.map((h) => (h[1] - h[2]) ** 2);
          err = Math.sqrt(e.reduce((a, b) => a + b) / e.length);
        }
        const X = (q) => 610 - (t - q) * 70;
        const Y = (q) => 190 - q;
        hist.filter((h) => h[3]).forEach((h) => p.line([[X(h[0]), 62], [X(h[0]), 322]], c.line, 1.5));
        p.line(hist.map((h) => [X(h[0]), Y(h[1])]), c.warm, 2.5);
        p.line(hist.map((h) => [X(h[0]), Y(h[2])]), c.accent, 3.5);
        p.line(plan.slice(i).map((v, k) => [X(t + (k + 1) * step), Y(v)]), c.accent, 2.5, [3, 5]);
        if (hist.length) {
          p.dot(X(t), Y(sig(t)), 8, c.warm);
          p.dot(X(t), Y(y), 8, c.accent);
        }
        p.dot(26, 28, 6, c.warm);
        p.text("target", 40, 28);
        p.dot(116, 28, 6, c.accent);
        p.text("policy (dashed: committed actions)", 130, 28);
        p.text(`Tracking error ${err.toFixed(1)}`, W - 24, 28, { align: "right", weight: 700 });
        p.text("Vertical lines mark each new look at the scene", 24, H - 16, { size: 12.5, alpha: 0.75 });
        say(`${(1 / (n * step)).toFixed(1)} model calls per second`);
      },
    };
  };

  /* J: true pendulum versus an imagined rollout */
  FIGURES.J = ({ c, p, say }) => {
    const HORIZON = 6;
    let real, dream, t, errs, sync, peak;
    const step = (s, grav, fric, dt) => {
      const a = -grav * Math.sin(s[0]) - fric * s[1] + 2.4 * Math.cos(1.3 * s[2]);
      const w = s[1] + a * dt;
      return [s[0] + w * dt, w, s[2] + dt];
    };
    const reset = () => {
      real = [1.9, 0, 0];
      dream = real.slice();
      t = sync = peak = 0;
      errs = [];
    };
    const tip = (s, x) => [x + 118 * Math.sin(s[0]), 150 + 118 * Math.cos(s[0])];
    reset();
    return {
      control: { min: 0, max: 0.3, step: 0.01, value: 0.08, show: (v) => `${Math.round(v * 100)}%` },
      change: reset,
      frame(dt, e) {
        const n = 6;
        for (let k = 0; k < n; k++) {
          real = step(real, 6, 0.12, dt / n);
          dream = step(dream, 6 * (1 - e), 0.12 * (1 + 2 * e), dt / n);
        }
        t += dt;
        if (t - sync > HORIZON) {
          dream = real.slice();
          sync = t;
        }
        const [a, b] = [tip(real, 165), tip(dream, 165)];
        const err = Math.hypot(a[0] - b[0], a[1] - b[1]) / 118;
        errs.push([t, err, t === sync]);
        while (errs[0][0] < t - 12) errs.shift();
        peak = Math.max(...errs.map((q) => q[1]));
        p.line([[165, 150], b], c.warm, 4, [7, 6]);
        p.dot(...b, 17, c.warm, 0.55);
        p.line([[165, 150], a], c.accent, 5);
        p.dot(...a, 17, c.accent);
        p.dot(165, 150, 6, c.ink);
        p.dot(26, 24, 6, c.accent);
        p.text("reality", 40, 24);
        p.dot(116, 24, 6, c.warm);
        p.text("imagination", 130, 24);
        const [x0, x1, y0, y1] = [360, 736, 60, 300];
        const top = Math.max(0.2, peak * 1.15);
        const X = (q) => x1 - ((t - q) / 12) * (x1 - x0);
        const Y = (q) => y1 - (q / top) * (y1 - y0);
        p.text("Prediction error over time", x0, 36, { weight: 700 });
        p.box(x0, y0, x1 - x0, y1 - y0, { stroke: c.line });
        errs.filter((q) => q[2]).forEach((q) => {
          p.line([[X(q[0]), y0], [X(q[0]), y1]], c.ink, 1.5, [3, 5]);
          p.text("re-sync", X(q[0]) + 5, y0 + 13, { size: 12, alpha: 0.8 });
        });
        p.line(errs.map((q) => [X(q[0]), Y(q[1])]), c.warm, 3);
        p.text(`Imagining for ${(t - sync).toFixed(1)} s`, x0, 326);
        p.text(`error ${err.toFixed(2)}`, x1, 326, { align: "right", weight: 700 });
        say(e === 0 ? "A perfect model: imagination and reality coincide." : `Physics learned ${Math.round(e * 100)}% wrong`);
      },
    };
  };

  /* K: egocentric views written into an allocentric map */
  FIGURES.K = ({ g, c, p, say }) => {
    const plan = [
      "##############################",
      "#.........#........#.........#",
      "#.........#........#.........#",
      "#....................##......#",
      "#.........#........#.........#",
      "####..#####........#####..####",
      "#..........................#.#",
      "#....##....................#.#",
      "#....##....#....#............#",
      "#..........#....#............#",
      "#..........######.......###..#",
      "#............................#",
      "##############################",
    ];
    const S = 24;
    const [C, R] = [plan[0].length, plan.length];
    const [ox, oy] = [(W - C * S) / 2, 24];
    const wall = (x, y) => (plan[y | 0] || "")[x | 0] !== ".";
    const tour = [[3, 3], [8, 3.5], [12, 3.5], [14, 3], [14.5, 7], [20, 7.5], [25, 6.8], [25, 3], [21.3, 2], [25, 3], [25, 7], [22, 9.5], [17.8, 11.3], [9.5, 11.4], [3, 11], [3, 6.8], [4.8, 6], [4.8, 3.5]];
    let seen, me, leg, dir;
    const reset = () => {
      seen = new Set();
      me = tour[0].slice();
      leg = 1;
      dir = 0;
    };
    reset();
    const open = plan.join("").split(".").length - 1;
    return {
      control: { min: 20, max: 180, step: 5, value: 70, show: (v) => `${v}°` },
      change: reset,
      frame(dt, fov) {
        const to = tour[leg];
        const [dx, dy] = [to[0] - me[0], to[1] - me[1]];
        const d = Math.hypot(dx, dy);
        if (d < 0.12) leg = (leg + 1) % tour.length;
        else {
          let turn = Math.atan2(dy, dx) - dir;
          turn = Math.atan2(Math.sin(turn), Math.cos(turn));
          dir += clamp(turn, -3.2 * dt, 3.2 * dt);
          if (Math.abs(turn) < 0.6) {
            const v = Math.min(d, 2.6 * dt);
            me[0] += (dx / d) * v;
            me[1] += (dy / d) * v;
          }
        }
        const half = (fov * Math.PI) / 360;
        const rays = [];
        for (let a = -half; a <= half + 1e-6; a += half / 45) {
          let r = 0;
          while (r < 8) {
            const [x, y] = [me[0] + r * Math.cos(dir + a), me[1] + r * Math.sin(dir + a)];
            seen.add(`${x | 0},${y | 0}`);
            if (wall(x, y)) break;
            r += 0.12;
          }
          rays.push([ox + (me[0] + r * Math.cos(dir + a)) * S, oy + (me[1] + r * Math.sin(dir + a)) * S]);
        }
        let known = 0;
        for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) {
          const vis = seen.has(`${x},${y}`);
          const w = plan[y][x] === "#";
          if (vis && !w) known++;
          g.globalAlpha = vis ? (w ? 0.8 : 0.14) : 0.5;
          g.fillStyle = vis ? (w ? c.ink : c.accent) : c.fog;
          g.fillRect(ox + x * S, oy + y * S, S - 1, S - 1);
        }
        g.globalAlpha = 0.38;
        g.fillStyle = c.warm;
        g.beginPath();
        g.moveTo(ox + me[0] * S, oy + me[1] * S);
        rays.forEach((q) => g.lineTo(...q));
        g.fill();
        g.globalAlpha = 1;
        p.dot(ox + me[0] * S, oy + me[1] * S, 8, c.accent);
        p.dot(ox + me[0] * S + 5 * Math.cos(dir), oy + me[1] * S + 5 * Math.sin(dir), 3, c.bg);
        say(`${Math.round((100 * known) / open)}% of the floor remembered`);
      },
    };
  };

  /* L: alignment from local communication */
  FIGURES.L = ({ g, c, p, say }) => {
    const rand = rng(5);
    const B = Array.from({ length: 60 }, () => ({ x: rand() * W, y: rand() * H, a: rand() * 6.283 }));
    return {
      control: { min: 10, max: 160, step: 5, value: 70, show: (v) => v },
      change: () => B.forEach((b) => (b.a = rand() * 6.283)),
      frame(dt, range) {
        let links = 0;
        g.strokeStyle = c.accent;
        g.lineWidth = 1;
        const next = B.map((b) => {
          let [sx, sy] = [Math.cos(b.a), Math.sin(b.a)];
          B.forEach((o) => {
            if (o === b) return;
            const d = Math.hypot(o.x - b.x, o.y - b.y);
            if (d < range) {
              sx += Math.cos(o.a);
              sy += Math.sin(o.a);
              if (o.x > b.x) {
                links++;
                g.globalAlpha = 0.3 * (1 - d / range);
                g.beginPath();
                g.moveTo(b.x, b.y);
                g.lineTo(o.x, o.y);
                g.stroke();
              }
            }
          });
          const want = Math.atan2(sy, sx);
          const turn = Math.atan2(Math.sin(want - b.a), Math.cos(want - b.a));
          return b.a + turn * Math.min(1, 3 * dt) + rand.normal() * 0.35 * Math.sqrt(dt);
        });
        g.globalAlpha = 1;
        let [mx, my] = [0, 0];
        B.forEach((b, i) => {
          b.a = next[i];
          b.x = (b.x + 62 * dt * Math.cos(b.a) + W) % W;
          b.y = (b.y + 62 * dt * Math.sin(b.a) + H) % H;
          mx += Math.cos(b.a);
          my += Math.sin(b.a);
          g.save();
          g.translate(b.x, b.y);
          g.rotate(b.a);
          g.fillStyle = c.accent;
          g.beginPath();
          g.moveTo(10, 0);
          g.lineTo(-7, 6);
          g.lineTo(-4, 0);
          g.lineTo(-7, -6);
          g.fill();
          g.restore();
        });
        const order = Math.hypot(mx, my) / B.length;
        p.box(16, 14, 236, 52, { fill: c.bg, stroke: c.line });
        p.text(`Alignment ${Math.round(order * 100)}%`, 30, 32, { weight: 700 });
        p.box(30, 46, 208, 8, { fill: c.line, r: 4 });
        p.box(30, 46, Math.max(8, 208 * order), 8, { fill: c.warm, r: 4 });
        say(`${links} active links, ${((2 * links) / B.length).toFixed(1)} neighbours each`);
      },
    };
  };

  /* M: block-DCT quantisation */
  FIGURES.M = ({ g, c, p, say }) => {
    const N = 160;
    const src = new Float64Array(N * N);
    const noise = rng(3);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let v = 205 - y * 0.55;
      const ridge = 92 + 16 * Math.sin(x / 17) + 9 * Math.sin(x / 6.3);
      if (y > ridge) v = 92 - (y - ridge) * 0.5 + 10 * Math.sin(x / 3 + y / 5);
      if (Math.hypot(x - 112, y - 38) < 17) v = 248;
      if (x > 34 && x < 62 && y > 74 && y < 128) v = (x > 41 && x < 47 && y > 84 && y < 94) || (x > 51 && x < 57 && y > 84 && y < 94) ? 235 : 48;
      if (y > 60 && y <= 74 && Math.abs(x - 48) < y - 58) v = 128;
      src[y * N + x] = clamp(v + noise.normal() * 2, 0, 255);
    }
    const cos = Array.from({ length: 8 }, (_, u) => Array.from({ length: 8 }, (_, x) => (u ? 0.5 : Math.SQRT1_2 / 2) * Math.cos(((2 * x + 1) * u * Math.PI) / 16)));
    const bitmap = (px) => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = N;
      const q = cv.getContext("2d");
      const im = q.createImageData(N, N);
      px.forEach((v, i) => im.data.set([v, v, v, 255], i * 4));
      q.putImageData(im, 0, 0);
      return cv;
    };
    const original = bitmap(src);
    let rebuilt, psnr, kept, split = 0.5;
    const code = (q) => {
      const out = new Float64Array(N * N);
      kept = 0;
      for (let by = 0; by < N; by += 8) for (let bx = 0; bx < N; bx += 8) {
        const F = [];
        for (let u = 0; u < 8; u++) for (let v = 0; v < 8; v++) {
          let s = 0;
          for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) s += (src[(by + y) * N + bx + x] - 128) * cos[u][y] * cos[v][x];
          const width = 1 + q * (1 + 0.6 * (u + v));
          const level = Math.round(s / width);
          if (level) kept++;
          F.push(level * width);
        }
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
          let s = 0;
          for (let u = 0; u < 8; u++) for (let v = 0; v < 8; v++) if (F[u * 8 + v]) s += F[u * 8 + v] * cos[u][y] * cos[v][x];
          out[(by + y) * N + bx + x] = clamp(s + 128, 0, 255);
        }
      }
      const mse = out.reduce((s, v, i) => s + (v - src[i]) ** 2, 0) / out.length;
      psnr = 10 * Math.log10((255 * 255) / mse);
      rebuilt = bitmap(out);
    };
    code(18);
    let t = 0, held = 0;
    return {
      control: { min: 1, max: 80, step: 1, value: 18, show: (v) => v },
      change: code,
      pointer(x) {
        split = clamp((x - 24) / 320, 0.02, 0.98);
        held = 3;
      },
      frame(dt) {
        held -= dt;
        if (held < 0) split = lerp(split, 0.5 + 0.3 * Math.sin((t += dt) * 0.8), 0.06);
        const S = 320;
        g.imageSmoothingEnabled = false;
        g.drawImage(rebuilt, 24, 20, S, S);
        g.drawImage(original, 0, 0, N * split, N, 24, 20, S * split, S);
        p.line([[24 + S * split, 20], [24 + S * split, 340]], c.warm, 3);
        p.box(30, 26, 72, 22, { fill: "rgba(0,0,0,.6)", r: 5 });
        p.text("original", 66, 38, { fill: "#fff", size: 12.5, align: "center" });
        p.box(282, 26, 56, 22, { fill: "rgba(0,0,0,.6)", r: 5 });
        p.text("coded", 310, 38, { fill: "#fff", size: 12.5, align: "center" });
        p.text("PSNR", 390, 74, { alpha: 0.75 });
        p.text(`${psnr.toFixed(1)} dB`, 390, 104, { size: 30, weight: 700 });
        const share = kept / (N * N);
        p.text("Coefficients kept", 390, 168, { alpha: 0.75 });
        p.text(`${(100 * share).toFixed(1)}%`, 390, 198, { size: 30, weight: 700 });
        p.box(390, 224, 330, 10, { fill: c.line, r: 5 });
        p.box(390, 224, Math.max(10, 330 * share), 10, { fill: c.accent, r: 5 });
        p.text("Move your pointer over the image to compare", 390, 286, { size: 13, alpha: 0.8 });
        say("PSNR is computed against the original image");
      },
    };
  };

  /* N: split conformal prediction */
  FIGURES.N = ({ g, c, p, say }) => {
    const truth = (x) => 62 * Math.sin(x * 5.2) + 26 * Math.sin(x * 11);
    const model = (x) => 55 * Math.sin(x * 5.2 + 0.25) + 6;
    let rand, scores, pts, inside, total, clock;
    const draw = () => {
      const x = rand();
      return [x, truth(x) + rand.normal() * 13];
    };
    const reset = () => {
      rand = rng(17);
      scores = Array.from({ length: 200 }, draw).map(([x, y]) => Math.abs(y - model(x))).sort((a, b) => a - b);
      pts = [];
      inside = total = clock = 0;
    };
    reset();
    return {
      control: { min: 50, max: 98, step: 1, value: 90, show: (v) => `${v}%` },
      change: reset,
      frame(dt, level) {
        const q = scores[Math.min(scores.length - 1, Math.ceil((scores.length + 1) * (level / 100)) - 1)];
        clock += dt;
        if (clock > 0.06 && total < 3000) {
          clock = 0;
          const [x, y] = draw();
          const ok = Math.abs(y - model(x)) <= q;
          total++;
          inside += ok;
          pts.push([x, y, ok]);
          if (pts.length > 170) pts.shift();
        }
        const X = (x) => 24 + x * 540;
        const Y = (y) => 180 - y * 1.15;
        const xs = Array.from({ length: 81 }, (_, i) => i / 80);
        g.fillStyle = c.accent;
        g.globalAlpha = 0.17;
        g.beginPath();
        xs.forEach((x) => g.lineTo(X(x), Y(model(x) + q)));
        xs.slice().reverse().forEach((x) => g.lineTo(X(x), Y(model(x) - q)));
        g.fill();
        g.globalAlpha = 1;
        p.line(xs.map((x) => [X(x), Y(model(x))]), c.accent, 2.5);
        pts.forEach(([x, y, ok], i) => p.dot(X(x), Y(y), 3.6, ok ? c.accent : c.bad, 0.3 + (0.7 * i) / pts.length));
        const cov = total ? inside / total : 0;
        p.text("Target", 596, 60, { alpha: 0.75 });
        p.text(`${level}%`, 596, 88, { size: 28, weight: 700 });
        p.text("Measured", 596, 144, { alpha: 0.75 });
        p.text(total ? `${(100 * cov).toFixed(1)}%` : "–", 596, 172, { size: 28, weight: 700, fill: c.accent });
        p.text(`${total} test points`, 596, 202, { size: 13 });
        p.text("Interval half-width", 596, 258, { alpha: 0.75 });
        p.text(q.toFixed(1), 596, 286, { size: 22, weight: 700 });
        say("Calibrated on 200 held-out points");
      },
    };
  };

  /* O: mean versus geometric median under Byzantine reports */
  FIGURES.O = ({ g, c, p, say }) => {
    const n = 15;
    let rand = rng(9);
    let noise = Array.from({ length: n }, () => [rand.normal() * 17, rand.normal() * 17]);
    let t = 0, clock = 0;
    let mean = [0, 0], med = [0, 0];
    const robots = Array.from({ length: n }, (_, i) => [70 + (i % 5) * 34, 92 + ((i / 5) | 0) * 72]);
    return {
      control: { min: 0, max: 10, step: 1, value: 4, show: (v) => `${v} of ${n}` },
      frame(dt, bad) {
        t += dt;
        clock += dt;
        if (clock > 0.12) {
          clock = 0;
          noise = noise.map((q) => q.map((v) => v * 0.85 + rand.normal() * 9));
        }
        const target = [430 + 60 * Math.cos(t * 0.5), 185 + 55 * Math.sin(t * 0.8)];
        const lie = [668, 70 + 20 * Math.sin(t)];
        const reports = noise.map((q, i) => (i < bad ? [lie[0] + q[0] * 0.5, lie[1] + q[1] * 0.5] : [target[0] + q[0], target[1] + q[1]]));
        const m = [0, 1].map((k) => reports.reduce((s, r) => s + r[k], 0) / n);
        let w = m.slice();
        for (let i = 0; i < 40; i++) {
          let [sx, sy, s] = [0, 0, 0];
          reports.forEach((r) => {
            const u = 1 / Math.max(1e-3, Math.hypot(r[0] - w[0], r[1] - w[1]));
            sx += u * r[0];
            sy += u * r[1];
            s += u;
          });
          w = [sx / s, sy / s];
        }
        mean = mean[0] ? mean.map((v, i) => lerp(v, m[i], 0.15)) : m;
        med = med[0] ? med.map((v, i) => lerp(v, w[i], 0.15)) : w;
        reports.forEach((r, i) => {
          g.globalAlpha = 0.18;
          p.line([robots[i], r], i < bad ? c.bad : c.accent, 1);
          g.globalAlpha = 1;
          p.dot(...r, 4, i < bad ? c.bad : c.accent, 0.8);
        });
        robots.forEach(([x, y], i) => {
          p.box(x - 12, y - 11, 24, 22, { fill: i < bad ? c.bad : c.accent, r: 6 });
          p.dot(x - 4.5, y - 2, 2.6, "#fff");
          p.dot(x + 4.5, y - 2, 2.6, "#fff");
        });
        g.strokeStyle = c.ink;
        g.lineWidth = 2.5;
        [9, 18].forEach((r) => {
          g.beginPath();
          g.arc(...target, r, 0, 7);
          g.stroke();
        });
        const mark = (q, col) => {
          p.dot(...q, 12, c.bg);
          p.dot(...q, 9, col);
        };
        mark(mean, c.warm);
        mark(med, c.accent);
        const err = (q) => Math.hypot(q[0] - target[0], q[1] - target[1]).toFixed(0);
        p.dot(270, 330, 7, c.warm);
        p.text(`Average: error ${err(mean)}`, 284, 330, { weight: 600 });
        p.dot(470, 330, 7, c.accent);
        p.text(`Geometric median: error ${err(med)}`, 484, 330, { weight: 600 });
        p.text("Team", 58, 48, { weight: 700 });
        say(bad > n / 2 ? "Attackers hold the majority: no aggregation rule can help." : bad === 0 ? "Everyone is honest." : `${n - bad} honest reports, ${bad} false`);
      },
    };
  };

  /* Q: Wilson intervals and how often the ranking is wrong */
  FIGURES.Q = ({ c, p, say }) => {
    const truth = [0.7, 0.6];
    const names = ["Policy A", "Policy B"];
    let rand, runs, wrong, now, clock;
    const wilson = (k, n) => {
      const z = 1.96, q = k / n, d = 1 + (z * z) / n;
      const mid = (q + (z * z) / (2 * n)) / d;
      const half = (z * Math.sqrt((q * (1 - q)) / n + (z * z) / (4 * n * n))) / d;
      return [mid - half, mid + half];
    };
    const reset = () => {
      rand = rng(33);
      runs = wrong = 0;
      clock = 9;
      now = null;
    };
    reset();
    const once = (n) => truth.map((q) => {
      let k = 0;
      for (let i = 0; i < n; i++) k += rand() < q;
      return k;
    });
    return {
      control: { min: 5, max: 400, step: 5, value: 20, show: (v) => v },
      change: reset,
      frame(dt, n) {
        clock += dt;
        if (runs < 4000) for (let i = 0; i < 4; i++) {
          const [a, b] = once(n);
          runs++;
          wrong += b >= a;
        }
        if (clock > 1.3) {
          clock = 0;
          now = once(n);
        }
        const X = (q) => 130 + q * 590;
        [0, 0.25, 0.5, 0.75, 1].forEach((q) => {
          p.line([[X(q), 50], [X(q), 214]], c.line, 1);
          p.text(`${q * 100}%`, X(q), 232, { align: "center", size: 12.5, alpha: 0.8 });
        });
        p.text("Reported success rate, one experiment", 24, 26, { weight: 700 });
        now.forEach((k, i) => {
          const y = 92 + i * 76;
          const col = i ? c.warm : c.accent;
          const [lo, hi] = wilson(k, n);
          p.text(names[i], 24, y, { weight: 700 });
          p.box(X(lo), y - 10, X(hi) - X(lo), 20, { fill: col, alpha: 0.3, r: 10 });
          p.dot(X(k / n), y, 9, col);
          p.line([[X(truth[i]), y - 23], [X(truth[i]), y + 23]], c.ink, 2.5, [4, 4]);
          p.text(`${k}/${n}`, X(k / n), y - 26, { align: "center", size: 12.5 });
        });
        p.text("Dashed line: true rate", 720, 26, { align: "right", size: 13 });
        const share = wrong / runs;
        p.text(`A fails to come out ahead in ${(100 * share).toFixed(1)}% of ${runs} repeated experiments`, 24, 278, { weight: 700, size: 16 });
        p.box(24, 300, 696, 14, { fill: c.line, r: 7 });
        p.box(24, 300, Math.max(14, 696 * share), 14, { fill: c.bad, r: 7 });
        const [a, b] = now.map((k) => wilson(k, n));
        say(a[0] > b[1] ? "In this run the intervals are separate." : "In this run the intervals overlap.");
      },
    };
  };

  /* R: data loading versus GPU time */
  FIGURES.R = ({ c, p, say }) => {
    const LOAD = 2.4, GPU = 0.45, CAP = 8;
    let work, queue, gpu, busy, total, hist, batches, rand;
    const reset = (n) => {
      rand = rng(2);
      work = Array.from({ length: n }, (_, i) => ({ left: LOAD * ((i + 1) / n), size: LOAD }));
      queue = gpu = busy = total = batches = 0;
      hist = [];
    };
    reset(3);
    return {
      control: { min: 1, max: 10, step: 1, value: 3, show: (v) => v },
      change: reset,
      frame(dt, n) {
        work.forEach((w) => {
          w.left -= dt;
          if (w.left <= 0) {
            if (queue < CAP) {
              queue++;
              w.size = w.left = LOAD * (0.7 + 0.6 * rand());
            } else w.left = 0;
          }
        });
        if (gpu <= 0 && queue > 0) {
          queue--;
          gpu = GPU;
          batches++;
        }
        hist.push([dt, gpu > 0 ? dt : 0]);
        gpu -= dt;
        while (hist.length > 700) hist.shift();
        total = hist.reduce((s, q) => s + q[0], 0);
        busy = hist.reduce((s, q) => s + q[1], 0);
        const util = total ? busy / total : 0;
        p.text("CPU workers", 24, 28, { weight: 700 });
        work.forEach((w, i) => {
          const y = 48 + i * 29;
          p.box(24, y, 190, 21, { stroke: c.line, r: 6 });
          p.box(24, y, Math.max(8, 190 * clamp(1 - w.left / w.size, 0, 1)), 21, { fill: w.left <= 0 ? c.line : c.accent, r: 6 });
        });
        p.text("Queue", 270, 28, { weight: 700 });
        for (let i = 0; i < CAP; i++) p.box(270, 48 + (CAP - 1 - i) * 34, 90, 28, { fill: i < queue ? c.warm : null, stroke: c.line, r: 6 });
        p.text("GPU", 420, 28, { weight: 700 });
        p.box(420, 48, 310, 96, { fill: gpu > 0 ? c.accent : null, stroke: gpu > 0 ? c.accent : c.bad, width: 2.5, r: 12 });
        p.text(gpu > 0 ? `training on batch ${batches}` : "idle, waiting for data", 575, 97, { align: "center", weight: 700, size: 17, fill: gpu > 0 ? "#fff" : c.bad });
        p.text("Utilisation", 420, 186, { alpha: 0.75 });
        p.text(`${Math.round(util * 100)}%`, 420, 220, { size: 34, weight: 700 });
        p.box(420, 252, 310, 12, { fill: c.line, r: 6 });
        p.box(420, 252, Math.max(12, 310 * util), 12, { fill: util > 0.9 ? c.accent : c.warm, r: 6 });
        p.text(`Loading takes ${(LOAD / GPU).toFixed(1)}× as long as a training step`, 420, 296, { size: 13 });
        say(n < LOAD / GPU ? "Bottleneck: data loading" : "Bottleneck: the GPU, which is what you want");
      },
    };
  };

  /* S: the research funnel */
  FIGURES.S = ({ c, p, say }) => {
    const gates = ["Idea", "Hypothesis", "Pilot", "Full study", "Paper"];
    const X = (i) => 80 + i * 150;
    const rand = rng(12);
    let ideas, count, stopped, clock;
    const reset = () => {
      ideas = [];
      count = gates.map(() => 0);
      stopped = gates.map(() => 0);
      clock = 0;
    };
    reset();
    return {
      control: { min: 0.1, max: 0.9, step: 0.05, value: 0.6, show: (v) => `${Math.round(v * 100)}%` },
      change: reset,
      frame(dt, strict) {
        clock += dt;
        if (clock > 0.28) {
          clock = 0;
          ideas.push({ x: X(0) - 40, y: 120 + rand() * 90, good: rand(), gate: 0, vy: 0 });
          count[0]++;
        }
        ideas.forEach((q) => {
          if (q.vy) {
            q.vy += 420 * dt;
            q.y += q.vy * dt;
            return;
          }
          q.x += 105 * dt;
          if (q.gate < 4 && q.x > X(q.gate + 1)) {
            q.gate++;
            const pass = [0, 0.75, null, 0.25 + 0.7 * q.good, 1][q.gate];
            const ok = q.gate === 2 ? q.good * 0.8 + rand() * 0.2 > strict : rand() < pass;
            if (q.gate === 4 || ok) count[q.gate]++;
            else {
              stopped[q.gate]++;
              q.vy = 30;
            }
          }
        });
        ideas = ideas.filter((q) => q.x < W + 20 && q.y < 262);
        gates.forEach((s, i) => {
          const half = 78 - i * 11;
          p.line([[X(i), 165 - half], [X(i), 165 + half]], i ? c.accent : c.line, 4);
          p.text(s, X(i), 42, { align: "center", weight: 700 });
          p.text(String(count[i]), X(i), 66, { align: "center", size: 18, weight: 700, fill: c.accent });
          if (stopped[i]) p.text(`${stopped[i]} stopped`, X(i), 284, { align: "center", size: 13, fill: c.bad });
        });
        ideas.forEach((q) => {
          const squeeze = 1 - 0.12 * clamp((q.x - X(0)) / 150, 0, 4);
          const y = q.vy ? q.y : 165 + (q.y - 165) * squeeze;
          p.dot(q.x, y, 6, q.vy ? c.bad : c.warm, q.vy ? 0.55 : 1);
        });
        const finish = count[3] ? (100 * count[4]) / count[3] : 0;
        p.text(`Full studies that end in a paper: ${Math.round(finish)}%`, W / 2, 326, { align: "center", weight: 700, size: 16 });
        say(`${count[3]} full studies started`);
      },
    };
  };

  /* ── Mounting ─────────────────────────────────────────────────────── */
  const palette = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    return dark
      ? { ink: "#e8eaed", bg: "#1c1c1d", line: "rgba(255,255,255,.17)", accent: "#2bb8b0", accentSoft: "rgba(43,184,176,.24)", warm: "#f0924a", warmSoft: "rgba(240,146,74,.24)", bad: "#ff6b6b", fog: "#000" }
      : { ink: "#1f2733", bg: "#fff", line: "rgba(20,30,50,.15)", accent: "#0b7f7a", accentSoft: "rgba(11,127,122,.15)", warm: "#d9661f", warmSoft: "rgba(217,102,31,.15)", bad: "#c62f3b", fog: "#4a5362" };
  };

  const mount = (root) => {
    const make = FIGURES[root.dataset.viz];
    const canvas = root.querySelector("canvas");
    if (!make || !canvas) return;
    const g = canvas.getContext("2d");
    const c = palette();
    const slider = root.querySelector("input[type=range]");
    const shown = root.querySelector(".lv-value");
    const status = root.querySelector(".lv-status");
    const button = root.querySelector(".lv-toggle");
    const say = (s) => {
      if (status.textContent !== s) status.textContent = s;
    };
    const fig = make({ g, c, p: pen(g, c), say });
    const k = fig.control;
    ["min", "max", "step", "value"].forEach((a) => (slider[a] = k[a]));
    let value = k.value;
    const label = () => {
      shown.textContent = k.show(value);
      slider.setAttribute("aria-valuetext", k.show(value));
    };
    label();

    const paint = (dt) => {
      const scale = canvas.width / W;
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.clearRect(0, 0, W, H);
      fig.frame(dt, value);
    };
    const resize = () => {
      const width = canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1);
      if (!width || Math.abs(canvas.width - width) < 1) return;
      canvas.width = width;
      canvas.height = (width * H) / W;
      paint(0);
    };

    let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false, raf = 0, last = 0;
    const loop = (now) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      paint(dt);
      schedule();
    };
    const schedule = () => {
      if (playing && visible && !raf) raf = requestAnimationFrame(loop);
      if (!playing || !visible) last = 0;
    };
    const drawButton = () => {
      button.innerHTML = playing ? '<i class="fa-solid fa-pause"></i> Pause' : '<i class="fa-solid fa-play"></i> Play';
    };
    drawButton();
    button.addEventListener("click", () => {
      playing = !playing;
      drawButton();
      schedule();
    });
    slider.addEventListener("input", () => {
      value = Number(slider.value);
      label();
      if (fig.change) fig.change(value);
      if (!playing) paint(0.016);
    });
    if (fig.pointer) {
      canvas.style.cursor = "crosshair";
      canvas.addEventListener(root.dataset.viz === "A" ? "click" : "pointermove", (e) => {
        const r = canvas.getBoundingClientRect();
        fig.pointer(((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H);
        if (!playing) paint(0.016);
      });
    }
    new MutationObserver(() => {
      Object.assign(c, palette());
      if (!playing) paint(0);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      schedule();
    }).observe(canvas);
    resize();
  };

  const start = () => document.querySelectorAll("[data-viz]").forEach(mount);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
