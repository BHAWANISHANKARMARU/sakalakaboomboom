import { t, type T } from "@/content/types";

/**
 * Turns a small C++ program into "line by line" steps with a kid-friendly
 * explanation in English, Hindi and Hinglish. Rule based: it understands the
 * kinds of lines used in the lessons and falls back to a generic sentence.
 */
export type WalkStep = { lines: number[]; text: T; note?: string };

type Kind = "setup" | "speed" | "skip" | "normal";

export const fill = (x: T, v: Record<string, string | T>): T => {
  const rep = (s: string, l: keyof T) =>
    s.replace(/\{(\w+)\}/g, (_, k) => {
      const val = v[k];
      if (val === undefined) return "";
      return typeof val === "string" ? val : val[l];
    });
  return { en: rep(x.en, "en"), hi: rep(x.hi, "hi"), hg: rep(x.hg, "hg") };
};

export const joinT = (parts: T[], sep: T): T => ({
  en: parts.map((p) => p.en).join(sep.en),
  hi: parts.map((p) => p.hi).join(sep.hi),
  hg: parts.map((p) => p.hg).join(sep.hg),
});

export const catT = (...parts: T[]): T => joinT(parts, t(" ", " ", " "));

/* ---------- vocabulary ---------- */

const TYPE_WORD: Record<string, T> = {
  int: t("a whole number", "पूरे नंबर", "poore number"),
  "long long": t("a very big number", "बहुत बड़े नंबर", "bahut bade number"),
  double: t("a decimal number", "दशमलव वाले नंबर", "decimal wale number"),
  float: t("a decimal number", "दशमलव वाले नंबर", "decimal wale number"),
  char: t("one letter", "एक अक्षर", "ek letter"),
  string: t("a word", "शब्द", "word"),
  bool: t("true / false", "true / false", "true / false"),
  auto: t("anything (C++ guesses the type)", "कुछ भी (टाइप C++ खुद समझेगा)", "kuch bhi (type C++ khud samjhega)"),
  size_t: t("a size number", "साइज़ वाले नंबर", "size wale number"),
};

const CONTAINER: Record<string, T> = {
  vector: t("a **vector** — a magic bag that can grow", "एक **vector** — बढ़ने वाला जादुई थैला", "ek **vector** — badhne wala jaadui bag"),
  stack: t("a **stack** — a pile of plates (last in, first out)", "एक **stack** — प्लेटों का ढेर (आखिर में आया, पहले गया)", "ek **stack** — plates ka dher (last in, first out)"),
  queue: t("a **queue** — a line (first in, first out)", "एक **queue** — लाइन (पहले आया, पहले गया)", "ek **queue** — line (first in, first out)"),
  deque: t("a **deque** — a line with doors at both ends", "एक **deque** — दोनों तरफ़ दरवाज़े वाली लाइन", "ek **deque** — dono taraf darwaze wali line"),
  set: t("a **set** — keeps each thing once, in order", "एक **set** — हर चीज़ एक बार, क्रम में", "ek **set** — har cheez ek baar, order me"),
  unordered_set: t("an **unordered_set** — keeps each thing once (fast, no order)", "एक **unordered_set** — हर चीज़ एक बार (तेज़, बिना क्रम)", "ek **unordered_set** — har cheez ek baar (fast, bina order)"),
  multiset: t("a **multiset** — in order, repeats allowed", "एक **multiset** — क्रम में, दोहराव चलता है", "ek **multiset** — order me, repeat allowed"),
  map: t("a **map** — key → value, like a dictionary", "एक **map** — key → value, डिक्शनरी जैसा", "ek **map** — key → value, dictionary jaisa"),
  unordered_map: t("an **unordered_map** — key → value (fast, no order)", "एक **unordered_map** — key → value (तेज़, बिना क्रम)", "ek **unordered_map** — key → value (fast, bina order)"),
  multimap: t("a **multimap** — one key, many values", "एक **multimap** — एक key, कई value", "ek **multimap** — ek key, kai values"),
  priority_queue: t("a **priority_queue** — the biggest always comes first", "एक **priority_queue** — सबसे बड़ा हमेशा पहले", "ek **priority_queue** — sabse bada hamesha pehle"),
  pair: t("a **pair** — two things tied together", "एक **pair** — दो चीज़ें साथ बँधी", "ek **pair** — do cheezein saath bandhi"),
  list: t("a **list** — a chain of boxes", "एक **list** — डिब्बों की चेन", "ek **list** — dabbon ki chain"),
  unique_ptr: t("a **smart pointer** that cleans up by itself", "एक **स्मार्ट पॉइंटर** जो खुद सफ़ाई करता है", "ek **smart pointer** jo khud safai karta hai"),
  shared_ptr: t("a **smart pointer** that can have many owners", "एक **स्मार्ट पॉइंटर** जिसके कई मालिक हो सकते हैं", "ek **smart pointer** jiske kai owners ho sakte hain"),
  bitset: t("a **bitset** — a row of 0/1 switches", "एक **bitset** — 0/1 स्विच की कतार", "ek **bitset** — 0/1 switches ki line"),
};

