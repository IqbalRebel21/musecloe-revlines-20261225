import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + fileName, "utf8");
const lines = text.split("\n");
if (lines[lines.length - 1] === "") {
  lines.pop();
}
const answer = lines
  .map((line) => [...line].reverse().join("") + "\n")
  .join("");
writeFileSync(outputDirectory + "/" + fileName.slice(0, -2) + "out", answer);
