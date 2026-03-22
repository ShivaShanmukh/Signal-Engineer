import { cp, mkdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const outDir = path.join(rootDir, "package-html5");

async function exists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function run() {
  if (!(await exists(distDir))) {
    throw new Error("dist/ not found. Run `npm run build` first.");
  }

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  // Copy only build output contents so index.html is at package root.
  await cp(distDir, outDir, { recursive: true });

  const indexPath = path.join(outDir, "index.html");
  if (!(await exists(indexPath))) {
    throw new Error("Packaging failed: index.html is missing at package root.");
  }

  console.log("HTML5 package folder ready: package-html5/");
  console.log("Zip the CONTENTS of package-html5/ (not the parent folder).");
}

run().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
