import { t, type Chapter } from "./types";

export const cppPart1: Chapter[] = [
  // ───────────────────────── 1
  {
    slug: "hello-world",
    emoji: "👋",
    title: t("What is C++? Your First Program", "C++ क्या है? पहला प्रोग्राम", "C++ kya hai? Pehla Program"),
    intro: t(
      "We will learn what a computer program is, and write our very first C++ program that says **Hello**!",
      "हम सीखेंगे कि प्रोग्राम क्या होता है, और अपना सबसे पहला C++ प्रोग्राम लिखेंगे जो **Hello** बोलेगा!",
      "Hum seekhenge ki program kya hota hai, aur apna sabse pehla C++ program likhenge jo **Hello** bolega!",
    ),
    learn: [
      { type: "heading", body: t("What is a program?", "प्रोग्राम क्या होता है?", "Program kya hota hai?") },
      {
        type: "text",
        body: t(
          "A computer is very fast, but it is not smart on its own. It only does what we tell it. A **program** is a list of instructions (orders) that we give to the computer, step by step.",
          "कंप्यूटर बहुत तेज़ है, पर खुद से समझदार नहीं है। वो सिर्फ़ वही करता है जो हम बोलते हैं। **प्रोग्राम** मतलब निर्देशों (हुक्मों) की एक लिस्ट, जो हम कंप्यूटर को एक-एक करके देते हैं।",
          "Computer bahut fast hai, par khud se smart nahi hai. Wo sirf wahi karta hai jo hum bolte hain. **Program** matlab instructions (orders) ki ek list, jo hum computer ko step by step dete hain.",
        ),
      },
      {
        type: "example",
        body: t(
          "Think of making Maggi 🍜: 1) Boil water. 2) Add noodles. 3) Add masala. 4) Wait 2 minutes. That is a program for making Maggi! A computer program is the same — just steps written in a language the computer understands.",
          "मैगी बनाना सोचो 🍜: 1) पानी उबालो। 2) नूडल्स डालो। 3) मसाला डालो। 4) 2 मिनट रुको। यही तो मैगी बनाने का प्रोग्राम है! कंप्यूटर का प्रोग्राम भी ऐसा ही है — बस स्टेप्स ऐसी भाषा में लिखे होते हैं जो कंप्यूटर समझे।",
          "Maggi banana socho 🍜: 1) Paani ubaalo. 2) Noodles daalo. 3) Masala daalo. 4) 2 minute ruko. Yahi to Maggi banane ka program hai! Computer ka program bhi aisa hi hai — bas steps aisi language me likhe hote hain jo computer samjhe.",
        ),
      },
      { type: "heading", body: t("What is C++?", "C++ क्या है?", "C++ kya hai?") },
      {
        type: "text",
        body: t(
          "**C++** is a programming language — a special language to talk to computers. It is very fast and powerful. Games, browsers like Chrome, and even parts of Windows are made with C++!",
          "**C++** एक प्रोग्रामिंग भाषा है — कंप्यूटर से बात करने की एक खास भाषा। ये बहुत तेज़ और ताकतवर है। गेम्स, Chrome जैसे ब्राउज़र, और Windows के हिस्से भी C++ से बने हैं!",
          "**C++** ek programming language hai — computer se baat karne ki ek special language. Ye bahut fast aur powerful hai. Games, Chrome jaise browser, aur Windows ke parts bhi C++ se bane hain!",
        ),
      },
      { type: "heading", body: t("Your first program", "तुम्हारा पहला प्रोग्राम", "Tumhara pehla program") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!";
    return 0;
}`,
        caption: t(
          "Press **▶ Try this code** and then **Run**. The computer will print Hello, World!",
          "**▶ यह कोड चलाकर देखो** दबाओ, फिर **चलाओ**। कंप्यूटर Hello, World! लिखेगा।",
          "**▶ Ye code chala ke dekho** dabao, phir **Run karo**. Computer Hello, World! likhega.",
        ),
      },
      { type: "heading", body: t("Let's understand each line", "हर लाइन को समझते हैं", "Har line ko samajhte hain") },
      {
        type: "text",
        body: t(
          "`#include <iostream>` → Brings a toolbox that lets us print and read things. (io = input/output)\n`using namespace std;` → Lets us write `cout` instead of the long name `std::cout`.\n`int main() { ... }` → The **main door** of the program. The computer always starts from here.\n`cout << \"Hello, World!\";` → **cout** means \"show on screen\". Whatever is inside quotes \" \" gets printed.\n`return 0;` → Tells the computer \"Everything went fine, the program is finished.\"",
          "`#include <iostream>` → एक टूलबॉक्स लाता है जिससे हम चीज़ें दिखा और पढ़ सकते हैं। (io = इनपुट/आउटपुट)\n`using namespace std;` → इससे हम लंबा नाम `std::cout` की जगह सिर्फ़ `cout` लिख सकते हैं।\n`int main() { ... }` → प्रोग्राम का **मेन दरवाज़ा**। कंप्यूटर हमेशा यहीं से शुरू करता है।\n`cout << \"Hello, World!\";` → **cout** मतलब \"स्क्रीन पर दिखाओ\"। जो भी \" \" के अंदर है, वो छप जाता है।\n`return 0;` → कंप्यूटर को बताता है \"सब ठीक रहा, प्रोग्राम खत्म।\"",
          "`#include <iostream>` → Ek toolbox laata hai jisse hum cheezein dikha aur padh sakte hain. (io = input/output)\n`using namespace std;` → Isse hum lamba naam `std::cout` ki jagah sirf `cout` likh sakte hain.\n`int main() { ... }` → Program ka **main darwaza**. Computer hamesha yahin se shuru karta hai.\n`cout << \"Hello, World!\";` → **cout** matlab \"screen pe dikhao\". Jo bhi \" \" ke andar hai, wo print ho jaata hai.\n`return 0;` → Computer ko batata hai \"Sab theek raha, program khatam.\"",
        ),
      },
      {
        type: "warn",
        body: t(
          "Every instruction ends with a semicolon `;` — like a full stop in English. Forgetting it is the most common mistake!",
          "हर निर्देश के अंत में सेमीकोलन `;` लगता है — जैसे हिंदी में पूर्ण विराम (।)। इसे भूलना सबसे आम गलती है!",
          "Har instruction ke end me semicolon `;` lagta hai — jaise Hindi me full stop (।). Ise bhoolna sabse common galti hai!",
        ),
      },
      {
        type: "tip",
        body: t(
          "C++ is **case-sensitive**: `cout` and `Cout` are different. Always write in small letters like the examples.",
          "C++ **छोटे-बड़े अक्षरों** में फ़र्क करता है: `cout` और `Cout` अलग हैं। हमेशा उदाहरण जैसे छोटे अक्षरों में लिखो।",
          "C++ **chhote-bade letters** me farak karta hai: `cout` aur `Cout` alag hain. Hamesha examples jaise small letters me likho.",
        ),
      },
    ],
    practice: [
      {
        q: t("Where does a C++ program start running?", "C++ प्रोग्राम कहाँ से चलना शुरू होता है?", "C++ program kahan se chalna shuru hota hai?"),
        options: [t("From `main()`", "`main()` से", "`main()` se"), t("From the last line", "आखिरी लाइन से", "Last line se"), t("From `cout`", "`cout` से", "`cout` se"), t("From anywhere", "कहीं से भी", "Kahin se bhi")],
        answer: 0,
        why: t("`main()` is the main door. The computer always enters from there.", "`main()` मेन दरवाज़ा है। कंप्यूटर हमेशा वहीं से अंदर आता है।", "`main()` main darwaza hai. Computer hamesha wahin se andar aata hai."),
      },
      {
        q: t("What does `cout` do?", "`cout` क्या करता है?", "`cout` kya karta hai?"),
        options: [t("Deletes the screen", "स्क्रीन मिटाता है", "Screen mitata hai"), t("Shows text on the screen", "स्क्रीन पर लिखा हुआ दिखाता है", "Screen pe text dikhata hai"), t("Counts numbers", "गिनती करता है", "Ginti karta hai"), t("Closes the program", "प्रोग्राम बंद करता है", "Program band karta hai")],
        answer: 1,
        why: t("`cout` = console output = show on screen.", "`cout` = कंसोल आउटपुट = स्क्रीन पर दिखाओ।", "`cout` = console output = screen pe dikhao."),
      },
      {
        q: t("Which symbol ends every instruction?", "हर निर्देश किस चिन्ह से खत्म होता है?", "Har instruction kis symbol se khatam hota hai?"),
        options: [t("`.`", "`.`", "`.`"), t("`:`", "`:`", "`:`"), t("`;`", "`;`", "`;`"), t("`!`", "`!`", "`!`")],
        answer: 2,
        why: t("The semicolon `;` is C++'s full stop.", "सेमीकोलन `;` C++ का पूर्ण विराम है।", "Semicolon `;` C++ ka full stop hai."),
      },
    ],
    tryIt: {
      prompt: t("Change the text inside the quotes to your own name and press Run!", "\" \" के अंदर का लिखा बदलकर अपना नाम लिखो और चलाओ!", "Quotes ke andar ka text badal ke apna naam likho aur Run karo!"),
      code: `#include <iostream>
using namespace std;

int main() {
    cout << "My name is Aman";
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Say Hello to C++", "C++ को हैलो बोलो", "C++ ko Hello bolo"),
        desc: t("Write a program that prints exactly: `Hello C++`", "ऐसा प्रोग्राम लिखो जो बिल्कुल यही छापे: `Hello C++`", "Aisa program likho jo exactly ye print kare: `Hello C++`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    // write your code here

    return 0;
}`,
        expected: "Hello C++",
        hint: t("Use `cout << \"Hello C++\";`", "`cout << \"Hello C++\";` लिखो", "`cout << \"Hello C++\";` likho"),
        solution: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello C++";
    return 0;
}`,
      },
      {
        title: t("I love coding", "मुझे कोडिंग पसंद है", "Mujhe coding pasand hai"),
        desc: t("Print exactly: `I love coding!`", "बिल्कुल यही छापो: `I love coding!`", "Exactly ye print karo: `I love coding!`"),
        starter: `#include <iostream>
