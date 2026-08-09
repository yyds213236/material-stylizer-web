"use client";

import { useEffect } from "react";

type ProgressCallback = (percent: number) => void;

declare global {
  interface Window {
    materialStylizerServices?: {
      cutout: (image: Blob, progress?: ProgressCallback) => Promise<Blob>;
    };
  }
}

export function EditorShell() {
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
    return () => {
      delete window.materialStylizerServices;
    };
  }, []);

  return (
    <main className="site-shell">
      <iframe
        className="editor-frame"
        src="/editor"
        title="素材统一化在线编辑器"
        allow="webgpu"
      />
      <a
        className="source-link"
        href="/legal"
        target="_blank"
        rel="noreferrer"
      >
        开源许可与源码
      </a>
    </main>
  );
}
