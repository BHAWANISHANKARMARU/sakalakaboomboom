import { t, type Chapter } from "./types";

export const cppPart2: Chapter[] = [
  // ───────────────────────── 6
  {
    slug: "if-else",
    emoji: "🚦",
    title: t("Making Decisions: if / else", "फ़ैसले लेना: if / else", "Decision lena: if / else"),
    intro: t(
      "Teach the computer to choose: **if** something is true do this, **else** do that.",
      "कंप्यूटर को चुनना सिखाओ: **अगर (if)** कुछ सही है तो ये करो, **वरना (else)** वो करो।",
      "Computer ko choose karna sikhao: **agar (if)** kuch sahi hai to ye karo, **warna (else)** wo karo.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Mummy says: \"**If** it is raining, take an umbrella ☂️. **Else**, wear a cap 🧢.\" You check the sky and decide. That is exactly an if-else!",
          "मम्मी कहती हैं: \"**अगर** बारिश हो रही है तो छाता ले जाओ ☂️। **वरना** टोपी पहन लो 🧢।\" तुम आसमान देखकर फ़ैसला करते हो। यही तो if-else है!",
          "Mummy kehti hain: \"**Agar** baarish ho rahi hai to chhata le jao ☂️. **Warna** topi pehen lo 🧢.\" Tum aasmaan dekh ke decide karte ho. Yahi to if-else hai!",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int marks;
    cin >> marks;

    if (marks >= 33) {
        cout << "Pass 🎉" << endl;
    } else {
        cout << "Fail, try again 💪" << endl;
    }
    return 0;
}`,
        caption: t(
          "The condition goes inside `( )`. The code inside `{ }` runs only when the condition is true.",
          "शर्त `( )` के अंदर लिखते हैं। `{ }` के अंदर का कोड तभी चलता है जब शर्त सही हो।",
          "Condition `( )` ke andar likhte hain. `{ }` ke andar ka code tabhi chalta hai jab condition sahi ho.",
        ),
      },
      { type: "heading", body: t("Many choices: else if", "कई विकल्प: else if", "Kai options: else if") },
      {
        type: "text",
        body: t(
          "When there are more than two paths, use `else if`. The computer checks from top to bottom and runs the **first** one that is true.",
          "जब दो से ज़्यादा रास्ते हों तो `else if` लगाओ। कंप्यूटर ऊपर से नीचे जाँचता है और **पहला** सही वाला चलाता है।",
          "Jab do se zyada raaste hon to `else if` lagao. Computer upar se neeche check karta hai aur **pehla** sahi wala chalata hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int marks = 82;

    if (marks >= 90) {
        cout << "Grade A+" << endl;
    } else if (marks >= 75) {
        cout << "Grade A" << endl;
    } else if (marks >= 50) {
        cout << "Grade B" << endl;
    } else {
        cout << "Grade C" << endl;
    }
    return 0;
}`,
      },
      { type: "heading", body: t("Combining conditions", "शर्तें जोड़ना", "Conditions jodna") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int age = 15;
    bool hasTicket = true;

    if (age >= 12 && hasTicket) {
        cout << "You can watch the movie 🍿" << endl;
    }

    int n = 7;
    if (n % 2 == 0) cout << n << " is even" << endl;
    else cout << n << " is odd" << endl;
    return 0;
}`,
        caption: t(
          "Trick: a number is **even** if `n % 2 == 0` (no remainder when divided by 2).",
          "ट्रिक: नंबर **सम (even)** है अगर `n % 2 == 0` (2 से भाग देने पर कुछ न बचे)।",
          "Trick: number **even** hai agar `n % 2 == 0` (2 se bhaag dene pe kuch na bache).",
        ),
      },
      {
        type: "warn",
        body: t(
          "Never put `;` right after `if (...)`. `if (x > 5);` ends the if immediately and your block always runs!",
          "`if (...)` के तुरंत बाद `;` कभी मत लगाओ। `if (x > 5);` से if वहीं खत्म हो जाता है और तुम्हारा कोड हमेशा चल जाता है!",
          "`if (...)` ke turant baad `;` kabhi mat lagao. `if (x > 5);` se if wahin khatam ho jaata hai aur tumhara code hamesha chal jaata hai!",
        ),
      },
    ],
    practice: [
      {
        q: t("`int x = 10; if (x > 5) cout << \"Big\"; else cout << \"Small\";` prints…", "`int x = 10; if (x > 5) cout << \"Big\"; else cout << \"Small\";` क्या छापेगा?", "`int x = 10; if (x > 5) cout << \"Big\"; else cout << \"Small\";` kya print karega?"),
        options: [t("Big", "Big", "Big"), t("Small", "Small", "Small"), t("BigSmall", "BigSmall", "BigSmall"), t("Nothing", "कुछ नहीं", "Kuch nahi")],
        answer: 0,
        why: t("10 > 5 is true, so the if-part runs.", "10 > 5 सही है, तो if वाला हिस्सा चलता है।", "10 > 5 sahi hai, to if wala part chalta hai."),
      },
      {
        q: t("How do you check if `n` is even?", "`n` सम (even) है ये कैसे जाँचें?", "`n` even hai ye kaise check karein?"),
        options: [t("`n / 2 == 0`", "`n / 2 == 0`", "`n / 2 == 0`"), t("`n % 2 == 0`", "`n % 2 == 0`", "`n % 2 == 0`"), t("`n % 2 == 1`", "`n % 2 == 1`", "`n % 2 == 1`"), t("`n == 2`", "`n == 2`", "`n == 2`")],
        answer: 1,
        why: t("Even numbers leave remainder 0 when divided by 2.", "सम नंबर को 2 से भाग देने पर शेष 0 बचता है।", "Even numbers ko 2 se bhaag dene pe remainder 0 bachta hai."),
      },
      {
        q: t("In an if / else if chain, how many blocks run?", "if / else if की चेन में कितने ब्लॉक चलते हैं?", "if / else if ki chain me kitne blocks chalte hain?"),
        options: [t("All true ones", "सारे सही वाले", "Saare sahi wale"), t("Only the first true one", "सिर्फ़ पहला सही वाला", "Sirf pehla sahi wala"), t("Only the last one", "सिर्फ़ आखिरी", "Sirf aakhri"), t("None", "कोई नहीं", "Koi nahi")],
        answer: 1,
        why: t("As soon as one condition is true, the rest are skipped.", "जैसे ही एक शर्त सही होती है, बाकी छोड़ दी जाती हैं।", "Jaise hi ek condition sahi hoti hai, baaki skip ho jaati hain."),
      },
    ],
    tryIt: {
      prompt: t("Enter a temperature. Change the numbers and messages to make your own weather app!", "तापमान डालो। नंबर और मैसेज बदलकर अपना मौसम ऐप बनाओ!", "Temperature daalo. Numbers aur messages badal ke apna weather app banao!"),
      code: `#include <iostream>
using namespace std;

int main() {
    int temp;
    cin >> temp;
    if (temp > 35) cout << "Very hot! Drink water 🥵" << endl;
    else if (temp > 20) cout << "Nice weather 😎" << endl;
    else cout << "Cold! Wear a sweater 🧥" << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Even or Odd", "सम या विषम", "Even ya Odd"),
        desc: t("Read a number. Print `Even` if it is even, otherwise `Odd`.\nInput: `14`", "एक नंबर पढ़ो। सम हो तो `Even`, नहीं तो `Odd` छापो।\nइनपुट: `14`", "Ek number padho. Even ho to `Even`, nahi to `Odd` print karo.\nInput: `14`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    return 0;
}`,
        input: "14",
        expected: "Even",
        hint: t("`if (n % 2 == 0)`", "`if (n % 2 == 0)`", "`if (n % 2 == 0)`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) cout << "Even";
    else cout << "Odd";
    return 0;
}`,
      },
      {
        title: t("Biggest of three", "तीनों में सबसे बड़ा", "Teeno me sabse bada"),
        desc: t("Read 3 numbers and print the biggest one.\nInput: `12 45 30` → Output: `45`", "3 नंबर पढ़ो और सबसे बड़ा छापो।\nइनपुट: `12 45 30` → आउटपुट: `45`", "3 numbers padho aur sabse bada print karo.\nInput: `12 45 30` → Output: `45`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;

    return 0;
}`,
        input: "12 45 30",
        expected: "45",
        hint: t("`if (a >= b && a >= c)` → a is biggest. `else if (b >= c)` → b. else → c.", "`if (a >= b && a >= c)` → a सबसे बड़ा। `else if (b >= c)` → b। वरना → c।", "`if (a >= b && a >= c)` → a sabse bada. `else if (b >= c)` → b. warna → c."),
        solution: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (a >= b && a >= c) cout << a;
    else if (b >= c) cout << b;
    else cout << c;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 7
  {
    slug: "switch",
    emoji: "🎛️",
    title: t("Switch Case", "Switch Case", "Switch Case"),
    intro: t(
      "When one value can match many fixed options (like a TV remote button), `switch` is cleaner than many if-else.",
      "जब एक वैल्यू कई तय विकल्पों से मिल सकती है (जैसे टीवी रिमोट का बटन), तो `switch` कई if-else से ज़्यादा साफ़ है।",
      "Jab ek value kai fixed options se match ho sakti hai (jaise TV remote ka button), to `switch` kai if-else se zyada clean hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "TV remote: press 1 → News, press 2 → Cartoons, press 3 → Sports, anything else → \"No channel\". The TV **switches** based on the button.",
          "टीवी रिमोट: 1 दबाओ → न्यूज़, 2 → कार्टून, 3 → खेल, कुछ और → \"चैनल नहीं\"। बटन के हिसाब से टीवी **switch** होता है।",
          "TV remote: 1 dabao → News, 2 → Cartoons, 3 → Sports, kuch aur → \"Channel nahi\". Button ke hisaab se TV **switch** hota hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int button;
    cin >> button;

    switch (button) {
        case 1:
            cout << "News 📰" << endl;
            break;
        case 2:
            cout << "Cartoons 🐭" << endl;
            break;
        case 3:
            cout << "Sports ⚽" << endl;
            break;
        default:
            cout << "No channel" << endl;
    }
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`switch (x)` → look at x.\n`case 1:` → if x is 1, start here.\n`break;` → stop and leave the switch.\n`default:` → runs when no case matches (like `else`).",
          "`switch (x)` → x को देखो।\n`case 1:` → अगर x 1 है तो यहाँ से शुरू करो।\n`break;` → रुको और switch से बाहर निकलो।\n`default:` → जब कोई case न मिले तब चलता है (`else` जैसा)।",
          "`switch (x)` → x ko dekho.\n`case 1:` → agar x 1 hai to yahan se shuru karo.\n`break;` → ruko aur switch se bahar niklo.\n`default:` → jab koi case match na ho tab chalta hai (`else` jaisa).",
        ),
      },
      {
        type: "warn",
        body: t(
          "Forgot `break`? The computer keeps running into the next cases too! This is called **fall-through**.",
          "`break` भूल गए? तो कंप्यूटर अगले case भी चलाता चला जाएगा! इसे **fall-through** कहते हैं।",
          "`break` bhool gaye? To computer agle cases bhi chalata chala jayega! Ise **fall-through** kehte hain.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    char op = '*';
    int a = 6, b = 3;
    switch (op) {
        case '+': cout << a + b; break;
        case '-': cout << a - b; break;
        case '*': cout << a * b; break;
        case '/': cout << a / b; break;
        default: cout << "Unknown";
    }
    return 0;
}`,
        caption: t("`switch` works with `int` and `char` (not with `string` or `double`).", "`switch` `int` और `char` के साथ चलता है (`string` या `double` के साथ नहीं)।", "`switch` `int` aur `char` ke saath chalta hai (`string` ya `double` ke saath nahi)."),
      },
    ],
    practice: [
      {
        q: t("What does `break` do inside a switch?", "switch के अंदर `break` क्या करता है?", "switch ke andar `break` kya karta hai?"),
        options: [t("Breaks the computer", "कंप्यूटर तोड़ देता है", "Computer tod deta hai"), t("Exits the switch", "switch से बाहर निकालता है", "switch se bahar nikaalta hai"), t("Restarts the program", "प्रोग्राम फिर से शुरू करता है", "Program phir se shuru karta hai"), t("Skips one case", "एक case छोड़ता है", "Ek case skip karta hai")],
        answer: 1,
        why: t("`break` stops and jumps out of the switch.", "`break` रुककर switch से बाहर कूद जाता है।", "`break` ruk ke switch se bahar kood jaata hai."),
      },
      {
        q: t("Which part runs when no case matches?", "कोई case न मिले तो कौन सा हिस्सा चलता है?", "Koi case match na ho to kaun sa part chalta hai?"),
        options: [t("`else`", "`else`", "`else`"), t("`default`", "`default`", "`default`"), t("`case 0`", "`case 0`", "`case 0`"), t("Nothing ever", "कभी कुछ नहीं", "Kabhi kuch nahi")],
        answer: 1,
        why: t("`default` is the switch's version of `else`.", "`default` switch का `else` है।", "`default` switch ka `else` hai."),
      },
    ],
    tryIt: {
      prompt: t("Type a day number 1-7 and see the day name. Add the missing days!", "1-7 में से दिन का नंबर डालो और दिन का नाम देखो। बचे हुए दिन जोड़ो!", "1-7 me se din ka number daalo aur din ka naam dekho. Bache hue din jodo!"),
      code: `#include <iostream>
using namespace std;

int main() {
    int d;
    cin >> d;
    switch (d) {
        case 1: cout << "Monday"; break;
        case 2: cout << "Tuesday"; break;
        case 3: cout << "Wednesday"; break;
        default: cout << "Add more days!";
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Mini calculator", "छोटा कैलकुलेटर", "Mini calculator"),
        desc: t(
          "Read `a op b` (like `12 - 5`). Use switch on `op` to print the answer. Support `+ - * /`.\nInput: `12 - 5` → Output: `7`",
          "`a op b` पढ़ो (जैसे `12 - 5`)। `op` पर switch लगाकर जवाब छापो। `+ - * /` चलने चाहिए।\nइनपुट: `12 - 5` → आउटपुट: `7`",
          "`a op b` padho (jaise `12 - 5`). `op` pe switch laga ke answer print karo. `+ - * /` chalne chahiye.\nInput: `12 - 5` → Output: `7`",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    char op;
    cin >> a >> op >> b;

    return 0;
}`,
        input: "12 - 5",
        expected: "7",
        hint: t("`switch (op) { case '+': cout << a + b; break; ... }`", "`switch (op) { case '+': cout << a + b; break; ... }`", "`switch (op) { case '+': cout << a + b; break; ... }`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    char op;
    cin >> a >> op >> b;
    switch (op) {
        case '+': cout << a + b; break;
        case '-': cout << a - b; break;
        case '*': cout << a * b; break;
        case '/': cout << a / b; break;
        default: cout << "Invalid";
    }
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 8
  {
    slug: "loops",
    emoji: "🔁",
    title: t("Loops: for, while, do-while", "लूप: for, while, do-while", "Loops: for, while, do-while"),
    intro: t(
      "Want to print something 100 times? Don't write 100 lines! A **loop** repeats code again and again for you.",
      "कुछ 100 बार छापना है? 100 लाइनें मत लिखो! **लूप** तुम्हारे लिए कोड बार-बार दोहराता है।",
      "Kuch 100 baar print karna hai? 100 lines mat likho! **Loop** tumhare liye code baar baar repeat karta hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your teacher says \"Run 5 rounds of the ground 🏃\". You count: round 1, round 2… round 5, then stop. A loop does the same — repeats and counts.",
          "टीचर कहते हैं \"मैदान के 5 चक्कर लगाओ 🏃\"। तुम गिनते हो: चक्कर 1, चक्कर 2… चक्कर 5, फिर रुक जाते हो। लूप भी यही करता है — दोहराता और गिनता है।",
          "Teacher kehte hain \"Ground ke 5 chakkar lagao 🏃\". Tum ginte ho: chakkar 1, chakkar 2… chakkar 5, phir ruk jaate ho. Loop bhi yahi karta hai — repeat karta aur ginta hai.",
        ),
      },
      { type: "heading", body: t("The for loop", "for लूप", "for loop") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << "Round " << i << endl;
    }
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`for (start; condition; change)` has 3 parts:\n**Start** `int i = 1` → begin counting from 1.\n**Condition** `i <= 5` → keep going while this is true.\n**Change** `i++` → add 1 after every round.",
          "`for (शुरुआत; शर्त; बदलाव)` के 3 हिस्से हैं:\n**शुरुआत** `int i = 1` → 1 से गिनना शुरू करो।\n**शर्त** `i <= 5` → जब तक ये सही है, चलते रहो।\n**बदलाव** `i++` → हर चक्कर के बाद 1 जोड़ो।",
          "`for (start; condition; change)` ke 3 parts hain:\n**Start** `int i = 1` → 1 se ginna shuru karo.\n**Condition** `i <= 5` → jab tak ye sahi hai, chalte raho.\n**Change** `i++` → har round ke baad 1 jodo.",
        ),
      },
      { type: "heading", body: t("The while loop", "while लूप", "while loop") },
      {
        type: "text",
        body: t(
          "`while` keeps repeating **as long as** the condition is true. Use it when you don't know in advance how many times.",
          "`while` तब **तक** दोहराता रहता है जब तक शर्त सही है। इसे तब लो जब पहले से न पता हो कि कितनी बार चलाना है।",
          "`while` tab **tak** repeat karta rehta hai jab tak condition sahi hai. Ise tab use karo jab pehle se pata na ho ki kitni baar chalana hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int n = 1234, digits = 0;
    while (n > 0) {
        n = n / 10;     // remove last digit
        digits++;
    }
    cout << "Digits: " << digits << endl;   // 4
    return 0;
}`,
      },
      { type: "heading", body: t("do-while: runs at least once", "do-while: कम से कम एक बार चलता है", "do-while: kam se kam ek baar chalta hai") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int i = 10;
    do {
        cout << "This prints once even though i > 5" << endl;
    } while (i <= 5);
    return 0;
}`,
      },
      { type: "heading", body: t("break and continue", "break और continue", "break aur continue") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i == 3) continue;   // skip 3
        if (i == 7) break;      // stop completely at 7
        cout << i << " ";
    }
    // Output: 1 2 4 5 6
    return 0;
}`,
      },
      {
        type: "warn",
        body: t(
          "If the condition never becomes false, the loop runs forever — an **infinite loop**! Always make sure something changes (like `i++`).",
          "अगर शर्त कभी गलत नहीं होती, तो लूप हमेशा चलता रहेगा — **infinite loop**! हमेशा पक्का करो कि कुछ बदल रहा है (जैसे `i++`)।",
          "Agar condition kabhi false nahi hoti, to loop hamesha chalta rahega — **infinite loop**! Hamesha pakka karo ki kuch badal raha hai (jaise `i++`).",
        ),
      },
    ],
    practice: [
      {
        q: t("How many times does `for (int i = 0; i < 4; i++)` run?", "`for (int i = 0; i < 4; i++)` कितनी बार चलेगा?", "`for (int i = 0; i < 4; i++)` kitni baar chalega?"),
        options: [t("3", "3", "3"), t("4", "4", "4"), t("5", "5", "5"), t("Forever", "हमेशा", "Hamesha")],
        answer: 1,
        why: t("i = 0, 1, 2, 3 → 4 times.", "i = 0, 1, 2, 3 → 4 बार।", "i = 0, 1, 2, 3 → 4 baar."),
      },
      {
        q: t("Which loop always runs at least once?", "कौन सा लूप कम से कम एक बार ज़रूर चलता है?", "Kaun sa loop kam se kam ek baar zaroor chalta hai?"),
        options: [t("for", "for", "for"), t("while", "while", "while"), t("do-while", "do-while", "do-while"), t("None", "कोई नहीं", "Koi nahi")],
        answer: 2,
        why: t("do-while runs the body first, then checks.", "do-while पहले कोड चलाता है, फिर जाँचता है।", "do-while pehle code chalata hai, phir check karta hai."),
      },
      {
        q: t("What does `continue` do?", "`continue` क्या करता है?", "`continue` kya karta hai?"),
        options: [t("Stops the loop", "लूप रोक देता है", "Loop rok deta hai"), t("Skips to the next round", "अगले चक्कर पर चला जाता है", "Agle round pe chala jaata hai"), t("Restarts from i = 0", "i = 0 से फिर शुरू", "i = 0 se phir shuru"), t("Prints a line", "एक लाइन छापता है", "Ek line print karta hai")],
        answer: 1,
        why: t("`continue` skips the rest of this round and moves on.", "`continue` इस चक्कर का बाकी हिस्सा छोड़कर आगे बढ़ जाता है।", "`continue` is round ka baaki part chhod ke aage badh jaata hai."),
      },
    ],
    tryIt: {
      prompt: t("Enter a number to see its multiplication table. Try 7, 12, 19!", "कोई नंबर डालो और उसका पहाड़ा देखो। 7, 12, 19 आज़माओ!", "Koi number daalo aur uska table dekho. 7, 12, 19 try karo!"),
      code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= 10; i++) {
        cout << n << " x " << i << " = " << n * i << endl;
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Count to N", "N तक गिनो", "N tak gino"),
        desc: t("Read `n` and print numbers from 1 to n separated by spaces.\nInput: `6` → Output: `1 2 3 4 5 6`", "`n` पढ़ो और 1 से n तक नंबर स्पेस देकर छापो।\nइनपुट: `6` → आउटपुट: `1 2 3 4 5 6`", "`n` padho aur 1 se n tak numbers space deke print karo.\nInput: `6` → Output: `1 2 3 4 5 6`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    return 0;
}`,
        input: "6",
        expected: "1 2 3 4 5 6",
        hint: t("`for (int i = 1; i <= n; i++) cout << i << \" \";`", "`for (int i = 1; i <= n; i++) cout << i << \" \";`", "`for (int i = 1; i <= n; i++) cout << i << \" \";`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cout << i << " ";
    return 0;
}`,
      },
      {
        title: t("Sum 1 to N", "1 से N तक का जोड़", "1 se N tak ka sum"),
        desc: t("Read `n` and print 1 + 2 + … + n.\nInput: `100` → Output: `5050`", "`n` पढ़ो और 1 + 2 + … + n छापो।\nइनपुट: `100` → आउटपुट: `5050`", "`n` padho aur 1 + 2 + … + n print karo.\nInput: `100` → Output: `5050`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n, sum = 0;
    cin >> n;

    cout << sum;
    return 0;
}`,
        input: "100",
        expected: "5050",
        hint: t("Inside the loop do `sum += i;`", "लूप के अंदर `sum += i;` करो।", "Loop ke andar `sum += i;` karo."),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n, sum = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) sum += i;
    cout << sum;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 9
  {
    slug: "patterns",
    emoji: "⭐",
    title: t("Nested Loops & Star Patterns", "लूप के अंदर लूप और स्टार पैटर्न", "Nested Loops aur Star Patterns"),
    intro: t(
      "A loop inside a loop! Use it to draw beautiful star patterns — a favourite in exams and interviews.",
      "लूप के अंदर लूप! इससे सुंदर स्टार पैटर्न बनाओ — परीक्षा और इंटरव्यू का पसंदीदा सवाल।",
      "Loop ke andar loop! Isse sundar star patterns banao — exams aur interviews ka favourite sawal.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A clock ⏰: the hour hand moves once, and in that time the minute hand goes around 60 times. Outer loop = hours, inner loop = minutes.",
          "घड़ी ⏰: घंटे की सुई एक बार चलती है, और उतने में मिनट की सुई 60 बार घूमती है। बाहरी लूप = घंटे, अंदर का लूप = मिनट।",
          "Ghadi ⏰: ghante ki sui ek baar chalti hai, aur utne me minute ki sui 60 baar ghoomti hai. Bahar wala loop = ghante, andar wala loop = minute.",
        ),
      },
      {
        type: "text",
        body: t(
          "Golden rule for patterns: **outer loop = rows** (lines), **inner loop = what to print in each row**. After the inner loop, print `endl`.",
          "पैटर्न का सुनहरा नियम: **बाहरी लूप = पंक्तियाँ (लाइनें)**, **अंदर का लूप = हर लाइन में क्या छापना है**। अंदर वाले लूप के बाद `endl` छापो।",
          "Patterns ka golden rule: **bahar wala loop = rows** (lines), **andar wala loop = har row me kya print karna hai**. Andar wale loop ke baad `endl` print karo.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    // Square of stars
    for (int row = 1; row <= 4; row++) {
        for (int col = 1; col <= 4; col++) {
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}`,
      },
      { type: "heading", body: t("Right triangle", "समकोण त्रिभुज", "Right triangle") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int n = 5;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {   // row i has i stars
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}`,
        caption: t("Row 1 → 1 star, row 2 → 2 stars… so the inner loop goes up to `i`.", "पंक्ति 1 → 1 स्टार, पंक्ति 2 → 2 स्टार… तो अंदर का लूप `i` तक जाता है।", "Row 1 → 1 star, row 2 → 2 stars… to andar wala loop `i` tak jaata hai."),
      },
      { type: "heading", body: t("Number triangle", "नंबर त्रिभुज", "Number triangle") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) cout << j << " ";
        cout << endl;
    }
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "Stuck on a pattern? Draw it on paper, write row number and how many stars in each row. The relation (like stars = row) becomes your inner loop limit.",
          "पैटर्न में अटक गए? कागज़ पर बनाओ, हर पंक्ति का नंबर और उसमें कितने स्टार हैं लिखो। जो रिश्ता बने (जैसे स्टार = पंक्ति) वही अंदर वाले लूप की सीमा है।",
          "Pattern me atak gaye? Kaagaz pe banao, har row ka number aur usme kitne stars hain likho. Jo relation bane (jaise stars = row) wahi andar wale loop ki limit hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("In a pattern, the outer loop usually controls…", "पैटर्न में बाहरी लूप आमतौर पर किसे संभालता है?", "Pattern me bahar wala loop usually kise control karta hai?"),
        options: [t("Rows", "पंक्तियाँ", "Rows"), t("Colours", "रंग", "Colours"), t("Speed", "स्पीड", "Speed"), t("Nothing", "कुछ नहीं", "Kuch nahi")],
        answer: 0,
        why: t("Outer = rows, inner = items in each row.", "बाहरी = पंक्तियाँ, अंदर = हर पंक्ति की चीज़ें।", "Bahar = rows, andar = har row ki cheezein."),
      },
      {
        q: t("Outer loop runs 3 times, inner loop runs 4 times each. Total prints?", "बाहरी लूप 3 बार, अंदर का हर बार 4 बार चलता है। कुल कितनी बार छपेगा?", "Bahar wala loop 3 baar, andar wala har baar 4 baar chalta hai. Total kitni baar print hoga?"),
        options: [t("7", "7", "7"), t("12", "12", "12"), t("4", "4", "4"), t("3", "3", "3")],
        answer: 1,
        why: t("3 × 4 = 12.", "3 × 4 = 12।", "3 × 4 = 12."),
      },
    ],
    tryIt: {
      prompt: t("Enter a size and see an inverted triangle. Can you change it to print numbers instead?", "साइज़ डालो और उल्टा त्रिभुज देखो। क्या तुम इसे नंबर छापने वाला बना सकते हो?", "Size daalo aur ulta triangle dekho. Kya tum ise numbers print karne wala bana sakte ho?"),
      code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = n; i >= 1; i--) {
        for (int j = 1; j <= i; j++) cout << "* ";
        cout << endl;
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Star triangle", "स्टार त्रिभुज", "Star triangle"),
        desc: t(
          "Read `n` and print a triangle with `*` (no spaces between stars).\nInput: `4`\nOutput:\n`*`\n`**`\n`***`\n`****`",
          "`n` पढ़ो और `*` से त्रिभुज छापो (स्टार के बीच स्पेस नहीं)।\nइनपुट: `4`\nआउटपुट:\n`*`\n`**`\n`***`\n`****`",
          "`n` padho aur `*` se triangle print karo (stars ke beech space nahi).\nInput: `4`\nOutput:\n`*`\n`**`\n`***`\n`****`",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    return 0;
}`,
        input: "4",
        expected: "*\n**\n***\n****",
        hint: t("Outer `i` from 1 to n, inner `j` from 1 to i printing `*`, then `endl`.", "बाहरी `i` 1 से n, अंदर `j` 1 से i तक `*` छापो, फिर `endl`।", "Bahar `i` 1 se n, andar `j` 1 se i tak `*` print karo, phir `endl`."),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << "*";
        cout << endl;
    }
    return 0;
}`,
      },
      {
        title: t("Rectangle of numbers", "नंबरों का आयत", "Numbers ka rectangle"),
        desc: t(
          "Read rows `r` and columns `c`. Print each row as the row number repeated c times.\nInput: `3 4`\nOutput:\n`1111`\n`2222`\n`3333`",
          "पंक्तियाँ `r` और कॉलम `c` पढ़ो। हर पंक्ति में पंक्ति का नंबर c बार छापो।\nइनपुट: `3 4`\nआउटपुट:\n`1111`\n`2222`\n`3333`",
          "Rows `r` aur columns `c` padho. Har row me row ka number c baar print karo.\nInput: `3 4`\nOutput:\n`1111`\n`2222`\n`3333`",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;

    return 0;
}`,
        input: "3 4",
        expected: "1111\n2222\n3333",
        hint: t("Print `i` (the row number) inside the inner loop.", "अंदर वाले लूप में `i` (पंक्ति नंबर) छापो।", "Andar wale loop me `i` (row number) print karo."),
        solution: `#include <iostream>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    for (int i = 1; i <= r; i++) {
        for (int j = 1; j <= c; j++) cout << i;
        cout << endl;
    }
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 10
  {
    slug: "functions",
    emoji: "🧩",
    title: t("Functions", "फ़ंक्शन", "Functions"),
    intro: t(
      "A **function** is a mini-machine: give it something, it does work, and gives back a result. Write once, use many times!",
      "**फ़ंक्शन** एक छोटी मशीन है: इसे कुछ दो, ये काम करेगी और नतीजा वापस देगी। एक बार लिखो, बार-बार इस्तेमाल करो!",
      "**Function** ek chhoti machine hai: ise kuch do, ye kaam karegi aur result wapas degi. Ek baar likho, baar baar use karo!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A juicer 🍊: you put oranges in (input), it does its job, and gives juice out (output). You don't build a new juicer every morning — you just use it again. That's a function!",
          "जूसर 🍊: तुम संतरे डालते हो (इनपुट), वो अपना काम करता है, और जूस निकलता है (आउटपुट)। रोज़ सुबह नया जूसर नहीं बनाते — बस फिर से इस्तेमाल करते हो। यही फ़ंक्शन है!",
          "Juicer 🍊: tum santre daalte ho (input), wo apna kaam karta hai, aur juice nikalta hai (output). Roz subah naya juicer nahi banate — bas phir se use karte ho. Yahi function hai!",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

// a function that adds two numbers
int add(int a, int b) {
    return a + b;
}

int main() {
    cout << add(2, 3) << endl;    // 5
    cout << add(10, 20) << endl;  // 30
    int x = add(100, 1);
    cout << x << endl;            // 101
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`int add(int a, int b)` means:\n`int` → this machine gives back an int.\n`add` → the machine's name.\n`(int a, int b)` → it needs two ints to work (called **parameters**).\n`return a + b;` → send the answer back.",
          "`int add(int a, int b)` का मतलब:\n`int` → ये मशीन int वापस देती है।\n`add` → मशीन का नाम।\n`(int a, int b)` → इसे काम करने के लिए दो int चाहिए (इन्हें **पैरामीटर** कहते हैं)।\n`return a + b;` → जवाब वापस भेजो।",
          "`int add(int a, int b)` ka matlab:\n`int` → ye machine int wapas deti hai.\n`add` → machine ka naam.\n`(int a, int b)` → ise kaam karne ke liye do int chahiye (inhe **parameters** kehte hain).\n`return a + b;` → answer wapas bhejo.",
        ),
      },
      { type: "heading", body: t("void: functions that return nothing", "void: जो कुछ वापस नहीं करते", "void: jo kuch wapas nahi karte") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

void greet(string name) {
    cout << "Namaste, " << name << "! 🙏" << endl;
}

int main() {
    greet("Ananya");
    greet("Rohan");
    return 0;
}`,
        caption: t("`void` = this function just does a job, it doesn't give back a value.", "`void` = ये फ़ंक्शन बस काम करता है, कोई वैल्यू वापस नहीं देता।", "`void` = ye function bas kaam karta hai, koi value wapas nahi deta."),
      },
      { type: "heading", body: t("Pass by reference (&)", "रेफ़रेंस से भेजना (&)", "Reference se bhejna (&)") },
      {
        type: "text",
        body: t(
          "Normally a function gets a **copy** of your variable — changing it inside doesn't change yours. Add `&` to give the **original** instead.",
          "आमतौर पर फ़ंक्शन को तुम्हारे वेरिएबल की **कॉपी** मिलती है — अंदर बदलने से तुम्हारा नहीं बदलता। `&` लगाओ तो **असली** वेरिएबल मिलता है।",
          "Normally function ko tumhare variable ki **copy** milti hai — andar badalne se tumhara nahi badalta. `&` lagao to **asli** variable milta hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

void addTenCopy(int x) { x += 10; }
void addTenReal(int &x) { x += 10; }

int main() {
    int a = 5;
    addTenCopy(a);
    cout << a << endl;   // still 5
    addTenReal(a);
    cout << a << endl;   // now 15
    return 0;
}`,
      },
      {
        type: "example",
        body: t(
          "Copy = giving your friend a **photocopy** of your notes; they scribble on it, your notes are safe. Reference = giving your **real notebook**; their changes appear in your notebook.",
          "कॉपी = दोस्त को अपने नोट्स की **फ़ोटोकॉपी** देना; वो उस पर कुछ भी लिखे, तुम्हारे नोट्स सुरक्षित। रेफ़रेंस = अपनी **असली कॉपी** देना; उनके बदलाव तुम्हारी कॉपी में दिखेंगे।",
          "Copy = dost ko apne notes ki **photocopy** dena; wo us pe kuch bhi likhe, tumhare notes safe. Reference = apni **asli copy** dena; unke changes tumhari copy me dikhenge.",
        ),
      },
    ],
    practice: [
      {
        q: t("What does `return` do?", "`return` क्या करता है?", "`return` kya karta hai?"),
        options: [t("Sends a value back from the function", "फ़ंक्शन से वैल्यू वापस भेजता है", "Function se value wapas bhejta hai"), t("Restarts the function", "फ़ंक्शन फिर से चलाता है", "Function phir se chalata hai"), t("Prints the value", "वैल्यू छापता है", "Value print karta hai"), t("Deletes the function", "फ़ंक्शन मिटाता है", "Function mitata hai")],
        answer: 0,
        why: t("`return` gives the answer back to whoever called the function.", "`return` जवाब उसे वापस देता है जिसने फ़ंक्शन बुलाया।", "`return` answer use wapas deta hai jisne function bulaya."),
      },
      {
        q: t("A function that returns nothing has type…", "जो फ़ंक्शन कुछ वापस न करे, उसका टाइप…", "Jo function kuch wapas na kare, uska type…"),
        options: [t("`int`", "`int`", "`int`"), t("`null`", "`null`", "`null`"), t("`void`", "`void`", "`void`"), t("`empty`", "`empty`", "`empty`")],
        answer: 2,
        why: t("`void` means empty — no value returned.", "`void` मतलब खाली — कोई वैल्यू वापस नहीं।", "`void` matlab khaali — koi value wapas nahi."),
      },
      {
        q: t("`int sq(int n) { return n * n; }` What is `sq(6)`?", "`int sq(int n) { return n * n; }` तो `sq(6)` क्या है?", "`int sq(int n) { return n * n; }` to `sq(6)` kya hai?"),
        options: [t("12", "12", "12"), t("36", "36", "36"), t("6", "6", "6"), t("66", "66", "66")],
        answer: 1,
        why: t("6 × 6 = 36.", "6 × 6 = 36।", "6 × 6 = 36."),
      },
    ],
    tryIt: {
      prompt: t("This function checks if a number is prime. Try different inputs!", "ये फ़ंक्शन जाँचता है कि नंबर प्राइम है या नहीं। अलग-अलग इनपुट आज़माओ!", "Ye function check karta hai ki number prime hai ya nahi. Alag alag inputs try karo!"),
      code: `#include <iostream>
using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    int n;
    cin >> n;
    if (isPrime(n)) cout << n << " is prime ✨";
    else cout << n << " is not prime";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Square machine", "स्क्वायर मशीन", "Square machine"),
        desc: t("Complete the function `square` so it returns n × n. Input: `9` → Output: `81`", "फ़ंक्शन `square` पूरा करो ताकि वो n × n लौटाए। इनपुट: `9` → आउटपुट: `81`", "Function `square` complete karo taaki wo n × n return kare. Input: `9` → Output: `81`"),
        starter: `#include <iostream>
using namespace std;

int square(int n) {
    // return n times n
}

int main() {
    int n;
    cin >> n;
    cout << square(n);
    return 0;
}`,
        input: "9",
        expected: "81",
        hint: t("`return n * n;`", "`return n * n;`", "`return n * n;`"),
        solution: `#include <iostream>
using namespace std;

int square(int n) {
    return n * n;
}

int main() {
    int n;
    cin >> n;
    cout << square(n);
    return 0;
}`,
      },
      {
        title: t("Factorial", "फ़ैक्टोरियल", "Factorial"),
        desc: t(
          "Write `long long fact(int n)` that returns n! = 1 × 2 × … × n.\nInput: `10` → Output: `3628800`",
          "`long long fact(int n)` लिखो जो n! = 1 × 2 × … × n लौटाए।\nइनपुट: `10` → आउटपुट: `3628800`",
          "`long long fact(int n)` likho jo n! = 1 × 2 × … × n return kare.\nInput: `10` → Output: `3628800`",
        ),
        starter: `#include <iostream>
using namespace std;

long long fact(int n) {

}

int main() {
    int n;
    cin >> n;
    cout << fact(n);
    return 0;
}`,
        input: "10",
        expected: "3628800",
        hint: t("Start `long long ans = 1;` then loop i from 1 to n doing `ans *= i;`", "`long long ans = 1;` से शुरू करो, फिर i को 1 से n तक लूप में `ans *= i;` करो।", "`long long ans = 1;` se shuru karo, phir i ko 1 se n tak loop me `ans *= i;` karo."),
        solution: `#include <iostream>
using namespace std;

long long fact(int n) {
    long long ans = 1;
    for (int i = 1; i <= n; i++) ans *= i;
    return ans;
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
];
