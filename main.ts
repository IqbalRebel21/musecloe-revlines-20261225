import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const lines = readFileSync(input + "/" + name, "utf8").split("\n");
if (lines[lines.length - 1] === "") lines.pop();
const answer = lines.map((line) => [...line].reverse().join("") + "\n").join("");
writeFileSync(output + "/" + name.slice(0, -2) + "out", answer);
