import { t, type Chapter } from "./types";

// C++ for DSA — part C: the remaining containers and the building blocks used later for trees and graphs.

export const dsaC: Chapter[] = [
  // ───────────────────────── 15
  {
    slug: "set",
    emoji: "📒",
    title: t("No Repeats Allowed (set)", "दोहराना मना है (set)", "Repeat Mana Hai (set)"),
    intro: t(
      "A `set` keeps each thing **only once**, and keeps them **in order** — small to big.",
      "`set` हर चीज़ को **सिर्फ़ एक बार** रखता है, और उन्हें **क्रम में** रखता है — छोटे से बड़ा।",
      "`set` har cheez ko **sirf ek baar** rakhta hai, aur unhe **order me** rakhta hai — chhote se bada.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A sticker album 📒: each sticker has one place. If you get the same sticker again, it doesn't go in. No repeats!",
          "स्टिकर एल्बम 📒: हर स्टिकर की एक जगह। वही स्टिकर दोबारा मिले तो अंदर नहीं जाता। दोहराना मना!",
          "Sticker album 📒: har sticker ki ek jagah. Wahi sticker dobara mile to andar nahi jaata. Repeat mana!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    set<int> album;
    album.insert(5);
    album.insert(2);
    album.insert(5);      // already there, ignored
    album.insert(9);

    for (int x : album) cout << x << " ";   // 2 5 9 (sorted!)
    cout << "\\n";
    cout << album.size() << "\\n";          // 3
    cout << album.count(5) << "\\n";        // 1 → yes, it's there
    cout << album.count(7) << "\\n";        // 0 → not there
    album.erase(2);                         // remove 2
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`insert(x)` → add x (if not already there)\n`count(x)` → 1 if x is there, 0 if not\n`erase(x)` → remove x\n`size()` → how many different things",
          "`insert(x)` → x जोड़ो (अगर पहले से न हो)\n`count(x)` → x है तो 1, नहीं तो 0\n`erase(x)` → x हटाओ\n`size()` → कितनी अलग चीज़ें",
          "`insert(x)` → x jodo (agar pehle se na ho)\n`count(x)` → x hai to 1, nahi to 0\n`erase(x)` → x hatao\n`size()` → kitni alag cheezein",
        ),
      },
      {
        type: "tip",
        body: t(
          "Two cousins of `set`:\n`unordered_set` → no order, but **faster**.\n`multiset` → in order, but **repeats are allowed**.",
          "`set` के दो भाई-बहन:\n`unordered_set` → क्रम नहीं, पर **ज़्यादा तेज़**।\n`multiset` → क्रम में, पर **दोहराना चलता है**।",
          "`set` ke do cousins:\n`unordered_set` → order nahi, par **zyada fast**.\n`multiset` → order me, par **repeat allowed**.",
        ),
      },
    ],
    practice: [
      {
        q: t("Insert 4, 1, 4, 2 into a set. What prints?", "set में 4, 1, 4, 2 डाले। क्या छपेगा?", "set me 4, 1, 4, 2 daale. Kya print hoga?"),
        options: [t("4 1 4 2", "4 1 4 2", "4 1 4 2"), t("1 2 4", "1 2 4", "1 2 4"), t("1 2 4 4", "1 2 4 4", "1 2 4 4")],
        answer: 1,
        why: t("No repeats, and sorted.", "दोहराव नहीं, और सॉर्टेड।", "Repeat nahi, aur sorted."),
      },
      {
        q: t("`s.count(9)` gives 0. What does it mean?", "`s.count(9)` से 0 मिला। मतलब?", "`s.count(9)` se 0 mila. Matlab?"),
        options: [t("9 is not in the set", "9 set में नहीं है", "9 set me nahi hai"), t("9 is there 0 times… wait, it IS there", "9 है", "9 hai"), t("The set is full", "set भरा है", "set bhara hai")],
        answer: 0,
        why: t("0 = not there, 1 = there.", "0 = नहीं है, 1 = है।", "0 = nahi hai, 1 = hai."),
      },
    ],
    tryIt: {
      prompt: t("Type some words with repeats (like `cat dog cat ant`). The set keeps each only once.", "दोहराव वाले कुछ शब्द लिखो (जैसे `cat dog cat ant`)। set हर एक को एक बार रखेगा।", "Repeat wale kuch words likho (jaise `cat dog cat ant`). Set har ek ko ek baar rakhega."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    set<string> s;
    string w;
    while (cin >> w) s.insert(w);
    for (auto x : s) cout << x << " ";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("How many different?", "कितने अलग?", "Kitne alag?"),
        desc: t("Read `n` and n numbers. Print how many **different** numbers there are.\nInput: `6` / `3 3 5 1 5 3` → Output: `3`", "`n` और n नंबर पढ़ो। छापो कितने **अलग** नंबर हैं।\nइनपुट: `6` / `3 3 5 1 5 3` → आउटपुट: `3`", "`n` aur n numbers padho. Print karo kitne **alag** numbers hain.\nInput: `6` / `3 3 5 1 5 3` → Output: `3`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    set<int> s;

    return 0;
}`,
        input: "6\n3 3 5 1 5 3",
        expected: "3",
        hint: t("Insert every number, then print `s.size()`.", "हर नंबर insert करो, फिर `s.size()` छापो।", "Har number insert karo, phir `s.size()` print karo."),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    set<int> s;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        s.insert(x);
    }
    cout << s.size();
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 16
  {
    slug: "map",
    emoji: "📖",
    title: t("Name → Value (map)", "नाम → वैल्यू (map)", "Naam → Value (map)"),
    intro: t(
      "A `map` connects a **key** to a **value**. Like a dictionary: word → meaning. Great for **counting**!",
      "`map` एक **key** को एक **value** से जोड़ता है। डिक्शनरी जैसे: शब्द → मतलब। **गिनती** के लिए बढ़िया!",
      "`map` ek **key** ko ek **value** se jodta hai. Dictionary jaise: word → meaning. **Ginti** ke liye badhiya!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your class register 📖: next to each name, the number of days present. Look up a **name**, get the **number**. That's a map!",
          "क्लास का रजिस्टर 📖: हर नाम के आगे हाज़िरी के दिन। **नाम** देखो, **नंबर** मिलेगा। यही map है!",
          "Class ka register 📖: har naam ke aage haaziri ke din. **Naam** dekho, **number** milega. Yahi map hai!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    map<string, int> age;
    age["Ravi"] = 9;
    age["Anu"] = 7;
    age["Ravi"] = 10;        // change Ravi's value

    cout << age["Anu"] << "\\n";    // 7
    for (auto p : age) {
        cout << p.first << " -> " << p.second << "\\n";   // sorted by name
    }
    return 0;
}`,
        caption: t(
          "Inside a map each item is a **pair**: `.first` is the key, `.second` is the value.",
          "map के अंदर हर चीज़ एक **pair** है: `.first` key है, `.second` value।",
          "Map ke andar har cheez ek **pair** hai: `.first` key hai, `.second` value.",
        ),
      },
      { type: "heading", body: t("The counting trick", "गिनती की ट्रिक", "Ginti ki trick") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<string> fruits = {"apple", "mango", "apple", "kiwi", "apple"};
    map<string, int> cnt;
    for (auto f : fruits) cnt[f]++;   // a new key starts at 0, then +1
    for (auto p : cnt) cout << p.first << ": " << p.second << "\\n";
    return 0;
}`,
        caption: t(
          "`cnt[f]++` — if `f` is new, its value starts at **0**, then becomes 1. You'll use this in DSA again and again!",
          "`cnt[f]++` — अगर `f` नया है, तो उसकी value **0** से शुरू होकर 1 बनती है। DSA में ये बार-बार लगेगा!",
          "`cnt[f]++` — agar `f` naya hai, to uski value **0** se shuru hoke 1 banti hai. DSA me ye baar baar lagega!",
        ),
      },
      {
        type: "tip",
        body: t(
          "`unordered_map` is the same idea, but **faster** and not in order. To just check if a key is there, use `cnt.count(key)`.",
          "`unordered_map` भी ऐसा ही है, पर **ज़्यादा तेज़** और क्रम में नहीं। बस key है या नहीं देखने के लिए `cnt.count(key)` लिखो।",
          "`unordered_map` bhi aisa hi hai, par **zyada fast** aur order me nahi. Bas key hai ya nahi dekhne ke liye `cnt.count(key)` likho.",
        ),
      },
    ],
    practice: [
      {
        q: t("`map<char,int> m; m['a']++; m['a']++;` What is `m['a']`?", "`map<char,int> m; m['a']++; m['a']++;` तो `m['a']` क्या है?", "`map<char,int> m; m['a']++; m['a']++;` to `m['a']` kya hai?"),
        options: [t("0", "0", "0"), t("1", "1", "1"), t("2", "2", "2")],
        answer: 2,
        why: t("Starts at 0, then +1, +1 = 2.", "0 से शुरू, फिर +1, +1 = 2।", "0 se shuru, phir +1, +1 = 2."),
      },
      {
        q: t("In a map item `p`, what is `p.first`?", "map की चीज़ `p` में `p.first` क्या है?", "Map ki cheez `p` me `p.first` kya hai?"),
        options: [t("The key", "key", "Key"), t("The value", "value", "Value"), t("The size", "साइज़", "Size")],
        answer: 0,
        why: t("first = key, second = value.", "first = key, second = value।", "first = key, second = value."),
      },
    ],
    tryIt: {
      prompt: t("Type a sentence. The map counts each word.", "एक वाक्य लिखो। map हर शब्द गिनेगा।", "Ek sentence likho. Map har word ginega."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    map<string, int> cnt;
    string w;
    while (cin >> w) cnt[w]++;
    for (auto p : cnt) cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Count each letter", "हर अक्षर गिनो", "Har letter gino"),
        desc: t(
          "Read a word. Using a `map<char,int>`, print each letter and how many times it comes (map keeps them in order).\nInput: `book`\nOutput:\n`b 1`\n`k 1`\n`o 2`",
          "एक शब्द पढ़ो। `map<char,int>` से हर अक्षर और वो कितनी बार आया छापो (map क्रम में रखता है)।\nइनपुट: `book`\nआउटपुट:\n`b 1`\n`k 1`\n`o 2`",
          "Ek word padho. `map<char,int>` se har letter aur wo kitni baar aaya print karo (map order me rakhta hai).\nInput: `book`\nOutput:\n`b 1`\n`k 1`\n`o 2`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    map<char, int> cnt;

    return 0;
}`,
        input: "book",
        expected: "b 1\nk 1\no 2",
        hint: t("`for (char c : s) cnt[c]++;` then `for (auto p : cnt) cout << p.first << \" \" << p.second << \"\\n\";`", "`for (char c : s) cnt[c]++;` फिर `for (auto p : cnt) cout << p.first << \" \" << p.second << \"\\n\";`", "`for (char c : s) cnt[c]++;` phir `for (auto p : cnt) cout << p.first << \" \" << p.second << \"\\n\";`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    map<char, int> cnt;
    for (char c : s) cnt[c]++;
    for (auto p : cnt) cout << p.first << " " << p.second << "\\n";
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 17
  {
    slug: "priority-queue",
    emoji: "👑",
    title: t("Biggest Goes First (priority_queue)", "सबसे बड़ा पहले (priority_queue)", "Sabse Bada Pehle (priority_queue)"),
    intro: t(
      "A `priority_queue` is a special line where the **biggest** one always stands in front — no matter when it came.",
      "`priority_queue` एक खास लाइन है जिसमें **सबसे बड़ा** हमेशा आगे खड़ा होता है — चाहे वो कभी भी आया हो।",
      "`priority_queue` ek khaas line hai jisme **sabse bada** hamesha aage khada hota hai — chahe wo kabhi bhi aaya ho.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "In a race, the medal goes to the **fastest** 🥇, not to whoever came to the ground first. The priority queue always gives you the \"winner\" first.",
          "दौड़ में मेडल **सबसे तेज़** 🥇 को मिलता है, जो पहले मैदान में आया उसे नहीं। priority queue हमेशा \"विजेता\" पहले देता है।",
          "Race me medal **sabse fast** 🥇 ko milta hai, jo pehle ground me aaya use nahi. Priority queue hamesha \"winner\" pehle deta hai.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    priority_queue<int> pq;
    pq.push(5);
    pq.push(1);
    pq.push(8);
    pq.push(3);

    cout << pq.top() << "\\n";   // 8 (the biggest)
    pq.pop();                    // remove 8
    cout << pq.top() << "\\n";   // 5 (next biggest)
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`push(x)` → add x\n`top()` → look at the biggest\n`pop()` → remove the biggest\n`size()`, `empty()` → as usual",
          "`push(x)` → x जोड़ो\n`top()` → सबसे बड़ा देखो\n`pop()` → सबसे बड़ा हटाओ\n`size()`, `empty()` → हमेशा जैसे",
          "`push(x)` → x jodo\n`top()` → sabse bada dekho\n`pop()` → sabse bada hatao\n`size()`, `empty()` → hamesha jaise",
        ),
      },
      { type: "heading", body: t("Smallest first", "सबसे छोटा पहले", "Sabse chhota pehle") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> pq;   // smallest on top
    pq.push(5);
    pq.push(1);
    pq.push(8);
    cout << pq.top() << "\\n";   // 1
    return 0;
}`,
        caption: t(
          "This long line looks scary, but just copy it when you want the **smallest** first.",
          "ये लंबी लाइन डरावनी लगती है, पर जब **सबसे छोटा** पहले चाहिए तो बस कॉपी कर लो।",
          "Ye lambi line daravni lagti hai, par jab **sabse chhota** pehle chahiye to bas copy kar lo.",
        ),
      },
    ],
    practice: [
      {
        q: t("Push 4, 9, 2 into `priority_queue<int>`. What is `top()`?", "`priority_queue<int>` में 4, 9, 2 डाले। `top()` क्या है?", "`priority_queue<int>` me 4, 9, 2 daale. `top()` kya hai?"),
        options: [t("4", "4", "4"), t("9", "9", "9"), t("2", "2", "2")],
        answer: 1,
        why: t("The biggest is always on top.", "सबसे बड़ा हमेशा ऊपर।", "Sabse bada hamesha upar."),
      },
      {
        q: t("With `greater<int>`, what comes on top?", "`greater<int>` के साथ ऊपर क्या आता है?", "`greater<int>` ke saath upar kya aata hai?"),
        options: [t("The biggest", "सबसे बड़ा", "Sabse bada"), t("The smallest", "सबसे छोटा", "Sabse chhota"), t("The first one", "पहला वाला", "Pehla wala")],
        answer: 1,
        why: t("greater<int> flips it: smallest first.", "greater<int> उल्टा कर देता है: सबसे छोटा पहले।", "greater<int> ulta kar deta hai: sabse chhota pehle."),
      },
    ],
    tryIt: {
      prompt: t("Type some scores. They come out from biggest to smallest.", "कुछ स्कोर लिखो। वो सबसे बड़े से छोटे की तरफ़ निकलेंगे।", "Kuch scores likho. Wo sabse bade se chhote ki taraf niklenge."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    priority_queue<int> pq;
    int x;
    while (cin >> x) pq.push(x);
    while (!pq.empty()) {
        cout << pq.top() << " ";
        pq.pop();
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Top two", "टॉप दो", "Top do"),
        desc: t(
          "Read `n` and n numbers. Using a priority_queue, print the biggest and the second biggest.\nInput: `5` / `7 3 9 4 8` → Output: `9 8`",
          "`n` और n नंबर पढ़ो। priority_queue से सबसे बड़ा और दूसरा सबसे बड़ा छापो।\nइनपुट: `5` / `7 3 9 4 8` → आउटपुट: `9 8`",
          "`n` aur n numbers padho. Priority_queue se sabse bada aur doosra sabse bada print karo.\nInput: `5` / `7 3 9 4 8` → Output: `9 8`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    priority_queue<int> pq;

    return 0;
}`,
        input: "5\n7 3 9 4 8",
        expected: "9 8",
        hint: t("Push all. Print `top()`, then `pop()`, then print `top()` again.", "सब push करो। `top()` छापो, फिर `pop()`, फिर से `top()` छापो।", "Sab push karo. `top()` print karo, phir `pop()`, phir se `top()` print karo."),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    priority_queue<int> pq;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        pq.push(x);
    }
    cout << pq.top() << " ";
    pq.pop();
    cout << pq.top();
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 18
  {
    slug: "struct",
    emoji: "🪪",
    title: t("Your Own Box Type (struct)", "अपना खुद का डिब्बा (struct)", "Apna Khud ka Dabba (struct)"),
    intro: t(
      "With `struct` you can make **your own kind of box** that keeps many things together — like an ID card.",
      "`struct` से तुम **अपना खुद का डिब्बा** बना सकते हो जो कई चीज़ें साथ रखे — जैसे ID कार्ड।",
      "`struct` se tum **apna khud ka dabba** bana sakte ho jo kai cheezein saath rakhe — jaise ID card.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your school ID card 🪪 has your **name**, **class** and **roll number** — all on one card. A struct is the design of that card.",
          "तुम्हारे स्कूल ID कार्ड 🪪 पर **नाम**, **क्लास** और **रोल नंबर** — सब एक कार्ड पर। struct उस कार्ड का डिज़ाइन है।",
          "Tumhare school ID card 🪪 pe **naam**, **class** aur **roll number** — sab ek card pe. Struct us card ka design hai.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int roll;
    int marks;
};

int main() {
    Student s;
    s.name = "Isha";
    s.roll = 7;
    s.marks = 92;
    cout << s.name << " " << s.roll << " " << s.marks << "\\n";

    Student t = {"Arjun", 12, 85};   // fill in one line
    cout << t.name << " got " << t.marks << "\\n";
    return 0;
}`,
        caption: t("Use a dot `.` to open the card: `s.name`, `s.marks`.", "कार्ड खोलने के लिए डॉट `.` लगाओ: `s.name`, `s.marks`।", "Card kholne ke liye dot `.` lagao: `s.name`, `s.marks`."),
      },
      { type: "heading", body: t("A bag of cards", "कार्डों का थैला", "Cards ka bag") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    int runs;
};

int main() {
    vector<Player> team = {{"Rohit", 45}, {"Virat", 78}, {"Surya", 62}};
    for (auto p : team) cout << p.name << " made " << p.runs << "\\n";
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "A struct can also have a **maker** (constructor) to fill it quickly:\n`struct Point { int x, y; Point(int a, int b) { x = a; y = b; } };`\nThen `Point p(3, 4);` makes a point at (3, 4). You'll see this in trees and graphs later.",
          "struct में एक **बनाने वाला** (constructor) भी हो सकता है जो उसे जल्दी भरे:\n`struct Point { int x, y; Point(int a, int b) { x = a; y = b; } };`\nफिर `Point p(3, 4);` से (3, 4) पर एक पॉइंट बनता है। आगे trees और graphs में ये दिखेगा।",
          "Struct me ek **banane wala** (constructor) bhi ho sakta hai jo use jaldi bhare:\n`struct Point { int x, y; Point(int a, int b) { x = a; y = b; } };`\nPhir `Point p(3, 4);` se (3, 4) pe ek point banta hai. Aage trees aur graphs me ye dikhega.",
        ),
      },
    ],
    practice: [
      {
        q: t("How do you get the `age` from struct variable `d`?", "struct वेरिएबल `d` से `age` कैसे लें?", "Struct variable `d` se `age` kaise lein?"),
        options: [t("`d.age`", "`d.age`", "`d.age`"), t("`age.d`", "`age.d`", "`age.d`"), t("`d[age]`", "`d[age]`", "`d[age]`")],
        answer: 0,
        why: t("The dot opens the card.", "डॉट कार्ड खोलता है।", "Dot card kholta hai."),
      },
      {
        q: t("Why use a struct?", "struct क्यों लेते हैं?", "Struct kyun lete hain?"),
        options: [t("To keep many things about one item together", "एक चीज़ की कई बातें साथ रखने के लिए", "Ek cheez ki kai baatein saath rakhne ke liye"), t("To repeat code", "कोड दोहराने के लिए", "Code repeat karne ke liye"), t("To take input", "इनपुट लेने के लिए", "Input lene ke liye")],
        answer: 0,
        why: t("Like an ID card: many details, one card.", "ID कार्ड जैसे: कई जानकारी, एक कार्ड।", "ID card jaise: kai details, ek card."),
      },
    ],
    tryIt: {
      prompt: t("Add a new field `city` to the struct and print it.", "struct में नया फ़ील्ड `city` जोड़ो और छापो।", "Struct me naya field `city` jodo aur print karo."),
      code: `#include <bits/stdc++.h>
using namespace std;

struct Pet {
    string name;
    int age;
};

int main() {
    Pet p = {"Sheru", 3};
    cout << p.name << " is " << p.age << " years old\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Make a card", "कार्ड बनाओ", "Card banao"),
        desc: t(
          "Make `struct Book { string title; int pages; };`. Read the title and pages, then print `title has pages pages`.\nInput: `Panchatantra 120` → Output: `Panchatantra has 120 pages`",
          "`struct Book { string title; int pages; };` बनाओ। title और pages पढ़ो, फिर `title has pages pages` छापो।\nइनपुट: `Panchatantra 120` → आउटपुट: `Panchatantra has 120 pages`",
          "`struct Book { string title; int pages; };` banao. Title aur pages padho, phir `title has pages pages` print karo.\nInput: `Panchatantra 120` → Output: `Panchatantra has 120 pages`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

// make struct Book here

int main() {
    Book b;
    // read and print

    return 0;
}`,
        input: "Panchatantra 120",
        expected: "Panchatantra has 120 pages",
        hint: t("`cin >> b.title >> b.pages; cout << b.title << \" has \" << b.pages << \" pages\";`", "`cin >> b.title >> b.pages; cout << b.title << \" has \" << b.pages << \" pages\";`", "`cin >> b.title >> b.pages; cout << b.title << \" has \" << b.pages << \" pages\";`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

struct Book {
    string title;
    int pages;
};

int main() {
    Book b;
    cin >> b.title >> b.pages;
    cout << b.title << " has " << b.pages << " pages";
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 19
  {
    slug: "pointers",
    emoji: "🏠",
    title: t("House Addresses (Pointers)", "घर का पता (Pointer)", "Ghar ka Pata (Pointers)"),
    intro: t(
      "Every box lives at an **address**, like every house has an address. A **pointer** is a paper with that address written on it.",
      "हर डिब्बा किसी **पते** पर रहता है, जैसे हर घर का पता होता है। **Pointer** एक कागज़ है जिस पर वो पता लिखा है।",
      "Har dabba kisi **address** pe rehta hai, jaise har ghar ka address hota hai. **Pointer** ek kaagaz hai jis pe wo address likha hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your friend lives at house number 42 🏠. If I give you a paper saying \"42\", you can **go there** and meet your friend. The paper is the pointer!",
          "तुम्हारा दोस्त मकान नंबर 42 🏠 में रहता है। अगर मैं तुम्हें \"42\" लिखा कागज़ दूँ, तो तुम **वहाँ जाकर** दोस्त से मिल सकते हो। वो कागज़ ही pointer है!",
          "Tumhara dost makaan number 42 🏠 me rehta hai. Agar main tumhe \"42\" likha kaagaz doon, to tum **wahan jaake** dost se mil sakte ho. Wo kaagaz hi pointer hai!",
        ),
      },
      {
        type: "text",
        body: t(
          "Two magic signs:\n`&x` → \"**where** does x live?\" (the address)\n`*p` → \"**go** to the address and look inside\"\nMake a pointer: `int *p = &x;`",
          "दो जादुई निशान:\n`&x` → \"x **कहाँ** रहता है?\" (पता)\n`*p` → \"पते पर **जाओ** और अंदर देखो\"\nPointer बनाओ: `int *p = &x;`",
          "Do magic signs:\n`&x` → \"x **kahan** rehta hai?\" (address)\n`*p` → \"address pe **jao** aur andar dekho\"\nPointer banao: `int *p = &x;`",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int toys = 5;
    int *p = &toys;          // p keeps the address of toys

    cout << *p << "\\n";      // go there and look: 5
    *p = 9;                  // go there and change it
    cout << toys << "\\n";    // 9
    return 0;
}`,
      },
      { type: "heading", body: t("A box that points to the next box", "ऐसा डिब्बा जो अगले डिब्बे की ओर इशारा करे", "Aisa dabba jo agle dabbe ki taraf ishaara kare") },
      {
        type: "text",
        body: t(
          "In DSA, we often make boxes that **hold a number AND the address of the next box**. Like a treasure hunt 🗺️ — each clue tells where the next clue is. `new` makes a fresh box, and `->` opens a box from its address.",
          "DSA में हम अक्सर ऐसे डिब्बे बनाते हैं जिनमें **एक नंबर और अगले डिब्बे का पता** होता है। जैसे खज़ाने की खोज 🗺️ — हर सुराग बताता है अगला सुराग कहाँ है। `new` नया डिब्बा बनाता है, और `->` पते से डिब्बा खोलता है।",
          "DSA me hum aksar aise dabbe banate hain jinme **ek number aur agle dabbe ka address** hota hai. Jaise treasure hunt 🗺️ — har clue batata hai agla clue kahan hai. `new` naya dabba banata hai, aur `->` address se dabba kholta hai.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

struct Box {
    int value;
    Box* next;             // address of the next box
};

int main() {
    Box* a = new Box{10, nullptr};   // nullptr = "no next box"
    Box* b = new Box{20, nullptr};
    a->next = b;                     // box a now points to box b

    cout << a->value << "\\n";        // 10
    cout << a->next->value << "\\n";  // 20 (followed the address)
    return 0;
}`,
        caption: t(
          "`a->value` means \"go to box a and take its value\". `nullptr` means \"points nowhere\" — the end of the hunt.",
          "`a->value` मतलब \"डिब्बे a पर जाओ और उसकी value लो\"। `nullptr` मतलब \"कहीं इशारा नहीं\" — खोज का अंत।",
          "`a->value` matlab \"dabbe a pe jao aur uski value lo\". `nullptr` matlab \"kahin ishaara nahi\" — hunt ka end.",
        ),
      },
      {
        type: "warn",
        body: t(
          "Never open a `nullptr` (like `p->value` when p is nullptr). It's like going to a house that doesn't exist — the program crashes.",
          "`nullptr` को कभी मत खोलो (जैसे p के nullptr होने पर `p->value`)। ये ऐसे घर जाने जैसा है जो है ही नहीं — प्रोग्राम क्रैश हो जाता है।",
          "`nullptr` ko kabhi mat kholo (jaise p ke nullptr hone pe `p->value`). Ye aise ghar jaane jaisa hai jo hai hi nahi — program crash ho jaata hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("What does `&x` give?", "`&x` क्या देता है?", "`&x` kya deta hai?"),
        options: [t("The address of x", "x का पता", "x ka address"), t("x times 2", "x का दोगुना", "x ka double"), t("Nothing", "कुछ नहीं", "Kuch nahi")],
        answer: 0,
        why: t("`&` = where does it live.", "`&` = कहाँ रहता है।", "`&` = kahan rehta hai."),
      },
      {
        q: t("`int x = 4; int *p = &x;` What is `*p`?", "`int x = 4; int *p = &x;` तो `*p` क्या है?", "`int x = 4; int *p = &x;` to `*p` kya hai?"),
        options: [t("An address", "एक पता", "Ek address"), t("4", "4", "4"), t("0", "0", "0")],
        answer: 1,
        why: t("`*p` goes to the address and reads 4.", "`*p` पते पर जाकर 4 पढ़ता है।", "`*p` address pe jaake 4 padhta hai."),
      },
      {
        q: t("What does `nullptr` mean?", "`nullptr` का मतलब?", "`nullptr` ka matlab?"),
        options: [t("Points nowhere", "कहीं इशारा नहीं", "Kahin ishaara nahi"), t("Zero toys", "शून्य खिलौने", "Zero khilone"), t("The first box", "पहला डिब्बा", "Pehla dabba")],
        answer: 0,
        why: t("It's the \"no address\" value.", "ये \"कोई पता नहीं\" वाली वैल्यू है।", "Ye \"koi address nahi\" wali value hai."),
      },
    ],
    tryIt: {
      prompt: t("Follow the chain of three boxes from the first to the last.", "तीन डिब्बों की चेन को पहले से आखिरी तक फ़ॉलो करो।", "Teen dabbon ki chain ko pehle se aakhri tak follow karo."),
      code: `#include <bits/stdc++.h>
using namespace std;

struct Box {
    int value;
    Box* next;
};

int main() {
    Box* c = new Box{3, nullptr};
    Box* b = new Box{2, c};
    Box* a = new Box{1, b};

    for (Box* p = a; p != nullptr; p = p->next) {
        cout << p->value << " -> ";
    }
    cout << "end\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Change through the address", "पते से बदलो", "Address se badlo"),
        desc: t("Read `n`. Using **only** the pointer `p`, add 10 to n. Then print n.\nInput: `5` → Output: `15`", "`n` पढ़ो। **सिर्फ़** pointer `p` से n में 10 जोड़ो। फिर n छापो।\nइनपुट: `5` → आउटपुट: `15`", "`n` padho. **Sirf** pointer `p` se n me 10 jodo. Phir n print karo.\nInput: `5` → Output: `15`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int *p = &n;
    // use *p here

    cout << n;
    return 0;
}`,
        input: "5",
        expected: "15",
        hint: t("`*p = *p + 10;`", "`*p = *p + 10;`", "`*p = *p + 10;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int *p = &n;
    *p = *p + 10;
    cout << n;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 20
  {
    slug: "recursion",
    emoji: "🪆",
    title: t("A Machine That Calls Itself", "खुद को बुलाने वाली मशीन", "Khud ko Bulane Wali Machine"),
    intro: t(
      "A function can **call itself**! This is called **recursion**. It must always know **when to stop**.",
      "एक फ़ंक्शन **खुद को ही बुला** सकता है! इसे **recursion** कहते हैं। उसे हमेशा पता होना चाहिए कि **कब रुकना है**।",
      "Ek function **khud ko hi bula** sakta hai! Ise **recursion** kehte hain. Use hamesha pata hona chahiye ki **kab rukna hai**.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Russian dolls 🪆: open a doll, there is a smaller doll inside. Open that, a smaller one… until the **tiniest doll** that doesn't open. Then you stop!",
          "रूसी गुड़िया 🪆: एक गुड़िया खोलो, अंदर छोटी गुड़िया। उसे खोलो, और छोटी… जब तक **सबसे छोटी गुड़िया** न आ जाए जो खुलती नहीं। तब रुक जाओ!",
          "Russian dolls 🪆: ek doll kholo, andar chhoti doll. Use kholo, aur chhoti… jab tak **sabse chhoti doll** na aa jaye jo khulti nahi. Tab ruk jao!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

void countDown(int n) {
    if (n == 0) {                 // the tiniest doll: STOP
        cout << "Go! 🚀" << "\\n";
        return;
    }
    cout << n << "\\n";
    countDown(n - 1);             // call myself with a smaller number
}

int main() {
    countDown(3);    // 3, 2, 1, Go!
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "Every recursion has **2 parts**:\n1. **Stop part** → when to stop (`if (n == 0) return;`)\n2. **Call part** → call yourself with a **smaller** problem (`countDown(n - 1)`)",
          "हर recursion के **2 हिस्से** होते हैं:\n1. **रुकने वाला हिस्सा** → कब रुकना है (`if (n == 0) return;`)\n2. **बुलाने वाला हिस्सा** → खुद को **छोटे** सवाल के साथ बुलाओ (`countDown(n - 1)`)",
          "Har recursion ke **2 parts** hote hain:\n1. **Rukne wala part** → kab rukna hai (`if (n == 0) return;`)\n2. **Bulane wala part** → khud ko **chhote** sawal ke saath bulao (`countDown(n - 1)`)",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int sumTo(int n) {
    if (n == 0) return 0;          // stop
    return n + sumTo(n - 1);       // n + (sum of the smaller ones)
}

int main() {
    cout << sumTo(4) << "\\n";      // 4 + 3 + 2 + 1 = 10
    return 0;
}`,
      },
      {
        type: "warn",
        body: t(
          "No stop part? The machine calls itself forever, and the program **crashes**. Always write the stop part first!",
          "रुकने वाला हिस्सा नहीं? मशीन खुद को हमेशा बुलाती रहेगी और प्रोग्राम **क्रैश** हो जाएगा। रुकने वाला हिस्सा हमेशा पहले लिखो!",
          "Rukne wala part nahi? Machine khud ko hamesha bulati rahegi aur program **crash** ho jayega. Rukne wala part hamesha pehle likho!",
        ),
      },
    ],
    practice: [
      {
        q: t("What must every recursion have?", "हर recursion में क्या ज़रूर होना चाहिए?", "Har recursion me kya zaroor hona chahiye?"),
        options: [t("A stop part", "रुकने वाला हिस्सा", "Rukne wala part"), t("A loop", "एक लूप", "Ek loop"), t("A vector", "एक vector", "Ek vector")],
        answer: 0,
        why: t("Without it, it never ends.", "इसके बिना ये कभी खत्म नहीं होता।", "Iske bina ye kabhi khatam nahi hota."),
      },
      {
        q: t("`int f(int n) { if (n == 0) return 0; return n + f(n - 1); }` What is `f(3)`?", "`int f(int n) { if (n == 0) return 0; return n + f(n - 1); }` तो `f(3)` क्या है?", "`int f(int n) { if (n == 0) return 0; return n + f(n - 1); }` to `f(3)` kya hai?"),
        options: [t("3", "3", "3"), t("6", "6", "6"), t("0", "0", "0")],
        answer: 1,
        why: t("3 + 2 + 1 + 0 = 6.", "3 + 2 + 1 + 0 = 6।", "3 + 2 + 1 + 0 = 6."),
      },
    ],
    tryIt: {
      prompt: t("Change the number and watch the countdown.", "नंबर बदलो और उल्टी गिनती देखो।", "Number badlo aur countdown dekho."),
      code: `#include <bits/stdc++.h>
using namespace std;

void countDown(int n) {
    if (n == 0) { cout << "Go!\\n"; return; }
    cout << n << " ";
    countDown(n - 1);
}

int main() {
    countDown(5);
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Multiply down", "नीचे तक गुणा", "Neeche tak guna"),
        desc: t(
          "Finish `fact(n)` using recursion: fact(n) = n × fact(n-1), and fact(1) = 1.\nInput: `5` → Output: `120`",
          "recursion से `fact(n)` पूरा करो: fact(n) = n × fact(n-1), और fact(1) = 1।\nइनपुट: `5` → आउटपुट: `120`",
          "Recursion se `fact(n)` poora karo: fact(n) = n × fact(n-1), aur fact(1) = 1.\nInput: `5` → Output: `120`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

long long fact(int n) {
    // stop part

    // call part
}

int main() {
    int n;
    cin >> n;
    cout << fact(n);
    return 0;
}`,
        input: "5",
        expected: "120",
        hint: t("`if (n <= 1) return 1; return n * fact(n - 1);`", "`if (n <= 1) return 1; return n * fact(n - 1);`", "`if (n <= 1) return 1; return n * fact(n - 1);`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

long long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main() {
    int n;
    cin >> n;
    cout << fact(n);
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 21
  {
    slug: "grid",
    emoji: "🍫",
    title: t("Rows and Columns (2D vector)", "पंक्ति और कॉलम (2D vector)", "Rows aur Columns (2D vector)"),
    intro: t(
      "Sometimes we need a **table** — rows and columns. A vector inside a vector makes a table!",
      "कभी-कभी हमें **टेबल** चाहिए — पंक्तियाँ और कॉलम। vector के अंदर vector से टेबल बनती है!",
      "Kabhi kabhi hume **table** chahiye — rows aur columns. Vector ke andar vector se table banti hai!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A chocolate bar 🍫 has rows and columns of little squares. To point at one square you say **which row** and **which column**: like row 1, column 2.",
          "चॉकलेट बार 🍫 में छोटे टुकड़ों की पंक्तियाँ और कॉलम होते हैं। एक टुकड़ा बताने के लिए कहते हो **कौन सी पंक्ति** और **कौन सा कॉलम**: जैसे पंक्ति 1, कॉलम 2।",
          "Chocolate bar 🍫 me chhote tukdon ki rows aur columns hote hain. Ek tukda batane ke liye kehte ho **kaun si row** aur **kaun sa column**: jaise row 1, column 2.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int rows = 2, cols = 3;
    vector<vector<int>> g(rows, vector<int>(cols, 0));   // 2 rows, 3 columns, all 0

    g[0][1] = 5;     // row 0, column 1
    g[1][2] = 8;     // row 1, column 2

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) cout << g[r][c] << " ";
        cout << "\\n";
    }
    return 0;
}`,
        caption: t(
          "`g[r][c]` → first the **row**, then the **column**. Both start from 0.",
          "`g[r][c]` → पहले **पंक्ति**, फिर **कॉलम**। दोनों 0 से शुरू।",
          "`g[r][c]` → pehle **row**, phir **column**. Dono 0 se shuru.",
        ),
      },
      {
        type: "tip",
        body: t(
          "Remember this one line — it makes a table of zeros:\n`vector<vector<int>> g(R, vector<int>(C, 0));`\nR = how many rows, C = how many columns.",
          "ये एक लाइन याद रखो — ये शून्य वाली टेबल बनाती है:\n`vector<vector<int>> g(R, vector<int>(C, 0));`\nR = कितनी पंक्तियाँ, C = कितने कॉलम।",
          "Ye ek line yaad rakho — ye zero wali table banati hai:\n`vector<vector<int>> g(R, vector<int>(C, 0));`\nR = kitni rows, C = kitne columns.",
        ),
      },
      { type: "heading", body: t("Reading a table", "टेबल पढ़ना", "Table padhna") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int R, C;
    cin >> R >> C;                       // 2 3
    vector<vector<int>> g(R, vector<int>(C));
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> g[r][c];   // 1 2 3 / 4 5 6

    cout << g[1][0] << "\\n";             // row 1, column 0 → 4
    return 0;
}`,
        caption: t("Input: `2 3` then `1 2 3` and `4 5 6`.", "इनपुट: `2 3` फिर `1 2 3` और `4 5 6`।", "Input: `2 3` phir `1 2 3` aur `4 5 6`."),
      },
    ],
    practice: [
      {
        q: t("In `g[2][5]`, which number is the row?", "`g[2][5]` में पंक्ति कौन सी है?", "`g[2][5]` me row kaun si hai?"),
        options: [t("2", "2", "2"), t("5", "5", "5"), t("7", "7", "7")],
        answer: 0,
        why: t("First the row, then the column.", "पहले पंक्ति, फिर कॉलम।", "Pehle row, phir column."),
      },
      {
        q: t("`vector<vector<int>> g(3, vector<int>(4, 0));` How many rows?", "`vector<vector<int>> g(3, vector<int>(4, 0));` कितनी पंक्तियाँ?", "`vector<vector<int>> g(3, vector<int>(4, 0));` kitni rows?"),
        options: [t("3", "3", "3"), t("4", "4", "4"), t("12", "12", "12")],
        answer: 0,
        why: t("3 rows, each with 4 columns.", "3 पंक्तियाँ, हर एक में 4 कॉलम।", "3 rows, har ek me 4 columns."),
      },
    ],
    tryIt: {
      prompt: t("Make a 3×3 table where each box has row + column.", "3×3 टेबल बनाओ जिसमें हर खाने में row + column हो।", "3×3 table banao jisme har khaane me row + column ho."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<vector<int>> g(3, vector<int>(3));
    for (int r = 0; r < 3; r++)
        for (int c = 0; c < 3; c++) g[r][c] = r + c;
    for (auto row : g) {
        for (int x : row) cout << x << " ";
        cout << "\\n";
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Print the table", "टेबल छापो", "Table print karo"),
        desc: t(
          "Read R, C and a table of numbers. Print the table back, then the number at row 0, column C-1 on the last line.\nInput:\n`2 3`\n`1 2 3`\n`4 5 6`\nOutput:\n`1 2 3`\n`4 5 6`\n`3`",
          "R, C और नंबरों की टेबल पढ़ो। टेबल वापस छापो, फिर आखिरी लाइन में पंक्ति 0, कॉलम C-1 वाला नंबर।\nइनपुट:\n`2 3`\n`1 2 3`\n`4 5 6`\nआउटपुट:\n`1 2 3`\n`4 5 6`\n`3`",
          "R, C aur numbers ki table padho. Table wapas print karo, phir last line me row 0, column C-1 wala number.\nInput:\n`2 3`\n`1 2 3`\n`4 5 6`\nOutput:\n`1 2 3`\n`4 5 6`\n`3`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int R, C;
    cin >> R >> C;
    vector<vector<int>> g(R, vector<int>(C));

    return 0;
}`,
        input: "2 3\n1 2 3\n4 5 6",
        expected: "1 2 3\n4 5 6\n3",
        hint: t("Two loops to read, two loops to print (with \"\\n\" after each row), then `cout << g[0][C - 1];`", "पढ़ने के लिए दो लूप, छापने के लिए दो लूप (हर पंक्ति के बाद \"\\n\"), फिर `cout << g[0][C - 1];`", "Padhne ke liye do loops, print ke liye do loops (har row ke baad \"\\n\"), phir `cout << g[0][C - 1];`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int R, C;
    cin >> R >> C;
    vector<vector<int>> g(R, vector<int>(C));
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) cin >> g[r][c];
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) cout << g[r][c] << " ";
        cout << "\\n";
    }
    cout << g[0][C - 1];
    return 0;
}`,
      },
    ],
  },
];
