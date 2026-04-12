import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { greet } from "../lib.js";

const __dir = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dir, "..", "_site");
mkdirSync(outDir, { recursive: true });

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CI/CD Demo</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 3rem auto; padding: 0 1rem; line-height: 1.5; }
    code { background: #f4f4f5; padding: 0.15em 0.4em; border-radius: 4px; }
  </style>
</head>
<body>
  <h1>${greet("GitHub Actions")}</h1>
  <p>This page was built and deployed by a GitHub Actions workflow.</p>
  <p>Branch: <code>${process.env.GITHUB_REF_NAME || "local"}</code></p>
  <p>Run: <code>${process.env.GITHUB_RUN_ID || "n/a"}</code></p>
</body>
</html>
`;

writeFileSync(join(outDir, "index.html"), html);
