// Shared technology icons for the home views and the project pages.
// Brand marks come from simple-icons; other names use a small built-in glyph.
// How to add an icon: see "Technology Icons" in README.md.
import {
  siAndroid,
  siAngular,
  siApollographql,
  siDart,
  siDocker,
  siDotnet,
  siElectron,
  siExpo,
  siFirebase,
  siFlutter,
  siFramer,
  siGraphql,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siLightning,
  siNextdotjs,
  siOpenrouter,
  siOpensourceinitiative,
  siQwen,
  siReact,
  siReactivex,
  siShadcnui,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siTurso,
  siTypescript,
  siVercel,
  siRubyonrails,
  siSwift,
  siDavinciresolve,
  siAndroidstudio,
  siGradle,
  siMaterialdesign,
} from "simple-icons";

const glyphs = {
  code: { path: "M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16", stroke: true },
  components: { path: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z" },
  server: { path: "M3 4h18v6H3zM3 14h18v6H3z" },
  sparkles: { path: "M12 2 9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z" },
  chart: { path: "M3 3v18h18v-2H5V3H3zm4 13 4-4 3 2 6-7-1.5-1.3-4.8 5.6-3.2-2.1L5.6 14.6 7 16z" },
  stack: { path: "M5 3h14v3H5zM5 8h14v3H5zM5 13h14v3H5zM7 18h10v3H7z" },
  plugin: { path: "M9 3h6v4h4v4h-4v6h4v4h-4v-4H9v4H5v-4h4V3z" },
  grid: { path: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" },
  file: {
    path: "M5 2h10l4 4v16H5V2zm9 1.5V7h3.5L14 3.5zM8 11h8v1.5H8V11zm0 4h8v1.5H8V15zm0 4h8v1.5H8V19z",
  },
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
  video: { path: "M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" },
  sync: { path: "M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" },
  key: { path: "M12.65 10A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" },
};

// Keys are lowercase; lookups are case-insensitive.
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
  "rxjs": siReactivex,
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
  "tailwind": siTailwindcss,
  "salesforce": siLightning,
  "lwc": siLightning,
  "lightning web components": siLightning,
  "apex classes": siLightning,
  "apex triggers": siLightning,
  "c#": siDotnet,
  "framer motion": siFramer,
  "open source": siOpensourceinitiative,
  "shadcn/ui": siShadcnui,
  "openrouter ai": siOpenrouter,
  "vercel": siVercel,
  "turso": siTurso,
  "reactjs": siReact,
  "java spring boot": siSpringboot,
  "ruby on rails": siRubyonrails,
  "swift": siSwift,
  "davinci resolve": siDavinciresolve,
  "android studio": siAndroidstudio,
  "gradle": siGradle,
  "material 3": siMaterialdesign,
  "kotlin coroutines": siKotlin,
  "navigation compose": siJetpackcompose,
  "apollo kotlin": siApollographql,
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
  "java": "stack",
  "plugin": "plugin",
  "no-code": "grid",
  "astrology": "sparkles",
  "csv": "file",
  "adobe premiere pro": "video",
  "adobe after effects": "video",
  "basic sql": "database",
  "vibe coding": "sparkles",
  "workmanager": "sync",
  "amazon cognito": "key",
};

const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

// Very dark brand colors (Vercel, Apollo, Next.js) use the text color instead.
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
