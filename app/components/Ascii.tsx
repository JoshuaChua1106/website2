"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const CHARS = " .:-=+*#%@";
// CSS variable set by next/font in app/layout.tsx.
const FONT_VAR = "--font-roboto-mono";
const FONT = `var(${FONT_VAR}), monospace`;
// The text is laid out at this size, then scaled to fit the box. A large size
// avoids per-glyph pixel rounding that makes small text drift wider/narrower.
const LAYOUT_PX = 100;

type Props = {
  src: string;
  cols?: number;
  /** Horizontal stretch: >1 makes the art wider relative to its height. */
  stretch?: number;
  /** Remove empty rows from the top and bottom (default true). */
  trim?: boolean;
  className?: string;
};

export default function Ascii({ src, cols = 120, stretch = 1, trim = true, className }: Props) {
  const [text, setText] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  // Scale the rendered text so its real width matches the box exactly, and
  // give the box the scaled height (transforms don't affect layout).
  useLayoutEffect(() => {
    const box = boxRef.current;
    const pre = preRef.current;
    if (!box || !pre || !text) return;

    const fit = () => {
      const scale = box.clientWidth / pre.offsetWidth;
      pre.style.transform = `scale(${scale})`;
      box.style.height = `${pre.offsetHeight * scale}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [text]);

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();

    img.onload = async () => {
      // Canvas can't read CSS variables, so resolve the real family name,
      // and wait for it to load so we measure Roboto Mono, not the fallback.
      const family =
        getComputedStyle(document.documentElement).getPropertyValue(FONT_VAR).trim() || "monospace";
      await document.fonts.load(`100px ${family}`).catch(() => {});
      if (cancelled) return;

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      // Character width as a fraction of font size; sets the row count so the
      // art keeps the image's proportions.
      ctx.font = `100px ${family}`;
      const cw = ctx.measureText("M").width / 100 || 0.6;

      const rows = Math.max(1, Math.round((cols * (img.height / img.width) * cw) / stretch));
      // Resizing the canvas resets its state, so the font set above is cleared.
      canvas.width = cols;
      canvas.height = rows;
      ctx.drawImage(img, 0, 0, cols, rows);
      const { data } = ctx.getImageData(0, 0, cols, rows);

      const lines: string[] = [];
      for (let y = 0; y < rows; y++) {
        let line = "";
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const light = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          const dark = (1 - light) * (data[i + 3] / 255);
          line += CHARS[Math.round(dark * (CHARS.length - 1))];
        }
        lines.push(line);
      }

      // Drop blank rows above and below the artwork.
      if (trim) {
        while (lines.length > 1 && !lines[0].trim()) lines.shift();
        while (lines.length > 1 && !lines[lines.length - 1].trim()) lines.pop();
      }
      setText(lines.join("\n"));
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src, cols, stretch, trim]);

  return (
    <div ref={boxRef} className={className} style={{ overflow: "hidden" }} aria-hidden="true">
      <pre
        ref={preRef}
        style={{
          fontFamily: FONT,
          fontSize: LAYOUT_PX,
          lineHeight: 1,
          width: "max-content",
          transformOrigin: "0 0",
        }}
      >
        {text}
      </pre>
    </div>
  );
}