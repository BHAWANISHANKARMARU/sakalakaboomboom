"use client";

import type { CodeLanguage } from "@/content/types";
import Editor, { type BeforeMount } from "@monaco-editor/react";
import { ui, useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const defineThemes: BeforeMount = (monaco) => {
  monaco.editor.defineTheme("seekho-light", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "comment", foreground: "6e7781" },
      { token: "keyword", foreground: "cf222e" },
      { token: "string", foreground: "0a7a3b" },
      { token: "number", foreground: "b35900" },
      { token: "type", foreground: "0550ae" },
    ],
    colors: {
      "editor.background": "#f7f8fa",
      "editor.foreground": "#1f2328",
      "editor.lineHighlightBackground": "#eceef2",
      "editor.lineHighlightBorder": "#00000000",
      "editorLineNumber.foreground": "#8c959f",
      "editorLineNumber.activeForeground": "#0969da",
      "editorCursor.foreground": "#0969da",
      "editor.selectionBackground": "#b6e3ff",
      "editorIndentGuide.background1": "#eaeef2",
    },
  });
  monaco.editor.defineTheme("seekho-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "8b949e" },
      { token: "keyword", foreground: "ff7b72" },
      { token: "string", foreground: "8ee3a7" },
      { token: "number", foreground: "ffb86b" },
      { token: "type", foreground: "79c0ff" },
    ],
    colors: {
      "editor.background": "#111a27",
      "editor.foreground": "#e6edf3",
      "editor.lineHighlightBackground": "#1a2536",
      "editor.lineHighlightBorder": "#00000000",
      "editorLineNumber.foreground": "#6e7681",
      "editorLineNumber.activeForeground": "#4493f8",
      "editorCursor.foreground": "#4493f8",
      "editor.selectionBackground": "#264f78",
      "editorIndentGuide.background1": "#21262d",
    },
  });
};

export default function CodeEditor({
  value,
  onChange,
  height = 320,
  language = "cpp",
}: {
  value: string;
  onChange: (v: string) => void;
  language?: CodeLanguage;
  height?: number | string;
}) {
  const { tr } = useLang();
  const { theme } = useTheme();
  return (
    <Editor
      height={height}
      language={language}
      theme={theme === "dark" ? "seekho-dark" : "seekho-light"}
      value={value}
      beforeMount={defineThemes}
      onChange={(v) => onChange(v ?? "")}
      loading={<div className="grid h-full place-items-center text-sm text-faint">{tr(ui.editorLoading)}</div>}
      options={{
        fontSize: 15,
        fontLigatures: false,
        fontFamily: "var(--font-jb), ui-monospace, Menlo, monospace",
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        padding: { top: 14, bottom: 14 },
        tabSize: 4,
        automaticLayout: true,
        renderLineHighlight: "line",
        overviewRulerLanes: 0,
        hideCursorInOverviewRuler: true,
        scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8, alwaysConsumeMouseWheel: false },
      }}
    />
  );
}
