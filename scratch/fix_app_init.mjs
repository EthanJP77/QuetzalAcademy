import fs from "node:fs";

const p = "dist/js/app.js";
let src = fs.readFileSync(p, "utf8");
const block = `installGlobalErrorHandlers((err) => {
  console.warn("[Quetzal V12]", err.message);
});
probeLocalBackend().then((status) => {
  backendStatus = status;
  if (page === "profile") render();
});
render();`;

const count = src.split(block).length - 1;
console.log("Occurrences found:", count);
// Replace all occurrences with plain render(); first
src = src.replaceAll(block, "render();");
// Then replace ONLY the final occurrence at EOF
const lastIdx = src.lastIndexOf("render();");
src = src.slice(0, lastIdx) + block + src.slice(lastIdx + "render();".length);
fs.writeFileSync(p, src, "utf8");
const after = fs.readFileSync(p, "utf8").split("installGlobalErrorHandlers(").length - 1;
console.log("Occurrences after fix:", after);
