// Generates css/tokens.css (plain CSS variables) and css/tailwind-theme.css (Tailwind 4 @theme)
// from tokens/tokens.json. Run: npm run build. Both outputs are committed; never edit them by hand.
// `npm run check` fails if the committed files don't match tokens.json.
import fs from "node:fs";

const root = new URL("../", import.meta.url);
const t = JSON.parse(fs.readFileSync(new URL("tokens/tokens.json", root), "utf8"));
const head = "/* Generated from tokens/tokens.json by scripts/build.mjs. Do not edit by hand. */\n";
const entries = (group) => Object.entries(group).filter(([k]) => !k.startsWith("$"));
const note = (v) => (v.note ? ` /* ${v.note} */` : "");

// Plain CSS: short names (--night, --radius-lg, --space-4) for sites without Tailwind.
let css = head + ":root{\n";
for (const [k, v] of entries(t.color)) css += `  --${k}:${v.value};${note(v)}\n`;
for (const [k, v] of entries(t.font)) css += `  --font-${k}:${v.value};\n`;
for (const [k, v] of entries(t.radius)) css += `  --radius-${k}:${v.value};${note(v)}\n`;
css += `  --radius:var(--radius-md);\n`;
for (const [k, v] of entries(t.space)) css += `  --space-${k}:${v.value};\n`;
for (const [k, v] of entries(t.layout)) css += `  --${k}:${v.value};${note(v)}\n`;
for (const [k, v] of entries(t.ease)) css += `  --ease${k === "standard" ? "" : "-" + k}:${v.value};\n`;
css += "}\n@media (min-width:48rem){:root{--gutter:40px}}\n";

// Tailwind 4: the same values under Tailwind's names (--color-night, --font-sans, --radius-lg).
let tw = head + "@theme {\n";
for (const [k, v] of entries(t.color)) tw += `  --color-${k}: ${v.value};${note(v)}\n`;
for (const [k, v] of entries(t.font)) tw += `  --font-${k}: ${v.value};\n`;
for (const [k, v] of entries(t.radius)) tw += `  --radius-${k}: ${v.value};\n`;
tw += "}\n";

const out = { "css/tokens.css": css, "css/tailwind-theme.css": tw };
if (process.argv.includes("--check")) {
  let bad = 0;
  for (const [f, body] of Object.entries(out)) {
    const cur = fs.existsSync(new URL(f, root)) ? fs.readFileSync(new URL(f, root), "utf8") : "";
    if (cur !== body) { console.error(`${f} is out of date: run npm run build`); bad++; }
  }
  if (bad) process.exit(1);
  console.log("tokens: generated files match tokens.json");
} else {
  for (const [f, body] of Object.entries(out)) fs.writeFileSync(new URL(f, root), body);
  console.log("built css/tokens.css and css/tailwind-theme.css");
}
