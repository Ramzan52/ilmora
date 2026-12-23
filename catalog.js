(() => {
  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function opt(text) {
    return { id: String(text), ur: String(text), en: String(text) };
  }

  function Q(prompt, answer, wrong) {
    const texts = shuffle([String(answer), ...wrong.map(String)]);
    const options = texts.map((text, i) => ({ id: "c" + i, ur: text, en: text }));
    const found = options.find((item) => item.en === String(answer));
    return {
      promptEn: prompt,
      promptUr: prompt,
      visual: { type: "emoji", value: "📘" },
      answerId: found ? found.id : "c0",
      options,
    };
  }

  function step(emoji, headingEn, headingUr, bodyEn, bodyUr, exampleEn, exampleUr) {
    return { emoji, headingEn, headingUr, bodyEn, bodyUr, exampleEn, exampleUr };
  }

  function topic(meta, teach, quiz) {
    return { ...meta, teach, quiz };
  }

  const TINTS = ["#dcecff", "#fff0c2", "#ffe8d6", "#d9f5ea", "#e7f8ea", "#f3e8ff", "#ffe0ea", "#d9f3ff"];

  const TOPICS = [
    topic(
      { id: "c6_math", track: "school", classId: "class6", group: "math", en: "Sets and Numbers", ur: "سیٹ اور اعداد", emoji: "🔢", min: 8 },
      [
        ["What is a set?", "سیٹ کیا ہے؟", "A set is a well-defined collection of objects. The objects are called elements. We write a set in curly brackets, such as {2, 4, 6}.", "سیٹ اشیاء کا واضح مجموعہ ہے۔ اشیاء کو عناصر کہتے ہیں۔ سیٹ گھنگریالی قوسین میں لکھا جاتا ہے، جیسے {2, 4, 6}۔", "{1, 3, 5} is the set of odd numbers less than 6.", "{1, 3, 5} چھ سے چھوٹے طاق اعداد کا سیٹ ہے۔"],
        ["Whole numbers and factors", "مکمل اعداد اور عاد", "Whole numbers are 0, 1, 2, 3, ... A factor divides a number exactly. Factors of 12 are 1, 2, 3, 4, 6 and 12.", "مکمل اعداد ۰، ۱، ۲، ۳ ہیں۔ عاد عدد کو پورا تقسیم کرتا ہے۔ ۱۲ کے عاد ۱، ۲، ۳، ۴، ۶ اور ۱۲ ہیں۔", "3 is a factor of 12 because 12 ÷ 3 = 4.", "۳، ۱۲ کا عاد ہے کیونکہ ۱۲ ÷ ۳ = ۴۔"],
        ["HCF and LCM", "عاد اعظم اور ذواضعاف اقل", "HCF is the greatest common factor. LCM is the least common multiple. For 8 and 12, HCF is 4 and LCM is 24.", "عاد اعظم سب سے بڑا مشترک عاد ہے۔ ذواضعاف اقل سب سے چھوٹا مشترک اضعاف ہے۔ ۸ اور ۱۲ کا عاد اعظم ۴ اور ذواضعاف اقل ۲۴ ہے۔", "Multiples of 6: 6, 12, 18, 24.", "۶ کے اضعاف: ۶، ۱۲، ۱۸، ۲۴۔"],
        ["How to answer", "جواب کیسے دیں", "Read whether the question asks for a set, factor, HCF or LCM. List the numbers carefully, then choose the matching answer.", "پڑھیں سوال سیٹ، عاد، عاد اعظم یا ذواضعاف اقل پوچھ رہا ہے۔ اعداد احتیاط سے لکھیں، پھر ملتا جواب چنیں۔", "HCF of 9 and 12 is 3.", "۹ اور ۱۲ کا عاد اعظم ۳ ہے۔"],
      ],
      [
        Q("Which of these is a set?", "{2, 4, 6}", ["2, 4, 6", "(2, 4, 6)", "2 + 4 + 6"]),
        Q("Factors of 12 include", "1, 2, 3, 4, 6, 12", ["1, 5, 12", "2, 5, 10", "3, 5, 9"]),
        Q("HCF of 8 and 12 is", "4", ["2", "8", "24"]),
        Q("LCM of 4 and 6 is", "12", ["2", "10", "24"]),
        Q("Which number is a whole number?", "0", ["-3", "1/2", "2.5 only as a fraction name"]),
        Q("A multiple of 5 is", "20", ["12", "18", "22"]),
        Q("The symbol ∈ means", "is an element of", ["is greater than", "is a subset only", "is equal to a set name"]),
        Q("Prime factors of 18 are", "2 and 3", ["2 and 9", "3 and 6", "1 and 18"]),
      ]
    ),
    topic(
      { id: "c6_science", track: "school", classId: "class6", group: "science", en: "Cells and Matter", ur: "خلیے اور مادہ", emoji: "🔬", min: 8 },
      [
        ["Cells", "خلیے", "The cell is the basic unit of life. Plant cells have a cell wall and chloroplasts. Animal cells do not have a cell wall.", "خلیہ زندگی کی بنیادی اکائی ہے۔ پودے کے خلیے میں خلوی دیوار اور کلوروپلاسٹ ہوتے ہیں۔ جانور کے خلیے میں خلوی دیوار نہیں ہوتی۔", "Onion peel shows plant cells under a microscope.", "پیاز کی جھلی خوردبین میں پودے کے خلیے دکھاتی ہے۔"],
        ["Matter", "مادہ", "Matter has mass and occupies space. Solids, liquids and gases are states of matter. Heating and cooling can change the state.", "مادے کی کمیت ہوتی ہے اور وہ جگہ گھیرتا ہے۔ ٹھوس، مائع اور گیس مادے کی حالتیں ہیں۔ گرمی اور سردی حالت بدل سکتی ہیں۔", "Ice melts into water when heated.", "برف گرم ہونے پر پانی بنتی ہے۔"],
        ["Mixtures", "آمیزے", "A mixture contains two or more substances that are not chemically combined. Sand and water can be separated by filtration.", "آمیزے میں دو یا زیادہ مادے ہوتے ہیں جو کیمیائی طور پر نہیں جڑتے۔ ریت اور پانی فلٹریشن سے الگ ہو سکتے ہیں۔", "Salt water is a mixture.", "نمکین پانی ایک آمیزہ ہے۔"],
        ["How to answer", "جواب کیسے دیں", "Decide if the question is about cells, states of matter or mixtures. Use the science fact, not a guess.", "طے کریں سوال خلیے، مادے کی حالت یا آمیزے کے بارے میں ہے۔ سائنسی حقیقت استعمال کریں۔", "Plant cell wall = plant cell.", "خلوی دیوار = پودے کا خلیہ۔"],
      ],
      [
        Q("The basic unit of life is the", "cell", ["atom only", "organ only", "tissue only"]),
        Q("Plant cells have a", "cell wall", ["no nucleus", "no membrane", "only chloroplast and no wall"]),
        Q("Ice is water in the", "solid state", ["gas state", "plasma only", "mixture state"]),
        Q("Boiling changes water into", "water vapour", ["ice", "salt", "oxygen only"]),
        Q("Sand and water can be separated by", "filtration", ["magnet only", "evaporation of sand", "freezing sand"]),
        Q("Chloroplasts help a plant", "make food", ["pump blood", "digest meat", "make bones"]),
        Q("Air is a", "mixture of gases", ["pure compound only", "single element", "solid metal"]),
        Q("A microscope is used to see", "cells", ["mountains", "planets only", "sound waves"]),
      ]
    ),
    topic(
      { id: "c6_english", track: "school", classId: "class6", group: "english", en: "English Grammar", ur: "انگریزی گرامر", emoji: "🔤", min: 8 },
      [
        ["Parts of speech", "اجزائے کلام", "Class 6 English reviews nouns, pronouns, verbs, adjectives, adverbs, prepositions and conjunctions. Each word has a job in the sentence.", "جماعت ششم انگریزی اسم، ضمیر، فعل، صفت، متعلق فعل، حروف جار اور حروف عطف دہراتی ہے۔ ہر لفظ کا جملے میں کام ہوتا ہے۔", "Quickly is an adverb. Beautiful is an adjective.", "Quickly متعلق فعل ہے۔ Beautiful صفت ہے۔"],
        ["Tenses", "زمانے", "Present, past and future tenses show time. Present continuous uses am/is/are + verb-ing. Past simple often adds -ed or uses an irregular verb.", "حال، ماضی اور مستقبل وقت بتاتے ہیں۔ حال جاری am/is/are + verb-ing استعمال کرتا ہے۔ ماضی سادہ اکثر -ed لگاتا یا بے قاعدہ فعل استعمال کرتا ہے۔", "She is reading now. They played yesterday.", "She is reading now. They played yesterday."],
        ["Comprehension", "تفہیم", "Read the passage twice. Find who, what, where, when and why. Answer only from the text.", "اقتباس دو بار پڑھیں۔ کون، کیا، کہاں، کب اور کیوں تلاش کریں۔ صرف متن سے جواب دیں۔", "If the text says Ali visited Lahore, do not choose Karachi.", "اگر متن کہے علی لاہور گیا تو کراچی نہ چنیں۔"],
        ["How to answer", "جواب کیسے دیں", "Identify the grammar job or the passage fact. Check subject-verb agreement and the time word.", "گرامر کا کام یا اقتباس کی بات پہچانیں۔ فاعل فعل مطابقت اور وقت کا لفظ چیک کریں۔", "He goes, not He go.", "He goes، He go نہیں۔"],
      ],
      [
        Q("Which word is an adverb?", "quickly", ["quick", "beauty", "school"]),
        Q("She ___ to school every day.", "goes", ["go", "going", "gone"]),
        Q("They ___ cricket now.", "are playing", ["plays", "played", "play yesterday"]),
        Q("A pronoun replaces a", "noun", ["verb", "comma", "adverb only"]),
        Q("The past of go is", "went", ["goed", "goes", "going"]),
        Q("Which sentence is a question?", "Where is the book?", ["The book is here.", "Bring the book.", "What a nice book"]),
        Q("An adjective describes a", "noun", ["verb only", "preposition only", "full stop"]),
        Q("Comprehension answers should come from the", "passage", ["guess", "title only", "page number"]),
      ]
    ),
    topic(
      { id: "c6_urdu", track: "school", classId: "class6", group: "urdu", en: "Urdu Grammar", ur: "اردو قواعد", emoji: "ا", min: 8 },
      [
        ["اسم، فعل، صفت", "اسم، فعل، صفت", "اسم شخص، جگہ یا چیز کا نام ہے۔ فعل کام بتاتا ہے۔ صفت اسم کی خوبی بتاتی ہے۔", "اسم شخص، جگہ یا چیز کا نام ہے۔ فعل کام بتاتا ہے۔ صفت اسم کی خوبی بتاتی ہے۔", "احمد خط لکھتا ہے۔ احمد اسم، لکھتا ہے فعل۔", "احمد خط لکھتا ہے۔ احمد اسم، لکھتا ہے فعل۔"],
        ["واحد جمع اور تذکیر و تانیث", "واحد جمع اور تذکیر و تانیث", "واحد ایک اور جمع زیادہ۔ کتاب کی جمع کتابیں۔ لڑکا مذکر اور لڑکی مونث ہے۔", "واحد ایک اور جمع زیادہ۔ کتاب کی جمع کتابیں۔ لڑکا مذکر اور لڑکی مونث ہے۔", "اچھا لڑکا۔ اچھی لڑکی۔", "اچھا لڑکا۔ اچھی لڑکی۔"],
        ["جملہ اور تفہیم", "جملہ اور تفہیم", "مکمل جملے کا مطلب ہوتا ہے۔ اقتباس پڑھ کر کون، کیا، کہاں کا جواب متن سے دیں۔", "مکمل جملے کا مطلب ہوتا ہے۔ اقتباس پڑھ کر کون، کیا، کہاں کا جواب متن سے دیں۔", "سوال ؟ پر ختم ہوتا ہے۔", "سوال ؟ پر ختم ہوتا ہے۔"],
        ["جواب کیسے دیں", "جواب کیسے دیں", "پہلے طے کریں سوال قواعد کا ہے یا تفہیم کا۔ پھر درست شکل یا متن کی بات چنیں۔", "پہلے طے کریں سوال قواعد کا ہے یا تفہیم کا۔ پھر درست شکل یا متن کی بات چنیں۔", "کتاب کی جمع کتابیں ہے۔", "کتاب کی جمع کتابیں ہے۔"],
      ],
      [
        Q("کتاب کی جمع کیا ہے؟", "کتابیں", ["کتاب", "کتابوں کا", "کتبا"]),
        Q("لڑکا کی مونث کیا ہے؟", "لڑکی", ["لڑکے", "لڑکا", "بچہ"]),
        Q("احمد خط لکھتا ہے۔ یہاں فعل کیا ہے؟", "لکھتا ہے", ["احمد", "خط", "ہے کا"]),
        Q("اسم کیا بتاتا ہے؟", "نام", ["صرف کام", "صرف رنگ", "صرف وقت"]),
        Q("سوال کس نشان پر ختم ہوتا ہے؟", "؟", ["۔", "،", "!"]),
        Q("اچھی کس کے ساتھ آتا ہے؟", "لڑکی", ["لڑکا", "احمد", "لڑکے"]),
        Q("متضاد کا مطلب ہے", "الٹ معنی", ["ہم معنی", "جمع", "واحد"]),
        Q("تفہیم کا جواب کہاں سے آتا ہے؟", "اقتباس", ["اندازہ", "صرف عنوان", "صفحہ نمبر"]),
      ]
    ),
    topic(
      { id: "c6_islam", track: "school", classId: "class6", group: "islam", en: "Islamiat", ur: "اسلامیات", emoji: "🕌", min: 8 },
      [
        ["Faith", "ایمان", "Class 6 Islamiat teaches belief in Allah, angels, books, prophets, the Last Day and destiny. The Holy Quran is the last revealed book.", "جماعت ششم اسلامیات اللہ، فرشتوں، کتابوں، نبیوں، آخرت اور تقدیر پر ایمان سکھاتی ہے۔ قرآن مجید آخری نازل شدہ کتاب ہے۔", "The first revelation came in Cave Hira.", "پہلی وحی غار حرا میں نازل ہوئی۔"],
        ["Worship", "عبادت", "Salah, Zakat, Sawm and Hajj are pillars of Islam. Wudu is required before salah. Muslims face the Qibla.", "نماز، زکوٰۃ، روزہ اور حج اسلام کے ارکان ہیں۔ نماز سے پہلے وضو ضروری ہے۔ مسلمان قبلہ رخ ہوتے ہیں۔", "Fajr is the dawn prayer.", "فجر صبح کی نماز ہے۔"],
        ["Seerah and manners", "سیرت اور اخلاق", "Prophet Muhammad ﷺ was born in Makkah and migrated to Madinah. Truth, kindness and respect for parents are Islamic manners.", "حضرت محمد ﷺ مکہ میں پیدا ہوئے اور مدینہ ہجرت کی۔ سچ، مہربانی اور والدین کا ادب اسلامی اخلاق ہیں۔", "Hijrah was the migration to Madinah.", "ہجرت مدینہ کی طرف تھی۔"],
        ["How to answer", "جواب کیسے دیں", "Remember the pillar, event or manner named in the question. Choose the accurate Islamic fact.", "سوال میں مذکور رکن، واقعہ یا ادب یاد رکھیں۔ درست اسلامی حقیقت چنیں۔", "Ramadan is the month of fasting.", "رمضان روزوں کا مہینہ ہے۔"],
      ],
      [
        Q("The last revealed book is the", "Holy Quran", ["Torah only as last", "a school book", "a newspaper"]),
        Q("The first revelation came in", "Cave Hira", ["Cave Thawr only", "Mount Uhud", "Madinah mosque"]),
        Q("How many daily salah are obligatory?", "5", ["3", "4", "7"]),
        Q("Zakat is", "a pillar of Islam", ["only a school fee", "a type of salah", "a month name"]),
        Q("The Hijrah was the migration to", "Madinah", ["Taif only", "Jerusalem only", "Yemen"]),
        Q("Muslims face the", "Qibla", ["north only", "east only", "the sun"]),
        Q("Ramadan is the month of", "fasting", ["Hajj only", "school exams", "harvest only"]),
        Q("Speaking the truth is", "an Islamic manner", ["not required", "only for adults", "a science term"]),
      ]
    ),
    topic(
      { id: "c6_computer", track: "school", classId: "class6", group: "computer", en: "Computer Basics", ur: "کمپیوٹر کی بنیاد", emoji: "💻", min: 8 },
      [
        ["Hardware and software", "ہارڈویئر اور سافٹ ویئر", "Hardware is the physical parts of a computer: keyboard, mouse, monitor, CPU. Software is the set of programs that tell the hardware what to do.", "ہارڈویئر کمپیوٹر کے طبعی حصے ہیں: کی بورڈ، ماؤس، مانیٹر، سی پی یو۔ سافٹ ویئر پروگرام ہیں جو ہارڈویئر کو بتاتے ہیں کیا کرنا ہے۔", "Windows and a word processor are software.", "ونڈوز اور ورڈ پروسیسر سافٹ ویئر ہیں۔"],
        ["Input and output", "ان پٹ اور آؤٹ پٹ", "Input devices send data into the computer. Output devices show results. A keyboard is input. A monitor and printer are output.", "ان پٹ آلات ڈیٹا کمپیوٹر میں بھیجتے ہیں۔ آؤٹ پٹ آلات نتیجہ دکھاتے ہیں۔ کی بورڈ ان پٹ ہے۔ مانیٹر اور پرنٹر آؤٹ پٹ ہیں۔", "Mouse click is input.", "ماؤس کلک ان پٹ ہے۔"],
        ["Safety", "حفاظت", "Do not share passwords. Do not open unknown links. Sit straight and take breaks. Save work often.", "پاس ورڈ نہ بتائیں۔ نامعلوم لنک نہ کھولیں۔ سیدھے بیٹھیں اور وقفہ لیں۔ کام بار بار محفوظ کریں۔", "A strong password is not your name.", "مضبوط پاس ورڈ آپ کا نام نہیں ہوتا۔"],
        ["How to answer", "جواب کیسے دیں", "Decide hardware or software, input or output. Choose the device or safety rule that matches.", "ہارڈویئر یا سافٹ ویئر، ان پٹ یا آؤٹ پٹ طے کریں۔ ملتا آلہ یا حفاظتی اصول چنیں۔", "Printer = output.", "پرنٹر = آؤٹ پٹ۔"],
      ],
      [
        Q("Which is hardware?", "keyboard", ["Windows", "a game program", "a browser"]),
        Q("Which is software?", "a word processor", ["monitor", "mouse", "CPU chip"]),
        Q("A keyboard is an", "input device", ["output device", "storage only", "network cable"]),
        Q("A printer is an", "output device", ["input device", "CPU", "operating system"]),
        Q("The brain of the computer is the", "CPU", ["monitor", "speaker", "mouse pad"]),
        Q("A safe habit is to", "keep passwords private", ["share passwords", "open unknown links", "leave the PC unlocked"]),
        Q("Data is stored permanently on a", "hard disk or SSD", ["monitor glass", "keyboard keys", "mouse ball"]),
        Q("An operating system is", "system software", ["a printer", "a cable", "a desk"]),
      ]
    ),
    topic(
      { id: "c6_history", track: "school", classId: "class6", group: "social", en: "History", ur: "تاریخ", emoji: "📜", min: 8 },
      [
        ["Why history", "تاریخ کیوں", "History studies the past. Sources include books, coins, buildings and oral accounts. Class 6 history often begins with early human life and ancient civilizations.", "تاریخ ماضی کا مطالعہ ہے۔ ذرائع میں کتابیں، سکے، عمارتیں اور زبانی روایتیں ہیں۔ جماعت ششم تاریخ اکثر ابتدائی انسانی زندگی اور قدیم تہذیبوں سے شروع ہوتی ہے۔", "Mohenjo-daro is an Indus Valley site.", "موئن جو دڑو وادی سندھ کی جگہ ہے۔"],
        ["Early civilizations", "قدیم تہذیبیں", "The Indus Valley civilization had planned cities, drainage and trade. Mesopotamia and Egypt also developed writing, farming and cities.", "وادی سندھ کی تہذیب میں منصوبہ بند شہر، نکاسی اور تجارت تھی۔ میسوپوٹیمیا اور مصر میں بھی تحریر، زراعت اور شہر ترقی پائے۔", "Harappa and Mohenjo-daro were major cities.", "ہڑپہ اور موئن جو دڑو بڑے شہر تھے۔"],
        ["How to answer", "جواب کیسے دیں", "Match the place, source or civilization named in the question. Do not mix two civilizations.", "سوال میں مذکور جگہ، ذریعہ یا تہذیب ملائیں۔ دو تہذیبیں نہ ملائیں۔", "Indus Valley = Mohenjo-daro.", "وادی سندھ = موئن جو دڑو۔"],
        ["Recap", "خلاصہ", "History uses sources. Early cities grew with farming, trade and writing.", "تاریخ ذرائع استعمال کرتی ہے۔ ابتدائی شہر زراعت، تجارت اور تحریر سے بڑھے۔", "Sources: coins, buildings, books.", "ذرائع: سکے، عمارتیں، کتابیں۔"],
      ],
      [
        Q("History is the study of the", "past", ["future only", "weather only", "sports only"]),
        Q("Mohenjo-daro belongs to the", "Indus Valley civilization", ["Roman Empire only", "Maya only", "modern Karachi only"]),
        Q("A historical source can be a", "coin", ["future plan", "guess", "rumour only"]),
        Q("Harappa was a city of the", "Indus Valley", ["Nile only", "Amazon only", "Arctic"]),
        Q("Early cities grew when people learned", "farming", ["only hunting forever", "space travel", "electric cars"]),
        Q("Writing helped people", "keep records", ["stop farming", "end trade", "hide history"]),
        Q("Drainage systems are famous in", "Mohenjo-daro", ["a desert tent only", "a modern mall", "a mountain cave only"]),
        Q("Egypt is famous for the river", "Nile", ["Indus", "Amazon", "Thames"]),
      ]
    ),
    topic(
      { id: "c6_geo", track: "school", classId: "class6", group: "social", en: "Geography", ur: "جغرافیہ", emoji: "🗺️", min: 8 },
      [
        ["Maps and directions", "نقشے اور سمتیں", "A map is a drawing of a place. North is usually at the top. A compass shows north, south, east and west. A scale tells real distance.", "نقشہ کسی جگہ کی تصویر ہے۔ شمال عام طور پر اوپر ہوتا ہے۔ قطب نما شمال، جنوب، مشرق اور مغرب بتاتا ہے۔ پیمانہ اصل فاصلہ بتاتا ہے۔", "Pakistan is in South Asia.", "پاکستان جنوبی ایشیا میں ہے۔"],
        ["Land and water", "خشکی اور پانی", "Continents are large land masses. Oceans are large water bodies. Pakistan has mountains in the north and the Arabian Sea in the south.", "براعظم بڑی خشکی ہیں۔ سمندر بڑے آبی حصے ہیں۔ پاکستان کے شمال میں پہاڑ اور جنوب میں بحیرہ عرب ہے۔", "K2 is in the north of Pakistan.", "کے ٹو پاکستان کے شمال میں ہے۔"],
        ["How to answer", "جواب کیسے دیں", "Read the map word: direction, continent, ocean or Pakistan feature. Choose the matching fact.", "نقشے کا لفظ پڑھیں: سمت، براعظم، سمندر یا پاکستان کی خصوصیت۔ ملتی حقیقت چنیں۔", "Arabian Sea = south of Pakistan.", "بحیرہ عرب = پاکستان کا جنوب۔"],
        ["Recap", "خلاصہ", "Maps use directions and scale. Know continents, oceans and Pakistan's main features.", "نقشے سمت اور پیمانہ استعمال کرتے ہیں۔ براعظم، سمندر اور پاکستان کی اہم خصوصیات جانیں۔", "North, south, east, west.", "شمال، جنوب، مشرق، مغرب۔"],
      ],
      [
        Q("On most maps, north is at the", "top", ["bottom", "left only", "centre only"]),
        Q("A compass shows", "directions", ["temperature", "rainfall only", "population"]),
        Q("Pakistan is in", "South Asia", ["South America", "Europe", "Australia"]),
        Q("The sea to the south of Pakistan is the", "Arabian Sea", ["Caspian Sea", "Black Sea", "Red Sea only"]),
        Q("K2 is a", "mountain", ["river", "desert", "island"]),
        Q("A map scale tells", "real distance", ["the colour of roads", "the weather", "the language"]),
        Q("The largest land masses are", "continents", ["lakes", "islands only", "rivers"]),
        Q("The River Indus flows through", "Pakistan", ["Brazil", "Canada", "Japan"]),
      ]
    ),
  ];

  function moreSchool() {
    const packs = [
      ["class7", 9, [
        ["c7_math", "math", "Rational Numbers", "ناطق اعداد", "➗", "Rational numbers can be written as p/q. Integers, fractions and terminating decimals are rational. Add like fractions after making denominators equal.", "ناطق عدد p/q کی شکل میں لکھا جا سکتا ہے۔ صحیح اعداد، کسور اور ختم ہونے والے اعشاریے ناطق ہیں۔ مخرج برابر کر کے ہم مخرج کسور جمع کریں۔",
          [["A rational number can be written as", "p/q", ["only a prime", "only a letter", "only a set"]], ["-3 is", "an integer and rational", ["irrational only", "not a number", "a set"]], ["1/2 + 1/4 =", "3/4", ["2/6", "1/6", "2/4 only as unsimplified required"]], ["The additive inverse of 5 is", "-5", ["5", "1/5", "0"]], ["0.25 as a fraction is", "1/4", ["1/2", "2/5", "1/5"]], ["Which is rational?", "3/7", ["√2", "π", "√3"]], ["|-8| =", "8", ["-8", "0", "1"]], ["2/3 of 12 is", "8", ["6", "9", "4"]]]],
        ["c7_science", "science", "Force and Energy", "قوت اور توانائی", "⚡", "A force is a push or pull. Energy is the ability to do work. Kinetic energy is energy of motion. Potential energy is stored energy.", "قوت دھکا یا کھینچ ہے۔ توانائی کام کرنے کی صلاحیت ہے۔ حرکی توانائی حرکت کی توانائی ہے۔ مخفی توانائی جمع شدہ توانائی ہے۔",
          [["A force can", "change motion", ["create mass from nothing", "stop time", "remove gravity always"]], ["Energy of motion is", "kinetic energy", ["potential only", "chemical name only", "sound only"]], ["Stored energy is", "potential energy", ["kinetic only", "friction only", "mass"]], ["SI unit of force is", "newton", ["joule", "watt", "pascal only"]], ["SI unit of energy is", "joule", ["newton", "ampere", "kelvin"]], ["Friction", "opposes motion", ["always increases speed", "creates mass", "stops gravity"]], ["A stretched spring has", "potential energy", ["no energy", "only sound", "only light"]], ["Work is done when a force", "moves an object", ["only exists", "is named", "is drawn"]]]],
        ["c7_english", "english", "English Skills", "انگریزی مہارت", "📖", "Class 7 English practises tenses, active and passive voice, direct speech and paragraph writing. A topic sentence states the main idea.", "جماعت ہفتم انگریزی زمانے، معروف و مجہول، براہ راست گفتگو اور پیراگراف کی مشق کرتی ہے۔ موضوعی جملہ اہم خیال بتاتا ہے۔",
          [["The passive of “Ali wrote a letter” is", "A letter was written by Ali.", ["Ali was written a letter.", "A letter wrote Ali.", "Ali is write a letter."]], ["Direct speech uses", "inverted commas", ["only brackets", "only a hyphen", "no punctuation"]], ["A topic sentence gives the", "main idea", ["only the ending", "a random fact", "the page number"]], ["She has ___ the work.", "finished", ["finish", "finishing", "finishes yesterday"]], ["Which is future?", "will go", ["went", "goes", "going yesterday"]], ["An antonym of ancient is", "modern", ["old", "past", "historic"]], ["A synonym of begin is", "start", ["end", "stop", "close"]], ["A paragraph should have", "one main idea", ["many unrelated ideas", "no sentences", "only a title"]]]],
        ["c7_urdu", "urdu", "Urdu Adab", "اردو ادب", "✍️", "جماعت ہفتم اردو میں قواعد، محاورے، مترادف متضاد اور مختصر تفہیم آتی ہے۔ محاورہ اپنے لفظی معنی سے الگ مطلب دیتا ہے۔", "جماعت ہفتم اردو میں قواعد، محاورے، مترادف متضاد اور مختصر تفہیم آتی ہے۔ محاورہ اپنے لفظی معنی سے الگ مطلب دیتا ہے۔",
          [["محاورہ آنکھیں بچھانا کا مطلب ہے", "عزت سے استقبال", ["آنکھ بند کرنا", "سونا", "دیکھنا"]], ["خوش کا مترادف ہے", "شاد", ["غم", "اداس", "رنج"]], ["دن کا متضاد ہے", "رات", ["صبح", "دوپہر", "شام"]], ["مسجد کی جمع ہے", "مساجد", ["مسجدیں صرف", "مسجد", "سجدہ"]], ["فاعل کام", "کرنے والا ہے", ["صرف جگہ", "صرف رنگ", "صرف وقت"]], ["نظم میں اکثر", "وزن اور قافیہ", ["صرف حساب", "صرف نقشہ", "صرف فارمولا"]], ["تفہیم کا جواب", "متن سے", ["اندازے سے", "صرف نام سے", "صفحہ سے"]], ["واحد کی ضد", "جمع", ["مذکر", "مونث", "فعل"]]]],
        ["c7_islam", "islam", "Islamiat", "اسلامیات", "🕌", "Class 7 Islamiat covers Quranic teachings, salah with understanding, zakat basics, and the life of the Prophet ﷺ in Madinah.", "جماعت ہفتم اسلامیات قرآنی تعلیمات، سمجھ کے ساتھ نماز، زکوٰۃ کی بنیاد اور مدینہ میں نبی ﷺ کی زندگی پڑھاتی ہے۔",
          [["The Quran was revealed over about", "23 years", ["2 years", "5 years", "50 years"]], ["Zakat is paid by those who have", "nisab", ["no wealth ever", "only gold toys", "a school bag"]], ["The first mosque in Madinah is linked with", "Quba", ["only a school", "a market", "a fort in Spain"]], ["Sawm means", "fasting", ["charity only", "pilgrimage only", "ablution only"]], ["The Battle of Badr was in", "2 AH", ["10 AH", "1 AH only as Hijrah year name", "20 AH"]], ["Respect for parents is taught in", "the Quran", ["only a novel", "a map", "a lab"]], ["Hajj is performed in", "Makkah", ["Madinah only", "Jerusalem only", "Taif only"]], ["A Muslim greets with", "Assalamu Alaikum", ["only a wave", "no words", "a science term"]]]],
        ["c7_computer", "computer", "Computer Systems", "کمپیوٹر نظام", "🖥️", "Class 7 computer education covers hardware parts, operating systems, files and folders, and safe internet use.", "جماعت ہفتم کمپیوٹر تعلیم ہارڈویئر، آپریٹنگ سسٹم، فائلیں فولڈر اور محفوظ انٹرنیٹ استعمال پڑھاتی ہے۔",
          [["An operating system manages", "hardware and software", ["only the mouse pad", "only paper", "only the desk"]], ["A folder is used to", "organise files", ["print only", "cool the CPU", "type letters"]], ["RAM is", "temporary memory", ["permanent only", "a printer", "a cable"]], ["The internet is a", "network of networks", ["single computer", "a keyboard", "a monitor"]], ["A browser is used to", "open websites", ["print only", "cool the PC", "charge a phone only"]], ["Ctrl+S usually", "saves a file", ["deletes a file", "prints only", "shuts down"]], ["A virus is", "harmful software", ["a hardware fan", "a clean file", "a keyboard"]], ["Strong passwords should be", "private and hard to guess", ["your name", "1234", "shared with friends"]]]],
        ["c7_history", "social", "History", "تاریخ", "🏛️", "Class 7 history studies the advent of Islam in the subcontinent, early Muslim rule, and how societies changed.", "جماعت ہفتم تاریخ برصغیر میں اسلام کی آمد، ابتدائی مسلم حکومت اور معاشرتی تبدیلی پڑھاتی ہے۔",
          [["Muhammad bin Qasim came to Sindh in", "712 CE", ["1947", "1857", "622"]], ["The Delhi Sultanate was a", "Muslim dynasty period", ["British company only", "modern province", "a river"]], ["A sultan ruled a", "sultanate", ["only a village shop", "a science lab", "a map scale"]], ["History uses", "sources and evidence", ["only guesses", "only rumours", "only maps of future"]], ["The Umayyad period is part of", "early Islamic history", ["modern computer history", "space history", "sports history"]], ["Trade helped cities", "grow", ["disappear always", "stop farming forever", "end writing"]], ["A dynasty is a", "ruling family line", ["a river", "a crop", "a tool"]], ["1857 is linked with the", "War of Independence", ["creation of the UN only", "moon landing", "printing of a novel only"]]]],
        ["c7_geo", "social", "Geography", "جغرافیہ", "🌍", "Class 7 geography studies climate, natural regions, population and Pakistan's physical features.", "جماعت ہفتم جغرافیہ آب و ہوا، قدرتی خطے، آبادی اور پاکستان کی طبعی خصوصیات پڑھاتا ہے۔",
          [["Climate is", "average weather over a long time", ["today only", "one cloud", "a map colour only"]], ["A plateau is", "raised flat land", ["a deep ocean", "a river mouth only", "a desert only"]], ["Population means", "number of people", ["number of rivers", "height of mountains", "map scale"]], ["The Thar is a", "desert", ["glacier", "forest only", "island"]], ["Monsoon brings", "seasonal rain", ["snow every day", "no wind", "only earthquakes"]], ["Latitude lines run", "east-west", ["only north-south", "diagonally only", "in circles around a city"]], ["The Indus plain is good for", "farming", ["only skiing", "only fishing in ice", "only mining gold"]], ["A delta forms at a", "river mouth", ["mountain top", "desert centre", "city park"]]]],
      ]],
      ["class8", 10, [
        ["c8_math", "math", "Algebra and Mensuration", "الجبرا اور پیمائش", "📐", "Class 8 mathematics covers squares and square roots, algebraic expressions, linear equations, factorization, and area and volume.", "جماعت ہشتم ریاضی مربع اور جذر، الجبری جملے، خطی مساوات، اجزائے ضربی، اور رقبہ و حجم پڑھاتی ہے۔",
          [["√81 =", "9", ["8", "7", "18"]], ["The square of 12 is", "144", ["24", "124", "112"]], ["Solve x + 7 = 12. x =", "5", ["19", "7", "12"]], ["(a + b)^2 =", "a^2 + 2ab + b^2", ["a^2 + b^2", "a^2 - b^2", "2a + 2b"]], ["Area of a rectangle is", "length × width", ["2(l + w)", "l + w", "l ÷ w"]], ["Volume of a cube is", "side^3", ["side^2", "4 × side", "6 × side"]], ["Factorize x^2 - 9.", "(x - 3)(x + 3)", ["(x - 9)(x + 1)", "x(x - 9)", "(x - 3)^2"]], ["A linear equation has degree", "1", ["2", "3", "0 only"]]]],
        ["c8_science", "science", "Human Body and Chemistry", "انسانی جسم اور کیمیا", "🧬", "Class 8 science studies cells and tissues, human systems, chemical reactions, acids and bases, and the environment.", "جماعت ہشتم سائنس خلیے اور بافتیں، انسانی نظام، کیمیائی تعامل، تیزاب و اساس اور ماحول پڑھاتی ہے۔",
          [["The basic unit of life is the", "cell", ["atom of metal only", "organ only", "bone only"]], ["The heart pumps", "blood", ["air only", "food only", "bile only"]], ["An acid turns blue litmus", "red", ["blue", "green", "black"]], ["A base turns red litmus", "blue", ["red", "yellow", "white"]], ["Photosynthesis needs", "light, water and carbon dioxide", ["only soil salt", "only oxygen as food", "only darkness"]], ["The lungs help us", "breathe", ["digest protein only", "pump blood", "filter urine"]], ["A chemical change produces", "a new substance", ["only a shape change", "only a cut", "only mixing without change"]], ["Pollution harms", "air, water and soil", ["only maps", "only numbers", "only grammar"]]]],
        ["c8_english", "english", "English Language", "انگریزی زبان", "📝", "Class 8 English includes clauses, narration, voice, precis skills and essay structure: introduction, body and conclusion.", "جماعت ہشتم انگریزی میں جملے کے حصے، گفتگو، آواز، خلاصہ اور مضمون کی ساخت: تمہید، متن اور اختتام آتی ہے۔",
          [["An essay usually has", "introduction, body, conclusion", ["only a title", "only a list of numbers", "only dialogue"]], ["Indirect speech of “I am tired” is", "He said that he was tired.", ["He said I am tired.", "He said he is tired yesterday.", "He says tired."]], ["A clause has a", "subject and verb", ["only a comma", "only an adjective", "only a preposition"]], ["The synonym of honest is", "truthful", ["lazy", "rude", "late"]], ["A precis should be", "short and clear", ["longer than the original", "full of new ideas", "only a title"]], ["Which is a complex sentence?", "I stayed home because it rained.", ["It rained.", "Stay home.", "Rain."]], ["The antonym of expand is", "contract", ["grow", "increase", "widen"]], ["Good handwriting and spelling help", "clear writing", ["only drawing", "only sports", "only maps"]]]],
        ["c8_urdu", "urdu", "Urdu Language", "اردو زبان", "📚", "جماعت ہشتم اردو میں قواعد، اصناف ادب، خلاصہ اور مضمون نویسی آتی ہے۔ مضمون میں تمہید، متن اور اختتام ہوتا ہے۔", "جماعت ہشتم اردو میں قواعد، اصناف ادب، خلاصہ اور مضمون نویسی آتی ہے۔ مضمون میں تمہید، متن اور اختتام ہوتا ہے۔",
          [["مضمون کا پہلا حصہ", "تمہید", ["صرف اختتام", "صرف عنوان", "صرف فہرست"]], ["غزل میں عام طور پر", "اشعار", ["صرف حساب", "صرف نقشہ", "صرف فارمولا"]], ["خلاصہ اصل سے", "مختصر ہوتا ہے", ["لمبا ہوتا ہے", "نیا موضوع ہوتا ہے", "صرف عنوان ہوتا ہے"]], ["فعل کی قسم نہیں", "اسم", ["ماضی", "حال", "مستقبل"]], ["محاورہ ہاتھ بٹانا کا مطلب", "مدد کرنا", ["ہاتھ دھونا", "لڑنا", "سونا"]], ["علم کا متضاد", "جہالت", ["دانش", "فہم", "عقل"]], ["واحد متکلم ضمیر", "میں", ["تم", "وہ", "آپ"]], ["جملہ مکمل ہوتا ہے جب", "مطلب پورا ہو", ["صرف ایک لفظ ہو", "صرف نشان ہو", "صرف نام ہو"]]]],
        ["c8_islam", "islam", "Islamiat", "اسلامیات", "🕋", "Class 8 Islamiat studies selected Quranic passages, Hadith, the Rightly Guided Caliphs, and social ethics.", "جماعت ہشتم اسلامیات منتخب قرآنی آیات، حدیث، خلفائے راشدین اور معاشرتی اخلاق پڑھاتی ہے۔",
          [["The first caliph was", "Abu Bakr (RA)", ["Umar (RA)", "Uthman (RA)", "Ali (RA)"]], ["Hadith is the", "saying or action of the Prophet ﷺ", ["a map", "a math rule", "a poem only"]], ["The second caliph was", "Umar (RA)", ["Abu Bakr (RA)", "Ali (RA)", "Hasan (RA)"]], ["Zakat purifies", "wealth", ["only clothes", "only books", "only maps"]], ["The Quran was compiled as a book in the time of", "Abu Bakr (RA)", ["only modern printers", "a school club", "a museum"]], ["Justice is", "an Islamic value", ["not required", "only for kings", "a science unit"]], ["Hajj is obligatory once for those who", "can afford it", ["are children only", "never travel", "only study maps"]], ["Lying is", "forbidden", ["encouraged", "a pillar", "a type of salah"]]]],
        ["c8_computer", "computer", "Programming Intro", "پروگرامنگ تعارف", "💡", "Class 8 computer education introduces algorithms, flowcharts, and simple programming ideas such as sequence, selection and loop.", "جماعت ہشتم کمپیوٹر تعلیم الگورتھم، فلو چارٹ اور ترتیب، انتخاب اور لوپ جیسے سادہ پروگرامنگ خیالات متعارف کراتی ہے۔",
          [["An algorithm is a", "step-by-step solution", ["a random guess", "a printer", "a cable"]], ["A flowchart uses", "symbols and arrows", ["only paragraphs", "only maps", "only tables of marks"]], ["A loop repeats", "steps", ["the monitor", "the keyboard", "the desk"]], ["Selection means", "choosing a path with a condition", ["always one path", "deleting files", "printing only"]], ["HTML is used to", "structure web pages", ["cool a CPU", "print only", "charge a battery"]], ["A variable stores a", "value", ["a monitor", "a chair", "a cable"]], ["Debugging means", "finding and fixing errors", ["adding viruses", "deleting the OS", "breaking the keyboard"]], ["Input → process →", "output", ["only input", "only storage", "only cable"]]]],
        ["c8_history", "social", "History", "تاریخ", "🏰", "Class 8 history covers the Mughal period, decline of Muslim rule, and the freedom movement toward 1947.", "جماعت ہشتم تاریخ مغل دور، مسلم حکومت کا زوال اور ۱۹۴۷ کی طرف آزادی کی تحریک پڑھاتی ہے۔",
          [["Babur founded the", "Mughal Empire", ["British Raj only", "Delhi Sultanate only as first", "modern UN"]], ["Akbar is known for", "administration and expansion", ["inventing the computer", "building the UN", "landing on the moon"]], ["The Pakistan Resolution was passed in", "1940", ["1947", "1857", "712"]], ["Pakistan became independent on", "14 August 1947", ["23 March 1940", "6 September 1965", "25 December 1876"]], ["Quaid-e-Azam was", "Muhammad Ali Jinnah", ["Allama Iqbal only", "Sir Syed only", "Liaquat Ali Khan only"]], ["Allama Iqbal is the", "national poet", ["first governor only", "a scientist only", "a cricketer"]], ["1857 is called the", "War of Independence", ["Pakistan Resolution", "Hijrah", "Khilafat only as 1947"]], ["Lahore is linked with the", "Pakistan Resolution", ["moon landing", "printing press only", "Indus source"]]]],
        ["c8_geo", "social", "Geography", "جغرافیہ", "🧭", "Class 8 geography studies resources, agriculture, industry, population and environmental issues in Pakistan and the world.", "جماعت ہشتم جغرافیہ وسائل، زراعت، صنعت، آبادی اور پاکستان و دنیا کے ماحولیاتی مسائل پڑھاتا ہے۔",
          [["A renewable resource is", "solar energy", ["coal", "petroleum", "natural gas"]], ["Wheat is a major crop of", "Punjab", ["the Arctic", "the Sahara only", "Antarctica"]], ["Industry needs", "raw materials, labour and capital", ["only maps", "only poems", "only grammar"]], ["Deforestation means", "cutting forests", ["planting trees", "saving water", "recycling paper"]], ["Karachi is a major", "port city", ["mountain peak", "desert only", "glacier"]], ["Population density is people per", "unit area", ["river", "crop", "factory"]], ["Pollution can be reduced by", "recycling and clean energy", ["burning more waste", "cutting all trees", "wasting water"]], ["The Arabian Sea supports", "fishing and trade", ["only skiing", "only wheat on water", "only glaciers"]]]],
      ]],
      ["class9", 11, [
        ["c9_math", "math", "Matric Mathematics", "میٹرک ریاضی", "➗", "Class 9 FBISE mathematics includes matrices, real numbers, logarithms, algebraic expressions, factorization, algebraic manipulation, linear equations and coordinate geometry.", "جماعت نہم ایف بی ایس ای ریاضی میں میٹرکس، حقیقی اعداد، لوگارتھم، الجبری جملے، اجزائے ضربی، الجبری عمل، خطی مساوات اور تحلیلی جیومیٹری شامل ہیں۔",
          [["A matrix is a", "rectangular array of numbers", ["a single letter only", "a circle", "a poem"]], ["log10 100 =", "2", ["10", "1", "100"]], ["The distance formula uses", "the Pythagorean idea", ["only addition of names", "only a compass", "only a pie chart"]], ["(a - b)^2 =", "a^2 - 2ab + b^2", ["a^2 + b^2", "a^2 - b^2", "2a - 2b"]], ["A real number is", "rational or irrational", ["only a counting number", "only a matrix", "only a set name"]], ["Slope of a horizontal line is", "0", ["1", "undefined always", "90"]], ["√2 is", "irrational", ["rational", "an integer", "a matrix"]], ["The identity matrix has", "1s on the diagonal and 0s elsewhere", ["all 1s", "all 0s", "only negative numbers"]]]],
        ["c9_physics", "science", "Physics", "طبیعیات", "🧲", "Class 9 physics covers physical quantities, kinematics, dynamics, turning effect, gravitation, work and energy, and properties of matter.", "جماعت نہم طبیعیات طبعی مقداریں، حرکیات، حرکیات قوت، گردشی اثر، کشش ثقل، کام و توانائی اور مادے کی خصوصیات پڑھاتی ہے۔",
          [["SI unit of length is", "metre", ["newton", "joule", "watt"]], ["Speed is", "distance / time", ["time / distance", "mass × time", "force / area"]], ["Newton's second law is", "F = ma", ["F = m / a", "F = a / m", "F = m + a"]], ["Weight is", "mass × g", ["mass / g", "mass + g", "g / mass"]], ["Kinetic energy is", "1/2 mv^2", ["mv", "mgh only", "F / a"]], ["A vector has", "magnitude and direction", ["only a number", "only a unit name", "only colour"]], ["Pressure is", "force / area", ["force × area", "area / force", "mass × time"]], ["g on Earth is about", "9.8 m/s^2", ["9.8 km", "98 m", "1 m/s"]]]],
        ["c9_chem", "science", "Chemistry", "کیمیا", "⚗️", "Class 9 chemistry covers fundamentals, atomic structure, periodic table, chemical bonding, states of matter, solutions, electrochemistry and energetics.", "جماعت نہم کیمیا بنیادی تصورات، ایٹمی ساخت، دوری جدول، کیمیائی بندھن، مادے کی حالتیں، محلول، برقی کیمیا اور توانائی پڑھاتی ہے۔",
          [["An atom has", "protons, neutrons and electrons", ["only cells", "only tissues", "only organs"]], ["Atomic number is the number of", "protons", ["neutrons only", "shells only", "molecules"]], ["Ionic bonding involves", "transfer of electrons", ["sharing only always", "no electrons", "only neutrons"]], ["Covalent bonding involves", "sharing of electrons", ["transfer only", "loss of protons", "gain of neutrons"]], ["pH less than 7 means", "acidic", ["basic", "neutral", "salty only"]], ["A solution has", "solute and solvent", ["only gas", "only metal", "only plasma"]], ["The periodic table is arranged by", "atomic number", ["alphabet only", "colour", "density only"]], ["H2O is a", "compound", ["element", "mixture only", "atom"]]]],
        ["c9_bio", "science", "Biology", "حیاتیات", "🧫", "Class 9 biology covers introduction to biology, biodiversity, cells, tissues, cell cycle, enzymes, bioenergetics and nutrition.", "جماعت نہم حیاتیات تعارف، حیاتی تنوع، خلیے، بافتیں، خلوی چکر، خامرے، حیاتی توانائی اور تغذیہ پڑھاتی ہے۔",
          [["Biology is the study of", "living things", ["rocks only", "stars only", "machines only"]], ["The powerhouse of the cell is the", "mitochondrion", ["ribosome only", "cell wall", "vacuole only"]], ["Enzymes are", "biological catalysts", ["hormones only", "bones", "minerals only"]], ["Photosynthesis occurs in", "chloroplasts", ["mitochondria only", "nucleus only", "ribosomes only"]], ["A tissue is a group of", "similar cells", ["organs only", "systems only", "atoms only"]], ["Mitosis produces", "two identical cells", ["four gametes", "one cell only", "no cells"]], ["Biodiversity means", "variety of life", ["only one species", "only rocks", "only weather"]], ["Carbohydrates mainly provide", "energy", ["only bones", "only hair colour", "only vision"]]]],
        ["c9_cs", "computer", "Computer Science", "کمپیوٹر سائنس", "💾", "Class 9 computer science covers computer systems, data representation, Boolean logic, networks, and problem solving with algorithms and programming basics.", "جماعت نہم کمپیوٹر سائنس نظام، ڈیٹا کی نمائندگی، بولین منطق، نیٹ ورک اور الگورتھم و پروگرامنگ کی بنیاد پڑھاتی ہے۔",
          [["1 byte =", "8 bits", ["2 bits", "4 bits", "16 bits"]], ["Binary uses digits", "0 and 1", ["0 to 9", "A to F only", "1 to 10"]], ["AND is true only if", "both inputs are true", ["one input is true", "both are false", "inputs differ"]], ["A LAN covers a", "small area", ["the whole world only", "one planet", "one ocean"]], ["An algorithm must be", "finite and clear", ["endless and vague", "only a picture", "only a password"]], ["RAM is", "volatile memory", ["permanent only", "a printer", "a cable"]], ["HTML stands for", "HyperText Markup Language", ["High Tech Modern Language", "Home Tool Markup List", "Hyper Transfer Main Link"]], ["A flowchart diamond usually means", "decision", ["start only", "input only", "end only"]]]],
        ["c9_english", "english", "English", "انگریزی", "📘", "Class 9 English includes reading comprehension, grammar, tenses, voice, narration, and guided writing such as letters and essays.", "جماعت نہم انگریزی تفہیم، گرامر، زمانے، آواز، گفتگو اور خط و مضمون جیسی رہنما تحریر پڑھاتی ہے۔",
          [["A formal letter has", "sender address, date, receiver, subject, body", ["only a joke", "only a title", "only a number"]], ["The passive of “They built a school” is", "A school was built by them.", ["A school built them.", "They were built a school.", "A school is build."]], ["He said, “I am ready.” Indirect:", "He said that he was ready.", ["He said I am ready.", "He said he is ready yesterday.", "He says ready."]], ["A topic sentence states the", "main idea", ["only the date", "only the page", "only a joke"]], ["The synonym of rapid is", "fast", ["slow", "late", "weak"]], ["Choose the correct article: ___ honest man", "an", ["a", "the only always", "no article ever"]], ["Past perfect uses", "had + past participle", ["has + ing", "will + verb", "am + verb"]], ["Comprehension answers must be", "supported by the text", ["guessed", "copied from another book", "only the title"]]]],
        ["c9_urdu", "urdu", "Urdu", "اردو", "🖊️", "جماعت نہم اردو میں نثر، نظم، غزل، قواعد، خطوط اور مضامین شامل ہیں۔ سیاق و سباق سے الفاظ کے معنی سمجھیں۔", "جماعت نہم اردو میں نثر، نظم، غزل، قواعد، خطوط اور مضامین شامل ہیں۔ سیاق و سباق سے الفاظ کے معنی سمجھیں۔",
          [["غزل کی اکائی", "شعر", ["باب", "پیراگراف صرف", "فارمولا"]], ["خط میں تاریخ اور پتہ", "ضروری ہو سکتے ہیں", ["کبھی نہیں", "صرف حساب میں", "صرف نقشے میں"]], ["تشبیہ میں", "مشبہ اور مشبہ بہ", ["صرف فعل", "صرف عدد", "صرف نقشہ"]], ["نثر نظم سے مختلف ہے کیونکہ نثر", "عام بول چال کے قریب ہوتی ہے", ["ہمیشہ قافیہ رکھتی ہے", "صرف شعر ہوتی ہے", "صرف گنتی ہوتی ہے"]], ["مضمون کا آخری حصہ", "اختتام", ["تمہید", "عنوان", "فہرست"]], ["استعارہ میں مشبہ بہ", "مشبہ کی جگہ آتا ہے", ["حذف ہو جاتا ہے ہمیشہ", "عدد بن جاتا ہے", "نقشہ بن جاتا ہے"]], ["محاورہ دل باغ باغ ہونا", "بہت خوش ہونا", ["اداس ہونا", "غصہ ہونا", "سونا"]], ["قواعد میں فاعل", "کام کرنے والا", ["صرف جگہ", "صرف رنگ", "صرف وقت"]]]],
        ["c9_islam", "islam", "Islamiat", "اسلامیات", "🕌", "Class 9 Islamiat includes Quranic verses, selected Ahadith, pillars of Islam, Seerah, and Islamic social teachings.", "جماعت نہم اسلامیات قرآنی آیات، منتخب احادیث، ارکان اسلام، سیرت اور اسلامی معاشرتی تعلیمات پڑھاتی ہے۔",
          [["The Quran is the word of", "Allah", ["a poet only", "a historian only", "a scientist only"]], ["Hadith explains and supports", "Islamic teachings", ["only maps", "only algebra", "only sports"]], ["Salah is obligatory", "five times a day", ["once a year", "once a month", "only on Friday"]], ["The Prophet ﷺ received the first revelation at age", "40", ["25", "30", "50"]], ["Hijrah marks the start of the", "Islamic calendar", ["Gregorian calendar only", "a school term", "a sports season"]], ["Zakat is due on", "wealth above nisab", ["every toy", "every book", "every meal"]], ["Truthfulness is", "a required manner", ["optional always", "forbidden", "only for leaders"]], ["The last Prophet is", "Muhammad ﷺ", ["a companion only", "a caliph only", "a scholar only"]]]],
      ]],
      ["class10", 12, [
        ["c10_math", "math", "Matric Mathematics", "میٹرک ریاضی", "📊", "Class 10 mathematics includes quadratic equations, variations, partial fractions, sets and functions, basic statistics, trigonometry, and geometry of circles.", "جماعت دہم ریاضی دو درجی مساوات، تغیر، جزوی کسور، سیٹ اور تفاعل، بنیادی شماریات، مثلثیات اور دائرے کی جیومیٹری پڑھاتی ہے۔",
          [["A quadratic equation has degree", "2", ["1", "3", "0"]], ["The quadratic formula solves", "ax^2 + bx + c = 0", ["ax + b = 0 only", "a + b = c", "x = 1"]], ["sin 90° =", "1", ["0", "1/2", "√3/2"]], ["cos 0° =", "1", ["0", "1/2", "undefined"]], ["tan 45° =", "1", ["0", "√3", "undefined"]], ["Mean of 2, 4, 6 is", "4", ["6", "2", "12"]], ["A tangent touches a circle at", "one point", ["two points", "three points", "no point"]], ["If y varies directly as x, y =", "kx", ["k / x", "k + x", "k - x"]]]],
        ["c10_physics", "science", "Physics", "طبیعیات", "🔌", "Class 10 physics covers simple harmonic motion, sound, geometrical optics, electrostatics, current electricity, electromagnetism, electronics and radioactivity.", "جماعت دہم طبیعیات سادہ ہارمونک حرکت، آواز، ہندسی بصریات، برقی سکون، کرنٹ، برقناطیسیت، الیکٹرانکس اور تابکاری پڑھاتی ہے۔",
          [["Sound needs a", "medium", ["vacuum always", "only light", "only magnets"]], ["The unit of current is", "ampere", ["volt", "ohm", "watt"]], ["Ohm's law is", "V = IR", ["V = I / R", "V = R / I", "V = I + R"]], ["A convex lens can", "converge rays", ["only diverge always", "stop light forever", "create mass"]], ["Frequency unit is", "hertz", ["newton", "joule", "pascal"]], ["Like charges", "repel", ["attract", "disappear", "become neutral always"]], ["A fuse protects a circuit from", "excess current", ["low voltage only", "colour change", "sound"]], ["Radioactivity is the decay of", "unstable nuclei", ["stable tables", "water only", "air only"]]]],
        ["c10_chem", "science", "Chemistry", "کیمیا", "🧪", "Class 10 chemistry covers equilibrium, acids bases and salts, organic chemistry, hydrocarbons, biochemistry and environmental chemistry.", "جماعت دہم کیمیا توازن، تیزاب اساس نمک، نامیاتی کیمیا، ہائیڈرو کاربن، حیاتی کیمیا اور ماحولیاتی کیمیا پڑھاتی ہے۔",
          [["Organic chemistry studies", "carbon compounds", ["only metals", "only salts", "only gases of air"]], ["Methane formula is", "CH4", ["CO2", "H2O", "NH3"]], ["An alkane has", "single bonds only", ["only triple bonds", "only ionic bonds", "no carbon"]], ["pH 7 is", "neutral", ["acidic", "basic", "salty only"]], ["Equilibrium means", "forward and reverse rates are equal", ["reaction has stopped forever", "no products", "only solids"]], ["Glucose is a", "carbohydrate", ["protein only", "lipid only", "vitamin only"]], ["Acid rain is linked with", "oxides of sulfur and nitrogen", ["only oxygen", "only nitrogen gas N2", "only helium"]], ["NaCl is a", "salt", ["acid", "base", "element"]]]],
        ["c10_bio", "science", "Biology", "حیاتیات", "🫀", "Class 10 biology covers gaseous exchange, homeostasis, coordination, support and movement, reproduction, inheritance, and biotechnology.", "جماعت دہم حیاتیات گیسی تبادلہ، ہومیوسٹیسس، ربط، سہارا و حرکت، تولید، وراثت اور بائیو ٹیکنالوجی پڑھاتی ہے۔",
          [["Homeostasis keeps the", "internal environment stable", ["outside weather only", "map scale", "blood colour only"]], ["Genes are made of", "DNA", ["only water", "only salt", "only starch"]], ["The brain is part of the", "nervous system", ["digestive system only", "skeletal name only", "excretory only"]], ["Insulin regulates", "blood glucose", ["bone length only", "hair colour", "eye colour only"]], ["Inheritance is the transfer of", "traits to offspring", ["only food", "only clothes", "only maps"]], ["Vaccines help the body", "build immunity", ["digest fat only", "pump blood", "make bones"]], ["Alveoli are found in the", "lungs", ["heart", "liver", "kidney"]], ["Biotechnology uses", "living organisms or their processes", ["only rocks", "only maps", "only grammar"]]]],
        ["c10_cs", "computer", "Computer Science", "کمپیوٹر سائنس", "🧑‍💻", "Class 10 computer science covers programming in C or equivalent, data and databases, and applications of computer networks.", "جماعت دہم کمپیوٹر سائنس سی یا مساوی پروگرامنگ، ڈیٹا و ڈیٹا بیس اور نیٹ ورک کی اطلاقیات پڑھاتی ہے۔",
          [["In C, a statement ends with", "a semicolon", ["a colon only", "a comma only", "a full stop"]], ["printf is used to", "display output", ["take only keyboard input", "delete files", "format a disk"]], ["scanf is used to", "take input", ["only print", "only compile", "only shut down"]], ["A database stores", "organised data", ["only pictures of keyboards", "only cables", "only passwords on paper"]], ["SQL is used to", "query databases", ["draw circuits", "edit photos only", "cool a CPU"]], ["A primary key", "uniquely identifies a record", ["repeats always", "is always empty", "is a printer"]], ["An if statement is used for", "decision making", ["only comments", "only includes", "only shutdown"]], ["A compiler translates", "source code to machine code", ["machine code to English only", "HTML to paper", "SQL to sound"]]]],
        ["c10_pak", "social", "Pakistan Studies", "مطالعہ پاکستان", "🇵🇰", "Class 10 Pakistan Studies covers the ideology of Pakistan, the Pakistan Movement, geography, economy, and contemporary issues.", "جماعت دہم مطالعہ پاکستان نظریہ پاکستان، تحریک پاکستان، جغرافیہ، معیشت اور عصری مسائل پڑھاتا ہے۔",
          [["Pakistan came into being on", "14 August 1947", ["23 March 1940", "6 September 1965", "25 December 1876"]], ["The Pakistan Resolution was passed in", "Lahore", ["Karachi only", "Dhaka only", "Delhi only"]], ["The national language is", "Urdu", ["Punjabi only", "Sindhi only", "English only"]], ["The capital is", "Islamabad", ["Karachi", "Lahore", "Peshawar"]], ["Allama Iqbal presented the idea of a separate Muslim state in", "1930", ["1947", "1857", "712"]], ["The Two-Nation Theory says Muslims and Hindus are", "two distinct nations", ["one nation always", "only language groups", "only sports teams"]], ["The Indus is Pakistan's", "longest river", ["shortest canal", "highest peak", "largest desert"]], ["Agriculture is important because it", "feeds people and supports the economy", ["only decorates maps", "stops trade", "ends industry"]]]],
        ["c10_english", "english", "English", "انگریزی", "📗", "Class 10 English includes unseen comprehension, grammar, translation awareness, and writing: essays, stories, applications and reports.", "جماعت دہم انگریزی ان دیکھی تفہیم، گرامر اور مضمون، کہانی، درخواست و رپورٹ جیسی تحریر پڑھاتی ہے۔",
          [["An application letter should be", "formal and clear", ["full of slang", "without a date always", "only one word"]], ["A report usually has", "a heading and facts", ["only jokes", "only poems", "only dialogues"]], ["The antonym of scarce is", "abundant", ["rare", "little", "few"]], ["Choose the correct form: He ___ here since Monday.", "has been", ["is been", "was being yesterday only", "have been"]], ["A story needs", "characters and a plot", ["only a formula", "only a map", "only a table"]], ["Unseen comprehension means the passage is", "new to the student", ["already memorised", "only a title", "only a poem"]], ["Active: The teacher praised the boy. Passive:", "The boy was praised by the teacher.", ["The boy praised the teacher.", "The teacher was praised the boy.", "The boy is praise."]], ["Editing checks", "grammar, spelling and punctuation", ["only the font colour", "only the page size", "only the date"]]]],
        ["c10_urdu", "urdu", "Urdu", "اردو", "📜", "جماعت دہم اردو میں نثر و نظم کی تشریح، قواعد، خطوط، درخواستیں اور مضامین شامل ہیں۔", "جماعت دہم اردو میں نثر و نظم کی تشریح، قواعد، خطوط، درخواستیں اور مضامین شامل ہیں۔",
          [["درخواست عام طور پر", "رسمی ہوتی ہے", ["صرف شعر ہوتی ہے", "صرف لطیفہ ہوتی ہے", "صرف گنتی ہوتی ہے"]], ["تشریح میں شعر کا", "مطلب واضح کیا جاتا ہے", ["صرف وزن گنا جاتا ہے", "صرف قافیہ لکھا جاتا ہے", "صرف نام لکھا جاتا ہے"]], ["رپورٹ میں", "حقائق", ["صرف تخیل", "صرف محاورے", "صرف قافیے"]], ["اردو مضمون میں زبان", "صاف اور مربوط", ["بے ترتیب", "صرف انگریزی", "صرف اعداد"]], ["قافیہ نظم میں", "آخری ہم آواز لفظ", ["پہلا حرف", "صرف عنوان", "صرف نام"]], ["خطوط غالب اردو ادب کا", "اہم حصہ ہیں", ["ریاضی کا باب", "سائنس کا تجربہ", "نقشہ"]], ["درست املا", "معنی محفوظ رکھتی ہے", ["معنی بدلتی ہے ہمیشہ", "صرف خوبصورتی ہے", "غیر ضروری ہے"]], ["خلاصہ", "اہم نکات مختصر کرتا ہے", ["نئی کہانی بناتا ہے", "اصل سے لمبا ہوتا ہے", "صرف عنوان ہوتا ہے"]]]],
        ["c10_islam", "islam", "Islamiat", "اسلامیات", "🌙", "Class 10 Islamiat continues Quran, Hadith, worship, Seerah and the rights and duties of Muslims in society.", "جماعت دہم اسلامیات قرآن، حدیث، عبادات، سیرت اور معاشرے میں مسلمانوں کے حقوق و فرائض جاری رکھتی ہے۔",
          [["Pakistan Studies is separate, but Islamiat still teaches", "Quran and Hadith", ["only algebra", "only maps", "only sports"]], ["Huquq-ul-Ibad means", "rights of people", ["rights of maps", "rights of numbers", "rights of machines"]], ["Amanah means", "trust", ["anger", "pride", "waste"]], ["The Quran commands justice and", "kindness", ["cheating", "waste", "pride"]], ["Friday prayer is", "Jumu'ah", ["Fajr only", "Asr only", "Isha only"]], ["Interest-based exploitation is", "riba, which is forbidden", ["encouraged", "a pillar", "a type of salah"]], ["Helping the poor is", "encouraged", ["forbidden", "useless", "only for rulers"]], ["The Prophet ﷺ is the", "best example of character", ["only a political title", "a poet only", "a scientist only"]]]],
      ]],
    ];

    packs.forEach(([classId, min, rows]) => {
      rows.forEach(([id, group, en, ur, emoji, bodyEn, bodyUr, quiz]) => {
        TOPICS.push(
          topic(
            { id, track: "school", classId, group, en, ur, emoji, min },
            [
              ["What you will learn", "آپ کیا سیکھیں گے", bodyEn, bodyUr, `${en} follows the Pakistan school syllabus for this class.`, `${ur} اس جماعت کے پاکستانی نصاب کے مطابق ہے۔`],
              ["Key idea", "اہم خیال", bodyEn, bodyUr, "Read the rule, then try one example before the quiz.", "اصول پڑھیں، پھر کوئز سے پہلے ایک مثال آزمائیں۔"],
              ["How to answer", "جواب کیسے دیں", "Read the question twice. Find the syllabus word. Use the rule from this lesson. Check every option.", "سوال دو بار پڑھیں۔ نصابی لفظ تلاش کریں۔ اس سبق کا اصول استعمال کریں۔ ہر آپشن چیک کریں۔", "Match the answer to the rule, not to a guess.", "جواب کو اصول سے ملائیں، اندازے سے نہیں۔"],
              ["Recap", "خلاصہ", `You have finished the ${en} lesson. Start the quiz when you are ready.`, `آپ نے ${ur} کا سبق مکمل کر لیا ہے۔ تیار ہوں تو کوئز شروع کریں۔`, en, ur],
            ],
            quiz.map((row) => Q(row[0], row[1], row[2]))
          )
        );
      });
    });
  }

  moreSchool();

  function addTrack(track, classId, min, rows) {
    rows.forEach(([id, group, en, ur, emoji, bodyEn, bodyUr, quiz]) => {
      TOPICS.push(
        topic(
          { id, track, classId, group, en, ur, emoji, min },
          [
            ["Course overview", "کورس کا جائزہ", bodyEn, bodyUr, `${en} is taught first, then the quiz checks the same syllabus idea.`, `${ur} پہلے پڑھایا جاتا ہے، پھر کوئز اسی نصابی خیال کو چیک کرتا ہے۔`],
            ["Worked idea", "حل شدہ خیال", bodyEn, bodyUr, "Say the rule in your own words, then look at a similar exam-style question.", "اصول اپنے الفاظ میں کہیں، پھر ملتا امتحانی سوال دیکھیں۔"],
            ["Exam habit", "امتحانی عادت", "Underline the command word. Show the rule. Eliminate options that break the rule.", "حکم والا لفظ نشان زد کریں۔ اصول لکھیں۔ جو آپشن اصول توڑے اسے ہٹائیں۔", "One correct option matches the syllabus fact.", "ایک درست آپشن نصابی حقیقت سے ملتا ہے۔"],
            ["Recap", "خلاصہ", `Finish this ${en} lesson, then take the quiz. A certificate is available after a score of at least 80%.`, `${ur} کا سبق مکمل کریں، پھر کوئز دیں۔ کم از کم ۸۰٪ اسکور کے بعد سرٹیفکیٹ مل سکتا ہے۔`, en, ur],
          ],
          quiz.map((row) => Q(row[0], row[1], row[2]))
        )
      );
    });
  }

  addTrack("olevel", "olevel", 13, [
    ["ol_math", "math", "O Level Mathematics 4024", "او لیول ریاضی", "📐", "Cambridge O Level Mathematics 4024 covers number, algebra and graphs, coordinate geometry, geometry, mensuration, trigonometry, transformations and vectors, probability and statistics.", "کیمبرج او لیول ریاضی ۴۰۲۴ میں عدد، الجبرا و گراف، تحلیلی جیومیٹری، جیومیٹری، پیمائش، مثلثیات، تبدیلیاں و سمتیات، احتمال اور شماریات شامل ہیں۔",
      [["The gradient of a line is", "rise / run", ["run / rise", "rise × run", "rise + run"]], ["The area of a triangle is", "1/2 × base × height", ["base × height", "2(base + height)", "base + height"]], ["A prime number has", "exactly two factors", ["one factor", "three factors", "no factors"]], ["The mean is", "sum / number of values", ["middle only always", "highest - lowest", "sum × n"]], ["sin θ =", "opposite / hypotenuse", ["adjacent / hypotenuse", "opposite / adjacent", "hypotenuse / opposite"]], ["A vector has", "magnitude and direction", ["only length", "only colour", "only a name"]], ["Probability of a certain event is", "1", ["0", "0.5", "2"]], ["y = mx + c: m is the", "gradient", ["y-intercept", "x-intercept", "area"]]]],
    ["ol_phy", "science", "O Level Physics 5054", "او لیول طبیعیات", "🔭", "O Level Physics 5054 covers measurement, kinematics, forces, energy, pressure, thermal physics, waves, electricity and magnetism, and atomic physics.", "او لیول طبیعیات ۵۰۵۴ پیمائش، حرکیات، قوتیں، توانائی، دباؤ، حراری طبیعیات، امواج، بجلی و مقناطیسیت اور ایٹمی طبیعیات پڑھاتی ہے۔",
      [["Acceleration is", "change in velocity / time", ["distance / time", "force / area", "mass × time"]], ["Ohm's law is", "V = IR", ["V = I / R", "P = IR", "F = ma only"]], ["A transverse wave vibrates", "perpendicular to travel", ["parallel to travel", "not at all", "only in circles"]], ["The unit of power is", "watt", ["joule", "newton", "pascal"]], ["Density is", "mass / volume", ["volume / mass", "mass × volume", "weight / mass"]], ["Like magnetic poles", "repel", ["attract", "disappear", "become neutral"]], ["A fuse is a", "safety device", ["energy source", "lens", "wave"]], ["Half-life is the time for", "half the nuclei to decay", ["all nuclei to decay", "mass to double", "charge to vanish"]]]],
    ["ol_chem", "science", "O Level Chemistry 5070", "او لیول کیمیا", "⚗️", "O Level Chemistry 5070 covers states of matter, atoms, stoichiometry, electrochemistry, energetics, rates, equilibrium, acids, periodic table, metals, environment and organic chemistry.", "او لیول کیمیا ۵۰۷۰ مادے کی حالتیں، ایٹم، اسٹوکیومیٹری، برقی کیمیا، توانائی، رفتار، توازن، تیزاب، دوری جدول، دھاتیں، ماحول اور نامیاتی کیمیا پڑھاتی ہے۔",
      [["The mole is a unit of", "amount of substance", ["length", "time", "force"]], ["An isotope has the same protons but different", "neutrons", ["electrons always", "atomic number", "charge always"]], ["Exothermic reactions", "release heat", ["absorb heat", "stop time", "create mass"]], ["A catalyst", "speeds up a reaction without being used up", ["is always a product", "stops all reactions", "changes atomic number"]], ["Electrolysis uses", "electricity to drive a reaction", ["only heat", "only light names", "only magnets"]], ["Alkanes are", "saturated hydrocarbons", ["unsaturated always", "ionic salts", "metals"]], ["An acid donates", "H+ ions", ["OH- only", "electrons only", "neutrons"]], ["Rusting needs", "oxygen and water", ["only nitrogen", "only helium", "only dry salt"]]]],
    ["ol_bio", "science", "O Level Biology 5090", "او لیول حیاتیات", "🧬", "O Level Biology 5090 covers cells, molecules and enzymes, classification, plant and human nutrition, transport, coordination, disease, reproduction, inheritance and ecology.", "او لیول حیاتیات ۵۰۹۰ خلیے، مالیکیول و خامرے، درجہ بندی، پودوں و انسان کی تغذیہ، نقل و حمل، ربط، بیماری، تولید، وراثت اور ماحولیات پڑھاتی ہے۔",
      [["Enzymes work best at an", "optimum temperature and pH", ["any random condition", "only freezing", "only boiling"]], ["Xylem transports", "water and minerals", ["sugars only", "oxygen only", "hormones only"]], ["The alveoli increase", "surface area for gas exchange", ["bone strength", "blood colour", "stomach acid"]], ["A gene is a section of", "DNA", ["starch", "lipid", "water"]], ["Vaccination produces", "active immunity", ["only digestion", "only movement", "only excretion"]], ["Photosynthesis makes", "glucose", ["protein only", "DNA only", "urea"]], ["A food chain starts with a", "producer", ["carnivore only", "decomposer only", "consumer only"]], ["Homeostasis maintains a", "stable internal environment", ["changing weather only", "map scale", "blood colour only"]]]],
    ["ol_cs", "computer", "O Level Computer Science 2210", "او لیول کمپیوٹر سائنس", "💻", "O Level Computer Science 2210 covers data representation, transmission, hardware, software, the internet, emerging technologies, algorithms, programming, databases and Boolean logic.", "او لیول کمپیوٹر سائنس ۲۲۱۰ ڈیٹا کی نمائندگی، ترسیل، ہارڈویئر، سافٹ ویئر، انٹرنیٹ، ابھرتی ٹیکنالوجی، الگورتھم، پروگرامنگ، ڈیٹا بیس اور بولین منطق پڑھاتی ہے۔",
      [["Hexadecimal uses base", "16", ["2", "8", "10"]], ["A check digit helps detect", "data entry errors", ["screen colour", "CPU heat only", "keyboard layout"]], ["RAM is", "volatile", ["permanent always", "a printer", "a cable"]], ["Open source software allows", "source code to be studied and changed", ["no copying ever", "only hardware sales", "no internet"]], ["HTTPS is used for", "secure web transfer", ["only printing", "only drawing", "only sound"]], ["A database table is made of", "records and fields", ["only pixels", "only cables", "only fans"]], ["XOR is true when", "inputs are different", ["inputs are the same", "both false only", "both true only"]], ["A loop is used to", "repeat instructions", ["stop the program always", "delete the OS", "format a disk"]]]],
    ["ol_eng", "english", "O Level English Language", "او لیول انگریزی", "📖", "O Level English Language develops reading, directed writing, continuous writing, and accurate grammar for summary, narrative and argument.", "او لیول انگریزی زبان پڑھائی، ہدایت یافتہ تحریر، مسلسل تحریر اور خلاصہ، بیانیہ و دلیل کے لیے درست گرامر سکھاتی ہے۔",
      [["A summary should be", "concise and in your own words", ["longer than the text", "full of new opinions only", "only quotations"]], ["Directed writing follows the", "task instructions", ["a random topic", "only a poem", "only a joke"]], ["A narrative needs", "a clear sequence of events", ["only facts in a table", "only a formula", "only a map"]], ["Register means", "the level of formality", ["the font size", "the page number", "the ink colour"]], ["Inference means", "reading beyond the literal words", ["copying every word", "ignoring the text", "counting letters"]], ["A topic sentence introduces the", "paragraph idea", ["only the date", "only the title page", "only a footnote"]], ["Cohesive devices include", "however, therefore, finally", ["only numbers", "only colours", "only names"]], ["Proofreading checks", "accuracy", ["only handwriting style", "only paper size", "only the clock"]]]],
    ["ol_pak", "social", "O Level Pakistan Studies", "او لیول مطالعہ پاکستان", "🇵🇰", "O Level Pakistan Studies covers history and culture of Pakistan and the geography and environment of Pakistan.", "او لیول مطالعہ پاکستان پاکستان کی تاریخ و ثقافت اور جغرافیہ و ماحول پڑھاتا ہے۔",
      [["The Pakistan Resolution was passed in", "1940", ["1947", "1857", "1930"]], ["Quaid-e-Azam died in", "1948", ["1947", "1958", "1965"]], ["The Objective Resolution was passed in", "1949", ["1940", "1947", "1956"]], ["K2 is in the", "Karakoram", ["Himalaya only as a different range name mix", "Sulaiman only", "Salt Range only"]], ["The largest province by area is", "Balochistan", ["Punjab", "Sindh", "Khyber Pakhtunkhwa"]], ["Mangla Dam is on the", "Jhelum", ["Indus", "Chenab", "Ravi"]], ["Cotton is important for", "the textile industry", ["only skiing", "only fishing", "only forestry"]], ["The 1973 Constitution is", "the current constitution of Pakistan", ["a 1947 temporary note only", "a school timetable", "a map"]]]],
    ["ol_islam", "islam", "O Level Islamiyat", "او لیول اسلامیات", "🕌", "O Level Islamiyat studies the Quran, Hadith, the life of the Prophet ﷺ, the Rightly Guided Caliphs, and articles of faith.", "او لیول اسلامیات قرآن، حدیث، سیرت النبی ﷺ، خلفائے راشدین اور ارکان ایمان پڑھاتی ہے۔",
      [["The first revelation began with", "Iqra", ["a poem", "a treaty", "a letter"]], ["The Hijrah was in", "622 CE", ["610 CE", "632 CE", "570 CE"]], ["The Treaty of Hudaybiyyah was a", "peace agreement", ["a battle only", "a trade tax only", "a school rule"]], ["Abu Bakr (RA) was the", "first caliph", ["second caliph", "third caliph", "fourth caliph"]], ["Hadith Qudsi is a hadith whose meaning is from", "Allah", ["a companion only", "a poet", "a historian"]], ["Sawm is obligatory in", "Ramadan", ["Muharram only", "Shawwal only", "Rajab only"]], ["The Quran has", "114 surahs", ["100 surahs", "99 surahs", "120 surahs"]], ["Zakat is", "obligatory charity", ["optional always", "a type of salah", "a month"]]]],
  ]);

  addTrack("alevel", "alevel", 14, [
    ["al_math", "math", "A Level Mathematics", "اے لیول ریاضی", "📈", "A Level Mathematics includes pure mathematics: algebra, functions, coordinate geometry, sequences, trigonometry, differentiation and integration, plus mechanics or statistics ideas.", "اے لیول ریاضی میں خالص ریاضی: الجبرا، تفاعل، تحلیلی جیومیٹری، سلسلے، مثلثیات، تفریق و تکامل، اور میکینکس یا شماریات کے خیالات شامل ہیں۔",
      [["The derivative of x^2 is", "2x", ["x", "x^3", "2"]], ["The integral of 2x is", "x^2 + C", ["2", "x^2", "2x + C"]], ["A function maps each input to", "exactly one output", ["many outputs always", "no output", "only even numbers"]], ["The binomial theorem expands", "(a + b)^n", ["a + b only", "a / b", "a - b only"]], ["sin^2 θ + cos^2 θ =", "1", ["0", "2", "tan θ"]], ["The gradient of a curve is given by", "dy/dx", ["y/x", "dx/dy only as the only form", "x + y"]], ["An arithmetic sequence has a", "common difference", ["common ratio only", "no pattern", "only primes"]], ["ln e =", "1", ["0", "e", "10"]]]],
    ["al_phy", "science", "A Level Physics", "اے لیول طبیعیات", "🧲", "A Level Physics covers mechanics, materials, waves, electricity, fields, nuclear physics, and practical measurement with uncertainty.", "اے لیول طبیعیات میکینکس، مادے، امواج، بجلی، میدان، نیوکلیائی طبیعیات اور غیر یقینی کے ساتھ عملی پیمائش پڑھاتی ہے۔",
      [["Momentum is", "mass × velocity", ["mass / velocity", "force × time only as the only definition", "mass × acceleration"]], ["Young modulus is", "stress / strain", ["strain / stress", "force / area only", "extension / length only"]], ["A photon's energy is", "hf", ["h / f", "f / h", "h + f"]], ["Capacitance is", "Q / V", ["V / Q", "Q × V", "Q + V"]], ["The electric field unit is", "N/C or V/m", ["joule", "watt", "tesla only"]], ["Radioactive decay is", "random", ["perfectly regular for one nucleus", "caused by heat only", "stopped by paint"]], ["Simple harmonic motion needs a", "restoring force proportional to displacement", ["constant speed only", "no force", "only friction"]], ["Uncertainty is reduced by", "repeated readings and careful instruments", ["guessing", "using one rough reading", "ignoring units"]]]],
    ["al_chem", "science", "A Level Chemistry", "اے لیول کیمیا", "🧪", "A Level Chemistry covers atomic structure, bonding, energetics, kinetics, equilibria, acids, electrochemistry, organic mechanisms and analysis.", "اے لیول کیمیا ایٹمی ساخت، بندھن، توانائی، حرکیات، توازن، تیزاب، برقی کیمیا، نامیاتی میکانزم اور تجزیہ پڑھاتی ہے۔",
      [["Enthalpy change is heat change at", "constant pressure", ["constant volume only", "zero mass", "zero moles always"]], ["A nucleophile is attracted to", "a positive centre", ["a negative centre only", "neutrons", "a noble gas always"]], ["Le Chatelier's principle predicts", "the shift of equilibrium", ["the colour of glass", "the mass of a catalyst only", "the name of a salt"]], ["A buffer resists change in", "pH", ["mass", "volume only", "colour only"]], ["The rate-determining step is the", "slowest step", ["fastest step", "first named chemical", "last product only"]], ["Benzene is", "aromatic", ["an alkane", "an alcohol", "a salt"]], ["Standard electrode potential compares", "the tendency to gain electrons", ["only colour", "only melting point", "only density"]], ["Infrared spectroscopy detects", "functional groups", ["only mass number", "only pH", "only density"]]]],
    ["al_bio", "science", "A Level Biology", "اے لیول حیاتیات", "🧫", "A Level Biology covers biological molecules, cells, genetic information, energy transfer, ecology, and later physiology, inheritance and gene technology.", "اے لیول حیاتیات حیاتی مالیکیول، خلیے، جینیاتی معلومات، توانائی کی منتقلی، ماحولیات اور بعد میں فعلیات، وراثت و جین ٹیکنالوجی پڑھاتی ہے۔",
      [["DNA replication is", "semi-conservative", ["conservative only", "dispersive only as the accepted model", "random without template"]], ["ATP is the", "immediate energy currency", ["a sugar store only", "a protein", "a lipid"]], ["Natural selection needs", "variation and differential survival", ["identical organisms only", "no inheritance", "no environment"]], ["A plasmid is used in", "genetic engineering", ["only digestion", "only photosynthesis", "only respiration"]], ["The resting potential of a neurone is about", "-70 mV", ["+70 mV", "0 mV", "-7 mV"]], ["Hardy-Weinberg assumes", "no selection, mutation, migration and random mating", ["strong selection", "small population always", "non-random mating"]], ["Stomata control", "gas exchange and water loss", ["only root growth", "only flower colour", "only seed number"]], ["mRNA carries the code from", "DNA to the ribosome", ["ribosome to DNA", "protein to DNA", "lipid to starch"]]]],
    ["al_cs", "computer", "A Level Computer Science", "اے لیول کمپیوٹر سائنس", "🖥️", "A Level Computer Science covers information representation, communication, hardware, processors, system software, security, algorithms, programming paradigms and databases.", "اے لیول کمپیوٹر سائنس معلومات کی نمائندگی، مواصلات، ہارڈویئر، پروسیسر، سسٹم سافٹ ویئر، سیکیورٹی، الگورتھم، پروگرامنگ اور ڈیٹا بیس پڑھاتی ہے۔",
      [["Big O describes", "algorithm efficiency", ["screen size", "CPU brand", "cable length"]], ["A stack is", "LIFO", ["FIFO", "random only", "sorted always"]], ["A queue is", "FIFO", ["LIFO", "random only", "hashed only"]], ["Normalisation reduces", "data redundancy", ["CPU speed", "screen brightness", "cable noise"]], ["TCP is", "connection-oriented", ["connectionless only", "a programming language", "a database"]], ["Recursion means a function", "calls itself", ["never returns", "has no parameters ever", "cannot stop"]], ["Public key cryptography uses", "a public and a private key", ["one shared password only", "no keys", "only hashing"]], ["An interrupt tells the CPU to", "pause and handle an event", ["shut down forever", "delete RAM", "format the disk"]]]],
  ]);

  addTrack("course", "courses", 15, [
    ["crs_c_basic", "code", "C Language Basics", "سی زبان کی بنیاد", "©️", "This free course starts C from zero: structure of a C program, variables, data types, input/output, operators, if/else and loops.", "یہ مفت کورس سی کو صفر سے شروع کرتا ہے: پروگرام کی ساخت، متغیرات، ڈیٹا ٹائپ، ان پٹ آؤٹ پٹ، آپریٹرز، if/else اور لوپس۔",
      [["A C program starts execution at", "main()", ["start()", "printf()", "include"]], ["printf is used to", "print output", ["take input", "compile", "link"]], ["scanf is used to", "read input", ["only print", "only comment", "only include"]], ["int stores a", "whole number", ["decimal only", "character only", "string only"]], ["A statement in C ends with", ";", [":", ",", "."]], ["== is used to", "compare", ["assign", "add", "loop"]], ["A for loop is used to", "repeat", ["declare only", "include only", "comment only"]], ["// starts a", "comment", ["string", "function", "header"]]]],
    ["crs_c_adv", "code", "C Language Advanced", "سی زبان اعلیٰ", "🧠", "Advanced C covers arrays, strings, functions, pointers, structures, file handling and simple memory ideas.", "اعلیٰ سی میں ارے، سٹرنگ، فنکشن، پوائنٹر، اسٹرکچر، فائل ہینڈلنگ اور میموری کے سادہ خیالات شامل ہیں۔",
      [["A pointer stores a", "memory address", ["only a value name", "a file name", "a comment"]], ["An array index starts at", "0", ["1", "-1", "2"]], ["strlen returns the", "length of a string", ["address only", "first character only", "file size"]], ["A function can", "return a value", ["never be called", "replace main always", "delete the OS"]], ["fopen is used to", "open a file", ["print only", "allocate only", "compare only"]], ["&x gives the", "address of x", ["value of x", "type of x", "size of x"]], ["A struct groups", "related variables", ["only functions", "only headers", "only comments"]], ["NULL means", "no valid address", ["zero as a number only always", "empty string only", "end of loop"]]]],
    ["crs_html", "web", "HTML Basics to Pages", "ایچ ٹی ایم ایل", "🌐", "HTML gives a page structure: headings, paragraphs, links, images, lists, tables and forms. Semantic tags such as header, main and footer make pages clearer.", "ایچ ٹی ایم ایل صفحے کی ساخت دیتا ہے: سرخیاں، پیراگراف، لنک، تصویریں، فہرستیں، جدول اور فارم۔ header، main اور footer جیسے سیمانٹک ٹیگ صفحہ واضح کرتے ہیں۔",
      [["HTML stands for", "HyperText Markup Language", ["High Tech Modern Language", "Home Tool Markup List", "Hyper Transfer Main Link"]], ["A link uses the tag", "a", ["p", "h1", "img"]], ["An image uses the tag", "img", ["a", "ul", "form"]], ["The main heading tag is", "h1", ["p", "br", "hr"]], ["A form can collect", "user input", ["only CSS", "only SQL", "only C code"]], ["<ul> creates a", "unordered list", ["table", "image", "heading"]], ["The title of a page is set in", "head", ["body only", "footer only", "img"]], ["Semantic HTML improves", "structure and accessibility", ["CPU speed", "battery only", "cable length"]]]],
    ["crs_css", "web", "CSS and Responsive Design", "سی ایس ایس", "🎨", "CSS styles HTML: colour, spacing, flexbox, grid and media queries for phones and desktops.", "سی ایس ایس ایچ ٹی ایم ایل کو سجاتا ہے: رنگ، فاصلہ، فلیکس باکس، گرڈ اور فون و ڈیسک ٹاپ کے میڈیا کوئریز۔",
      [["CSS stands for", "Cascading Style Sheets", ["Computer Style Syntax", "Creative Sheet System", "Coded Screen Style"]], ["color sets", "text colour", ["page width only", "font file only", "link URL"]], ["Flexbox is useful for", "one-dimensional layout", ["databases", "C pointers", "SQL joins"]], ["A media query helps", "responsive design", ["compile C", "open a database", "hash a password"]], ["margin is", "space outside the border", ["space inside the border", "text colour", "font name"]], ["padding is", "space inside the border", ["space outside the border", "link URL", "image alt"]], ["#id selects an element by", "id", ["class", "tag only", "attribute only"]], [".class selects elements by", "class", ["id", "tag only", "file name"]]]],
    ["crs_js", "web", "JavaScript Basics", "جاوا اسکرپٹ", "🟨", "JavaScript adds behaviour: variables, functions, DOM selection, events, arrays and simple fetch requests.", "جاوا اسکرپٹ رویہ شامل کرتی ہے: متغیرات، فنکشن، DOM انتخاب، ایونٹس، ارے اور سادہ fetch درخواستیں۔",
      [["let declares a", "block-scoped variable", ["CSS class", "HTML tag", "SQL table"]], ["document.querySelector selects", "the first matching element", ["all files", "the database", "the server"]], ["An event listener waits for", "a user or browser event", ["a C compiler", "a SQL join", "a CSS reset"]], ["=== compares", "value and type", ["only value", "only type", "only length"]], ["An array stores", "ordered values", ["only one number", "only CSS", "only HTML"]], ["JSON is used to", "exchange data", ["style a page", "draw a layout", "compile C"]], ["fetch is used to", "request data from a URL", ["style text", "create a table in HTML only", "declare a C pointer"]], ["console.log prints to the", "browser console", ["printer only", "database only", "CSS file"]]]],
    ["crs_frontend", "web", "Modern Frontend", "جدید فرنٹ اینڈ", "🧩", "Modern frontend combines HTML, CSS and JavaScript into components, state, routing, accessibility and performance.", "جدید فرنٹ اینڈ ایچ ٹی ایم ایل، سی ایس ایس اور جاوا اسکرپٹ کو اجزاء، اسٹیٹ، روٹنگ، رسائی اور کارکردگی میں جوڑتا ہے۔",
      [["A component is a", "reusable UI piece", ["a database table", "a C pointer", "a cloud bill"]], ["State is", "data that can change the UI", ["only CSS colour", "only a file name", "only a cable"]], ["Client-side routing changes", "the view without a full reload", ["the database engine", "the CPU brand", "the DNS root"]], ["alt text helps", "accessibility", ["SQL speed", "C compilation", "cloud billing"]], ["Lazy loading delays", "non-critical resources", ["all HTML forever", "the first heading", "the title"]], ["A SPA is a", "single-page application", ["SQL procedure", "C header", "cloud region"]], ["Semantic buttons should be", "real button elements", ["divs with no role", "images only", "plain text only"]], ["Lighthouse can audit", "performance and accessibility", ["only C syntax", "only SQL indexes", "only DNS"]]]],
    ["crs_backend", "web", "Backend Basics", "بیک اینڈ", "🛠️", "Backend code runs on a server. It handles HTTP requests, routes, validation, authentication ideas and JSON APIs.", "بیک اینڈ کوڈ سرور پر چلتا ہے۔ یہ HTTP درخواستیں، روٹس، توثیق، تصدیق کے خیالات اور JSON APIs سنبھالتا ہے۔",
      [["HTTP GET is used to", "read data", ["always delete data", "always create a table", "style a page"]], ["HTTP POST is often used to", "send new data", ["only read a page", "only style CSS", "only compile C"]], ["A REST API often returns", "JSON", ["only CSS", "only MP3", "only PNG"]], ["Status 404 means", "not found", ["success", "server created", "redirect only"]], ["Status 200 means", "OK", ["not found", "server error", "unauthorised"]], ["Authentication checks", "who the user is", ["page colour", "font size", "image width"]], ["A route maps a URL to", "server logic", ["a CSS class", "a C pointer", "a font"]], ["Validation checks", "input before saving", ["only the logo", "only the footer", "only the favicon"]]]],
    ["crs_db", "data", "Databases and SQL", "ڈیٹا بیس اور ایس کیو ایل", "🗄️", "A database stores organised data. SQL can create tables, insert rows, select, update and delete. Keys and joins connect tables.", "ڈیٹا بیس منظم ڈیٹا رکھتا ہے۔ ایس کیو ایل جدول بنا، قطاریں داخل، منتخب، اپ ڈیٹ اور حذف کر سکتا ہے۔ کلیدیں اور جوائن جدول جوڑتے ہیں۔",
      [["SQL stands for", "Structured Query Language", ["Simple Question List", "Server Queue Logic", "Style Query Layer"]], ["SELECT is used to", "read rows", ["delete a database always", "style a page", "compile C"]], ["INSERT adds", "new rows", ["a CSS class", "a C header", "a font"]], ["A primary key", "uniquely identifies a row", ["repeats always", "is always null", "is a CSS id only"]], ["A foreign key", "links to another table", ["stores CSS", "compiles C", "draws HTML"]], ["WHERE filters", "rows", ["columns only always", "databases only", "servers only"]], ["JOIN combines", "rows from tables", ["CSS files", "C functions", "HTML tags"]], ["UPDATE changes", "existing rows", ["the server OS", "the CSS reset", "the HTML doctype"]]]],
    ["crs_cloud", "cloud", "Cloud Services", "کلاؤڈ سروسز", "☁️", "Cloud computing provides servers, storage, databases and functions over the internet. Learn regions, scaling, object storage, and basic security.", "کلاؤڈ کمپیوٹنگ انٹرنیٹ پر سرور، اسٹوریج، ڈیٹا بیس اور فنکشن دیتی ہے۔ ریجن، اسکیلنگ، آبجیکٹ اسٹوریج اور بنیادی سیکیورٹی سیکھیں۔",
      [["Cloud storage keeps files on", "remote servers", ["only a USB always", "only RAM", "only a printer"]], ["Scaling means", "adding or reducing resources as demand changes", ["changing CSS", "renaming HTML", "deleting DNS"]], ["A region is a", "geographic cloud location", ["a CSS class", "a C function", "an HTML tag"]], ["Object storage is good for", "files such as images and backups", ["only CPU registers", "only C pointers", "only SQL indexes"]], ["IAM controls", "who can access cloud resources", ["page colour", "font size", "image alt"]], ["A CDN caches content", "closer to users", ["only on one laptop", "only in C source", "only in a local CSS file"]], ["Serverless functions run", "on demand without managing servers", ["only offline", "only in a browser tab", "only in a C compiler"]], ["Backups protect against", "data loss", ["slow CSS", "long HTML", "large fonts"]]]],
    ["crs_ai_basic", "ai", "AI Basics", "اے آئی کی بنیاد", "🤖", "Artificial intelligence lets computers perform tasks that usually need human judgement. Learn data, models, training, prompts, and responsible use.", "مصنوعی ذہانت کمپیوٹر کو وہ کام کرنے دیتی ہے جن میں عام طور پر انسانی فیصلہ چاہیے۔ ڈیٹا، ماڈل، تربیت، پرامپٹ اور ذمہ دار استعمال سیکھیں۔",
      [["AI stands for", "Artificial Intelligence", ["Automatic Internet", "Applied Input", "Advanced Interface"]], ["A model learns patterns from", "data", ["only CSS", "only cables", "only fonts"]], ["Training means", "adjusting a model using examples", ["painting a UI", "buying a laptop", "writing HTML only"]], ["A prompt is", "the instruction given to an AI system", ["a CSS reset", "a SQL index", "a C pointer"]], ["Bias can appear if training data is", "unbalanced or unfair", ["perfectly labelled always", "only numeric", "only small"]], ["AI should be used", "responsibly and with human review", ["without checking", "to replace all teachers always", "to share private data"]], ["Classification predicts a", "category", ["only a file name", "only a colour code", "only a URL"]], ["Machine learning is a", "part of AI", ["type of CSS", "type of HTML", "type of cable"]]]],
    ["crs_ai_adv", "ai", "AI Advanced", "اے آئی اعلیٰ", "🧠", "Advanced AI covers neural networks, supervised and unsupervised learning, evaluation, embeddings, retrieval, and safe deployment.", "اعلیٰ اے آئی نیورل نیٹ ورک، نگرانی شدہ و غیر نگرانی شدہ سیکھنا، جانچ، ایمبیڈنگ، بازیافت اور محفوظ تعیناتی پڑھاتی ہے۔",
      [["A neural network is made of", "layers of connected units", ["only HTML tags", "only SQL tables", "only CSS grids"]], ["Supervised learning uses", "labelled examples", ["no data", "only random noise", "only CSS"]], ["Unsupervised learning finds", "patterns without labels", ["only labelled answers", "only passwords", "only fonts"]], ["Overfitting means the model", "memorises training data and fails on new data", ["always generalises", "never trains", "needs no data"]], ["An embedding represents text as", "a vector of numbers", ["an HTML page", "a CSS file", "a C header"]], ["Retrieval-augmented generation looks up", "documents before answering", ["only CSS", "only fonts", "only cables"]], ["Accuracy alone can mislead if", "classes are imbalanced", ["data is perfect", "the model is unused", "the prompt is empty"]], ["A safe AI app should", "log, review and protect private data", ["publish secrets", "skip testing", "ignore errors"]]]],
  ]);

  TOPICS.forEach((item, i) => {
    item.tint = TINTS[i % TINTS.length];
    item.cls = item.classId;
  });

  const byId = Object.fromEntries(TOPICS.map((item) => [item.id, item]));

  function remember(item) {
    const index = TOPICS.findIndex((row) => row.id === item.id);
    if (index >= 0) TOPICS[index] = item;
    else TOPICS.push(item);
    byId[item.id] = item;
  }

  window.NanheCatalog = {
    topics: TOPICS,
    question: Q,
    teachStep: step,
    has(id) {
      return Boolean(byId[id]);
    },
    game(id) {
      return byId[id] || null;
    },
    registerMany(items) {
      (items || []).forEach((item) => {
        if (item && item.id) remember(item);
      });
    },
    clearCustom() {
      for (let i = TOPICS.length - 1; i >= 0; i -= 1) {
        if (TOPICS[i].track === "custom") {
          delete byId[TOPICS[i].id];
          TOPICS.splice(i, 1);
        }
      }
    },
    gamesFor(track, classId) {
      return TOPICS.filter((item) => item.track === track && (!classId || item.classId === classId || item.track === "course" || item.track === "olevel" || item.track === "alevel"));
    },
    schoolGames(classId) {
      return TOPICS.filter((item) => item.track === "school" && item.classId === classId);
    },
    customGames(classId) {
      return TOPICS.filter((item) => item.track === "custom" && item.classId === classId);
    },
    trackGames(track) {
      return TOPICS.filter((item) => item.track === track);
    },
    search(query) {
      const q = String(query || "").trim().toLowerCase();
      if (!q) return [];
      return TOPICS.filter((item) =>
        [item.en, item.ur, item.id, item.classId, item.track, item.group].join(" ").toLowerCase().includes(q)
      );
    },
    questions(id, rounds) {
      const item = byId[id];
      if (!item) return [];
      return shuffle(item.quiz).slice(0, Math.min(rounds || 8, item.quiz.length));
    },
    lesson(id) {
      const item = byId[id];
      if (!item) return null;
      return {
        titleEn: item.en,
        titleUr: item.ur,
        steps: item.teach.map((row) => step(item.emoji, row[0], row[1], row[2], row[3], row[4], row[5])),
      };
    },
  };
})();
