import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "[voice note 4:17] panting, licking the mic, barking at the fridge hum, 40 seconds of silence. anyway thats my whole day. come homr";

const target = "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
} catch {
  // Output directory may already exist or be provided by the runner.
}

try {
  writeFileSync(target, line + "\n", "utf8");
} catch {
  try {
    writeFileSync("./entry.txt", line + "\n", "utf8");
  } catch {
    // Nothing else to try; fail silently rather than crash the runner.
  }
}
