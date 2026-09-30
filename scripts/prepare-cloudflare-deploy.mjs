import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const sourcePath = path.resolve("dist/server/wrangler.json");
const outputPath = path.resolve("dist/server/wrangler.cloudflare.json");
const attachDomain = process.argv.includes("--domain");

const config = JSON.parse(await readFile(sourcePath, "utf8"));

config.name = "salvete-web";
config.observability = { enabled: true };

if (attachDomain) {
  config.workers_dev = false;
  config.preview_urls = false;
  config.routes = [
    { pattern: "salvete.xyz", custom_domain: true },
    { pattern: "www.salvete.xyz", custom_domain: true },
  ];
} else {
  config.workers_dev = true;
  config.preview_urls = true;
  delete config.routes;
}

await writeFile(outputPath, `${JSON.stringify(config, null, 2)}\n`);
console.log(`Prepared ${path.relative(process.cwd(), outputPath)}${attachDomain ? " with salvete.xyz routes" : " for workers.dev"}.`);
