import { t, type Chapter } from "./types";

// C++ for DSA — part B: strings, vector and the first STL tools.

export const dsaB: Chapter[] = [
  // ───────────────────────── 8
  {
    slug: "strings",
    emoji: "📿",
    title: t("Words (Strings)", "शब्द (String)", "Words (Strings)"),
    intro: t(
      "A **string** is a word or a sentence. It's like a necklace of letters — each bead is one letter.",
      "**String** मतलब शब्द या वाक्य। ये अक्षरों की माला जैसी है — हर मोती एक अक्षर।",
      "**String** matlab word ya sentence. Ye letters ki maala jaisi hai — har moti ek letter.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "The name \"RAM\" is a necklace with 3 beads: R, A, M. Bead numbers start from 0, so R is bead 0, A is bead 1, M is bead 2.",
          "नाम \"RAM\" 3 मोतियों की माला है: R, A, M। मोतियों के नंबर 0 से शुरू होते हैं, तो R मोती 0, A मोती 1, M मोती 2।",
          "Naam \"RAM\" 3 motiyon ki maala hai: R, A, M. Motiyon ke number 0 se shuru hote hain, to R moti 0, A moti 1, M moti 2.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s = "RAM";
    cout << s << "\\n";            // RAM
    cout << s.size() << "\\n";     // 3 letters
    cout << s[0] << "\\n";         // R (first letter)

    s = s + "U";                   // add a letter at the end
    cout << s << "\\n";            // RAMU
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`s.size()` → how many letters.\n`s[i]` → the letter at bead number i.\n`s + \"abc\"` → stick words together.\n`cin >> s;` → read one word.",
          "`s.size()` → कितने अक्षर हैं।\n`s[i]` → मोती नंबर i वाला अक्षर।\n`s + \"abc\"` → शब्द जोड़ो।\n`cin >> s;` → एक शब्द पढ़ो।",
          "`s.size()` → kitne letters hain.\n`s[i]` → moti number i wala letter.\n`s + \"abc\"` → words jodo.\n`cin >> s;` → ek word padho.",
        ),
      },
      { type: "heading", body: t("Visit every letter", "हर अक्षर पर जाओ", "Har letter pe jao") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s = "banana";
    int count = 0;
    for (char c : s) {        // c becomes each letter, one by one
        if (c == 'a') count++;
    }
    cout << count << "\\n";    // 3
    return 0;
}`,
        caption: t(
          "`for (char c : s)` means \"for each letter c in s\". Very handy! A single letter goes in **single quotes**: `'a'`.",
          "`for (char c : s)` मतलब \"s के हर अक्षर c के लिए\"। बहुत काम का! एक अक्षर **सिंगल कोट** में: `'a'`।",
          "`for (char c : s)` matlab \"s ke har letter c ke liye\". Bahut kaam ka! Ek letter **single quotes** me: `'a'`.",
        ),
      },
    ],
    practice: [
      {
        q: t("`string s = \"CAT\";` What is `s.size()`?", "`string s = \"CAT\";` तो `s.size()` क्या है?", "`string s = \"CAT\";` to `s.size()` kya hai?"),
        options: [t("2", "2", "2"), t("3", "3", "3"), t("4", "4", "4")],
        answer: 1,
        why: t("C, A, T — 3 letters.", "C, A, T — 3 अक्षर।", "C, A, T — 3 letters."),
      },
      {
        q: t("`string s = \"DOG\";` What is `s[2]`?", "`string s = \"DOG\";` तो `s[2]` क्या है?", "`string s = \"DOG\";` to `s[2]` kya hai?"),
        options: [t("D", "D", "D"), t("O", "O", "O"), t("G", "G", "G")],
        answer: 2,
        why: t("0 = D, 1 = O, 2 = G.", "0 = D, 1 = O, 2 = G।", "0 = D, 1 = O, 2 = G."),
      },
    ],
    tryIt: {
      prompt: t("Type your name and see it letter by letter.", "अपना नाम लिखो और उसे अक्षर-अक्षर देखो।", "Apna naam likho aur use letter by letter dekho."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string name;
    cin >> name;
    for (int i = 0; i < (int)name.size(); i++) {
        cout << i << " -> " << name[i] << "\\n";
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Count the letters", "अक्षर गिनो", "Letters gino"),
        desc: t("Read one word. Print how many letters it has.\nInput: `elephant` → Output: `8`", "एक शब्द पढ़ो। छापो कि उसमें कितने अक्षर हैं।\nइनपुट: `elephant` → आउटपुट: `8`", "Ek word padho. Print karo usme kitne letters hain.\nInput: `elephant` → Output: `8`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;

    return 0;
}`,
        input: "elephant",
        expected: "8",
        hint: t("`cout << s.size();`", "`cout << s.size();`", "`cout << s.size();`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    cout << s.size();
    return 0;
}`,
      },
      {
        title: t("Count a letter", "एक अक्षर गिनो", "Ek letter gino"),
        desc: t("Read a word. Print how many times the letter `o` comes in it.\nInput: `football` → Output: `2`", "एक शब्द पढ़ो। छापो कि उसमें `o` कितनी बार आया।\nइनपुट: `football` → आउटपुट: `2`", "Ek word padho. Print karo usme `o` kitni baar aaya.\nInput: `football` → Output: `2`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int count = 0;

    cout << count;
    return 0;
}`,
        input: "football",
        expected: "2",
        hint: t("`for (char c : s) if (c == 'o') count++;`", "`for (char c : s) if (c == 'o') count++;`", "`for (char c : s) if (c == 'o') count++;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int count = 0;
    for (char c : s) if (c == 'o') count++;
    cout << count;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 9
  {
    slug: "vector",
    emoji: "🎒",
    title: t("The Magic Bag (vector)", "जादुई थैला (vector)", "Jaadui Bag (vector)"),
    intro: t(
      "A `vector` is a row of boxes that can **grow**. Put in as many things as you want. This is the **most used** tool in DSA!",
      "`vector` डिब्बों की ऐसी कतार है जो **बढ़** सकती है। जितनी चाहो उतनी चीज़ें डालो। DSA में ये **सबसे ज़्यादा** इस्तेमाल होता है!",
      "`vector` dabbon ki aisi line hai jo **badh** sakti hai. Jitni chaho utni cheezein daalo. DSA me ye **sabse zyada** use hota hai!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your school bag 🎒 gets more books every day, and it still fits! An array is like an egg tray — fixed. A vector is like a magic bag — it grows.",
          "तुम्हारा स्कूल बैग 🎒 हर दिन और किताबें लेता है, फिर भी समा जाती हैं! ऐरे अंडे की ट्रे जैसा है — तय। वेक्टर जादुई बैग जैसा है — बढ़ता है।",
          "Tumhara school bag 🎒 har din aur kitaabein leta hai, phir bhi sama jaati hain! Array ande ki tray jaisa hai — fixed. Vector jaadui bag jaisa hai — badhta hai.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> bag;          // an empty bag of numbers
    bag.push_back(10);        // put 10 in → [10]
    bag.push_back(20);        // → [10, 20]
    bag.push_back(30);        // → [10, 20, 30]

    cout << bag.size() << "\\n";   // 3 things
    cout << bag[0] << "\\n";       // 10
    cout << bag.back() << "\\n";   // 30 (last one)

    bag.pop_back();           // take out the last → [10, 20]
    cout << bag.size() << "\\n";   // 2
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`vector<int> v;` → empty bag for `int`s.\n`v.push_back(x)` → put x at the end.\n`v.pop_back()` → take out the last one.\n`v.size()` → how many things.\n`v[i]` → thing number i (starts at 0).\n`v.back()` → the last thing.\n`v.empty()` → is the bag empty?",
          "`vector<int> v;` → `int` का खाली थैला।\n`v.push_back(x)` → x को आखिर में डालो।\n`v.pop_back()` → आखिरी वाला निकालो।\n`v.size()` → कितनी चीज़ें हैं।\n`v[i]` → चीज़ नंबर i (0 से शुरू)।\n`v.back()` → आखिरी चीज़।\n`v.empty()` → थैला खाली है?",
          "`vector<int> v;` → `int` ka khaali bag.\n`v.push_back(x)` → x ko end me daalo.\n`v.pop_back()` → last wala nikalo.\n`v.size()` → kitni cheezein hain.\n`v[i]` → cheez number i (0 se shuru).\n`v.back()` → last cheez.\n`v.empty()` → bag khaali hai?",
        ),
      },
      { type: "heading", body: t("Reading numbers into a vector", "वेक्टर में नंबर पढ़ना", "Vector me numbers padhna") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;               // 5
    vector<int> a(n);       // a bag with n empty spots
    for (int i = 0; i < n; i++) cin >> a[i];   // 4 8 1 9 3

    for (int x : a) cout << x << " ";          // visit each thing
    cout << "\\n";
    return 0;
}`,
        caption: t(
          "Input: `5` then `4 8 1 9 3`. You'll write this exact code in almost every DSA question!",
          "इनपुट: `5` फिर `4 8 1 9 3`। ये कोड तुम लगभग हर DSA सवाल में लिखोगे!",
          "Input: `5` phir `4 8 1 9 3`. Ye code tum lagbhag har DSA sawal me likhoge!",
        ),
      },
      {
        type: "tip",
        body: t(
          "`vector<int> a(5, 0);` makes a bag with **5 zeros**: [0, 0, 0, 0, 0]. Useful for counting things.",
          "`vector<int> a(5, 0);` **5 शून्य** वाला थैला बनाता है: [0, 0, 0, 0, 0]। चीज़ें गिनने में काम आता है।",
          "`vector<int> a(5, 0);` **5 zero** wala bag banata hai: [0, 0, 0, 0, 0]. Cheezein ginne me kaam aata hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("Which puts 7 at the end of vector `v`?", "वेक्टर `v` के आखिर में 7 कौन डालता है?", "Vector `v` ke end me 7 kaun daalta hai?"),
        options: [t("`v.push_back(7)`", "`v.push_back(7)`", "`v.push_back(7)`"), t("`v.pop_back(7)`", "`v.pop_back(7)`", "`v.pop_back(7)`"), t("`v[7]`", "`v[7]`", "`v[7]`")],
        answer: 0,
        why: t("push = put in, back = at the end.", "push = डालो, back = आखिर में।", "push = daalo, back = end me."),
      },
      {
        q: t("`v` has [5, 6]. After `v.push_back(9)`, what is `v.size()`?", "`v` में [5, 6] है। `v.push_back(9)` के बाद `v.size()`?", "`v` me [5, 6] hai. `v.push_back(9)` ke baad `v.size()`?"),
        options: [t("2", "2", "2"), t("3", "3", "3"), t("9", "9", "9")],
        answer: 1,
        why: t("Now it has 5, 6, 9 — three things.", "अब इसमें 5, 6, 9 — तीन चीज़ें।", "Ab isme 5, 6, 9 — teen cheezein."),
      },
      {
        q: t("`vector<int> v(3, 7);` What is inside?", "`vector<int> v(3, 7);` के अंदर क्या है?", "`vector<int> v(3, 7);` ke andar kya hai?"),
        options: [t("[3, 7]", "[3, 7]", "[3, 7]"), t("[7, 7, 7]", "[7, 7, 7]", "[7, 7, 7]"), t("[3, 3, 3, 3, 3, 3, 3]", "[3, 3, 3, 3, 3, 3, 3]", "[3, 3, 3, 3, 3, 3, 3]")],
        answer: 1,
        why: t("3 spots, each with 7.", "3 जगह, हर एक में 7।", "3 jagah, har ek me 7."),
      },
    ],
    tryIt: {
      prompt: t("Keep only the even numbers in a new bag.", "सिर्फ़ सम नंबर एक नए थैले में रखो।", "Sirf even numbers ek naye bag me rakho."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> all = {3, 8, 5, 2, 10, 7};
    vector<int> even;
    for (int x : all) {
        if (x % 2 == 0) even.push_back(x);
    }
    for (int x : even) cout << x << " ";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Fill the bag", "थैला भरो", "Bag bharo"),
        desc: t(
          "Read `n` and n numbers into a vector. Print the size and the last number.\nInput: `4` / `6 2 9 5`\nOutput:\n`4`\n`5`",
          "`n` और n नंबर वेक्टर में पढ़ो। साइज़ और आखिरी नंबर छापो।\nइनपुट: `4` / `6 2 9 5`\nआउटपुट:\n`4`\n`5`",
          "`n` aur n numbers vector me padho. Size aur last number print karo.\nInput: `4` / `6 2 9 5`\nOutput:\n`4`\n`5`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);

    return 0;
}`,
        input: "4\n6 2 9 5",
        expected: "4\n5",
        hint: t("Fill with a loop, then `cout << a.size() << \"\\n\" << a.back();`", "लूप से भरो, फिर `cout << a.size() << \"\\n\" << a.back();`", "Loop se bharo, phir `cout << a.size() << \"\\n\" << a.back();`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << a.size() << "\\n" << a.back();
    return 0;
}`,
      },
      {
        title: t("Push and print", "डालो और छापो", "Daalo aur print karo"),
        desc: t("Make an empty vector. Push 1, 2, 3, 4, 5 using a loop. Print them with spaces.\nOutput: `1 2 3 4 5`", "खाली वेक्टर बनाओ। लूप से 1, 2, 3, 4, 5 डालो। स्पेस देकर छापो।\nआउटपुट: `1 2 3 4 5`", "Khaali vector banao. Loop se 1, 2, 3, 4, 5 daalo. Space deke print karo.\nOutput: `1 2 3 4 5`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;

    return 0;
}`,
        expected: "1 2 3 4 5",
        hint: t("`for (int i = 1; i <= 5; i++) v.push_back(i);` then `for (int x : v) cout << x << \" \";`", "`for (int i = 1; i <= 5; i++) v.push_back(i);` फिर `for (int x : v) cout << x << \" \";`", "`for (int i = 1; i <= 5; i++) v.push_back(i);` phir `for (int x : v) cout << x << \" \";`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    for (int i = 1; i <= 5; i++) v.push_back(i);
    for (int x : v) cout << x << " ";
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 10
  {
    slug: "pair",
    emoji: "🧦",
    title: t("Two Together (pair & auto)", "दो साथ में (pair और auto)", "Do Saath Me (pair aur auto)"),
    intro: t(
      "A `pair` keeps **two things tied together**, like a pair of socks 🧦. And `auto` lets C++ guess the type for you.",
      "`pair` **दो चीज़ों को एक साथ बाँधकर** रखता है, जैसे मोज़ों की जोड़ी 🧦। और `auto` से C++ खुद टाइप समझ लेता है।",
      "`pair` **do cheezon ko ek saath baandh ke** rakhta hai, jaise mozon ki jodi 🧦. Aur `auto` se C++ khud type samajh leta hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "On your report card, each line has **subject + marks**: \"Maths 90\". Two things that always go together. That's a pair!",
          "रिपोर्ट कार्ड की हर लाइन में **विषय + नंबर** होते हैं: \"Maths 90\"। दो चीज़ें जो हमेशा साथ रहती हैं। यही pair है!",
          "Report card ki har line me **subject + marks** hote hain: \"Maths 90\". Do cheezein jo hamesha saath rehti hain. Yahi pair hai!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    pair<string, int> p = {"Maths", 90};
    cout << p.first << "\\n";    // Maths  (first thing)
    cout << p.second << "\\n";   // 90     (second thing)

    p.second = 95;               // change the marks
    cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
        caption: t("`.first` = the first thing, `.second` = the second thing.", "`.first` = पहली चीज़, `.second` = दूसरी चीज़।", "`.first` = pehli cheez, `.second` = doosri cheez."),
      },
      { type: "heading", body: t("A bag of pairs", "पेयर का थैला", "Pairs ka bag") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<pair<string, int>> card = {{"Maths", 90}, {"Hindi", 85}, {"English", 78}};
    for (auto p : card) {
        cout << p.first << " = " << p.second << "\\n";
    }
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "See `auto p`? Writing `pair<string, int>` again and again is long. `auto` tells C++: \"**you** find out the type\". Smart and short!",
          "`auto p` देखा? `pair<string, int>` बार-बार लिखना लंबा है। `auto` C++ को बोलता है: \"टाइप **तुम** खुद समझ लो\"। छोटा और स्मार्ट!",
          "`auto p` dekha? `pair<string, int>` baar baar likhna lamba hai. `auto` C++ ko bolta hai: \"type **tum** khud samajh lo\". Chhota aur smart!",
        ),
      },
      {
        type: "tip",
        body: t(
          "Pairs are used a lot in DSA: (number, position), (x, y) on a map, (time, name)…",
          "DSA में pair बहुत लगते हैं: (नंबर, जगह), नक्शे पर (x, y), (समय, नाम)…",
          "DSA me pair bahut lagte hain: (number, position), naksha pe (x, y), (time, naam)…",
        ),
      },
    ],
    practice: [
      {
        q: t("`pair<int,int> p = {3, 8};` What is `p.second`?", "`pair<int,int> p = {3, 8};` तो `p.second` क्या है?", "`pair<int,int> p = {3, 8};` to `p.second` kya hai?"),
        options: [t("3", "3", "3"), t("8", "8", "8"), t("11", "11", "11")],
        answer: 1,
        why: t("first = 3, second = 8.", "first = 3, second = 8।", "first = 3, second = 8."),
      },
      {
        q: t("What does `auto` do?", "`auto` क्या करता है?", "`auto` kya karta hai?"),
        options: [t("C++ guesses the type", "C++ खुद टाइप समझता है", "C++ khud type samajhta hai"), t("Makes a car", "गाड़ी बनाता है", "Gaadi banata hai"), t("Deletes a box", "डिब्बा मिटाता है", "Dabba mitata hai")],
        answer: 0,
        why: t("`auto` = automatic type.", "`auto` = अपने-आप टाइप।", "`auto` = apne aap type."),
      },
    ],
    tryIt: {
      prompt: t("Add your own friends and their ages.", "अपने दोस्त और उनकी उम्र जोड़ो।", "Apne dost aur unki age jodo."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<pair<string, int>> friends = {{"Aman", 8}, {"Zoya", 9}};
    for (auto f : friends) cout << f.first << " is " << f.second << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Make a pair", "पेयर बनाओ", "Pair banao"),
        desc: t("Read a name and a score. Put them in a `pair<string,int>`. Print `name: score`.\nInput: `Meera 50` → Output: `Meera: 50`", "एक नाम और स्कोर पढ़ो। उन्हें `pair<string,int>` में रखो। `name: score` छापो।\nइनपुट: `Meera 50` → आउटपुट: `Meera: 50`", "Ek naam aur score padho. Unhe `pair<string,int>` me rakho. `name: score` print karo.\nInput: `Meera 50` → Output: `Meera: 50`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    pair<string, int> p;
    // read into p.first and p.second

    return 0;
}`,
        input: "Meera 50",
        expected: "Meera: 50",
        hint: t("`cin >> p.first >> p.second; cout << p.first << \": \" << p.second;`", "`cin >> p.first >> p.second; cout << p.first << \": \" << p.second;`", "`cin >> p.first >> p.second; cout << p.first << \": \" << p.second;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    pair<string, int> p;
    cin >> p.first >> p.second;
    cout << p.first << ": " << p.second;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 11
  {
    slug: "iterators",
    emoji: "👉",
    title: t("The Pointing Finger (Iterators)", "इशारा करने वाली उँगली (Iterator)", "Ishaara Karne Wali Ungli (Iterators)"),
    intro: t(
      "In DSA you will see `v.begin()` and `v.end()` everywhere. They are just **fingers pointing** at places in the bag.",
      "DSA में तुम्हें हर जगह `v.begin()` और `v.end()` दिखेंगे। ये बस थैले में किसी जगह की ओर **इशारा करती उँगलियाँ** हैं।",
      "DSA me tumhe har jagah `v.begin()` aur `v.end()` dikhenge. Ye bas bag me kisi jagah ki taraf **ishaara karti ungliyan** hain.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "When you read a line in a book, you put your **finger** 👉 under the word. The finger is not the word — it only shows **where** you are. An iterator is that finger.",
          "जब किताब पढ़ते हो, तो शब्द के नीचे **उँगली** 👉 रखते हो। उँगली शब्द नहीं है — बस बताती है कि तुम **कहाँ** हो। इटरेटर वही उँगली है।",
          "Jab kitaab padhte ho, to word ke neeche **ungli** 👉 rakhte ho. Ungli word nahi hai — bas batati hai ki tum **kahan** ho. Iterator wahi ungli hai.",
        ),
      },
      {
        type: "text",
        body: t(
          "`v.begin()` → finger on the **first** thing.\n`v.end()` → finger **just after the last** thing (an empty spot — never read it!).\n`*it` → read what the finger is pointing at.\n`it++` → move the finger to the next thing.",
          "`v.begin()` → **पहली** चीज़ पर उँगली।\n`v.end()` → **आखिरी के ठीक बाद** उँगली (खाली जगह — इसे कभी मत पढ़ो!)।\n`*it` → उँगली जिस पर है, उसे पढ़ो।\n`it++` → उँगली अगली चीज़ पर ले जाओ।",
          "`v.begin()` → **pehli** cheez pe ungli.\n`v.end()` → **last ke theek baad** ungli (khaali jagah — ise kabhi mat padho!).\n`*it` → ungli jis pe hai, use padho.\n`it++` → ungli agli cheez pe le jao.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v = {10, 20, 30};
    auto it = v.begin();   // finger on 10
    cout << *it << "\\n";   // 10
    it++;                  // move finger
    cout << *it << "\\n";   // 20
    return 0;
}`,
      },
      { type: "heading", body: t("Why do we need them?", "इनकी ज़रूरत क्यों?", "Inki zarurat kyun?") },
      {
        type: "text",
        body: t(
          "Many C++ tools ask: \"**From where to where** should I work?\" We answer with two fingers: `v.begin(), v.end()` means \"the whole bag\". You'll see this in `sort`, `reverse` and more in the next chapter.",
          "C++ के बहुत से टूल पूछते हैं: \"**कहाँ से कहाँ तक** काम करूँ?\" हम दो उँगलियों से जवाब देते हैं: `v.begin(), v.end()` मतलब \"पूरा थैला\"। अगले चैप्टर में `sort`, `reverse` वगैरह में यही दिखेगा।",
          "C++ ke bahut se tools poochte hain: \"**Kahan se kahan tak** kaam karun?\" Hum do ungliyon se jawab dete hain: `v.begin(), v.end()` matlab \"poora bag\". Agle chapter me `sort`, `reverse` waghera me yahi dikhega.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v = {5, 1, 4};
    reverse(v.begin(), v.end());     // turn the whole bag around
    for (int x : v) cout << x << " "; // 4 1 5
    cout << "\\n";

    auto big = max_element(v.begin(), v.end());   // finger on the biggest
    cout << *big << "\\n";                         // 5
    cout << big - v.begin() << "\\n";              // its position: 2
    return 0;
}`,
        caption: t(
          "`finger - v.begin()` tells **how far** the finger is from the start — that's the position number.",
          "`उँगली - v.begin()` बताता है उँगली शुरुआत से **कितनी दूर** है — वही जगह का नंबर है।",
          "`ungli - v.begin()` batata hai ungli shuruaat se **kitni door** hai — wahi position number hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("`v = {7, 8, 9}`. What is `*v.begin()`?", "`v = {7, 8, 9}`। `*v.begin()` क्या है?", "`v = {7, 8, 9}`. `*v.begin()` kya hai?"),
        options: [t("7", "7", "7"), t("9", "9", "9"), t("3", "3", "3")],
        answer: 0,
        why: t("begin points at the first thing.", "begin पहली चीज़ की ओर इशारा करता है।", "begin pehli cheez ki taraf ishaara karta hai."),
      },
      {
        q: t("Where does `v.end()` point?", "`v.end()` कहाँ इशारा करता है?", "`v.end()` kahan ishaara karta hai?"),
        options: [t("At the last thing", "आखिरी चीज़ पर", "Last cheez pe"), t("Just after the last thing", "आखिरी के ठीक बाद", "Last ke theek baad"), t("At the first thing", "पहली चीज़ पर", "Pehli cheez pe")],
        answer: 1,
        why: t("It's the empty spot after the last one.", "ये आखिरी के बाद वाली खाली जगह है।", "Ye last ke baad wali khaali jagah hai."),
      },
    ],
    tryIt: {
      prompt: t("Walk through the whole bag with a finger.", "उँगली से पूरे थैले में घूमो।", "Ungli se poore bag me ghoomo."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<string> fruits = {"apple", "mango", "kiwi"};
    for (auto it = fruits.begin(); it != fruits.end(); it++) {
        cout << *it << "\\n";
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Biggest and where", "सबसे बड़ा और कहाँ", "Sabse bada aur kahan"),
        desc: t(
          "Read `n` and n numbers. Print the biggest number and its position (counting from 0).\nInput: `5` / `4 9 2 7 1` → Output: `9 1`",
          "`n` और n नंबर पढ़ो। सबसे बड़ा नंबर और उसकी जगह (0 से गिनकर) छापो।\nइनपुट: `5` / `4 9 2 7 1` → आउटपुट: `9 1`",
          "`n` aur n numbers padho. Sabse bada number aur uski position (0 se gin ke) print karo.\nInput: `5` / `4 9 2 7 1` → Output: `9 1`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];

    return 0;
}`,
        input: "5\n4 9 2 7 1",
        expected: "9 1",
        hint: t("`auto it = max_element(v.begin(), v.end()); cout << *it << \" \" << it - v.begin();`", "`auto it = max_element(v.begin(), v.end()); cout << *it << \" \" << it - v.begin();`", "`auto it = max_element(v.begin(), v.end()); cout << *it << \" \" << it - v.begin();`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    auto it = max_element(v.begin(), v.end());
    cout << *it << " " << it - v.begin();
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 12
  {
    slug: "sort-tools",
    emoji: "🧰",
    title: t("Ready-made Tools (sort & friends)", "बने-बनाए टूल (sort और दोस्त)", "Ready-made Tools (sort aur dost)"),
    intro: t(
      "C++ gives us ready tools so we don't write everything ourselves. One line, big work!",
      "C++ हमें बने-बनाए टूल देता है ताकि सब खुद न लिखना पड़े। एक लाइन, बड़ा काम!",
      "C++ hume ready-made tools deta hai taaki sab khud na likhna pade. Ek line, bada kaam!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A pencil sharpener ✏️ — you don't carve the pencil with a knife, you use the ready tool. These C++ tools are the same.",
          "पेंसिल शार्पनर ✏️ — पेंसिल चाकू से नहीं छीलते, बना-बनाया टूल लगाते हो। C++ के ये टूल भी ऐसे ही हैं।",
          "Pencil sharpener ✏️ — pencil chaaku se nahi chheelte, ready tool lagate ho. C++ ke ye tools bhi aise hi hain.",
        ),
      },
      { type: "heading", body: t("sort: line up from small to big", "sort: छोटे से बड़े की लाइन", "sort: chhote se bade ki line") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> h = {130, 110, 125, 100};   // heights of kids
    sort(h.begin(), h.end());               // short to tall
    for (int x : h) cout << x << " ";       // 100 110 125 130
    cout << "\\n";

    sort(h.begin(), h.end(), greater<int>());   // tall to short
    for (int x : h) cout << x << " ";           // 130 125 110 100
    cout << "\\n";
    return 0;
}`,
        caption: t(
          "Like the PT teacher making kids stand in a line by height. `greater<int>()` makes it the other way round.",
          "जैसे PT टीचर बच्चों को लंबाई से लाइन में खड़ा करते हैं। `greater<int>()` उल्टी तरफ़ कर देता है।",
          "Jaise PT teacher bachchon ko height se line me khada karte hain. `greater<int>()` ulti taraf kar deta hai.",
        ),
      },
      { type: "heading", body: t("More handy tools", "और काम के टूल", "Aur kaam ke tools") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v = {4, 7, 2, 7, 5};

    cout << *max_element(v.begin(), v.end()) << "\\n";    // biggest: 7
    cout << *min_element(v.begin(), v.end()) << "\\n";    // smallest: 2
    cout << accumulate(v.begin(), v.end(), 0LL) << "\\n"; // total: 25
    cout << count(v.begin(), v.end(), 7) << "\\n";        // how many 7s: 2
    reverse(v.begin(), v.end());                          // 5 7 2 7 4

    cout << max(3, 9) << " " << min(3, 9) << "\\n";       // 9 3
    int a = 1, b = 2;
    swap(a, b);                                           // now a=2, b=1
    cout << a << " " << b << "\\n";
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`sort` → arrange small to big\n`reverse` → turn around\n`max_element` / `min_element` → finger on biggest / smallest\n`accumulate(…, 0LL)` → add everything (0LL = start from 0, as a big number)\n`count(…, x)` → how many times x comes\n`max(a, b)`, `min(a, b)`, `swap(a, b)` → for two things",
          "`sort` → छोटे से बड़े में सजाओ\n`reverse` → उल्टा करो\n`max_element` / `min_element` → सबसे बड़े / छोटे पर उँगली\n`accumulate(…, 0LL)` → सब जोड़ो (0LL = 0 से शुरू, बड़े नंबर की तरह)\n`count(…, x)` → x कितनी बार आया\n`max(a, b)`, `min(a, b)`, `swap(a, b)` → दो चीज़ों के लिए",
          "`sort` → chhote se bade me sajao\n`reverse` → ulta karo\n`max_element` / `min_element` → sabse bade / chhote pe ungli\n`accumulate(…, 0LL)` → sab jodo (0LL = 0 se shuru, bade number ki tarah)\n`count(…, x)` → x kitni baar aaya\n`max(a, b)`, `min(a, b)`, `swap(a, b)` → do cheezon ke liye",
        ),
      },
      {
        type: "tip",
        body: t(
          "You can also tell `sort` your **own rule** with a tiny function called a lambda:\n`sort(v.begin(), v.end(), [](int a, int b) { return a > b; });`\nRead it as: \"put `a` before `b` if `a` is bigger\".",
          "`sort` को अपना **खुद का नियम** भी बता सकते हो, एक छोटे फ़ंक्शन (lambda) से:\n`sort(v.begin(), v.end(), [](int a, int b) { return a > b; });`\nऐसे पढ़ो: \"अगर `a` बड़ा है तो `a` को `b` से पहले रखो\"।",
          "`sort` ko apna **khud ka rule** bhi bata sakte ho, ek chhote function (lambda) se:\n`sort(v.begin(), v.end(), [](int a, int b) { return a > b; });`\nAise padho: \"agar `a` bada hai to `a` ko `b` se pehle rakho\".",
        ),
      },
    ],
    practice: [
      {
        q: t("`v = {3, 1, 2}`. After `sort(v.begin(), v.end())`, v is…", "`v = {3, 1, 2}`। `sort(v.begin(), v.end())` के बाद v…", "`v = {3, 1, 2}`. `sort(v.begin(), v.end())` ke baad v…"),
        options: [t("3 1 2", "3 1 2", "3 1 2"), t("1 2 3", "1 2 3", "1 2 3"), t("3 2 1", "3 2 1", "3 2 1")],
        answer: 1,
        why: t("sort arranges small to big.", "sort छोटे से बड़ा सजाता है।", "sort chhote se bada sajata hai."),
      },
      {
        q: t("Which tool adds all numbers?", "कौन सा टूल सारे नंबर जोड़ता है?", "Kaun sa tool saare numbers jodta hai?"),
        options: [t("`count`", "`count`", "`count`"), t("`accumulate`", "`accumulate`", "`accumulate`"), t("`reverse`", "`reverse`", "`reverse`")],
        answer: 1,
        why: t("accumulate = collect everything together.", "accumulate = सब इकट्ठा करो।", "accumulate = sab ikattha karo."),
      },
      {
        q: t("`int a = 5, b = 8; swap(a, b);` Now `a` is…", "`int a = 5, b = 8; swap(a, b);` अब `a` क्या है?", "`int a = 5, b = 8; swap(a, b);` Ab `a` kya hai?"),
        options: [t("5", "5", "5"), t("8", "8", "8"), t("13", "13", "13")],
        answer: 1,
        why: t("swap exchanges them.", "swap दोनों को अदल-बदल देता है।", "swap dono ko adal-badal deta hai."),
      },
    ],
    tryIt: {
      prompt: t("Type some marks (like `45 78 22 90`). See them sorted, plus total, highest and lowest.", "कुछ नंबर लिखो (जैसे `45 78 22 90`)। सॉर्ट हुए, साथ में जोड़, सबसे ज़्यादा और सबसे कम देखो।", "Kuch marks likho (jaise `45 78 22 90`). Sorted, saath me total, highest aur lowest dekho."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> m;
    int x;
    while (cin >> x) m.push_back(x);
    if (m.empty()) { cout << "Type numbers in the input box\\n"; return 0; }
    sort(m.begin(), m.end());
    for (int v : m) cout << v << " ";
    cout << "\\nTotal: " << accumulate(m.begin(), m.end(), 0LL);
    cout << "\\nHighest: " << m.back() << "\\nLowest: " << m[0] << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Line them up", "लाइन में लगाओ", "Line me lagao"),
        desc: t("Read `n` and n numbers. Sort them small to big and print.\nInput: `5` / `9 3 7 1 5` → Output: `1 3 5 7 9`", "`n` और n नंबर पढ़ो। छोटे से बड़े सॉर्ट करके छापो।\nइनपुट: `5` / `9 3 7 1 5` → आउटपुट: `1 3 5 7 9`", "`n` aur n numbers padho. Chhote se bade sort karke print karo.\nInput: `5` / `9 3 7 1 5` → Output: `1 3 5 7 9`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];

    return 0;
}`,
        input: "5\n9 3 7 1 5",
        expected: "1 3 5 7 9",
        hint: t("`sort(v.begin(), v.end());` then print with a loop.", "`sort(v.begin(), v.end());` फिर लूप से छापो।", "`sort(v.begin(), v.end());` phir loop se print karo."),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";
    return 0;
}`,
      },
      {
        title: t("Total and biggest", "जोड़ और सबसे बड़ा", "Total aur sabse bada"),
        desc: t(
          "Read `n` and n numbers. Print the total, then the biggest number.\nInput: `4` / `5 12 3 8`\nOutput:\n`28`\n`12`",
          "`n` और n नंबर पढ़ो। पहले जोड़, फिर सबसे बड़ा नंबर छापो।\nइनपुट: `4` / `5 12 3 8`\nआउटपुट:\n`28`\n`12`",
          "`n` aur n numbers padho. Pehle total, phir sabse bada number print karo.\nInput: `4` / `5 12 3 8`\nOutput:\n`28`\n`12`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];

    return 0;
}`,
        input: "4\n5 12 3 8",
        expected: "28\n12",
        hint: t("`accumulate(v.begin(), v.end(), 0LL)` and `*max_element(v.begin(), v.end())`", "`accumulate(v.begin(), v.end(), 0LL)` और `*max_element(v.begin(), v.end())`", "`accumulate(v.begin(), v.end(), 0LL)` aur `*max_element(v.begin(), v.end())`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    cout << accumulate(v.begin(), v.end(), 0LL) << "\\n";
    cout << *max_element(v.begin(), v.end()) << "\\n";
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 13
  {
    slug: "stack",
    emoji: "🥞",
    title: t("A Pile of Plates (stack)", "प्लेटों का ढेर (stack)", "Plates ka Dher (stack)"),
    intro: t(
      "A `stack` is a pile. You put things **on top** and take them **from the top**. The last one in is the first one out.",
      "`stack` एक ढेर है। चीज़ें **ऊपर** रखते हो और **ऊपर से** ही उठाते हो। जो आखिर में रखा, वही पहले निकलेगा।",
      "`stack` ek dher hai. Cheezein **upar** rakhte ho aur **upar se** hi uthaate ho. Jo aakhri me rakha, wahi pehle niklega.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "At a party there is a pile of plates 🥞. You always take the plate from the **top**. And the plate kept last is on the top!",
          "पार्टी में प्लेटों का ढेर 🥞 होता है। तुम हमेशा **ऊपर** वाली प्लेट उठाते हो। और जो प्लेट आखिर में रखी, वही ऊपर होती है!",
          "Party me plates ka dher 🥞 hota hai. Tum hamesha **upar** wali plate uthaate ho. Aur jo plate aakhri me rakhi, wahi upar hoti hai!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    stack<int> plates;
    plates.push(1);     // put plate 1
    plates.push(2);     // put plate 2 on top
    plates.push(3);     // put plate 3 on top

    cout << plates.top() << "\\n";   // 3 (top plate)
    plates.pop();                    // take the top one away
    cout << plates.top() << "\\n";   // 2
    cout << plates.size() << "\\n";  // 2 plates left
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`push(x)` → put x on top\n`top()` → look at the top one\n`pop()` → remove the top one\n`size()` → how many\n`empty()` → is the pile empty?",
          "`push(x)` → x को ऊपर रखो\n`top()` → ऊपर वाली देखो\n`pop()` → ऊपर वाली हटाओ\n`size()` → कितनी हैं\n`empty()` → ढेर खाली है?",
          "`push(x)` → x ko upar rakho\n`top()` → upar wali dekho\n`pop()` → upar wali hatao\n`size()` → kitni hain\n`empty()` → dher khaali hai?",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    stack<int> s;
    for (int i = 1; i <= 4; i++) s.push(i);
    while (!s.empty()) {          // until the pile is empty
        cout << s.top() << " ";   // 4 3 2 1
        s.pop();
    }
    return 0;
}`,
        caption: t("Things come out in the **opposite** order they went in!", "चीज़ें **उल्टे** क्रम में निकलती हैं!", "Cheezein **ulte** order me nikalti hain!"),
      },
      {
        type: "warn",
        body: t(
          "Never call `top()` or `pop()` on an **empty** pile — the program will crash. Check `!s.empty()` first.",
          "**खाली** ढेर पर कभी `top()` या `pop()` मत करो — प्रोग्राम क्रैश हो जाएगा। पहले `!s.empty()` जाँचो।",
          "**Khaali** dher pe kabhi `top()` ya `pop()` mat karo — program crash ho jayega. Pehle `!s.empty()` check karo.",
        ),
      },
    ],
    practice: [
      {
        q: t("Push 5, 6, 7. What is `top()`?", "5, 6, 7 push किए। `top()` क्या है?", "5, 6, 7 push kiye. `top()` kya hai?"),
        options: [t("5", "5", "5"), t("6", "6", "6"), t("7", "7", "7")],
        answer: 2,
        why: t("The last one in sits on top.", "जो आखिर में आया वो ऊपर है।", "Jo aakhri me aaya wo upar hai."),
      },
      {
        q: t("What does `pop()` do?", "`pop()` क्या करता है?", "`pop()` kya karta hai?"),
        options: [t("Removes the top thing", "ऊपर वाली चीज़ हटाता है", "Upar wali cheez hatata hai"), t("Removes the bottom thing", "नीचे वाली हटाता है", "Neeche wali hatata hai"), t("Adds a thing", "चीज़ जोड़ता है", "Cheez jodta hai")],
        answer: 0,
        why: t("pop takes away the top one.", "pop ऊपर वाली हटाता है।", "pop upar wali hatata hai."),
      },
    ],
    tryIt: {
      prompt: t("Type a word. The stack prints it backwards!", "कोई शब्द लिखो। स्टैक उसे उल्टा छापेगा!", "Koi word likho. Stack use ulta print karega!"),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string w;
    cin >> w;
    stack<char> s;
    for (char c : w) s.push(c);
    while (!s.empty()) {
        cout << s.top();
        s.pop();
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Backwards with a stack", "स्टैक से उल्टा", "Stack se ulta"),
        desc: t("Read `n` and n numbers. Push all into a stack, then pop and print them.\nInput: `4` / `1 2 3 4` → Output: `4 3 2 1`", "`n` और n नंबर पढ़ो। सब स्टैक में डालो, फिर pop करके छापो।\nइनपुट: `4` / `1 2 3 4` → आउटपुट: `4 3 2 1`", "`n` aur n numbers padho. Sab stack me daalo, phir pop karke print karo.\nInput: `4` / `1 2 3 4` → Output: `4 3 2 1`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    stack<int> s;

    return 0;
}`,
        input: "4\n1 2 3 4",
        expected: "4 3 2 1",
        hint: t("Loop: `cin >> x; s.push(x);` Then `while (!s.empty()) { cout << s.top() << \" \"; s.pop(); }`", "लूप: `cin >> x; s.push(x);` फिर `while (!s.empty()) { cout << s.top() << \" \"; s.pop(); }`", "Loop: `cin >> x; s.push(x);` Phir `while (!s.empty()) { cout << s.top() << \" \"; s.pop(); }`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    stack<int> s;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        s.push(x);
    }
    while (!s.empty()) {
        cout << s.top() << " ";
        s.pop();
    }
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 14
  {
    slug: "queue",
    emoji: "🚶",
    title: t("A Line of Kids (queue & deque)", "बच्चों की लाइन (queue और deque)", "Bachchon ki Line (queue aur deque)"),
    intro: t(
      "A `queue` is a line. The one who comes **first** goes **first**. New ones join at the back.",
      "`queue` एक लाइन है। जो **पहले** आया, वो **पहले** जाएगा। नए लोग पीछे लगते हैं।",
      "`queue` ek line hai. Jo **pehle** aaya, wo **pehle** jayega. Naye log peeche lagte hain.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "The line for the school bus 🚌: the first kid in line gets in first. If you come late, you stand at the back. Fair and simple!",
          "स्कूल बस 🚌 की लाइन: लाइन में पहला बच्चा पहले चढ़ता है। देर से आए तो पीछे खड़े हो। सीधा और सही!",
          "School bus 🚌 ki line: line me pehla bachcha pehle chadhta hai. Der se aaye to peeche khade ho. Seedha aur sahi!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    queue<string> line;
    line.push("Amit");     // first in line
    line.push("Bela");
    line.push("Chirag");

    while (!line.empty()) {
        cout << line.front() << " gets on the bus" << "\\n";
        line.pop();        // the front kid leaves
    }
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`push(x)` → join at the back\n`front()` → who is at the front\n`pop()` → the front one leaves\n`size()`, `empty()` → same as before",
          "`push(x)` → पीछे जुड़ो\n`front()` → सबसे आगे कौन है\n`pop()` → आगे वाला चला जाता है\n`size()`, `empty()` → पहले जैसे",
          "`push(x)` → peeche judo\n`front()` → sabse aage kaun hai\n`pop()` → aage wala chala jaata hai\n`size()`, `empty()` → pehle jaise",
        ),
      },
      {
        type: "tip",
        body: t(
          "Stack = pile of plates (last in, first out). Queue = bus line (first in, first out). Remember these two pictures!",
          "Stack = प्लेटों का ढेर (आखिर में आया, पहले गया)। Queue = बस की लाइन (पहले आया, पहले गया)। ये दो तस्वीरें याद रखो!",
          "Stack = plates ka dher (last in, first out). Queue = bus ki line (first in, first out). Ye do tasveerein yaad rakho!",
        ),
      },
      { type: "heading", body: t("deque: a line with two doors", "deque: दो दरवाज़ों वाली लाइन", "deque: do darwazon wali line") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    deque<int> d;
    d.push_back(2);    // join at back   → 2
    d.push_front(1);   // join at front  → 1 2
    d.push_back(3);    //                 → 1 2 3
    d.pop_front();     // front leaves   → 2 3
    cout << d.front() << " " << d.back() << "\\n";   // 2 3
    return 0;
}`,
        caption: t(
          "A `deque` (say \"deck\") lets you add or remove from **both** ends — like a train with doors at both sides.",
          "`deque` (बोलो \"डेक\") में **दोनों** तरफ़ से जोड़-हटा सकते हो — जैसे दोनों तरफ़ दरवाज़े वाली ट्रेन।",
          "`deque` (bolo \"deck\") me **dono** taraf se jod-hata sakte ho — jaise dono taraf darwaze wali train.",
        ),
      },
    ],
    practice: [
      {
        q: t("Push A, B, C into a queue. Who is at `front()`?", "Queue में A, B, C डाले। `front()` पर कौन है?", "Queue me A, B, C daale. `front()` pe kaun hai?"),
        options: [t("A", "A", "A"), t("B", "B", "B"), t("C", "C", "C")],
        answer: 0,
        why: t("A came first, so A is at the front.", "A पहले आया, तो A आगे है।", "A pehle aaya, to A aage hai."),
      },
      {
        q: t("Which one lets you add at the front AND the back?", "कौन आगे और पीछे दोनों तरफ़ जोड़ने देता है?", "Kaun aage aur peeche dono taraf jodne deta hai?"),
        options: [t("stack", "stack", "stack"), t("queue", "queue", "queue"), t("deque", "deque", "deque")],
        answer: 2,
        why: t("deque has two doors.", "deque के दो दरवाज़े हैं।", "deque ke do darwaze hain."),
      },
    ],
    tryIt: {
      prompt: t("Add more names to the line and run.", "लाइन में और नाम जोड़ो और चलाओ।", "Line me aur naam jodo aur chalao."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    queue<string> q;
    q.push("Ravi");
    q.push("Sara");
    cout << "First: " << q.front() << "\\n";
    cout << "People: " << q.size() << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Bus line", "बस की लाइन", "Bus ki line"),
        desc: t(
          "Read `n` and n names. Put them in a queue. Then print each name from the front, one per line.\nInput: `3` / `Om Ria Tia`\nOutput:\n`Om`\n`Ria`\n`Tia`",
          "`n` और n नाम पढ़ो। उन्हें queue में डालो। फिर आगे से हर नाम छापो, हर लाइन में एक।\nइनपुट: `3` / `Om Ria Tia`\nआउटपुट:\n`Om`\n`Ria`\n`Tia`",
          "`n` aur n naam padho. Unhe queue me daalo. Phir aage se har naam print karo, har line me ek.\nInput: `3` / `Om Ria Tia`\nOutput:\n`Om`\n`Ria`\n`Tia`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    queue<string> q;

    return 0;
}`,
        input: "3\nOm Ria Tia",
        expected: "Om\nRia\nTia",
        hint: t("Push each name. Then `while (!q.empty()) { cout << q.front() << \"\\n\"; q.pop(); }`", "हर नाम push करो। फिर `while (!q.empty()) { cout << q.front() << \"\\n\"; q.pop(); }`", "Har naam push karo. Phir `while (!q.empty()) { cout << q.front() << \"\\n\"; q.pop(); }`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    queue<string> q;
    for (int i = 0; i < n; i++) {
        string s;
        cin >> s;
        q.push(s);
    }
    while (!q.empty()) {
        cout << q.front() << "\\n";
        q.pop();
    }
    return 0;
}`,
      },
    ],
  },
];
