import fs from "node:fs";

const patches = [
  ["scripts/v11_batches/aplicadas.mjs", [
    ['["Cota",', '["Cota del error",'],
    ['["Signo",', '["Signo del equilibrio",'],
    ['["Suma",', '["Suma ponderada",'],
  ]],
  ["scripts/v11_batches/fisica.mjs", [
    ['["Caída",', '["Caída de voltaje",'],
    ['["Raíz",', '["Raíz del producto",'],
    ['["Resta",', '["Resta energética",'],
  ]],
  ["scripts/v11_batches/quimica.mjs", [
    ['["Agua",', '["Molécula de agua",'],
  ]],
];

for (const [file, reps] of patches) {
  let src = fs.readFileSync(file, "utf8");
  for (const [a, b] of reps) {
    if (src.includes(a)) src = src.replace(a, b);
    else if (!src.includes(b)) throw new Error(`Neither ${a} nor ${b} in ${file}`);
  }
  fs.writeFileSync(file, src, "utf8");
}
console.log("All 7 short labels ensured.");
