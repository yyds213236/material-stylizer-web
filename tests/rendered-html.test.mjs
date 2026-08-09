import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the material stylizer shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="zh-CN">/i);
  assert.match(html, /<title>素材统一化 · 在线版<\/title>/i);
  assert.match(html, /title="素材统一化在线编辑器"/);
  assert.match(html, /src="\/editor"/);
  assert.match(html, /href="\/legal"/);
  assert.match(html, /开源许可与源码/);
});

test("wires the browser-local editor, cutout, and legal routes", async () => {
  const [shell, layout, worker] = await Promise.all([
    readFile(new URL("../app/EditorShell.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../worker/index.ts", import.meta.url), "utf8"),
  ]);

  assert.match(shell, /import\(\s*"@imgly\/background-removal"\s*\)/);
  assert.match(shell, /model:\s*"isnet_quint8"/);
  assert.match(shell, /src="\/editor"/);
  assert.match(layout, /title:\s*"素材统一化 · 在线版"/);
  assert.match(worker, /url\.pathname === "\/editor"/);
  assert.match(worker, /url\.pathname === "\/legal"/);

  const [editorResponse, legalResponse] = await Promise.all([
    render("/editor"),
    render("/legal"),
  ]);
  assert.equal(editorResponse.status, 200);
  assert.match(await editorResponse.text(), /素材统一化/);
  assert.equal(legalResponse.status, 200);
  assert.match(await legalResponse.text(), /GNU AGPL v3/);
});
