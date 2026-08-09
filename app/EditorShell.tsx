"use client";

import { useEffect, useState } from "react";

type ProgressCallback = (percent: number) => void;

declare global {
  interface Window {
    materialStylizerServices?: {
      cutout: (image: Blob, progress?: ProgressCallback) => Promise<Blob>;
    };
  }
}

export function EditorShell() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    window.materialStylizerServices = {
      async cutout(image, onProgress) {
        const { default: removeBackground } = await import(
          "@imgly/background-removal"
        );
        return removeBackground(image, {
          device: "cpu",
          model: "isnet_quint8",
          output: { format: "image/png", quality: 1 },
          progress: (_asset, current, total) => {
            if (total > 0) {
              onProgress?.(Math.min(100, Math.round((current / total) * 100)));
            }
          },
        });
      },
    };
    setReady(true);
    return () => {
      delete window.materialStylizerServices;
    };
  }, []);

  return (
    <main className="site-shell">
      {ready ? (
        <iframe
          className="editor-frame"
          src="/editor.html"
          title="素材统一化在线编辑器"
          allow="webgpu"
        />
      ) : (
        <div className="site-loading">正在打开素材统一化…</div>
      )}
      <a
        className="source-link"
        href="/legal.html"
        target="_blank"
        rel="noreferrer"
      >
        开源许可与源码
      </a>
    </main>
  );
}
