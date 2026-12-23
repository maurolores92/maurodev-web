import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { gzip } from "node:zlib";

const compress = promisify(gzip);

const COMPRESSIBLE = /\.(js|css|svg)$/i;
const MIN_BYTES = 1025;

/** Writes a .gz next to every script, stylesheet and SVG so nginx can serve it (`gzip_static`). */
export const gzipAssets = () => ({
    name: "gzip-assets",
    hooks: {
        "astro:build:done": async ({ dir }) => {
            const root = fileURLToPath(dir);
            const files = (await readdir(root, { recursive: true })).filter((file) => COMPRESSIBLE.test(file));

            await Promise.all(
                files.map(async (file) => {
                    const path = join(root, file);
                    const content = await readFile(path);
                    if (content.length < MIN_BYTES) return;
                    await writeFile(`${path}.gz`, await compress(content, { level: 9 }));
                })
            );
        },
    },
});
