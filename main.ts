import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I can't make it — my calendar just filed a restraining order against this meeting, and my Wi-Fi is respectfully pleading the fifth.";

function writeEntry(): void {
  const targets = ["/output/entry.txt", "output/entry.txt"];
  for (const target of targets) {
    try {
      const dir = target.slice(0, target.lastIndexOf("/"));
      mkdirSync(dir, { recursive: true });
      writeFileSync(target, excuse, "utf8");
      return;
    } catch {
      continue;
    }
  }
}

writeEntry();
