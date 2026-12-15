// A fridge that keeps receipts sends one very awake message.
// Draft pass: the message itself, kept as a single plain line.

const dawnDispatch: string =
  "3:41 a.m. Door sensor: 4 minutes open, light on, freezer -18 to -9, birthday cake corner gone. Cat still asleep on my warm compressor. It was Dad. Defend her.";

// Second pass: enforce the one-line gate, then deliver the file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function assertGate(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must stay on a single line");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} outside 1-160`);
  }
}

function deliver(text: string): string {
  const targets = ["/output/entry.txt", "./output/entry.txt"];
  let lastProblem: unknown = null;
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch (problem) {
      lastProblem = problem;
    }
  }
  throw lastProblem;
}

assertGate(dawnDispatch);
const writtenTo = deliver(dawnDispatch);
console.log(dawnDispatch);
console.log(`length: ${dawnDispatch.length} characters`);
console.log(`written: ${writtenTo}`);