/* ---------- small text helpers ---------- */

/** Remove a trailing // comment that is not inside a string. */
export function splitComment(line: string): [string, string | undefined] {
  let inStr: string | null = null;
  for (let i = 0; i < line.length - 1; i++) {
    const c = line[i];
    if (inStr) {
      if (c === "\\") i++;
      else if (c === inStr) inStr = null;
    } else if (c === '"' || c === "'") inStr = c;
    else if (c === "/" && line[i + 1] === "/") return [line.slice(0, i).trimEnd(), line.slice(i + 2).trim()];
  }
  return [line, undefined];
}

/** Text inside the first balanced ( ) starting at index `open`, and what follows. */
export function paren(s: string, open: number): [string, string] {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === "(") depth++;
    else if (s[i] === ")") {
      depth--;
      if (depth === 0) return [s.slice(open + 1, i), s.slice(i + 1).trim()];
    }
  }
  return [s.slice(open + 1), ""];
}

/** Split by commas that are not inside () {} [] <> or quotes. */
export function splitTop(s: string, sep = ","): string[] {
  const out: string[] = [];
  let depth = 0;
  let inStr: string | null = null;
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      cur += c;
      if (c === "\\") cur += s[++i] ?? "";
      else if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'") inStr = c;
    if ("({[".includes(c)) depth++;
    if (")}]".includes(c)) depth--;
    if (depth === 0 && s.startsWith(sep, i)) {
      out.push(cur.trim());
      cur = "";
      i += sep.length - 1;
      continue;
    }
    cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

export const code = (s: string) => "`" + s.replace(/`/g, "'") + "`";
const isNewline = (p: string) => p === '"\\n"' || p === "endl" || p === "'\\n'";

function describeValue(p: string): T {
  if (isNewline(p)) return t("a new line", "नई लाइन", "nayi line");
  if (/^".*"$/.test(p) || /^'.*'$/.test(p)) return fill(t("the text {x}", "लिखा हुआ {x}", "text {x}"), { x: code(p.slice(1, -1) || " ") });
  if (/^-?\d+(\.\d+)?$/.test(p)) return fill(t("the number {x}", "नंबर {x}", "number {x}"), { x: code(p) });
  if (/\s[+\-*/%]\s|\?/.test(p)) return fill(t("the answer of {x}", "{x} का जवाब", "{x} ka jawab"), { x: code(p) });
  return fill(t("the value of {x}", "{x} की वैल्यू", "{x} ki value"), { x: code(p) });
}

const THEN = t(", then ", ", फिर ", ", phir ");

/* ---------- one statement ---------- */

function explainStatement(s: string): T {
  let m: RegExpMatchArray | null;

  // cout << a << b;
  if (/^(std::)?cout\s*<</.test(s)) {
    const parts = splitTop(s.replace(/^(std::)?cout\s*<</, "").replace(/;\s*$/, ""), "<<");
    const said = joinT(parts.map(describeValue), THEN);
    return fill(t("Show on the screen: {p}.", "स्क्रीन पर दिखाओ: {p}।", "Screen pe dikhao: {p}."), { p: said });
  }

  // cin >> a >> b;
  if (/^(std::)?cin\s*>>/.test(s)) {
    const names = splitTop(s.replace(/^(std::)?cin\s*>>/, "").replace(/;\s*$/, ""), ">>").map(code).join(", ");
    return fill(
      t("**Listen** to the user (the Input box) and put what they type into {x}.", "यूज़र की बात **सुनो** (Input बॉक्स) और जो लिखा है उसे {x} में रखो।", "User ki baat **suno** (Input box) aur jo likha hai use {x} me rakho."),
      { x: names },
    );
  }

  if ((m = s.match(/^getline\s*\(\s*cin\s*,\s*(\w+)\s*\)/)))
    return fill(t("Read the **whole line** (with spaces) into {x}.", "**पूरी लाइन** (स्पेस समेत) {x} में पढ़ो।", "**Poori line** (spaces samet) {x} me padho."), { x: code(m[1]) });

  if (s === "break;") return t("**Stop the loop** right now and jump out of it.", "**लूप अभी रोको** और बाहर निकल जाओ।", "**Loop abhi roko** aur bahar nikal jao.");
  if (s === "continue;") return t("Skip the rest of this round and go to the **next round**.", "इस चक्कर का बाकी छोड़ो और **अगले चक्कर** पर जाओ।", "Is round ka baaki chhodo aur **agle round** pe jao.");
  if (s === "return 0;") return t("**All done!** `return 0` tells the computer \"everything went fine\".", "**सब हो गया!** `return 0` कंप्यूटर को बताता है \"सब ठीक रहा\"।", "**Sab ho gaya!** `return 0` computer ko batata hai \"sab theek raha\".");
  if (s === "return;") return t("Stop this function here and go back.", "फ़ंक्शन यहीं रोको और वापस जाओ।", "Function yahin roko aur wapas jao.");
  if ((m = s.match(/^return\s+(.+);$/)))
    return fill(t("**Give back** {x} as the answer of this function.", "इस फ़ंक्शन के जवाब में {x} **वापस दो**।", "Is function ke jawab me {x} **wapas do**."), { x: code(m[1]) });

  // x++  ++x  x--
  if ((m = s.match(/^(\+\+)?([\w.\[\]>*-]+?)(\+\+)?;$/)) && (m[1] || m[3]))
    return fill(t("Add **1** to {x}.", "{x} में **1** जोड़ो।", "{x} me **1** jodo."), { x: code(m[2]) });
  if ((m = s.match(/^(--)?([\w.\[\]>*]+?)(--)?;$/)) && (m[1] || m[3]))
    return fill(t("Take **1** away from {x}.", "{x} में से **1** घटाओ।", "{x} me se **1** ghatao."), { x: code(m[2]) });

  // x += 5
  if ((m = s.match(/^([\w.\[\]>*-]+)\s*([+\-*/%])=\s*(.+);$/))) {
    const [, x, op, v] = m;
    const msg: Record<string, T> = {
      "+": t("Add {v} to {x}.", "{x} में {v} जोड़ो।", "{x} me {v} jodo."),
      "-": t("Take {v} away from {x}.", "{x} में से {v} घटाओ।", "{x} me se {v} ghatao."),
      "*": t("Multiply {x} by {v}.", "{x} को {v} से गुणा करो।", "{x} ko {v} se guna karo."),
      "/": t("Divide {x} by {v}.", "{x} को {v} से भाग दो।", "{x} ko {v} se bhaag do."),
      "%": t("Keep only the leftover of {x} ÷ {v}.", "{x} ÷ {v} का सिर्फ़ बचा हुआ रखो।", "{x} ÷ {v} ka sirf bacha hua rakho."),
    };
    return fill(msg[op], { x: code(x), v: code(v) });
  }

  // container methods
  if ((m = s.match(/^([\w.\[\]]+?)(?:\.|->)(push_back|emplace_back|pop_back|push|emplace|pop|insert|erase|clear|push_front|pop_front)\((.*)\);$/))) {
    const [, o, fn, a] = m;
    const msg: Record<string, T> = {
      push_back: t("Put {a} at the **end** of {o}.", "{a} को {o} के **आखिर** में डालो।", "{a} ko {o} ke **end** me daalo."),
      emplace_back: t("Put {a} at the **end** of {o}.", "{a} को {o} के **आखिर** में डालो।", "{a} ko {o} ke **end** me daalo."),
      pop_back: t("Take out the **last** thing from {o}.", "{o} में से **आखिरी** चीज़ निकालो।", "{o} me se **last** cheez nikalo."),
      push: t("Put {a} into {o}.", "{a} को {o} में डालो।", "{a} ko {o} me daalo."),
      emplace: t("Put {a} into {o}.", "{a} को {o} में डालो।", "{a} ko {o} me daalo."),
      pop: t("Take out one thing from {o} (the one at the top / front).", "{o} में से एक चीज़ निकालो (जो ऊपर / आगे है)।", "{o} me se ek cheez nikalo (jo upar / aage hai)."),
      insert: t("Add {a} into {o}.", "{a} को {o} में जोड़ो।", "{a} ko {o} me jodo."),
      erase: t("Remove {a} from {o}.", "{o} में से {a} हटाओ।", "{o} me se {a} hatao."),
      clear: t("Make {o} completely **empty**.", "{o} को पूरा **खाली** करो।", "{o} ko poora **khaali** karo."),
      push_front: t("Put {a} at the **front** of {o}.", "{a} को {o} के **आगे** डालो।", "{a} ko {o} ke **aage** daalo."),
      pop_front: t("Take out the **first** thing from {o}.", "{o} में से **पहली** चीज़ निकालो।", "{o} me se **pehli** cheez nikalo."),
    };
    return fill(msg[fn], { o: code(o), a: code(a || "") });
  }

  // algorithms
  if ((m = s.match(/^(?:std::)?(sort|stable_sort)\((\w+)\.(r?)begin\(\)/))) {
    const down = /greater|rbegin|>\s*b/.test(s);
    return fill(
      down
        ? t("**Arrange** {c} from **big to small**.", "{c} को **बड़े से छोटे** में **सजाओ**।", "{c} ko **bade se chhote** me **sajao**.")
        : t("**Arrange** {c} from **small to big**.", "{c} को **छोटे से बड़े** में **सजाओ**।", "{c} ko **chhote se bade** me **sajao**."),
      { c: code(m[2]) },
    );
  }
  if ((m = s.match(/^(?:std::)?reverse\((\w+)\.begin/)))
    return fill(t("**Turn {c} around** — the last becomes first.", "**{c} को उल्टा करो** — आखिरी पहला बन जाता है।", "**{c} ko ulta karo** — last pehla ban jaata hai."), { c: code(m[1]) });
  if ((m = s.match(/^(?:std::)?swap\((.+),\s*(.+)\);$/)))
    return fill(t("**Exchange** {a} and {b}.", "{a} और {b} की **अदला-बदली** करो।", "{a} aur {b} ki **adla-badli** karo."), { a: code(m[1]), b: code(m[2]) });
  if ((m = s.match(/^throw\s+(.+);$/)))
    return fill(t("**Shout \"problem!\"** ({x}) and jump to the `catch` part.", "**\"गड़बड़!\" चिल्लाओ** ({x}) और `catch` वाले हिस्से पर कूदो।", "**\"Gadbad!\" chillao** ({x}) aur `catch` wale part pe koodo."), { x: code(m[1]) });

  // container declaration:  vector<int> v(5, 0);
  if ((m = s.match(/^(?:std::)?(\w+)\s*<(.+)>\s+(\w+)\s*(.*);$/)) && CONTAINER[m[1]]) {
    const [, kind, inner, name, rest] = m;
    let what = CONTAINER[kind];
    if (kind === "vector" && /^\s*vector/.test(inner))
      what = t("a **table** (a vector of vectors — rows and columns)", "एक **टेबल** (vector के अंदर vector — पंक्ति और कॉलम)", "ek **table** (vector ke andar vector — rows aur columns)");
    let extra = t("", "", "");
    const args = rest.startsWith("(") ? splitTop(paren(rest, 0)[0]) : [];
    if (rest.startsWith("=") || rest.startsWith("{"))
      extra = fill(t(", already filled with {v}", ", पहले से {v} से भरा हुआ", ", pehle se {v} se bhara hua"), { v: code(rest.replace(/^=\s*/, "")) });
    else if (args.length === 1 && kind !== "priority_queue")
      extra = fill(t(" with {n} empty spots", " जिसमें {n} खाली जगह हैं", " jisme {n} khaali jagah hain"), { n: code(args[0]) });
    else if (args.length === 2 && kind === "vector")
      extra = fill(t(" with {n} spots, each holding {v}", " जिसमें {n} जगह हैं, हर एक में {v}", " jisme {n} jagah hain, har ek me {v}"), { n: code(args[0]), v: code(args[1]) });
    if (kind === "priority_queue" && /greater/.test(inner))
      what = t("a **priority_queue** where the **smallest** comes first", "एक **priority_queue** जिसमें **सबसे छोटा** पहले आता है", "ek **priority_queue** jisme **sabse chhota** pehle aata hai");
    return fill(t("Make {w} named {n}{e}.", "{w} बनाओ, नाम {n}{e}।", "{w} banao, naam {n}{e}."), { w: what, n: code(name), e: extra });
  }

  // basic declaration:  int a = 5, b;   long long x;   string s = "hi";
  if ((m = s.match(/^(?:const\s+)?(long long|unsigned long long|int|double|float|char|string|bool|auto|size_t)\s+(.+);$/))) {
    const type = m[1].replace("unsigned ", "");
    const word = TYPE_WORD[type] ?? TYPE_WORD.int;
    const pieces = splitTop(m[2]).map((piece) => {
      let p: RegExpMatchArray | null;
      if ((p = piece.match(/^\*\s*(\w+)\s*=\s*&(\w+)$/)))
        return fill(t("Make a **pointer** {n} that keeps the **address** of {x}.", "एक **pointer** {n} बनाओ जो {x} का **पता** रखता है।", "Ek **pointer** {n} banao jo {x} ka **address** rakhta hai."), { n: code(p[1]), x: code(p[2]) });
      if ((p = piece.match(/^\*\s*(\w+)\s*=\s*(.+)$/)))
        return fill(t("Make a **pointer** {n} and point it at {x}.", "एक **pointer** {n} बनाओ और उसे {x} की ओर करो।", "Ek **pointer** {n} banao aur use {x} ki taraf karo."), { n: code(p[1]), x: code(p[2]) });
      if ((p = piece.match(/^&\s*(\w+)\s*=\s*(\w+)$/)))
        return fill(t("{n} is just **another name** for {x} (same box!).", "{n} बस {x} का **दूसरा नाम** है (वही डिब्बा!)।", "{n} bas {x} ka **doosra naam** hai (wahi dabba!)."), { n: code(p[1]), x: code(p[2]) });
      if ((p = piece.match(/^(\w+)\s*\[(.*?)\](?:\[(.*?)\])?\s*(?:=\s*(.+))?$/)))
        return p[4]
          ? fill(t("Make a **row of {k} boxes** called {n} for {w}, filled with {v}.", "{n} नाम की **{k} डिब्बों की कतार** बनाओ ({w} के लिए), उसमें {v} भरो।", "{n} naam ki **{k} dabbon ki line** banao ({w} ke liye), usme {v} bharo."), { k: p[2] || "?", n: code(p[1]), w: word, v: code(p[4]) })
          : fill(t("Make a **row of {k} boxes** called {n} for {w}.", "{n} नाम की **{k} डिब्बों की कतार** बनाओ ({w} के लिए)।", "{n} naam ki **{k} dabbon ki line** banao ({w} ke liye)."), { k: p[2] || "?", n: code(p[1]), w: word });
      if ((p = piece.match(/^(\w+)\s*=\s*(.+)$/)))
        return fill(t("Make a box {n} for {w} and put {v} in it.", "डिब्बा {n} बनाओ ({w} के लिए) और उसमें {v} रखो।", "Dabba {n} banao ({w} ke liye) aur usme {v} rakho."), { n: code(p[1]), w: word, v: code(p[2]) });
      return fill(t("Make an empty box {n} for {w}.", "खाली डिब्बा {n} बनाओ ({w} के लिए)।", "Khaali dabba {n} banao ({w} ke liye)."), { n: code(piece) });
    });
    return catT(...pieces);
  }

  // our own types:  Student s;  Box b(1, 2);  Node* head = new Node(5);
  if ((m = s.match(/^([A-Z]\w*)(?:<[^>]*>)?\s*(\*?)\s*(\w+)(.*);$/))) {
    const [, type, star, name, rest] = m;
    if (star || /new\s/.test(rest))
      return fill(t("Make {n}, a **pointer** to a {t} box{x}.", "{n} बनाओ, एक {t} डिब्बे का **pointer**{x}।", "{n} banao, ek {t} dabbe ka **pointer**{x}."), {
        n: code(name),
        t: code(type),
        x: /new\s/.test(rest) ? t(" — `new` makes a brand-new box", " — `new` एक बिल्कुल नया डिब्बा बनाता है", " — `new` ek bilkul naya dabba banata hai") : t("", "", ""),
      });
    return fill(t("Make {n}, a box of our own type {t}{x}.", "{n} बनाओ, हमारे अपने टाइप {t} का डिब्बा{x}।", "{n} banao, hamare apne type {t} ka dabba{x}."), {
      n: code(name),
      t: code(type),
      x: rest.trim() ? fill(t(", filled with {v}", ", {v} से भरा हुआ", ", {v} se bhara hua"), { v: code(rest.replace(/^=\s*/, "").trim()) }) : t("", "", ""),
    });
  }

  // assignment:  x = 5;  a[i] = 3;  p->next = b;
  if ((m = s.match(/^([\w.\[\]>*"'-]+)\s*=\s*([^=].*);$/)))
    return fill(t("Put {v} into {x} (the old value goes away).", "{x} में {v} रखो (पुरानी वैल्यू हट जाती है)।", "{x} me {v} rakho (purani value hat jaati hai)."), { x: code(m[1]), v: code(m[2]) });

  // any other call:  greet("Ana");
  if ((m = s.match(/^(\w+)\((.*)\);$/)))
    return m[2]
      ? fill(t("Run the machine {f} with {a}.", "मशीन {f} को {a} के साथ चलाओ।", "Machine {f} ko {a} ke saath chalao."), { f: code(m[1]), a: code(m[2]) })
      : fill(t("Run the machine {f}.", "मशीन {f} चलाओ।", "Machine {f} chalao."), { f: code(m[1]) });
  if ((m = s.match(/^(\w+)(?:\.|->)(\w+)\((.*)\);$/)))
    return fill(t("Ask {o} to do its job {f}.", "{o} से उसका काम {f} करवाओ।", "{o} se uska kaam {f} karwao."), { o: code(m[1]), f: code(m[2] + "(" + m[3] + ")") });

  return fill(t("Do this: {l}", "ये करो: {l}", "Ye karo: {l}"), { l: code(s) });
}

/* ---------- one line ---------- */

function explainLine(raw: string): { kind: Kind; text?: T } {
  const s = raw.trim();
  let m: RegExpMatchArray | null;

  if (!s || /^[{}]+;?$/.test(s) || s === "};") return { kind: "skip" };
  if (s.startsWith("#include") || /^using namespace std;$/.test(s)) return { kind: "setup" };
  if (/^int main\s*\(/.test(s)) return { kind: "setup", text: MAIN_TEXT };
  if (/sync_with_stdio|cin\.tie/.test(s)) return { kind: "speed" };

  if ((m = s.match(/^(struct|class)\s+(\w+)/)))
    return {
      kind: "normal",
      text: fill(t("Design our **own kind of box** called {n}. Everything inside its {  } belongs to it.", "हमारा **अपना डिब्बा-टाइप** {n} डिज़ाइन करो। इसके {  } के अंदर की हर चीज़ इसकी है।", "Hamara **apna dabba-type** {n} design karo. Iske {  } ke andar ki har cheez iski hai."), { n: code(m[2]) }),
    };
  if (s === "public:") return { kind: "normal", text: t("`public:` — **everyone** can use the things below.", "`public:` — नीचे की चीज़ें **सब** इस्तेमाल कर सकते हैं।", "`public:` — neeche ki cheezein **sab** use kar sakte hain.") };
  if (s === "private:") return { kind: "normal", text: t("`private:` — the things below are **secret**; only this class can touch them.", "`private:` — नीचे की चीज़ें **गुप्त** हैं; सिर्फ़ यही class छू सकती है।", "`private:` — neeche ki cheezein **secret** hain; sirf yahi class chhoo sakti hai.") };
  if (s === "protected:") return { kind: "normal", text: t("`protected:` — only this class and its children can use the things below.", "`protected:` — नीचे की चीज़ें सिर्फ़ यह class और इसके बच्चे इस्तेमाल कर सकते हैं।", "`protected:` — neeche ki cheezein sirf ye class aur iske bachche use kar sakte hain.") };
  if ((m = s.match(/^template\s*<(.+)>/)))
    return { kind: "normal", text: t("`template` — the next code works for **any type**. `T` is a blank that C++ fills in.", "`template` — अगला कोड **हर टाइप** के लिए चलता है। `T` एक खाली जगह है जिसे C++ भरता है।", "`template` — agla code **har type** ke liye chalta hai. `T` ek khaali jagah hai jise C++ bharta hai.") };

  // multi-line list:  int grid[2][3] = {   then   {1, 2, 3},
  if ((m = s.match(/^(?:int|long long|double|char|string|bool)\s+(\w+)((?:\[\w*\])+)\s*=\s*\{$/)))
    return {
      kind: "normal",
      text: fill(t("Make a **table** of boxes called {n} {d} and fill it with the rows below.", "{n} {d} नाम की डिब्बों की **टेबल** बनाओ और नीचे वाली पंक्तियों से भरो।", "{n} {d} naam ki dabbon ki **table** banao aur neeche wali rows se bharo."), { n: code(m[1]), d: code(m[2]) }),
    };
  if ((m = s.match(/^\{(.*)\},?$/)))
    return { kind: "normal", text: fill(t("One row of values: {v}", "पंक्ति की वैल्यू: {v}", "Ek row ki values: {v}"), { v: code(m[1].trim()) }) };

  // if / else if / else
  const ifm = s.match(/^\}?\s*(else\s+)?if\s*\(/);
  if (ifm) {
    const [cond, after] = paren(s, s.indexOf("("));
    const body = after.replace(/^\{\s*/, "").replace(/\}\s*$/, "").trim();
    const head = ifm[1]
      ? fill(t("**Otherwise**, check: is {c} true?", "**नहीं तो**, जाँचो: क्या {c} सच है?", "**Nahi to**, check karo: kya {c} sach hai?"), { c: code(cond) })
      : fill(t("**Check:** is {c} true?", "**जाँचो:** क्या {c} सच है?", "**Check karo:** kya {c} sach hai?"), { c: code(cond) });
    const tail = body
      ? fill(t("If yes → {b}", "अगर हाँ → {b}", "Agar haan → {b}"), { b: explainStatement(body) })
      : t("If yes, do the part inside { }.", "अगर हाँ, तो { } के अंदर वाला काम करो।", "Agar haan, to { } ke andar wala kaam karo.");
    return { kind: "normal", text: catT(head, tail) };
  }
  if ((m = s.match(/^\}?\s*else\s*\{?\s*(.*?)\s*\}?$/))) {
    const body = m[1];
    return {
      kind: "normal",
      text: body
        ? fill(t("**Otherwise** (if the check above was false) → {b}", "**नहीं तो** (अगर ऊपर की जाँच गलत थी) → {b}", "**Nahi to** (agar upar ka check galat tha) → {b}"), { b: explainStatement(body) })
        : t("**Otherwise** (if the check above was false), do this part.", "**नहीं तो** (अगर ऊपर की जाँच गलत थी), ये काम करो।", "**Nahi to** (agar upar ka check galat tha), ye kaam karo."),
    };
  }

  // loops
  if (/^for\s*\(/.test(s)) {
    const [inner, after] = paren(s, s.indexOf("("));
    const body = after.replace(/^\{\s*/, "").replace(/\}\s*$/, "").trim();
    const parts = splitTop(inner, ";");
    let head: T;
    if (parts.length < 3) {
      const colon = inner.search(/[^:]:[^:]/);
      const left = inner.slice(0, colon + 1).trim();
      const right = inner.slice(colon + 2).trim();
      const v = left.replace(/^.*?([&\w]*\[.*\]|\w+)$/, "$1").replace(/^&/, "");
      head = fill(t("**Visit every item** of {c}, one by one. Each time, call it {x}.", "{c} की **हर चीज़ पर** एक-एक करके जाओ। हर बार उसे {x} बुलाओ।", "{c} ki **har cheez pe** ek ek karke jao. Har baar use {x} bulao."), { c: code(right), x: code(v) });
    } else {
      head = fill(t("**Loop!** Start with {i}. Keep going **while** {c}. After each round: {s}.", "**लूप!** {i} से शुरू करो। **जब तक** {c} सच है, चलते रहो। हर चक्कर के बाद: {s}।", "**Loop!** {i} se shuru karo. **Jab tak** {c} sach hai, chalte raho. Har round ke baad: {s}."), {
        i: code(parts[0]),
        c: code(parts[1]),
        s: code(parts[2]),
      });
    }
    const tail = body ? fill(t("Each round → {b}", "हर चक्कर में → {b}", "Har round me → {b}"), { b: explainStatement(body) }) : t("Each round, do the part inside { }.", "हर चक्कर में { } के अंदर वाला काम करो।", "Har round me { } ke andar wala kaam karo.");
    return { kind: "normal", text: catT(head, tail) };
  }
  if (/^while\s*\(/.test(s)) {
    const [cond, after] = paren(s, s.indexOf("("));
    const body = after.replace(/^\{\s*/, "").replace(/\}\s*$/, "").trim();
    const head = fill(t("**Keep repeating while** {c} is true.", "**जब तक** {c} सच है, **दोहराते रहो**।", "**Jab tak** {c} sach hai, **repeat karte raho**."), { c: code(cond) });
    return { kind: "normal", text: body ? catT(head, fill(t("Each time → {b}", "हर बार → {b}", "Har baar → {b}"), { b: explainStatement(body) })) : head };
  }
  if (/^do\s*\{?$/.test(s)) return { kind: "normal", text: t("**do** — do this part **first**, check the rule later.", "**do** — ये काम **पहले** करो, नियम बाद में जाँचो।", "**do** — ye kaam **pehle** karo, rule baad me check karo.") };
  if ((m = s.match(/^\}\s*while\s*\((.*)\);$/)))
    return { kind: "normal", text: fill(t("Now check: is {c} true? If yes, go back up and do it again.", "अब जाँचो: क्या {c} सच है? अगर हाँ, तो ऊपर जाकर फिर करो।", "Ab check karo: kya {c} sach hai? Agar haan, to upar jaake phir karo."), { c: code(m[1]) }) };

  // switch
  if ((m = s.match(/^switch\s*\((.*)\)/))) return { kind: "normal", text: fill(t("Look at {x} and **jump to the matching case**.", "{x} को देखो और **मिलते-जुलते case पर कूदो**।", "{x} ko dekho aur **matching case pe koodo**."), { x: code(m[1]) }) };
  if ((m = s.match(/^case\s+(.+?):\s*(.*)$/))) {
    const head = fill(t("If it is {x}, start here.", "अगर ये {x} है, तो यहाँ से शुरू करो।", "Agar ye {x} hai, to yahan se shuru karo."), { x: code(m[1]) });
    const rest = m[2].replace(/\s*break;\s*$/, "").trim();
    return { kind: "normal", text: rest ? catT(head, explainStatement(rest), /break;/.test(m[2]) ? t("Then `break` — leave the switch.", "फिर `break` — switch से बाहर।", "Phir `break` — switch se bahar.") : t("", "", "")) : head };
  }
  if (/^default\s*:/.test(s)) return { kind: "normal", text: t("`default` — if **no case matched**, do this.", "`default` — अगर **कोई case नहीं मिला**, तो ये करो।", "`default` — agar **koi case match nahi hua**, to ye karo.") };

  // try / catch
  if (/^try\s*\{?$/.test(s)) return { kind: "normal", text: t("`try` — try the risky code inside. If it shouts \"problem!\", we'll catch it.", "`try` — अंदर का जोखिम वाला कोड आज़माओ। अगर \"गड़बड़!\" हुई तो हम पकड़ लेंगे।", "`try` — andar ka risky code try karo. Agar \"gadbad!\" hui to hum pakad lenge.") };
  if (/^\}?\s*catch\s*\(/.test(s)) return { kind: "normal", text: t("`catch` — the **safety net**. If a problem was thrown, we land here.", "`catch` — **सेफ़्टी जाल**। अगर गड़बड़ फेंकी गई, तो हम यहाँ आते हैं।", "`catch` — **safety net**. Agar gadbad phenki gayi, to hum yahan aate hain.") };

  // function definition:  int add(int a, int b) {
  if ((m = s.match(/^(?:virtual\s+|static\s+|inline\s+)?([\w:<>,\s]+?[\s*&]+)(~?\w+)\s*\(([^)]*)\)\s*(?:const\s*)?(?:override\s*)?(\{.*)?$/)) && !/^(if|for|while|switch|return|else)$/.test(m[2])) {
    const ret = m[1].trim();
    const name = m[2];
    const params = m[3].trim();
    const takes = params ? code(params) : t("nothing", "कुछ नहीं", "kuch nahi");
    const gives =
      ret === "void"
        ? t("It gives **nothing** back (it just does a job).", "ये कुछ **वापस नहीं** देती (बस काम करती है)।", "Ye kuch **wapas nahi** deti (bas kaam karti hai).")
        : fill(t("It gives back {r}.", "ये {r} वापस देती है।", "Ye {r} wapas deti hai."), { r: TYPE_WORD[ret] ?? code(ret) });
    return {
      kind: "normal",
      text: catT(fill(t("Make a **machine** (function) called {n}. It takes {p}.", "{n} नाम की **मशीन** (फ़ंक्शन) बनाओ। ये {p} लेती है।", "{n} naam ki **machine** (function) banao. Ye {p} leti hai."), { n: code(name), p: takes }), gives),
    };
  }
  // constructor / destructor inside a class:  Student(string n, int a) {   ~Student() {
  if ((m = s.match(/^(~?)([A-Z]\w*)\s*\(([^)]*)\)/)))
    return {
      kind: "normal",
      text: m[1]
        ? fill(t("The **destructor** {n} runs by itself when the object goes away (clean-up time).", "**Destructor** {n} अपने-आप चलता है जब ऑब्जेक्ट खत्म होता है (सफ़ाई का समय)।", "**Destructor** {n} apne aap chalta hai jab object khatam hota hai (safai ka time)."), { n: code("~" + m[2]) })
        : fill(t("The **constructor** — it runs by itself when a new {n} is made, to fill it in.", "**Constructor** — नया {n} बनते ही ये अपने-आप चलता है, उसे भरने के लिए।", "**Constructor** — naya {n} bante hi ye apne aap chalta hai, use bharne ke liye."), { n: code(m[2]) }),
    };

  return { kind: "normal", text: explainStatement(s.replace(/\s*\}\s*$/, "")) };
}

const SETUP_TEXT = t(
  "These first lines are in **every** program: bring the big **toolbox** (`#include`) and use the short names (`using namespace std`).",
  "ये शुरुआती लाइनें **हर** प्रोग्राम में होती हैं: बड़ा **टूलबॉक्स** लाओ (`#include`) और छोटे नाम इस्तेमाल करो (`using namespace std`)।",
  "Ye shuruaat wali lines **har** program me hoti hain: bada **toolbox** lao (`#include`) aur chhote naam use karo (`using namespace std`).",
);
const MAIN_TEXT = t(
  "`main()` is the **front door**. The computer always starts running from here!",
  "`main()` **मेन दरवाज़ा** है। कंप्यूटर हमेशा यहीं से चलना शुरू करता है!",
  "`main()` **main darwaza** hai. Computer hamesha yahin se chalna shuru karta hai!",
);
const SPEED_TEXT = t(
  "The **speed lines** 🐆 — they make `cin` and `cout` super fast. Just copy them.",
  "**स्पीड वाली लाइनें** 🐆 — ये `cin` और `cout` को बहुत तेज़ बनाती हैं। बस कॉपी कर लो।",
  "**Speed wali lines** 🐆 — ye `cin` aur `cout` ko bahut fast banati hain. Bas copy kar lo.",
);

export function buildSteps(src: string): WalkStep[] {
  const lines = src.split("\n");
  const steps: (WalkStep & { kind: Kind })[] = [];
  let pendingNote: string | undefined;

  let inBlock = false;
  lines.forEach((raw, i) => {
    const trimmed = raw.trim();
    if (inBlock || trimmed.startsWith("/*")) {
      inBlock = !trimmed.includes("*/");
      const txt = trimmed.replace(/^\/\*+|\*+\/$|^\*+/g, "").trim();
      if (txt) pendingNote = pendingNote ? `${pendingNote} ${txt}` : txt;
      return;
    }
    const [body, comment] = splitComment(raw);
    if (!body.trim()) {
      if (comment) pendingNote = pendingNote ? `${pendingNote} ${comment}` : comment;
      return;
    }
    const { kind, text } = explainLine(body);
    if (kind === "skip") return;
    const last = steps[steps.length - 1];
    const note = [pendingNote, comment].filter(Boolean).join(" · ") || undefined;
    pendingNote = undefined;

    if (kind === "setup" && last?.kind === "setup") {
      last.lines.push(i);
      if (text) last.text = catT(last.text, text);
      return;
    }
    if (kind === "speed" && last?.kind === "speed") {
      last.lines.push(i);
      return;
    }
    steps.push({
      kind,
      lines: [i],
      text: kind === "speed" ? SPEED_TEXT : kind === "setup" ? (text ?? SETUP_TEXT) : text!,
      note,
    });
  });

  return steps.map(({ lines, text, note }) => ({ lines, text, note }));
}
