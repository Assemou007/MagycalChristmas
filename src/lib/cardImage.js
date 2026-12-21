// Génère une image PNG de la carte de vœux, sans serveur ni service externe.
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
    swatch: "linear-gradient(155deg, #fff8ea 0%, #f0e2c4 55%, #d9c193 100%)",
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
    brand: "rgba(232, 202, 127, 0.85)",
    kicker: "#e8ca7f",
    name: "#fffaf1",
    body: "rgba(226, 240, 255, 0.88)",
    signature: "rgba(249, 239, 207, 0.82)",
    footer: "rgba(226, 240, 255, 0.5)",
    arch: true,
  },
  ivoire: {
    bg: ["#fffaf0", "#f6ead3", "#e9d8b6"],
    glow: "rgba(255, 255, 255, 0.85)",
    frame: ["#c59a4a", "#8a6126", "#d9b46a"],
    frameAlpha: 1,
    star: "rgba(185, 137, 63, 0.55)",
    starAccent: "#a81b2d",
    brand: "#8a6126",
    kicker: "#a81b2d",
    name: "#12233f",
    body: "#3d4b63",
    signature: "#8a6126",
    footer: "rgba(61, 75, 99, 0.55)",
    arch: false,
  },
  aurore: {
    bg: ["#062a31", "#0c4d59", "#0b1e45"],
    glow: "rgba(143, 227, 224, 0.28)",
    frame: ["#e6fbfa", "#8fe3e0", "#e8ca7f"],
    frameAlpha: 0.85,
    star: "rgba(230, 251, 250, 0.7)",
    starAccent: "#f5deb0",
    brand: "rgba(200, 246, 244, 0.85)",
    kicker: "#8fe3e0",
    name: "#ffffff",
    body: "rgba(226, 248, 248, 0.9)",
    signature: "rgba(214, 246, 244, 0.85)",
    footer: "rgba(210, 240, 242, 0.55)",
    aurora: true,
  },
  ecarlate: {
    bg: ["#3a0913", "#6d1122", "#15040a"],
    glow: "rgba(240, 196, 120, 0.22)",
    frame: ["#f9e4b8", "#c38e38", "#f0d391"],
    frameAlpha: 0.9,
    star: "rgba(255, 232, 205, 0.65)",
    starAccent: "#f0d391",
    brand: "rgba(240, 211, 145, 0.85)",
    kicker: "#f0d391",
    name: "#fff6e6",
    body: "rgba(255, 236, 214, 0.9)",
    signature: "rgba(249, 228, 184, 0.85)",
    footer: "rgba(255, 226, 200, 0.5)",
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

async function ensureFonts() {
  if (!document.fonts || !document.fonts.load) return;
  try {
    await Promise.all([
      document.fonts.load('500 100px "Cormorant Garamond"'),
      document.fonts.load('600 100px "Cormorant Garamond"'),
      document.fonts.load('italic 500 100px "Cormorant Garamond"'),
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
  ctx.lineWidth = 4;
  if (styleId === "ivoire") {
    roundRect(ctx, 46, 46, W - 92, H - 92, 30);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    roundRect(ctx, 70, 70, W - 140, H - 140, 20);
    ctx.stroke();
  } else if (styleId === "aurore") {
    roundRect(ctx, 50, 50, W - 100, H - 100, 46);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(230, 251, 250, 0.35)";
    roundRect(ctx, 76, 76, W - 152, H - 152, 32);
    ctx.stroke();
  } else {
    archPath(ctx, 54);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = palette.frameAlpha * 0.6;
    archPath(ctx, 78);
    ctx.stroke();
  }
  ctx.restore();

  // Étoiles aux coins.
  const corners = [
    [112, 112],
    [W - 112, 112],
    [112, H - 112],
    [W - 112, H - 112],
  ];
  corners.forEach(([x, y]) => star4(ctx, x, y, 18, palette.starAccent));

  if (styleId === "ivoire") {
    // Petits flocons rouges et or aux angles, esprit carte papier.
    star4(ctx, W / 2, 116, 16, palette.starAccent);
    star4(ctx, W / 2, H - 116, 16, palette.starAccent);
  }
}

function paintText(ctx, palette, name) {
  ctx.textBaseline = "alphabetic";

  // Marque
  ctx.font = '600 24px "Cinzel", Georgia, serif';
  ctx.fillStyle = palette.brand;
  tracked(ctx, "MAGIE DE NOËL", W / 2, 178, 9);

  // Ornement
  star4(ctx, W / 2, 232, 13, palette.starAccent);

  // Joyeux Noël
  ctx.textAlign = "center";
  ctx.font = 'italic 500 112px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = palette.kicker;
  ctx.fillText("Joyeux Noël", W / 2, 374);

  // pour
  ctx.font = '500 26px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = palette.signature;
  tracked(ctx, "POUR", W / 2, 438, 6);

  // Prénom, ajusté pour tenir sur une ligne.
  let nameSize = 148;
  do {
    ctx.font = `600 ${nameSize}px "Cormorant Garamond", Georgia, serif`;
    if (ctx.measureText(name).width <= W - 260) break;
    nameSize -= 6;
  } while (nameSize > 62);
  ctx.fillStyle = palette.name;
  ctx.fillText(name, W / 2, 588);

  // Séparateur
  const dividerY = 654;
  ctx.save();
  ctx.strokeStyle = palette.frame[2];
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 170, dividerY);
  ctx.lineTo(W / 2 - 30, dividerY);
  ctx.moveTo(W / 2 + 30, dividerY);
  ctx.lineTo(W / 2 + 170, dividerY);
  ctx.stroke();
  ctx.restore();
  star4(ctx, W / 2, dividerY, 14, palette.starAccent);

  // Message
  const message =
    "Que cette fête remplisse ta vie de bonheur, de paix et de merveilleux souvenirs.";
  ctx.font = '500 48px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = palette.body;
  const lines = wrap(ctx, message, W - 300);
  lines.forEach((line, index) => {
    ctx.fillText(line, W / 2, 764 + index * 62);
  });

  // Signature
  ctx.font = 'italic 500 42px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = palette.signature;
  ctx.fillText("Avec toute mon affection", W / 2, 1012);

  // Pied de carte
  ctx.font = '500 23px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = palette.footer;
  tracked(ctx, "NOËL 2026", W / 2, H - 122, 7);
}

export function renderCardCanvas(name, styleId) {
  const style = CARD_STYLES.find((item) => item.id === styleId) ?? CARD_STYLES[0];
  const palette = PALETTES[style.id];
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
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
