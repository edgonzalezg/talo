// MapLibre loads its worker by URL at run time, so the bundler cannot include it.
import { copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = dirname(fileURLToPath(import.meta.resolve("maplibre-gl")));
const target = join(import.meta.dirname, "../../public/maplibre");
const file = "maplibre-gl-worker.mjs";

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await copyFile(join(source, file), join(target, file));
