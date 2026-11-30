import * as icons from "simple-icons";
const found = process.argv.slice(2).filter(n => icons[n] && icons[n].path);
console.log(JSON.stringify(found));