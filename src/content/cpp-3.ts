import { t, type Chapter } from "./types";

export const cppPart3: Chapter[] = [
  // ───────────────────────── 11
  {
    slug: "arrays",
    emoji: "🚃",
    title: t("Arrays", "ऐरे (Arrays)", "Arrays"),
    intro: t(
      "Need to store 50 students' marks? Don't make 50 variables! An **array** is a row of boxes under one name.",
      "50 बच्चों के नंबर रखने हैं? 50 वेरिएबल मत बनाओ! **ऐरे** एक नाम के नीचे डिब्बों की एक लाइन है।",
      "50 students ke marks rakhne hain? 50 variables mat banao! **Array** ek naam ke neeche dabbon ki ek line hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A train 🚃🚃🚃 has many coaches joined together, each with a number: coach 0, coach 1, coach 2… An array is a train of boxes, and each box has a number called an **index**.",
          "ट्रेन 🚃🚃🚃 में कई डिब्बे जुड़े होते हैं, हर एक का नंबर होता है: डिब्बा 0, डिब्बा 1, डिब्बा 2… ऐरे भी डिब्बों की ट्रेन है, और हर डिब्बे के नंबर को **इंडेक्स** कहते हैं।",
          "Train 🚃🚃🚃 me kai dabbe jude hote hain, har ek ka number hota hai: dabba 0, dabba 1, dabba 2… Array bhi dabbon ki train hai, aur har dabbe ke number ko **index** kehte hain.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int marks[5] = {90, 75, 88, 60, 95};

    cout << marks[0] << endl;   // 90  (first box)
    cout << marks[4] << endl;   // 95  (last box)

    marks[1] = 80;              // change box 1
    cout << marks[1] << endl;   // 80
    return 0;
}`,
      },
      {
        type: "warn",
        body: t(
          "Counting starts from **0**, not 1! An array of size 5 has indexes 0, 1, 2, 3, 4. `marks[5]` does not exist — using it is a bug.",
          "गिनती **0** से शुरू होती है, 1 से नहीं! साइज़ 5 वाले ऐरे के इंडेक्स 0, 1, 2, 3, 4 हैं। `marks[5]` होता ही नहीं — उसे इस्तेमाल करना बग है।",
          "Ginti **0** se shuru hoti hai, 1 se nahi! Size 5 wale array ke index 0, 1, 2, 3, 4 hain. `marks[5]` hota hi nahi — use use karna bug hai.",
        ),
      },
      { type: "heading", body: t("Arrays + loops = best friends", "ऐरे + लूप = पक्के दोस्त", "Arrays + loops = best friends") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;                 // e.g. 5
    int a[100];
    for (int i = 0; i < n; i++) cin >> a[i];   // e.g. 4 8 1 9 3

    int sum = 0, biggest = a[0];
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > biggest) biggest = a[i];
    }
    cout << "Sum: " << sum << endl;
    cout << "Biggest: " << biggest << endl;
    return 0;
}`,
        caption: t("Try with input: `5` then `4 8 1 9 3`", "इनपुट से आज़माओ: `5` फिर `4 8 1 9 3`", "Is input se try karo: `5` phir `4 8 1 9 3`"),
      },
      { type: "heading", body: t("2D arrays (tables)", "2D ऐरे (टेबल)", "2D arrays (tables)") },
      {
        type: "text",
        body: t(
          "A 2D array is like a chessboard or an Excel sheet — rows and columns. `grid[row][col]`.",
          "2D ऐरे शतरंज के बोर्ड या Excel शीट जैसा है — पंक्तियाँ और कॉलम। `grid[row][col]`।",
          "2D array chess board ya Excel sheet jaisa hai — rows aur columns. `grid[row][col]`.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int grid[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) cout << grid[r][c] << " ";
        cout << endl;
    }
    return 0;
}`,
      },
    ],
    practice: [
      {
        q: t("`int a[4] = {5, 10, 15, 20};` What is `a[2]`?", "`int a[4] = {5, 10, 15, 20};` तो `a[2]` क्या है?", "`int a[4] = {5, 10, 15, 20};` to `a[2]` kya hai?"),
        options: [t("10", "10", "10"), t("15", "15", "15"), t("20", "20", "20"), t("5", "5", "5")],
        answer: 1,
        why: t("Index 0 → 5, 1 → 10, 2 → 15.", "इंडेक्स 0 → 5, 1 → 10, 2 → 15।", "Index 0 → 5, 1 → 10, 2 → 15."),
      },
      {
        q: t("Last index of an array with 10 elements is…", "10 चीज़ों वाले ऐरे का आखिरी इंडेक्स…", "10 elements wale array ka last index…"),
        options: [t("10", "10", "10"), t("9", "9", "9"), t("11", "11", "11"), t("1", "1", "1")],
        answer: 1,
        why: t("Starts at 0, so the last is size − 1 = 9.", "0 से शुरू होता है, तो आखिरी = साइज़ − 1 = 9।", "0 se shuru hota hai, to last = size − 1 = 9."),
      },
    ],
    tryIt: {
      prompt: t("This prints an array in reverse. Change the numbers and run.", "ये ऐरे को उल्टा छापता है। नंबर बदलो और चलाओ।", "Ye array ko ulta print karta hai. Numbers badlo aur run karo."),
      code: `#include <iostream>
using namespace std;

int main() {
    int a[6] = {1, 2, 3, 4, 5, 6};
    for (int i = 5; i >= 0; i--) cout << a[i] << " ";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Array average", "ऐरे का औसत", "Array ka average"),
        desc: t(
          "Read `n`, then n numbers. Print their sum and the smallest number on separate lines.\nInput: `5` / `7 3 9 2 8`\nOutput:\n`29`\n`2`",
          "`n` पढ़ो, फिर n नंबर। उनका जोड़ और सबसे छोटा नंबर अलग-अलग लाइन में छापो।\nइनपुट: `5` / `7 3 9 2 8`\nआउटपुट:\n`29`\n`2`",
          "`n` padho, phir n numbers. Unka sum aur sabse chhota number alag alag line me print karo.\nInput: `5` / `7 3 9 2 8`\nOutput:\n`29`\n`2`",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];

    return 0;
}`,
        input: "5\n7 3 9 2 8",
        expected: "29\n2",
        hint: t("Read with a loop. Start `smallest = a[0]` and update if `a[i] < smallest`.", "लूप से पढ़ो। `smallest = a[0]` से शुरू करो और अगर `a[i] < smallest` तो बदलो।", "Loop se padho. `smallest = a[0]` se shuru karo aur agar `a[i] < smallest` to update karo."),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];
    for (int i = 0; i < n; i++) cin >> a[i];
    int sum = 0, smallest = a[0];
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] < smallest) smallest = a[i];
    }
    cout << sum << endl << smallest;
    return 0;
}`,
      },
      {
        title: t("Reverse it", "उल्टा करो", "Ulta karo"),
        desc: t("Read `n` and n numbers. Print them in reverse order with spaces.\nInput: `4` / `10 20 30 40` → Output: `40 30 20 10`", "`n` और n नंबर पढ़ो। उन्हें उल्टे क्रम में स्पेस देकर छापो।\nइनपुट: `4` / `10 20 30 40` → आउटपुट: `40 30 20 10`", "`n` aur n numbers padho. Unhe ulte order me space deke print karo.\nInput: `4` / `10 20 30 40` → Output: `40 30 20 10`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];

    return 0;
}`,
        input: "4\n10 20 30 40",
        expected: "40 30 20 10",
        hint: t("Loop from `i = n - 1` down to `0`.", "`i = n - 1` से `0` तक नीचे की ओर लूप चलाओ।", "`i = n - 1` se `0` tak neeche ki taraf loop chalao."),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = n - 1; i >= 0; i--) cout << a[i] << " ";
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 12
  {
    slug: "strings",
    emoji: "🔤",
    title: t("Strings", "स्ट्रिंग (Strings)", "Strings"),
    intro: t(
      "A **string** is text — a chain of characters. Learn to join, measure, read letters and change strings.",
      "**स्ट्रिंग** मतलब टेक्स्ट — अक्षरों की एक माला। स्ट्रिंग जोड़ना, लंबाई नापना, अक्षर पढ़ना और बदलना सीखो।",
      "**String** matlab text — characters ki ek maala. Strings jodna, length naapna, letters padhna aur badalna seekho.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A string is like a necklace of beads 📿, each bead is a letter. \"HELLO\" has 5 beads: H-E-L-L-O, numbered 0 to 4 — just like an array!",
          "स्ट्रिंग मोतियों की माला 📿 जैसी है, हर मोती एक अक्षर है। \"HELLO\" में 5 मोती: H-E-L-L-O, नंबर 0 से 4 — बिल्कुल ऐरे जैसे!",
          "String motiyon ki maala 📿 jaisi hai, har moti ek letter hai. \"HELLO\" me 5 moti: H-E-L-L-O, number 0 se 4 — bilkul array jaise!",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "Virat";
    string last = "Kohli";
    string full = first + " " + last;     // join with +

    cout << full << endl;                 // Virat Kohli
    cout << full.length() << endl;        // 11 (space counts too)
    cout << full[0] << endl;              // V
    full[0] = 'B';
    cout << full << endl;                 // Birat Kohli
    return 0;
}`,
      },
      { type: "heading", body: t("Useful string tools", "काम के स्ट्रिंग टूल", "Kaam ke string tools") },
      {
        type: "text",
        body: t(
          "`s.length()` or `s.size()` → number of characters\n`s.substr(start, count)` → cut a piece\n`s.find(\"word\")` → position of word (or `string::npos` if not found)\n`s.push_back('x')` → add a char at the end\n`s.empty()` → true if no characters",
          "`s.length()` या `s.size()` → कितने अक्षर हैं\n`s.substr(start, count)` → एक टुकड़ा काटो\n`s.find(\"word\")` → शब्द कहाँ है (न मिले तो `string::npos`)\n`s.push_back('x')` → आखिर में एक अक्षर जोड़ो\n`s.empty()` → कोई अक्षर न हो तो true",
          "`s.length()` ya `s.size()` → kitne characters hain\n`s.substr(start, count)` → ek tukda kaato\n`s.find(\"word\")` → word kahan hai (na mile to `string::npos`)\n`s.push_back('x')` → end me ek char jodo\n`s.empty()` → koi char na ho to true",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "I love programming";
    cout << s.substr(2, 4) << endl;        // love
    cout << s.find("pro") << endl;         // 7

    // count vowels using a loop
    int vowels = 0;
    for (char c : s) {
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;
    }
    cout << "Vowels: " << vowels << endl;
    return 0;
}`,
        caption: t(
          "`for (char c : s)` is a **range-based for loop** — it visits every character one by one. Very handy!",
          "`for (char c : s)` एक **range-based for loop** है — हर अक्षर पर एक-एक करके जाता है। बहुत काम का!",
          "`for (char c : s)` ek **range-based for loop** hai — har character pe ek ek karke jaata hai. Bahut kaam ka!",
        ),
      },
      {
        type: "tip",
        body: t(
          "Characters are secretly numbers (ASCII). `'a'` is 97, `'b'` is 98… So `c - 'a'` tells the letter's position: for `'c'` it's 2. To make uppercase: `toupper(c)`.",
          "अक्षर असल में नंबर होते हैं (ASCII)। `'a'` = 97, `'b'` = 98… तो `c - 'a'` अक्षर की जगह बताता है: `'c'` के लिए 2। बड़ा अक्षर बनाने के लिए: `toupper(c)`।",
          "Characters asal me numbers hote hain (ASCII). `'a'` = 97, `'b'` = 98… To `c - 'a'` letter ki position batata hai: `'c'` ke liye 2. Capital banane ke liye: `toupper(c)`.",
        ),
      },
    ],
    practice: [
      {
        q: t("`string s = \"Cat\";` What is `s.length()`?", "`string s = \"Cat\";` तो `s.length()` क्या है?", "`string s = \"Cat\";` to `s.length()` kya hai?"),
        options: [t("2", "2", "2"), t("3", "3", "3"), t("4", "4", "4"), t("1", "1", "1")],
        answer: 1,
        why: t("C-a-t → 3 characters.", "C-a-t → 3 अक्षर।", "C-a-t → 3 characters."),
      },
      {
        q: t("`\"Hi\" + string(\"!\")` gives…", "`\"Hi\" + string(\"!\")` से क्या मिलेगा?", "`\"Hi\" + string(\"!\")` se kya milega?"),
        options: [t("`Hi!`", "`Hi!`", "`Hi!`"), t("`Hi !`", "`Hi !`", "`Hi !`"), t("Error", "एरर", "Error"), t("`!Hi`", "`!Hi`", "`!Hi`")],
        answer: 0,
        why: t("`+` joins strings exactly, with no extra space.", "`+` स्ट्रिंग को बिना एक्स्ट्रा स्पेस के जोड़ता है।", "`+` strings ko bina extra space ke jodta hai."),
      },
      {
        q: t("`string s = \"Mango\";` What is `s[s.length() - 1]`?", "`string s = \"Mango\";` तो `s[s.length() - 1]` क्या है?", "`string s = \"Mango\";` to `s[s.length() - 1]` kya hai?"),
        options: [t("M", "M", "M"), t("g", "g", "g"), t("o", "o", "o"), t("Error", "एरर", "Error")],
        answer: 2,
        why: t("Length is 5, index 4 is the last letter 'o'.", "लंबाई 5 है, इंडेक्स 4 आखिरी अक्षर 'o' है।", "Length 5 hai, index 4 last letter 'o' hai."),
      },
    ],
    tryIt: {
      prompt: t("Type a word. The program checks if it's a palindrome (same forwards and backwards) like `madam` or `racecar`.", "कोई शब्द लिखो। प्रोग्राम जाँचेगा कि वो पैलिंड्रोम है (आगे-पीछे से एक जैसा) जैसे `madam` या `racecar`।", "Koi word likho. Program check karega ki wo palindrome hai (aage-peeche se ek jaisa) jaise `madam` ya `racecar`."),
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    string rev = "";
    for (int i = s.length() - 1; i >= 0; i--) rev += s[i];
    if (rev == s) cout << s << " is a palindrome ✅";
    else cout << s << " is not a palindrome ❌";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Reverse a word", "शब्द उल्टा करो", "Word ulta karo"),
        desc: t("Read a word and print it reversed.\nInput: `coding` → Output: `gnidoc`", "एक शब्द पढ़ो और उल्टा छापो।\nइनपुट: `coding` → आउटपुट: `gnidoc`", "Ek word padho aur ulta print karo.\nInput: `coding` → Output: `gnidoc`"),
        starter: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    return 0;
}`,
        input: "coding",
        expected: "gnidoc",
        hint: t("Loop `i` from `s.length() - 1` down to 0 and print `s[i]`.", "`i` को `s.length() - 1` से 0 तक चलाओ और `s[i]` छापो।", "`i` ko `s.length() - 1` se 0 tak chalao aur `s[i]` print karo."),
        solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    for (int i = (int)s.length() - 1; i >= 0; i--) cout << s[i];
    return 0;
}`,
      },
      {
        title: t("Count the letter", "अक्षर गिनो", "Letter gino"),
        desc: t("Read a word and a character. Print how many times the character appears.\nInput: `banana a` → Output: `3`", "एक शब्द और एक अक्षर पढ़ो। छापो कि वो अक्षर कितनी बार आया।\nइनपुट: `banana a` → आउटपुट: `3`", "Ek word aur ek character padho. Print karo ki wo character kitni baar aaya.\nInput: `banana a` → Output: `3`"),
        starter: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    char ch;
    cin >> s >> ch;

    return 0;
}`,
        input: "banana a",
        expected: "3",
        hint: t("`for (char c : s) if (c == ch) count++;`", "`for (char c : s) if (c == ch) count++;`", "`for (char c : s) if (c == ch) count++;`"),
        solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    char ch;
    cin >> s >> ch;
    int count = 0;
    for (char c : s) if (c == ch) count++;
    cout << count;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 13
  {
    slug: "pointers",
    emoji: "📍",
    title: t("Pointers & References", "पॉइंटर और रेफ़रेंस", "Pointers aur References"),
    intro: t(
      "Every box in memory has an **address**, like every house has an address. A **pointer** is a variable that stores an address.",
      "मेमोरी के हर डिब्बे का एक **पता (address)** होता है, जैसे हर घर का पता होता है। **पॉइंटर** एक वेरिएबल है जो पता रखता है।",
      "Memory ke har dabbe ka ek **address** hota hai, jaise har ghar ka address hota hai. **Pointer** ek variable hai jo address store karta hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your friend lives in house no. 42 🏠. Writing \"House 42\" on a paper doesn't give you the friend — it tells you **where** to find them. A pointer is that paper with the address.",
          "तुम्हारा दोस्त मकान नंबर 42 🏠 में रहता है। कागज़ पर \"मकान 42\" लिखने से दोस्त नहीं मिल जाता — बस पता चलता है कि वो **कहाँ** मिलेगा। पॉइंटर वही पते वाला कागज़ है।",
          "Tumhara dost makaan number 42 🏠 me rehta hai. Kaagaz pe \"Makaan 42\" likhne se dost nahi mil jaata — bas pata chalta hai ki wo **kahan** milega. Pointer wahi address wala kaagaz hai.",
        ),
      },
      {
        type: "text",
        body: t(
          "Two magic symbols:\n`&x` → \"address of x\" (where does x live?)\n`*p` → \"value at address p\" (go to the house and see who's inside)\nTo make a pointer: `int *p = &x;`",
          "दो जादुई चिन्ह:\n`&x` → \"x का पता\" (x कहाँ रहता है?)\n`*p` → \"पते p पर रखी वैल्यू\" (घर जाकर देखो अंदर कौन है)\nपॉइंटर बनाने के लिए: `int *p = &x;`",
          "Do magic symbols:\n`&x` → \"x ka address\" (x kahan rehta hai?)\n`*p` → \"address p pe rakhi value\" (ghar jaake dekho andar kaun hai)\nPointer banane ke liye: `int *p = &x;`",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 25;
    int *p = &x;          // p stores the address of x

    cout << "x = " << x << endl;
    cout << "address of x = " << p << endl;   // some hex like 0x7ffc...
    cout << "value at p = " << *p << endl;    // 25

    *p = 50;              // change x through the pointer
    cout << "x is now " << x << endl;         // 50
    return 0;
}`,
      },
      { type: "heading", body: t("References: a nickname", "रेफ़रेंस: एक दूसरा नाम", "References: ek nickname") },
      {
        type: "text",
        body: t(
          "A **reference** is just another name for the same box. If Rahul's nickname is \"Bittu\", calling Bittu or Rahul is the same person.",
          "**रेफ़रेंस** उसी डिब्बे का बस एक दूसरा नाम है। अगर राहुल का घर का नाम \"बिट्टू\" है, तो बिट्टू बुलाओ या राहुल — इंसान एक ही है।",
          "**Reference** usi dabbe ka bas ek doosra naam hai. Agar Rahul ka ghar ka naam \"Bittu\" hai, to Bittu bulao ya Rahul — insaan ek hi hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int rahul = 10;
    int &bittu = rahul;   // bittu is another name for rahul
    bittu = 99;
    cout << rahul << endl;   // 99
    return 0;
}`,
      },
      { type: "heading", body: t("Pointers and arrays", "पॉइंटर और ऐरे", "Pointers aur arrays") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int a[3] = {10, 20, 30};
    int *p = a;              // array name = address of first box
    cout << *p << endl;      // 10
    cout << *(p + 1) << endl;// 20 (next box)
    cout << *(p + 2) << endl;// 30
    return 0;
}`,
      },
      {
        type: "warn",
        body: t(
          "A pointer that points nowhere should be set to `nullptr`. Never use `*p` when p is `nullptr` — the program will crash!",
          "जो पॉइंटर कहीं नहीं पॉइंट करता उसे `nullptr` रखो। जब p `nullptr` हो तो `*p` कभी मत करो — प्रोग्राम क्रैश हो जाएगा!",
          "Jo pointer kahin point nahi karta use `nullptr` rakho. Jab p `nullptr` ho to `*p` kabhi mat karo — program crash ho jayega!",
        ),
      },
    ],
    practice: [
      {
        q: t("What does `&x` give?", "`&x` क्या देता है?", "`&x` kya deta hai?"),
        options: [t("Value of x", "x की वैल्यू", "x ki value"), t("Address of x", "x का पता", "x ka address"), t("x times 2", "x का दोगुना", "x ka double"), t("Deletes x", "x मिटाता है", "x mitata hai")],
        answer: 1,
        why: t("`&` = address of.", "`&` = का पता।", "`&` = ka address."),
      },
      {
        q: t("`int x = 7; int *p = &x;` What is `*p`?", "`int x = 7; int *p = &x;` तो `*p` क्या है?", "`int x = 7; int *p = &x;` to `*p` kya hai?"),
        options: [t("An address", "एक पता", "Ek address"), t("7", "7", "7"), t("0", "0", "0"), t("Error", "एरर", "Error")],
        answer: 1,
        why: t("`*p` goes to the address and reads the value: 7.", "`*p` पते पर जाकर वैल्यू पढ़ता है: 7।", "`*p` address pe jaake value padhta hai: 7."),
      },
      {
        q: t("A reference is…", "रेफ़रेंस क्या है?", "Reference kya hai?"),
        options: [t("A copy", "एक कॉपी", "Ek copy"), t("Another name for the same variable", "उसी वेरिएबल का दूसरा नाम", "Usi variable ka doosra naam"), t("A new empty box", "नया खाली डिब्बा", "Naya khaali dabba"), t("A loop", "एक लूप", "Ek loop")],
        answer: 1,
        why: t("Changing the reference changes the original.", "रेफ़रेंस बदलने से असली बदल जाता है।", "Reference badalne se asli badal jaata hai."),
      },
    ],
    tryIt: {
      prompt: t("This swaps two numbers using pointers. Read it slowly and run it.", "ये पॉइंटर से दो नंबर बदलता है। धीरे-धीरे पढ़ो और चलाओ।", "Ye pointers se do numbers swap karta hai. Dheere dheere padho aur run karo."),
      code: `#include <iostream>
using namespace std;

void swapNums(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 1, y = 2;
    swapNums(&x, &y);
    cout << "x=" << x << " y=" << y;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Change through a pointer", "पॉइंटर से बदलो", "Pointer se badlo"),
        desc: t("Read `n`. Using **only the pointer `p`**, make n three times bigger, then print n.\nInput: `7` → Output: `21`", "`n` पढ़ो। **सिर्फ़ पॉइंटर `p`** से n को तीन गुना करो, फिर n छापो।\nइनपुट: `7` → आउटपुट: `21`", "`n` padho. **Sirf pointer `p`** se n ko teen guna karo, phir n print karo.\nInput: `7` → Output: `21`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int *p = &n;
    // use *p to make n three times bigger

    cout << n;
    return 0;
}`,
        input: "7",
        expected: "21",
        hint: t("`*p = *p * 3;` or `*p *= 3;`", "`*p = *p * 3;` या `*p *= 3;`", "`*p = *p * 3;` ya `*p *= 3;`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int *p = &n;
    *p *= 3;
    cout << n;
    return 0;
}`,
      },
      {
        title: t("Swap with references", "रेफ़रेंस से अदला-बदली", "References se swap"),
        desc: t("Complete `mySwap(int &a, int &b)` so it swaps. Input: `5 9` → Output: `9 5`", "`mySwap(int &a, int &b)` पूरा करो ताकि वो बदल दे। इनपुट: `5 9` → आउटपुट: `9 5`", "`mySwap(int &a, int &b)` complete karo taaki wo swap kare. Input: `5 9` → Output: `9 5`"),
        starter: `#include <iostream>
using namespace std;

void mySwap(int &a, int &b) {

}

int main() {
    int x, y;
    cin >> x >> y;
    mySwap(x, y);
    cout << x << " " << y;
    return 0;
}`,
        input: "5 9",
        expected: "9 5",
        hint: t("`int t = a; a = b; b = t;`", "`int t = a; a = b; b = t;`", "`int t = a; a = b; b = t;`"),
        solution: `#include <iostream>
using namespace std;

void mySwap(int &a, int &b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    int x, y;
    cin >> x >> y;
    mySwap(x, y);
    cout << x << " " << y;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 14
  {
    slug: "structs",
    emoji: "🗂️",
    title: t("Structs", "स्ट्रक्ट (Structs)", "Structs"),
    intro: t(
      "A **struct** groups different pieces of information about one thing — like a student's name, roll number and marks — into one package.",
      "**स्ट्रक्ट** किसी एक चीज़ की अलग-अलग जानकारियों को — जैसे बच्चे का नाम, रोल नंबर और नंबर — एक पैकेट में रखता है।",
      "**Struct** kisi ek cheez ki alag alag jaankariyon ko — jaise student ka naam, roll number aur marks — ek packet me rakhta hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your school ID card 🪪 has: name, class, roll no, blood group — all on one card. A struct is that card design. Each student gets their own card with their own details.",
          "तुम्हारे स्कूल ID कार्ड 🪪 पर होता है: नाम, क्लास, रोल नंबर, ब्लड ग्रुप — सब एक कार्ड पर। स्ट्रक्ट उस कार्ड का डिज़ाइन है। हर बच्चे का अपना कार्ड, अपनी जानकारी के साथ।",
          "Tumhare school ID card 🪪 pe hota hai: naam, class, roll no, blood group — sab ek card pe. Struct us card ka design hai. Har student ka apna card, apni details ke saath.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

struct Student {
    string name;
    int roll;
    double marks;
};

int main() {
    Student s1;
    s1.name = "Isha";
    s1.roll = 7;
    s1.marks = 91.5;

    Student s2 = {"Arjun", 12, 84.0};

    cout << s1.name << " (Roll " << s1.roll << "): " << s1.marks << endl;
    cout << s2.name << " (Roll " << s2.roll << "): " << s2.marks << endl;
    return 0;
}`,
        caption: t("Use the dot `.` to reach inside: `s1.name`, `s1.roll`.", "अंदर की चीज़ तक पहुँचने के लिए डॉट `.` लगाओ: `s1.name`, `s1.roll`।", "Andar ki cheez tak pahunchne ke liye dot `.` lagao: `s1.name`, `s1.roll`."),
      },
      { type: "heading", body: t("Array of structs", "स्ट्रक्ट का ऐरे", "Structs ka array") },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

struct Player {
    string name;
    int runs;
};

int main() {
    Player team[3] = {{"Rohit", 45}, {"Shubman", 78}, {"Surya", 62}};
    Player best = team[0];
    for (int i = 1; i < 3; i++) {
        if (team[i].runs > best.runs) best = team[i];
    }
    cout << "Top scorer: " << best.name << " with " << best.runs << endl;
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "With a pointer to a struct, use the arrow `->` instead of the dot: `p->name`. You'll use this a lot in Linked Lists!",
          "स्ट्रक्ट के पॉइंटर के साथ डॉट की जगह तीर `->` लगाओ: `p->name`। Linked List में ये बहुत काम आएगा!",
          "Struct ke pointer ke saath dot ki jagah arrow `->` lagao: `p->name`. Linked List me ye bahut kaam aayega!",
        ),
      },
    ],
    practice: [
      {
        q: t("How do you get the `age` of struct variable `p`?", "स्ट्रक्ट वेरिएबल `p` की `age` कैसे लेंगे?", "Struct variable `p` ki `age` kaise lenge?"),
        options: [t("`p[age]`", "`p[age]`", "`p[age]`"), t("`p.age`", "`p.age`", "`p.age`"), t("`age.p`", "`age.p`", "`age.p`"), t("`p:age`", "`p:age`", "`p:age`")],
        answer: 1,
        why: t("The dot reaches inside the struct.", "डॉट स्ट्रक्ट के अंदर पहुँचता है।", "Dot struct ke andar pahunchta hai."),
      },
      {
        q: t("If `ptr` is a pointer to a struct, we write…", "अगर `ptr` स्ट्रक्ट का पॉइंटर है, तो हम लिखते हैं…", "Agar `ptr` struct ka pointer hai, to hum likhte hain…"),
        options: [t("`ptr.name`", "`ptr.name`", "`ptr.name`"), t("`ptr->name`", "`ptr->name`", "`ptr->name`"), t("`ptr=>name`", "`ptr=>name`", "`ptr=>name`"), t("`*name`", "`*name`", "`*name`")],
        answer: 1,
        why: t("Pointers use the arrow `->`.", "पॉइंटर के साथ तीर `->` लगता है।", "Pointers ke saath arrow `->` lagta hai."),
      },
    ],
    tryIt: {
      prompt: t("Add a new field `city` to the struct and print it too.", "स्ट्रक्ट में नया फ़ील्ड `city` जोड़ो और उसे भी छापो।", "Struct me naya field `city` jodo aur use bhi print karo."),
      code: `#include <iostream>
using namespace std;

struct Book {
    string title;
    int pages;
};

int main() {
    Book b = {"Panchatantra", 120};
    cout << b.title << " has " << b.pages << " pages" << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Rectangle struct", "आयत स्ट्रक्ट", "Rectangle struct"),
        desc: t(
          "Make `struct Rect { int w, h; };`. Read w and h, then print area and perimeter on separate lines.\nInput: `4 6`\nOutput:\n`24`\n`20`",
          "`struct Rect { int w, h; };` बनाओ। w और h पढ़ो, फिर क्षेत्रफल और परिमाप अलग लाइन में छापो।\nइनपुट: `4 6`\nआउटपुट:\n`24`\n`20`",
          "`struct Rect { int w, h; };` banao. w aur h padho, phir area aur perimeter alag line me print karo.\nInput: `4 6`\nOutput:\n`24`\n`20`",
        ),
        starter: `#include <iostream>
using namespace std;

// make struct Rect here

int main() {

    return 0;
}`,
        input: "4 6",
        expected: "24\n20",
        hint: t("Area = w*h, perimeter = 2*(w+h). Read with `cin >> r.w >> r.h;`", "क्षेत्रफल = w*h, परिमाप = 2*(w+h)। `cin >> r.w >> r.h;` से पढ़ो।", "Area = w*h, perimeter = 2*(w+h). `cin >> r.w >> r.h;` se padho."),
        solution: `#include <iostream>
using namespace std;

struct Rect {
    int w, h;
};

int main() {
    Rect r;
    cin >> r.w >> r.h;
    cout << r.w * r.h << endl;
    cout << 2 * (r.w + r.h) << endl;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 15
  {
    slug: "classes-objects",
    emoji: "🏭",
    title: t("Classes & Objects (OOP)", "क्लास और ऑब्जेक्ट (OOP)", "Classes aur Objects (OOP)"),
    intro: t(
      "**Object Oriented Programming** — build programs like real-world things. A **class** is a blueprint, an **object** is the real thing made from it.",
      "**ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग** — असली दुनिया की चीज़ों की तरह प्रोग्राम बनाओ। **क्लास** एक नक्शा है, **ऑब्जेक्ट** उस नक्शे से बनी असली चीज़।",
      "**Object Oriented Programming** — asli duniya ki cheezon ki tarah program banao. **Class** ek blueprint (naksha) hai, **object** us naksha se bani asli cheez.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A cookie cutter 🍪 is the **class**. Every cookie you cut is an **object**. All cookies have the same shape, but one can have chocolate chips and another can have sprinkles.",
          "कुकी काटने वाला साँचा 🍪 **क्लास** है। हर कुकी जो तुम काटते हो वो एक **ऑब्जेक्ट** है। सबका आकार एक जैसा, पर एक पर चॉकलेट चिप्स और दूसरी पर रंगीन दाने हो सकते हैं।",
          "Cookie kaatne wala saancha 🍪 **class** hai. Har cookie jo tum kaatte ho wo ek **object** hai. Sabka shape ek jaisa, par ek pe chocolate chips aur doosri pe sprinkles ho sakte hain.",
        ),
      },
      {
        type: "text",
        body: t(
          "A class has two kinds of things:\n**Data** (what it has) → like `name`, `speed`\n**Functions/Methods** (what it can do) → like `drive()`, `honk()`",
          "क्लास में दो तरह की चीज़ें होती हैं:\n**डेटा** (उसके पास क्या है) → जैसे `name`, `speed`\n**फ़ंक्शन/मेथड** (वो क्या कर सकता है) → जैसे `drive()`, `honk()`",
          "Class me do tarah ki cheezein hoti hain:\n**Data** (uske paas kya hai) → jaise `name`, `speed`\n**Functions/Methods** (wo kya kar sakta hai) → jaise `drive()`, `honk()`",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

class Car {
public:
    string brand;
    int speed;

    void honk() {
        cout << brand << " says: Beep beep! 🚗" << endl;
    }
    void speedUp(int amount) {
        speed += amount;
        cout << brand << " speed is now " << speed << endl;
    }
};

int main() {
    Car c1;
    c1.brand = "Tata";
    c1.speed = 40;

    Car c2;
    c2.brand = "Mahindra";
    c2.speed = 60;

    c1.honk();
    c2.speedUp(20);
    return 0;
}`,
      },
      { type: "heading", body: t("public vs private (Encapsulation)", "public बनाम private (Encapsulation)", "public vs private (Encapsulation)") },
      {
        type: "text",
        body: t(
          "`public` → anyone can use it. `private` → only the class's own functions can touch it. This protects data — like your bank balance can't be changed directly, only through deposit/withdraw.",
          "`public` → कोई भी इस्तेमाल कर सकता है। `private` → सिर्फ़ क्लास के अपने फ़ंक्शन ही छू सकते हैं। इससे डेटा सुरक्षित रहता है — जैसे बैंक बैलेंस सीधे नहीं बदल सकते, सिर्फ़ जमा/निकासी से।",
          "`public` → koi bhi use kar sakta hai. `private` → sirf class ke apne functions hi chhoo sakte hain. Isse data safe rehta hai — jaise bank balance seedha nahi badal sakte, sirf deposit/withdraw se.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

class BankAccount {
private:
    int balance = 0;       // hidden from outside

public:
    void deposit(int amt) {
        if (amt > 0) balance += amt;
    }
    bool withdraw(int amt) {
        if (amt > balance) return false;   // not enough money
        balance -= amt;
        return true;
    }
    int getBalance() { return balance; }
};

int main() {
    BankAccount acc;
    acc.deposit(500);
    acc.withdraw(200);
    // acc.balance = 1000000;  ❌ not allowed, it's private!
    cout << "Balance: " << acc.getBalance() << endl;
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "The 4 pillars of OOP: **Encapsulation** (hide data), **Abstraction** (show only what's needed), **Inheritance** (reuse), **Polymorphism** (many forms). We'll learn all of them!",
          "OOP के 4 खंभे: **Encapsulation** (डेटा छुपाना), **Abstraction** (सिर्फ़ ज़रूरी दिखाना), **Inheritance** (दोबारा इस्तेमाल), **Polymorphism** (कई रूप)। हम सब सीखेंगे!",
          "OOP ke 4 pillars: **Encapsulation** (data chhupana), **Abstraction** (sirf zaroori dikhana), **Inheritance** (reuse karna), **Polymorphism** (kai roop). Hum sab seekhenge!",
        ),
      },
    ],
    practice: [
      {
        q: t("A class is like a…", "क्लास किसके जैसी है?", "Class kiske jaisi hai?"),
        options: [t("Blueprint / design", "नक्शा / डिज़ाइन", "Blueprint / design"), t("Loop", "लूप", "Loop"), t("Number", "नंबर", "Number"), t("Comment", "कमेंट", "Comment")],
        answer: 0,
        why: t("A class is the design; objects are made from it.", "क्लास डिज़ाइन है; ऑब्जेक्ट उससे बनते हैं।", "Class design hai; objects usse bante hain."),
      },
      {
        q: t("Who can access a `private` member?", "`private` मेंबर को कौन छू सकता है?", "`private` member ko kaun access kar sakta hai?"),
        options: [t("Everyone", "सब", "Sab"), t("Only main()", "सिर्फ़ main()", "Sirf main()"), t("Only the class's own functions", "सिर्फ़ क्लास के अपने फ़ंक्शन", "Sirf class ke apne functions"), t("Nobody", "कोई नहीं", "Koi nahi")],
        answer: 2,
        why: t("Private data is protected inside the class.", "private डेटा क्लास के अंदर सुरक्षित रहता है।", "Private data class ke andar safe rehta hai."),
      },
    ],
    tryIt: {
      prompt: t("Add a new method `introduce()` to the Dog class that prints its name and age.", "Dog क्लास में नया मेथड `introduce()` जोड़ो जो उसका नाम और उम्र छापे।", "Dog class me naya method `introduce()` jodo jo uska naam aur age print kare."),
      code: `#include <iostream>
using namespace std;

class Dog {
public:
    string name;
    int age;
    void bark() { cout << name << ": Woof! 🐶" << endl; }
};

int main() {
    Dog d;
    d.name = "Sheru";
    d.age = 3;
    d.bark();
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Counter class", "काउंटर क्लास", "Counter class"),
        desc: t(
          "Complete class `Counter` with private `count = 0`, and methods `increment()` and `get()`. main() calls increment 3 times and prints `get()`. Output: `3`",
          "क्लास `Counter` पूरी करो: private `count = 0`, और मेथड `increment()` व `get()`। main() तीन बार increment बुलाकर `get()` छापता है। आउटपुट: `3`",
          "Class `Counter` complete karo: private `count = 0`, aur methods `increment()` aur `get()`. main() teen baar increment bulaake `get()` print karta hai. Output: `3`",
        ),
        starter: `#include <iostream>
using namespace std;

class Counter {
private:
    int count = 0;
public:
    // write increment() and get()

};

int main() {
    Counter c;
    c.increment();
    c.increment();
    c.increment();
    cout << c.get();
    return 0;
}`,
        expected: "3",
        hint: t("`void increment() { count++; }` and `int get() { return count; }`", "`void increment() { count++; }` और `int get() { return count; }`", "`void increment() { count++; }` aur `int get() { return count; }`"),
        solution: `#include <iostream>
using namespace std;

class Counter {
private:
    int count = 0;
public:
    void increment() { count++; }
    int get() { return count; }
};

int main() {
    Counter c;
    c.increment();
    c.increment();
    c.increment();
    cout << c.get();
    return 0;
}`,
      },
      {
        title: t("Circle area", "वृत्त का क्षेत्रफल", "Circle ka area"),
        desc: t(
          "Make class `Circle` with `int r` and method `int area()` returning `3 * r * r` (we use 3 for π to keep it simple). Read r and print area.\nInput: `5` → Output: `75`",
          "क्लास `Circle` बनाओ जिसमें `int r` हो और मेथड `int area()` जो `3 * r * r` लौटाए (आसानी के लिए π = 3)। r पढ़ो और क्षेत्रफल छापो।\nइनपुट: `5` → आउटपुट: `75`",
          "Class `Circle` banao jisme `int r` ho aur method `int area()` jo `3 * r * r` return kare (aasani ke liye π = 3). r padho aur area print karo.\nInput: `5` → Output: `75`",
        ),
        starter: `#include <iostream>
using namespace std;

// make class Circle

int main() {
    Circle c;
    cin >> c.r;
    cout << c.area();
    return 0;
}`,
        input: "5",
        expected: "75",
        hint: t("`class Circle { public: int r; int area() { return 3 * r * r; } };`", "`class Circle { public: int r; int area() { return 3 * r * r; } };`", "`class Circle { public: int r; int area() { return 3 * r * r; } };`"),
        solution: `#include <iostream>
using namespace std;

class Circle {
public:
    int r;
    int area() { return 3 * r * r; }
};

int main() {
    Circle c;
    cin >> c.r;
    cout << c.area();
    return 0;
}`,
      },
    ],
  },
];
