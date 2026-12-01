import { t, type Chapter } from "./types";

// C++ for DSA — part A: absolute basics, explained like to a small child.

export const dsaA: Chapter[] = [
  // ───────────────────────── 1
  {
    slug: "hello-cpp",
    emoji: "👋",
    title: t("Hello C++!", "हैलो C++!", "Hello C++!"),
    intro: t(
      "A computer is like a very obedient robot 🤖. It does exactly what we say. Let's say our first words to it!",
      "कंप्यूटर एक बहुत आज्ञाकारी रोबोट 🤖 जैसा है। जो हम बोलें, बस वही करता है। चलो उससे पहली बात करते हैं!",
      "Computer ek bahut obedient robot 🤖 jaisa hai. Jo hum bolein, bas wahi karta hai. Chalo usse pehli baat karte hain!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Your mummy tells you: \"Wash hands. Sit down. Eat food.\" You do it one by one. A **program** is the same — small orders for the computer, one after another.",
          "मम्मी बोलती हैं: \"हाथ धोओ। बैठो। खाना खाओ।\" तुम एक-एक करके करते हो। **प्रोग्राम** भी ऐसा ही है — कंप्यूटर के लिए छोटे-छोटे हुक्म, एक के बाद एक।",
          "Mummy bolti hain: \"Haath dhoo. Baitho. Khana khao.\" Tum ek ek karke karte ho. **Program** bhi aisa hi hai — computer ke liye chhote chhote orders, ek ke baad ek.",
        ),
      },
      { type: "heading", body: t("Our first program", "हमारा पहला प्रोग्राम", "Hamara pehla program") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << "Hello!";
    return 0;
}`,
        caption: t("Press **Run**. The computer says Hello!", "**Run** दबाओ। कंप्यूटर Hello! बोलेगा।", "**Run** dabao. Computer Hello! bolega."),
      },
      {
        type: "text",
        body: t(
          "Don't be scared of these lines. Each one has a small job:\n`#include <bits/stdc++.h>` → \"Bring the **big toy box**.\" It has every tool we need.\n`using namespace std;` → \"Let me use the toys by their short names.\"\n`int main() { }` → The **front door**. The computer always starts here.\n`cout << \"Hello!\";` → **cout** means \"say it on the screen\".\n`return 0;` → \"All done, bye!\"",
          "इन लाइनों से डरो मत। हर एक का छोटा सा काम है:\n`#include <bits/stdc++.h>` → \"**बड़ा खिलौनों का डिब्बा** लाओ।\" इसमें हमारे सारे औज़ार हैं।\n`using namespace std;` → \"खिलौनों को छोटे नाम से बुलाने दो।\"\n`int main() { }` → **मेन दरवाज़ा**। कंप्यूटर हमेशा यहीं से शुरू करता है।\n`cout << \"Hello!\";` → **cout** मतलब \"स्क्रीन पर बोलो\"।\n`return 0;` → \"सब हो गया, टाटा!\"",
          "In lines se daro mat. Har ek ka chhota sa kaam hai:\n`#include <bits/stdc++.h>` → \"**Bada khilono ka dabba** lao.\" Isme hamare saare tools hain.\n`using namespace std;` → \"Khilono ko chhote naam se bulane do.\"\n`int main() { }` → **Main darwaza**. Computer hamesha yahin se shuru karta hai.\n`cout << \"Hello!\";` → **cout** matlab \"screen pe bolo\".\n`return 0;` → \"Sab ho gaya, tata!\"",
        ),
      },
      {
        type: "tip",
        body: t(
          "In DSA we **always** start with these same lines. Just copy them every time — like writing your name on top of the page.",
          "DSA में हम **हमेशा** इन्हीं लाइनों से शुरू करते हैं। हर बार बस कॉपी कर लो — जैसे पेज के ऊपर अपना नाम लिखते हो।",
          "DSA me hum **hamesha** inhi lines se shuru karte hain. Har baar bas copy kar lo — jaise page ke upar apna naam likhte ho.",
        ),
      },
      { type: "heading", body: t("Saying many things", "कई बातें बोलना", "Kai baatein bolna") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << "I am Riya" << "\\n";
    cout << "I like mango" << "\\n";
    cout << 5 + 3 << "\\n";
    return 0;
}`,
        caption: t(
          "`\"\\n\"` means **go to the next line** (like pressing Enter). Numbers without quotes get added: 5 + 3 = 8.",
          "`\"\\n\"` मतलब **अगली लाइन पर जाओ** (जैसे Enter दबाना)। बिना \" \" वाले नंबर जुड़ जाते हैं: 5 + 3 = 8।",
          "`\"\\n\"` matlab **agli line pe jao** (jaise Enter dabana). Bina quotes wale numbers jud jaate hain: 5 + 3 = 8.",
        ),
      },
      {
        type: "warn",
        body: t(
          "Every order ends with a **semicolon** `;` — like a full stop. If you forget it, the computer gets confused.",
          "हर हुक्म के आखिर में **सेमीकोलन** `;` लगता है — जैसे पूर्ण विराम (।)। भूल गए तो कंप्यूटर उलझ जाता है।",
          "Har order ke end me **semicolon** `;` lagta hai — jaise full stop (।). Bhool gaye to computer confuse ho jaata hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("Where does the computer start reading the program?", "कंप्यूटर प्रोग्राम कहाँ से पढ़ना शुरू करता है?", "Computer program kahan se padhna shuru karta hai?"),
        options: [t("From `main()`", "`main()` से", "`main()` se"), t("From the last line", "आखिरी लाइन से", "Last line se"), t("From anywhere", "कहीं से भी", "Kahin se bhi")],
        answer: 0,
        why: t("`main()` is the front door.", "`main()` मेन दरवाज़ा है।", "`main()` main darwaza hai."),
      },
      {
        q: t("Which word shows something on the screen?", "कौन सा शब्द स्क्रीन पर कुछ दिखाता है?", "Kaun sa word screen pe kuch dikhata hai?"),
        options: [t("`cout`", "`cout`", "`cout`"), t("`main`", "`main`", "`main`"), t("`return`", "`return`", "`return`")],
        answer: 0,
        why: t("`cout` = say it on the screen.", "`cout` = स्क्रीन पर बोलो।", "`cout` = screen pe bolo."),
      },
      {
        q: t("What does `\"\\n\"` do?", "`\"\\n\"` क्या करता है?", "`\"\\n\"` kya karta hai?"),
        options: [t("Goes to the next line", "अगली लाइन पर ले जाता है", "Agli line pe le jaata hai"), t("Prints the letter n", "n अक्षर छापता है", "n letter print karta hai"), t("Stops the program", "प्रोग्राम रोकता है", "Program rokta hai")],
        answer: 0,
        why: t("It's like pressing Enter.", "ये Enter दबाने जैसा है।", "Ye Enter dabane jaisa hai."),
      },
    ],
    tryIt: {
      prompt: t("Change the words and print your own name and your best friend's name.", "शब्द बदलो और अपना और अपने पक्के दोस्त का नाम छापो।", "Words badlo aur apna aur apne best friend ka naam print karo."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << "My name is Aman" << "\\n";
    cout << "My friend is Kabir" << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Two lines", "दो लाइनें", "Do lines"),
        desc: t("Print these two lines:\n`Hello`\n`C++`", "ये दो लाइनें छापो:\n`Hello`\n`C++`", "Ye do lines print karo:\n`Hello`\n`C++`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // write here

    return 0;
}`,
        expected: "Hello\nC++",
        hint: t("`cout << \"Hello\" << \"\\n\";` and then the same for C++.", "`cout << \"Hello\" << \"\\n\";` फिर C++ के लिए भी ऐसा ही।", "`cout << \"Hello\" << \"\\n\";` phir C++ ke liye bhi aisa hi."),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    cout << "Hello" << "\\n";
    cout << "C++" << "\\n";
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 2
  {
    slug: "boxes",
    emoji: "📦",
    title: t("Boxes with Names (Variables)", "नाम वाले डिब्बे (वेरिएबल)", "Naam wale Dabbe (Variables)"),
    intro: t(
      "The computer keeps things in **boxes**. Each box has a name. Some boxes keep numbers, some keep words.",
      "कंप्यूटर चीज़ें **डिब्बों** में रखता है। हर डिब्बे का एक नाम होता है। कुछ डिब्बों में नंबर, कुछ में शब्द।",
      "Computer cheezein **dabbon** me rakhta hai. Har dabbe ka ek naam hota hai. Kuch dabbon me numbers, kuch me words.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "In your pencil box you keep pencils, in your tiffin box you keep food. You don't put food in the pencil box! The computer also has **different boxes for different things**.",
          "पेंसिल बॉक्स में पेंसिल रखते हो, टिफ़िन में खाना। पेंसिल बॉक्स में खाना नहीं डालते! कंप्यूटर के पास भी **अलग चीज़ों के लिए अलग डिब्बे** हैं।",
          "Pencil box me pencil rakhte ho, tiffin me khana. Pencil box me khana nahi daalte! Computer ke paas bhi **alag cheezon ke liye alag dabbe** hain.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int toffees = 5;
    cout << toffees << "\\n";

    toffees = 7;          // put a new number in the same box
    cout << toffees << "\\n";
    return 0;
}`,
        caption: t(
          "`int toffees = 5;` → make a box called **toffees** and put **5** in it.",
          "`int toffees = 5;` → **toffees** नाम का डिब्बा बनाओ और उसमें **5** रखो।",
          "`int toffees = 5;` → **toffees** naam ka dabba banao aur usme **5** rakho.",
        ),
      },
      { type: "heading", body: t("The kinds of boxes", "डिब्बों के प्रकार", "Dabbon ke types") },
      {
        type: "text",
        body: t(
          "`int` → whole numbers: 3, 10, -5\n`long long` → **very very big** numbers\n`double` → numbers with a dot: 2.5, 9.75\n`char` → **one** letter: 'A'\n`string` → a word or sentence: \"Riya\"\n`bool` → only `true` (yes) or `false` (no)",
          "`int` → पूरे नंबर: 3, 10, -5\n`long long` → **बहुत-बहुत बड़े** नंबर\n`double` → बिंदु वाले नंबर: 2.5, 9.75\n`char` → **एक** अक्षर: 'A'\n`string` → शब्द या वाक्य: \"Riya\"\n`bool` → सिर्फ़ `true` (हाँ) या `false` (ना)",
          "`int` → poore numbers: 3, 10, -5\n`long long` → **bahut bahut bade** numbers\n`double` → dot wale numbers: 2.5, 9.75\n`char` → **ek** letter: 'A'\n`string` → word ya sentence: \"Riya\"\n`bool` → sirf `true` (haan) ya `false` (na)",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int age = 8;
    long long stars = 9000000000;
    double height = 3.5;
    char grade = 'A';
    string name = "Riya";
    bool happy = true;

    cout << name << " is " << age << "\\n";
    cout << "Stars: " << stars << "\\n";
    cout << "Height: " << height << "\\n";
    cout << "Grade: " << grade << "\\n";
    cout << "Happy: " << happy << "\\n";   // true shows as 1
    return 0;
}`,
      },
      {
        type: "warn",
        body: t(
          "An `int` box is small. It can hold up to about **2 hundred crore** (2,000,000,000). Bigger numbers don't fit and become wrong! For big numbers use `long long`. In DSA we use `long long` a lot.",
          "`int` डिब्बा छोटा है। उसमें लगभग **200 करोड़** (2,000,000,000) तक आता है। इससे बड़ा नंबर नहीं समाता और गलत हो जाता है! बड़े नंबर के लिए `long long` लो। DSA में `long long` बहुत काम आता है।",
          "`int` dabba chhota hai. Usme lagbhag **200 crore** (2,000,000,000) tak aata hai. Isse bada number nahi samata aur galat ho jaata hai! Bade number ke liye `long long` lo. DSA me `long long` bahut kaam aata hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("Which box keeps the word \"Mango\"?", "\"Mango\" शब्द किस डिब्बे में रखेंगे?", "\"Mango\" word kis dabbe me rakhenge?"),
        options: [t("`int`", "`int`", "`int`"), t("`string`", "`string`", "`string`"), t("`bool`", "`bool`", "`bool`")],
        answer: 1,
        why: t("Words go in a `string` box.", "शब्द `string` डिब्बे में जाते हैं।", "Words `string` dabbe me jaate hain."),
      },
      {
        q: t("Which box is best for a VERY big number like 9000000000?", "9000000000 जैसे बहुत बड़े नंबर के लिए कौन सा डिब्बा?", "9000000000 jaise bahut bade number ke liye kaun sa dabba?"),
        options: [t("`int`", "`int`", "`int`"), t("`char`", "`char`", "`char`"), t("`long long`", "`long long`", "`long long`")],
        answer: 2,
        why: t("`int` is too small; `long long` is a giant box.", "`int` छोटा है; `long long` बहुत बड़ा डिब्बा है।", "`int` chhota hai; `long long` bahut bada dabba hai."),
      },
      {
        q: t("`int a = 3; a = 9;` What is inside `a` now?", "`int a = 3; a = 9;` अब `a` में क्या है?", "`int a = 3; a = 9;` Ab `a` me kya hai?"),
        options: [t("3", "3", "3"), t("9", "9", "9"), t("12", "12", "12")],
        answer: 1,
        why: t("The new number 9 replaces the old 3.", "नया नंबर 9 पुराने 3 की जगह ले लेता है।", "Naya number 9 purane 3 ki jagah le leta hai."),
      },
    ],
    tryIt: {
      prompt: t("Make boxes about yourself and print them.", "अपने बारे में डिब्बे बनाओ और छापो।", "Apne baare me dabbe banao aur print karo."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string name = "Aarav";
    int age = 7;
    cout << "Hi, I am " << name << "\\n";
    cout << "I am " << age << " years old" << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("My toy box", "मेरा खिलौनों का डिब्बा", "Mera khilono ka dabba"),
        desc: t(
          "Make a box `string toy = \"ball\";` and a box `int count = 3;`. Print:\n`I have 3 ball`",
          "डिब्बा बनाओ `string toy = \"ball\";` और `int count = 3;`। छापो:\n`I have 3 ball`",
          "Dabba banao `string toy = \"ball\";` aur `int count = 3;`. Print karo:\n`I have 3 ball`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // make the two boxes

    // print the line

    return 0;
}`,
        expected: "I have 3 ball",
        hint: t("`cout << \"I have \" << count << \" \" << toy;`", "`cout << \"I have \" << count << \" \" << toy;`", "`cout << \"I have \" << count << \" \" << toy;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string toy = "ball";
    int count = 3;
    cout << "I have " << count << " " << toy;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 3
  {
    slug: "input",
    emoji: "👂",
    title: t("Listening to the User (cin)", "यूज़र की बात सुनना (cin)", "User ki baat sunna (cin)"),
    intro: t(
      "`cout` makes the computer **talk**. `cin` makes it **listen**. In DSA, every question gives us numbers — we read them with `cin`.",
      "`cout` से कंप्यूटर **बोलता** है। `cin` से वो **सुनता** है। DSA में हर सवाल हमें नंबर देता है — उन्हें `cin` से पढ़ते हैं।",
      "`cout` se computer **bolta** hai. `cin` se wo **sunta** hai. DSA me har sawal hume numbers deta hai — unhe `cin` se padhte hain.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "The teacher asks: \"How many brothers do you have?\" You say \"2\". The teacher **listens** and remembers 2. `cin` is the computer listening.",
          "टीचर पूछती हैं: \"तुम्हारे कितने भाई हैं?\" तुम बोलते हो \"2\"। टीचर **सुनती** हैं और 2 याद रखती हैं। `cin` कंप्यूटर का सुनना है।",
          "Teacher poochti hain: \"Tumhare kitne bhai hain?\" Tum bolte ho \"2\". Teacher **sunti** hain aur 2 yaad rakhti hain. `cin` computer ka sunna hai.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;               // listen and put the number in box n
    cout << "You said " << n << "\\n";
    return 0;
}`,
        caption: t(
          "Type a number like `7` in the **Input** box, then press Run.",
          "**Input** बॉक्स में `7` जैसा नंबर लिखो, फिर Run दबाओ।",
          "**Input** box me `7` jaisa number likho, phir Run dabao.",
        ),
      },
      {
        type: "tip",
        body: t(
          "Look at the arrows! `cin >> n` → arrows go **into** the box. `cout << n` → arrows go **out** to the screen.",
          "तीर देखो! `cin >> n` → तीर डिब्बे के **अंदर** जाते हैं। `cout << n` → तीर स्क्रीन की तरफ़ **बाहर** जाते हैं।",
          "Arrows dekho! `cin >> n` → arrows dabbe ke **andar** jaate hain. `cout << n` → arrows screen ki taraf **bahar** jaate hain.",
        ),
      },
      { type: "heading", body: t("Listening to many numbers", "कई नंबर सुनना", "Kai numbers sunna") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;          // input: 4 6
    cout << a + b << "\\n";  // 10
    return 0;
}`,
        caption: t("Give two numbers with a space: `4 6`", "दो नंबर स्पेस देकर दो: `4 6`", "Do numbers space deke do: `4 6`"),
      },
      { type: "heading", body: t("The speed line", "स्पीड वाली लाइन", "Speed wali line") },
      {
        type: "text",
        body: t(
          "In DSA, sometimes we read **lakhs of numbers**. These two lines make `cin` and `cout` run super fast, like a cheetah 🐆:\n`ios::sync_with_stdio(false);`\n`cin.tie(nullptr);`\nYou don't need to understand them. Just write them at the start of `main`.",
          "DSA में कभी-कभी **लाखों नंबर** पढ़ने पड़ते हैं। ये दो लाइनें `cin` और `cout` को चीते 🐆 जैसा तेज़ बना देती हैं:\n`ios::sync_with_stdio(false);`\n`cin.tie(nullptr);`\nइन्हें समझने की ज़रूरत नहीं। बस `main` की शुरुआत में लिख दो।",
          "DSA me kabhi kabhi **lakhon numbers** padhne padte hain. Ye do lines `cin` aur `cout` ko cheetah 🐆 jaisa fast bana deti hain:\n`ios::sync_with_stdio(false);`\n`cin.tie(nullptr);`\nInhe samajhne ki zarurat nahi. Bas `main` ki shuruaat me likh do.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int x;
    cin >> x;
    cout << x * 2 << "\\n";
    return 0;
}`,
      },
    ],
    practice: [
      {
        q: t("Which line listens and puts a number in `x`?", "कौन सी लाइन सुनकर `x` में नंबर रखती है?", "Kaun si line sunke `x` me number rakhti hai?"),
        options: [t("`cin >> x;`", "`cin >> x;`", "`cin >> x;`"), t("`cout << x;`", "`cout << x;`", "`cout << x;`"), t("`x = cin;`", "`x = cin;`", "`x = cin;`")],
        answer: 0,
        why: t("`cin >> x` — arrows go into the box.", "`cin >> x` — तीर डिब्बे के अंदर।", "`cin >> x` — arrows dabbe ke andar."),
      },
      {
        q: t("Input is `3 8`. After `cin >> a >> b;` what is `b`?", "इनपुट `3 8` है। `cin >> a >> b;` के बाद `b` क्या है?", "Input `3 8` hai. `cin >> a >> b;` ke baad `b` kya hai?"),
        options: [t("3", "3", "3"), t("8", "8", "8"), t("11", "11", "11")],
        answer: 1,
        why: t("First number goes to `a`, second to `b`.", "पहला नंबर `a` में, दूसरा `b` में।", "Pehla number `a` me, doosra `b` me."),
      },
    ],
    tryIt: {
      prompt: t("Type 3 numbers in the input box and see their total.", "इनपुट बॉक्स में 3 नंबर लिखो और उनका जोड़ देखो।", "Input box me 3 numbers likho aur unka total dekho."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    cout << "Total = " << a + b + c << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Double it", "दोगुना करो", "Double karo"),
        desc: t("Read one number and print it two times bigger.\nInput: `6` → Output: `12`", "एक नंबर पढ़ो और उसका दोगुना छापो।\nइनपुट: `6` → आउटपुट: `12`", "Ek number padho aur uska double print karo.\nInput: `6` → Output: `12`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;

    return 0;
}`,
        input: "6",
        expected: "12",
        hint: t("`cin >> n;` then `cout << n * 2;`", "`cin >> n;` फिर `cout << n * 2;`", "`cin >> n;` phir `cout << n * 2;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << n * 2;
    return 0;
}`,
      },
      {
        title: t("Add two numbers", "दो नंबर जोड़ो", "Do numbers jodo"),
        desc: t("Read two numbers and print their sum.\nInput: `15 27` → Output: `42`", "दो नंबर पढ़ो और उनका जोड़ छापो।\nइनपुट: `15 27` → आउटपुट: `42`", "Do numbers padho aur unka sum print karo.\nInput: `15 27` → Output: `42`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {

    return 0;
}`,
        input: "15 27",
        expected: "42",
        hint: t("`int a, b; cin >> a >> b; cout << a + b;`", "`int a, b; cin >> a >> b; cout << a + b;`", "`int a, b; cin >> a >> b; cout << a + b;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 4
  {
    slug: "if-else",
    emoji: "🚦",
    title: t("Choosing: if and else", "चुनना: if और else", "Chunna: if aur else"),
    intro: t(
      "Sometimes the computer must **choose**. If something is true, do this. Otherwise, do that.",
      "कभी-कभी कंप्यूटर को **चुनना** पड़ता है। अगर कुछ सच है, तो ये करो। नहीं तो, वो करो।",
      "Kabhi kabhi computer ko **chunna** padta hai. Agar kuch sach hai, to ye karo. Nahi to, wo karo.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Traffic light 🚦: **if** it is red, stop. **else**, go. You look and choose. The computer does the same with `if` and `else`.",
          "ट्रैफ़िक लाइट 🚦: **अगर** लाल है, तो रुको। **नहीं तो**, चलो। तुम देखकर चुनते हो। कंप्यूटर भी `if` और `else` से यही करता है।",
          "Traffic light 🚦: **agar** laal hai, to ruko. **Nahi to**, chalo. Tum dekh ke chunte ho. Computer bhi `if` aur `else` se yahi karta hai.",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int age;
    cin >> age;
    if (age >= 18) {
        cout << "You can vote" << "\\n";
    } else {
        cout << "You are a kid" << "\\n";
    }
    return 0;
}`,
        caption: t("Try input `20` and then `7`.", "इनपुट `20` और फिर `7` से आज़माओ।", "Input `20` aur phir `7` se try karo."),
      },
      { type: "heading", body: t("Comparing signs", "तुलना वाले चिन्ह", "Compare karne wale signs") },
      {
        type: "text",
        body: t(
          "`>` bigger · `<` smaller · `>=` bigger or same · `<=` smaller or same · `==` **same** · `!=` **not same**",
          "`>` बड़ा · `<` छोटा · `>=` बड़ा या बराबर · `<=` छोटा या बराबर · `==` **बराबर** · `!=` **बराबर नहीं**",
          "`>` bada · `<` chhota · `>=` bada ya barabar · `<=` chhota ya barabar · `==` **barabar** · `!=` **barabar nahi**",
        ),
      },
      {
        type: "warn",
        body: t(
          "One `=` puts a number in a box. Two `==` **asks** \"are they the same?\" Don't mix them up!",
          "एक `=` डिब्बे में नंबर रखता है। दो `==` **पूछता** है \"क्या ये बराबर हैं?\" इन्हें मत उलझाना!",
          "Ek `=` dabbe me number rakhta hai. Do `==` **poochta** hai \"kya ye barabar hain?\" Inhe mat uljhana!",
        ),
      },
      { type: "heading", body: t("Even or odd?", "सम या विषम?", "Even ya odd?") },
      {
        type: "text",
        body: t(
          "`%` gives the **leftover**. Share 7 toffees between 2 kids: each gets 3 and **1 is left**. So `7 % 2` is 1.\nIf `n % 2 == 0` → nothing left → **even**. Else → **odd**. You will use this trick a lot!",
          "`%` **बचा हुआ** बताता है। 7 टॉफ़ी 2 बच्चों में बाँटो: हर एक को 3 मिलीं और **1 बची**। तो `7 % 2` = 1।\nअगर `n % 2 == 0` → कुछ नहीं बचा → **सम (even)**। नहीं तो → **विषम (odd)**। ये ट्रिक बहुत काम आएगी!",
          "`%` **bacha hua** batata hai. 7 toffee 2 bachchon me baanto: har ek ko 3 mili aur **1 bachi**. To `7 % 2` = 1.\nAgar `n % 2 == 0` → kuch nahi bacha → **even**. Nahi to → **odd**. Ye trick bahut kaam aayegi!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) cout << "even" << "\\n";
    else cout << "odd" << "\\n";
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "More than two choices? Use `else if`:\n`if (marks >= 90) ... else if (marks >= 50) ... else ...`\nThe computer picks the **first** one that is true.",
          "दो से ज़्यादा विकल्प? `else if` लगाओ:\n`if (marks >= 90) ... else if (marks >= 50) ... else ...`\nकंप्यूटर **पहला** सच वाला चुनता है।",
          "Do se zyada options? `else if` lagao:\n`if (marks >= 90) ... else if (marks >= 50) ... else ...`\nComputer **pehla** sach wala chunta hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("What is `9 % 2`?", "`9 % 2` कितना है?", "`9 % 2` kitna hai?"),
        options: [t("0", "0", "0"), t("1", "1", "1"), t("4", "4", "4")],
        answer: 1,
        why: t("9 toffees, 2 kids: each gets 4, and 1 is left.", "9 टॉफ़ी, 2 बच्चे: हर एक को 4, और 1 बची।", "9 toffee, 2 bachche: har ek ko 4, aur 1 bachi."),
      },
      {
        q: t("Which sign asks \"are they the same?\"", "कौन सा चिन्ह पूछता है \"क्या बराबर हैं?\"", "Kaun sa sign poochta hai \"kya barabar hain?\""),
        options: [t("`=`", "`=`", "`=`"), t("`==`", "`==`", "`==`"), t("`>`", "`>`", "`>`")],
        answer: 1,
        why: t("Two equal signs = checking.", "दो बराबर के चिन्ह = जाँचना।", "Do equal signs = check karna."),
      },
    ],
    tryIt: {
      prompt: t("Type a number. Is it big (more than 100) or small?", "एक नंबर लिखो। बड़ा है (100 से ज़्यादा) या छोटा?", "Ek number likho. Bada hai (100 se zyada) ya chhota?"),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n > 100) cout << "Big number!" << "\\n";
    else cout << "Small number" << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Even or odd", "सम या विषम", "Even ya odd"),
        desc: t("Read a number. Print `even` or `odd`.\nInput: `15` → Output: `odd`", "एक नंबर पढ़ो। `even` या `odd` छापो।\nइनपुट: `15` → आउटपुट: `odd`", "Ek number padho. `even` ya `odd` print karo.\nInput: `15` → Output: `odd`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;

    return 0;
}`,
        input: "15",
        expected: "odd",
        hint: t("`if (n % 2 == 0) cout << \"even\"; else cout << \"odd\";`", "`if (n % 2 == 0) cout << \"even\"; else cout << \"odd\";`", "`if (n % 2 == 0) cout << \"even\"; else cout << \"odd\";`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) cout << "even";
    else cout << "odd";
    return 0;
}`,
      },
      {
        title: t("Who is bigger?", "कौन बड़ा है?", "Kaun bada hai?"),
        desc: t("Read two numbers and print the bigger one.\nInput: `12 30` → Output: `30`", "दो नंबर पढ़ो और बड़ा वाला छापो।\nइनपुट: `12 30` → आउटपुट: `30`", "Do numbers padho aur bada wala print karo.\nInput: `12 30` → Output: `30`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    return 0;
}`,
        input: "12 30",
        expected: "30",
        hint: t("`if (a > b) cout << a; else cout << b;`", "`if (a > b) cout << a; else cout << b;`", "`if (a > b) cout << a; else cout << b;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    if (a > b) cout << a;
    else cout << b;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 5
  {
    slug: "loops",
    emoji: "🔁",
    title: t("Doing Again and Again (Loops)", "बार-बार करना (लूप)", "Baar baar karna (Loops)"),
    intro: t(
      "Want to say \"Hi\" 100 times? Don't write 100 lines! A **loop** repeats work for you.",
      "100 बार \"Hi\" बोलना है? 100 लाइनें मत लिखो! **लूप** तुम्हारे लिए काम दोहराता है।",
      "100 baar \"Hi\" bolna hai? 100 lines mat likho! **Loop** tumhare liye kaam repeat karta hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "Climbing stairs 🪜: step 1, step 2, step 3… until the top. Each time you do the **same thing** — lift your leg. That's a loop!",
          "सीढ़ियाँ चढ़ना 🪜: सीढ़ी 1, सीढ़ी 2, सीढ़ी 3… ऊपर पहुँचने तक। हर बार **एक ही काम** — पैर उठाना। यही लूप है!",
          "Seedhiyan chadhna 🪜: seedhi 1, seedhi 2, seedhi 3… upar pahunchne tak. Har baar **ek hi kaam** — pair uthana. Yahi loop hai!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << "Step " << i << "\\n";
    }
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`for (int i = 1; i <= 5; i++)` has 3 small parts:\n1. `int i = 1` → start counting at 1.\n2. `i <= 5` → keep going while i is 5 or less.\n3. `i++` → add 1 each time (1, 2, 3, 4, 5).",
          "`for (int i = 1; i <= 5; i++)` के 3 छोटे हिस्से हैं:\n1. `int i = 1` → 1 से गिनना शुरू करो।\n2. `i <= 5` → जब तक i 5 या कम है, चलते रहो।\n3. `i++` → हर बार 1 जोड़ो (1, 2, 3, 4, 5)।",
          "`for (int i = 1; i <= 5; i++)` ke 3 chhote parts hain:\n1. `int i = 1` → 1 se ginna shuru karo.\n2. `i <= 5` → jab tak i 5 ya kam hai, chalte raho.\n3. `i++` → har baar 1 jodo (1, 2, 3, 4, 5).",
        ),
      },
      {
        type: "tip",
        body: t(
          "In DSA we usually count from **0**: `for (int i = 0; i < n; i++)`. This runs **n** times: 0, 1, 2 … n-1. Remember this line — you will write it every day!",
          "DSA में हम ज़्यादातर **0** से गिनते हैं: `for (int i = 0; i < n; i++)`। ये **n** बार चलता है: 0, 1, 2 … n-1। ये लाइन याद कर लो — रोज़ लिखोगे!",
          "DSA me hum zyadatar **0** se ginte hain: `for (int i = 0; i < n; i++)`. Ye **n** baar chalta hai: 0, 1, 2 … n-1. Ye line yaad kar lo — roz likhoge!",
        ),
      },
      { type: "heading", body: t("Adding inside a loop", "लूप में जोड़ना", "Loop me jodna") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;              // how many numbers? e.g. 4
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;          // read each number: 5 10 2 3
        total = total + x; // put it in the piggy bank
    }
    cout << total << "\\n"; // 20
    return 0;
}`,
        caption: t(
          "Input: `4` then `5 10 2 3`. Like dropping coins in a **piggy bank** 🐷 one by one.",
          "इनपुट: `4` फिर `5 10 2 3`। जैसे **गुल्लक** 🐷 में एक-एक करके सिक्के डालना।",
          "Input: `4` phir `5 10 2 3`. Jaise **gullak** 🐷 me ek ek karke sikke daalna.",
        ),
      },
      { type: "heading", body: t("while loop", "while लूप", "while loop") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int candies = 3;
    while (candies > 0) {
        cout << "Eat one! Left: " << candies - 1 << "\\n";
        candies--;          // one less candy
    }
    return 0;
}`,
        caption: t("`while` = keep doing it **while** something is true.", "`while` = **जब तक** कुछ सच है, करते रहो।", "`while` = **jab tak** kuch sach hai, karte raho."),
      },
    ],
    practice: [
      {
        q: t("How many times does `for (int i = 0; i < 3; i++)` run?", "`for (int i = 0; i < 3; i++)` कितनी बार चलेगा?", "`for (int i = 0; i < 3; i++)` kitni baar chalega?"),
        options: [t("2", "2", "2"), t("3", "3", "3"), t("4", "4", "4")],
        answer: 1,
        why: t("i = 0, 1, 2 → three times.", "i = 0, 1, 2 → तीन बार।", "i = 0, 1, 2 → teen baar."),
      },
      {
        q: t("What does `i++` do?", "`i++` क्या करता है?", "`i++` kya karta hai?"),
        options: [t("Adds 1 to i", "i में 1 जोड़ता है", "i me 1 jodta hai"), t("Makes i zero", "i को 0 करता है", "i ko 0 karta hai"), t("Prints i", "i छापता है", "i print karta hai")],
        answer: 0,
        why: t("`i++` is the same as `i = i + 1`.", "`i++` मतलब `i = i + 1`।", "`i++` matlab `i = i + 1`."),
      },
    ],
    tryIt: {
      prompt: t("Type a number and see its table!", "कोई नंबर लिखो और उसका पहाड़ा देखो!", "Koi number likho aur uska table dekho!"),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= 10; i++) {
        cout << n << " x " << i << " = " << n * i << "\\n";
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Count to N", "N तक गिनो", "N tak gino"),
        desc: t("Read `n` and print 1 to n with spaces.\nInput: `5` → Output: `1 2 3 4 5`", "`n` पढ़ो और 1 से n तक स्पेस देकर छापो।\nइनपुट: `5` → आउटपुट: `1 2 3 4 5`", "`n` padho aur 1 se n tak space deke print karo.\nInput: `5` → Output: `1 2 3 4 5`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;

    return 0;
}`,
        input: "5",
        expected: "1 2 3 4 5",
        hint: t("`for (int i = 1; i <= n; i++) cout << i << \" \";`", "`for (int i = 1; i <= n; i++) cout << i << \" \";`", "`for (int i = 1; i <= n; i++) cout << i << \" \";`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cout << i << " ";
    return 0;
}`,
      },
      {
        title: t("Piggy bank", "गुल्लक", "Gullak"),
        desc: t("Read `n`, then n numbers. Print their total.\nInput: `3` / `10 20 30` → Output: `60`", "`n` पढ़ो, फिर n नंबर। उनका जोड़ छापो।\nइनपुट: `3` / `10 20 30` → आउटपुट: `60`", "`n` padho, phir n numbers. Unka total print karo.\nInput: `3` / `10 20 30` → Output: `60`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long total = 0;

    cout << total;
    return 0;
}`,
        input: "3\n10 20 30",
        expected: "60",
        hint: t("Loop n times. Each time `cin >> x;` and `total += x;`", "n बार लूप चलाओ। हर बार `cin >> x;` और `total += x;`", "n baar loop chalao. Har baar `cin >> x;` aur `total += x;`"),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        total += x;
    }
    cout << total;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 6
  {
    slug: "functions",
    emoji: "🧃",
    title: t("Little Machines (Functions)", "छोटी मशीनें (फ़ंक्शन)", "Chhoti Machines (Functions)"),
    intro: t(
      "A **function** is a little machine. You give it something, it does a job, and gives something back.",
      "**फ़ंक्शन** एक छोटी मशीन है। तुम उसे कुछ देते हो, वो काम करती है, और कुछ वापस देती है।",
      "**Function** ek chhoti machine hai. Tum use kuch dete ho, wo kaam karti hai, aur kuch wapas deti hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A juice machine 🧃: put in an orange → get orange juice. Put in an apple → get apple juice. Same machine, used again and again!",
          "जूस मशीन 🧃: संतरा डालो → संतरे का जूस। सेब डालो → सेब का जूस। एक ही मशीन, बार-बार इस्तेमाल!",
          "Juice machine 🧃: santra daalo → santre ka juice. Seb daalo → seb ka juice. Ek hi machine, baar baar use!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int twice(int x) {
    return x * 2;
}

int main() {
    cout << twice(4) << "\\n";    // 8
    cout << twice(10) << "\\n";   // 20
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`int twice(int x)` means:\n`twice` → the machine's name.\n`(int x)` → it takes one number, called x.\n`int` at the front → it gives back a number.\n`return x * 2;` → give back x two times.",
          "`int twice(int x)` का मतलब:\n`twice` → मशीन का नाम।\n`(int x)` → ये एक नंबर लेती है, नाम x।\n`int` आगे → ये एक नंबर वापस देती है।\n`return x * 2;` → x का दोगुना वापस दो।",
          "`int twice(int x)` ka matlab:\n`twice` → machine ka naam.\n`(int x)` → ye ek number leti hai, naam x.\n`int` aage → ye ek number wapas deti hai.\n`return x * 2;` → x ka double wapas do.",
        ),
      },
      {
        type: "tip",
        body: t(
          "A machine that gives **nothing back** uses `void`. Like a doorbell 🔔 — you press it, it rings, but gives you nothing.",
          "जो मशीन **कुछ वापस नहीं देती** उसमें `void` लिखते हैं। जैसे डोरबेल 🔔 — दबाओ, बजती है, पर कुछ देती नहीं।",
          "Jo machine **kuch wapas nahi deti** usme `void` likhte hain. Jaise doorbell 🔔 — dabao, bajti hai, par kuch deti nahi.",
        ),
      },
      { type: "heading", body: t("The & sign: give the real thing", "& का निशान: असली चीज़ दो", "& ka nishaan: asli cheez do") },
      {
        type: "example",
        body: t(
          "You give your friend a **photocopy** of your drawing. They colour it — your drawing stays the same.\nBut if you give your **real drawing**, their colours show on yours!\nIn C++, `&` means \"give the **real** one\".",
          "तुम दोस्त को अपनी ड्रॉइंग की **फ़ोटोकॉपी** देते हो। वो रंग भरे — तुम्हारी ड्रॉइंग वैसी ही रहती है।\nपर अगर **असली ड्रॉइंग** दो, तो उनके रंग तुम्हारी पर दिखेंगे!\nC++ में `&` का मतलब \"**असली** वाला दो\"।",
          "Tum dost ko apni drawing ki **photocopy** dete ho. Wo colour bhare — tumhari drawing waisi hi rehti hai.\nPar agar **asli drawing** do, to unke colours tumhari pe dikhenge!\nC++ me `&` ka matlab \"**asli** wala do\".",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

void addOneCopy(int x) { x = x + 1; }
void addOneReal(int &x) { x = x + 1; }

int main() {
    int a = 5;
    addOneCopy(a);
    cout << a << "\\n";   // still 5 (photocopy)
    addOneReal(a);
    cout << a << "\\n";   // 6 (real one)
    return 0;
}`,
        caption: t(
          "In DSA we use `&` a lot, so big lists are not copied again and again.",
          "DSA में `&` बहुत लगता है, ताकि बड़ी लिस्ट बार-बार कॉपी न हो।",
          "DSA me `&` bahut lagta hai, taaki badi list baar baar copy na ho.",
        ),
      },
    ],
    practice: [
      {
        q: t("What does `return` do?", "`return` क्या करता है?", "`return` kya karta hai?"),
        options: [t("Gives an answer back", "जवाब वापस देता है", "Answer wapas deta hai"), t("Prints on screen", "स्क्रीन पर छापता है", "Screen pe print karta hai"), t("Starts a loop", "लूप शुरू करता है", "Loop shuru karta hai")],
        answer: 0,
        why: t("`return` sends the answer out of the machine.", "`return` जवाब मशीन से बाहर भेजता है।", "`return` answer machine se bahar bhejta hai."),
      },
      {
        q: t("`int add(int a, int b) { return a + b; }` What is `add(2, 5)`?", "`int add(int a, int b) { return a + b; }` तो `add(2, 5)` क्या है?", "`int add(int a, int b) { return a + b; }` to `add(2, 5)` kya hai?"),
        options: [t("25", "25", "25"), t("7", "7", "7"), t("10", "10", "10")],
        answer: 1,
        why: t("2 + 5 = 7.", "2 + 5 = 7।", "2 + 5 = 7."),
      },
      {
        q: t("What does `&` in `int &x` mean?", "`int &x` में `&` का मतलब?", "`int &x` me `&` ka matlab?"),
        options: [t("Use the real box, not a copy", "कॉपी नहीं, असली डिब्बा", "Copy nahi, asli dabba"), t("Add two numbers", "दो नंबर जोड़ो", "Do numbers jodo"), t("Make it bigger", "बड़ा करो", "Bada karo")],
        answer: 0,
        why: t("`&` = the real thing.", "`&` = असली चीज़।", "`&` = asli cheez."),
      },
    ],
    tryIt: {
      prompt: t("This machine finds the bigger of two numbers. Try your own numbers.", "ये मशीन दो नंबरों में बड़ा ढूँढती है। अपने नंबर डालकर देखो।", "Ye machine do numbers me bada dhoondhti hai. Apne numbers daal ke dekho."),
      code: `#include <bits/stdc++.h>
using namespace std;

int bigger(int a, int b) {
    if (a > b) return a;
    return b;
}

int main() {
    cout << bigger(3, 9) << "\\n";
    cout << bigger(50, 12) << "\\n";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Square machine", "स्क्वायर मशीन", "Square machine"),
        desc: t("Finish the machine `square` so it gives back n × n.\nInput: `7` → Output: `49`", "मशीन `square` पूरी करो ताकि वो n × n वापस दे।\nइनपुट: `7` → आउटपुट: `49`", "Machine `square` poori karo taaki wo n × n wapas de.\nInput: `7` → Output: `49`"),
        starter: `#include <bits/stdc++.h>
using namespace std;

int square(int n) {
    // give back n times n
}

int main() {
    int n;
    cin >> n;
    cout << square(n);
    return 0;
}`,
        input: "7",
        expected: "49",
        hint: t("`return n * n;`", "`return n * n;`", "`return n * n;`"),
        solution: `#include <bits/stdc++.h>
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
    ],
  },

  // ───────────────────────── 7
  {
    slug: "arrays",
    emoji: "🥚",
    title: t("A Row of Boxes (Arrays)", "डिब्बों की कतार (ऐरे)", "Dabbon ki Line (Arrays)"),
    intro: t(
      "Need to keep the marks of 5 friends? Make **one row of 5 boxes** with one name. That's an **array**.",
      "5 दोस्तों के नंबर रखने हैं? एक नाम वाली **5 डिब्बों की कतार** बनाओ। यही **ऐरे** है।",
      "5 doston ke marks rakhne hain? Ek naam wali **5 dabbon ki line** banao. Yahi **array** hai.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "An egg tray 🥚: one tray, many small holes in a row. Each hole has a number — and the counting starts from **0**!",
          "अंडे की ट्रे 🥚: एक ट्रे, कतार में बहुत से छोटे खाने। हर खाने का एक नंबर — और गिनती **0** से शुरू होती है!",
          "Ande ki tray 🥚: ek tray, line me bahut se chhote khaane. Har khaane ka ek number — aur ginti **0** se shuru hoti hai!",
        ),
      },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int marks[5] = {90, 75, 88, 60, 95};

    cout << marks[0] << "\\n";   // first box: 90
    cout << marks[4] << "\\n";   // last box: 95

    marks[1] = 80;              // change box number 1
    cout << marks[1] << "\\n";   // 80
    return 0;
}`,
      },
      {
        type: "warn",
        body: t(
          "5 boxes are numbered **0, 1, 2, 3, 4**. There is **no** box number 5! Asking for it is a mistake.",
          "5 डिब्बों के नंबर **0, 1, 2, 3, 4** हैं। डिब्बा नंबर 5 **है ही नहीं**! उसे माँगना गलती है।",
          "5 dabbon ke number **0, 1, 2, 3, 4** hain. Dabba number 5 **hai hi nahi**! Use maangna galti hai.",
        ),
      },
      { type: "heading", body: t("Fill boxes with a loop", "लूप से डिब्बे भरो", "Loop se dabbe bharo") },
      {
        type: "code",
        code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;                 // 4
    int a[100];
    for (int i = 0; i < n; i++) cin >> a[i];   // 7 2 9 4

    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << "\\n";
    return 0;
}`,
        caption: t(
          "Input: `4` then `7 2 9 4`. The loop goes to box 0, 1, 2, 3 and fills each one.",
          "इनपुट: `4` फिर `7 2 9 4`। लूप डिब्बा 0, 1, 2, 3 पर जाकर हर एक भरता है।",
          "Input: `4` phir `7 2 9 4`. Loop dabba 0, 1, 2, 3 pe jaake har ek bharta hai.",
        ),
      },
      {
        type: "tip",
        body: t(
          "An array's size can't change later. In the next chapters you'll meet `vector` — a **magic** row that can grow. In DSA we mostly use `vector`.",
          "ऐरे का साइज़ बाद में नहीं बदल सकता। आगे तुम `vector` से मिलोगे — एक **जादुई** कतार जो बढ़ सकती है। DSA में ज़्यादातर `vector` ही लगता है।",
          "Array ka size baad me nahi badal sakta. Aage tum `vector` se miloge — ek **jaadui** line jo badh sakti hai. DSA me zyadatar `vector` hi lagta hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("`int a[3] = {4, 8, 6};` What is `a[1]`?", "`int a[3] = {4, 8, 6};` तो `a[1]` क्या है?", "`int a[3] = {4, 8, 6};` to `a[1]` kya hai?"),
        options: [t("4", "4", "4"), t("8", "8", "8"), t("6", "6", "6")],
        answer: 1,
        why: t("Box 0 = 4, box 1 = 8.", "डिब्बा 0 = 4, डिब्बा 1 = 8।", "Dabba 0 = 4, dabba 1 = 8."),
      },
      {
        q: t("An array has 10 boxes. What is the last box number?", "ऐरे में 10 डिब्बे हैं। आखिरी डिब्बे का नंबर?", "Array me 10 dabbe hain. Last dabbe ka number?"),
        options: [t("10", "10", "10"), t("9", "9", "9"), t("1", "1", "1")],
        answer: 1,
        why: t("Counting starts at 0, so the last one is 9.", "गिनती 0 से है, तो आखिरी 9 है।", "Ginti 0 se hai, to last 9 hai."),
      },
    ],
    tryIt: {
      prompt: t("This prints the boxes backwards. Change the numbers and run.", "ये डिब्बों को उल्टा छापता है। नंबर बदलो और चलाओ।", "Ye dabbon ko ulta print karta hai. Numbers badlo aur chalao."),
      code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int a[5] = {1, 2, 3, 4, 5};
    for (int i = 4; i >= 0; i--) cout << a[i] << " ";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("First and last", "पहला और आखिरी", "Pehla aur aakhri"),
        desc: t(
          "Read `n` and n numbers into an array. Print the first and the last number.\nInput: `4` / `3 9 1 7` → Output: `3 7`",
          "`n` और n नंबर ऐरे में पढ़ो। पहला और आखिरी नंबर छापो।\nइनपुट: `4` / `3 9 1 7` → आउटपुट: `3 7`",
          "`n` aur n numbers array me padho. Pehla aur aakhri number print karo.\nInput: `4` / `3 9 1 7` → Output: `3 7`",
        ),
        starter: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];
    for (int i = 0; i < n; i++) cin >> a[i];

    return 0;
}`,
        input: "4\n3 9 1 7",
        expected: "3 7",
        hint: t("First is `a[0]`, last is `a[n - 1]`.", "पहला `a[0]`, आखिरी `a[n - 1]`।", "Pehla `a[0]`, aakhri `a[n - 1]`."),
        solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << a[0] << " " << a[n - 1];
    return 0;
}`,
      },
    ],
  },
];