using namespace std;

int main() {

    return 0;
}`,
        expected: "I love coding!",
        hint: t("Don't forget the `!` and the semicolon.", "`!` और सेमीकोलन मत भूलना।", "`!` aur semicolon mat bhoolna."),
        solution: `#include <iostream>
using namespace std;

int main() {
    cout << "I love coding!";
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 2
  {
    slug: "output-comments",
    emoji: "🖨️",
    title: t("Printing & Comments", "प्रिंट करना और कमेंट्स", "Print karna aur Comments"),
    intro: t(
      "Learn to print on **new lines**, print numbers, and write **comments** — notes for humans that the computer ignores.",
      "**नई लाइन** पर छापना, नंबर छापना, और **कमेंट्स** लिखना सीखो — इंसानों के लिए नोट्स जिन्हें कंप्यूटर नज़रअंदाज़ करता है।",
      "**Nayi line** pe print karna, numbers print karna, aur **comments** likhna seekho — insaano ke liye notes jinhe computer ignore karta hai.",
    ),
    learn: [
      { type: "heading", body: t("Printing on a new line", "नई लाइन पर छापना", "Nayi line pe print karna") },
      {
        type: "text",
        body: t(
          "If you write two `cout`s, the text sticks together on one line. To go to the next line, use `endl` (end line) or `\\n`.",
          "अगर दो `cout` लिखो तो लिखा हुआ एक ही लाइन में चिपक जाता है। अगली लाइन पर जाने के लिए `endl` (end line) या `\\n` लगाओ।",
          "Agar do `cout` likho to text ek hi line me chipak jaata hai. Agli line pe jaane ke liye `endl` (end line) ya `\\n` lagao.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "Line one" << endl;
    cout << "Line two\\n";
    cout << "Line three";
    return 0;
}`,
        caption: t("`endl` and `\\n` both mean: press Enter here.", "`endl` और `\\n` दोनों का मतलब: यहाँ Enter दबाओ।", "`endl` aur `\\n` dono ka matlab: yahan Enter dabao."),
      },
      {
        type: "example",
        body: t(
          "Writing in a notebook: when a line ends, you move your pen to the next line. `endl` is you moving the pen down.",
          "कॉपी में लिखते समय, जब लाइन खत्म होती है तो पेन अगली लाइन पर ले जाते हो। `endl` वही पेन नीचे ले जाना है।",
          "Copy me likhte time, jab line khatam hoti hai to pen agli line pe le jaate ho. `endl` wahi pen neeche le jaana hai.",
        ),
      },
      { type: "heading", body: t("Printing numbers & joining things", "नंबर छापना और चीज़ें जोड़ना", "Numbers print karna aur cheezein jodna") },
      {
        type: "text",
        body: t(
          "Numbers don't need quotes. You can chain many things with `<<`. Text in quotes is printed **as it is**, but numbers without quotes can be **calculated**.",
          "नंबर को \" \" की ज़रूरत नहीं। `<<` से कई चीज़ें एक साथ जोड़ सकते हो। \" \" वाला लिखा **जैसा है वैसा** छपता है, पर बिना \" \" वाले नंबर का **हिसाब** होता है।",
          "Numbers ko quotes ki zarurat nahi. `<<` se kai cheezein ek saath jod sakte ho. Quotes wala text **jaisa hai waisa** print hota hai, par bina quotes wale numbers ka **calculation** hota hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "2 + 3" << endl;   // prints the text 2 + 3
    cout << 2 + 3 << endl;     // calculates and prints 5
    cout << "Age: " << 10 << " years" << endl;
    return 0;
}`,
      },
      { type: "heading", body: t("Comments: notes for humans", "कमेंट्स: इंसानों के लिए नोट्स", "Comments: insaano ke liye notes") },
      {
        type: "text",
        body: t(
          "A **comment** is a note in your code. The computer skips it completely. Use `//` for one line, and `/* ... */` for many lines.",
          "**कमेंट** तुम्हारे कोड में लिखा एक नोट है। कंप्यूटर इसे पूरा छोड़ देता है। एक लाइन के लिए `//` और कई लाइनों के लिए `/* ... */` लिखो।",
          "**Comment** tumhare code me likha ek note hai. Computer ise poora skip kar deta hai. Ek line ke liye `//` aur kai lines ke liye `/* ... */` likho.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    // This line prints a greeting
    cout << "Namaste!" << endl;

    /* This is a
       big comment */
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "Good programmers write comments so that friends (and future you!) understand the code easily.",
          "अच्छे प्रोग्रामर कमेंट लिखते हैं ताकि दोस्त (और आगे चलकर तुम खुद!) कोड आसानी से समझ सको।",
          "Achhe programmers comments likhte hain taaki dost (aur aage chal ke tum khud!) code aasani se samajh sako.",
        ),
      },
    ],
    practice: [
      {
        q: t("What does `cout << 4 + 4;` print?", "`cout << 4 + 4;` क्या छापेगा?", "`cout << 4 + 4;` kya print karega?"),
        options: [t("`4 + 4`", "`4 + 4`", "`4 + 4`"), t("`8`", "`8`", "`8`"), t("`44`", "`44`", "`44`"), t("Error", "एरर", "Error")],
        answer: 1,
        why: t("No quotes, so the computer calculates 4 + 4 = 8.", "\" \" नहीं हैं, तो कंप्यूटर 4 + 4 = 8 का हिसाब करता है।", "Quotes nahi hain, to computer 4 + 4 = 8 calculate karta hai."),
      },
      {
        q: t("Which one moves to a new line?", "कौन सा नई लाइन पर ले जाता है?", "Kaun sa nayi line pe le jaata hai?"),
        options: [t("`endl`", "`endl`", "`endl`"), t("`end`", "`end`", "`end`"), t("`//`", "`//`", "`//`"), t("`newline`", "`newline`", "`newline`")],
        answer: 0,
        why: t("`endl` = end line. `\\n` also works.", "`endl` = end line। `\\n` भी काम करता है।", "`endl` = end line. `\\n` bhi kaam karta hai."),
      },
      {
        q: t("What happens to a comment when the program runs?", "प्रोग्राम चलने पर कमेंट का क्या होता है?", "Program chalne pe comment ka kya hota hai?"),
        options: [t("It is printed", "वो छपता है", "Wo print hota hai"), t("It causes an error", "एरर आता है", "Error aata hai"), t("It is ignored", "उसे छोड़ दिया जाता है", "Use ignore kar diya jaata hai"), t("It runs twice", "दो बार चलता है", "Do baar chalta hai")],
        answer: 2,
        why: t("Comments are only for humans. The computer skips them.", "कमेंट सिर्फ़ इंसानों के लिए हैं। कंप्यूटर इन्हें छोड़ देता है।", "Comments sirf insaano ke liye hain. Computer inhe skip kar deta hai."),
      },
    ],
    tryIt: {
      prompt: t("Print your name, your class and your favourite food — each on a new line.", "अपना नाम, अपनी क्लास और पसंदीदा खाना छापो — हर एक नई लाइन पर।", "Apna naam, apni class aur favourite khana print karo — har ek nayi line pe."),
      code: `#include <iostream>
using namespace std;

int main() {
    cout << "Name: Riya" << endl;
    cout << "Class: 5" << endl;
    cout << "Food: Pizza" << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Three lines", "तीन लाइनें", "Teen lines"),
        desc: t("Print these 3 words, each on its own line:\n`Red`\n`Green`\n`Blue`", "ये 3 शब्द छापो, हर एक अपनी लाइन पर:\n`Red`\n`Green`\n`Blue`", "Ye 3 words print karo, har ek apni line pe:\n`Red`\n`Green`\n`Blue`"),
        starter: `#include <iostream>
using namespace std;

int main() {

    return 0;
}`,
        expected: "Red\nGreen\nBlue",
        hint: t("Use `endl` after each word.", "हर शब्द के बाद `endl` लगाओ।", "Har word ke baad `endl` lagao."),
        solution: `#include <iostream>
using namespace std;

int main() {
    cout << "Red" << endl;
    cout << "Green" << endl;
    cout << "Blue" << endl;
    return 0;
}`,
      },
      {
        title: t("Calculator line", "कैलकुलेटर लाइन", "Calculator line"),
        desc: t("Print exactly `10 x 5 = 50`. Let the computer calculate the `50` part using `10 * 5`.", "बिल्कुल `10 x 5 = 50` छापो। `50` वाला हिस्सा कंप्यूटर से `10 * 5` लिखकर निकलवाओ।", "Exactly `10 x 5 = 50` print karo. `50` wala part computer se `10 * 5` likh ke nikalwao."),
        starter: `#include <iostream>
using namespace std;

int main() {
    cout << "10 x 5 = " << ;
    return 0;
}`,
        expected: "10 x 5 = 50",
        hint: t("In C++ multiply is `*`. Write `<< 10 * 5`.", "C++ में गुणा `*` से होता है। `<< 10 * 5` लिखो।", "C++ me multiply `*` se hota hai. `<< 10 * 5` likho."),
        solution: `#include <iostream>
using namespace std;

int main() {
    cout << "10 x 5 = " << 10 * 5;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 3
  {
    slug: "variables",
    emoji: "📦",
    title: t("Variables & Data Types", "वेरिएबल और डेटा टाइप", "Variables aur Data Types"),
    intro: t(
      "A **variable** is a box with a name where we keep a value. Learn the different types of boxes: numbers, decimals, letters and true/false.",
      "**वेरिएबल** एक नाम वाला डिब्बा है जिसमें हम कोई वैल्यू रखते हैं। अलग-अलग तरह के डिब्बे सीखो: नंबर, दशमलव, अक्षर और सही/गलत।",
      "**Variable** ek naam wala dabba hai jisme hum koi value rakhte hain. Alag alag tarah ke dabbe seekho: numbers, decimal, letters aur true/false.",
    ),
    learn: [
      { type: "heading", body: t("A box with a name", "नाम वाला डिब्बा", "Naam wala dabba") },
      {
        type: "example",
        body: t(
          "In your kitchen there are boxes with labels: \"Sugar\", \"Salt\", \"Rice\". You put things inside and take them out later. A **variable** is exactly that — a labelled box inside the computer's memory.",
          "तुम्हारी रसोई में लेबल वाले डिब्बे होते हैं: \"चीनी\", \"नमक\", \"चावल\"। तुम उनमें चीज़ें रखते हो और बाद में निकालते हो। **वेरिएबल** बिल्कुल वही है — कंप्यूटर की मेमोरी में एक लेबल वाला डिब्बा।",
          "Tumhari kitchen me label wale dabbe hote hain: \"Cheeni\", \"Namak\", \"Chawal\". Tum unme cheezein rakhte ho aur baad me nikaalte ho. **Variable** bilkul wahi hai — computer ki memory me ek label wala dabba.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int age = 10;          // a box named age, holding 10
    cout << "My age is " << age << endl;

    age = 11;              // put a new value in the same box
    cout << "Next year I will be " << age << endl;
    return 0;
}`,
        caption: t(
          "`int age = 10;` → make a box of type **int**, name it **age**, and put **10** inside.",
          "`int age = 10;` → **int** तरह का डिब्बा बनाओ, नाम रखो **age**, और अंदर **10** रखो।",
          "`int age = 10;` → **int** type ka dabba banao, naam rakho **age**, aur andar **10** rakho.",
        ),
      },
      { type: "heading", body: t("Types of boxes (data types)", "डिब्बों के प्रकार (डेटा टाइप)", "Dabbon ke types (data types)") },
      {
        type: "text",
        body: t(
          "Different things need different boxes:\n`int` → whole numbers like 5, -20, 1000\n`double` → decimal numbers like 3.14, 99.5\n`char` → a single letter in single quotes like 'A'\n`string` → words or sentences in double quotes like \"Rahul\"\n`bool` → only `true` or `false`",
          "अलग चीज़ों के लिए अलग डिब्बे:\n`int` → पूरे नंबर जैसे 5, -20, 1000\n`double` → दशमलव वाले नंबर जैसे 3.14, 99.5\n`char` → एक अक्षर, सिंगल कोट में जैसे 'A'\n`string` → शब्द या वाक्य, डबल कोट में जैसे \"Rahul\"\n`bool` → सिर्फ़ `true` (सही) या `false` (गलत)",
          "Alag cheezon ke liye alag dabbe:\n`int` → poore numbers jaise 5, -20, 1000\n`double` → decimal wale numbers jaise 3.14, 99.5\n`char` → ek letter, single quotes me jaise 'A'\n`string` → words ya sentence, double quotes me jaise \"Rahul\"\n`bool` → sirf `true` ya `false`",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int marks = 95;
    double height = 4.5;
    char grade = 'A';
    string name = "Priya";
    bool passed = true;

    cout << name << " got " << marks << " marks" << endl;
    cout << "Grade: " << grade << endl;
    cout << "Height: " << height << " feet" << endl;
    cout << "Passed: " << passed << endl;  // true prints as 1
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "When you print a `bool`, `true` shows as **1** and `false` shows as **0**.",
          "`bool` छापने पर `true` **1** दिखता है और `false` **0** दिखता है।",
          "`bool` print karne pe `true` **1** dikhta hai aur `false` **0** dikhta hai.",
        ),
      },
      { type: "heading", body: t("Rules for naming boxes", "डिब्बों के नाम रखने के नियम", "Dabbon ke naam rakhne ke rules") },
      {
        type: "text",
        body: t(
          "✅ Can use letters, numbers and `_` (like `total_marks`, `score2`)\n❌ Cannot start with a number (`2score` is wrong)\n❌ No spaces (`my age` is wrong)\n❌ Cannot use C++ words like `int`, `return`\nTip: Use meaningful names like `price` instead of `x`.",
          "✅ अक्षर, नंबर और `_` चल सकते हैं (जैसे `total_marks`, `score2`)\n❌ नंबर से शुरू नहीं हो सकता (`2score` गलत है)\n❌ बीच में स्पेस नहीं (`my age` गलत है)\n❌ C++ के अपने शब्द नहीं जैसे `int`, `return`\nटिप: `x` की जगह `price` जैसे समझ आने वाले नाम रखो।",
          "✅ Letters, numbers aur `_` chal sakte hain (jaise `total_marks`, `score2`)\n❌ Number se shuru nahi ho sakta (`2score` galat hai)\n❌ Beech me space nahi (`my age` galat hai)\n❌ C++ ke apne words nahi jaise `int`, `return`\nTip: `x` ki jagah `price` jaise samajh aane wale naam rakho.",
        ),
      },
      {
        type: "warn",
        body: t(
          "If you put a decimal in an `int` box, the decimal part is cut off! `int x = 7.9;` stores just **7**.",
          "अगर `int` डिब्बे में दशमलव डालो तो दशमलव वाला हिस्सा कट जाता है! `int x = 7.9;` में सिर्फ़ **7** रहेगा।",
          "Agar `int` dabbe me decimal daalo to decimal wala part kat jaata hai! `int x = 7.9;` me sirf **7** rahega.",
        ),
      },
    ],
    practice: [
      {
        q: t("Which type stores `3.14`?", "`3.14` किस टाइप में रखेंगे?", "`3.14` kis type me rakhenge?"),
        options: [t("`int`", "`int`", "`int`"), t("`char`", "`char`", "`char`"), t("`double`", "`double`", "`double`"), t("`bool`", "`bool`", "`bool`")],
        answer: 2,
        why: t("Decimal numbers go in `double`.", "दशमलव वाले नंबर `double` में जाते हैं।", "Decimal numbers `double` me jaate hain."),
      },
      {
        q: t("Which variable name is correct?", "कौन सा वेरिएबल नाम सही है?", "Kaun sa variable naam sahi hai?"),
        options: [t("`2marks`", "`2marks`", "`2marks`"), t("`my marks`", "`my marks`", "`my marks`"), t("`total_marks`", "`total_marks`", "`total_marks`"), t("`int`", "`int`", "`int`")],
        answer: 2,
        why: t("`total_marks` uses letters and underscore — perfect!", "`total_marks` में अक्षर और अंडरस्कोर हैं — बिल्कुल सही!", "`total_marks` me letters aur underscore hain — perfect!"),
      },
      {
        q: t("`int a = 5; a = 8;` What is in `a` now?", "`int a = 5; a = 8;` अब `a` में क्या है?", "`int a = 5; a = 8;` Ab `a` me kya hai?"),
        options: [t("5", "5", "5"), t("8", "8", "8"), t("13", "13", "13"), t("58", "58", "58")],
        answer: 1,
        why: t("The new value 8 replaces the old value 5.", "नई वैल्यू 8 ने पुरानी 5 की जगह ले ली।", "Nayi value 8 ne purani 5 ki jagah le li."),
      },
      {
        q: t("How do we write a single letter in a `char`?", "`char` में एक अक्षर कैसे लिखते हैं?", "`char` me ek letter kaise likhte hain?"),
        options: [t("`\"A\"`", "`\"A\"`", "`\"A\"`"), t("`'A'`", "`'A'`", "`'A'`"), t("`A`", "`A`", "`A`"), t("`(A)`", "`(A)`", "`(A)`")],
        answer: 1,
        why: t("A `char` uses single quotes: 'A'. Double quotes are for strings.", "`char` में सिंगल कोट लगता है: 'A'। डबल कोट string के लिए है।", "`char` me single quotes lagte hain: 'A'. Double quotes string ke liye hain."),
      },
    ],
    tryIt: {
      prompt: t("Make variables about yourself — name, age, favourite colour — and print them.", "अपने बारे में वेरिएबल बनाओ — नाम, उम्र, पसंदीदा रंग — और उन्हें छापो।", "Apne baare me variables banao — naam, age, favourite colour — aur unhe print karo."),
      code: `#include <iostream>
using namespace std;

int main() {
    string name = "Aarav";
    int age = 9;
    string colour = "Blue";

    cout << "Hi, I am " << name << endl;
    cout << "I am " << age << " years old" << endl;
    cout << "I like " << colour << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Student card", "स्टूडेंट कार्ड", "Student card"),
        desc: t(
          "Make variables `name = \"Kabir\"` and `age = 12`, then print:\n`Name: Kabir`\n`Age: 12`",
          "वेरिएबल बनाओ `name = \"Kabir\"` और `age = 12`, फिर छापो:\n`Name: Kabir`\n`Age: 12`",
          "Variables banao `name = \"Kabir\"` aur `age = 12`, phir print karo:\n`Name: Kabir`\n`Age: 12`",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    // make the variables

    // print them

    return 0;
}`,
        expected: "Name: Kabir\nAge: 12",
        hint: t("`string name = \"Kabir\";` and `int age = 12;` then `cout << \"Name: \" << name << endl;`", "`string name = \"Kabir\";` और `int age = 12;` फिर `cout << \"Name: \" << name << endl;`", "`string name = \"Kabir\";` aur `int age = 12;` phir `cout << \"Name: \" << name << endl;`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    string name = "Kabir";
    int age = 12;
    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    return 0;
}`,
      },
      {
        title: t("Box swap", "डिब्बे बदलो", "Dabbe badlo"),
        desc: t(
          "`a = 3` and `b = 7`. Swap them so `a` becomes 7 and `b` becomes 3. Then print `a=7 b=3`.\nUse a third box `temp`!",
          "`a = 3` और `b = 7` है। इन्हें बदलो ताकि `a` 7 हो जाए और `b` 3। फिर छापो `a=7 b=3`।\nतीसरा डिब्बा `temp` इस्तेमाल करो!",
          "`a = 3` aur `b = 7` hai. Inhe swap karo taaki `a` 7 ho jaye aur `b` 3. Phir print karo `a=7 b=3`.\nTeesra dabba `temp` use karo!",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    int a = 3, b = 7;
    int temp;
    // swap here

    cout << "a=" << a << " b=" << b;
    return 0;
}`,
        expected: "a=7 b=3",
        hint: t(
          "Like swapping juice between two glasses using an empty glass: `temp = a; a = b; b = temp;`",
          "जैसे दो गिलासों का जूस बदलने के लिए खाली गिलास चाहिए: `temp = a; a = b; b = temp;`",
          "Jaise do glass ka juice badalne ke liye khaali glass chahiye: `temp = a; a = b; b = temp;`",
        ),
        solution: `#include <iostream>
using namespace std;

int main() {
    int a = 3, b = 7;
    int temp;
    temp = a;
    a = b;
    b = temp;
    cout << "a=" << a << " b=" << b;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 4
  {
    slug: "input",
    emoji: "⌨️",
    title: t("Taking Input with cin", "cin से इनपुट लेना", "cin se Input lena"),
    intro: t(
      "So far the computer only talked. Now it will **listen**! Use `cin` to take values from the user.",
      "अब तक कंप्यूटर सिर्फ़ बोल रहा था। अब वो **सुनेगा**! यूज़र से वैल्यू लेने के लिए `cin` इस्तेमाल करो।",
      "Ab tak computer sirf bol raha tha. Ab wo **sunega**! User se value lene ke liye `cin` use karo.",
    ),
    learn: [
      { type: "heading", body: t("cout talks, cin listens", "cout बोलता है, cin सुनता है", "cout bolta hai, cin sunta hai") },
      {
        type: "text",
        body: t(
          "`cout <<` sends things **out** to the screen. `cin >>` takes things **in** from the keyboard and puts them into a variable. Look at the arrows: `>>` points **into** the variable.",
          "`cout <<` चीज़ें स्क्रीन पर **बाहर** भेजता है। `cin >>` कीबोर्ड से चीज़ें **अंदर** लेकर वेरिएबल में रखता है। तीर देखो: `>>` वेरिएबल की **तरफ़** इशारा करता है।",
          "`cout <<` cheezein screen pe **bahar** bhejta hai. `cin >>` keyboard se cheezein **andar** leke variable me rakhta hai. Arrows dekho: `>>` variable ki **taraf** point karta hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int age;
    cout << "Enter your age: ";
    cin >> age;
    cout << "Wow! You are " << age << " years old." << endl;
    return 0;
}`,
        caption: t(
          "Click **Try this code**, type a number like `10` in the **Input** box, then press Run.",
          "**यह कोड चलाकर देखो** दबाओ, **इनपुट** बॉक्स में `10` जैसा नंबर लिखो, फिर चलाओ।",
          "**Ye code chala ke dekho** dabao, **Input** box me `10` jaisa number likho, phir Run karo.",
        ),
      },
      {
        type: "example",
        body: t(
          "A shopkeeper asks \"How many chocolates?\" You say \"3\". He remembers 3 and gives you 3 chocolates. `cin` is the shopkeeper listening and remembering.",
          "दुकानदार पूछता है \"कितनी चॉकलेट?\" तुम बोलते हो \"3\"। वो 3 याद रखता है और 3 चॉकलेट देता है। `cin` वही सुनने और याद रखने वाला दुकानदार है।",
          "Dukaandaar poochta hai \"Kitni chocolate?\" Tum bolte ho \"3\". Wo 3 yaad rakhta hai aur 3 chocolate deta hai. `cin` wahi sunne aur yaad rakhne wala dukaandaar hai.",
        ),
      },
      { type: "heading", body: t("Taking many inputs", "कई इनपुट लेना", "Kai inputs lena") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;        // type: 4 6
    cout << "Sum = " << a + b << endl;
    return 0;
}`,
        caption: t("Give both numbers in the input box separated by a space or new line: `4 6`", "इनपुट बॉक्स में दोनों नंबर स्पेस या नई लाइन से अलग करके दो: `4 6`", "Input box me dono numbers space ya nayi line se alag karke do: `4 6`"),
      },
      { type: "heading", body: t("Reading a full sentence", "पूरा वाक्य पढ़ना", "Poora sentence padhna") },
      {
        type: "text",
        body: t(
          "`cin >>` stops reading at a space. So for \"Rahul Sharma\" it would only read \"Rahul\". To read a full line with spaces, use `getline(cin, variable);`",
          "`cin >>` स्पेस आते ही पढ़ना रोक देता है। तो \"Rahul Sharma\" में से सिर्फ़ \"Rahul\" पढ़ेगा। स्पेस वाली पूरी लाइन पढ़ने के लिए `getline(cin, variable);` लिखो।",
          "`cin >>` space aate hi padhna rok deta hai. To \"Rahul Sharma\" me se sirf \"Rahul\" padhega. Space wali poori line padhne ke liye `getline(cin, variable);` likho.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string fullName;
    getline(cin, fullName);   // type: Rahul Sharma
    cout << "Hello, " << fullName << "!" << endl;
    return 0;
}`,
      },
      {
        type: "warn",
        body: t(
          "Remember: `cin >>` (arrows into the box) and `cout <<` (arrows out to the screen). Mixing them up is a common mistake.",
          "याद रखो: `cin >>` (तीर डिब्बे के अंदर) और `cout <<` (तीर स्क्रीन की तरफ़)। इन्हें उलझा देना आम गलती है।",
          "Yaad rakho: `cin >>` (arrows dabbe ke andar) aur `cout <<` (arrows screen ki taraf). Inhe mix kar dena common galti hai.",
        ),
      },
    ],
    practice: [
      {
        q: t("Which line takes input into `x`?", "कौन सी लाइन `x` में इनपुट लेती है?", "Kaun si line `x` me input leti hai?"),
        options: [t("`cout >> x;`", "`cout >> x;`", "`cout >> x;`"), t("`cin << x;`", "`cin << x;`", "`cin << x;`"), t("`cin >> x;`", "`cin >> x;`", "`cin >> x;`"), t("`input x;`", "`input x;`", "`input x;`")],
        answer: 2,
        why: t("`cin >> x;` — arrows point into x.", "`cin >> x;` — तीर x के अंदर जाते हैं।", "`cin >> x;` — arrows x ke andar jaate hain."),
      },
      {
        q: t("To read \"I love India\" fully (with spaces) we use…", "\"I love India\" पूरा (स्पेस के साथ) पढ़ने के लिए…", "\"I love India\" poora (spaces ke saath) padhne ke liye…"),
        options: [t("`cin >> s;`", "`cin >> s;`", "`cin >> s;`"), t("`getline(cin, s);`", "`getline(cin, s);`", "`getline(cin, s);`"), t("`cout << s;`", "`cout << s;`", "`cout << s;`"), t("`read(s);`", "`read(s);`", "`read(s);`")],
        answer: 1,
        why: t("`getline` reads the whole line including spaces.", "`getline` स्पेस समेत पूरी लाइन पढ़ता है।", "`getline` spaces samet poori line padhta hai."),
      },
      {
        q: t("Input is `5 9`. After `cin >> a >> b;` what is `b`?", "इनपुट `5 9` है। `cin >> a >> b;` के बाद `b` क्या है?", "Input `5 9` hai. `cin >> a >> b;` ke baad `b` kya hai?"),
        options: [t("5", "5", "5"), t("9", "9", "9"), t("14", "14", "14"), t("59", "59", "59")],
        answer: 1,
        why: t("First number goes to `a`, second to `b`.", "पहला नंबर `a` में, दूसरा `b` में।", "Pehla number `a` me, doosra `b` me."),
      },
    ],
    tryIt: {
      prompt: t("Type your name in the input box and run. Try different names!", "इनपुट बॉक्स में अपना नाम लिखो और चलाओ। अलग-अलग नाम आज़माओ!", "Input box me apna naam likho aur run karo. Alag alag naam try karo!"),
      code: `#include <iostream>
using namespace std;

int main() {
    string name;
    cin >> name;
    cout << "Welcome, " << name << "! 🎉" << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Double it", "दोगुना करो", "Double karo"),
        desc: t("Read a number `n` and print `n * 2`.\nInput is `21`, so the output should be `42`.", "एक नंबर `n` पढ़ो और `n * 2` छापो।\nइनपुट `21` है, तो आउटपुट `42` आना चाहिए।", "Ek number `n` padho aur `n * 2` print karo.\nInput `21` hai, to output `42` aana chahiye."),
        starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    // read n, print n * 2

    return 0;
}`,
        input: "21",
        expected: "42",
        hint: t("`cin >> n;` then `cout << n * 2;`", "`cin >> n;` फिर `cout << n * 2;`", "`cin >> n;` phir `cout << n * 2;`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << n * 2;
    return 0;
}`,
      },
      {
        title: t("Greeting machine", "स्वागत मशीन", "Greeting machine"),
        desc: t("Read a name and an age. Print `Hi Meera, you are 8`.\nInput: `Meera 8`", "एक नाम और उम्र पढ़ो। छापो `Hi Meera, you are 8`।\nइनपुट: `Meera 8`", "Ek naam aur age padho. Print karo `Hi Meera, you are 8`.\nInput: `Meera 8`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    string name;
    int age;

    return 0;
}`,
        input: "Meera 8",
        expected: "Hi Meera, you are 8",
        hint: t("`cin >> name >> age;` then print with a comma after the name.", "`cin >> name >> age;` फिर नाम के बाद कॉमा लगाकर छापो।", "`cin >> name >> age;` phir naam ke baad comma laga ke print karo."),
        solution: `#include <iostream>
using namespace std;

int main() {
    string name;
    int age;
    cin >> name >> age;
    cout << "Hi " << name << ", you are " << age;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 5
  {
    slug: "operators",
    emoji: "➕",
    title: t("Maths & Operators", "गणित और ऑपरेटर", "Maths aur Operators"),
    intro: t(
      "Computers are super calculators! Learn `+ - * / %`, comparing values, and shortcuts like `++`.",
      "कंप्यूटर सुपर कैलकुलेटर है! `+ - * / %`, वैल्यू की तुलना, और `++` जैसे शॉर्टकट सीखो।",
      "Computer super calculator hai! `+ - * / %`, values compare karna, aur `++` jaise shortcuts seekho.",
    ),
    learn: [
      { type: "heading", body: t("Maths operators", "गणित वाले ऑपरेटर", "Maths wale operators") },
      {
        type: "text",
        body: t(
          "`+` add · `-` subtract · `*` multiply · `/` divide · `%` remainder (what is left over after dividing)",
          "`+` जोड़ · `-` घटाना · `*` गुणा · `/` भाग · `%` शेषफल (भाग देने के बाद जो बचता है)",
          "`+` jodna · `-` ghatana · `*` guna · `/` bhaag · `%` remainder (bhaag dene ke baad jo bachta hai)",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int a = 17, b = 5;
    cout << a + b << endl;  // 22
    cout << a - b << endl;  // 12
    cout << a * b << endl;  // 85
    cout << a / b << endl;  // 3   (int division drops the decimal)
    cout << a % b << endl;  // 2   (17 = 5*3 + 2)
    return 0;
}`,
      },
      {
        type: "example",
        body: t(
          "You have 17 laddoos 🟠 and 5 friends. Each friend gets `17 / 5 = 3` laddoos, and `17 % 5 = 2` laddoos are left for you!",
          "तुम्हारे पास 17 लड्डू 🟠 हैं और 5 दोस्त। हर दोस्त को `17 / 5 = 3` लड्डू मिलेंगे, और `17 % 5 = 2` लड्डू तुम्हारे लिए बचेंगे!",
          "Tumhare paas 17 laddoo 🟠 hain aur 5 dost. Har dost ko `17 / 5 = 3` laddoo milenge, aur `17 % 5 = 2` laddoo tumhare liye bachenge!",
        ),
      },
      {
        type: "warn",
        body: t(
          "`int / int` gives an int: `7 / 2 = 3`, not 3.5! Use `double` for decimals: `7.0 / 2 = 3.5`.",
          "`int / int` से int ही मिलता है: `7 / 2 = 3`, 3.5 नहीं! दशमलव के लिए `double` लो: `7.0 / 2 = 3.5`।",
          "`int / int` se int hi milta hai: `7 / 2 = 3`, 3.5 nahi! Decimal ke liye `double` lo: `7.0 / 2 = 3.5`.",
        ),
      },
      { type: "heading", body: t("Comparing values", "वैल्यू की तुलना", "Values compare karna") },
      {
        type: "text",
        body: t(
          "These give `true` (1) or `false` (0):\n`==` equal · `!=` not equal · `>` greater · `<` smaller · `>=` greater or equal · `<=` smaller or equal",
          "इनसे `true` (1) या `false` (0) मिलता है:\n`==` बराबर · `!=` बराबर नहीं · `>` बड़ा · `<` छोटा · `>=` बड़ा या बराबर · `<=` छोटा या बराबर",
          "Inse `true` (1) ya `false` (0) milta hai:\n`==` barabar · `!=` barabar nahi · `>` bada · `<` chhota · `>=` bada ya barabar · `<=` chhota ya barabar",
        ),
      },
      {
        type: "warn",
        body: t(
          "`=` puts a value in a box. `==` checks if two things are equal. Very different!",
          "`=` डिब्बे में वैल्यू रखता है। `==` जाँचता है कि दो चीज़ें बराबर हैं या नहीं। दोनों बिल्कुल अलग हैं!",
          "`=` dabbe me value rakhta hai. `==` check karta hai ki do cheezein barabar hain ya nahi. Dono bilkul alag hain!",
        ),
      },
      { type: "heading", body: t("AND, OR, NOT", "AND, OR, NOT", "AND, OR, NOT") },
      {
        type: "text",
        body: t(
          "`&&` (AND) → true only if **both** are true.\n`||` (OR) → true if **at least one** is true.\n`!` (NOT) → flips true ↔ false.",
          "`&&` (AND) → तभी true जब **दोनों** true हों।\n`||` (OR) → true अगर **कम से कम एक** true हो।\n`!` (NOT) → true को false और false को true कर देता है।",
          "`&&` (AND) → tabhi true jab **dono** true hon.\n`||` (OR) → true agar **kam se kam ek** true ho.\n`!` (NOT) → true ko false aur false ko true kar deta hai.",
        ),
      },
      { type: "heading", body: t("Shortcuts", "शॉर्टकट", "Shortcuts") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int main() {
    int score = 10;
    score++;        // same as score = score + 1  → 11
    score += 5;     // same as score = score + 5  → 16
    score -= 2;     // → 14
    score *= 2;     // → 28
    cout << score << endl;
    return 0;
}`,
      },
    ],
    practice: [
      {
        q: t("What is `20 % 6`?", "`20 % 6` कितना है?", "`20 % 6` kitna hai?"),
        options: [t("3", "3", "3"), t("2", "2", "2"), t("26", "26", "26"), t("0", "0", "0")],
        answer: 1,
        why: t("20 = 6×3 + 2, so the remainder is 2.", "20 = 6×3 + 2, तो शेषफल 2 है।", "20 = 6×3 + 2, to remainder 2 hai."),
      },
      {
        q: t("What is `9 / 2` when both are `int`?", "दोनों `int` हों तो `9 / 2` कितना है?", "Dono `int` hon to `9 / 2` kitna hai?"),
        options: [t("4.5", "4.5", "4.5"), t("5", "5", "5"), t("4", "4", "4"), t("1", "1", "1")],
        answer: 2,
        why: t("Integer division throws away the decimal: 4.5 → 4.", "int वाले भाग में दशमलव फेंक दिया जाता है: 4.5 → 4।", "Int wale bhaag me decimal phenk diya jaata hai: 4.5 → 4."),
      },
      {
        q: t("`(5 > 3) && (2 > 4)` is…", "`(5 > 3) && (2 > 4)` क्या है?", "`(5 > 3) && (2 > 4)` kya hai?"),
        options: [t("true", "true", "true"), t("false", "false", "false")],
        answer: 1,
        why: t("AND needs both true. 2 > 4 is false, so the answer is false.", "AND में दोनों true चाहिए। 2 > 4 false है, तो जवाब false।", "AND me dono true chahiye. 2 > 4 false hai, to answer false."),
      },
      {
        q: t("`x = 4; x += 3;` What is `x`?", "`x = 4; x += 3;` अब `x` क्या है?", "`x = 4; x += 3;` Ab `x` kya hai?"),
        options: [t("3", "3", "3"), t("4", "4", "4"), t("7", "7", "7"), t("12", "12", "12")],
        answer: 2,
        why: t("`x += 3` means `x = x + 3` → 4 + 3 = 7.", "`x += 3` मतलब `x = x + 3` → 4 + 3 = 7।", "`x += 3` matlab `x = x + 3` → 4 + 3 = 7."),
      },
    ],
    tryIt: {
      prompt: t("Put two numbers in the input box (like `20 6`) and see all the results.", "इनपुट बॉक्स में दो नंबर डालो (जैसे `20 6`) और सारे नतीजे देखो।", "Input box me do numbers daalo (jaise `20 6`) aur saare results dekho."),
      code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << "Add: " << a + b << endl;
    cout << "Sub: " << a - b << endl;
    cout << "Mul: " << a * b << endl;
    cout << "Div: " << a / b << endl;
    cout << "Rem: " << a % b << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Rectangle area", "आयत का क्षेत्रफल", "Rectangle ka area"),
        desc: t("Read length and width, print the area (length × width).\nInput: `8 5` → Output: `40`", "लंबाई और चौड़ाई पढ़ो, क्षेत्रफल (लंबाई × चौड़ाई) छापो।\nइनपुट: `8 5` → आउटपुट: `40`", "Length aur width padho, area (length × width) print karo.\nInput: `8 5` → Output: `40`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    int length, width;

    return 0;
}`,
        input: "8 5",
        expected: "40",
        hint: t("`cin >> length >> width; cout << length * width;`", "`cin >> length >> width; cout << length * width;`", "`cin >> length >> width; cout << length * width;`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    int length, width;
    cin >> length >> width;
    cout << length * width;
    return 0;
}`,
      },
      {
        title: t("Share the sweets", "मिठाई बाँटो", "Mithai baanto"),
        desc: t(
          "Read `sweets` and `kids`. Print how many each kid gets, and how many are left, like this:\n`Each: 4`\n`Left: 3`\nInput: `23 5`",
          "`sweets` और `kids` पढ़ो। छापो हर बच्चे को कितनी मिलीं और कितनी बचीं, ऐसे:\n`Each: 4`\n`Left: 3`\nइनपुट: `23 5`",
          "`sweets` aur `kids` padho. Print karo har bachche ko kitni mili aur kitni bachi, aise:\n`Each: 4`\n`Left: 3`\nInput: `23 5`",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    int sweets, kids;
    cin >> sweets >> kids;

    return 0;
}`,
        input: "23 5",
        expected: "Each: 4\nLeft: 3",
        hint: t("Use `/` for each and `%` for left.", "हर बच्चे के लिए `/` और बची हुई के लिए `%`।", "Har bachche ke liye `/` aur bachi hui ke liye `%`."),
        solution: `#include <iostream>
using namespace std;

int main() {
    int sweets, kids;
    cin >> sweets >> kids;
    cout << "Each: " << sweets / kids << endl;
    cout << "Left: " << sweets % kids << endl;
    return 0;
}`,
      },
    ],
  },
];
