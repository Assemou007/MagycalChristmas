// Génère une image PNG de la carte de vœux, sans serveur ni service externe.
import { CARD_CONTENT } from "./cardContent.js";

const W = 1080;
const H = 1350;

export const CARD_STYLES = [
  {
    id: "royale",
    label: "Nuit royale",
    swatch: "linear-gradient(155deg, #0d2447 0%, #143766 48%, #04091a 100%)",
  },
  {
    id: "ivoire",
    label: "Or et ivoire",
    swatch: "linear-gradient(155deg, #f9fcff 0%, #eef5ff 55%, #e2eefc 100%)",
  },
  {
    id: "aurore",
    label: "Aurore boréale",
    swatch: "linear-gradient(155deg, #063038 0%, #0f5a63 45%, #102a5c 100%)",
  },
  {
    id: "ecarlate",
    label: "Minuit écarlate",
    swatch: "linear-gradient(155deg, #4a0d19 0%, #7a1224 52%, #16040a 100%)",
  },
];

const PALETTES = {
  royale: {
    bg: ["#071531", "#0f2a55", "#04091a"],
    glow: "rgba(232, 202, 127, 0.22)",
    frame: ["#f9efcf", "#c38e38", "#e8ca7f"],
    frameAlpha: 0.9,
    star: "rgba(226, 240, 255, 0.75)",
    starAccent: "#e8ca7f",
    monogram: "rgba(232, 202, 127, 0.7)",
    kicker: "#e8ca7f",
    name: "#f9efcf",
    body: "rgba(226, 240, 255, 0.9)",
    wish: "rgba(214, 228, 247, 0.82)",
    signature: "#e8ca7f",
    footer: "rgba(226, 240, 255, 0.55)",
    divider: "rgba(232, 202, 127, 0.6)",
    arch: true,
  },
  ivoire: {
    bg: ["#f9fcff", "#eef5ff", "#e2eefc"],
    glow: "rgba(255, 255, 255, 0.9)",
    frame: ["#c59a4a", "#8a6126", "#d9b46a"],
    frameAlpha: 0.9,
    star: "rgba(169, 118, 47, 0.35)",
    starAccent: "#b18b48",
    monogram: "rgba(158, 109, 40, 0.55)",
    kicker: "#a9762f",
    name: "#8c6424",
    body: "#3a5173",
    wish: "#4d6488",
    signature: "#8c6424",
    footer: "#4f6488",
    divider: "rgba(158, 109, 40, 0.55)",
    arch: false,
  },
  aurore: {
    bg: ["#062a31", "#0c4d59", "#0b1e45"],
    glow: "rgba(143, 227, 224, 0.28)",
    frame: ["#e6fbfa", "#8fe3e0", "#e8ca7f"],
    frameAlpha: 0.85,
    star: "rgba(230, 251, 250, 0.7)",
    starAccent: "#f5deb0",
    monogram: "rgba(200, 246, 244, 0.7)",
    kicker: "#8fe3e0",
    name: "#ffffff",
    body: "rgba(226, 248, 248, 0.92)",
    wish: "rgba(208, 242, 242, 0.84)",
    signature: "#f5deb0",
    footer: "rgba(210, 240, 242, 0.6)",
    divider: "rgba(143, 227, 224, 0.6)",
    aurora: true,
  },
  ecarlate: {
    bg: ["#3a0913", "#6d1122", "#15040a"],
    glow: "rgba(240, 196, 120, 0.22)",
    frame: ["#f9e4b8", "#c38e38", "#f0d391"],
    frameAlpha: 0.9,
    star: "rgba(255, 232, 205, 0.65)",
    starAccent: "#f0d391",
    monogram: "rgba(249, 228, 184, 0.7)",
    kicker: "#f0d391",
    name: "#fff6e6",
    body: "rgba(255, 236, 214, 0.92)",
    wish: "rgba(255, 226, 200, 0.84)",
    signature: "#f9e4b8",
    footer: "rgba(255, 226, 200, 0.58)",
    divider: "rgba(240, 211, 145, 0.6)",
    arch: true,
  },
};

function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function archPath(ctx, inset) {
  const radius = (W - inset * 2) / 2;
  const spring = inset + radius;
  ctx.beginPath();
  ctx.moveTo(inset, H - inset);
  ctx.lineTo(inset, spring);
  ctx.arc(W / 2, spring, radius, Math.PI, Math.PI * 2);
  ctx.lineTo(W - inset, H - inset);
  ctx.closePath();
}

