/**
 * Build styles/tokens.css from tokens/global.json + tokens/themes/*.json.
 * Output is committed; regenerate with `npm run tokens:build`.
 * Semantic values are derived (contrast-checked) so every theme stays readable.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));

const global = readJson(path.join(root, "tokens/global.json"));
const themeDir = path.join(root, "tokens/themes");
const themes = fs
  .readdirSync(themeDir)
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => readJson(path.join(themeDir, f)));

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}
function rgbToHex([r, g, b]) {
  return "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function mix(a, b, t) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
}
function channel(c) {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}
function luminance(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function contrastText(bg) {
  const white = "#FFFFFF";
  const ink = global.color.ink["950"].$value;
  return contrast(bg, white) >= contrast(bg, ink) ? white : ink;
}
function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

const ink = global.color.ink["950"].$value;
const semantic = {
  "--success": global.color.success.$value,
  "--success-soft": global.color["success-soft"].$value,
  "--warning": global.color.warning.$value,
  "--warning-soft": global.color["warning-soft"].$value,
  "--danger": global.color.danger.$value,
  "--danger-soft": global.color["danger-soft"].$value,
  "--info": global.color.info.$value,
  "--info-soft": global.color["info-soft"].$value,
};

function themeVars(theme) {
  const fg = theme.foreground ?? ink;
  const bg = theme.background;
  const card = theme.card ?? "#FFFFFF";
  const vars = {
    "--background": bg,
    "--foreground": fg,
    "--card": card,
    "--card-foreground": fg,
    "--muted": mix(bg, fg, 0.055),
    "--muted-foreground": mix(fg, bg, 0.3),
    "--border": mix(bg, fg, 0.14),
    "--border-strong": mix(bg, fg, 0.28),
    "--accent": theme.accent,
    "--accent-foreground": contrastText(theme.accent),
    "--accent-soft": theme.accentSoft,
    "--accent-soft-foreground": mix(theme.accent, fg, 0.12),
    "--accent-2": theme.accent2,
    "--accent-2-foreground": contrastText(theme.accent2),
    "--ring": theme.accent,
    ...semantic,
    "--selection": rgba(theme.accent, 0.22),
    "--shadow-color": rgba(ink, 0.1),
  };
  theme.chart.forEach((color, i) => {
    vars[`--chart-${i + 1}`] = color;
  });
  return vars;
}

function block(selector, vars, indent = "") {
  const lines = Object.entries(vars).map(([k, v]) => `${indent}  ${k}: ${v};`);
  return `${indent}${selector} {\n${lines.join("\n")}\n${indent}}`;
}

const primitives = {};
for (const [name, value] of Object.entries(global.color)) {
  if (value && typeof value === "object" && "$value" in value) {
    primitives[`--tv-${name}`] = value.$value;
  } else if (value && typeof value === "object") {
    for (const [step, token] of Object.entries(value)) {
      primitives[`--tv-${name}-${String(step).replace(".", "-")}`] = token.$value;
    }
  }
}
primitives["--tv-font-sans"] = global.typography.font.sans.$value;
primitives["--tv-font-display"] = global.typography.font.display.$value;
primitives["--tv-font-mono"] = global.typography.font.mono.$value;
for (const [name, token] of Object.entries(global.typography.size)) {
  primitives[`--tv-text-${name}`] = token.$value;
  primitives[`--tv-leading-${name}`] = token.$lineHeight;
}
for (const [name, token] of Object.entries(global.typography.weight)) {
  primitives[`--tv-weight-${name}`] = token.$value;
}
for (const [name, token] of Object.entries(global.space)) {
  primitives[`--tv-space-${String(name).replace(".", "-")}`] = token.$value;
}
for (const [name, token] of Object.entries(global.radius)) {
  primitives[`--tv-radius-${name}`] = token.$value;
}
for (const [name, token] of Object.entries(global.shadow)) {
  primitives[`--tv-shadow-${name}`] = token.$value;
}
for (const [name, token] of Object.entries(global.motion.duration)) {
  primitives[`--tv-duration-${name}`] = token.$value;
}
for (const [name, token] of Object.entries(global.motion.easing)) {
  primitives[`--tv-ease-${name}`] = token.$value;
}
for (const [name, token] of Object.entries(global.zIndex)) {
  primitives[`--tv-z-${name}`] = token.$value;
}
for (const [name, token] of Object.entries(global.grid)) {
  primitives[`--tv-${name.replace("-", "-")}`] = token.$value;
}

const defaultTheme = themes.find((t) => t.id === "vitrine") ?? themes[0];
const css = `/* Tivela Design System — generated by scripts/build-tokens.mjs. Do not edit by hand. */
/* Foundations are shared; semantic values change per product theme. */

:root {
  color-scheme: light;
${Object.entries({ ...primitives, ...themeVars(defaultTheme) })
  .map(([k, v]) => `  ${k}: ${v};`)
  .join("\n")}
}

${themes.map((theme) => block(`[data-theme="${theme.id}"]`, themeVars(theme))).join("\n\n")}

/* Sub-theme scopes: a section can borrow another product's accent without leaving the page. */
${themes
  .map((theme) => block(`[data-accent="${theme.id}"]`, {
    "--accent": theme.accent,
    "--accent-foreground": contrastText(theme.accent),
    "--accent-soft": theme.accentSoft,
    "--accent-soft-foreground": mix(theme.accent, ink, 0.12),
    "--accent-2": theme.accent2,
    "--accent-2-foreground": contrastText(theme.accent2),
    "--ring": theme.accent,
  }))
  .join("\n\n")}
`;

fs.mkdirSync(path.join(root, "styles"), { recursive: true });
fs.writeFileSync(path.join(root, "styles/tokens.css"), css, "utf8");
console.log(`tokens.css written — ${themes.length} themes (${themes.map((t) => t.id).join(", ")}).`);
