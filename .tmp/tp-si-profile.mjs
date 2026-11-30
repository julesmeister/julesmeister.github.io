import * as icons from "simple-icons";
for (const n of process.argv.slice(2)) { if (icons[n] && icons[n].path) console.log(n); }