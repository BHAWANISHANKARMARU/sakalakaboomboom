import { t, type Chapter } from "./types";

export const cppPart4: Chapter[] = [
  // ───────────────────────── 16
  {
    slug: "constructors",
    emoji: "🏗️",
    title: t("Constructors & Destructors", "कंस्ट्रक्टर और डिस्ट्रक्टर", "Constructors aur Destructors"),
    intro: t(
      "A **constructor** runs automatically when an object is born. A **destructor** runs when it goes away. Set things up and clean up — automatically!",
      "**कंस्ट्रक्टर** ऑब्जेक्ट बनते ही अपने-आप चलता है। **डिस्ट्रक्टर** तब चलता है जब ऑब्जेक्ट खत्म होता है। तैयारी और सफ़ाई — अपने-आप!",
      "**Constructor** object bante hi apne aap chalta hai. **Destructor** tab chalta hai jab object khatam hota hai. Setup aur safai — apne aap!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "When a baby is born 👶, the hospital immediately gives a name tag and weight. That's the constructor — setting up details at birth.",
          "जब बच्चा पैदा होता है 👶, अस्पताल तुरंत नाम का टैग और वज़न लिख देता है। यही कंस्ट्रक्टर है — जन्म के समय जानकारी भरना।",
          "Jab baby paida hota hai 👶, hospital turant naam ka tag aur weight likh deta hai. Yahi constructor hai — janam ke time details bharna.",
        ),
      },
      {
        type: "text",
        body: t(
          "A constructor has the **same name as the class** and **no return type** (not even void).",
          "कंस्ट्रक्टर का **नाम क्लास जैसा ही** होता है और उसका **कोई return टाइप नहीं** होता (void भी नहीं)।",
          "Constructor ka **naam class jaisa hi** hota hai aur uska **koi return type nahi** hota (void bhi nahi).",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;
    int age;

    Student() {                       // default constructor
        name = "Unknown";
        age = 0;
    }
    Student(string n, int a) {        // parameterized constructor
        name = n;
        age = a;
    }
    ~Student() {                      // destructor
        cout << "Bye " << name << endl;
    }
    void show() { cout << name << ", " << age << endl; }
};

int main() {
    Student s1;
    Student s2("Neha", 14);
    s1.show();
    s2.show();
    return 0;   // destructors run here automatically
}`,
      },
      { type: "heading", body: t("Initializer list (the pro way)", "इनिशियलाइज़र लिस्ट (प्रो तरीका)", "Initializer list (pro tareeka)") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

class Point {
public:
    int x, y;
    Point(int a, int b) : x(a), y(b) {}   // short & fast
};

int main() {
    Point p(3, 4);
    cout << p.x << ", " << p.y << endl;
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "The `this` pointer means \"me, this object\". Useful when names clash: `this->name = name;`",
          "`this` पॉइंटर का मतलब \"मैं, यही ऑब्जेक्ट\"। जब नाम टकराएँ तब काम आता है: `this->name = name;`",
          "`this` pointer ka matlab \"main, yahi object\". Jab naam takraayein tab kaam aata hai: `this->name = name;`",
        ),
      },
    ],
    practice: [
      {
        q: t("When does a constructor run?", "कंस्ट्रक्टर कब चलता है?", "Constructor kab chalta hai?"),
        options: [t("When the object is created", "जब ऑब्जेक्ट बनता है", "Jab object banta hai"), t("When we call it manually", "जब हम खुद बुलाएँ", "Jab hum khud bulaayein"), t("At the end of main", "main के अंत में", "main ke end me"), t("Never", "कभी नहीं", "Kabhi nahi")],
        answer: 0,
        why: t("It runs automatically at creation.", "ये बनते समय अपने-आप चलता है।", "Ye bante time apne aap chalta hai."),
      },
      {
        q: t("How is a destructor named for class `Box`?", "क्लास `Box` के डिस्ट्रक्टर का नाम क्या होगा?", "Class `Box` ke destructor ka naam kya hoga?"),
        options: [t("`Box()`", "`Box()`", "`Box()`"), t("`~Box()`", "`~Box()`", "`~Box()`"), t("`delete Box()`", "`delete Box()`", "`delete Box()`"), t("`!Box()`", "`!Box()`", "`!Box()`")],
        answer: 1,
        why: t("Destructor = `~` + class name.", "डिस्ट्रक्टर = `~` + क्लास का नाम।", "Destructor = `~` + class ka naam."),
      },
    ],
    tryIt: {
      prompt: t("See the order of constructor and destructor messages. Add a third object!", "कंस्ट्रक्टर और डिस्ट्रक्टर के मैसेज का क्रम देखो। तीसरा ऑब्जेक्ट जोड़ो!", "Constructor aur destructor ke messages ka order dekho. Teesra object jodo!"),
      code: `#include <iostream>
using namespace std;

class Lamp {
    string name;
public:
    Lamp(string n) : name(n) { cout << name << " ON 💡" << endl; }
    ~Lamp() { cout << name << " OFF" << endl; }
};

int main() {
    Lamp a("Lamp A");
    Lamp b("Lamp B");
    cout << "--- main ends ---" << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Constructor with values", "वैल्यू वाला कंस्ट्रक्टर", "Values wala constructor"),
        desc: t(
          "Add a constructor `Box(int l, int w, int h)` that stores the values. `volume()` should return l*w*h.\nInput: `2 3 4` → Output: `24`",
          "कंस्ट्रक्टर `Box(int l, int w, int h)` जोड़ो जो वैल्यू रखे। `volume()` को l*w*h लौटाना है।\nइनपुट: `2 3 4` → आउटपुट: `24`",
          "Constructor `Box(int l, int w, int h)` jodo jo values store kare. `volume()` ko l*w*h return karna hai.\nInput: `2 3 4` → Output: `24`",
        ),
        starter: `#include <iostream>
using namespace std;

class Box {
    int l, w, h;
public:
    // constructor here

    int volume() { return l * w * h; }
};

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    Box box(a, b, c);
    cout << box.volume();
    return 0;
}`,
        input: "2 3 4",
        expected: "24",
        hint: t("`Box(int a, int b, int c) : l(a), w(b), h(c) {}`", "`Box(int a, int b, int c) : l(a), w(b), h(c) {}`", "`Box(int a, int b, int c) : l(a), w(b), h(c) {}`"),
        solution: `#include <iostream>
using namespace std;

class Box {
    int l, w, h;
public:
    Box(int a, int b, int c) : l(a), w(b), h(c) {}
    int volume() { return l * w * h; }
};

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    Box box(a, b, c);
    cout << box.volume();
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 17
  {
    slug: "inheritance",
    emoji: "👨‍👦",
    title: t("Inheritance", "इनहेरिटेंस (विरासत)", "Inheritance"),
    intro: t(
      "A child class gets everything from a parent class, and can add its own new things. Write less, reuse more!",
      "चाइल्ड क्लास को पेरेंट क्लास से सब कुछ मिलता है, और वो अपनी नई चीज़ें भी जोड़ सकती है। कम लिखो, ज़्यादा इस्तेमाल करो!",
      "Child class ko parent class se sab kuch milta hai, aur wo apni nayi cheezein bhi jod sakti hai. Kam likho, zyada reuse karo!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "You got your eyes from your mother and height from your father — that's inheritance! But you also have your own talents, like dancing 💃.",
          "तुम्हें आँखें मम्मी से और लंबाई पापा से मिली — यही इनहेरिटेंस है! पर तुम्हारे अपने हुनर भी हैं, जैसे डांस 💃।",
          "Tumhe aankhein mummy se aur height papa se mili — yahi inheritance hai! Par tumhare apne talents bhi hain, jaise dance 💃.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

class Animal {               // parent (base) class
public:
    string name;
    void eat() { cout << name << " is eating 🍖" << endl; }
};

class Dog : public Animal {  // child (derived) class
public:
    void bark() { cout << name << " says Woof!" << endl; }
};

class Cat : public Animal {
public:
    void meow() { cout << name << " says Meow!" << endl; }
};

int main() {
    Dog d;
    d.name = "Bruno";
    d.eat();    // from Animal
    d.bark();   // its own

    Cat c;
    c.name = "Kitty";
    c.eat();
    c.meow();
    return 0;
}`,
        caption: t("`class Dog : public Animal` → Dog **is an** Animal.", "`class Dog : public Animal` → Dog **एक** Animal है।", "`class Dog : public Animal` → Dog **ek** Animal hai."),
      },
      { type: "heading", body: t("protected", "protected", "protected") },
      {
        type: "text",
        body: t(
          "`private` → only this class. `protected` → this class **and its children**. `public` → everyone.",
          "`private` → सिर्फ़ यही क्लास। `protected` → यही क्लास **और उसके बच्चे**। `public` → सब।",
          "`private` → sirf yahi class. `protected` → yahi class **aur uske bachche**. `public` → sab.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

class Vehicle {
protected:
    int wheels;
public:
    Vehicle(int w) : wheels(w) {}
};

class Bike : public Vehicle {
public:
    Bike() : Vehicle(2) {}        // call parent constructor
    void info() { cout << "Bike has " << wheels << " wheels" << endl; }
};

int main() {
    Bike b;
    b.info();
    return 0;
}`,
      },
      {
        type: "tip",
        body: t(
          "Types: **single** (A → B), **multilevel** (A → B → C), **multiple** (A + B → C), **hierarchical** (A → B and A → C).",
          "प्रकार: **single** (A → B), **multilevel** (A → B → C), **multiple** (A + B → C), **hierarchical** (A → B और A → C)।",
          "Types: **single** (A → B), **multilevel** (A → B → C), **multiple** (A + B → C), **hierarchical** (A → B aur A → C).",
        ),
      },
    ],
    practice: [
      {
        q: t("`class B : public A` means…", "`class B : public A` का मतलब…", "`class B : public A` ka matlab…"),
        options: [t("A inherits from B", "A, B से लेता है", "A, B se leta hai"), t("B inherits from A", "B, A से लेता है", "B, A se leta hai"), t("A and B are unrelated", "A और B का कोई रिश्ता नहीं", "A aur B ka koi rishta nahi"), t("Error", "एरर", "Error")],
        answer: 1,
        why: t("B is the child, A is the parent.", "B बच्चा है, A पेरेंट।", "B child hai, A parent."),
      },
      {
        q: t("Which access lets child classes use a member but hides it from outside?", "कौन सा access बच्चों को इस्तेमाल करने देता है पर बाहर वालों से छुपाता है?", "Kaun sa access children ko use karne deta hai par bahar walon se chhupata hai?"),
        options: [t("public", "public", "public"), t("private", "private", "private"), t("protected", "protected", "protected"), t("hidden", "hidden", "hidden")],
        answer: 2,
        why: t("protected = family only.", "protected = सिर्फ़ परिवार के लिए।", "protected = sirf family ke liye."),
      },
    ],
    tryIt: {
      prompt: t("Make a new class `Parrot` that inherits from `Animal` and adds `speak()`.", "नई क्लास `Parrot` बनाओ जो `Animal` से इनहेरिट करे और `speak()` जोड़े।", "Nayi class `Parrot` banao jo `Animal` se inherit kare aur `speak()` jode."),
      code: `#include <iostream>
using namespace std;

class Animal {
public:
    string name;
    void sleep() { cout << name << " is sleeping 😴" << endl; }
};

class Cow : public Animal {
public:
    void moo() { cout << name << ": Moooo 🐄" << endl; }
};

int main() {
    Cow c;
    c.name = "Gauri";
    c.sleep();
    c.moo();
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Teacher is a Person", "Teacher एक Person है", "Teacher ek Person hai"),
        desc: t(
          "`Person` has `name` and `hello()`. Create `Teacher : public Person` with `subject` and `teach()` printing `<name> teaches <subject>`. Output:\n`Hello, I am Sunita`\n`Sunita teaches Maths`",
          "`Person` में `name` और `hello()` है। `Teacher : public Person` बनाओ जिसमें `subject` और `teach()` हो जो `<name> teaches <subject>` छापे। आउटपुट:\n`Hello, I am Sunita`\n`Sunita teaches Maths`",
          "`Person` me `name` aur `hello()` hai. `Teacher : public Person` banao jisme `subject` aur `teach()` ho jo `<name> teaches <subject>` print kare. Output:\n`Hello, I am Sunita`\n`Sunita teaches Maths`",
        ),
        starter: `#include <iostream>
using namespace std;

class Person {
public:
    string name;
    void hello() { cout << "Hello, I am " << name << endl; }
};

// make class Teacher here

int main() {
    Teacher t;
    t.name = "Sunita";
    t.subject = "Maths";
    t.hello();
    t.teach();
    return 0;
}`,
        expected: "Hello, I am Sunita\nSunita teaches Maths",
        hint: t("`class Teacher : public Person { public: string subject; void teach() { ... } };`", "`class Teacher : public Person { public: string subject; void teach() { ... } };`", "`class Teacher : public Person { public: string subject; void teach() { ... } };`"),
        solution: `#include <iostream>
using namespace std;

class Person {
public:
    string name;
    void hello() { cout << "Hello, I am " << name << endl; }
};

class Teacher : public Person {
public:
    string subject;
    void teach() { cout << name << " teaches " << subject << endl; }
};

int main() {
    Teacher t;
    t.name = "Sunita";
    t.subject = "Maths";
    t.hello();
    t.teach();
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 18
  {
    slug: "polymorphism",
    emoji: "🎭",
    title: t("Polymorphism & Virtual Functions", "पॉलीमॉर्फ़िज़्म और वर्चुअल फ़ंक्शन", "Polymorphism aur Virtual Functions"),
    intro: t(
      "**Poly** = many, **morph** = forms. Same function name, different behaviour depending on the object.",
      "**Poly** = कई, **morph** = रूप। एक ही फ़ंक्शन का नाम, पर ऑब्जेक्ट के हिसाब से अलग काम।",
      "**Poly** = kai, **morph** = roop. Ek hi function ka naam, par object ke hisaab se alag kaam.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "You say \"Speak!\" 🗣️ to a dog, a cat and a cow. The dog barks, the cat meows, the cow moos. Same command, different results — that's polymorphism!",
          "तुम कुत्ते, बिल्ली और गाय को बोलते हो \"बोलो!\" 🗣️। कुत्ता भौंकता है, बिल्ली म्याऊँ करती है, गाय रंभाती है। एक ही हुक्म, अलग नतीजे — यही पॉलीमॉर्फ़िज़्म है!",
          "Tum kutte, billi aur gaay ko bolte ho \"Bolo!\" 🗣️. Kutta bhaunkta hai, billi meow karti hai, gaay moo karti hai. Ek hi command, alag results — yahi polymorphism hai!",
        ),
      },
      { type: "heading", body: t("1. Function overloading (compile time)", "1. फ़ंक्शन ओवरलोडिंग (कंपाइल टाइम)", "1. Function overloading (compile time)") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
int add(int a, int b, int c) { return a + b + c; }

int main() {
    cout << add(2, 3) << endl;       // 5
    cout << add(2.5, 1.5) << endl;   // 4
    cout << add(1, 2, 3) << endl;    // 6
    return 0;
}`,
        caption: t("Same name, different parameters. C++ picks the right one.", "एक ही नाम, अलग पैरामीटर। C++ सही वाला चुन लेता है।", "Ek hi naam, alag parameters. C++ sahi wala chun leta hai."),
      },
      { type: "heading", body: t("2. Virtual functions (run time)", "2. वर्चुअल फ़ंक्शन (रन टाइम)", "2. Virtual functions (run time)") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void speak() { cout << "..." << endl; }
    virtual ~Animal() {}
};
class Dog : public Animal {
public:
    void speak() override { cout << "Woof! 🐶" << endl; }
};
class Cat : public Animal {
public:
    void speak() override { cout << "Meow! 🐱" << endl; }
};

int main() {
    Animal* zoo[2] = { new Dog(), new Cat() };
    for (Animal* a : zoo) a->speak();     // each speaks its own way
    for (Animal* a : zoo) delete a;
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`virtual` tells C++: \"Decide at run time which `speak()` to call, based on the real object.\" Without `virtual`, all would print `...`!\n`override` is a safety check that you are really replacing a parent function.",
          "`virtual` C++ को बताता है: \"चलते समय असली ऑब्जेक्ट देखकर तय करो कि कौन सा `speak()` बुलाना है।\" `virtual` के बिना सब `...` छापेंगे!\n`override` एक सुरक्षा जाँच है कि तुम सच में पेरेंट का फ़ंक्शन बदल रहे हो।",
          "`virtual` C++ ko batata hai: \"Chalte time asli object dekh ke decide karo ki kaun sa `speak()` bulana hai.\" `virtual` ke bina sab `...` print karenge!\n`override` ek safety check hai ki tum sach me parent ka function replace kar rahe ho.",
        ),
      },
      {
        type: "tip",
        body: t(
          "A **pure virtual** function `virtual void draw() = 0;` makes the class **abstract** — you can't create its object, only children can fill in the function.",
          "**Pure virtual** फ़ंक्शन `virtual void draw() = 0;` क्लास को **abstract** बना देता है — उसका ऑब्जेक्ट नहीं बना सकते, सिर्फ़ बच्चे फ़ंक्शन भरते हैं।",
          "**Pure virtual** function `virtual void draw() = 0;` class ko **abstract** bana deta hai — uska object nahi bana sakte, sirf children function bharte hain.",
        ),
      },
    ],
    practice: [
      {
        q: t("Which keyword enables run-time polymorphism?", "रन-टाइम पॉलीमॉर्फ़िज़्म किस keyword से होता है?", "Run-time polymorphism kis keyword se hota hai?"),
        options: [t("`static`", "`static`", "`static`"), t("`virtual`", "`virtual`", "`virtual`"), t("`const`", "`const`", "`const`"), t("`public`", "`public`", "`public`")],
        answer: 1,
        why: t("`virtual` lets C++ choose the child's version at run time.", "`virtual` से C++ चलते समय बच्चे का वर्ज़न चुनता है।", "`virtual` se C++ chalte time child ka version chunta hai."),
      },
      {
        q: t("Two functions with the same name but different parameters is called…", "एक ही नाम पर अलग पैरामीटर वाले दो फ़ंक्शन को कहते हैं…", "Ek hi naam par alag parameters wale do functions ko kehte hain…"),
        options: [t("Overriding", "Overriding", "Overriding"), t("Overloading", "Overloading", "Overloading"), t("Inheritance", "Inheritance", "Inheritance"), t("Looping", "Looping", "Looping")],
        answer: 1,
        why: t("Overloading = same name, different parameters.", "Overloading = एक नाम, अलग पैरामीटर।", "Overloading = ek naam, alag parameters."),
      },
    ],
    tryIt: {
      prompt: t("Add a `Triangle` shape with its own `area()`.", "अपना `area()` वाला `Triangle` शेप जोड़ो।", "Apna `area()` wala `Triangle` shape jodo."),
      code: `#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() = 0;   // pure virtual
    virtual ~Shape() {}
};
class Square : public Shape {
    double s;
public:
    Square(double x) : s(x) {}
    double area() override { return s * s; }
};
class Circle : public Shape {
    double r;
public:
    Circle(double x) : r(x) {}
    double area() override { return 3.14 * r * r; }
};

int main() {
    Shape* shapes[2] = { new Square(4), new Circle(2) };
    for (Shape* s : shapes) cout << s->area() << endl;
    for (Shape* s : shapes) delete s;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Make them speak", "उन्हें बुलवाओ", "Unhe bulwao"),
        desc: t(
          "Make classes `Duck` and `Lion` that override `sound()` to print `Quack` and `Roar`. Output:\n`Quack`\n`Roar`",
          "`Duck` और `Lion` क्लास बनाओ जो `sound()` को override करके `Quack` और `Roar` छापें। आउटपुट:\n`Quack`\n`Roar`",
          "`Duck` aur `Lion` classes banao jo `sound()` ko override karke `Quack` aur `Roar` print karein. Output:\n`Quack`\n`Roar`",
        ),
        starter: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void sound() { cout << "..." << endl; }
    virtual ~Animal() {}
};

// make Duck and Lion here

int main() {
    Animal* a = new Duck();
    Animal* b = new Lion();
    a->sound();
    b->sound();
    delete a;
    delete b;
    return 0;
}`,
        expected: "Quack\nRoar",
        hint: t("`class Duck : public Animal { public: void sound() override { cout << \"Quack\" << endl; } };`", "`class Duck : public Animal { public: void sound() override { cout << \"Quack\" << endl; } };`", "`class Duck : public Animal { public: void sound() override { cout << \"Quack\" << endl; } };`"),
        solution: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void sound() { cout << "..." << endl; }
    virtual ~Animal() {}
};

class Duck : public Animal {
public:
    void sound() override { cout << "Quack" << endl; }
};

class Lion : public Animal {
public:
    void sound() override { cout << "Roar" << endl; }
};

int main() {
    Animal* a = new Duck();
    Animal* b = new Lion();
    a->sound();
    b->sound();
    delete a;
    delete b;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 19
  {
    slug: "templates",
    emoji: "🧬",
    title: t("Templates", "टेम्पलेट", "Templates"),
    intro: t(
      "Write one function or class that works for **any type** — int, double, string… This is how `vector` and the whole STL are built!",
      "एक ही फ़ंक्शन या क्लास लिखो जो **किसी भी टाइप** के लिए चले — int, double, string… `vector` और पूरी STL ऐसे ही बनी है!",
      "Ek hi function ya class likho jo **kisi bhi type** ke liye chale — int, double, string… `vector` aur poori STL aise hi bani hai!",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A tiffin box 🍱 doesn't care if you put roti, rice or idli in it. A template is a box that works with any food — any type.",
          "टिफ़िन बॉक्स 🍱 को फ़र्क नहीं पड़ता कि उसमें रोटी डालो, चावल या इडली। टेम्पलेट ऐसा डिब्बा है जो हर खाने — हर टाइप — के साथ चलता है।",
          "Tiffin box 🍱 ko farak nahi padta ki usme roti daalo, chawal ya idli. Template aisa dabba hai jo har khaane — har type — ke saath chalta hai.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <string>
using namespace std;

template <typename T>
T biggest(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << biggest(4, 9) << endl;                 // int
    cout << biggest(2.5, 1.2) << endl;             // double
    cout << biggest(string("apple"), string("mango")) << endl; // string
    return 0;
}`,
        caption: t(
          "`T` is a placeholder type. C++ fills it automatically. `(a > b) ? a : b` is a short if-else called the **ternary operator**.",
          "`T` एक खाली जगह वाला टाइप है। C++ उसे अपने-आप भर देता है। `(a > b) ? a : b` एक छोटा if-else है जिसे **ternary operator** कहते हैं।",
          "`T` ek placeholder type hai. C++ use apne aap bhar deta hai. `(a > b) ? a : b` ek chhota if-else hai jise **ternary operator** kehte hain.",
        ),
      },
      { type: "heading", body: t("Class templates", "क्लास टेम्पलेट", "Class templates") },
      {
        type: "code",
        code: `#include <iostream>
using namespace std;

template <typename T>
class Box {
    T item;
public:
    Box(T x) : item(x) {}
    T get() { return item; }
};

int main() {
    Box<int> b1(42);
    Box<string> b2("Gift 🎁");
    cout << b1.get() << endl;
    cout << b2.get() << endl;
    return 0;
}`,
        caption: t("You already know one: `vector<int>` is a class template with T = int!", "तुम एक जानते हो: `vector<int>` एक क्लास टेम्पलेट है जिसमें T = int!", "Tum ek jaante ho: `vector<int>` ek class template hai jisme T = int!"),
      },
    ],
    practice: [
      {
        q: t("Why use templates?", "टेम्पलेट क्यों इस्तेमाल करते हैं?", "Templates kyun use karte hain?"),
        options: [t("To make code run slower", "कोड धीमा करने के लिए", "Code slow karne ke liye"), t("To write one code for many types", "कई टाइप के लिए एक ही कोड लिखने के लिए", "Kai types ke liye ek hi code likhne ke liye"), t("To add comments", "कमेंट जोड़ने के लिए", "Comments jodne ke liye"), t("To take input", "इनपुट लेने के लिए", "Input lene ke liye")],
        answer: 1,
        why: t("Templates = write once, works for any type.", "टेम्पलेट = एक बार लिखो, हर टाइप पर चलेगा।", "Templates = ek baar likho, har type pe chalega."),
      },
      {
        q: t("`x > 5 ? \"big\" : \"small\"` when x = 3 gives…", "x = 3 हो तो `x > 5 ? \"big\" : \"small\"` क्या देगा?", "x = 3 ho to `x > 5 ? \"big\" : \"small\"` kya dega?"),
        options: [t("big", "big", "big"), t("small", "small", "small"), t("3", "3", "3"), t("Error", "एरर", "Error")],
        answer: 1,
        why: t("3 > 5 is false → the part after `:` is chosen.", "3 > 5 गलत है → `:` के बाद वाला चुना जाता है।", "3 > 5 false hai → `:` ke baad wala chuna jaata hai."),
      },
    ],
    tryIt: {
      prompt: t("Use the `printTwice` template with different types.", "`printTwice` टेम्पलेट को अलग-अलग टाइप के साथ चलाओ।", "`printTwice` template ko alag alag types ke saath chalao."),
      code: `#include <iostream>
using namespace std;

template <typename T>
void printTwice(T x) {
    cout << x << " " << x << endl;
}

int main() {
    printTwice(7);
    printTwice(3.5);
    printTwice('Z');
    printTwice("Hi");
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Template swap", "टेम्पलेट स्वैप", "Template swap"),
        desc: t(
          "Write `template <typename T> void mySwap(T &a, T &b)`. main() swaps ints and strings. Output:\n`2 1`\n`world hello`",
          "`template <typename T> void mySwap(T &a, T &b)` लिखो। main() int और string दोनों बदलता है। आउटपुट:\n`2 1`\n`world hello`",
          "`template <typename T> void mySwap(T &a, T &b)` likho. main() ints aur strings dono swap karta hai. Output:\n`2 1`\n`world hello`",
        ),
        starter: `#include <iostream>
using namespace std;

// write template mySwap here

int main() {
    int x = 1, y = 2;
    mySwap(x, y);
    cout << x << " " << y << endl;
    string a = "hello", b = "world";
    mySwap(a, b);
    cout << a << " " << b << endl;
    return 0;
}`,
        expected: "2 1\nworld hello",
        hint: t("`T temp = a; a = b; b = temp;`", "`T temp = a; a = b; b = temp;`", "`T temp = a; a = b; b = temp;`"),
        solution: `#include <iostream>
using namespace std;

template <typename T>
void mySwap(T &a, T &b) {
    T temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 1, y = 2;
    mySwap(x, y);
    cout << x << " " << y << endl;
    string a = "hello", b = "world";
    mySwap(a, b);
    cout << a << " " << b << endl;
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 20
  {
    slug: "exceptions",
    emoji: "🛟",
    title: t("Exception Handling", "एक्सेप्शन हैंडलिंग", "Exception Handling"),
    intro: t(
      "Sometimes things go wrong — like dividing by zero. Use `try`, `throw` and `catch` to handle errors without crashing.",
      "कभी-कभी गड़बड़ हो जाती है — जैसे शून्य से भाग देना। `try`, `throw` और `catch` से बिना क्रैश हुए गलतियाँ संभालो।",
      "Kabhi kabhi gadbad ho jaati hai — jaise zero se bhaag dena. `try`, `throw` aur `catch` se bina crash hue errors handle karo.",
    ),
    learn: [
      {
        type: "example",
        body: t(
          "A circus acrobat 🤸 has a safety net below. If they fall, the net **catches** them. `try` = doing the trick, `throw` = falling, `catch` = the net.",
          "सर्कस के कलाबाज़ 🤸 के नीचे सेफ़्टी जाल होता है। अगर वो गिरे, तो जाल उन्हें **पकड़** लेता है। `try` = करतब करना, `throw` = गिरना, `catch` = जाल।",
          "Circus ke acrobat 🤸 ke neeche safety net hota hai. Agar wo gire, to net unhe **catch** kar leta hai. `try` = trick karna, `throw` = girna, `catch` = net.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <stdexcept>
using namespace std;

double divide(int a, int b) {
    if (b == 0) throw runtime_error("Cannot divide by zero!");
    return (double)a / b;
}

int main() {
    try {
        cout << divide(10, 2) << endl;   // 5
        cout << divide(5, 0) << endl;    // throws!
        cout << "This line is skipped" << endl;
    } catch (const exception &e) {
        cout << "Error: " << e.what() << endl;
    }
    cout << "Program continues happily 😊" << endl;
    return 0;
}`,
      },
      {
        type: "text",
        body: t(
          "`try { }` → put risky code here.\n`throw` → shout \"problem!\" and jump out.\n`catch (...) { }` → catch the problem and handle it.\n`e.what()` → the error message.",
          "`try { }` → जोखिम वाला कोड यहाँ।\n`throw` → \"गड़बड़!\" चिल्लाओ और बाहर कूदो।\n`catch (...) { }` → गड़बड़ पकड़ो और संभालो।\n`e.what()` → गलती का मैसेज।",
          "`try { }` → risky code yahan.\n`throw` → \"problem!\" chillao aur bahar koodo.\n`catch (...) { }` → problem pakdo aur handle karo.\n`e.what()` → error ka message.",
        ),
      },
      {
        type: "tip",
        body: t(
          "You can throw simple values too: `throw 404;` and catch with `catch (int code)`.",
          "तुम आसान वैल्यू भी throw कर सकते हो: `throw 404;` और `catch (int code)` से पकड़ो।",
          "Tum simple values bhi throw kar sakte ho: `throw 404;` aur `catch (int code)` se pakdo.",
        ),
      },
    ],
    practice: [
      {
        q: t("Where do we put code that might fail?", "जो कोड फ़ेल हो सकता है उसे कहाँ रखते हैं?", "Jo code fail ho sakta hai use kahan rakhte hain?"),
        options: [t("`catch`", "`catch`", "`catch`"), t("`try`", "`try`", "`try`"), t("`throw`", "`throw`", "`throw`"), t("`main`", "`main`", "`main`")],
        answer: 1,
        why: t("Risky code goes inside `try`.", "जोखिम वाला कोड `try` के अंदर जाता है।", "Risky code `try` ke andar jaata hai."),
      },
      {
        q: t("After a `throw`, the next lines in the try block…", "`throw` के बाद try के अगले कोड का क्या होता है?", "`throw` ke baad try ke agle code ka kya hota hai?"),
        options: [t("Still run", "फिर भी चलते हैं", "Phir bhi chalte hain"), t("Are skipped", "छोड़ दिए जाते हैं", "Skip ho jaate hain"), t("Run twice", "दो बार चलते हैं", "Do baar chalte hain")],
        answer: 1,
        why: t("Control jumps straight to `catch`.", "कंट्रोल सीधा `catch` पर कूद जाता है।", "Control seedha `catch` pe kood jaata hai."),
      },
    ],
    tryIt: {
      prompt: t("Enter an age. Negative ages throw an error. Try `-5` and `20`.", "उम्र डालो। नेगेटिव उम्र पर एरर आएगा। `-5` और `20` आज़माओ।", "Age daalo. Negative age pe error aayega. `-5` aur `20` try karo."),
      code: `#include <iostream>
#include <stdexcept>
using namespace std;

int main() {
    int age;
    cin >> age;
    try {
        if (age < 0) throw invalid_argument("Age can't be negative");
        cout << "Age is " << age << endl;
    } catch (const exception &e) {
        cout << "Oops: " << e.what() << endl;
    }
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Safe division", "सुरक्षित भाग", "Safe division"),
        desc: t(
          "Read a and b. If b is 0, throw and catch, printing `Error`. Otherwise print a / b (integer).\nInput: `9 0` → Output: `Error`",
          "a और b पढ़ो। अगर b 0 है तो throw करो, catch करके `Error` छापो। नहीं तो a / b (integer) छापो।\nइनपुट: `9 0` → आउटपुट: `Error`",
          "a aur b padho. Agar b 0 hai to throw karo, catch karke `Error` print karo. Nahi to a / b (integer) print karo.\nInput: `9 0` → Output: `Error`",
        ),
        starter: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    return 0;
}`,
        input: "9 0",
        expected: "Error",
        hint: t("`try { if (b == 0) throw 0; cout << a / b; } catch (int) { cout << \"Error\"; }`", "`try { if (b == 0) throw 0; cout << a / b; } catch (int) { cout << \"Error\"; }`", "`try { if (b == 0) throw 0; cout << a / b; } catch (int) { cout << \"Error\"; }`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    try {
        if (b == 0) throw 0;
        cout << a / b;
    } catch (int) {
        cout << "Error";
    }
    return 0;
}`,
      },
    ],
  },

  // ───────────────────────── 21
  {
    slug: "modern-cpp",
    emoji: "🚀",
    title: t("Modern C++: auto, Lambdas, Smart Pointers", "मॉडर्न C++: auto, लैम्ब्डा, स्मार्ट पॉइंटर", "Modern C++: auto, Lambdas, Smart Pointers"),
    intro: t(
      "New C++ (C++11 and later) has super handy tools that make code shorter and safer. Pros use these every day!",
      "नई C++ (C++11 और बाद की) में बहुत काम के टूल हैं जो कोड को छोटा और सुरक्षित बनाते हैं। प्रो लोग इन्हें रोज़ इस्तेमाल करते हैं!",
      "Nayi C++ (C++11 aur baad ki) me bahut kaam ke tools hain jo code ko chhota aur safe banate hain. Pro log inhe roz use karte hain!",
    ),
    learn: [
      { type: "heading", body: t("auto: let C++ guess the type", "auto: टाइप C++ को खुद समझने दो", "auto: type C++ ko khud samajhne do") },
      {
        type: "code",
        code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    auto x = 10;        // int
    auto pi = 3.14;     // double
    auto name = string("Tara");

    vector<int> v = {3, 1, 4};
    for (auto n : v) cout << n << " ";   // range-for with auto
    cout << endl;
    return 0;
}`,
      },
      { type: "heading", body: t("Lambdas: tiny functions on the spot", "लैम्ब्डा: तुरंत बनने वाले छोटे फ़ंक्शन", "Lambdas: turant banne wale chhote functions") },
      {
        type: "example",
        body: t(
          "A lambda is like a sticky note 📝 with a quick instruction — you write it right where you need it, instead of writing a full chapter (function) somewhere else.",
          "लैम्ब्डा एक स्टिकी नोट 📝 जैसा है जिस पर छोटा निर्देश लिखा है — जहाँ ज़रूरत हो वहीं लिख दो, कहीं और पूरा चैप्टर (फ़ंक्शन) लिखने की ज़रूरत नहीं।",
          "Lambda ek sticky note 📝 jaisa hai jispe chhota instruction likha hai — jahan zarurat ho wahin likh do, kahin aur poora chapter (function) likhne ki zarurat nahi.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    auto square = [](int x) { return x * x; };
    cout << square(5) << endl;          // 25

    vector<int> v = {5, 2, 8, 1};
    // sort in descending order using a lambda
    sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
    for (int n : v) cout << n << " ";   // 8 5 2 1
    cout << endl;

    int bonus = 10;
    auto addBonus = [bonus](int m) { return m + bonus; };   // capture bonus
    cout << addBonus(80) << endl;       // 90
    return 0;
}`,
        caption: t(
          "`[ ]` = capture (outside variables to use), `( )` = parameters, `{ }` = body.",
          "`[ ]` = कैप्चर (बाहर के वेरिएबल जो इस्तेमाल करने हैं), `( )` = पैरामीटर, `{ }` = कोड।",
          "`[ ]` = capture (bahar ke variables jo use karne hain), `( )` = parameters, `{ }` = body.",
        ),
      },
      { type: "heading", body: t("Smart pointers: no memory leaks", "स्मार्ट पॉइंटर: मेमोरी लीक नहीं", "Smart pointers: no memory leaks") },
      {
        type: "text",
        body: t(
          "With `new` you must remember to `delete`. Forget it and memory leaks 💧. **Smart pointers** delete automatically when no longer needed.\n`unique_ptr` → only one owner.\n`shared_ptr` → many owners; deleted when the last one is gone.",
          "`new` के साथ `delete` याद रखना पड़ता है। भूले तो मेमोरी लीक 💧। **स्मार्ट पॉइंटर** ज़रूरत खत्म होते ही अपने-आप delete कर देते हैं।\n`unique_ptr` → सिर्फ़ एक मालिक।\n`shared_ptr` → कई मालिक; आखिरी के जाते ही delete।",
          "`new` ke saath `delete` yaad rakhna padta hai. Bhoole to memory leak 💧. **Smart pointers** zarurat khatam hote hi apne aap delete kar dete hain.\n`unique_ptr` → sirf ek owner.\n`shared_ptr` → kai owners; aakhri ke jaate hi delete.",
        ),
      },
      {
        type: "code",
        code: `#include <iostream>
#include <memory>
using namespace std;

class Robot {
public:
    Robot() { cout << "Robot built 🤖" << endl; }
    ~Robot() { cout << "Robot recycled ♻️" << endl; }
    void hi() { cout << "Beep boop!" << endl; }
};

int main() {
    {
        unique_ptr<Robot> r = make_unique<Robot>();
        r->hi();
    }   // r is deleted automatically here
    cout << "End of main" << endl;
    return 0;
}`,
      },
    ],
    practice: [
      {
        q: t("`auto x = 2.5;` What type is x?", "`auto x = 2.5;` x किस टाइप का है?", "`auto x = 2.5;` x kis type ka hai?"),
        options: [t("int", "int", "int"), t("double", "double", "double"), t("char", "char", "char"), t("string", "string", "string")],
        answer: 1,
        why: t("2.5 is a decimal, so auto becomes double.", "2.5 दशमलव है, तो auto double बन जाता है।", "2.5 decimal hai, to auto double ban jaata hai."),
      },
      {
        q: t("Which smart pointer allows only one owner?", "कौन सा स्मार्ट पॉइंटर सिर्फ़ एक मालिक रखता है?", "Kaun sa smart pointer sirf ek owner rakhta hai?"),
        options: [t("shared_ptr", "shared_ptr", "shared_ptr"), t("unique_ptr", "unique_ptr", "unique_ptr"), t("auto_ptr", "auto_ptr", "auto_ptr"), t("int*", "int*", "int*")],
        answer: 1,
        why: t("unique = one and only.", "unique = सिर्फ़ एक।", "unique = sirf ek."),
      },
    ],
    tryIt: {
      prompt: t("Use `count_if` with a lambda to count even numbers. Change the condition to count numbers > 5.", "`count_if` और लैम्ब्डा से सम नंबर गिनो। शर्त बदलकर 5 से बड़े नंबर गिनो।", "`count_if` aur lambda se even numbers gino. Condition badal ke 5 se bade numbers gino."),
      code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3, 4, 5, 6, 7, 8};
    int evens = count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; });
    cout << "Even numbers: " << evens << endl;
    return 0;
}`,
    },
    tasks: [
      {
        title: t("Lambda cube", "लैम्ब्डा क्यूब", "Lambda cube"),
        desc: t("Make a lambda `cube` that returns x*x*x. Read n and print `cube(n)`.\nInput: `4` → Output: `64`", "एक लैम्ब्डा `cube` बनाओ जो x*x*x लौटाए। n पढ़ो और `cube(n)` छापो।\nइनपुट: `4` → आउटपुट: `64`", "Ek lambda `cube` banao jo x*x*x return kare. n padho aur `cube(n)` print karo.\nInput: `4` → Output: `64`"),
        starter: `#include <iostream>
using namespace std;

int main() {
    // auto cube = ...

    int n;
    cin >> n;
    cout << cube(n);
    return 0;
}`,
        input: "4",
        expected: "64",
        hint: t("`auto cube = [](int x) { return x * x * x; };`", "`auto cube = [](int x) { return x * x * x; };`", "`auto cube = [](int x) { return x * x * x; };`"),
        solution: `#include <iostream>
using namespace std;

int main() {
    auto cube = [](int x) { return x * x * x; };
    int n;
    cin >> n;
    cout << cube(n);
    return 0;
}`,
      },
      {
        title: t("Sort by length", "लंबाई से सॉर्ट", "Length se sort"),
        desc: t(
          "Sort the words by length (shortest first) using `sort` with a lambda, then print them with spaces.\nOutput: `go ant tiger elephant`",
          "शब्दों को लंबाई के हिसाब से सॉर्ट करो (सबसे छोटा पहले), `sort` और लैम्ब्डा से, फिर स्पेस देकर छापो।\nआउटपुट: `go ant tiger elephant`",
          "Words ko length ke hisaab se sort karo (sabse chhota pehle), `sort` aur lambda se, phir space deke print karo.\nOutput: `go ant tiger elephant`",
        ),
        starter: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<string> words = {"elephant", "ant", "tiger", "go"};
    // sort here

    for (auto &w : words) cout << w << " ";
    return 0;
}`,
        expected: "go ant tiger elephant",
        hint: t("`sort(words.begin(), words.end(), [](const string &a, const string &b) { return a.size() < b.size(); });`", "`sort(words.begin(), words.end(), [](const string &a, const string &b) { return a.size() < b.size(); });`", "`sort(words.begin(), words.end(), [](const string &a, const string &b) { return a.size() < b.size(); });`"),
        solution: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<string> words = {"elephant", "ant", "tiger", "go"};
    sort(words.begin(), words.end(), [](const string &a, const string &b) {
        return a.size() < b.size();
    });
    for (auto &w : words) cout << w << " ";
    return 0;
}`,
      },
    ],
  },
];
