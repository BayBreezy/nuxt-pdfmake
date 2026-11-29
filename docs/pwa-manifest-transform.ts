import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

type ManifestEntry = { url: string; revision: string | null; size: number };

const publicDir = fileURLToPath(new URL("./.output/public/", import.meta.url));
const appManifestFolder = "_nuxt/builds/";
const latest = `${appManifestFolder}latest.json`;
const buildMetaRegExp = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.json$/i;

/**
 * Replaces the default @vite-pwa/nuxt precache manifest transform.
 *
 * The default maps `foo/bar.html` to `foo`, which is only right for the `foo/bar/index.html`
 * layout. These docs prerender with `autoSubfolderIndex: false` (`examples/basic.html`), so every
 * page in a folder collapsed into one URL with conflicting revisions and Workbox refused to
 * install the service worker. This maps `foo/bar.html` to `foo/bar` (the URL Netlify serves)
 * and otherwise keeps the module's handling of the Nuxt app manifest files.
 */
export async function pwaManifestTransform(entries: ManifestEntry[]) {
  for (const e of entries) {
    if (!e.url.endsWith(".html")) continue;
    const url = e.url.replace(/^\//, "");
    e.url = url === "index.html" ? "/" : url.replace(/(\/index)?\.html$/, "");
  }

  const seen = new Set<string>();
  const manifest = entries.filter((e) => {
    if (e.url === latest) return false;
    if (e.url.startsWith(appManifestFolder) && buildMetaRegExp.test(e.url)) {
      if (seen.has(e.url)) return false;
      seen.add(e.url);
      e.revision = null;
    }
    return true;
  });

  // Re-add latest.json with a hash of its final contents, as the module does
  const latestJson = await readFile(`${publicDir}${latest}`, "utf-8").catch(() => undefined);
  if (latestJson !== undefined) {
    manifest.push({
      url: latest,
      revision: createHash("md5").update(latestJson).digest("hex"),
      size: Buffer.byteLength(latestJson),
    });
  }

  return { manifest, warnings: [] };
}
