// Santa's excuse for delivering the wrong gift, in one line.
// Drafts are scored for Santa's voice, how fast the mix-up reads,
// and whether the apology still sounds jolly at the door.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = { text: string; santa: number; mixup: number; jolly: number };

const drafts: Draft[] = [
  { text: "Sorry, the elves wrapped the wrong present again this year.", santa: 1, mixup: 1, jolly: 1 },
  { text: "Ho ho ho, your list said a pony, so please enjoy this very small horse.", santa: 3, mixup: 2, jolly: 2 },
  { text: "Ho ho ho, in my defence, 'world peace' and 'world peas' look identical after 900 chimneys, so merry Christmas and enjoy the tin.", santa: 4, mixup: 5, jolly: 4 },
];

function score(d: Draft): number {
  return d.santa * 3 + d.mixup * 4 + d.jolly * 2 - Math.max(0, d.text.length - 130);
}

function check(line: string): string {
  const text = line.trim();
  if (!text || text.includes("\n")) throw new Error("exactly one line");
  if (text.length > 160) throw new Error(`too long: ${text.length}/160`);
  if (!/peace/i.test(text) || !/peas/i.test(text)) throw new Error("keep the peace and peas mix-up");
  if (/--/.test(text)) throw new Error("no double dashes");
  return text;
}

const winner = [...drafts].sort((a, b) => score(b) - score(a))[0];
const line = check(winner.text);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), line + "\n", "utf8");
console.log(line);
