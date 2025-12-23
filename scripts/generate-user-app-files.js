import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Windows-safe version of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("➡ Generating user-app tree…");

// Correct path resolution
const ROOT = path.join(__dirname, "..", "public", "user-app");
console.log("📁 ROOT =", ROOT);

if (!fs.existsSync(ROOT)) {
  console.error("❌ ERROR: user-app folder does NOT exist at:", ROOT);
  process.exit(1);
}

function walk(dir, base = "") {
  let results = [];

  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const relative = path.join(base, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      results.push({
        type: "folder",
        name: file,
        path: relative,
        children: walk(fullPath, relative)
      });
    } else {
      results.push({
        type: "file",
        name: file,
        path: relative
      });
    }
  });

  return results;
}

const tree = walk(ROOT);

const OUTPUT = path.join(__dirname, "..", "public", "user-app-file-tree.json");

console.log("📄 Writing to:", OUTPUT);
fs.writeFileSync(OUTPUT, JSON.stringify(tree, null, 2));

console.log("✅ user-app-file-tree.json generated successfully!");
