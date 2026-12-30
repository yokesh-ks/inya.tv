// Textures a video redraws or a model's options change. A .glb holds a still copy; the
// loader swaps in the canvas again, so redraw(material.map, ...) keeps working.
import { textured } from "./materials.js";
import { ctex, hash } from "./util.js";

export const ICONS = { file: "\u{1F4C1}", shell: ">_", network: "\u{1F310}", card: "\u{1F4B3}", memory: "\u{1F9E0}", token: "\u{1F511}" };

const LIVE = {
  // the agent's expression, over its visor; draws nothing until given a mood
  face: {
    size: [360, 176],
    draw: () => (g, w, h, mood) => {
      g.clearRect(0, 0, w, h); if (!mood) return;
      g.strokeStyle = g.fillStyle = "#eaffff"; g.lineWidth = 13; g.lineCap = "round";
      [132, 228].forEach(x => {
        g.beginPath();
        if (mood === "dizzy") { g.moveTo(x - 17, 42); g.lineTo(x + 17, 76); g.moveTo(x + 17, 42); g.lineTo(x - 17, 76); g.stroke(); }
        else if (mood === "sly") { g.moveTo(x - 22, 56); g.lineTo(x + 22, 66); g.stroke(); }
        else { g.ellipse(x, 62, mood === "worry" ? 17 : 14, mood === "worry" ? 21 : 24, 0, 0, 7); g.fill(); }
      });
      g.beginPath();
      if (mood === "smile" || mood === "sly") g.arc(180, 100, 30, .3, Math.PI - .3);
      else if (mood === "o" || mood === "dizzy") g.arc(180, 126, 15, 0, 7);
      else g.arc(180, 152, 30, Math.PI + .45, 2 * Math.PI - .45);
      g.stroke();
    },
  },
  // the big code screen: "code", or "bad|TEXT", "ok|TEXT", "info|TEXT"
  monitor: {
    size: [420, 272],
    draw: () => (g, w, h, s = "code") => {
      const [mode, label] = String(s).split("|");
      g.fillStyle = mode === "bad" ? "#3a1518" : mode === "ok" ? "#123524" : "#101a26"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#2b3544"; g.fillRect(0, 0, w, 28);
      ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(18 + i * 24, 14, 7, 0, 7); g.fill(); });
      if (label) {
        g.fillStyle = mode === "bad" ? "#ff7b7b" : mode === "ok" ? "#6dff9a" : "#8fdcff";
        g.font = "900 " + (label.length > 8 ? 60 : 92) + "px Arial"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText(label, w / 2, h / 2 + 14); return;
      }
      for (let i = 0; i < 7; i++) { g.fillStyle = ["#6dff9a", "#8fdcff", "#ffd84a"][i % 3]; g.fillRect(24 + (i % 3) * 22, 48 + i * 30, 110 + hash(i) * 210, 14); }
    },
  },
  tile: {
    size: [160, 160],
    draw: ({ icon = "file", state = "green" }) => (g, w, h, s = state) => {
      const red = s === "red";
      g.clearRect(0, 0, w, h);
      g.fillStyle = red ? "#2a1517" : "#122019"; g.fillRect(0, 0, w, h);
      g.strokeStyle = red ? "#ef4b45" : "#46c46a"; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = red ? "#ff8a8a" : "#a5f0b5"; g.font = "900 100px Arial"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(ICONS[icon], w / 2, h / 2 + 6);
      if (red) { g.strokeStyle = "#ff3b3b"; g.lineWidth = 14; g.beginPath(); g.moveTo(14, 14); g.lineTo(w - 14, h - 14); g.moveTo(w - 14, 14); g.lineTo(14, h - 14); g.stroke(); }
    },
  },
  screen: {
    size: [256, 160],
    draw: ({ lines = ["$ run_task()", "> ok"] }) => g => {
      g.fillStyle = "#101216"; g.fillRect(0, 0, 256, 160); g.fillStyle = "#3a3d44"; g.fillRect(0, 0, 256, 20);
      ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(14 + i * 18, 10, 5, 0, 7); g.fill(); });
      g.fillStyle = "#7ee787"; g.font = "700 38px monospace";
      lines.forEach((line, i) => g.fillText(line, 12, 62 + i * 44));
    },
  },
  checklist: {
    size: [176, 240],
    draw: ({ items = 5 }) => g => {
      g.fillStyle = "#faf7ee"; g.fillRect(0, 0, 176, 240);
      for (let i = 0; i < items; i++) {
        const y = 34 + i * 200 / items;
        g.strokeStyle = "#2fae5f"; g.lineWidth = 8; g.beginPath(); g.moveTo(22, y); g.lineTo(32, y + 10); g.lineTo(50, y - 10); g.stroke();
        g.strokeStyle = "#9b968a"; g.lineWidth = 5; g.beginPath(); g.moveTo(64, y); g.lineTo(156, y); g.stroke();
      }
    },
  },
  // scrolling digits over the globe; draw with a number to show them
  globeData: {
    size: [256, 128],
    draw: () => (g, w, h, off) => {
      g.clearRect(0, 0, w, h); if (off === undefined) return;
      g.fillStyle = "rgba(255,255,255,.55)"; g.font = "16px monospace";
      for (let i = 0; i < 8; i++) g.fillText("01 10 11 00", (off * 40 + i * 70) % 300 - 40, 10 + i * 16);
    },
  },
  // remembered passwords; draw with 0..1 to fade them
  memoryWords: {
    size: [128, 128],
    draw: () => (g, w, h, u = 0) => {
      g.clearRect(0, 0, w, h); g.fillStyle = `rgba(60,30,0,${.8 * (1 - u)})`; g.font = "700 13px monospace";
      for (let i = 0; i < 6; i++) g.fillText("pw:" + (1000 + i * 37 + Math.floor(u * 90)), 4, 18 + i * 20);
    },
  },
};

export const liveTexture = (kind, options = {}) => ctex(...LIVE[kind].size, LIVE[kind].draw(options));
export function live(kind, options, x) {
  const m = textured(liveTexture(kind, options), x);
  m.userData.live = kind;
  return m;
}