function star4(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.3;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function tracked(ctx, text, x, y, spacing) {
  const chars = [...text];
  const widths = chars.map((char) => ctx.measureText(char).width);
  const total =
    widths.reduce((sum, width) => sum + width, 0) +
    spacing * Math.max(0, chars.length - 1);
  let cursor = x - total / 2;
  ctx.save();
  ctx.textAlign = "left";
  chars.forEach((char, index) => {
    ctx.fillText(char, cursor, y);
    cursor += widths[index] + spacing;
  });
  ctx.restore();
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

export async function ensureFonts() {
  if (!document.fonts || !document.fonts.load) return;
  try {
    await Promise.all([
      document.fonts.load('500 100px "Cormorant Garamond"'),
      document.fonts.load('600 100px "Cormorant Garamond"'),
      document.fonts.load('italic 500 100px "Cormorant Garamond"'),
      document.fonts.load('italic 600 100px "Cormorant Garamond"'),
      document.fonts.load('500 24px "Cinzel"'),
      document.fonts.load('500 30px "DM Sans"'),
    ]);
    await document.fonts.ready;
  } catch {
    // Polices de secours : l'image reste lisible.
  }
}

function paintBackground(ctx, palette, seed) {
  const base = ctx.createLinearGradient(0, 0, W * 0.35, H);
  base.addColorStop(0, palette.bg[0]);
  base.addColorStop(0.52, palette.bg[1]);
  base.addColorStop(1, palette.bg[2]);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, H * 0.2, 0, W / 2, H * 0.2, W * 0.75);
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  if (palette.aurora) {
    ctx.save();
    ctx.translate(W * 0.5, H * 0.24);
    ctx.rotate(-0.42);
    [
      { y: -20, h: 190, color: "rgba(143, 227, 224, 0.26)" },
      { y: 150, h: 120, color: "rgba(87, 199, 201, 0.2)" },
      { y: -170, h: 100, color: "rgba(167, 139, 250, 0.16)" },
    ].forEach((band) => {
      const gradient = ctx.createLinearGradient(0, 0, W * 1.3, 0);
      gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
      gradient.addColorStop(0.45, band.color);
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(-W * 0.8, band.y, W * 1.8, band.h);
    });
    ctx.restore();
  }

  if (palette.arch) {
    const halo = ctx.createRadialGradient(W / 2, H * 0.92, 0, W / 2, H * 0.92, W * 0.6);
    halo.addColorStop(0, "rgba(195, 142, 56, 0.16)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);
  }

  const rand = random(seed);
  const starCount = palette.arch || palette.aurora ? 90 : 46;
  for (let i = 0; i < starCount; i += 1) {
    const x = rand() * W;
    const y = rand() * H;
    const radius = 1.2 + rand() * 2.6;
    ctx.fillStyle = palette.star;
    ctx.globalAlpha = 0.25 + rand() * 0.6;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  for (let i = 0; i < 7; i += 1) {
    star4(
      ctx,
      W * (0.1 + rand() * 0.8),
      H * (0.08 + rand() * 0.84),
      7 + rand() * 10,
      palette.starAccent,
    );
  }
}

function paintFrame(ctx, palette, styleId) {
  const stroke = ctx.createLinearGradient(0, 0, W, H);
  stroke.addColorStop(0, palette.frame[0]);
  stroke.addColorStop(0.5, palette.frame[1]);
  stroke.addColorStop(1, palette.frame[2]);

  ctx.save();
  ctx.globalAlpha = palette.frameAlpha;
  ctx.strokeStyle = stroke;
  if (styleId === "ivoire") {
    ctx.lineWidth = 3;
    roundRect(ctx, 40, 40, W - 80, H - 80, 26);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = palette.frameAlpha * 0.55;
    roundRect(ctx, 60, 60, W - 120, H - 120, 18);
    ctx.stroke();
  } else if (styleId === "aurore") {
    ctx.lineWidth = 4;
    roundRect(ctx, 50, 50, W - 100, H - 100, 46);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(230, 251, 250, 0.35)";
    roundRect(ctx, 76, 76, W - 152, H - 152, 32);
    ctx.stroke();
  } else {
    ctx.lineWidth = 4;
    archPath(ctx, 54);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = palette.frameAlpha * 0.6;
    archPath(ctx, 78);
    ctx.stroke();
  }
  ctx.restore();

  // Coins encrés : équerre fine et étoile, comme sur la carte à l'écran.
  const corners = [
    { x: 90, y: 90, sx: 1, sy: 1 },
    { x: W - 90, y: 90, sx: -1, sy: 1 },
    { x: 90, y: H - 90, sx: 1, sy: -1 },
    { x: W - 90, y: H - 90, sx: -1, sy: -1 },
  ];
  corners.forEach(({ x, y, sx, sy }) => {
    ctx.save();
    ctx.strokeStyle = palette.monogram;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + sx * 34, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * 34);
    ctx.stroke();
    ctx.restore();
    star4(ctx, x + sx * 17, y + sy * 17, 9, palette.starAccent);
  });
}

function paintText(ctx, palette, name) {
  const C = CARD_CONTENT;
  ctx.textBaseline = "alphabetic";

  // Médaillon
  ctx.save();
  ctx.strokeStyle = palette.monogram;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(W / 2, 116, 38, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  star4(ctx, W / 2, 116, 15, palette.starAccent);

  // Joyeux Noël
  ctx.textAlign = "center";
  ctx.font = 'italic 600 84px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = palette.kicker;
  ctx.fillText(C.noel, W / 2, 250);

  // pour
  ctx.font = '500 24px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = palette.signature;
  tracked(ctx, C.kicker.toUpperCase(), W / 2, 300, 7);

  // Prénom, ajusté pour tenir sur une ligne.
  const nameMax = W - 240;
  let nameSize = 126;
  do {
    ctx.font = `italic 500 ${nameSize}px "Cormorant Garamond", Georgia, serif`;
    if (ctx.measureText(name).width <= nameMax) break;
    nameSize -= 6;
  } while (nameSize > 56);
  ctx.textAlign = "center";
  ctx.fillStyle = palette.name;
  ctx.fillText(name, W / 2, 428, nameMax);

  // Séparateur
  const dividerY = 478;
  ctx.save();
  ctx.strokeStyle = palette.divider;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 170, dividerY);
  ctx.lineTo(W / 2 - 32, dividerY);
  ctx.moveTo(W / 2 + 32, dividerY);
  ctx.lineTo(W / 2 + 170, dividerY);
  ctx.stroke();
  ctx.restore();
  star4(ctx, W / 2, dividerY, 14, palette.starAccent);

  // Message, vœux et signature : mesurés puis répartis entre le séparateur et le pied.
  const bodyFont = '500 40px "Cormorant Garamond", Georgia, serif';
  const wishFont = '500 31px "Cormorant Garamond", Georgia, serif';
  const bodyLineH = 54;
  const wishLineH = 42;
  const wishGap = 10;
  const bodyMax = W - 220;
  const wishMax = W - 250;

  ctx.font = bodyFont;
  const bodyLines = wrap(ctx, C.message, bodyMax);
  ctx.font = wishFont;
  const wishBlocks = C.wishes.map((wish) => wrap(ctx, wish, wishMax));

  const bodyH = bodyLines.length * bodyLineH;
  const wishesH =
    wishBlocks.reduce((sum, lines) => sum + lines.length * wishLineH, 0) +
    wishGap * (wishBlocks.length - 1);
  const sigGapTop = 44;
  const sigH = 52;
  const totalH = bodyH + 26 + wishesH + sigGapTop + sigH;

  const zoneTop = dividerY + 48;
  const zoneBottom = H - 196;
  let y = zoneTop + Math.max(0, (zoneBottom - zoneTop - totalH) / 2);

  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  // Message
  ctx.font = bodyFont;
  ctx.fillStyle = palette.body;
  bodyLines.forEach((line) => {
    ctx.fillText(line, W / 2, y + bodyLineH / 2);
    y += bodyLineH;
  });
  y += 26;

  // Vœux
  ctx.font = wishFont;
  ctx.fillStyle = palette.wish;
  wishBlocks.forEach((lines, index) => {
    lines.forEach((line, lineIndex) => {
      ctx.fillText(line, W / 2, y + wishLineH / 2);
      if (lineIndex === 0) {
        const lineWidth = ctx.measureText(line).width;
        star4(
          ctx,
          W / 2 - lineWidth / 2 - 22,
          y + wishLineH / 2,
          9,
          palette.starAccent,
        );
      }
      y += wishLineH;
    });
    if (index < wishBlocks.length - 1) y += wishGap;
  });
  y += sigGapTop;

  // Signature
  ctx.font = 'italic 500 42px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = palette.signature;
  ctx.fillText(C.signature, W / 2, y + sigH / 2);
  ctx.textBaseline = "alphabetic";

  // Pied de carte
  ctx.font = '500 21px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = palette.footer;
  tracked(ctx, C.fineprint.toUpperCase(), W / 2, H - 104, 6);
}

export function renderCardCanvas(name, styleId, scale = 1) {
  const style = CARD_STYLES.find((item) => item.id === styleId) ?? CARD_STYLES[0];
  const palette = PALETTES[style.id];
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  const ctx = canvas.getContext("2d");
  if (scale !== 1) ctx.scale(scale, scale);
  paintBackground(ctx, palette, 20261225 + style.id.length * 97);
  paintFrame(ctx, palette, style.id);
  paintText(ctx, palette, name);
  return canvas;
}

function safeFileName(name, styleId) {
  const clean = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  return `carte-noel-${clean || "voeu"}-${styleId}.png`;
}

export async function downloadCardImage(name, styleId) {
  await ensureFonts();
  const canvas = renderCardCanvas(name, styleId);
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error("toBlob"))),
      "image/png",
    );
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = safeFileName(name, styleId);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  return blob.size;
}
