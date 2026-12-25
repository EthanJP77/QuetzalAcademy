import { lessons } from "../dist/js/content.js";
for (const l of lessons) {
  for (const [label, tex] of l.exampleSteps) {
    if (label.length <= 5) console.log(l.id, JSON.stringify(label), JSON.stringify(tex));
  }
}
