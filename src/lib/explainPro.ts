import { t, type T } from "@/content/types";
import { catT, code, fill, joinT, paren, splitTop } from "./explain";

/**
 * Professional (technical) explanation of one C++ line — the counterpart of the
 * kid-friendly text in explain.ts. Returns null for lines that need no text.
 */

const KIND: Record<string, T> = {
  vector: t("a dynamic array", "dynamic array", "dynamic array"),
  stack: t("a LIFO container adaptor", "LIFO container adaptor", "LIFO container adaptor"),
  queue: t("a FIFO container adaptor", "FIFO container adaptor", "FIFO container adaptor"),
  deque: t("a double-ended queue", "double-ended queue", "double-ended queue"),
  set: t("an ordered set of unique keys (red-black tree)", "unique keys का ordered set (red-black tree)", "unique keys ka ordered set (red-black tree)"),
  unordered_set: t("a hash set of unique keys", "unique keys का hash set", "unique keys ka hash set"),
  multiset: t("an ordered multiset (duplicates allowed)", "ordered multiset (duplicates allowed)", "ordered multiset (duplicates allowed)"),
  map: t("an ordered key–value map (red-black tree)", "ordered key–value map (red-black tree)", "ordered key–value map (red-black tree)"),
  unordered_map: t("a hash map (key–value)", "hash map (key–value)", "hash map (key–value)"),
  multimap: t("an ordered multimap", "ordered multimap", "ordered multimap"),
  priority_queue: t("a binary max-heap", "binary max-heap", "binary max-heap"),
  pair: t("a pair of two values", "दो values का pair", "do values ka pair"),
  list: t("a doubly linked list", "doubly linked list", "doubly linked list"),
  unique_ptr: t("a smart pointer with unique ownership", "unique ownership वाला smart pointer", "unique ownership wala smart pointer"),
  shared_ptr: t("a reference-counted smart pointer", "reference-counted smart pointer", "reference-counted smart pointer"),
  bitset: t("a fixed-size sequence of bits", "bits की fixed-size sequence", "bits ki fixed-size sequence"),
};

const THEN = t(", then ", ", फिर ", ", phir ");

function part(p: string): T {
  if (p === '"\\n"' || p === "'\\n'") return t("a newline character (`\\n`)", "newline character (`\\n`)", "newline character (`\\n`)");
  if (p === "endl") return t("`std::endl` (newline + flush)", "`std::endl` (newline + flush)", "`std::endl` (newline + flush)");
  if (/^".*"$/.test(p)) return fill(t("the string literal {x}", "string literal {x}", "string literal {x}"), { x: code(p) });
  if (/^'.*'$/.test(p)) return fill(t("the character literal {x}", "character literal {x}", "character literal {x}"), { x: code(p) });
  if (/^-?\d+(\.\d+)?$/.test(p)) return fill(t("the literal {x}", "literal {x}", "literal {x}"), { x: code(p) });
  if (/\s[+\-*/%]\s|\?/.test(p)) return fill(t("the result of the expression {x}", "expression {x} का result", "expression {x} ka result"), { x: code(p) });
  return fill(t("the value of {x}", "{x} की value", "{x} ki value"), { x: code(p) });
}

