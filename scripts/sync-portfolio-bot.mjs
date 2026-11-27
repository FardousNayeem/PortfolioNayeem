#!/usr/bin/env node
// Copies the built Portfolio Bot (widget + model) from ../portfolio-bot into
// public/portfolio-bot. Run after retraining or rebuilding the bot; the copied
// files are committed so deploys do not need the portfolio-bot folder.
import fs from "node:fs";
import path from "node:path";

const src = path.resolve(process.argv[2] ?? "../portfolio-bot/dist");
const dest = path.resolve("public/portfolio-bot");
const files = [
  ["portfolio-bot.js", "portfolio-bot.js"],
  ["model/model.json", "model.json"],
  ["model/weights.bin", "weights.bin"],
];

for (const [from] of files) {
  if (!fs.existsSync(path.join(src, from))) {
    console.error(`Missing ${path.join(src, from)}. Run "npm run train && npm run build" in portfolio-bot first.`);
    process.exit(1);
  }
}
fs.mkdirSync(dest, { recursive: true });
for (const [from, to] of files) {
  fs.copyFileSync(path.join(src, from), path.join(dest, to));
  console.log(`public/portfolio-bot/${to}  ${(fs.statSync(path.join(dest, to)).size / 1024).toFixed(1)} KB`);
}
