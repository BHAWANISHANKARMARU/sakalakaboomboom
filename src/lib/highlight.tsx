import type { ReactNode } from "react";

const KW = new Set(
  "if else for while do switch case default break continue return using namespace class struct public private protected virtual override const new delete this true false nullptr try catch throw template typename auto static operator friend inline enum sizeof".split(
    " ",
  ),
);
const TY = new Set(
  "int long short float double char bool void string vector map set unordered_map unordered_set pair queue stack deque priority_queue size_t cout cin endl std unique_ptr shared_ptr greater list".split(
    " ",
  ),
);

const RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#\w+(?:\s*<[^>\n]*>)?|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

/** Very small C++ highlighter for static code blocks. */
export function highlightCpp(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of code.matchAll(RE)) {
    const s = m[0];
    const idx = m.index ?? 0;
    if (idx > last) out.push(code.slice(last, idx));
    let cls = "";
    if (s.startsWith("//") || s.startsWith("/*")) cls = "tok-com";
    else if (s.startsWith('"') || s.startsWith("'")) cls = "tok-str";
    else if (s.startsWith("#")) cls = "tok-pre";
    else if (/^\d/.test(s)) cls = "tok-num";
    else if (KW.has(s)) cls = "tok-kw";
    else if (TY.has(s)) cls = "tok-ty";
    out.push(cls ? <span key={i++} className={cls}>{s}</span> : s);
    last = idx + s.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