function statement(s: string): T {
  let m: RegExpMatchArray | null;

  if (/^(std::)?cout\s*<</.test(s)) {
    const parts = splitTop(s.replace(/^(std::)?cout\s*<</, "").replace(/;\s*$/, ""), "<<");
    return fill(
      t("Writes {p} to the standard output stream `std::cout` using the insertion operator `<<`.", "Insertion operator `<<` से standard output stream `std::cout` में {p} लिखता है।", "Insertion operator `<<` se standard output stream `std::cout` me {p} likhta hai."),
      { p: joinT(parts.map(part), THEN) },
    );
  }
  if (/^(std::)?cin\s*>>/.test(s)) {
    const names = splitTop(s.replace(/^(std::)?cin\s*>>/, "").replace(/;\s*$/, ""), ">>").map(code).join(", ");
    return fill(
      t("Reads whitespace-separated values from standard input (`std::cin`) with the extraction operator `>>` and stores them in {x}.", "Extraction operator `>>` से standard input (`std::cin`) से whitespace-separated values पढ़कर {x} में store करता है।", "Extraction operator `>>` se standard input (`std::cin`) se whitespace-separated values padh ke {x} me store karta hai."),
      { x: names },
    );
  }
  if ((m = s.match(/^getline\s*\(\s*cin\s*,\s*(\w+)\s*\)/)))
    return fill(t("Calls `std::getline`: reads a whole line (including spaces, up to the newline) from `std::cin` into the string {x}.", "`std::getline` call करता है: `std::cin` से पूरी लाइन (spaces समेत, newline तक) string {x} में पढ़ता है।", "`std::getline` call karta hai: `std::cin` se poori line (spaces samet, newline tak) string {x} me padhta hai."), { x: code(m[1]) });

  if (s === "break;") return t("`break` immediately terminates the innermost enclosing loop or `switch`.", "`break` सबसे अंदर वाले loop या `switch` को तुरंत terminate करता है।", "`break` sabse andar wale loop ya `switch` ko turant terminate karta hai.");
  if (s === "continue;") return t("`continue` skips the rest of the current iteration and starts the next one.", "`continue` current iteration का बाकी हिस्सा skip करके अगली iteration शुरू करता है।", "`continue` current iteration ka baaki part skip karke agli iteration shuru karta hai.");
  if (s === "return 0;") return t("Returns `0` from `main`, signalling successful termination to the operating system.", "`main` से `0` return करता है, जो operating system को successful termination बताता है।", "`main` se `0` return karta hai, jo operating system ko successful termination batata hai.");
  if (s === "return;") return t("Returns from a `void` function without a value.", "`void` function से बिना value के return करता है।", "`void` function se bina value ke return karta hai.");
  if ((m = s.match(/^return\s+(.+);$/)))
    return fill(t("Evaluates {x}, returns its value to the caller and ends the function.", "{x} evaluate करके उसकी value caller को return करता है और function खत्म करता है।", "{x} evaluate karke uski value caller ko return karta hai aur function khatam karta hai."), { x: code(m[1]) });

  if ((m = s.match(/^(\+\+)?([\w.\[\]>*-]+?)(\+\+)?;$/)) && (m[1] || m[3]))
    return fill(t("Increments {x} by 1 (increment operator `++`).", "Increment operator `++` से {x} को 1 बढ़ाता है।", "Increment operator `++` se {x} ko 1 badhata hai."), { x: code(m[2]) });
  if ((m = s.match(/^(--)?([\w.\[\]>*]+?)(--)?;$/)) && (m[1] || m[3]))
    return fill(t("Decrements {x} by 1 (decrement operator `--`).", "Decrement operator `--` से {x} को 1 घटाता है।", "Decrement operator `--` se {x} ko 1 ghatata hai."), { x: code(m[2]) });
  if ((m = s.match(/^([\w.\[\]>*-]+)\s*([+\-*/%])=\s*(.+);$/)))
    return fill(t("Compound assignment: equivalent to {e}.", "Compound assignment: {e} के बराबर।", "Compound assignment: {e} ke barabar."), { e: code(`${m[1]} = ${m[1]} ${m[2]} ${m[3]}`) });

  if ((m = s.match(/^([\w.\[\]]+?)(?:\.|->)(push_back|emplace_back|pop_back|push|emplace|pop|insert|erase|clear|push_front|pop_front)\((.*)\);$/))) {
    const [, o, fn, a] = m;
    const msg: Record<string, T> = {
      push_back: t("Calls {c}: appends {a} to the end of the container (amortized O(1)).", "{c} call करता है: {a} को container के end में append करता है (amortized O(1))।", "{c} call karta hai: {a} ko container ke end me append karta hai (amortized O(1))."),
      emplace_back: t("Calls {c}: constructs a new element at the end in place.", "{c} call करता है: end में नया element वहीं construct करता है।", "{c} call karta hai: end me naya element wahin construct karta hai."),
      pop_back: t("Calls {c}: removes the last element (O(1)).", "{c} call करता है: last element remove करता है (O(1))।", "{c} call karta hai: last element remove karta hai (O(1))."),
      push: t("Calls {c}: inserts {a} into the container adaptor.", "{c} call करता है: {a} को container adaptor में insert करता है।", "{c} call karta hai: {a} ko container adaptor me insert karta hai."),
      emplace: t("Calls {c}: constructs a new element in place inside the adaptor.", "{c} call करता है: adaptor के अंदर नया element construct करता है।", "{c} call karta hai: adaptor ke andar naya element construct karta hai."),
      pop: t("Calls {c}: removes the next element (top of a stack/heap or front of a queue) without returning it.", "{c} call करता है: अगला element (stack/heap का top या queue का front) बिना return किए remove करता है।", "{c} call karta hai: agla element (stack/heap ka top ya queue ka front) bina return kiye remove karta hai."),
      insert: t("Calls {c}: inserts {a} (in a set/map it is ignored if the key already exists; O(log n) for ordered containers).", "{c} call करता है: {a} insert करता है (set/map में key पहले से हो तो ignore; ordered containers में O(log n))।", "{c} call karta hai: {a} insert karta hai (set/map me key pehle se ho to ignore; ordered containers me O(log n))."),
      erase: t("Calls {c}: removes {a} from the container.", "{c} call करता है: container से {a} remove करता है।", "{c} call karta hai: container se {a} remove karta hai."),
      clear: t("Calls {c}: removes all elements; `size()` becomes 0.", "{c} call करता है: सारे elements हटाता है; `size()` 0 हो जाता है।", "{c} call karta hai: saare elements hatata hai; `size()` 0 ho jaata hai."),
      push_front: t("Calls {c}: inserts {a} at the front (O(1)).", "{c} call करता है: {a} को front पर insert करता है (O(1))।", "{c} call karta hai: {a} ko front pe insert karta hai (O(1))."),
      pop_front: t("Calls {c}: removes the first element (O(1)).", "{c} call करता है: पहला element remove करता है (O(1))।", "{c} call karta hai: pehla element remove karta hai (O(1))."),
    };
    return fill(msg[fn], { c: code(`${o}.${fn}(${a})`), a: code(a || "") });
  }

  if ((m = s.match(/^(?:std::)?(sort|stable_sort)\((\w+)\.(r?)begin\(\)/))) {
    const down = /greater|rbegin|>\s*b/.test(s);
    return fill(
      down
        ? t("Calls `std::{f}` on the whole range of {cc} with a reversed comparison, ordering it in **descending** order — O(n log n).", "{cc} की पूरी range पर reversed comparison के साथ `std::{f}` call करता है, जिससे **descending** order बनता है — O(n log n)।", "{cc} ki poori range pe reversed comparison ke saath `std::{f}` call karta hai, jisse **descending** order banta hai — O(n log n).")
        : t("Calls `std::{f}` on the range `[{c}.begin(), {c}.end())`, ordering it in **ascending** order — O(n log n).", "Range `[{c}.begin(), {c}.end())` पर `std::{f}` call करता है, जिससे **ascending** order बनता है — O(n log n)।", "Range `[{c}.begin(), {c}.end())` pe `std::{f}` call karta hai, jisse **ascending** order banta hai — O(n log n)."),
      { f: m[1], c: m[2], cc: code(m[2]) },
    );
  }
  if ((m = s.match(/^(?:std::)?reverse\((\w+)\.begin/)))
    return fill(t("Calls `std::reverse`: reverses the elements of {c} in place — O(n).", "`std::reverse` call करता है: {c} के elements उसी जगह reverse करता है — O(n)।", "`std::reverse` call karta hai: {c} ke elements usi jagah reverse karta hai — O(n)."), { c: code(m[1]) });
  if ((m = s.match(/^(?:std::)?swap\((.+),\s*(.+)\);$/)))
    return fill(t("Calls `std::swap`: exchanges the values of {a} and {b}.", "`std::swap` call करता है: {a} और {b} की values exchange करता है।", "`std::swap` call karta hai: {a} aur {b} ki values exchange karta hai."), { a: code(m[1]), b: code(m[2]) });
  if ((m = s.match(/^throw\s+(.+);$/)))
    return fill(t("Throws the exception object {x}; control transfers to the nearest matching `catch` handler.", "Exception object {x} throw करता है; control सबसे पास वाले matching `catch` handler पर जाता है।", "Exception object {x} throw karta hai; control sabse paas wale matching `catch` handler pe jaata hai."), { x: code(m[1]) });

  // container declaration
  if ((m = s.match(/^(?:std::)?(\w+)\s*<(.+)>\s+(\w+)\s*(.*);$/)) && KIND[m[1]]) {
    const [, kind, inner, name, rest] = m;
    let what = KIND[kind];
    if (kind === "vector" && /^\s*vector/.test(inner)) what = t("a 2D vector (vector of vectors)", "2D vector (vectors का vector)", "2D vector (vectors ka vector)");
    if (kind === "priority_queue" && /greater/.test(inner)) what = t("a binary min-heap (comparator `greater`)", "binary min-heap (comparator `greater`)", "binary min-heap (comparator `greater`)");
    const args = rest.startsWith("(") ? splitTop(paren(rest, 0)[0]) : [];
    let extra = t("", "", "");
    if (rest.startsWith("=") || rest.startsWith("{"))
      extra = fill(t(", list-initialized with {v}", ", {v} से list-initialized", ", {v} se list-initialized"), { v: code(rest.replace(/^=\s*/, "")) });
    else if (args.length === 1 && kind !== "priority_queue")
      extra = fill(t(", constructed with {n} value-initialized elements", ", {n} value-initialized elements के साथ construct", ", {n} value-initialized elements ke saath construct"), { n: code(args[0]) });
    else if (args.length === 2)
      extra = fill(t(", constructed with {n} copies of {v}", ", {v} की {n} copies के साथ construct", ", {v} ki {n} copies ke saath construct"), { n: code(args[0]), v: code(args[1]) });
    return fill(t("Declares {n} of type {ty} — {w}{e}.", "{n} को type {ty} — {w} — के रूप में declare करता है{e}।", "{n} ko type {ty} — {w} — ke roop me declare karta hai{e}."), {
      n: code(name),
      ty: code(`${kind}<${inner}>`),
      w: what,
      e: extra,
    });
  }

  // basic declaration
  if ((m = s.match(/^(?:const\s+)?(long long|unsigned long long|int|double|float|char|string|bool|auto|size_t)\s+(.+);$/))) {
    const type = m[1];
    const pieces = splitTop(m[2]).map((piece) => {
      let p: RegExpMatchArray | null;
      if ((p = piece.match(/^\*\s*(\w+)\s*=\s*&(\w+)$/)))
        return fill(t("Declares {n} as a pointer to `{ty}` and initializes it with the address of {x} (`&{xx}`).", "{n} को `{ty}` का pointer declare करता है और उसे {x} के address (`&{xx}`) से initialize करता है।", "{n} ko `{ty}` ka pointer declare karta hai aur use {x} ke address (`&{xx}`) se initialize karta hai."), { n: code(p[1]), ty: type, x: code(p[2]), xx: p[2] });
      if ((p = piece.match(/^\*\s*(\w+)\s*=\s*(.+)$/)))
        return fill(t("Declares {n} as a pointer to `{ty}` initialized with {x}.", "{n} को `{ty}` का pointer declare करता है, {x} से initialized।", "{n} ko `{ty}` ka pointer declare karta hai, {x} se initialized."), { n: code(p[1]), ty: type, x: code(p[2]) });
      if ((p = piece.match(/^&\s*(\w+)\s*=\s*(\w+)$/)))
        return fill(t("Declares {n} as a reference (alias) bound to {x}.", "{n} को {x} से bound reference (alias) declare करता है।", "{n} ko {x} se bound reference (alias) declare karta hai."), { n: code(p[1]), x: code(p[2]) });
      if ((p = piece.match(/^(\w+)\s*\[(.*?)\](?:\[(.*?)\])?\s*(?:=\s*(.+))?$/)))
        return fill(
          p[4]
            ? t("Declares an array {n} of {k} elements of type `{ty}`, initialized with {v}.", "Type `{ty}` के {k} elements वाला array {n} declare करता है, {v} से initialized।", "Type `{ty}` ke {k} elements wala array {n} declare karta hai, {v} se initialized.")
            : t("Declares an array {n} of {k} elements of type `{ty}`.", "Type `{ty}` के {k} elements वाला array {n} declare करता है।", "Type `{ty}` ke {k} elements wala array {n} declare karta hai."),
          { n: code(p[1]), k: p[2] || "?", ty: type, v: code(p[4] ?? "") },
        );
      if ((p = piece.match(/^(\w+)\s*=\s*(.+)$/)))
        return fill(
          type === "auto"
            ? t("Declares {n}; its type is deduced by `auto` from the initializer {v}.", "{n} declare करता है; उसका type initializer {v} से `auto` deduce करता है।", "{n} declare karta hai; uska type initializer {v} se `auto` deduce karta hai.")
            : t("Declares a variable {n} of type `{ty}` and initializes it with {v}.", "Type `{ty}` का variable {n} declare करता है और उसे {v} से initialize करता है।", "Type `{ty}` ka variable {n} declare karta hai aur use {v} se initialize karta hai."),
          { n: code(p[1]), ty: type, v: code(p[2]) },
        );
      return fill(
        t("Declares a variable {n} of type `{ty}` (no initializer).", "Type `{ty}` का variable {n} declare करता है (initializer नहीं)।", "Type `{ty}` ka variable {n} declare karta hai (initializer nahi)."),
        { n: code(piece), ty: type },
      );
    });
    return catT(...pieces);
  }

  // user-defined types
  if ((m = s.match(/^([A-Z]\w*)(?:<[^>]*>)?\s*(\*?)\s*(\w+)(.*);$/))) {
    const [, type, star, name, rest] = m;
    if (star || /new\s/.test(rest))
      return fill(t("Declares {n} as a pointer to `{ty}`{x}.", "{n} को `{ty}` का pointer declare करता है{x}।", "{n} ko `{ty}` ka pointer declare karta hai{x}."), {
        n: code(name),
        ty: type,
        x: /new\s/.test(rest)
          ? t(" and initializes it with an object allocated on the heap by `new`", " और उसे `new` से heap पर बने object से initialize करता है", " aur use `new` se heap pe bane object se initialize karta hai")
          : t("", "", ""),
      });
    return fill(t("Creates an object {n} of the user-defined type `{ty}`{x}.", "User-defined type `{ty}` का object {n} बनाता है{x}।", "User-defined type `{ty}` ka object {n} banata hai{x}."), {
      n: code(name),
      ty: type,
      x: rest.trim()
        ? fill(t(", initialized with {v} (calls the matching constructor)", ", {v} से initialized (matching constructor call होता है)", ", {v} se initialized (matching constructor call hota hai)"), { v: code(rest.replace(/^=\s*/, "").trim()) })
        : t(" (default constructor)", " (default constructor)", " (default constructor)"),
    });
  }

  if ((m = s.match(/^([\w.\[\]>*"'-]+)\s*=\s*([^=].*);$/)))
    return fill(t("Assigns the value of {v} to {x}, replacing its previous value (assignment operator `=`).", "Assignment operator `=` से {x} को {v} की value assign करता है; पुरानी value replace हो जाती है।", "Assignment operator `=` se {x} ko {v} ki value assign karta hai; purani value replace ho jaati hai."), { x: code(m[1]), v: code(m[2]) });

  if ((m = s.match(/^(\w+)\((.*)\);$/)))
    return fill(t("Calls the function {f}{a}.", "Function {f} को call करता है{a}।", "Function {f} ko call karta hai{a}."), {
      f: code(m[1]),
      a: m[2] ? fill(t(" with the argument(s) {x}", ", argument(s) {x} के साथ", ", argument(s) {x} ke saath"), { x: code(m[2]) }) : t("", "", ""),
    });
  if ((m = s.match(/^(\w+)(?:\.|->)(\w+)\((.*)\);$/)))
    return fill(t("Calls the member function {f} on the object {o}.", "Object {o} पर member function {f} call करता है।", "Object {o} pe member function {f} call karta hai."), { o: code(m[1]), f: code(`${m[2]}(${m[3]})`) });

  return fill(t("Executes the statement {l}.", "Statement {l} execute करता है।", "Statement {l} execute karta hai."), { l: code(s) });
}

export function proLine(raw: string): T | null {
  const s = raw.trim();
  let m: RegExpMatchArray | null;

  if (!s || /^[{}]+;?$/.test(s) || s === "};") return null;
  if ((m = s.match(/^#include\s*(<.+>|".+")/)))
    return fill(t("Preprocessor directive: includes the header {h} so its declarations can be used.", "Preprocessor directive: header {h} include करता है ताकि उसकी declarations इस्तेमाल हो सकें।", "Preprocessor directive: header {h} include karta hai taaki uski declarations use ho sakein."), { h: code(m[1]) });
  if (/^using namespace std;$/.test(s))
    return t("Using-directive: makes every name of namespace `std` usable without the `std::` prefix.", "Using-directive: namespace `std` के हर नाम को बिना `std::` prefix के इस्तेमाल करने देता है।", "Using-directive: namespace `std` ke har naam ko bina `std::` prefix ke use karne deta hai.");
  if (/^int main\s*\(/.test(s))
    return t("Defines `main`, the program's entry point; it returns an `int` exit status.", "`main` define करता है — program का entry point; ये `int` exit status return करता है।", "`main` define karta hai — program ka entry point; ye `int` exit status return karta hai.");
  if (/sync_with_stdio/.test(s))
    return t("Disables synchronization between C++ streams and C `stdio` to speed up I/O.", "I/O तेज़ करने के लिए C++ streams और C `stdio` के बीच synchronization बंद करता है।", "I/O fast karne ke liye C++ streams aur C `stdio` ke beech synchronization band karta hai.");
  if (/cin\.tie/.test(s))
    return t("Unties `cin` from `cout`, so `cout` is not flushed before every input operation.", "`cin` को `cout` से untie करता है, ताकि हर input से पहले `cout` flush न हो।", "`cin` ko `cout` se untie karta hai, taaki har input se pehle `cout` flush na ho.");

  if ((m = s.match(/^(struct|class)\s+(\w+)\s*(:\s*(public|private|protected)\s+(\w+))?/)))
    return m[3]
      ? fill(t("Defines the {k} {n}, derived from {b} via `{a}` inheritance.", "{k} {n} define करता है, जो `{a}` inheritance से {b} से derived है।", "{k} {n} define karta hai, jo `{a}` inheritance se {b} se derived hai."), { k: m[1], n: code(m[2]), b: code(m[5]), a: m[4] })
      : fill(t("Defines the user-defined type ({k}) {n}; its members are declared inside the braces.", "User-defined type ({k}) {n} define करता है; उसके members braces के अंदर declare होते हैं।", "User-defined type ({k}) {n} define karta hai; uske members braces ke andar declare hote hain."), { k: m[1], n: code(m[2]) });
  if (s === "public:") return t("Access specifier: the members declared below are `public` (accessible from anywhere).", "Access specifier: नीचे declare हुए members `public` हैं (कहीं से भी accessible)।", "Access specifier: neeche declare hue members `public` hain (kahin se bhi accessible).");
  if (s === "private:") return t("Access specifier: the members declared below are `private` (accessible only inside the class).", "Access specifier: नीचे declare हुए members `private` हैं (सिर्फ़ class के अंदर accessible)।", "Access specifier: neeche declare hue members `private` hain (sirf class ke andar accessible).");
  if (s === "protected:") return t("Access specifier: the members below are `protected` (accessible in the class and its derived classes).", "Access specifier: नीचे के members `protected` हैं (class और उसकी derived classes में accessible)।", "Access specifier: neeche ke members `protected` hain (class aur uski derived classes me accessible).");
  if (/^template\s*</.test(s))
    return t("Template declaration: the following function/class is parameterized by a type `T`, instantiated by the compiler for each type used.", "Template declaration: अगला function/class type `T` से parameterized है; compiler हर इस्तेमाल हुए type के लिए उसे instantiate करता है।", "Template declaration: agla function/class type `T` se parameterized hai; compiler har use hue type ke liye use instantiate karta hai.");

  if ((m = s.match(/^(?:int|long long|double|char|string|bool)\s+(\w+)((?:\[\w*\])+)\s*=\s*\{$/)))
    return fill(t("Declares the multi-dimensional array {n} and starts its brace-enclosed initializer list.", "Multi-dimensional array {n} declare करता है और उसकी brace-enclosed initializer list शुरू करता है।", "Multi-dimensional array {n} declare karta hai aur uski brace-enclosed initializer list shuru karta hai."), { n: code(m[1] + m[2]) });
  if ((m = s.match(/^\{(.*)\},?$/)))
    return fill(t("Initializer list for one row: {v}.", "एक row की initializer list: {v}।", "Ek row ki initializer list: {v}."), { v: code(m[1].trim()) });

  const ifm = s.match(/^\}?\s*(else\s+)?if\s*\(/);
  if (ifm) {
    const [cond, after] = paren(s, s.indexOf("("));
    const body = after.replace(/^\{\s*/, "").replace(/\}\s*$/, "").trim();
    const head = ifm[1]
      ? fill(t("`else if`: evaluated only when the previous conditions were `false`; tests {c}.", "`else if`: तभी evaluate होता है जब पिछली conditions `false` थीं; {c} test करता है।", "`else if`: tabhi evaluate hota hai jab pichli conditions `false` thi; {c} test karta hai."), { c: code(cond) })
      : fill(t("`if` statement: evaluates the condition {c}.", "`if` statement: condition {c} evaluate करता है।", "`if` statement: condition {c} evaluate karta hai."), { c: code(cond) });
    const tail = body
      ? fill(t("If it is `true`: {b}", "अगर `true` है: {b}", "Agar `true` hai: {b}"), { b: statement(body) })
      : t("If it is `true`, the following block executes.", "अगर `true` है, तो अगला block execute होता है।", "Agar `true` hai, to agla block execute hota hai.");
    return catT(head, tail);
  }
  if ((m = s.match(/^\}?\s*else\s*\{?\s*(.*?)\s*\}?$/)))
    return m[1]
      ? fill(t("`else` branch (all previous conditions were `false`): {b}", "`else` branch (पिछली सारी conditions `false` थीं): {b}", "`else` branch (pichli saari conditions `false` thi): {b}"), { b: statement(m[1]) })
      : t("`else` branch: executes when all previous conditions were `false`.", "`else` branch: तब execute होती है जब पिछली सारी conditions `false` थीं।", "`else` branch: tab execute hoti hai jab pichli saari conditions `false` thi.");

  if (/^for\s*\(/.test(s)) {
    const [inner, after] = paren(s, s.indexOf("("));
    const body = after.replace(/^\{\s*/, "").replace(/\}\s*$/, "").trim();
    const parts = splitTop(inner, ";");
    let head: T;
    if (parts.length < 3) {
      const colon = inner.search(/[^:]:[^:]/);
      const left = inner.slice(0, colon + 1).trim();
      const right = inner.slice(colon + 2).trim();
      head = fill(t("Range-based `for` loop: iterates over every element of {c}, binding each one to {x}.", "Range-based `for` loop: {c} के हर element पर iterate करता है और हर एक को {x} से bind करता है।", "Range-based `for` loop: {c} ke har element pe iterate karta hai aur har ek ko {x} se bind karta hai."), { c: code(right), x: code(left) });
    } else {
      head = fill(t("`for` loop: the init-statement {i} runs once; the body executes while {c} is `true`; {s} runs after each iteration.", "`for` loop: init-statement {i} एक बार चलता है; जब तक {c} `true` है body execute होती है; हर iteration के बाद {s} चलता है।", "`for` loop: init-statement {i} ek baar chalta hai; jab tak {c} `true` hai body execute hoti hai; har iteration ke baad {s} chalta hai."), {
        i: code(parts[0]),
        c: code(parts[1]),
        s: code(parts[2]),
      });
    }
    return body ? catT(head, fill(t("Body: {b}", "Body: {b}", "Body: {b}"), { b: statement(body) })) : head;
  }
  if (/^while\s*\(/.test(s)) {
    const [cond, after] = paren(s, s.indexOf("("));
    const body = after.replace(/^\{\s*/, "").replace(/\}\s*$/, "").trim();
    const head = fill(t("`while` loop: before every iteration the condition {c} is checked; the body repeats while it is `true`.", "`while` loop: हर iteration से पहले condition {c} check होती है; जब तक वो `true` है body दोहराती है।", "`while` loop: har iteration se pehle condition {c} check hoti hai; jab tak wo `true` hai body repeat hoti hai."), { c: code(cond) });
    return body ? catT(head, fill(t("Body: {b}", "Body: {b}", "Body: {b}"), { b: statement(body) })) : head;
  }
  if (/^do\s*\{?$/.test(s)) return t("`do` block: the body executes once before the condition is checked.", "`do` block: condition check होने से पहले body एक बार execute होती है।", "`do` block: condition check hone se pehle body ek baar execute hoti hai.");
  if ((m = s.match(/^\}\s*while\s*\((.*)\);$/)))
    return fill(t("End of the `do-while` loop: the body repeats while {c} is `true`.", "`do-while` loop का अंत: जब तक {c} `true` है body दोहराती है।", "`do-while` loop ka end: jab tak {c} `true` hai body repeat hoti hai."), { c: code(m[1]) });

  if ((m = s.match(/^switch\s*\((.*)\)/)))
    return fill(t("`switch` statement: transfers control to the `case` label equal to the value of {x}.", "`switch` statement: control उस `case` label पर भेजता है जो {x} की value के बराबर है।", "`switch` statement: control us `case` label pe bhejta hai jo {x} ki value ke barabar hai."), { x: code(m[1]) });
  if ((m = s.match(/^case\s+(.+?):\s*(.*)$/))) {
    const head = fill(t("`case` label {x}: execution starts here when the value equals {x}.", "`case` label {x}: value {x} के बराबर हो तो execution यहाँ से शुरू होता है।", "`case` label {x}: value {x} ke barabar ho to execution yahan se shuru hota hai."), { x: code(m[1]) });
    const rest = m[2].replace(/\s*break;\s*$/, "").trim();
    return rest
      ? catT(head, statement(rest), /break;/.test(m[2]) ? t("`break` then exits the `switch`.", "फिर `break` `switch` से बाहर निकलता है।", "Phir `break` `switch` se bahar nikalta hai.") : t("(no `break`: falls through)", "(`break` नहीं: fall-through)", "(`break` nahi: fall-through)"))
      : head;
  }
  if (/^default\s*:/.test(s)) return t("`default` label: executed when no `case` matches.", "`default` label: तब execute होता है जब कोई `case` match न हो।", "`default` label: tab execute hota hai jab koi `case` match na ho.");
  if (/^try\s*\{?$/.test(s)) return t("`try` block: exceptions thrown inside it are handled by the following `catch` clauses.", "`try` block: इसके अंदर throw हुए exceptions अगले `catch` clauses handle करते हैं।", "`try` block: iske andar throw hue exceptions agle `catch` clauses handle karte hain.");
  if (/^\}?\s*catch\s*\(/.test(s)) return t("`catch` handler: receives an exception of the matching type thrown in the `try` block.", "`catch` handler: `try` block में throw हुआ matching type का exception receive करता है।", "`catch` handler: `try` block me throw hua matching type ka exception receive karta hai.");

  if ((m = s.match(/^(?:virtual\s+|static\s+|inline\s+)?([\w:<>,\s]+?[\s*&]+)(~?\w+)\s*\(([^)]*)\)\s*(?:const\s*)?(?:override\s*)?(\{.*)?$/)) && !/^(if|for|while|switch|return|else)$/.test(m[2])) {
    const ret = m[1].trim();
    return fill(
      ret === "void"
        ? t("Defines the function {n} with parameters ({p}) and return type `void` (returns nothing).", "Function {n} define करता है — parameters ({p}), return type `void` (कुछ return नहीं करता)।", "Function {n} define karta hai — parameters ({p}), return type `void` (kuch return nahi karta).")
        : t("Defines the function {n} with parameters ({p}) and return type `{r}`.", "Function {n} define करता है — parameters ({p}), return type `{r}`।", "Function {n} define karta hai — parameters ({p}), return type `{r}`."),
      { n: code(m[2]), p: m[3].trim() ? code(m[3].trim()) : t("none", "कोई नहीं", "koi nahi"), r: ret },
    );
  }
  if ((m = s.match(/^(~?)([A-Z]\w*)\s*\(([^)]*)\)/)))
    return m[1]
      ? fill(t("Defines the destructor {n}, called automatically when the object is destroyed.", "Destructor {n} define करता है, जो object destroy होने पर अपने-आप call होता है।", "Destructor {n} define karta hai, jo object destroy hone pe apne aap call hota hai."), { n: code("~" + m[2]) })
      : fill(t("Defines a constructor of {n}{p}; it runs automatically when an object is created.", "{n} का constructor define करता है{p}; object बनते ही ये अपने-आप चलता है।", "{n} ka constructor define karta hai{p}; object bante hi ye apne aap chalta hai."), {
          n: code(m[2]),
          p: m[3].trim() ? fill(t(" with parameters {x}", " (parameters {x})", " (parameters {x})"), { x: code(m[3].trim()) }) : t(" (default constructor)", " (default constructor)", " (default constructor)"),
        });

  return statement(s.replace(/\s*\}\s*$/, ""));
}
