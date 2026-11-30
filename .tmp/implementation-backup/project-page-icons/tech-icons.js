// Shared technology icons for the home views and the project pages.
// Brand marks come from simple-icons; other names use a small built-in glyph.
import { siAndroid, siAngular, siApollographql, siDart, siDocker, siDotnet, siElectron, siExpo, siFirebase, siFlutter, siGraphql, siJavascript, siJetpackcompose, siKotlin, siLightning, siNextdotjs, siQwen, siReact, siSpringboot, siSupabase, siTailwindcss, siTypescript } from "simple-icons";

const glyphs = {
  code: { path: "M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16", stroke: true },
  components: { path: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z" },
  server: { path: "M3 4h18v6H3zM3 14h18v6H3z" },
  sparkles: { path: "M12 2 9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z" },
  chart: { path: "M3 3v18h18v-2H5V3H3zm4 13 4-4 3 2 6-7-1.5-1.3-4.8 5.6-3.2-2.1L5.6 14.6 7 16z" },
  cloud: {
    path:
      "M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14" +
      "c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z",
  },
  database: {
    path:
      "M12 3c-4.4 0-8 1.34-8 3v12c0 1.66 3.6 3 8 3s8-1.34 8-3V6c0-1.66-3.6-3-8-3z" +
      "m0 2c3.87 0 6 .94 6 1s-2.13 1-6 1-6-.94-6-1 2.13-1 6-1z" +
      "m-6 4c1.43.68 3.61 1 6 1s4.57-.32 6-1v2c0 .06-2.13 1-6 1s-6-.94-6-1V9z" +
      "m0 5c1.43.68 3.61 1 6 1s4.57-.32 6-1v2c0 .06-2.13 1-6 1s-6-.94-6-1v-2z",
  },
};

const byName = {
  "kotlin": siKotlin,
  "jetpack compose": siJetpackcompose,
  "android": siAndroid,
  "apollo graphql": siApollographql,
  "graphql": siGraphql,
  "spring boot": siSpringboot,
  "qwen": siQwen,
  "docker": siDocker,
  "angular": siAngular,
  "angular material": siAngular,
  "typescript": siTypescript,
  "javascript": siJavascript,
  "next.js": siNextdotjs,
  "react": siReact,
  "react native": siReact,
  "expo": siExpo,
  "flutter": siFlutter,
  "flutterflow": siFlutter,
  "dart": siDart,
  "electron": siElectron,
  "nextron": siElectron,
  "firebase": siFirebase,
  "supabase": siSupabase,
  "tailwind css": siTailwindcss,
  "salesforce": siLightning,
  "lwc": siLightning,
  "c#": siDotnet,
};

const glyphByName = {
  "room": "database",
  "hilt": "components",
  "aws": "cloud",
  "json server": "database",
  "custom components": "components",
  "turbodb": "database",
  "ai": "sparkles",
  "ctrader": "chart",
  "trading": "chart",
};

const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

function isTooDark(hex) {
  const value = parseInt(hex, 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;

  return (red * 299 + green * 587 + blue * 114) / 1000 < 60;
}

export function getTechIcon(name) {
  const key = String(name || "").trim().toLowerCase();

  if (has(byName, key)) {
    const { path, hex } = byName[key];
    return { path, hex: isTooDark(hex) ? null : hex };
  }

  if (has(glyphByName, key)) return glyphs[glyphByName[key]];
  return glyphs.code;
}
