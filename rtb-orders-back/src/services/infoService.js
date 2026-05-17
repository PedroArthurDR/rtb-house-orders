import fs from "fs";
import path from "path";
import { marked } from "marked";

export function getReadmeHtml() {
  const readmePath = path.resolve("README.md");
  const readmeContent = fs.readFileSync(readmePath, "utf-8");

  return marked(readmeContent);
}
