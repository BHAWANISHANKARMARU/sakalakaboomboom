import { t, type T } from "./types";

/**
 * Professional (technical) definitions of C++ terms, shown on demand next to the
 * kid-friendly explanations. `match` finds the term inside a piece of code.
 */
export type Term = {
  id: string;
  name: string; // how the term is shown, e.g. "cout"
  match: RegExp;
  def: T;
  syntax?: string;
  ref?: string; // cppreference.com path
};

const CPPREF = "https://en.cppreference.com/w/cpp/";

export const GLOSSARY: Term[] = [
  // ───────── program structure
  {
    id: "include", name: "#include", match: /#include/,
    def: t(
      "A **preprocessor directive**. Before compilation, the preprocessor replaces this line with the contents of the named header file, so its declarations (like `cout`, `vector`) become available.",
      "एक **preprocessor directive**। Compilation से पहले preprocessor इस लाइन को उस header file के content से बदल देता है, जिससे उसकी declarations (जैसे `cout`, `vector`) इस्तेमाल हो सकें।",
      "Ek **preprocessor directive**. Compilation se pehle preprocessor is line ko us header file ke content se replace kar deta hai, jisse uski declarations (jaise `cout`, `vector`) use ho sakein.",
    ),
    syntax: "#include <header_name>", ref: "preprocessor/include",
  },
  {
    id: "stdcpp", name: "<bits/stdc++.h>", match: /bits\/stdc\+\+\.h/,
    def: t(
      "A **GCC-specific** header that includes every standard library header at once. Very common in competitive programming because it saves typing, but it is **not part of the C++ standard** and slows compilation slightly.",
      "**GCC का खास** header जो सारी standard library headers एक साथ include कर देता है। Competitive programming में बहुत आम है, पर ये **C++ standard का हिस्सा नहीं** है और compilation थोड़ा धीमा करता है।",
      "**GCC-specific** header jo saari standard library headers ek saath include kar deta hai. Competitive programming me bahut common hai, par ye **C++ standard ka hissa nahi** hai aur compilation thoda slow karta hai.",
    ),
    syntax: "#include <bits/stdc++.h>",
  },
  {
    id: "iostream", name: "<iostream>", match: /<iostream>/,
    def: t(
      "Standard header that declares the input/output stream objects: `std::cin`, `std::cout`, `std::cerr` and stream manipulators like `std::endl`.",
      "Standard header जो input/output stream objects declare करता है: `std::cin`, `std::cout`, `std::cerr` और `std::endl` जैसे manipulators।",
      "Standard header jo input/output stream objects declare karta hai: `std::cin`, `std::cout`, `std::cerr` aur `std::endl` jaise manipulators.",
    ),
    syntax: "#include <iostream>", ref: "header/iostream",
  },
  {
    id: "namespace", name: "using namespace std", match: /using\s+namespace\s+std/,
    def: t(
      "A **using-directive**. All standard library names live in the namespace `std`. This line makes them visible without the `std::` prefix, so you can write `cout` instead of `std::cout`.",
      "एक **using-directive**। Standard library के सारे नाम `std` namespace में होते हैं। ये लाइन उन्हें `std::` लगाए बिना इस्तेमाल करने देती है, यानी `std::cout` की जगह `cout`।",
      "Ek **using-directive**. Standard library ke saare naam `std` namespace me hote hain. Ye line unhe `std::` lagaye bina use karne deti hai, yaani `std::cout` ki jagah `cout`.",
    ),
    syntax: "using namespace std;", ref: "language/namespace",
  },
  {
    id: "main", name: "main()", match: /\bint\s+main\s*\(/,
    def: t(
      "The **entry point** of every C++ program. The runtime calls `main` first. It must return `int`; the value is the program's exit status (0 = success).",
      "हर C++ program का **entry point**। Runtime सबसे पहले `main` को call करता है। इसका return type `int` होना चाहिए; ये value program का exit status है (0 = success)।",
      "Har C++ program ka **entry point**. Runtime sabse pehle `main` ko call karta hai. Iska return type `int` hona chahiye; ye value program ka exit status hai (0 = success).",
    ),
    syntax: "int main() { /* statements */ return 0; }", ref: "language/main_function",
  },
  {
    id: "return", name: "return", match: /\breturn\b/,
    def: t(
      "Ends the current function and passes control (and optionally a value) back to the caller. In `main`, `return 0;` reports successful termination to the operating system.",
      "Current function को खत्म करता है और control (और चाहें तो एक value) caller को वापस देता है। `main` में `return 0;` operating system को बताता है कि program सफल रहा।",
      "Current function ko khatam karta hai aur control (aur chahein to ek value) caller ko wapas deta hai. `main` me `return 0;` operating system ko batata hai ki program successful raha.",
    ),
    syntax: "return expression;", ref: "language/return",
  },
  {
    id: "comment", name: "// comment", match: /\/\/|\/\*/,
    def: t(
      "Text ignored by the compiler. `//` starts a single-line comment; `/* ... */` encloses a multi-line comment. Used to document code for humans.",
      "ऐसा text जिसे compiler ignore करता है। `//` एक लाइन का comment शुरू करता है; `/* ... */` कई लाइनों का comment होता है। इंसानों के लिए code समझाने में काम आता है।",
      "Aisa text jise compiler ignore karta hai. `//` ek line ka comment shuru karta hai; `/* ... */` kai lines ka comment hota hai. Insaano ke liye code samjhane me kaam aata hai.",
    ),
    syntax: "// single line\n/* multi\n   line */", ref: "comment",
  },

  // ───────── input / output
  {
    id: "cout", name: "cout", match: /\bcout\b/,
    def: t(
      "`std::cout` is the **standard output stream** object (of type `std::ostream`), declared in `<iostream>`. Data inserted into it with `<<` is written to the program's standard output (usually the console).",
      "`std::cout` **standard output stream** object है (type `std::ostream`), जो `<iostream>` में declare है। `<<` से इसमें डाला गया data program के standard output (आमतौर पर console) पर लिखा जाता है।",
      "`std::cout` **standard output stream** object hai (type `std::ostream`), jo `<iostream>` me declare hai. `<<` se isme daala gaya data program ke standard output (usually console) pe likha jaata hai.",
    ),
    syntax: 'std::cout << value << "\\n";', ref: "io/cout",
  },
  {
    id: "insert", name: "<<", match: /\bcout\b[^;]*<<|<<\s*(endl|"|')/,
    def: t(
      "The **stream insertion operator**. `cout << x` writes the value of `x` into the output stream and returns the stream itself, which is why several `<<` can be chained in one statement. (With integers, `<<` is also the bitwise left-shift operator.)",
      "**Stream insertion operator**। `cout << x`, `x` की value को output stream में लिखता है और stream को ही return करता है, इसलिए एक statement में कई `<<` जोड़ सकते हैं। (Integers के साथ `<<` bitwise left-shift operator भी है।)",
      "**Stream insertion operator**. `cout << x`, `x` ki value ko output stream me likhta hai aur stream ko hi return karta hai, isliye ek statement me kai `<<` chain kar sakte hain. (Integers ke saath `<<` bitwise left-shift operator bhi hai.)",
    ),
    syntax: "stream << value1 << value2;", ref: "io/basic_ostream/operator_ltlt",
  },
  {
    id: "cin", name: "cin", match: /\bcin\b(?!\.tie)/,
    def: t(
      "`std::cin` is the **standard input stream** object (type `std::istream`). The extraction operator `>>` reads whitespace-separated values from standard input and converts them to the variable's type.",
      "`std::cin` **standard input stream** object है (type `std::istream`)। Extraction operator `>>` standard input से space से अलग की गई values पढ़ता है और उन्हें variable के type में बदलता है।",
      "`std::cin` **standard input stream** object hai (type `std::istream`). Extraction operator `>>` standard input se space se alag ki gayi values padhta hai aur unhe variable ke type me convert karta hai.",
    ),
    syntax: "std::cin >> variable1 >> variable2;", ref: "io/cin",
  },
  {
    id: "extract", name: ">>", match: /\bcin\s*>>/,
    def: t(
      "The **stream extraction operator**. `cin >> x` skips leading whitespace, reads characters, converts them to the type of `x` and stores the result. It stops at the next whitespace, so it reads one word/number at a time.",
      "**Stream extraction operator**। `cin >> x` शुरू के spaces छोड़ता है, characters पढ़ता है, उन्हें `x` के type में बदलकर store करता है। अगले space पर रुक जाता है, यानी एक बार में एक word/number पढ़ता है।",
      "**Stream extraction operator**. `cin >> x` shuru ke spaces chhodta hai, characters padhta hai, unhe `x` ke type me convert karke store karta hai. Agle space pe ruk jaata hai, yaani ek baar me ek word/number padhta hai.",
    ),
    syntax: "std::cin >> x;", ref: "io/basic_istream/operator_gtgt",
  },
  {
    id: "endl", name: "endl", match: /\bendl\b/,
    def: t(
      "`std::endl` is an output **manipulator**: it inserts a newline character and then **flushes** the stream buffer. Flushing is slow, so `\"\\n\"` is preferred when speed matters.",
      "`std::endl` एक output **manipulator** है: ये newline character डालता है और फिर stream buffer को **flush** करता है। Flush धीमा होता है, इसलिए speed के लिए `\"\\n\"` बेहतर है।",
      "`std::endl` ek output **manipulator** hai: ye newline character daalta hai aur phir stream buffer ko **flush** karta hai. Flush slow hota hai, isliye speed ke liye `\"\\n\"` better hai.",
    ),
    syntax: "std::cout << x << std::endl;", ref: "io/manip/endl",
  },
  {
    id: "newline", name: '"\\n"', match: /\\n/,
    def: t(
      "An **escape sequence** for the newline character (line feed, ASCII 10). Printing it moves the cursor to the start of the next line without flushing the stream.",
      "Newline character (line feed, ASCII 10) की **escape sequence**। इसे print करने पर cursor अगली लाइन की शुरुआत पर चला जाता है, stream flush नहीं होती।",
      "Newline character (line feed, ASCII 10) ki **escape sequence**. Ise print karne pe cursor agli line ki shuruaat pe chala jaata hai, stream flush nahi hoti.",
    ),
    syntax: 'std::cout << "text\\n";', ref: "language/escape",
  },
  {
    id: "getline", name: "getline", match: /\bgetline\b/,
    def: t(
      "`std::getline(stream, str)` reads characters into the string `str` until a newline is found (the newline is discarded). Unlike `>>`, it keeps spaces, so it reads a whole line.",
      "`std::getline(stream, str)` newline मिलने तक characters को string `str` में पढ़ता है (newline हटा दी जाती है)। `>>` के उलट ये spaces रखता है, यानी पूरी लाइन पढ़ता है।",
      "`std::getline(stream, str)` newline milne tak characters ko string `str` me padhta hai (newline hata di jaati hai). `>>` ke ulat ye spaces rakhta hai, yaani poori line padhta hai.",
    ),
    syntax: "std::getline(std::cin, line);", ref: "string/basic_string/getline",
  },
  {
    id: "fastio", name: "sync_with_stdio / cin.tie", match: /sync_with_stdio|cin\.tie/,
    def: t(
      "`ios::sync_with_stdio(false)` turns off synchronization between C++ streams and C `stdio`, and `cin.tie(nullptr)` stops `cout` from being flushed before every input. Together they make large input/output much faster. After this, don't mix `cin/cout` with `scanf/printf`.",
      "`ios::sync_with_stdio(false)` C++ streams और C `stdio` के बीच synchronization बंद करता है, और `cin.tie(nullptr)` हर input से पहले `cout` का flush रोकता है। दोनों मिलकर बड़े input/output को बहुत तेज़ बनाते हैं। इसके बाद `cin/cout` को `scanf/printf` के साथ मत मिलाओ।",
      "`ios::sync_with_stdio(false)` C++ streams aur C `stdio` ke beech synchronization band karta hai, aur `cin.tie(nullptr)` har input se pehle `cout` ka flush rokta hai. Dono milkar bade input/output ko bahut fast banate hain. Iske baad `cin/cout` ko `scanf/printf` ke saath mat milao.",
    ),
    syntax: "ios::sync_with_stdio(false);\ncin.tie(nullptr);", ref: "io/ios_base/sync_with_stdio",
  },

  // ───────── types & variables
  {
    id: "variable", name: "variable", match: /^\s*(const\s+)?(int|long long|double|float|char|string|bool|auto)\s+(?!main\b)\w+\s*([=;,[]|\(\s*\d)/m,
    def: t(
      "A **variable** is a named object stored in memory. Its **type** decides what values it can hold and how much memory it uses. A declaration introduces the name; an initializer (`= value`) gives its first value.",
      "**Variable** memory में रखा एक नाम वाला object है। उसका **type** तय करता है कि वो कौन सी values रख सकता है और कितनी memory लेगा। Declaration नाम बनाता है; initializer (`= value`) उसकी पहली value देता है।",
      "**Variable** memory me rakha ek naam wala object hai. Uska **type** decide karta hai ki wo kaun si values rakh sakta hai aur kitni memory lega. Declaration naam banata hai; initializer (`= value`) uski pehli value deta hai.",
    ),
    syntax: "type name = value;", ref: "language/declarations",
  },
  {
    id: "int", name: "int", match: /\bint\b(?!\s+main\b)/,
    def: t(
      "Signed **integer** type, 32 bits on almost all modern systems. Range: −2,147,483,648 to 2,147,483,647. Going past the range causes **overflow** (undefined behaviour).",
      "Signed **integer** type, लगभग सभी आधुनिक systems पर 32 bits। Range: −2,147,483,648 से 2,147,483,647। Range से बाहर जाने पर **overflow** होता है (undefined behaviour)।",
      "Signed **integer** type, lagbhag sabhi modern systems pe 32 bits. Range: −2,147,483,648 se 2,147,483,647. Range se bahar jaane pe **overflow** hota hai (undefined behaviour).",
    ),
    syntax: "int count = 10;", ref: "language/types",
  },
  {
    id: "longlong", name: "long long", match: /\blong\s+long\b|\d+LL\b/,
    def: t(
      "Signed integer type of **at least 64 bits**. Range ≈ −9.22×10¹⁸ to 9.22×10¹⁸. Use it for sums or products that may exceed the `int` range. The suffix `LL` makes a literal `long long` (e.g. `0LL`).",
      "**कम से कम 64 bits** का signed integer type। Range ≈ −9.22×10¹⁸ से 9.22×10¹⁸। जब sum या product `int` की range से बाहर जा सकता हो तब इस्तेमाल करो। `LL` suffix किसी literal को `long long` बनाता है (जैसे `0LL`)।",
      "**Kam se kam 64 bits** ka signed integer type. Range ≈ −9.22×10¹⁸ se 9.22×10¹⁸. Jab sum ya product `int` ki range se bahar ja sakta ho tab use karo. `LL` suffix kisi literal ko `long long` banata hai (jaise `0LL`).",
    ),
    syntax: "long long total = 0LL;", ref: "language/types",
  },
  {
    id: "double", name: "double", match: /\bdouble\b/,
    def: t(
      "**Double-precision floating-point** type (IEEE-754, 64 bits), about 15–16 significant decimal digits. Stores fractional numbers approximately, so tiny rounding errors are possible.",
      "**Double-precision floating-point** type (IEEE-754, 64 bits), लगभग 15–16 significant digits। दशमलव वाले नंबर लगभग-सही (approximately) रखता है, इसलिए छोटी rounding गलतियाँ हो सकती हैं।",
      "**Double-precision floating-point** type (IEEE-754, 64 bits), lagbhag 15–16 significant digits. Decimal wale numbers approximately rakhta hai, isliye chhoti rounding galtiyan ho sakti hain.",
    ),
    syntax: "double pi = 3.14159;", ref: "language/types",
  },
  {
    id: "char", name: "char", match: /\bchar\b/,
    def: t(
      "A 1-byte type that stores a **single character** as its numeric code (ASCII), e.g. `'A'` is 65. Character literals use single quotes. Arithmetic like `c - 'a'` works because chars are integers.",
      "1-byte type जो **एक character** को उसके numeric code (ASCII) के रूप में रखता है, जैसे `'A'` = 65। Character literal single quotes में लिखते हैं। `c - 'a'` जैसा गणित चलता है क्योंकि char असल में integer है।",
      "1-byte type jo **ek character** ko uske numeric code (ASCII) ke roop me rakhta hai, jaise `'A'` = 65. Character literal single quotes me likhte hain. `c - 'a'` jaisa maths chalta hai kyunki char asal me integer hai.",
    ),
    syntax: "char grade = 'A';", ref: "language/types",
  },
  {
    id: "string", name: "string", match: /\bstring\b/,
    def: t(
      "`std::string` (header `<string>`) is a class that stores a **dynamic sequence of characters**. It manages its own memory and offers `size()`, indexing `s[i]`, concatenation with `+`, comparison with `==`, `substr()`, `find()` and more.",
      "`std::string` (header `<string>`) एक class है जो **characters की dynamic sequence** रखती है। ये अपनी memory खुद संभालती है और `size()`, indexing `s[i]`, `+` से जोड़ना, `==` से तुलना, `substr()`, `find()` वगैरह देती है।",
      "`std::string` (header `<string>`) ek class hai jo **characters ki dynamic sequence** rakhti hai. Ye apni memory khud sambhalti hai aur `size()`, indexing `s[i]`, `+` se jodna, `==` se compare, `substr()`, `find()` waghera deti hai.",
    ),
    syntax: 'std::string name = "Riya";', ref: "string/basic_string",
  },
  {
    id: "bool", name: "bool", match: /\bbool\b|\btrue\b|\bfalse\b/,
    def: t(
      "The **Boolean** type with exactly two values, `true` and `false`. Comparisons and logical operators produce `bool`. When printed with `cout`, `true` shows as 1 and `false` as 0.",
      "**Boolean** type जिसकी सिर्फ़ दो values हैं, `true` और `false`। Comparison और logical operators `bool` देते हैं। `cout` से print करने पर `true` = 1 और `false` = 0 दिखता है।",
      "**Boolean** type jiski sirf do values hain, `true` aur `false`. Comparison aur logical operators `bool` dete hain. `cout` se print karne pe `true` = 1 aur `false` = 0 dikhta hai.",
    ),
    syntax: "bool ok = (a > b);", ref: "language/types",
  },
  {
    id: "auto", name: "auto", match: /\bauto\b/,
    def: t(
      "A **type placeholder**: the compiler deduces the variable's type from its initializer at compile time. It is still statically typed — `auto x = 2.5;` makes `x` a `double` forever.",
      "एक **type placeholder**: compiler initializer देखकर compile time पर variable का type खुद तय करता है। Type फिर भी static है — `auto x = 2.5;` से `x` हमेशा के लिए `double` बन जाता है।",
      "Ek **type placeholder**: compiler initializer dekh ke compile time pe variable ka type khud decide karta hai. Type phir bhi static hai — `auto x = 2.5;` se `x` hamesha ke liye `double` ban jaata hai.",
    ),
    syntax: "auto x = expression;", ref: "language/auto",
  },
  {
    id: "const", name: "const", match: /\bconst\b/,
    def: t(
      "A **type qualifier** meaning \"read-only\". A `const` object cannot be modified after initialization; `const T&` parameters let functions read big objects without copying or changing them.",
      "एक **type qualifier** जिसका मतलब \"सिर्फ़ पढ़ने के लिए\"। `const` object initialization के बाद बदला नहीं जा सकता; `const T&` parameters से function बड़े objects को बिना copy किए और बिना बदले पढ़ सकते हैं।",
      "Ek **type qualifier** jiska matlab \"sirf padhne ke liye\". `const` object initialization ke baad badla nahi ja sakta; `const T&` parameters se function bade objects ko bina copy kiye aur bina badle padh sakte hain.",
    ),
    syntax: "const int MAX = 100;", ref: "language/cv",
  },

  // ───────── operators
  {
    id: "modulo", name: "%", match: /\w\s*%\s*\w|%=/,
    def: t(
      "The **remainder (modulo) operator** for integers: `a % b` is what is left after integer division `a / b`. The result has the sign of `a`. Commonly used to test divisibility (`n % 2 == 0` → even).",
      "Integers के लिए **remainder (modulo) operator**: `a % b` वो है जो integer division `a / b` के बाद बचता है। Result का sign `a` जैसा होता है। Divisibility जाँचने में बहुत काम आता है (`n % 2 == 0` → even)।",
      "Integers ke liye **remainder (modulo) operator**: `a % b` wo hai jo integer division `a / b` ke baad bachta hai. Result ka sign `a` jaisa hota hai. Divisibility check karne me bahut kaam aata hai (`n % 2 == 0` → even).",
    ),
    syntax: "int r = a % b;", ref: "language/operator_arithmetic",
  },
  {
    id: "compare", name: "== != < >", match: /==|!=|<=|>=|\w\s+[<>]\s+\w/,
    def: t(
      "**Relational and equality operators** compare two values and return a `bool`: `==` equal, `!=` not equal, `<`, `>`, `<=`, `>=`. Note: `=` is assignment, `==` is comparison.",
      "**Relational और equality operators** दो values की तुलना करके `bool` देते हैं: `==` बराबर, `!=` बराबर नहीं, `<`, `>`, `<=`, `>=`। ध्यान दो: `=` assignment है, `==` comparison।",
      "**Relational aur equality operators** do values ko compare karke `bool` dete hain: `==` barabar, `!=` barabar nahi, `<`, `>`, `<=`, `>=`. Dhyan do: `=` assignment hai, `==` comparison.",
    ),
    syntax: "if (a == b) { ... }", ref: "language/operator_comparison",
  },
  {
    id: "logical", name: "&& || !", match: /&&|\|\|/,
    def: t(
      "**Logical operators**: `&&` (AND) is true only if both sides are true, `||` (OR) if at least one is true, `!` (NOT) inverts. `&&` and `||` use **short-circuit** evaluation — the right side is skipped if the left side already decides the result.",
      "**Logical operators**: `&&` (AND) तभी true जब दोनों true हों, `||` (OR) अगर कम से कम एक true हो, `!` (NOT) उल्टा कर देता है। `&&` और `||` **short-circuit** करते हैं — अगर बायाँ हिस्सा ही नतीजा तय कर दे तो दायाँ हिस्सा चलता ही नहीं।",
      "**Logical operators**: `&&` (AND) tabhi true jab dono true hon, `||` (OR) agar kam se kam ek true ho, `!` (NOT) ulta kar deta hai. `&&` aur `||` **short-circuit** karte hain — agar left side hi result decide kar de to right side chalti hi nahi.",
    ),
    syntax: "if (age >= 12 && hasTicket) { ... }", ref: "language/operator_logical",
  },
  {
    id: "increment", name: "++ / --", match: /(?<![cC])\+\+|--(?!>)/,
    def: t(
      "**Increment/decrement operators** add or subtract 1. Prefix `++x` changes the value and then yields it; postfix `x++` yields the old value and then changes it. As a standalone statement both behave the same.",
      "**Increment/decrement operators** 1 जोड़ते या घटाते हैं। Prefix `++x` पहले value बदलता है फिर देता है; postfix `x++` पुरानी value देता है फिर बदलता है। अकेले statement में दोनों एक जैसे हैं।",
      "**Increment/decrement operators** 1 jodte ya ghatate hain. Prefix `++x` pehle value badalta hai phir deta hai; postfix `x++` purani value deta hai phir badalta hai. Akele statement me dono ek jaise hain.",
    ),
    syntax: "i++;  --count;", ref: "language/operator_incdec",
  },
  {
    id: "compound", name: "+= -= *= /=", match: /[+\-*/%]=/,
    def: t(
      "**Compound assignment operators**: `x += y` means `x = x + y` (same for `-=`, `*=`, `/=`, `%=`). The left side is evaluated only once.",
      "**Compound assignment operators**: `x += y` का मतलब `x = x + y` (ऐसे ही `-=`, `*=`, `/=`, `%=`)। बायाँ हिस्सा सिर्फ़ एक बार evaluate होता है।",
      "**Compound assignment operators**: `x += y` ka matlab `x = x + y` (aise hi `-=`, `*=`, `/=`, `%=`). Left side sirf ek baar evaluate hota hai.",
    ),
    syntax: "total += x;", ref: "language/operator_assignment",
  },
  {
    id: "ternary", name: "? :", match: /\?[^:;]*:/,
    def: t(
      "The **conditional (ternary) operator**: `cond ? a : b` evaluates to `a` if `cond` is true, otherwise to `b`. It is an expression, so it can be used inside other expressions.",
      "**Conditional (ternary) operator**: `cond ? a : b` अगर `cond` true है तो `a` देता है, नहीं तो `b`। ये एक expression है, इसलिए दूसरे expressions के अंदर लग सकता है।",
      "**Conditional (ternary) operator**: `cond ? a : b` agar `cond` true hai to `a` deta hai, warna `b`. Ye ek expression hai, isliye doosre expressions ke andar lag sakta hai.",
    ),
    syntax: "int m = (a > b) ? a : b;", ref: "language/operator_other",
  },

  // ───────── control flow
  {
    id: "if", name: "if / else", match: /\bif\s*\(|\belse\b/,
    def: t(
      "**Selection statement**. `if (condition)` executes its statement only when the condition converts to `true`; the optional `else` branch runs otherwise. `else if` chains test conditions top to bottom and run the first matching branch.",
      "**Selection statement**। `if (condition)` अपना statement तभी चलाता है जब condition `true` हो; वरना optional `else` branch चलती है। `else if` की chain ऊपर से नीचे conditions जाँचती है और पहली सही branch चलाती है।",
      "**Selection statement**. `if (condition)` apna statement tabhi chalata hai jab condition `true` ho; warna optional `else` branch chalti hai. `else if` ki chain upar se neeche conditions check karti hai aur pehli sahi branch chalati hai.",
    ),
    syntax: "if (cond) { ... } else if (cond2) { ... } else { ... }", ref: "language/if",
  },
  {
    id: "switch", name: "switch / case", match: /\bswitch\s*\(|\bcase\b/,
    def: t(
      "**Multi-way selection** on an integral or enum value. Control jumps to the `case` label equal to the value (or `default`). Execution continues into following cases (**fall-through**) until a `break`.",
      "किसी integral या enum value पर **multi-way selection**। Control उस `case` label पर कूदता है जो value के बराबर हो (या `default`)। `break` आने तक अगले cases भी चलते रहते हैं (**fall-through**)।",
      "Kisi integral ya enum value pe **multi-way selection**. Control us `case` label pe koodta hai jo value ke barabar ho (ya `default`). `break` aane tak agle cases bhi chalte rehte hain (**fall-through**).",
    ),
    syntax: "switch (x) { case 1: ...; break; default: ...; }", ref: "language/switch",
  },
  {
    id: "for", name: "for loop", match: /\bfor\s*\([^:]*;/,
    def: t(
      "**Iteration statement** with three parts: `for (init; condition; update)`. `init` runs once, the body repeats while `condition` is true, and `update` runs after every iteration.",
      "तीन हिस्सों वाला **iteration statement**: `for (init; condition; update)`। `init` एक बार चलता है, जब तक `condition` true है body दोहराती है, और हर iteration के बाद `update` चलता है।",
      "Teen parts wala **iteration statement**: `for (init; condition; update)`. `init` ek baar chalta hai, jab tak `condition` true hai body repeat hoti hai, aur har iteration ke baad `update` chalta hai.",
    ),
    syntax: "for (int i = 0; i < n; i++) { ... }", ref: "language/for",
  },
  {
    id: "rangefor", name: "range-based for", match: /\bfor\s*\([^;]*[^:]:[^:]/,
    def: t(
      "**Range-based for loop** (C++11): visits every element of a range (array, string, container). `for (auto x : v)` copies each element; `for (auto &x : v)` refers to the element itself, so it can be modified.",
      "**Range-based for loop** (C++11): किसी range (array, string, container) के हर element पर जाता है। `for (auto x : v)` हर element की copy लेता है; `for (auto &x : v)` असली element को refer करता है, इसलिए उसे बदल सकते हैं।",
      "**Range-based for loop** (C++11): kisi range (array, string, container) ke har element pe jaata hai. `for (auto x : v)` har element ki copy leta hai; `for (auto &x : v)` asli element ko refer karta hai, isliye use badal sakte hain.",
    ),
    syntax: "for (auto &x : container) { ... }", ref: "language/range-for",
  },
  {
    id: "while", name: "while / do-while", match: /\bwhile\s*\(|\bdo\s*\{/,
    def: t(
      "`while (cond) body` checks the condition **before** each iteration, so the body may run zero times. `do body while (cond);` checks **after**, so the body runs at least once.",
      "`while (cond) body` हर iteration से **पहले** condition जाँचता है, इसलिए body शून्य बार भी चल सकती है। `do body while (cond);` **बाद में** जाँचता है, इसलिए body कम से कम एक बार चलती है।",
      "`while (cond) body` har iteration se **pehle** condition check karta hai, isliye body zero baar bhi chal sakti hai. `do body while (cond);` **baad me** check karta hai, isliye body kam se kam ek baar chalti hai.",
    ),
    syntax: "while (cond) { ... }\ndo { ... } while (cond);", ref: "language/while",
  },
  {
    id: "break", name: "break / continue", match: /\bbreak\s*;|\bcontinue\s*;/,
    def: t(
      "**Jump statements** inside loops: `break` terminates the innermost loop (or `switch`) immediately; `continue` skips the rest of the current iteration and proceeds with the next one.",
      "Loops के अंदर **jump statements**: `break` सबसे अंदर वाले loop (या `switch`) को तुरंत खत्म करता है; `continue` current iteration का बाकी हिस्सा छोड़कर अगली iteration पर जाता है।",
      "Loops ke andar **jump statements**: `break` sabse andar wale loop (ya `switch`) ko turant khatam karta hai; `continue` current iteration ka baaki part chhod ke agli iteration pe jaata hai.",
    ),
    syntax: "if (x == 0) break;", ref: "language/break",
  },

  // ───────── functions
  {
    id: "function", name: "function", match: /^\s*(?:static\s+|inline\s+)?(?:int|void|bool|double|long long|string|char|auto|[A-Z]\w*\*?)\s+(?!main\b)\w+\s*\([^;]*\)\s*(const\s*)?\{/m,
    def: t(
      "A **function** is a named block of code with a **return type**, a **parameter list** and a **body**. Calling it passes **arguments** to the parameters, runs the body, and gives back the `return` value.",
      "**Function** code का एक नाम वाला block है जिसका **return type**, **parameter list** और **body** होती है। Call करने पर **arguments** parameters में जाते हैं, body चलती है, और `return` value वापस मिलती है।",
      "**Function** code ka ek naam wala block hai jiska **return type**, **parameter list** aur **body** hoti hai. Call karne pe **arguments** parameters me jaate hain, body chalti hai, aur `return` value wapas milti hai.",
    ),
    syntax: "return_type name(type param1, type param2) { ... }", ref: "language/functions",
  },
  {
    id: "void", name: "void", match: /\bvoid\b/,
    def: t(
      "`void` as a return type means the function **returns no value**; it is called only for its effects (like printing).",
      "Return type के रूप में `void` का मतलब function **कोई value return नहीं करता**; उसे सिर्फ़ उसके काम (जैसे print करना) के लिए call किया जाता है।",
      "Return type ke roop me `void` ka matlab function **koi value return nahi karta**; use sirf uske kaam (jaise print karna) ke liye call kiya jaata hai.",
    ),
    syntax: "void greet() { ... }", ref: "language/types",
  },
  {
    id: "reference", name: "& (reference)", match: /\b(?:int|auto|string|char|double|long long|T|vector<[^>]*>)\s*&\s*\w|&\s*\w+\s*[,)]/,
    def: t(
      "A **reference** (`T&`) is an alias — another name for an existing object. A reference parameter lets a function work on the caller's **original** variable instead of a copy (pass by reference), and avoids copying large objects.",
      "**Reference** (`T&`) एक alias है — किसी मौजूदा object का दूसरा नाम। Reference parameter से function caller के **असली** variable पर काम करता है, copy पर नहीं (pass by reference), और बड़े objects की copy भी बचती है।",
      "**Reference** (`T&`) ek alias hai — kisi existing object ka doosra naam. Reference parameter se function caller ke **asli** variable pe kaam karta hai, copy pe nahi (pass by reference), aur bade objects ki copy bhi bachti hai.",
    ),
    syntax: "void addOne(int &x) { x++; }", ref: "language/reference",
  },
  {
    id: "lambda", name: "lambda", match: /\[[^\]]*\]\s*\(/,
    def: t(
      "A **lambda expression** creates an unnamed function object inline: `[captures](params) { body }`. The capture list says which outside variables it may use. Often passed to algorithms like `sort` as a custom comparator.",
      "**Lambda expression** एक बिना नाम का function object वहीं बना देता है: `[captures](params) { body }`। Capture list बताती है कि बाहर के कौन से variables इस्तेमाल हो सकते हैं। अक्सर `sort` जैसे algorithms को custom comparator के रूप में दिया जाता है।",
      "**Lambda expression** ek bina naam ka function object wahin bana deta hai: `[captures](params) { body }`. Capture list batati hai ki bahar ke kaun se variables use ho sakte hain. Aksar `sort` jaise algorithms ko custom comparator ke roop me diya jaata hai.",
    ),
    syntax: "auto sq = [](int x) { return x * x; };", ref: "language/lambda",
  },
  {
    id: "template", name: "template", match: /\btemplate\s*</,
    def: t(
      "A **template** defines a family of functions or classes parameterized by types (`typename T`). The compiler generates a concrete version for each type used (**instantiation**). The STL containers are class templates.",
      "**Template** types (`typename T`) के हिसाब से functions या classes का एक परिवार बनाता है। Compiler हर इस्तेमाल हुए type के लिए अलग असली version बनाता है (**instantiation**)। STL के containers class templates हैं।",
      "**Template** types (`typename T`) ke hisaab se functions ya classes ka ek parivaar banata hai. Compiler har use hue type ke liye alag concrete version banata hai (**instantiation**). STL ke containers class templates hain.",
    ),
    syntax: "template <typename T>\nT biggest(T a, T b) { ... }", ref: "language/templates",
  },
  {
    id: "recursion", name: "recursion", match: /\b(\w+)\s*\(\s*\w+\s*-\s*1\s*\)/,
    def: t(
      "**Recursion** is when a function calls itself on a smaller input. Every recursive function needs a **base case** that returns without recursing; each call gets its own stack frame, so too-deep recursion causes **stack overflow**.",
      "**Recursion** तब होता है जब function छोटे input के साथ खुद को call करे। हर recursive function को एक **base case** चाहिए जो बिना recursion के return करे; हर call का अपना stack frame होता है, इसलिए बहुत गहरा recursion **stack overflow** करता है।",
      "**Recursion** tab hota hai jab function chhote input ke saath khud ko call kare. Har recursive function ko ek **base case** chahiye jo bina recursion ke return kare; har call ka apna stack frame hota hai, isliye bahut gehra recursion **stack overflow** karta hai.",
    ),
    syntax: "int f(int n) { if (n == 0) return 0; return n + f(n - 1); }",
  },

  // ───────── arrays & pointers
  {
    id: "array", name: "array", match: /\b\w+\s*\[\s*\d*\s*\](\s*\[\s*\d*\s*\])?\s*(=|;)/,
    def: t(
      "A built-in **array** `T a[N]` is a fixed-size sequence of `N` elements of type `T` stored **contiguously** in memory. Indexes go from `0` to `N-1`; accessing outside this range is undefined behaviour. The size cannot change.",
      "Built-in **array** `T a[N]`, type `T` के `N` elements की fixed-size sequence है जो memory में **लगातार (contiguous)** रखी होती है। Index `0` से `N-1` तक; इससे बाहर access करना undefined behaviour है। Size बदल नहीं सकता।",
      "Built-in **array** `T a[N]`, type `T` ke `N` elements ki fixed-size sequence hai jo memory me **lagaataar (contiguous)** rakhi hoti hai. Index `0` se `N-1` tak; isse bahar access karna undefined behaviour hai. Size badal nahi sakta.",
    ),
    syntax: "int a[5] = {1, 2, 3, 4, 5};", ref: "language/array",
  },
  {
    id: "subscript", name: "[ ] (index)", match: /\w\s*\[\s*[\w+\-* ]+\s*\](?!\s*(=\s*\{|;))/,
    def: t(
      "The **subscript operator** `a[i]` accesses the element at index `i` (0-based) of an array, `string` or `vector`. For `vector`/`string` it does **no bounds checking**; `.at(i)` checks and throws on a bad index.",
      "**Subscript operator** `a[i]` किसी array, `string` या `vector` के index `i` (0 से शुरू) वाले element तक पहुँचता है। `vector`/`string` में ये **bounds check नहीं** करता; `.at(i)` check करता है और गलत index पर exception फेंकता है।",
      "**Subscript operator** `a[i]` kisi array, `string` ya `vector` ke index `i` (0 se shuru) wale element tak pahunchta hai. `vector`/`string` me ye **bounds check nahi** karta; `.at(i)` check karta hai aur galat index pe exception phenkta hai.",
    ),
    syntax: "x = v[i];  v[i] = 10;", ref: "container/vector/operator_at",
  },
  {
    id: "pointer", name: "pointer *", match: /\w\s*\*\s*\w+\s*(=|;|,|\))|\*\w+\s*=|\(\s*\*\w/,
    def: t(
      "A **pointer** (`T*`) is a variable that stores the **memory address** of an object of type `T`. The **dereference** operator `*p` accesses the object it points to. A pointer that points nowhere should hold `nullptr`.",
      "**Pointer** (`T*`) एक variable है जो type `T` के object का **memory address** रखता है। **Dereference** operator `*p` उस object तक पहुँचता है जिसकी ओर pointer इशारा करता है। जो pointer कहीं इशारा न करे उसमें `nullptr` होना चाहिए।",
      "**Pointer** (`T*`) ek variable hai jo type `T` ke object ka **memory address** rakhta hai. **Dereference** operator `*p` us object tak pahunchta hai jiski taraf pointer point karta hai. Jo pointer kahin point na kare usme `nullptr` hona chahiye.",
    ),
    syntax: "int *p = &x;  *p = 9;", ref: "language/pointer",
  },
  {
    id: "addressof", name: "& (address-of)", match: /=\s*&\w|\(\s*&\w|,\s*&\w/,
    def: t(
      "The unary **address-of operator** `&x` yields a pointer to `x`, i.e. its memory address. (Not to be confused with `&` in a declaration, which makes a reference.)",
      "Unary **address-of operator** `&x`, `x` का pointer यानी उसका memory address देता है। (Declaration वाले `&` से अलग है, जो reference बनाता है।)",
      "Unary **address-of operator** `&x`, `x` ka pointer yaani uska memory address deta hai. (Declaration wale `&` se alag hai, jo reference banata hai.)",
    ),
    syntax: "int *p = &x;", ref: "language/operator_member_access",
  },
  {
    id: "arrow", name: "->", match: /->/,
    def: t(
      "The **member access through pointer** operator: `p->m` is the same as `(*p).m` — it follows the pointer and accesses member `m` of the object.",
      "**Pointer से member access** operator: `p->m` बिल्कुल `(*p).m` जैसा है — pointer को follow करके object का member `m` access करता है।",
      "**Pointer se member access** operator: `p->m` bilkul `(*p).m` jaisa hai — pointer ko follow karke object ka member `m` access karta hai.",
    ),
    syntax: "p->value = 10;", ref: "language/operator_member_access",
  },
  {
    id: "nullptr", name: "nullptr", match: /\bnullptr\b/,
    def: t(
      "`nullptr` is the **null pointer literal** (C++11): a pointer value that points to no object. Dereferencing a null pointer is undefined behaviour and usually crashes the program.",
      "`nullptr` **null pointer literal** है (C++11): ऐसी pointer value जो किसी object की ओर इशारा नहीं करती। Null pointer को dereference करना undefined behaviour है और आमतौर पर program crash होता है।",
      "`nullptr` **null pointer literal** hai (C++11): aisi pointer value jo kisi object ki taraf point nahi karti. Null pointer ko dereference karna undefined behaviour hai aur usually program crash hota hai.",
    ),
    syntax: "Node* next = nullptr;", ref: "language/nullptr",
  },
  {
    id: "new", name: "new / delete", match: /\bnew\s+\w|\bdelete\b/,
    def: t(
      "`new T(...)` allocates an object on the **heap** (dynamic memory), constructs it and returns a pointer to it. Memory from `new` must be released with `delete`, otherwise it **leaks**. Smart pointers do this automatically.",
      "`new T(...)` **heap** (dynamic memory) पर object बनाता है और उसका pointer देता है। `new` से ली गई memory को `delete` से छोड़ना ज़रूरी है, वरना **memory leak** होता है। Smart pointers ये अपने-आप करते हैं।",
      "`new T(...)` **heap** (dynamic memory) pe object banata hai aur uska pointer deta hai. `new` se li gayi memory ko `delete` se chhodna zaroori hai, warna **memory leak** hota hai. Smart pointers ye apne aap karte hain.",
    ),
    syntax: "Node* n = new Node(5);\ndelete n;", ref: "language/new",
  },

  // ───────── STL containers
  {
    id: "vector", name: "vector", match: /\bvector\s*</,
    def: t(
      "`std::vector<T>` (header `<vector>`) is a **dynamic array**: elements are stored contiguously, `v[i]` is O(1), and `push_back` adds to the end in **amortized O(1)**, growing capacity automatically. Inserting/erasing in the middle is O(n).",
      "`std::vector<T>` (header `<vector>`) एक **dynamic array** है: elements लगातार रखे होते हैं, `v[i]` O(1) है, और `push_back` आखिर में **amortized O(1)** में जोड़ता है, capacity अपने-आप बढ़ाते हुए। बीच में insert/erase O(n) है।",
      "`std::vector<T>` (header `<vector>`) ek **dynamic array** hai: elements lagaataar rakhe hote hain, `v[i]` O(1) hai, aur `push_back` end me **amortized O(1)** me jodta hai, capacity apne aap badhate hue. Beech me insert/erase O(n) hai.",
    ),
    syntax: "std::vector<int> v(n, 0);\nv.push_back(x);", ref: "container/vector",
  },
  {
    id: "vector2d", name: "vector<vector<T>>", match: /vector\s*<\s*vector/,
    def: t(
      "A **vector of vectors** — the usual way to make a 2D grid/matrix in C++. `g[r][c]` first selects row `r` (a vector), then column `c`. `vector<vector<int>> g(R, vector<int>(C, 0))` creates R rows × C columns of zeros.",
      "**Vectors का vector** — C++ में 2D grid/matrix बनाने का आम तरीका। `g[r][c]` पहले row `r` (एक vector) चुनता है, फिर column `c`। `vector<vector<int>> g(R, vector<int>(C, 0))` R rows × C columns के zeros बनाता है।",
      "**Vectors ka vector** — C++ me 2D grid/matrix banane ka common tareeka. `g[r][c]` pehle row `r` (ek vector) chunta hai, phir column `c`. `vector<vector<int>> g(R, vector<int>(C, 0))` R rows × C columns ke zeros banata hai.",
    ),
    syntax: "vector<vector<int>> g(R, vector<int>(C, 0));", ref: "container/vector",
  },
  {
    id: "push_back", name: "push_back / pop_back", match: /\.(push_back|pop_back|emplace_back)\(/,
    def: t(
      "`push_back(x)` appends a copy of `x` to the end of a `vector`/`deque`/`string` (amortized O(1)). `pop_back()` removes the last element (O(1)); calling it on an empty container is undefined behaviour.",
      "`push_back(x)`, `x` की copy को `vector`/`deque`/`string` के आखिर में जोड़ता है (amortized O(1))। `pop_back()` आखिरी element हटाता है (O(1)); खाली container पर call करना undefined behaviour है।",
      "`push_back(x)`, `x` ki copy ko `vector`/`deque`/`string` ke end me jodta hai (amortized O(1)). `pop_back()` last element hatata hai (O(1)); khaali container pe call karna undefined behaviour hai.",
    ),
    syntax: "v.push_back(10);\nv.pop_back();", ref: "container/vector/push_back",
  },
  {
    id: "size", name: "size() / empty()", match: /\.(size|length|empty)\(\)/,
    def: t(
      "`size()` returns the number of elements as an unsigned type (`size_t`); `empty()` returns `true` if there are none. Tip: `(int)v.size() - 1` avoids unsigned wrap-around when the container is empty.",
      "`size()` elements की गिनती unsigned type (`size_t`) में देता है; `empty()` कोई element न हो तो `true` देता है। टिप: खाली container में unsigned wrap-around से बचने के लिए `(int)v.size() - 1` लिखो।",
      "`size()` elements ki ginti unsigned type (`size_t`) me deta hai; `empty()` koi element na ho to `true` deta hai. Tip: khaali container me unsigned wrap-around se bachne ke liye `(int)v.size() - 1` likho.",
    ),
    syntax: "if (!v.empty()) cout << v.size();", ref: "container/vector/size",
  },
  {
    id: "frontback", name: "front() / back()", match: /\.(front|back)\(\)/,
    def: t(
      "`front()` returns a reference to the **first** element and `back()` to the **last**. Both are O(1). Calling them on an empty container is undefined behaviour.",
      "`front()` **पहले** element का reference देता है और `back()` **आखिरी** का। दोनों O(1) हैं। खाली container पर call करना undefined behaviour है।",
      "`front()` **pehle** element ka reference deta hai aur `back()` **aakhri** ka. Dono O(1) hain. Khaali container pe call karna undefined behaviour hai.",
    ),
    syntax: "int first = v.front(), last = v.back();", ref: "container/vector/back",
  },
  {
    id: "iterator", name: "iterator / begin() / end()", match: /\.(begin|end|rbegin|rend)\(\)|::iterator/,
    def: t(
      "An **iterator** is an object that points to an element of a container and can be moved (`++it`) and dereferenced (`*it`). `begin()` points to the first element, `end()` to the position **one past the last** (never dereference it). Algorithms take a half-open range `[first, last)`.",
      "**Iterator** एक object है जो container के किसी element की ओर इशारा करता है, जिसे आगे बढ़ा (`++it`) और dereference (`*it`) कर सकते हैं। `begin()` पहले element पर, `end()` **आखिरी के एक बाद** वाली जगह पर (इसे कभी dereference मत करो)। Algorithms half-open range `[first, last)` लेते हैं।",
      "**Iterator** ek object hai jo container ke kisi element ki taraf point karta hai, jise aage badha (`++it`) aur dereference (`*it`) kar sakte hain. `begin()` pehle element pe, `end()` **last ke ek baad** wali jagah pe (ise kabhi dereference mat karo). Algorithms half-open range `[first, last)` lete hain.",
    ),
    syntax: "for (auto it = v.begin(); it != v.end(); ++it) cout << *it;", ref: "iterator",
  },
  {
    id: "pair", name: "pair", match: /\bpair\s*<|\bmake_pair\b|\.first\b|\.second\b/,
    def: t(
      "`std::pair<A, B>` (header `<utility>`) holds two values, accessed as `.first` and `.second`. Pairs compare **lexicographically** (by `first`, then `second`), so sorting a vector of pairs works out of the box.",
      "`std::pair<A, B>` (header `<utility>`) दो values रखता है, जिन्हें `.first` और `.second` से access करते हैं। Pairs **lexicographically** compare होते हैं (पहले `first`, फिर `second`), इसलिए pairs का vector सीधे sort हो जाता है।",
      "`std::pair<A, B>` (header `<utility>`) do values rakhta hai, jinhe `.first` aur `.second` se access karte hain. Pairs **lexicographically** compare hote hain (pehle `first`, phir `second`), isliye pairs ka vector seedha sort ho jaata hai.",
    ),
    syntax: 'pair<string, int> p = {"Maths", 90};', ref: "utility/pair",
  },
  {
    id: "binding", name: "structured binding", match: /auto\s*&?\s*\[/,
    def: t(
      "**Structured binding** (C++17): `auto [a, b] = p;` unpacks a pair, tuple or struct into named variables. Common in loops: `for (auto &[key, value] : m)`.",
      "**Structured binding** (C++17): `auto [a, b] = p;` किसी pair, tuple या struct को नाम वाले variables में खोल देता है। Loops में आम: `for (auto &[key, value] : m)`।",
      "**Structured binding** (C++17): `auto [a, b] = p;` kisi pair, tuple ya struct ko naam wale variables me khol deta hai. Loops me common: `for (auto &[key, value] : m)`.",
    ),
    syntax: "for (auto &[name, marks] : m) { ... }", ref: "language/structured_binding",
  },
  {
    id: "stack", name: "stack", match: /\bstack\s*</,
    def: t(
      "`std::stack<T>` (header `<stack>`) is a **LIFO** container adaptor (Last In, First Out). `push` adds on top, `top` reads the top, `pop` removes it — all O(1). By default it is built on `std::deque`.",
      "`std::stack<T>` (header `<stack>`) एक **LIFO** container adaptor है (Last In, First Out)। `push` ऊपर जोड़ता है, `top` ऊपर वाला पढ़ता है, `pop` उसे हटाता है — सब O(1)। Default में ये `std::deque` पर बना होता है।",
      "`std::stack<T>` (header `<stack>`) ek **LIFO** container adaptor hai (Last In, First Out). `push` upar jodta hai, `top` upar wala padhta hai, `pop` use hatata hai — sab O(1). Default me ye `std::deque` pe bana hota hai.",
    ),
    syntax: "stack<int> s; s.push(1); s.top(); s.pop();", ref: "container/stack",
  },
  {
    id: "queue", name: "queue", match: /(?<!priority_)\bqueue\s*</,
    def: t(
      "`std::queue<T>` (header `<queue>`) is a **FIFO** container adaptor (First In, First Out). `push` adds at the back, `front` reads the oldest element, `pop` removes it — all O(1). Used for BFS.",
      "`std::queue<T>` (header `<queue>`) एक **FIFO** container adaptor है (First In, First Out)। `push` पीछे जोड़ता है, `front` सबसे पुराना element पढ़ता है, `pop` उसे हटाता है — सब O(1)। BFS में इस्तेमाल होता है।",
      "`std::queue<T>` (header `<queue>`) ek **FIFO** container adaptor hai (First In, First Out). `push` peeche jodta hai, `front` sabse purana element padhta hai, `pop` use hatata hai — sab O(1). BFS me use hota hai.",
    ),
    syntax: "queue<int> q; q.push(1); q.front(); q.pop();", ref: "container/queue",
  },
  {
    id: "pushpop", name: "push / pop / top", match: /\.(push|pop|top)\(/,
    def: t(
      "Operations of container adaptors: `push(x)` inserts an element, `pop()` removes the next one (the top of a stack/heap or the front of a queue) **without returning it**, and `top()`/`front()` read it. Never call `pop`/`top` on an empty container.",
      "Container adaptors के operations: `push(x)` element डालता है, `pop()` अगला element हटाता है (stack/heap का top या queue का front) **बिना उसे return किए**, और `top()`/`front()` उसे पढ़ते हैं। खाली container पर `pop`/`top` कभी मत करो।",
      "Container adaptors ke operations: `push(x)` element daalta hai, `pop()` agla element hatata hai (stack/heap ka top ya queue ka front) **bina use return kiye**, aur `top()`/`front()` use padhte hain. Khaali container pe `pop`/`top` kabhi mat karo.",
    ),
    syntax: "s.push(5);\nint x = s.top();\ns.pop();", ref: "container/stack/pop",
  },
  {
    id: "deque", name: "deque", match: /\bdeque\s*</,
    def: t(
      "`std::deque<T>` (double-ended queue) supports O(1) insertion and removal at **both ends** (`push_front`, `push_back`, `pop_front`, `pop_back`) and O(1) random access `d[i]`.",
      "`std::deque<T>` (double-ended queue) **दोनों सिरों** पर O(1) में जोड़ना-हटाना देता है (`push_front`, `push_back`, `pop_front`, `pop_back`) और O(1) random access `d[i]`।",
      "`std::deque<T>` (double-ended queue) **dono ends** pe O(1) me jodna-hatana deta hai (`push_front`, `push_back`, `pop_front`, `pop_back`) aur O(1) random access `d[i]`.",
    ),
    syntax: "deque<int> d; d.push_front(1); d.push_back(2);", ref: "container/deque",
  },
  {
    id: "priority_queue", name: "priority_queue", match: /\bpriority_queue\s*</,
    def: t(
      "`std::priority_queue<T>` is a **binary heap**. By default it is a **max-heap**: `top()` is the largest element (O(1)); `push` and `pop` are O(log n). With `greater<T>` as comparator it becomes a **min-heap**.",
      "`std::priority_queue<T>` एक **binary heap** है। Default में **max-heap**: `top()` सबसे बड़ा element (O(1)); `push` और `pop` O(log n)। Comparator के रूप में `greater<T>` देने पर ये **min-heap** बन जाता है।",
      "`std::priority_queue<T>` ek **binary heap** hai. Default me **max-heap**: `top()` sabse bada element (O(1)); `push` aur `pop` O(log n). Comparator ke roop me `greater<T>` dene pe ye **min-heap** ban jaata hai.",
    ),
    syntax: "priority_queue<int, vector<int>, greater<int>> minHeap;", ref: "container/priority_queue",
  },
  {
    id: "set", name: "set", match: /(?<![\w_])set\s*</,
    def: t(
      "`std::set<T>` stores **unique** keys in **sorted** order, implemented as a balanced binary search tree (red-black tree). `insert`, `erase`, `find`, `count` are O(log n).",
      "`std::set<T>` **unique** keys को **sorted** क्रम में रखता है, balanced binary search tree (red-black tree) से बना है। `insert`, `erase`, `find`, `count` O(log n) हैं।",
      "`std::set<T>` **unique** keys ko **sorted** order me rakhta hai, balanced binary search tree (red-black tree) se bana hai. `insert`, `erase`, `find`, `count` O(log n) hain.",
    ),
    syntax: "set<int> s; s.insert(5); s.count(5);", ref: "container/set",
  },
  {
    id: "unordered", name: "unordered_set / unordered_map", match: /\bunordered_(set|map)\s*</,
    def: t(
      "Hash-table based containers. `unordered_set` stores unique keys, `unordered_map` key→value pairs, with **average O(1)** insert/find/erase but **no ordering**. Worst case can degrade to O(n).",
      "Hash-table पर बने containers। `unordered_set` unique keys रखता है, `unordered_map` key→value pairs, **औसतन O(1)** insert/find/erase के साथ, पर **कोई क्रम नहीं**। Worst case में O(n) तक जा सकता है।",
      "Hash-table pe bane containers. `unordered_set` unique keys rakhta hai, `unordered_map` key→value pairs, **average O(1)** insert/find/erase ke saath, par **koi order nahi**. Worst case me O(n) tak ja sakta hai.",
    ),
    syntax: "unordered_map<string, int> freq;", ref: "container/unordered_map",
  },
  {
    id: "multiset", name: "multiset / multimap", match: /\bmulti(set|map)\s*</,
    def: t(
      "Sorted associative containers that **allow duplicate keys**. `erase(key)` removes **all** copies; to remove one, use `erase(find(key))`. Operations are O(log n).",
      "Sorted associative containers जो **duplicate keys** की इजाज़त देते हैं। `erase(key)` **सारी** copies हटाता है; एक हटाने के लिए `erase(find(key))` लिखो। Operations O(log n) हैं।",
      "Sorted associative containers jo **duplicate keys** allow karte hain. `erase(key)` **saari** copies hatata hai; ek hatane ke liye `erase(find(key))` likho. Operations O(log n) hain.",
    ),
    syntax: "multiset<int> ms; ms.erase(ms.find(5));", ref: "container/multiset",
  },
  {
    id: "map", name: "map", match: /(?<![\w_])map\s*</,
    def: t(
      "`std::map<K, V>` stores **key → value** pairs with unique keys kept in **sorted** order (red-black tree, O(log n) operations). `m[key]` returns the value, **inserting a default value** (e.g. 0) if the key doesn't exist; use `count`/`find` just to check.",
      "`std::map<K, V>` **key → value** pairs रखता है, unique keys **sorted** क्रम में (red-black tree, O(log n) operations)। `m[key]` value देता है, और key न हो तो **default value** (जैसे 0) **डाल देता है**; सिर्फ़ जाँचने के लिए `count`/`find` लगाओ।",
      "`std::map<K, V>` **key → value** pairs rakhta hai, unique keys **sorted** order me (red-black tree, O(log n) operations). `m[key]` value deta hai, aur key na ho to **default value** (jaise 0) **daal deta hai**; sirf check karne ke liye `count`/`find` lagao.",
    ),
    syntax: "map<string, int> m; m[\"a\"]++;", ref: "container/map",
  },
  {
    id: "insert_erase", name: "insert / erase / count / find", match: /\.(insert|erase|count|find)\(/,
    def: t(
      "Associative-container lookups: `insert(x)` adds an element (ignored if the key already exists in a set/map), `erase(x)` removes it, `count(x)` returns how many copies exist (0 or 1 for set/map), and `find(x)` returns an iterator to it or `end()`.",
      "Associative container के operations: `insert(x)` element जोड़ता है (set/map में key पहले से हो तो ignore), `erase(x)` हटाता है, `count(x)` बताता है कितनी copies हैं (set/map में 0 या 1), और `find(x)` उसका iterator या `end()` देता है।",
      "Associative container ke operations: `insert(x)` element jodta hai (set/map me key pehle se ho to ignore), `erase(x)` hatata hai, `count(x)` batata hai kitni copies hain (set/map me 0 ya 1), aur `find(x)` uska iterator ya `end()` deta hai.",
    ),
    syntax: "if (s.count(x)) s.erase(x);", ref: "container/set/find",
  },
  {
    id: "list", name: "list", match: /\blist\s*</,
    def: t(
      "`std::list<T>` is a **doubly linked list**: O(1) insertion/removal anywhere given an iterator, but no random access (`l[i]` doesn't exist) — reaching the k-th element is O(k).",
      "`std::list<T>` एक **doubly linked list** है: iterator हो तो कहीं भी O(1) में जोड़ना/हटाना, पर random access नहीं (`l[i]` नहीं होता) — k-वें element तक पहुँचना O(k) है।",
      "`std::list<T>` ek **doubly linked list** hai: iterator ho to kahin bhi O(1) me jodna/hatana, par random access nahi (`l[i]` nahi hota) — k-th element tak pahunchna O(k) hai.",
    ),
    syntax: "list<int> L; L.push_front(1);", ref: "container/list",
  },

  // ───────── algorithms
  {
    id: "sort", name: "sort", match: /\b(stable_)?sort\s*\(/,
    def: t(
      "`std::sort(first, last)` (header `<algorithm>`) sorts the range in **ascending** order in O(n log n) (introsort). A third argument — a comparator such as `greater<int>()` or a lambda — defines a custom order; it must be a **strict weak ordering** (return false for equal elements). `stable_sort` also keeps equal elements in their original order.",
      "`std::sort(first, last)` (header `<algorithm>`) range को **बढ़ते** क्रम में O(n log n) में sort करता है (introsort)। तीसरा argument — comparator जैसे `greater<int>()` या lambda — अपना क्रम तय करता है; ये **strict weak ordering** होना चाहिए (बराबर elements के लिए false)। `stable_sort` बराबर elements का पुराना क्रम भी बनाए रखता है।",
      "`std::sort(first, last)` (header `<algorithm>`) range ko **ascending** order me O(n log n) me sort karta hai (introsort). Teesra argument — comparator jaise `greater<int>()` ya lambda — custom order decide karta hai; ye **strict weak ordering** hona chahiye (barabar elements ke liye false). `stable_sort` barabar elements ka purana order bhi rakhta hai.",
    ),
    syntax: "sort(v.begin(), v.end(), greater<int>());", ref: "algorithm/sort",
  },
  {
    id: "greater", name: "greater<T>", match: /\bgreater\s*</,
    def: t(
      "`std::greater<T>` is a **function object** whose call `greater<T>()(a, b)` returns `a > b`. Passed as a comparator, it reverses the default ascending order (descending `sort`, min-heap `priority_queue`, descending `set`).",
      "`std::greater<T>` एक **function object** है जिसका call `greater<T>()(a, b)`, `a > b` देता है। Comparator के रूप में देने पर default बढ़ता क्रम उल्टा हो जाता है (descending `sort`, min-heap `priority_queue`, descending `set`)।",
      "`std::greater<T>` ek **function object** hai jiska call `greater<T>()(a, b)`, `a > b` deta hai. Comparator ke roop me dene pe default ascending order ulta ho jaata hai (descending `sort`, min-heap `priority_queue`, descending `set`).",
    ),
    syntax: "sort(v.begin(), v.end(), greater<int>());", ref: "utility/functional/greater",
  },
  {
    id: "reverse", name: "reverse", match: /\breverse\s*\(/,
    def: t(
      "`std::reverse(first, last)` reverses the order of elements in the range in place, in O(n).",
      "`std::reverse(first, last)` range के elements का क्रम उसी जगह उल्टा कर देता है, O(n) में।",
      "`std::reverse(first, last)` range ke elements ka order usi jagah ulta kar deta hai, O(n) me.",
    ),
    syntax: "reverse(v.begin(), v.end());", ref: "algorithm/reverse",
  },
  {
    id: "minmax", name: "max_element / min_element / max / min", match: /\b(max_element|min_element|minmax_element)\s*\(|\b(max|min)\s*\(/,
    def: t(
      "`max(a, b)` / `min(a, b)` return the larger/smaller of two values. `max_element(first, last)` and `min_element(first, last)` scan a range in O(n) and return an **iterator** to the largest/smallest element — dereference it with `*` to get the value.",
      "`max(a, b)` / `min(a, b)` दो values में बड़ी/छोटी देते हैं। `max_element(first, last)` और `min_element(first, last)` range को O(n) में देखकर सबसे बड़े/छोटे element का **iterator** देते हैं — value के लिए `*` लगाओ।",
      "`max(a, b)` / `min(a, b)` do values me badi/chhoti dete hain. `max_element(first, last)` aur `min_element(first, last)` range ko O(n) me dekh ke sabse bade/chhote element ka **iterator** dete hain — value ke liye `*` lagao.",
    ),
    syntax: "int big = *max_element(v.begin(), v.end());", ref: "algorithm/max_element",
  },
  {
    id: "accumulate", name: "accumulate", match: /\baccumulate\s*\(/,
    def: t(
      "`std::accumulate(first, last, init)` (header `<numeric>`) returns `init` plus every element of the range. The **type of `init`** decides the type of the sum, so use `0LL` for large totals and `0.0` for decimals.",
      "`std::accumulate(first, last, init)` (header `<numeric>`) `init` में range के सारे elements जोड़कर देता है। Sum का type **`init` का type** तय करता है, इसलिए बड़े total के लिए `0LL` और दशमलव के लिए `0.0` लिखो।",
      "`std::accumulate(first, last, init)` (header `<numeric>`) `init` me range ke saare elements jod ke deta hai. Sum ka type **`init` ka type** decide karta hai, isliye bade total ke liye `0LL` aur decimal ke liye `0.0` likho.",
    ),
    syntax: "long long s = accumulate(v.begin(), v.end(), 0LL);", ref: "algorithm/accumulate",
  },
  {
    id: "count_find", name: "count / count_if / find", match: /\b(count|count_if|find|find_if)\s*\(\s*\w+\.begin/,
    def: t(
      "`count(first, last, x)` returns how many elements equal `x`; `count_if(first, last, pred)` counts elements where `pred` is true; `find(first, last, x)` returns an iterator to the first match or `last` if none. All O(n).",
      "`count(first, last, x)` बताता है कितने elements `x` के बराबर हैं; `count_if(first, last, pred)` वो elements गिनता है जहाँ `pred` true हो; `find(first, last, x)` पहले मिलने वाले का iterator देता है, न मिले तो `last`। सब O(n)।",
      "`count(first, last, x)` batata hai kitne elements `x` ke barabar hain; `count_if(first, last, pred)` wo elements ginta hai jahan `pred` true ho; `find(first, last, x)` pehle milne wale ka iterator deta hai, na mile to `last`. Sab O(n).",
    ),
    syntax: "int c = count(v.begin(), v.end(), 7);", ref: "algorithm/count",
  },
  {
    id: "swap", name: "swap", match: /\bswap\s*\(/,
    def: t(
      "`std::swap(a, b)` exchanges the values of two objects. For containers it is O(1) because it just swaps their internal pointers.",
      "`std::swap(a, b)` दो objects की values की अदला-बदली करता है। Containers के लिए ये O(1) है क्योंकि सिर्फ़ अंदर के pointers बदलते हैं।",
      "`std::swap(a, b)` do objects ki values ki adla-badli karta hai. Containers ke liye ye O(1) hai kyunki sirf andar ke pointers badalte hain.",
    ),
    syntax: "swap(a, b);", ref: "algorithm/swap",
  },

  // ───────── OOP
  {
    id: "struct", name: "struct", match: /\bstruct\s+\w/,
    def: t(
      "A **struct** is a user-defined type that groups related **data members** (and optionally functions) under one name. It is the same as a `class` except that members are **public by default**. Members are accessed with `.` (or `->` through a pointer).",
      "**Struct** एक user-defined type है जो संबंधित **data members** (और चाहें तो functions) को एक नाम के नीचे रखता है। ये `class` जैसा ही है, बस members **default में public** होते हैं। Members को `.` से (pointer हो तो `->` से) access करते हैं।",
      "**Struct** ek user-defined type hai jo related **data members** (aur chahein to functions) ko ek naam ke neeche rakhta hai. Ye `class` jaisa hi hai, bas members **default me public** hote hain. Members ko `.` se (pointer ho to `->` se) access karte hain.",
    ),
    syntax: "struct Student { string name; int roll; };", ref: "language/class",
  },
  {
    id: "class", name: "class / object", match: /\bclass\s+\w/,
    def: t(
      "A **class** is a user-defined type that bundles **data members** and **member functions** (methods). An **object** is an instance of a class. Members are **private by default**; access is controlled with `public`, `private`, `protected` (**encapsulation**).",
      "**Class** एक user-defined type है जो **data members** और **member functions** (methods) को साथ रखता है। **Object** class का एक instance है। Members **default में private** होते हैं; access `public`, `private`, `protected` से तय होता है (**encapsulation**)।",
      "**Class** ek user-defined type hai jo **data members** aur **member functions** (methods) ko saath rakhta hai. **Object** class ka ek instance hai. Members **default me private** hote hain; access `public`, `private`, `protected` se decide hota hai (**encapsulation**).",
    ),
    syntax: "class Car { public: string brand; void honk(); };", ref: "language/classes",
  },
  {
    id: "access", name: "public / private / protected", match: /\b(public|private|protected)\s*:/,
    def: t(
      "**Access specifiers**. `public` members are accessible from anywhere; `private` members only from the class's own member functions (and friends); `protected` members also from derived classes.",
      "**Access specifiers**। `public` members कहीं से भी access हो सकते हैं; `private` सिर्फ़ उसी class के member functions (और friends) से; `protected` derived classes से भी।",
      "**Access specifiers**. `public` members kahin se bhi access ho sakte hain; `private` sirf usi class ke member functions (aur friends) se; `protected` derived classes se bhi.",
    ),
    syntax: "class A { public: ...; private: ...; };", ref: "language/access",
  },
  {
    id: "constructor", name: "constructor / destructor", match: /^\s*~?[A-Z]\w*\s*\([^;]*\)\s*(:|\{)/m,
    def: t(
      "A **constructor** is a special member function with the class's name and no return type; it runs automatically when an object is created, to initialize it (often with a **member initializer list** `: x(a), y(b)`). A **destructor** `~ClassName()` runs automatically when the object is destroyed.",
      "**Constructor** class के नाम वाला खास member function है जिसका कोई return type नहीं; object बनते ही ये अपने-आप चलता है और उसे initialize करता है (अक्सर **member initializer list** `: x(a), y(b)` से)। **Destructor** `~ClassName()` object खत्म होने पर अपने-आप चलता है।",
      "**Constructor** class ke naam wala special member function hai jiska koi return type nahi; object bante hi ye apne aap chalta hai aur use initialize karta hai (aksar **member initializer list** `: x(a), y(b)` se). **Destructor** `~ClassName()` object khatam hone pe apne aap chalta hai.",
    ),
    syntax: "Point(int a, int b) : x(a), y(b) {}\n~Point() {}", ref: "language/constructor",
  },
  {
    id: "inheritance", name: "inheritance", match: /\b(class|struct)\s+\w+\s*:\s*(public|private|protected)/,
    def: t(
      "**Inheritance**: `class Derived : public Base` makes `Derived` get all members of `Base` and add its own (an **is-a** relationship). The base-class constructor runs before the derived one.",
      "**Inheritance**: `class Derived : public Base` से `Derived` को `Base` के सारे members मिलते हैं और वो अपने भी जोड़ता है (**is-a** रिश्ता)। Base class का constructor derived वाले से पहले चलता है।",
      "**Inheritance**: `class Derived : public Base` se `Derived` ko `Base` ke saare members milte hain aur wo apne bhi jodta hai (**is-a** rishta). Base class ka constructor derived wale se pehle chalta hai.",
    ),
    syntax: "class Dog : public Animal { ... };", ref: "language/derived_class",
  },
  {
    id: "virtual", name: "virtual / override", match: /\bvirtual\b|\boverride\b/,
    def: t(
      "A **virtual function** is resolved at **run time** based on the object's real (dynamic) type, enabling **polymorphism** through base-class pointers/references. `override` asks the compiler to check that a function really overrides a base virtual function. `= 0` makes it **pure virtual** (abstract class).",
      "**Virtual function** का फ़ैसला **run time** पर object के असली (dynamic) type से होता है, जिससे base-class pointers/references के ज़रिए **polymorphism** मिलता है। `override` compiler से जाँच करवाता है कि function सच में base का virtual function override कर रहा है। `= 0` उसे **pure virtual** (abstract class) बनाता है।",
      "**Virtual function** ka faisla **run time** pe object ke asli (dynamic) type se hota hai, jisse base-class pointers/references ke zariye **polymorphism** milta hai. `override` compiler se check karwata hai ki function sach me base ka virtual function override kar raha hai. `= 0` use **pure virtual** (abstract class) banata hai.",
    ),
    syntax: "virtual void speak();\nvoid speak() override;", ref: "language/virtual",
  },
  {
    id: "exception", name: "try / catch / throw", match: /\btry\b|\bcatch\b|\bthrow\b/,
    def: t(
      "**Exception handling**. `throw` raises an exception object; control leaves the current code and jumps to the nearest matching `catch` handler of an enclosing `try` block. Standard exceptions derive from `std::exception` and give a message via `what()`.",
      "**Exception handling**। `throw` एक exception object फेंकता है; control मौजूदा code छोड़कर सबसे पास वाले `try` block के मिलते-जुलते `catch` handler पर कूदता है। Standard exceptions `std::exception` से बने होते हैं और `what()` से message देते हैं।",
      "**Exception handling**. `throw` ek exception object phenkta hai; control current code chhod ke sabse paas wale `try` block ke matching `catch` handler pe koodta hai. Standard exceptions `std::exception` se bane hote hain aur `what()` se message dete hain.",
    ),
    syntax: "try { throw runtime_error(\"x\"); } catch (const exception &e) { e.what(); }", ref: "language/exceptions",
  },
  {
    id: "smartptr", name: "unique_ptr / shared_ptr", match: /\b(unique_ptr|shared_ptr|make_unique|make_shared)\b/,
    def: t(
      "**Smart pointers** (header `<memory>`) own heap objects and delete them automatically (**RAII**). `unique_ptr` has exactly one owner and cannot be copied; `shared_ptr` uses reference counting and deletes the object when the last owner goes away.",
      "**Smart pointers** (header `<memory>`) heap objects के मालिक होते हैं और उन्हें अपने-आप delete करते हैं (**RAII**)। `unique_ptr` का सिर्फ़ एक मालिक होता है और copy नहीं होता; `shared_ptr` reference counting से चलता है और आखिरी मालिक जाते ही object delete करता है।",
      "**Smart pointers** (header `<memory>`) heap objects ke owner hote hain aur unhe apne aap delete karte hain (**RAII**). `unique_ptr` ka sirf ek owner hota hai aur copy nahi hota; `shared_ptr` reference counting se chalta hai aur last owner jaate hi object delete karta hai.",
    ),
    syntax: "auto p = make_unique<Robot>();", ref: "memory/unique_ptr",
  },
];

const byId = new Map(GLOSSARY.map((g) => [g.id, g]));
export const getTerm = (id: string) => byId.get(id);
export const refUrl = (g: Term) => (g.ref ? CPPREF + g.ref : undefined);

/** All glossary terms that appear in a piece of code, in glossary order. */
export function findTerms(code: string, limit = 99): Term[] {
  if (!code.trim()) return [];
  const found = GLOSSARY.filter((g) => g.match.test(code));
  // keep the more specific entry when both match
  const ids = new Set(found.map((g) => g.id));
  const drop = new Set<string>();
  if (ids.has("vector2d")) drop.add("vector");
  if (ids.has("rangefor")) drop.add("for");
  if (ids.has("priority_queue")) drop.add("queue");
  if (ids.has("unordered") || ids.has("multiset")) {
    drop.add("set");
    drop.add("map");
  }
  return found.filter((g) => !drop.has(g.id)).slice(0, limit);
}

/** Terms used inside `code spans` of lesson text. */
export function termsInText(text: string, limit = 99): Term[] {
  const spans = [...text.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  return findTerms(spans.join("\n"), limit);
}
