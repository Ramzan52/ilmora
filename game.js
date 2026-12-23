(() => {
  const STORE_KEY = "nanhe-sitare-v1";
  const ACCOUNTS_KEY = "nanhe-sitare-accounts-v1";
  const SESSION_KEY = "nanhe-sitare-session-v1";
  const PROFILES_KEY = "nanhe-sitare-profiles-v1";
  const ACTIVE_KEY = "nanhe-sitare-active-profile-v1";
  const CUSTOM_KEY = "nanhe-sitare-custom-classes-v1";

  const CLASSES = [
    { id: "playgroup", ur: "پلے گروپ", en: "Playgroup", age: "3–4 years", emoji: "🧸", rounds: 5 },
    { id: "nursery", ur: "نرسری", en: "Nursery", age: "4–5 years", emoji: "🌱", rounds: 6 },
    { id: "kg", ur: "کے جی", en: "KG", age: "5–6 years", emoji: "🌼", rounds: 7 },
    { id: "class1", ur: "جماعت اول", en: "Class 1", age: "6–7 years", emoji: "📘", rounds: 8 },
    { id: "class2", ur: "جماعت دوم", en: "Class 2", age: "7–8 years", emoji: "📗", rounds: 8 },
    { id: "class3", ur: "جماعت سوم", en: "Class 3", age: "8–9 years", emoji: "📙", rounds: 9 },
    { id: "class4", ur: "جماعت چہارم", en: "Class 4", age: "9–10 years", emoji: "📕", rounds: 10 },
    { id: "class5", ur: "جماعت پنجم", en: "Class 5", age: "10–11 years", emoji: "📓", rounds: 10 },
    { id: "class6", ur: "جماعت ششم", en: "Class 6", age: "11–12 years", emoji: "📒", rounds: 8 },
    { id: "class7", ur: "جماعت ہفتم", en: "Class 7", age: "12–13 years", emoji: "📔", rounds: 8 },
    { id: "class8", ur: "جماعت ہشتم", en: "Class 8", age: "13–14 years", emoji: "📚", rounds: 8 },
    { id: "class9", ur: "جماعت نہم", en: "Class 9", age: "14–15 years", emoji: "🎓", rounds: 8 },
    { id: "class10", ur: "جماعت دہم", en: "Class 10", age: "15–16 years", emoji: "🏅", rounds: 8 },
  ];

  const GAMES = [
    { id: "colors", ur: "رنگ", en: "Colors", emoji: "🎨", min: 0, tint: "#ffe0ea", group: "first" },
    { id: "shapes", ur: "شکلیں", en: "Shapes", emoji: "⭐", min: 0, tint: "#fff1c9", group: "first" },
    { id: "count", ur: "گنتی", en: "Counting", emoji: "🔢", min: 0, tint: "#d9f3ff", group: "math" },
    { id: "animals", ur: "جانور", en: "Animals", emoji: "🐐", min: 0, tint: "#e4f8d8", group: "first" },
    { id: "body", ur: "جسم", en: "My Body", emoji: "👀", min: 0, tint: "#ffe8d6", group: "first" },
    { id: "weather", ur: "موسم", en: "Weather", emoji: "⛅", min: 0, tint: "#d9f0ff", group: "first" },
    { id: "family", ur: "میرا خاندان", en: "My Family", emoji: "👨‍👩‍👧", min: 0, tint: "#ffe8f2", group: "first" },
    { id: "habits", ur: "اچھی عادتیں", en: "Good Habits", emoji: "🪥", min: 0, tint: "#e8f8ef", group: "first" },
    { id: "feelings", ur: "جذبات", en: "Feelings", emoji: "😊", min: 0, tint: "#fff0d6", group: "first" },
    { id: "clothes", ur: "کپڑے", en: "Clothes", emoji: "👕", min: 0, tint: "#e4f0ff", group: "first" },
    { id: "opposites", ur: "الٹ الفاظ", en: "Opposites", emoji: "🔄", min: 0, tint: "#f3e8ff", group: "lang" },
    { id: "match", ur: "جوڑی ملاؤ", en: "Match", emoji: "🃏", min: 0, tint: "#efe4ff", group: "play" },
    { id: "fruits", ur: "پھل", en: "Fruits", emoji: "🥭", min: 1, tint: "#ffe3c4", group: "first" },
    { id: "veggies", ur: "سبزیاں", en: "Vegetables", emoji: "🥕", min: 1, tint: "#e7f8d8", group: "first" },
    { id: "vehicles", ur: "سواریاں", en: "Vehicles", emoji: "🚌", min: 1, tint: "#d9f3ff", group: "first" },
    { id: "helpers", ur: "مددگار", en: "Helpers", emoji: "👩‍⚕️", min: 1, tint: "#ffe8f2", group: "first" },
    { id: "meals", ur: "کھانا", en: "Meals", emoji: "🍽️", min: 1, tint: "#ffe3c4", group: "first" },
    { id: "abc", ur: "اے بی سی", en: "ABC", emoji: "🔤", min: 1, tint: "#dcecff", group: "lang" },
    { id: "urdu", ur: "حروف تہجی", en: "Urdu Letters", emoji: "ا", min: 1, tint: "#e7f8ea", group: "lang" },
    { id: "urdunum", ur: "اردو گنتی", en: "Urdu Numbers", emoji: "۱۲۳", min: 1, tint: "#fff4d6", group: "math" },
    { id: "days", ur: "دن", en: "Days", emoji: "📅", min: 2, tint: "#efe4ff", group: "lang" },
    { id: "months", ur: "مہینے", en: "Months", emoji: "🗓️", min: 2, tint: "#e4f0ff", group: "lang" },
    { id: "seasons", ur: "موسم کے حصے", en: "Seasons", emoji: "🍂", min: 2, tint: "#fff1c9", group: "lang" },
    { id: "daytime", ur: "دن کے اوقات", en: "Time of Day", emoji: "🌅", min: 2, tint: "#ffe8d6", group: "lang" },
    { id: "pakistan", ur: "میرا پاکستان", en: "My Pakistan", emoji: "🇵🇰", min: 2, tint: "#d8f5e3", group: "lang" },
    { id: "math", ur: "آسان جمع", en: "Easy Add", emoji: "➕", min: 2, tint: "#fff0c2", group: "math" },
    { id: "moreless", ur: "زیادہ یا کم", en: "More or Less", emoji: "⚖️", min: 2, tint: "#d9f3ff", group: "math" },
    { id: "subtract", ur: "آسان تفریق", en: "Easy Subtract", emoji: "➖", min: 3, tint: "#ffe8d6", group: "math" },
    { id: "clock", ur: "گھڑی", en: "Clock", emoji: "🕒", min: 3, tint: "#fff4d6", group: "math" },
    { id: "words", ur: "آسان الفاظ", en: "Easy Words", emoji: "📖", min: 3, tint: "#fde2ef", group: "lang" },
    { id: "islam", ur: "اسلامیات", en: "Islamiat", emoji: "🕌", min: 0, tint: "#d9f5ea", group: "islam" },
    { id: "dua", ur: "دعائیں", en: "Duas", emoji: "🤲", min: 0, tint: "#fff4d6", group: "islam" },
    { id: "stories", ur: "اسلامی کہانیاں", en: "Islamic Stories", emoji: "📚", min: 0, tint: "#e4f0ff", group: "islam" },
    { id: "poems", ur: "نظمیں", en: "Poems", emoji: "🎵", min: 0, tint: "#fde8f3", group: "songs" },
    { id: "hijri", ur: "اسلامی مہینے", en: "Islamic Months", emoji: "🌙", min: 2, tint: "#e4f0ff", group: "islam" },
    { id: "roza", ur: "روزے کی دعا", en: "Roza Duas", emoji: "🌙", min: 2, tint: "#fff4d6", group: "islam" },
    { id: "namaz", ur: "نماز سیکھیں", en: "Learn Namaz", emoji: "🕌", min: 2, tint: "#d9f5ea", group: "islam" },
    { id: "place", ur: "مقامی قیمت", en: "Place Value", emoji: "🔟", min: 4, tint: "#fff0c2", group: "math" },
    { id: "multiply", ur: "ضرب", en: "Multiply", emoji: "✖️", min: 4, tint: "#ffe8d6", group: "math" },
    { id: "money", ur: "روپے پیسے", en: "Money", emoji: "💵", min: 4, tint: "#e8f8ef", group: "math" },
    { id: "nouns", ur: "Nouns", en: "Nouns", emoji: "🏷️", min: 4, tint: "#dcecff", group: "english" },
    { id: "verbs", ur: "Verbs", en: "Verbs", emoji: "🏃", min: 4, tint: "#e4f0ff", group: "english" },
    { id: "plural", ur: "One and Many", en: "Singular Plural", emoji: "🍎", min: 4, tint: "#ffe3c4", group: "english" },
    { id: "gender", ur: "مذکر مونث", en: "Gender", emoji: "👦", min: 4, tint: "#e7f8ea", group: "urdu" },
    { id: "jama", ur: "واحد جمع", en: "Singular Plural", emoji: "📚", min: 4, tint: "#e7f8ea", group: "urdu" },
    { id: "living", ur: "جاندار بے جان", en: "Living Things", emoji: "🌱", min: 4, tint: "#e4f8d8", group: "gk" },
    { id: "plants", ur: "پودے", en: "Plants", emoji: "🌿", min: 4, tint: "#d8f5e3", group: "gk" },
    { id: "safety", ur: "حفاظت", en: "Safety", emoji: "🚦", min: 4, tint: "#ffe0ea", group: "gk" },
    { id: "divide", ur: "تقسیم", en: "Divide", emoji: "➗", min: 5, tint: "#d9f3ff", group: "math" },
    { id: "fractions", ur: "کسر", en: "Fractions", emoji: "🍕", min: 5, tint: "#fff1c9", group: "math" },
    { id: "adjectives", ur: "Adjectives", en: "Adjectives", emoji: "✨", min: 5, tint: "#f3e8ff", group: "english" },
    { id: "tenses", ur: "Tenses", en: "Tenses", emoji: "⏳", min: 5, tint: "#dcecff", group: "english" },
    { id: "urduverbs", ur: "اسم فعل صفت", en: "Urdu Grammar", emoji: "✍️", min: 5, tint: "#e7f8ea", group: "urdu" },
    { id: "matter", ur: "مادہ", en: "Matter", emoji: "💧", min: 5, tint: "#d9f0ff", group: "gk" },
    { id: "earth", ur: "زمین اور خلا", en: "Earth and Space", emoji: "🌍", min: 5, tint: "#e4f0ff", group: "gk" },
    { id: "decimals", ur: "اعشاریہ", en: "Decimals", emoji: "۰.۵", min: 6, tint: "#fff0c2", group: "math" },
    { id: "geometry", ur: "جیومیٹری", en: "Geometry", emoji: "📐", min: 6, tint: "#efe4ff", group: "math" },
    { id: "science", ur: "سائنس", en: "Science", emoji: "🔬", min: 6, tint: "#d9f5ea", group: "science" },
    { id: "social", ur: "معاشرتی علوم", en: "Social Studies", emoji: "🗺️", min: 6, tint: "#d8f5e3", group: "social" },
    { id: "percent", ur: "فیصد", en: "Percentages", emoji: "%", min: 7, tint: "#ffe8d6", group: "math" },
    { id: "factors", ur: "عاد اور اضعاف", en: "Factors", emoji: "🔢", min: 7, tint: "#fff4d6", group: "math" },
    { id: "articles", ur: "A An The", en: "Articles", emoji: "🅰️", min: 4, tint: "#dcecff", group: "english" },
    { id: "pronouns", ur: "Pronouns", en: "Pronouns", emoji: "👤", min: 4, tint: "#e4f0ff", group: "english" },
    { id: "evenodd", ur: "جفت طاق", en: "Even and Odd", emoji: "2️⃣", min: 4, tint: "#fff0c2", group: "math" },
    { id: "measure", ur: "پیمائش", en: "Measurement", emoji: "📏", min: 4, tint: "#d9f3ff", group: "math" },
    { id: "health", ur: "صحت", en: "Health", emoji: "🥗", min: 4, tint: "#e8f8ef", group: "gk" },
    { id: "wudu", ur: "وضو سیکھیں", en: "Learn Wudu", emoji: "💧", min: 4, tint: "#d9f5ea", group: "islam" },
    { id: "prepositions", ur: "Prepositions", en: "Prepositions", emoji: "📍", min: 5, tint: "#f3e8ff", group: "english" },
    { id: "punctuation", ur: "Punctuation", en: "Punctuation", emoji: "❗", min: 5, tint: "#dcecff", group: "english" },
    { id: "jumlay", ur: "جملے", en: "Sentences", emoji: "📝", min: 5, tint: "#e7f8ea", group: "urdu" },
    { id: "habitats", ur: "جانوروں کے گھر", en: "Animal Homes", emoji: "🏡", min: 5, tint: "#e4f8d8", group: "gk" },
    { id: "synonyms", ur: "Synonyms", en: "Synonyms", emoji: "🔁", min: 6, tint: "#f3e8ff", group: "english" },
    { id: "watercycle", ur: "پانی کا چکر", en: "Water Cycle", emoji: "🌧️", min: 6, tint: "#d9f0ff", group: "science" },
    { id: "mutradif", ur: "مترادف", en: "Urdu Synonyms", emoji: "🔤", min: 7, tint: "#e7f8ea", group: "urdu" },
    { id: "antonyms", ur: "Antonyms", en: "Antonyms", emoji: "↔️", min: 6, tint: "#efe4ff", group: "english" },
    { id: "mutazad", ur: "متضاد", en: "Urdu Antonyms", emoji: "🔄", min: 7, tint: "#e7f8ea", group: "urdu" },
  ];

  const GAME_GROUPS = [
    { id: "first", ur: "پہلا قدم", en: "First steps" },
    { id: "lang", ur: "زبان", en: "Language" },
    { id: "english", ur: "انگریزی", en: "English" },
    { id: "urdu", ur: "اردو", en: "Urdu" },
    { id: "math", ur: "حساب", en: "Math" },
    { id: "gk", ur: "معلومات عامہ", en: "General Knowledge" },
    { id: "science", ur: "سائنس", en: "Science" },
    { id: "social", ur: "معاشرتی علوم", en: "Social Studies" },
    { id: "islam", ur: "اسلامیات", en: "Islamic" },
    { id: "songs", ur: "نظمیں اور گیت", en: "Poems and songs" },
    { id: "play", ur: "کھیل", en: "Play" },
    { id: "computer", ur: "کمپیوٹر", en: "Computer" },
    { id: "code", ur: "پروگرامنگ", en: "Programming" },
    { id: "web", ur: "ویب", en: "Web" },
    { id: "data", ur: "ڈیٹا", en: "Data" },
    { id: "cloud", ur: "کلاؤڈ", en: "Cloud" },
    { id: "ai", ur: "اے آئی", en: "AI" },
    { id: "custom", ur: "آپ کی جماعت", en: "Your class" },
  ];

  const COLORS = [
    { id: "red", ur: "لال", en: "Red", hex: "#e74c3c" },
    { id: "blue", ur: "نیلا", en: "Blue", hex: "#2e86de" },
    { id: "green", ur: "سبز", en: "Green", hex: "#27ae60" },
    { id: "yellow", ur: "پیلا", en: "Yellow", hex: "#f1c40f" },
    { id: "orange", ur: "نارنجی", en: "Orange", hex: "#e67e22" },
    { id: "pink", ur: "گلابی", en: "Pink", hex: "#fd79a8" },
    { id: "purple", ur: "جامنی", en: "Purple", hex: "#8e44ad" },
    { id: "brown", ur: "بھورا", en: "Brown", hex: "#8d6e63" },
    { id: "black", ur: "کالا", en: "Black", hex: "#2d3436" },
    { id: "white", ur: "سفید", en: "White", hex: "#f5f6fa" },
  ];

  const SHAPES = [
    { id: "circle", ur: "دائرہ", en: "Circle" },
    { id: "square", ur: "مربع", en: "Square" },
    { id: "triangle", ur: "مثلث", en: "Triangle" },
    { id: "star", ur: "ستارہ", en: "Star" },
    { id: "heart", ur: "دل", en: "Heart" },
    { id: "rectangle", ur: "مستطیل", en: "Rectangle" },
  ];

  const ANIMALS = [
    { id: "goat", ur: "بکری", en: "Goat", emoji: "🐐" },
    { id: "cow", ur: "گائے", en: "Cow", emoji: "🐄" },
    { id: "cat", ur: "بلی", en: "Cat", emoji: "🐱" },
    { id: "hen", ur: "مرغی", en: "Hen", emoji: "🐔" },
    { id: "fish", ur: "مچھلی", en: "Fish", emoji: "🐟" },
    { id: "parrot", ur: "طوطا", en: "Parrot", emoji: "🦜" },
    { id: "camel", ur: "اونٹ", en: "Camel", emoji: "🐫" },
    { id: "lion", ur: "شیر", en: "Lion", emoji: "🦁" },
    { id: "elephant", ur: "ہاتھی", en: "Elephant", emoji: "🐘" },
    { id: "monkey", ur: "بندر", en: "Monkey", emoji: "🐵" },
    { id: "peacock", ur: "مور", en: "Peacock", emoji: "🦚" },
    { id: "rabbit", ur: "خرگوش", en: "Rabbit", emoji: "🐰" },
  ];

  const FRUITS = [
    { id: "mango", ur: "آم", en: "Mango", emoji: "🥭" },
    { id: "banana", ur: "کیلا", en: "Banana", emoji: "🍌" },
    { id: "apple", ur: "سیب", en: "Apple", emoji: "🍎" },
    { id: "grapes", ur: "انگور", en: "Grapes", emoji: "🍇" },
    { id: "melon", ur: "تربوز", en: "Watermelon", emoji: "🍉" },
    { id: "orange", ur: "مالٹا", en: "Orange", emoji: "🍊" },
    { id: "guava", ur: "امرود", en: "Guava", emoji: "🍐" },
    { id: "pomegranate", ur: "انار", en: "Pomegranate", emoji: "❤️" },
    { id: "strawberry", ur: "اسٹرابیری", en: "Strawberry", emoji: "🍓" },
    { id: "peach", ur: "آڑو", en: "Peach", emoji: "🍑" },
  ];

  const BODY = [
    { id: "eye", ur: "آنکھ", en: "Eye", emoji: "👁️" },
    { id: "nose", ur: "ناک", en: "Nose", emoji: "👃" },
    { id: "ear", ur: "کان", en: "Ear", emoji: "👂" },
    { id: "mouth", ur: "منہ", en: "Mouth", emoji: "👄" },
    { id: "hand", ur: "ہاتھ", en: "Hand", emoji: "✋" },
    { id: "foot", ur: "پاؤں", en: "Foot", emoji: "🦶" },
    { id: "hair", ur: "بال", en: "Hair", emoji: "💇" },
    { id: "teeth", ur: "دانت", en: "Teeth", emoji: "🦷" },
    { id: "tongue", ur: "زبان", en: "Tongue", emoji: "👅" },
    { id: "arm", ur: "بازو", en: "Arm", emoji: "💪" },
  ];

  const URDU_LETTERS = [
    { letter: "ا", ur: "الف", word: "انار", emoji: "🫐" },
    { letter: "ب", ur: "بے", word: "بکری", emoji: "🐐" },
    { letter: "پ", ur: "پے", word: "پتنگ", emoji: "🪁" },
    { letter: "ت", ur: "تے", word: "تتلی", emoji: "🦋" },
    { letter: "ٹ", ur: "ٹے", word: "ٹماٹر", emoji: "🍅" },
    { letter: "ج", ur: "جیم", word: "جہاز", emoji: "✈️" },
    { letter: "چ", ur: "چے", word: "چاند", emoji: "🌙" },
    { letter: "ح", ur: "ہے", word: "حلوا", emoji: "🍮" },
    { letter: "خ", ur: "خے", word: "خرگوش", emoji: "🐰" },
    { letter: "د", ur: "دال", word: "درخت", emoji: "🌳" },
    { letter: "ڈ", ur: "ڈال", word: "ڈبہ", emoji: "📦" },
    { letter: "ر", ur: "رے", word: "روٹی", emoji: "🫓" },
    { letter: "ز", ur: "زے", word: "زیبرا", emoji: "🦓" },
    { letter: "س", ur: "سین", word: "سیب", emoji: "🍎" },
    { letter: "ش", ur: "شین", word: "شیر", emoji: "🦁" },
    { letter: "ص", ur: "صاد", word: "صابن", emoji: "🧼" },
    { letter: "ط", ur: "طوئے", word: "طوطا", emoji: "🦜" },
    { letter: "ع", ur: "عین", word: "عینک", emoji: "👓" },
    { letter: "غ", ur: "غین", word: "غبارہ", emoji: "🎈" },
    { letter: "ف", ur: "فے", word: "فالسہ", emoji: "🍇" },
    { letter: "ق", ur: "قاف", word: "قلم", emoji: "🖊️" },
    { letter: "ک", ur: "کاف", word: "کتاب", emoji: "📖" },
    { letter: "گ", ur: "گاف", word: "گائے", emoji: "🐄" },
    { letter: "ل", ur: "لام", word: "لڑکا", emoji: "👦" },
    { letter: "م", ur: "میم", word: "مچھلی", emoji: "🐟" },
    { letter: "ن", ur: "نون", word: "ناک", emoji: "👃" },
    { letter: "و", ur: "واؤ", word: "ورق", emoji: "📄" },
    { letter: "ہ", ur: "ہے", word: "ہاتھی", emoji: "🐘" },
    { letter: "ی", ur: "یے", word: "یاسمین", emoji: "🌼" },
  ];

  const ABC = [
    { letter: "A", word: "Apple", emoji: "🍎" },
    { letter: "B", word: "Ball", emoji: "⚽" },
    { letter: "C", word: "Cat", emoji: "🐱" },
    { letter: "D", word: "Dog", emoji: "🐶" },
    { letter: "E", word: "Elephant", emoji: "🐘" },
    { letter: "F", word: "Fish", emoji: "🐟" },
    { letter: "G", word: "Goat", emoji: "🐐" },
    { letter: "H", word: "Hen", emoji: "🐔" },
    { letter: "I", word: "Ice cream", emoji: "🍦" },
    { letter: "J", word: "Juice", emoji: "🧃" },
    { letter: "K", word: "Kite", emoji: "🪁" },
    { letter: "L", word: "Lion", emoji: "🦁" },
    { letter: "M", word: "Mango", emoji: "🥭" },
    { letter: "N", word: "Nose", emoji: "👃" },
    { letter: "O", word: "Orange", emoji: "🍊" },
    { letter: "P", word: "Parrot", emoji: "🦜" },
    { letter: "Q", word: "Queen", emoji: "👑" },
    { letter: "R", word: "Rabbit", emoji: "🐰" },
    { letter: "S", word: "Sun", emoji: "☀️" },
    { letter: "T", word: "Tree", emoji: "🌳" },
    { letter: "U", word: "Umbrella", emoji: "☂️" },
    { letter: "V", word: "Van", emoji: "🚐" },
    { letter: "W", word: "Watch", emoji: "⌚" },
    { letter: "X", word: "Xylophone", emoji: "🎹" },
    { letter: "Y", word: "Yoyo", emoji: "🪀" },
    { letter: "Z", word: "Zebra", emoji: "🦓" },
  ];

  const WORDS = [
    { ur: "آم", en: "Mango", emoji: "🥭" },
    { ur: "گائے", en: "Cow", emoji: "🐄" },
    { ur: "کتاب", en: "Book", emoji: "📖" },
    { ur: "پانی", en: "Water", emoji: "💧" },
    { ur: "گھر", en: "Home", emoji: "🏠" },
    { ur: "چاند", en: "Moon", emoji: "🌙" },
    { ur: "پھول", en: "Flower", emoji: "🌸" },
    { ur: "روٹی", en: "Bread", emoji: "🫓" },
  ];

  const WEATHER = [
    { id: "sunny", ur: "دھوپ", en: "Sunny", emoji: "☀️" },
    { id: "rainy", ur: "بارش", en: "Rainy", emoji: "🌧️" },
    { id: "cloudy", ur: "بادل", en: "Cloudy", emoji: "☁️" },
    { id: "windy", ur: "ہوا", en: "Windy", emoji: "💨" },
    { id: "cold", ur: "سردی", en: "Cold", emoji: "❄️" },
    { id: "hot", ur: "گرمی", en: "Hot", emoji: "🥵" },
  ];

  const FAMILY = [
    { id: "ammi", ur: "امی", en: "Mother", emoji: "👩" },
    { id: "abbu", ur: "ابو", en: "Father", emoji: "👨" },
    { id: "bhai", ur: "بھائی", en: "Brother", emoji: "👦" },
    { id: "behan", ur: "بہن", en: "Sister", emoji: "👧" },
    { id: "dada", ur: "دادا", en: "Grandfather", emoji: "👴" },
    { id: "dadi", ur: "دادی", en: "Grandmother", emoji: "👵" },
    { id: "baby", ur: "ننھا بچہ", en: "Baby", emoji: "👶" },
  ];

  const HABITS = [
    { id: "hands", ur: "ہاتھ دھونا", en: "Wash hands", emoji: "🧼" },
    { id: "teeth", ur: "دانت صاف کرنا", en: "Brush teeth", emoji: "🪥" },
    { id: "sleep", ur: "جلدی سونا", en: "Sleep early", emoji: "😴" },
    { id: "please", ur: "شکریہ کہنا", en: "Say thank you", emoji: "🙏" },
    { id: "share", ur: "بانٹ کر کھیلنا", en: "Share toys", emoji: "🧸" },
    { id: "water", ur: "پانی پینا", en: "Drink water", emoji: "💧" },
    { id: "clean", ur: "کھلونے سمیٹنا", en: "Tidy toys", emoji: "🧹" },
  ];

  const VEGGIES = [
    { id: "carrot", ur: "گاجر", en: "Carrot", emoji: "🥕" },
    { id: "potato", ur: "آلو", en: "Potato", emoji: "🥔" },
    { id: "tomato", ur: "ٹماٹر", en: "Tomato", emoji: "🍅" },
    { id: "onion", ur: "پیاز", en: "Onion", emoji: "🧅" },
    { id: "corn", ur: "مکئی", en: "Corn", emoji: "🌽" },
    { id: "peas", ur: "مٹر", en: "Peas", emoji: "🟢" },
    { id: "cucumber", ur: "کھیرا", en: "Cucumber", emoji: "🥒" },
    { id: "chili", ur: "مرچ", en: "Chili", emoji: "🌶️" },
  ];

  const DAYS = [
    { id: "mon", ur: "پیر", en: "Monday", emoji: "1️⃣" },
    { id: "tue", ur: "منگل", en: "Tuesday", emoji: "2️⃣" },
    { id: "wed", ur: "بدھ", en: "Wednesday", emoji: "3️⃣" },
    { id: "thu", ur: "جمعرات", en: "Thursday", emoji: "4️⃣" },
    { id: "fri", ur: "جمعہ", en: "Friday", emoji: "🕌" },
    { id: "sat", ur: "ہفتہ", en: "Saturday", emoji: "6️⃣" },
    { id: "sun", ur: "اتوار", en: "Sunday", emoji: "7️⃣" },
  ];

  const FEELINGS = [
    { id: "happy", ur: "خوش", en: "Happy", emoji: "😊" },
    { id: "sad", ur: "اداس", en: "Sad", emoji: "😢" },
    { id: "angry", ur: "غصہ", en: "Angry", emoji: "😠" },
    { id: "scared", ur: "ڈرا ہوا", en: "Scared", emoji: "😨" },
    { id: "tired", ur: "تھکا ہوا", en: "Tired", emoji: "😴" },
    { id: "surprised", ur: "حیران", en: "Surprised", emoji: "😲" },
    { id: "shy", ur: "شرمیلا", en: "Shy", emoji: "☺️" },
  ];

  const CLOTHES = [
    { id: "shirt", ur: "قمیض", en: "Shirt", emoji: "👕" },
    { id: "pants", ur: "پتلون", en: "Pants", emoji: "👖" },
    { id: "shoes", ur: "جوتے", en: "Shoes", emoji: "👟" },
    { id: "cap", ur: "ٹوپی", en: "Cap", emoji: "🧢" },
    { id: "socks", ur: "جرابیں", en: "Socks", emoji: "🧦" },
    { id: "dress", ur: "فراک", en: "Dress", emoji: "👗" },
    { id: "sweater", ur: "سویٹر", en: "Sweater", emoji: "🧥" },
    { id: "scarf", ur: "مفلر", en: "Scarf", emoji: "🧣" },
  ];

  const OPPOSITES = [
    { id: "big", ur: "بڑا", en: "Big", emoji: "🐘", opposite: "small" },
    { id: "small", ur: "چھوٹا", en: "Small", emoji: "🐜", opposite: "big" },
    { id: "tall", ur: "لمبا", en: "Tall", emoji: "🌴", opposite: "short" },
    { id: "short", ur: "چھوٹا قد", en: "Short", emoji: "🌱", opposite: "tall" },
    { id: "hot", ur: "گرم", en: "Hot", emoji: "🔥", opposite: "cold" },
    { id: "cold", ur: "ٹھنڈا", en: "Cold", emoji: "🧊", opposite: "hot" },
    { id: "open", ur: "کھلا", en: "Open", emoji: "📂", opposite: "closed" },
    { id: "closed", ur: "بند", en: "Closed", emoji: "📁", opposite: "open" },
    { id: "up", ur: "اوپر", en: "Up", emoji: "⬆️", opposite: "down" },
    { id: "down", ur: "نیچے", en: "Down", emoji: "⬇️", opposite: "up" },
    { id: "fast", ur: "تیز", en: "Fast", emoji: "🐇", opposite: "slow" },
    { id: "slow", ur: "آہستہ", en: "Slow", emoji: "🐢", opposite: "fast" },
    { id: "full", ur: "بھرا", en: "Full", emoji: "🥛", opposite: "empty" },
    { id: "empty", ur: "خالی", en: "Empty", emoji: "🫙", opposite: "full" },
  ];

  const VEHICLES = [
    { id: "car", ur: "گاڑی", en: "Car", emoji: "🚗" },
    { id: "bus", ur: "بس", en: "Bus", emoji: "🚌" },
    { id: "bike", ur: "سائیکل", en: "Bicycle", emoji: "🚲" },
    { id: "moto", ur: "موٹر سائیکل", en: "Motorbike", emoji: "🏍️" },
    { id: "train", ur: "ریل", en: "Train", emoji: "🚆" },
    { id: "plane", ur: "ہوائی جہاز", en: "Aeroplane", emoji: "✈️" },
    { id: "boat", ur: "کشتی", en: "Boat", emoji: "⛵" },
    { id: "rickshaw", ur: "رکشا", en: "Rickshaw", emoji: "🛺" },
    { id: "tractor", ur: "ٹریکٹر", en: "Tractor", emoji: "🚜" },
  ];

  const HELPERS = [
    { id: "doctor", ur: "ڈاکٹر", en: "Doctor", emoji: "👩‍⚕️" },
    { id: "teacher", ur: "استاد", en: "Teacher", emoji: "👩‍🏫" },
    { id: "farmer", ur: "کسان", en: "Farmer", emoji: "👨‍🌾" },
    { id: "police", ur: "پولیس", en: "Police", emoji: "👮" },
    { id: "fire", ur: "فائر بریگیڈ", en: "Firefighter", emoji: "👨‍🚒" },
    { id: "driver", ur: "ڈرائیور", en: "Driver", emoji: "🚌" },
    { id: "nurse", ur: "نرس", en: "Nurse", emoji: "🧑‍⚕️" },
  ];

  const MEALS = [
    { id: "breakfast", ur: "ناشتہ", en: "Breakfast", emoji: "🍳" },
    { id: "lunch", ur: "دوپہر کا کھانا", en: "Lunch", emoji: "🍛" },
    { id: "dinner", ur: "رات کا کھانا", en: "Dinner", emoji: "🍲" },
    { id: "milk", ur: "دودھ", en: "Milk", emoji: "🥛" },
    { id: "roti", ur: "روٹی", en: "Roti", emoji: "🫓" },
    { id: "rice", ur: "چاول", en: "Rice", emoji: "🍚" },
    { id: "egg", ur: "انڈا", en: "Egg", emoji: "🥚" },
    { id: "fruitmeal", ur: "پھل", en: "Fruit", emoji: "🍎" },
  ];

  const MONTHS = [
    { id: "jan", ur: "جنوری", en: "January" },
    { id: "feb", ur: "فروری", en: "February" },
    { id: "mar", ur: "مارچ", en: "March" },
    { id: "apr", ur: "اپریل", en: "April" },
    { id: "may", ur: "مئی", en: "May" },
    { id: "jun", ur: "جون", en: "June" },
    { id: "jul", ur: "جولائی", en: "July" },
    { id: "aug", ur: "اگست", en: "August" },
    { id: "sep", ur: "ستمبر", en: "September" },
    { id: "oct", ur: "اکتوبر", en: "October" },
    { id: "nov", ur: "نومبر", en: "November" },
    { id: "dec", ur: "دسمبر", en: "December" },
  ];

  const SEASONS = [
    { id: "spring", ur: "بہار", en: "Spring", emoji: "🌸" },
    { id: "summer", ur: "گرمی", en: "Summer", emoji: "☀️" },
    { id: "autumn", ur: "خزاں", en: "Autumn", emoji: "🍂" },
    { id: "winter", ur: "سردی", en: "Winter", emoji: "❄️" },
  ];

  const DAYTIME = [
    { id: "morning", ur: "صبح", en: "Morning", emoji: "🌅" },
    { id: "noon", ur: "دوپہر", en: "Noon", emoji: "🌞" },
    { id: "evening", ur: "شام", en: "Evening", emoji: "🌆" },
    { id: "night", ur: "رات", en: "Night", emoji: "🌙" },
  ];

  const CLOCKS = [
    { id: "1", ur: "ایک بجے", en: "1 o'clock", emoji: "🕐" },
    { id: "2", ur: "دو بجے", en: "2 o'clock", emoji: "🕑" },
    { id: "3", ur: "تین بجے", en: "3 o'clock", emoji: "🕒" },
    { id: "4", ur: "چار بجے", en: "4 o'clock", emoji: "🕓" },
    { id: "5", ur: "پانچ بجے", en: "5 o'clock", emoji: "🕔" },
    { id: "6", ur: "چھ بجے", en: "6 o'clock", emoji: "🕕" },
    { id: "7", ur: "سات بجے", en: "7 o'clock", emoji: "🕖" },
    { id: "8", ur: "آٹھ بجے", en: "8 o'clock", emoji: "🕗" },
    { id: "9", ur: "نو بجے", en: "9 o'clock", emoji: "🕘" },
    { id: "10", ur: "دس بجے", en: "10 o'clock", emoji: "🕙" },
    { id: "11", ur: "گیارہ بجے", en: "11 o'clock", emoji: "🕚" },
    { id: "12", ur: "بارہ بجے", en: "12 o'clock", emoji: "🕛" },
  ];

  const HIJRI = [
    { id: "muh", ur: "محرم", en: "Muharram" },
    { id: "saf", ur: "صفر", en: "Safar" },
    { id: "rab1", ur: "ربیع الاول", en: "Rabi al-Awwal" },
    { id: "rab2", ur: "ربیع الثانی", en: "Rabi al-Thani" },
    { id: "jum1", ur: "جمادی الاول", en: "Jumada al-Awwal" },
    { id: "jum2", ur: "جمادی الثانی", en: "Jumada al-Thani" },
    { id: "raj", ur: "رجب", en: "Rajab" },
    { id: "sha", ur: "شعبان", en: "Shaban" },
    { id: "ram", ur: "رمضان", en: "Ramadan" },
    { id: "shaw", ur: "شوال", en: "Shawwal" },
    { id: "qad", ur: "ذوالقعدہ", en: "Dhul Qadah" },
    { id: "hij", ur: "ذوالحجہ", en: "Dhul Hijjah" },
  ];

  const ROZA = [
    { min: 2, id: "sehri", occasionUr: "سحری کی نیت", occasionEn: "Intention for fasting", arabic: "وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ", ur: "وبصوم غد نویت من شہر رمضان", en: "Wa bisawmi ghadin nawaitu min shahri Ramadan", meaningUr: "میں نے رمضان کے کل کے روزے کی نیت کی", meaningEn: "I intend to keep the fast of tomorrow in Ramadan", emoji: "🌌" },
    { min: 2, id: "iftar", occasionUr: "افطار کی دعا", occasionEn: "Dua at iftar", arabic: "اَللّٰھُمَّ اِنِّیْ لَکَ صُمْتُ وَبِکَ اٰمَنْتُ وَعَلَیْکَ تَوَکَّلْتُ وَعَلٰی رِزْقِکَ اَفْطَرْتُ", ur: "اللھم انی لک صمت وبک آمنت وعلیک توکلت وعلی رزقک افطرت", en: "Allahumma inni laka sumtu wa bika aamantu wa alaika tawakkaltu wa ala rizqika aftartu", meaningUr: "اے اللہ! میں نے تیرے لیے روزہ رکھا، تجھ پر ایمان لایا، تجھ پر بھروسہ کیا اور تیرے رزق سے افطار کیا", meaningEn: "O Allah, I fasted for You, believed in You, trusted You, and broke my fast with Your provision", emoji: "🌴" },
    { min: 2, id: "iftar2", occasionUr: "افطار کے بعد", occasionEn: "After iftar", arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰہُ", ur: "ذہب الظما وابتلت العروق وثبت الاجر ان شاء اللہ", en: "Dhahaba az-zama'u wabtallatil urooqu wa thabatal ajru in sha Allah", meaningUr: "پیاس چلی گئی، رگیں تر ہو گئیں اور اجر ثابت ہو گیا اگر اللہ نے چاہا", meaningEn: "The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills", emoji: "💧" },
  ];

  const NAMAZ = [
    { min: 2, id: "fajr", occasionUr: "فجر", occasionEn: "Fajr", arabic: "فجر کی نماز صبح صادق کے بعد", ur: "فجر · ۲ فرض", en: "Fajr · 2 fard", meaningUr: "صبح کی نماز، دو فرض رکعتیں", meaningEn: "The dawn prayer has 2 fard rakats", emoji: "🌅" },
    { min: 2, id: "zuhr", occasionUr: "ظہر", occasionEn: "Zuhr", arabic: "ظہر کی نماز دوپہر کے بعد", ur: "ظہر · ۴ فرض", en: "Zuhr · 4 fard", meaningUr: "دوپہر کی نماز، چار فرض رکعتیں", meaningEn: "The noon prayer has 4 fard rakats", emoji: "🌞" },
    { min: 2, id: "asr", occasionUr: "عصر", occasionEn: "Asr", arabic: "عصر کی نماز سہ پہر", ur: "عصر · ۴ فرض", en: "Asr · 4 fard", meaningUr: "سہ پہر کی نماز، چار فرض رکعتیں", meaningEn: "The afternoon prayer has 4 fard rakats", emoji: "🌤️" },
    { min: 2, id: "maghrib", occasionUr: "مغرب", occasionEn: "Maghrib", arabic: "مغرب کی نماز سورج ڈوبنے کے بعد", ur: "مغرب · ۳ فرض", en: "Maghrib · 3 fard", meaningUr: "شام کی نماز، تین فرض رکعتیں", meaningEn: "The sunset prayer has 3 fard rakats", emoji: "🌇" },
    { min: 2, id: "isha", occasionUr: "عشاء", occasionEn: "Isha", arabic: "عشاء کی نماز رات میں", ur: "عشاء · ۴ فرض", en: "Isha · 4 fard", meaningUr: "رات کی نماز، چار فرض رکعتیں", meaningEn: "The night prayer has 4 fard rakats", emoji: "🌙" },
    { min: 2, id: "niyyah", occasionUr: "نیت", occasionEn: "Niyyah", arabic: "دل میں نماز کی نیت", ur: "نیت", en: "Niyyah", meaningUr: "نماز شروع کرنے سے پہلے دل میں نیت کرتے ہیں", meaningEn: "We make the intention in the heart before Salah", emoji: "🤍" },
    { min: 2, id: "takbeer", occasionUr: "تکبیر تحریمہ", occasionEn: "Takbeer", arabic: "اَللّٰہُ أَكْبَرُ", ur: "اللہ اکبر", en: "Allahu Akbar", meaningUr: "ہاتھ اٹھا کر اللہ اکبر کہتے ہیں اور نماز شروع ہوتی ہے", meaningEn: "We raise the hands and say Allahu Akbar to begin Salah", emoji: "🙌" },
    { min: 2, id: "qiyam", occasionUr: "قیام", occasionEn: "Qiyam", arabic: "سیدھے کھڑے ہو کر پڑھنا", ur: "قیام", en: "Standing", meaningUr: "نماز میں سیدھے کھڑے ہو کر قرأت کرتے ہیں", meaningEn: "We stand straight and recite in Salah", emoji: "🧍" },
    { min: 2, id: "ruku", occasionUr: "رکوع", occasionEn: "Ruku", arabic: "سُبْحَانَ رَبِّيَ الْعَظِيْمِ", ur: "سبحان ربی العظیم", en: "Subhana Rabbiyal Azeem", meaningUr: "رکوع میں جھک کر یہ تسبیح پڑھتے ہیں", meaningEn: "In bowing we say: Glory to my Lord, the Most Great", emoji: "🙇" },
    { min: 2, id: "sajdah", occasionUr: "سجدہ", occasionEn: "Sajdah", arabic: "سُبْحَانَ رَبِّيَ الْأَعْلٰی", ur: "سبحان ربی الاعلی", en: "Subhana Rabbiyal A'la", meaningUr: "سجدے میں پیشانی زمین پر رکھ کر یہ تسبیح پڑھتے ہیں", meaningEn: "In prostration we say: Glory to my Lord, the Most High", emoji: "🧎" },
    { min: 2, id: "tashahhud", occasionUr: "تشہد", occasionEn: "Tashahhud", arabic: "اَلتَّحِيَّاتُ لِلّٰہِ", ur: "التحیات للہ", en: "At-tahiyyatu lillah", meaningUr: "آخری قعدے میں التحیات پڑھتے ہیں", meaningEn: "In the sitting we recite At-tahiyyat", emoji: "🧎‍♂️" },
    { min: 2, id: "salamnamaz", occasionUr: "سلام", occasionEn: "Salam", arabic: "اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰہِ", ur: "السلام علیکم ورحمۃ اللہ", en: "Assalamu alaikum wa rahmatullah", meaningUr: "دائیں اور بائیں سلام پھیر کر نماز ختم کرتے ہیں", meaningEn: "We turn right and left with Salam to finish Salah", emoji: "🤲" },
    { min: 5, id: "witr", occasionUr: "وتر", occasionEn: "Witr", arabic: "عشاء کے بعد وتر", ur: "وتر · ۳ رکعت", en: "Witr · 3 rakats", meaningUr: "عشاء کے بعد تین رکعت وتر پڑھتے ہیں", meaningEn: "After Isha we pray 3 rakats of Witr", emoji: "🌌" },
    { min: 6, id: "jummahnamaz", occasionUr: "جمعہ", occasionEn: "Jummah", arabic: "جمعہ کی نماز ظہر کی جگہ", ur: "جمعہ · ۲ فرض", en: "Jummah · 2 fard", meaningUr: "جمعہ کے دن ظہر کی جگہ دو فرض رکعتیں پڑھتے ہیں", meaningEn: "On Friday we pray 2 fard rakats instead of Zuhr", emoji: "🕌" },
  ];

  const WUDU = [
    { min: 4, id: "niyyahwudu", occasionUr: "نیت", occasionEn: "Intention", arabic: "وضو کی نیت دل میں", ur: "نیت", en: "Niyyah", meaningUr: "وضو شروع کرنے سے پہلے دل میں نیت کرتے ہیں", meaningEn: "We make the intention in the heart before Wudu", emoji: "🤍" },
    { min: 4, id: "bismwudu", occasionUr: "بسم اللہ", occasionEn: "Bismillah", arabic: "بِسْمِ اللّٰہِ", ur: "بسم اللہ", en: "Bismillah", meaningUr: "وضو بسم اللہ پڑھ کر شروع کرتے ہیں", meaningEn: "We begin Wudu by saying Bismillah", emoji: "💧" },
    { min: 4, id: "handswudu", occasionUr: "ہاتھ دھونا", occasionEn: "Wash hands", arabic: "دونوں ہاتھ تین بار دھونا", ur: "ہاتھ تین بار", en: "Hands three times", meaningUr: "پہلے دونوں ہاتھ کلائی تک تین بار دھوتے ہیں", meaningEn: "First we wash both hands up to the wrists three times", emoji: "🙌" },
    { min: 4, id: "mouthwudu", occasionUr: "کلی", occasionEn: "Rinse mouth", arabic: "منہ میں تین بار پانی", ur: "کلی تین بار", en: "Rinse three times", meaningUr: "منہ میں تین بار پانی ڈال کر کلی کرتے ہیں", meaningEn: "We rinse the mouth with water three times", emoji: "👄" },
    { min: 4, id: "nosewudu", occasionUr: "ناک", occasionEn: "Rinse nose", arabic: "ناک میں تین بار پانی", ur: "ناک تین بار", en: "Nose three times", meaningUr: "ناک میں تین بار پانی ڈال کر صاف کرتے ہیں", meaningEn: "We rinse the nose three times", emoji: "👃" },
    { min: 4, id: "facewudu", occasionUr: "چہرہ", occasionEn: "Wash face", arabic: "چہرہ تین بار دھونا", ur: "چہرہ تین بار", en: "Face three times", meaningUr: "پیشانی سے ٹھوڑی تک چہرہ تین بار دھوتے ہیں", meaningEn: "We wash the face from the forehead to the chin three times", emoji: "😊" },
    { min: 4, id: "armswudu", occasionUr: "بازو", occasionEn: "Wash arms", arabic: "کہنیوں تک بازو دھونا", ur: "بازو تین بار", en: "Arms three times", meaningUr: "پہلے دایاں پھر بایاں بازو کہنی تک تین بار دھوتے ہیں", meaningEn: "We wash the right arm, then the left, up to the elbows three times", emoji: "💪" },
    { min: 4, id: "headwudu", occasionUr: "مسح", occasionEn: "Wipe head", arabic: "سر کا مسح ایک بار", ur: "سر کا مسح", en: "Wipe the head", meaningUr: "گیلے ہاتھوں سے سر کا مسح ایک بار کرتے ہیں", meaningEn: "We wipe the head once with wet hands", emoji: "🧴" },
    { min: 4, id: "feetwudu", occasionUr: "پاؤں", occasionEn: "Wash feet", arabic: "ٹخنوں تک پاؤں دھونا", ur: "پاؤں تین بار", en: "Feet three times", meaningUr: "پہلے دایاں پھر بایاں پاؤں ٹخنے تک تین بار دھوتے ہیں", meaningEn: "We wash the right foot, then the left, up to the ankles three times", emoji: "🦶" },
  ];

  function qItem(min, promptUr, promptEn, emoji, answer, options) {
    return { min, promptUr, promptEn, emoji, answer, options };
  }

  const BANKS = {
    nouns: [
      qItem(4, "کون سا لفظ Noun ہے؟", "Which word is a noun?", "🏷️", "school", [{ id: "school", ur: "school", en: "school" }, { id: "run", ur: "run", en: "run" }, { id: "quickly", ur: "quickly", en: "quickly" }, { id: "and", ur: "and", en: "and" }]),
      qItem(4, "کون سا لفظ کسی چیز کا نام ہے؟", "Which word names a thing?", "📘", "book", [{ id: "book", ur: "book", en: "book" }, { id: "jump", ur: "jump", en: "jump" }, { id: "happy", ur: "happy", en: "happy" }, { id: "very", ur: "very", en: "very" }]),
      qItem(4, "Ali ایک ___ ہے۔", "Ali is a ___.", "👦", "boy", [{ id: "boy", ur: "boy", en: "boy" }, { id: "run", ur: "run", en: "run" }, { id: "blue", ur: "blue", en: "blue" }, { id: "fast", ur: "fast", en: "fast" }]),
      qItem(4, "کون سا لفظ جگہ کا نام ہے؟", "Which word is a place?", "🕌", "mosque", [{ id: "mosque", ur: "mosque", en: "mosque" }, { id: "eat", ur: "eat", en: "eat" }, { id: "slowly", ur: "slowly", en: "slowly" }, { id: "the", ur: "the", en: "the" }]),
      qItem(4, "کون سا لفظ جانور کا نام ہے؟", "Which word names an animal?", "🐐", "goat", [{ id: "goat", ur: "goat", en: "goat" }, { id: "play", ur: "play", en: "play" }, { id: "small", ur: "small", en: "small" }, { id: "on", ur: "on", en: "on" }]),
      qItem(4, "Lahore ایک ___ ہے۔", "Lahore is a ___.", "🏙️", "city", [{ id: "city", ur: "city", en: "city" }, { id: "verb", ur: "verb", en: "verb" }, { id: "colour", ur: "colour", en: "colour" }, { id: "action", ur: "action", en: "action" }]),
      qItem(4, "کون سا لفظ شخص کا نام ہے؟", "Which word names a person?", "👩‍🏫", "teacher", [{ id: "teacher", ur: "teacher", en: "teacher" }, { id: "write", ur: "write", en: "write" }, { id: "kind", ur: "kind", en: "kind" }, { id: "under", ur: "under", en: "under" }]),
      qItem(4, "A noun is the name of a ___.", "A noun is the name of a ___.", "🏷️", "person", [{ id: "person", ur: "person, place or thing", en: "person, place or thing" }, { id: "action", ur: "action only", en: "action only" }, { id: "feeling", ur: "feeling only", en: "feeling only" }, { id: "sound", ur: "sound only", en: "sound only" }]),
      qItem(4, "کون سا لفظ چیز کا نام ہے؟", "Which word names a thing?", "✏️", "pencil", [{ id: "pencil", ur: "pencil", en: "pencil" }, { id: "write", ur: "write", en: "write" }, { id: "sharp", ur: "sharp", en: "sharp" }, { id: "quickly", ur: "quickly", en: "quickly" }]),
      qItem(4, "Karachi ایک ___ ہے۔", "Karachi is a ___.", "🌊", "city", [{ id: "city", ur: "city", en: "city" }, { id: "verb", ur: "verb", en: "verb" }, { id: "run", ur: "run", en: "run" }, { id: "blue", ur: "blue", en: "blue" }]),
      qItem(5, "کون سا Proper noun ہے؟", "Which word is a proper noun?", "🇵🇰", "pakistan", [{ id: "pakistan", ur: "Pakistan", en: "Pakistan" }, { id: "country", ur: "country", en: "country" }, { id: "city", ur: "city", en: "city" }, { id: "river", ur: "river", en: "river" }]),
      qItem(5, "A common noun is a ___ name.", "A common noun is a ___ name.", "🏷️", "general", [{ id: "general", ur: "general", en: "general" }, { id: "special", ur: "special person only", en: "special person only" }, { id: "action", ur: "action", en: "action" }, { id: "feeling", ur: "feeling only", en: "feeling only" }]),
      qItem(6, "کون سا Collective noun ہے؟", "Which word is a collective noun?", "🐦", "flock", [{ id: "flock", ur: "flock", en: "flock" }, { id: "bird", ur: "bird", en: "bird" }, { id: "fly", ur: "fly", en: "fly" }, { id: "blue", ur: "blue", en: "blue" }]),
      qItem(6, "Honesty ایک ___ noun ہے۔", "Honesty is a ___ noun.", "💛", "abstract", [{ id: "abstract", ur: "abstract", en: "abstract" }, { id: "proper", ur: "proper", en: "proper" }, { id: "animal", ur: "animal only", en: "animal only" }, { id: "place", ur: "place only", en: "place only" }]),
      qItem(7, "کون سا noun گنا نہیں جا سکتا؟", "Which noun cannot be counted?", "💧", "water", [{ id: "water", ur: "water", en: "water" }, { id: "book", ur: "book", en: "book" }, { id: "apple", ur: "apple", en: "apple" }, { id: "chair", ur: "chair", en: "chair" }]),
      qItem(7, "A noun that names a feeling is ___.", "A noun that names a feeling is ___.", "😊", "abstract", [{ id: "abstract", ur: "abstract", en: "abstract" }, { id: "proper", ur: "proper", en: "proper" }, { id: "collective", ur: "collective", en: "collective" }, { id: "material", ur: "only a metal", en: "only a metal" }]),
    ],
    verbs: [
      qItem(4, "کون سا لفظ Verb ہے؟", "Which word is a verb?", "🏃", "run", [{ id: "run", ur: "run", en: "run" }, { id: "book", ur: "book", en: "book" }, { id: "red", ur: "red", en: "red" }, { id: "school", ur: "school", en: "school" }]),
      qItem(4, "Verb کیا بتاتا ہے؟", "What does a verb show?", "✍️", "action", [{ id: "action", ur: "کام", en: "An action" }, { id: "name", ur: "نام", en: "A name" }, { id: "colour", ur: "رنگ", en: "A colour" }, { id: "place", ur: "جگہ", en: "A place" }]),
      qItem(4, "Birds ___.", "Birds ___.", "🐦", "fly", [{ id: "fly", ur: "fly", en: "fly" }, { id: "nest", ur: "nest", en: "nest" }, { id: "blue", ur: "blue", en: "blue" }, { id: "tree", ur: "tree", en: "tree" }]),
      qItem(4, "کون سا لفظ کام بتاتا ہے؟", "Which word is an action?", "📖", "read", [{ id: "read", ur: "read", en: "read" }, { id: "apple", ur: "apple", en: "apple" }, { id: "happy", ur: "happy", en: "happy" }, { id: "table", ur: "table", en: "table" }]),
      qItem(4, "We ___ water.", "We ___ water.", "💧", "drink", [{ id: "drink", ur: "drink", en: "drink" }, { id: "glass", ur: "glass", en: "glass" }, { id: "cold", ur: "cold", en: "cold" }, { id: "river", ur: "river", en: "river" }]),
      qItem(4, "کون سا Verb ہے؟", "Which word is a verb?", "⚽", "play", [{ id: "play", ur: "play", en: "play" }, { id: "ball", ur: "ball", en: "ball" }, { id: "green", ur: "green", en: "green" }, { id: "park", ur: "park", en: "park" }]),
      qItem(4, "The child ___ to school.", "The child ___ to school.", "🏫", "goes", [{ id: "goes", ur: "goes", en: "goes" }, { id: "bag", ur: "bag", en: "bag" }, { id: "big", ur: "big", en: "big" }, { id: "road", ur: "road", en: "road" }]),
      qItem(4, "کون سا لفظ Verb ہے؟", "Which word is a verb?", "😴", "sleep", [{ id: "sleep", ur: "sleep", en: "sleep" }, { id: "bed", ur: "bed", en: "bed" }, { id: "night", ur: "night", en: "night" }, { id: "soft", ur: "soft", en: "soft" }]),
      qItem(4, "Fish ___ in water.", "Fish ___ in water.", "🐟", "swim", [{ id: "swim", ur: "swim", en: "swim" }, { id: "river", ur: "river", en: "river" }, { id: "blue", ur: "blue", en: "blue" }, { id: "net", ur: "net", en: "net" }]),
      qItem(4, "کون سا کام بتاتا ہے؟", "Which word shows an action?", "✍️", "write", [{ id: "write", ur: "write", en: "write" }, { id: "pen", ur: "pen", en: "pen" }, { id: "paper", ur: "paper", en: "paper" }, { id: "blue", ur: "blue", en: "blue" }]),
      qItem(5, "He ___ football every evening.", "He ___ football every evening.", "⚽", "plays", [{ id: "plays", ur: "plays", en: "plays" }, { id: "play", ur: "play yesterday", en: "play yesterday" }, { id: "ball", ur: "ball", en: "ball" }, { id: "green", ur: "green", en: "green" }]),
      qItem(5, "A verb can show ___.", "A verb can show ___.", "🏃", "action", [{ id: "action", ur: "an action or a state", en: "an action or a state" }, { id: "name", ur: "only a name", en: "only a name" }, { id: "colour", ur: "only a colour", en: "only a colour" }, { id: "place", ur: "only a place", en: "only a place" }]),
      qItem(6, "They ___ their homework now.", "They ___ their homework now.", "📘", "are", [{ id: "are", ur: "are doing", en: "are doing" }, { id: "did", ur: "did tomorrow", en: "did tomorrow" }, { id: "does", ur: "does yesterday", en: "does yesterday" }, { id: "doed", ur: "doed", en: "doed" }]),
      qItem(6, "Which verb is in the past?", "Which verb is in the past?", "📅", "went", [{ id: "went", ur: "went", en: "went" }, { id: "go", ur: "go", en: "go" }, { id: "goes", ur: "goes", en: "goes" }, { id: "going", ur: "going now", en: "going now" }]),
      qItem(7, "The helping verb in “She is reading” is ___.", "The helping verb in “She is reading” is ___.", "📖", "is", [{ id: "is", ur: "is", en: "is" }, { id: "she", ur: "she", en: "she" }, { id: "reading", ur: "reading", en: "reading" }, { id: "book", ur: "book", en: "book" }]),
      qItem(7, "Which sentence has a verb?", "Which sentence has a verb?", "📝", "ok", [{ id: "ok", ur: "Birds fly.", en: "Birds fly." }, { id: "bad1", ur: "A red ball.", en: "A red ball." }, { id: "bad2", ur: "The tall tree.", en: "The tall tree." }, { id: "bad3", ur: "My school bag.", en: "My school bag." }]),
    ],
    plural: [
      qItem(4, "One book, two ___.", "One book, two ___.", "📘", "books", [{ id: "books", ur: "books", en: "books" }, { id: "book", ur: "book", en: "book" }, { id: "bookes", ur: "bookes", en: "bookes" }, { id: "booking", ur: "booking", en: "booking" }]),
      qItem(4, "One child, many ___.", "One child, many ___.", "🧒", "children", [{ id: "children", ur: "children", en: "children" }, { id: "childs", ur: "childs", en: "childs" }, { id: "child", ur: "child", en: "child" }, { id: "childes", ur: "childes", en: "childes" }]),
      qItem(4, "One box, two ___.", "One box, two ___.", "📦", "boxes", [{ id: "boxes", ur: "boxes", en: "boxes" }, { id: "boxs", ur: "boxs", en: "boxs" }, { id: "box", ur: "box", en: "box" }, { id: "boxies", ur: "boxies", en: "boxies" }]),
      qItem(4, "One mango, three ___.", "One mango, three ___.", "🥭", "mangoes", [{ id: "mangoes", ur: "mangoes", en: "mangoes" }, { id: "mangos", ur: "mangos", en: "mangos" }, { id: "mango", ur: "mango", en: "mango" }, { id: "mangoesed", ur: "mangoed", en: "mangoed" }]),
      qItem(4, "One foot, two ___.", "One foot, two ___.", "🦶", "feet", [{ id: "feet", ur: "feet", en: "feet" }, { id: "foots", ur: "foots", en: "foots" }, { id: "feets", ur: "feets", en: "feets" }, { id: "foot", ur: "foot", en: "foot" }]),
      qItem(4, "One mouse, two ___.", "One mouse, two ___.", "🐭", "mice", [{ id: "mice", ur: "mice", en: "mice" }, { id: "mouses", ur: "mouses", en: "mouses" }, { id: "mouse", ur: "mouse", en: "mouse" }, { id: "mices", ur: "mices", en: "mices" }]),
      qItem(4, "One city, many ___.", "One city, many ___.", "🏙️", "cities", [{ id: "cities", ur: "cities", en: "cities" }, { id: "citys", ur: "citys", en: "citys" }, { id: "city", ur: "city", en: "city" }, { id: "cityes", ur: "cityes", en: "cityes" }]),
      qItem(4, "One leaf, many ___.", "One leaf, many ___.", "🍃", "leaves", [{ id: "leaves", ur: "leaves", en: "leaves" }, { id: "leafs", ur: "leafs", en: "leafs" }, { id: "leaf", ur: "leaf", en: "leaf" }, { id: "leafes", ur: "leafes", en: "leafes" }]),
      qItem(4, "One bus, two ___.", "One bus, two ___.", "🚌", "buses", [{ id: "buses", ur: "buses", en: "buses" }, { id: "buss", ur: "buss", en: "buss" }, { id: "bus", ur: "bus", en: "bus" }, { id: "buseses", ur: "busies", en: "busies" }]),
      qItem(4, "One baby, two ___.", "One baby, two ___.", "👶", "babies", [{ id: "babies", ur: "babies", en: "babies" }, { id: "babys", ur: "babys", en: "babys" }, { id: "baby", ur: "baby", en: "baby" }, { id: "babyes", ur: "babyes", en: "babyes" }]),
      qItem(5, "One tooth, two ___.", "One tooth, two ___.", "🦷", "teeth", [{ id: "teeth", ur: "teeth", en: "teeth" }, { id: "tooths", ur: "tooths", en: "tooths" }, { id: "teeths", ur: "teeths", en: "teeths" }, { id: "tooth", ur: "tooth", en: "tooth" }]),
      qItem(5, "One man, two ___.", "One man, two ___.", "👨", "men", [{ id: "men", ur: "men", en: "men" }, { id: "mans", ur: "mans", en: "mans" }, { id: "man", ur: "man", en: "man" }, { id: "mens", ur: "mens", en: "mens" }]),
      qItem(6, "One sheep, many ___.", "One sheep, many ___.", "🐑", "sheep", [{ id: "sheep", ur: "sheep", en: "sheep" }, { id: "sheeps", ur: "sheeps", en: "sheeps" }, { id: "sheepes", ur: "sheepes", en: "sheepes" }, { id: "sheepies", ur: "sheepies", en: "sheepies" }]),
      qItem(6, "One knife, two ___.", "One knife, two ___.", "🔪", "knives", [{ id: "knives", ur: "knives", en: "knives" }, { id: "knifes", ur: "knifes", en: "knifes" }, { id: "knife", ur: "knife", en: "knife" }, { id: "knive", ur: "knive", en: "knive" }]),
      qItem(7, "One ox, two ___.", "One ox, two ___.", "🐂", "oxen", [{ id: "oxen", ur: "oxen", en: "oxen" }, { id: "oxes", ur: "oxes", en: "oxes" }, { id: "oxs", ur: "oxs", en: "oxs" }, { id: "ox", ur: "ox", en: "ox" }]),
      qItem(7, "The plural of “child” is ___.", "The plural of “child” is ___.", "🧒", "children", [{ id: "children", ur: "children", en: "children" }, { id: "childs", ur: "childs", en: "childs" }, { id: "childes", ur: "childes", en: "childes" }, { id: "childrens", ur: "childrens", en: "childrens" }]),
    ],
    gender: [
      qItem(4, "لڑکا کا مونث کیا ہے؟", "What is the feminine of لڑکا?", "👦", "larki", [{ id: "larki", ur: "لڑکی", en: "لڑکی" }, { id: "larka", ur: "لڑکا", en: "لڑکا" }, { id: "bacha", ur: "بچہ", en: "بچہ" }, { id: "beta", ur: "بیٹا", en: "بیٹا" }]),
      qItem(4, "استاد کا مونث کیا ہے؟", "What is the feminine of استاد?", "👩‍🏫", "ustani", [{ id: "ustani", ur: "استانی", en: "استانی" }, { id: "ustad", ur: "استاد", en: "استاد" }, { id: "talib", ur: "طالب", en: "طالب" }, { id: "doctor", ur: "ڈاکٹر", en: "ڈاکٹر" }]),
      qItem(4, "بیٹا کا مونث کیا ہے؟", "What is the feminine of بیٹا?", "🧒", "beti", [{ id: "beti", ur: "بیٹی", en: "بیٹی" }, { id: "beta", ur: "بیٹا", en: "بیٹا" }, { id: "bhai", ur: "بھائی", en: "بھائی" }, { id: "abbu", ur: "ابو", en: "ابو" }]),
      qItem(4, "مرغا کا مونث کیا ہے؟", "What is the feminine of مرغا?", "🐔", "murghi", [{ id: "murghi", ur: "مرغی", en: "مرغی" }, { id: "murga", ur: "مرغا", en: "مرغا" }, { id: "bakri", ur: "بکری", en: "بکری" }, { id: "gai", ur: "گائے", en: "گائے" }]),
      qItem(4, "بادشاہ کا مونث کیا ہے؟", "What is the feminine of بادشاہ?", "👑", "malika", [{ id: "malika", ur: "ملکہ", en: "ملکہ" }, { id: "badshah", ur: "بادشاہ", en: "بادشاہ" }, { id: "shahzada", ur: "شہزادہ", en: "شہزادہ" }, { id: "wazir", ur: "وزیر", en: "وزیر" }]),
      qItem(4, "والد کا مونث کیا ہے؟", "What is the feminine of والد?", "👨", "walida", [{ id: "walida", ur: "والدہ", en: "والدہ" }, { id: "walid", ur: "والد", en: "والد" }, { id: "dada", ur: "دادا", en: "دادا" }, { id: "chacha", ur: "چاچا", en: "چاچا" }]),
      qItem(4, "شیر کا مونث کیا ہے؟", "What is the feminine of شیر?", "🦁", "sherni", [{ id: "sherni", ur: "شیرنی", en: "شیرنی" }, { id: "sher", ur: "شیر", en: "شیر" }, { id: "hathi", ur: "ہاتھی", en: "ہاتھی" }, { id: "bakra", ur: "بکرا", en: "بکرا" }]),
      qItem(4, "دادا کا مونث کیا ہے؟", "What is the feminine of دادا?", "👵", "dadi", [{ id: "dadi", ur: "دادی", en: "دادی" }, { id: "dada", ur: "دادا", en: "دادا" }, { id: "nana", ur: "نانا", en: "نانا" }, { id: "mama", ur: "ماما", en: "ماما" }]),
      qItem(4, "بھائی کا مونث کیا ہے؟", "What is the feminine of بھائی?", "👧", "behan", [{ id: "behan", ur: "بہن", en: "بہن" }, { id: "bhai", ur: "بھائی", en: "بھائی" }, { id: "beta", ur: "بیٹا", en: "بیٹا" }, { id: "abbu", ur: "ابو", en: "ابو" }]),
      qItem(4, "نانا کا مونث کیا ہے؟", "What is the feminine of نانا?", "👵", "nani", [{ id: "nani", ur: "نانی", en: "نانی" }, { id: "nana", ur: "نانا", en: "نانا" }, { id: "dada", ur: "دادا", en: "دادا" }, { id: "chacha", ur: "چاچا", en: "چاچا" }]),
      qItem(5, "شہزادہ کا مونث کیا ہے؟", "What is the feminine of شہزادہ?", "👸", "shahzadi", [{ id: "shahzadi", ur: "شہزادی", en: "شہزادی" }, { id: "shahzada", ur: "شہزادہ", en: "شہزادہ" }, { id: "badshah", ur: "بادشاہ", en: "بادشاہ" }, { id: "wazir", ur: "وزیر", en: "وزیر" }]),
      qItem(5, "بکرا کا مونث کیا ہے؟", "What is the feminine of بکرا?", "🐐", "bakri", [{ id: "bakri", ur: "بکری", en: "بکری" }, { id: "bakra", ur: "بکرا", en: "بکرا" }, { id: "gai", ur: "گائے", en: "گائے" }, { id: "bail", ur: "بیل", en: "بیل" }]),
      qItem(6, "میاں کا مونث کیا ہے؟", "What is the feminine of میاں?", "👩", "biwi", [{ id: "biwi", ur: "بیوی", en: "بیوی" }, { id: "miyan", ur: "میاں", en: "میاں" }, { id: "beta", ur: "بیٹا", en: "بیٹا" }, { id: "bhai", ur: "بھائی", en: "بھائی" }]),
      qItem(6, "ملازم کا مونث کیا ہے؟", "What is the feminine of ملازم?", "👩‍💼", "mulazima", [{ id: "mulazima", ur: "ملازمہ", en: "ملازمہ" }, { id: "mulazim", ur: "ملازم", en: "ملازم" }, { id: "malik", ur: "مالک", en: "مالک" }, { id: "naukar", ur: "نوکر", en: "نوکر" }]),
      qItem(7, "والدین میں والدہ کس جنس کا لفظ ہے؟", "والدہ is which gender?", "👩", "muannas", [{ id: "muannas", ur: "مونث", en: "مونث" }, { id: "muzakkar", ur: "مذکر", en: "مذکر" }, { id: "jama", ur: "صرف جمع", en: "صرف جمع" }, { id: "fail", ur: "فعل", en: "فعل" }]),
      qItem(7, "لڑکی کا مذکر کیا ہے؟", "What is the masculine of لڑکی?", "👦", "larka", [{ id: "larka", ur: "لڑکا", en: "لڑکا" }, { id: "larki", ur: "لڑکی", en: "لڑکی" }, { id: "aurat", ur: "عورت", en: "عورت" }, { id: "bachi", ur: "بچی", en: "بچی" }]),
    ],
    jama: [
      qItem(4, "کتاب کی جمع کیا ہے؟", "What is the plural of کتاب?", "📘", "kitaben", [{ id: "kitaben", ur: "کتابیں", en: "کتابیں" }, { id: "kitab", ur: "کتاب", en: "کتاب" }, { id: "kitaba", ur: "کتابا", en: "کتابا" }, { id: "kitabon", ur: "کتابوں", en: "کتابوں" }]),
      qItem(4, "لڑکا کی جمع کیا ہے؟", "What is the plural of لڑکا?", "👦", "larke", [{ id: "larke", ur: "لڑکے", en: "لڑکے" }, { id: "larka", ur: "لڑکا", en: "لڑکا" }, { id: "larkiyan", ur: "لڑکیاں", en: "لڑکیاں" }, { id: "larki", ur: "لڑکی", en: "لڑکی" }]),
      qItem(4, "درخت کی جمع کیا ہے؟", "What is the plural of درخت?", "🌳", "darakht", [{ id: "darakht", ur: "درخت", en: "درخت" }, { id: "darakhton", ur: "درختا", en: "درختا" }, { id: "patta", ur: "پتا", en: "پتا" }, { id: "phool", ur: "پھول", en: "پھول" }]),
      qItem(4, "بچہ کی جمع کیا ہے؟", "What is the plural of بچہ?", "🧒", "bachay", [{ id: "bachay", ur: "بچے", en: "بچے" }, { id: "bacha", ur: "بچہ", en: "بچہ" }, { id: "bachi", ur: "بچی", en: "بچی" }, { id: "bachon", ur: "بچوں", en: "بچوں" }]),
      qItem(4, "پھول کی جمع کیا ہے؟", "What is the plural of پھول?", "🌸", "phool", [{ id: "phool", ur: "پھول", en: "پھول" }, { id: "phoola", ur: "پھولا", en: "پھولا" }, { id: "kali", ur: "کلی", en: "کلی" }, { id: "patta", ur: "پتا", en: "پتا" }]),
      qItem(4, "عورت کی جمع کیا ہے؟", "What is the plural of عورت?", "👩", "auraten", [{ id: "auraten", ur: "عورتیں", en: "عورتیں" }, { id: "aurat", ur: "عورت", en: "عورت" }, { id: "mard", ur: "مرد", en: "مرد" }, { id: "larki", ur: "لڑکی", en: "لڑکی" }]),
      qItem(4, "کہانی کی جمع کیا ہے؟", "What is the plural of کہانی?", "📖", "kahaniyan", [{ id: "kahaniyan", ur: "کہانیاں", en: "کہانیاں" }, { id: "kahani", ur: "کہانی", en: "کہانی" }, { id: "kahaniyon", ur: "کہانیوں", en: "کہانیوں" }, { id: "nazm", ur: "نظم", en: "نظم" }]),
      qItem(4, "آنکھ کی جمع کیا ہے؟", "What is the plural of آنکھ?", "👀", "aankhen", [{ id: "aankhen", ur: "آنکھیں", en: "آنکھیں" }, { id: "aankh", ur: "آنکھ", en: "آنکھ" }, { id: "kaan", ur: "کان", en: "کان" }, { id: "naak", ur: "ناک", en: "ناک" }]),
      qItem(4, "لڑکی کی جمع کیا ہے؟", "What is the plural of لڑکی?", "👧", "larkiyan", [{ id: "larkiyan", ur: "لڑکیاں", en: "لڑکیاں" }, { id: "larki", ur: "لڑکی", en: "لڑکی" }, { id: "larke", ur: "لڑکے", en: "لڑکے" }, { id: "larka", ur: "لڑکا", en: "لڑکا" }]),
      qItem(4, "گھر کی جمع کیا ہے؟", "What is the plural of گھر?", "🏠", "ghar", [{ id: "ghar", ur: "گھر", en: "گھر" }, { id: "ghara", ur: "گھرا", en: "گھرا" }, { id: "kamra", ur: "کمرہ", en: "کمرہ" }, { id: "chhat", ur: "چھت", en: "چھت" }]),
      qItem(5, "کرسی کی جمع کیا ہے؟", "What is the plural of کرسی?", "🪑", "kursiyan", [{ id: "kursiyan", ur: "کرسیاں", en: "کرسیاں" }, { id: "kursi", ur: "کرسی", en: "کرسی" }, { id: "mez", ur: "میز", en: "میز" }, { id: "darwaza", ur: "دروازہ", en: "دروازہ" }]),
      qItem(5, "دوست کی جمع عام طور پر کیا ہے؟", "What is a common plural of دوست?", "🤝", "dost", [{ id: "dost", ur: "دوست", en: "دوست" }, { id: "dosta", ur: "دوستا", en: "دوستا" }, { id: "dushman", ur: "دشمن", en: "دشمن" }, { id: "bhai", ur: "بھائی", en: "بھائی" }]),
      qItem(6, "مسجد کی جمع کیا ہے؟", "What is the plural of مسجد?", "🕌", "masajid", [{ id: "masajid", ur: "مساجد", en: "مساجد" }, { id: "masjidain", ur: "مسجدوں", en: "مسجدوں" }, { id: "masjid", ur: "مسجد", en: "مسجد" }, { id: "minar", ur: "مینار", en: "مینار" }]),
      qItem(6, "علم کی جمع کیا ہے؟", "What is the plural of علم?", "📚", "uloom", [{ id: "uloom", ur: "علوم", en: "علوم" }, { id: "ilmain", ur: "علمیں", en: "علمیں" }, { id: "ilm", ur: "علم", en: "علم" }, { id: "kitab", ur: "کتاب", en: "کتاب" }]),
      qItem(7, "سبق کی جمع کیا ہے؟", "What is the plural of سبق?", "📖", "asbaq", [{ id: "asbaq", ur: "اسباق", en: "اسباق" }, { id: "sabaqain", ur: "سبقیں", en: "سبقیں" }, { id: "sabaq", ur: "سبق", en: "سبق" }, { id: "jumla", ur: "جملہ", en: "جملہ" }]),
      qItem(7, "واحد کا مطلب کیا ہے؟", "What does واحد mean?", "1️⃣", "one", [{ id: "one", ur: "ایک", en: "ایک" }, { id: "many", ur: "بہت سے", en: "بہت سے" }, { id: "fail", ur: "کام", en: "کام" }, { id: "sifat", ur: "خوبی", en: "خوبی" }]),
    ],
    living: [
      qItem(4, "کون سی چیز جاندار ہے؟", "Which one is a living thing?", "🌱", "plant", [{ id: "plant", ur: "پودا", en: "Plant" }, { id: "stone", ur: "پتھر", en: "Stone" }, { id: "chair", ur: "کرسی", en: "Chair" }, { id: "ball", ur: "گیند", en: "Ball" }]),
      qItem(4, "کون سی چیز بے جان ہے؟", "Which one is non-living?", "🪨", "rock", [{ id: "rock", ur: "پتھر", en: "Rock" }, { id: "cat", ur: "بلی", en: "Cat" }, { id: "tree", ur: "درخت", en: "Tree" }, { id: "fish", ur: "مچھلی", en: "Fish" }]),
      qItem(4, "جاندار کو زندہ رہنے کے لیے کیا چاہیے؟", "What do living things need?", "💧", "food", [{ id: "food", ur: "خوراک، پانی، ہوا", en: "Food, water and air" }, { id: "toy", ur: "صرف کھلونے", en: "Only toys" }, { id: "tv", ur: "صرف ٹی وی", en: "Only TV" }, { id: "gold", ur: "صرف سونا", en: "Only gold" }]),
      qItem(4, "کون سا جاندار ہے؟", "Which one is living?", "🐦", "bird", [{ id: "bird", ur: "پرندہ", en: "Bird" }, { id: "cup", ur: "کپ", en: "Cup" }, { id: "shoe", ur: "جوتا", en: "Shoe" }, { id: "pencil", ur: "پنسل", en: "Pencil" }]),
      qItem(4, "پودے کیسے بڑھتے ہیں؟", "How do plants grow?", "☀️", "sun", [{ id: "sun", ur: "پانی، روشنی اور مٹی سے", en: "With water, light and soil" }, { id: "dark", ur: "صرف اندھیرے میں", en: "Only in the dark" }, { id: "ice", ur: "صرف برف سے", en: "Only with ice" }, { id: "noise", ur: "صرف شور سے", en: "Only with noise" }]),
      qItem(4, "کون سی چیز سانس لیتی ہے؟", "Which one breathes?", "🐐", "goat", [{ id: "goat", ur: "بکری", en: "Goat" }, { id: "table", ur: "میز", en: "Table" }, { id: "bag", ur: "بستہ", en: "Bag" }, { id: "clock", ur: "گھڑی", en: "Clock" }]),
      qItem(4, "انسان جاندار ہے یا بے جان؟", "Are humans living or non-living?", "🧒", "living", [{ id: "living", ur: "جاندار", en: "Living" }, { id: "non", ur: "بے جان", en: "Non-living" }, { id: "stone", ur: "پتھر جیسے", en: "Like a stone" }, { id: "none", ur: "دونوں نہیں", en: "Neither" }]),
      qItem(4, "کون سی چیز بڑھتی نہیں؟", "Which one does not grow?", "🧱", "brick", [{ id: "brick", ur: "اینٹ", en: "Brick" }, { id: "puppy", ur: "کتّے کا بچہ", en: "Puppy" }, { id: "seed", ur: "بیج", en: "Seed" }, { id: "baby", ur: "بچہ", en: "Baby" }]),
      qItem(4, "کون سا جاندار ہے؟", "Which one is living?", "🐟", "fish", [{ id: "fish", ur: "مچھلی", en: "Fish" }, { id: "stone", ur: "پتھر", en: "Stone" }, { id: "cup", ur: "کپ", en: "Cup" }, { id: "pencil", ur: "پنسل", en: "Pencil" }]),
      qItem(4, "بے جان چیز کیا نہیں کرتی؟", "What can a non-living thing not do?", "🪨", "grow", [{ id: "grow", ur: "بڑھنا اور سانس لینا", en: "Grow and breathe" }, { id: "sit", ur: "میز پر رکھی جانا", en: "Be kept on a table" }, { id: "see", ur: "دیکھی جانا", en: "Be seen" }, { id: "touch", ur: "چھوئی جانا", en: "Be touched" }]),
      qItem(5, "بیج جاندار کیوں ہے؟", "Why is a seed living?", "🌰", "grow", [{ id: "grow", ur: "اس سے پودا اگ سکتا ہے", en: "A plant can grow from it" }, { id: "hard", ur: "یہ سخت ہے", en: "It is hard" }, { id: "small", ur: "یہ چھوٹا ہے", en: "It is small" }, { id: "brown", ur: "یہ بھورا ہے", en: "It is brown" }]),
      qItem(5, "کون سی چیز حرکت کر سکتی ہے اور بڑھتی ہے؟", "Which one can move and grow?", "🐐", "goat", [{ id: "goat", ur: "بکری", en: "Goat" }, { id: "rock", ur: "چٹان", en: "Rock" }, { id: "chair", ur: "کرسی", en: "Chair" }, { id: "ball", ur: "گیند", en: "Ball" }]),
      qItem(6, "جاندار اپنی نسل کیسے بڑھاتے ہیں؟", "How do living things produce young ones?", "🐣", "repro", [{ id: "repro", ur: "افزائش نسل سے", en: "By reproduction" }, { id: "paint", ur: "رنگ کرنے سے", en: "By painting" }, { id: "cut", ur: "کاٹنے سے", en: "By cutting" }, { id: "hide", ur: "چھپنے سے", en: "By hiding" }]),
      qItem(6, "کون سی چیز ماحول کا جواب دیتی ہے؟", "Which one responds to its surroundings?", "🌱", "plant", [{ id: "plant", ur: "پودا", en: "A plant" }, { id: "stone", ur: "پتھر", en: "A stone" }, { id: "brick", ur: "اینٹ", en: "A brick" }, { id: "glass", ur: "شیشہ", en: "Glass" }]),
      qItem(7, "زندہ چیزوں کی ایک خاص بات کیا ہے؟", "What is one feature of living things?", "🫀", "life", [{ id: "life", ur: "وہ خوراک لیتے اور بڑھتے ہیں", en: "They take food and grow" }, { id: "never", ur: "وہ کبھی نہیں بدلتے", en: "They never change" }, { id: "metal", ur: "وہ ہمیشہ دھات ہوتے ہیں", en: "They are always metal" }, { id: "nowater", ur: "انہیں پانی نہیں چاہیے", en: "They never need water" }]),
      qItem(7, "مردہ پودا جاندار کیوں نہیں رہتا؟", "Why is a dead plant no longer living?", "🥀", "dead", [{ id: "dead", ur: "اس میں زندگی کے عمل رک جاتے ہیں", en: "Its life processes stop" }, { id: "green", ur: "اس کا رنگ سبز تھا", en: "It was green" }, { id: "tall", ur: "یہ لمبا تھا", en: "It was tall" }, { id: "soil", ur: "یہ مٹی میں تھا", en: "It was in soil" }]),
    ],
    plants: [
      qItem(4, "پودے کا کون سا حصہ پانی چوستا ہے؟", "Which plant part takes in water?", "🌱", "root", [{ id: "root", ur: "جڑ", en: "Root" }, { id: "flower", ur: "پھول", en: "Flower" }, { id: "fruit", ur: "پھل", en: "Fruit" }, { id: "seed", ur: "بیج", en: "Seed" }]),
      qItem(4, "پودے کا کون سا حصہ کھانا بناتا ہے؟", "Which plant part makes food?", "🍃", "leaf", [{ id: "leaf", ur: "پتا", en: "Leaf" }, { id: "root", ur: "جڑ", en: "Root" }, { id: "soil", ur: "مٹی", en: "Soil" }, { id: "pot", ur: "گملا", en: "Pot" }]),
      qItem(4, "تنا پودے کو کیا دیتا ہے؟", "What does the stem do?", "🌿", "hold", [{ id: "hold", ur: "سہارا دیتا ہے", en: "It holds the plant up" }, { id: "fly", ur: "اڑاتا ہے", en: "It makes it fly" }, { id: "hide", ur: "چھپاتا ہے", en: "It hides it" }, { id: "sing", ur: "گاتا ہے", en: "It sings" }]),
      qItem(4, "پھول کے بعد اکثر کیا بنتا ہے؟", "What often comes after a flower?", "🍎", "fruit", [{ id: "fruit", ur: "پھل", en: "Fruit" }, { id: "stone", ur: "پتھر", en: "Stone" }, { id: "cloud", ur: "بادل", en: "Cloud" }, { id: "shoe", ur: "جوتا", en: "Shoe" }]),
      qItem(4, "نیا پودا کس سے اگتا ہے؟", "What does a new plant grow from?", "🌰", "seed", [{ id: "seed", ur: "بیج", en: "Seed" }, { id: "rock", ur: "پتھر", en: "Rock" }, { id: "paper", ur: "کاغذ", en: "Paper" }, { id: "glass", ur: "شیشہ", en: "Glass" }]),
      qItem(4, "پودوں کو بڑھنے کے لیے کیا چاہیے؟", "What do plants need to grow?", "☀️", "light", [{ id: "light", ur: "روشنی اور پانی", en: "Light and water" }, { id: "tv", ur: "ٹی وی", en: "A TV" }, { id: "toy", ur: "کھلونا", en: "A toy" }, { id: "shoe", ur: "جوتا", en: "A shoe" }]),
      qItem(4, "درخت کا سخت حصہ کیا کہلاتا ہے؟", "What is the hard part of a tree called?", "🌳", "trunk", [{ id: "trunk", ur: "تنا", en: "Trunk" }, { id: "petal", ur: "پنکھڑی", en: "Petal" }, { id: "nest", ur: "گھونسلا", en: "Nest" }, { id: "cloud", ur: "بادل", en: "Cloud" }]),
      qItem(4, "پتے عام طور پر کس رنگ کے ہوتے ہیں؟", "What colour are most leaves?", "🍃", "green", [{ id: "green", ur: "سبز", en: "Green" }, { id: "blue", ur: "نیلا", en: "Blue" }, { id: "pink", ur: "گلابی", en: "Pink" }, { id: "black", ur: "کالا", en: "Black" }]),
      qItem(4, "جڑ پودے کو مٹی میں کیا رکھتی ہے؟", "What do roots keep the plant fixed in?", "🌱", "soil", [{ id: "soil", ur: "مٹی", en: "Soil" }, { id: "sky", ur: "آسمان", en: "Sky" }, { id: "cloud", ur: "بادل", en: "Cloud" }, { id: "sun", ur: "سورج", en: "Sun" }]),
      qItem(4, "پھول پودے کا کون سا حصہ ہے؟", "A flower is which part of a plant?", "🌸", "flower", [{ id: "flower", ur: "پھول", en: "Flower" }, { id: "root", ur: "جڑ", en: "Root" }, { id: "soil", ur: "مٹی", en: "Soil" }, { id: "pot", ur: "گملا", en: "Pot" }]),
      qItem(5, "پتے پودے کے لیے کیا کام کرتے ہیں؟", "What job do leaves do?", "🍃", "food", [{ id: "food", ur: "کھانا بناتے ہیں", en: "They make food" }, { id: "walk", ur: "چلتے ہیں", en: "They walk" }, { id: "sing", ur: "گاتے ہیں", en: "They sing" }, { id: "hide", ur: "صرف چھپاتے ہیں", en: "They only hide" }]),
      qItem(5, "تنا پانی کہاں پہنچاتا ہے؟", "Where does the stem carry water?", "🌿", "leaves", [{ id: "leaves", ur: "پتوں اور پھولوں تک", en: "To the leaves and flowers" }, { id: "moon", ur: "چاند تک", en: "To the moon" }, { id: "cloud", ur: "بادلوں تک", en: "To the clouds" }, { id: "shoe", ur: "جوتے تک", en: "To a shoe" }]),
      qItem(6, "ضیائی تالیف کے لیے پودے کو کیا چاہیے؟", "What does a plant need for photosynthesis?", "☀️", "sun", [{ id: "sun", ur: "روشنی، پانی اور کاربن ڈائی آکسائیڈ", en: "Light, water and carbon dioxide" }, { id: "tv", ur: "ٹی وی", en: "A TV" }, { id: "toy", ur: "کھلونا", en: "A toy" }, { id: "noise", ur: "شور", en: "Noise" }]),
      qItem(6, "بیج کہاں بنتے ہیں؟", "Where do seeds often form?", "🍎", "fruit", [{ id: "fruit", ur: "پھل کے اندر", en: "Inside the fruit" }, { id: "root", ur: "صرف جڑ میں", en: "Only in the root" }, { id: "stone", ur: "پتھر میں", en: "In a stone" }, { id: "cloud", ur: "بادل میں", en: "In a cloud" }]),
      qItem(7, "پودے آکسیجن کب زیادہ خارج کرتے ہیں؟", "When do plants give out more oxygen?", "🌳", "day", [{ id: "day", ur: "دن کی روشنی میں", en: "In daylight" }, { id: "night", ur: "صرف اندھیری رات", en: "Only on a dark night" }, { id: "ice", ur: "برف میں", en: "In ice" }, { id: "fire", ur: "آگ میں", en: "In fire" }]),
      qItem(7, "جنگلات کاٹنے سے کیا نقصان ہوتا ہے؟", "What harm comes from cutting forests?", "🪓", "air", [{ id: "air", ur: "ہوا اور بارش کا توازن بگڑتا ہے", en: "Air and rainfall balance is harmed" }, { id: "more", ur: "ہوا خود بخود صاف ہو جاتی ہے", en: "Air becomes cleaner by itself" }, { id: "none", ur: "کوئی نقصان نہیں", en: "No harm" }, { id: "gold", ur: "سونا بڑھتا ہے", en: "Gold increases" }]),
    ],
    safety: [
      qItem(4, "سڑک پار کرتے وقت کیا دیکھیں؟", "What should we check before crossing the road?", "🚦", "both", [{ id: "both", ur: "دونوں طرف", en: "Both sides" }, { id: "sky", ur: "صرف آسمان", en: "Only the sky" }, { id: "bag", ur: "صرف بستہ", en: "Only the bag" }, { id: "none", ur: "کچھ نہیں", en: "Nothing" }]),
      qItem(4, "لال بتی کا کیا مطلب ہے؟", "What does a red traffic light mean?", "🔴", "stop", [{ id: "stop", ur: "رک جاؤ", en: "Stop" }, { id: "go", ur: "چلو", en: "Go" }, { id: "run", ur: "دوڑو", en: "Run" }, { id: "sleep", ur: "سو جاؤ", en: "Sleep" }]),
      qItem(4, "سبز بتی کا کیا مطلب ہے؟", "What does a green traffic light mean?", "🟢", "go", [{ id: "go", ur: "چل سکتے ہیں", en: "You may go" }, { id: "stop", ur: "رک جاؤ", en: "Stop" }, { id: "hide", ur: "چھپ جاؤ", en: "Hide" }, { id: "sit", ur: "بیٹھ جاؤ", en: "Sit" }]),
      qItem(4, "آگ لگے تو کیا کریں؟", "What should we do if there is a fire?", "🔥", "adult", [{ id: "adult", ur: "بڑوں کو بتائیں اور دور رہیں", en: "Tell an adult and stay away" }, { id: "touch", ur: "آگ کو ہاتھ لگائیں", en: "Touch the fire" }, { id: "hide", ur: "الماری میں چھپیں", en: "Hide in a cupboard" }, { id: "play", ur: "قریب کھیلیں", en: "Play near it" }]),
      qItem(4, "اجنبی کے ساتھ کہاں نہیں جانا چاہیے؟", "Where should we not go with a stranger?", "🚫", "away", [{ id: "away", ur: "کہیں بھی اکیلے", en: "Anywhere alone" }, { id: "class", ur: "اپنی جماعت میں", en: "In our own class" }, { id: "home", ur: "امی کے ساتھ گھر", en: "Home with Ammi" }, { id: "park", ur: "ابو کے ساتھ پارک", en: "Park with Abbu" }]),
      qItem(4, "سیڑھیوں پر کیسے چلیں؟", "How should we walk on stairs?", "🪜", "slow", [{ id: "slow", ur: "آہستہ اور پکڑ کر", en: "Slowly and hold the rail" }, { id: "run", ur: "دوڑ کر", en: "By running" }, { id: "jump", ur: "کود کر", en: "By jumping" }, { id: "push", ur: "دوسروں کو دھکا دے کر", en: "By pushing others" }]),
      qItem(4, "دوا کس سے لینی چاہیے؟", "Who should give us medicine?", "💊", "adult", [{ id: "adult", ur: "امی ابو یا ڈاکٹر", en: "Ammi, Abbu or a doctor" }, { id: "friend", ur: "کوئی بھی دوست", en: "Any friend" }, { id: "self", ur: "خود جتنی چاہیں", en: "Ourselves, as much as we like" }, { id: "shop", ur: "دکان سے اکیلے", en: "From a shop alone" }]),
      qItem(4, "پانی کے قریب کیسے رہیں؟", "How should we stay near water?", "🌊", "care", [{ id: "care", ur: "بڑوں کے ساتھ احتیاط سے", en: "Carefully, with a grown-up" }, { id: "alone", ur: "اکیلے کود کر", en: "Jumping in alone" }, { id: "run", ur: "کنارے پر دوڑ کر", en: "Running on the edge" }, { id: "push", ur: "دوسروں کو دھکا دے کر", en: "Pushing others in" }]),
      qItem(4, "پیلی بتی کا کیا مطلب ہے؟", "What does a yellow traffic light mean?", "🟡", "ready", [{ id: "ready", ur: "تیار رہو / آہستہ ہو جاؤ", en: "Get ready or slow down" }, { id: "race", ur: "دوڑ لگاؤ", en: "Race ahead" }, { id: "sleep", ur: "سو جاؤ", en: "Sleep" }, { id: "play", ur: "سڑک پر کھیلو", en: "Play on the road" }]),
      qItem(4, "سائیکل چلاتے وقت کیا پہنیں؟", "What should we wear when riding a bicycle?", "🚲", "helmet", [{ id: "helmet", ur: "ہیلمٹ", en: "A helmet" }, { id: "slipper", ur: "صرف چپل", en: "Only slippers" }, { id: "none", ur: "کچھ نہیں", en: "Nothing" }, { id: "bag", ur: "صرف بستہ منہ پر", en: "A bag on the face" }]),
      qItem(5, "بجلی کے تار کو کیوں نہیں چھونا چاہیے؟", "Why should we not touch electric wires?", "⚡", "shock", [{ id: "shock", ur: "بجلی کا جھٹکا لگ سکتا ہے", en: "We can get an electric shock" }, { id: "cold", ur: "وہ ٹھنڈے ہوتے ہیں", en: "They are cold" }, { id: "sweet", ur: "وہ میٹھے ہوتے ہیں", en: "They are sweet" }, { id: "toy", ur: "وہ کھلونے ہیں", en: "They are toys" }]),
      qItem(5, "گم ہو جائیں تو کیا کریں؟", "What should we do if we get lost?", "🧍", "safe", [{ id: "safe", ur: "کسی محفوظ بڑے یا پولیس سے مدد لیں", en: "Ask a safe adult or the police" }, { id: "hide", ur: "اکیلے چھپ جائیں", en: "Hide alone" }, { id: "car", ur: "کسی بھی گاڑی میں بیٹھ جائیں", en: "Get into any car" }, { id: "run", ur: "بغیر بتائے بھاگ جائیں", en: "Run away without telling anyone" }]),
      qItem(6, "زلزلہ آئے تو اندر کیا کریں؟", "What should we do indoors in an earthquake?", "🏚️", "cover", [{ id: "cover", ur: "مضبوط میز کے نیچے پناہ لیں", en: "Take cover under a strong table" }, { id: "lift", ur: "لفٹ میں دوڑیں", en: "Run into a lift" }, { id: "window", ur: "کھڑکی پر چڑھیں", en: "Climb onto a window" }, { id: "roof", ur: "چھت کے کنارے جائیں", en: "Go to the edge of the roof" }]),
      qItem(6, "انٹرنیٹ پر اجنبی کو کیا نہیں بتانا چاہیے؟", "What should we not tell a stranger online?", "💻", "address", [{ id: "address", ur: "گھر کا پتہ اور فون نمبر", en: "Home address and phone number" }, { id: "hello", ur: "صرف استاد کی موجودگی میں سلام", en: "A greeting with a teacher present" }, { id: "lesson", ur: "سبق کا نام استاد کے ساتھ", en: "A lesson name with a teacher" }, { id: "book", ur: "کتاب کا نام کلاس میں", en: "A book name in class" }]),
      qItem(7, "آگ لگنے پر عمارت سے کیسے نکلیں؟", "How should we leave a building in a fire?", "🚪", "exit", [{ id: "exit", ur: "ہنگامی راستے سے جھک کر نکلیں", en: "Leave by the emergency exit, keeping low" }, { id: "lift", ur: "لفٹ استعمال کریں", en: "Use the lift" }, { id: "hide", ur: "الماری میں چھپیں", en: "Hide in a cupboard" }, { id: "back", ur: "سامان لینے واپس جائیں", en: "Go back for belongings" }]),
      qItem(7, "ہیلمٹ اور سیٹ بیلٹ کیوں ضروری ہیں؟", "Why are a helmet and seat belt important?", "🚗", "protect", [{ id: "protect", ur: "حادثے میں چوٹ کم کرتے ہیں", en: "They reduce injury in an accident" }, { id: "fashion", ur: "صرف فیشن کے لیے", en: "Only for fashion" }, { id: "speed", ur: "گاڑی تیز کرنے کے لیے", en: "To make the car faster" }, { id: "none", ur: "کوئی فائدہ نہیں", en: "They have no use" }]),
    ],
    adjectives: [
      qItem(5, "Which word is an adjective?", "Which word is an adjective?", "✨", "happy", [{ id: "happy", ur: "happy", en: "happy" }, { id: "run", ur: "run", en: "run" }, { id: "school", ur: "school", en: "school" }, { id: "quickly", ur: "quickly", en: "quickly" }]),
      qItem(5, "An adjective describes a ___.", "An adjective describes a ___.", "🏷️", "noun", [{ id: "noun", ur: "noun", en: "noun" }, { id: "verb", ur: "verb", en: "verb" }, { id: "only", ur: "only a sound", en: "only a sound" }, { id: "fullstop", ur: "full stop", en: "full stop" }]),
      qItem(5, "The ___ mango is sweet.", "The ___ mango is sweet.", "🥭", "ripe", [{ id: "ripe", ur: "ripe", en: "ripe" }, { id: "eat", ur: "eat", en: "eat" }, { id: "run", ur: "run", en: "run" }, { id: "and", ur: "and", en: "and" }]),
      qItem(5, "Which word describes the ball?", "Which word describes the ball?", "⚽", "round", [{ id: "round", ur: "round", en: "round" }, { id: "kick", ur: "kick", en: "kick" }, { id: "play", ur: "play", en: "play" }, { id: "boy", ur: "boy", en: "boy" }]),
      qItem(5, "A ___ elephant.", "A ___ elephant.", "🐘", "big", [{ id: "big", ur: "big", en: "big" }, { id: "walk", ur: "walk", en: "walk" }, { id: "zoo", ur: "zoo", en: "zoo" }, { id: "eat", ur: "eat", en: "eat" }]),
      qItem(5, "Which word is an adjective?", "Which word is an adjective?", "❄️", "cold", [{ id: "cold", ur: "cold", en: "cold" }, { id: "drink", ur: "drink", en: "drink" }, { id: "water", ur: "water", en: "water" }, { id: "glass", ur: "glass", en: "glass" }]),
      qItem(5, "Sara is a ___ girl.", "Sara is a ___ girl.", "👧", "kind", [{ id: "kind", ur: "kind", en: "kind" }, { id: "run", ur: "run", en: "run" }, { id: "school", ur: "school", en: "school" }, { id: "book", ur: "book", en: "book" }]),
      qItem(5, "Which word tells how something looks?", "Which word tells how something looks?", "🌈", "beautiful", [{ id: "beautiful", ur: "beautiful", en: "beautiful" }, { id: "jump", ur: "jump", en: "jump" }, { id: "table", ur: "table", en: "table" }, { id: "sing", ur: "sing", en: "sing" }]),
      qItem(5, "The ___ soup is hot.", "The ___ soup is hot.", "🍲", "hot", [{ id: "hot", ur: "hot", en: "hot" }, { id: "eat", ur: "eat", en: "eat" }, { id: "bowl", ur: "bowl", en: "bowl" }, { id: "cook", ur: "cook", en: "cook" }]),
      qItem(5, "Which word is an adjective?", "Which word is an adjective?", "📏", "tall", [{ id: "tall", ur: "tall", en: "tall" }, { id: "run", ur: "run", en: "run" }, { id: "boy", ur: "boy", en: "boy" }, { id: "school", ur: "school", en: "school" }]),
      qItem(6, "Ali is ___ than Ahmed.", "Ali is ___ than Ahmed.", "📏", "taller", [{ id: "taller", ur: "taller", en: "taller" }, { id: "tall", ur: "tallest yesterday", en: "tallest yesterday" }, { id: "run", ur: "run", en: "run" }, { id: "boy", ur: "boy", en: "boy" }]),
      qItem(6, "This is the ___ mango in the basket.", "This is the ___ mango in the basket.", "🥭", "sweetest", [{ id: "sweetest", ur: "sweetest", en: "sweetest" }, { id: "sweet", ur: "sweet than", en: "sweet than" }, { id: "eat", ur: "eat", en: "eat" }, { id: "basket", ur: "basket", en: "basket" }]),
      qItem(7, "Which adjective compares two things?", "Which adjective compares two things?", "⚖️", "bigger", [{ id: "bigger", ur: "bigger", en: "bigger" }, { id: "big", ur: "big", en: "big" }, { id: "biggest", ur: "biggest of all", en: "biggest of all" }, { id: "run", ur: "run", en: "run" }]),
      qItem(7, "The opposite of “ancient” is ___.", "The opposite of “ancient” is ___.", "🏛️", "modern", [{ id: "modern", ur: "modern", en: "modern" }, { id: "old", ur: "old", en: "old" }, { id: "run", ur: "run", en: "run" }, { id: "city", ur: "city", en: "city" }]),
      qItem(7, "Choose the adjective: a ___ river.", "Choose the adjective: a ___ river.", "🌊", "wide", [{ id: "wide", ur: "wide", en: "wide" }, { id: "flow", ur: "flow", en: "flow" }, { id: "swim", ur: "swim", en: "swim" }, { id: "boat", ur: "boat", en: "boat" }]),
    ],
    tenses: [
      qItem(5, "I ___ to school every day.", "I ___ to school every day.", "🏫", "go", [{ id: "go", ur: "go", en: "go" }, { id: "went", ur: "went", en: "went" }, { id: "going", ur: "going yesterday", en: "going yesterday" }, { id: "gone", ur: "gone tomorrow", en: "gone tomorrow" }]),
      qItem(5, "Yesterday Ali ___ cricket.", "Yesterday Ali ___ cricket.", "🏏", "played", [{ id: "played", ur: "played", en: "played" }, { id: "play", ur: "play", en: "play" }, { id: "plays", ur: "plays now", en: "plays now" }, { id: "playing", ur: "play tomorrow", en: "play tomorrow" }]),
      qItem(5, "Present tense tells about ___.", "Present tense tells about ___.", "⏳", "now", [{ id: "now", ur: "اب یا روز کا کام", en: "now or a daily action" }, { id: "past", ur: "صرف گزرا وقت", en: "only the past" }, { id: "future", ur: "صرف آنے والا وقت", en: "only the future" }, { id: "never", ur: "کبھی نہیں", en: "never" }]),
      qItem(5, "She ___ a song now.", "She ___ a song now.", "🎵", "is", [{ id: "is", ur: "is singing", en: "is singing" }, { id: "sang", ur: "sang yesterday", en: "sang yesterday" }, { id: "will", ur: "will sang", en: "will sang" }, { id: "singed", ur: "singed", en: "singed" }]),
      qItem(5, "We ___ our hands before eating.", "We ___ our hands before eating.", "🧼", "wash", [{ id: "wash", ur: "wash", en: "wash" }, { id: "washed", ur: "washed tomorrow", en: "washed tomorrow" }, { id: "washing", ur: "wash yesterday", en: "wash yesterday" }, { id: "washes", ur: "washs", en: "washs" }]),
      qItem(5, "Last night it ___.", "Last night it ___.", "🌧️", "rained", [{ id: "rained", ur: "rained", en: "rained" }, { id: "rain", ur: "rain", en: "rain" }, { id: "rains", ur: "rains now", en: "rains now" }, { id: "raining", ur: "rain tomorrow", en: "rain tomorrow" }]),
      qItem(5, "Past tense tells about ___.", "Past tense tells about ___.", "📅", "past", [{ id: "past", ur: "گزرا ہوا وقت", en: "something that already happened" }, { id: "now", ur: "صرف اب", en: "only now" }, { id: "future", ur: "صرف کل", en: "only tomorrow" }, { id: "never", ur: "کبھی نہیں", en: "never" }]),
      qItem(5, "Tomorrow we ___ to the park.", "Tomorrow we ___ to the park.", "🌳", "will", [{ id: "will", ur: "will go", en: "will go" }, { id: "went", ur: "went", en: "went" }, { id: "goes", ur: "goes yesterday", en: "goes yesterday" }, { id: "gone", ur: "goed", en: "goed" }]),
      qItem(5, "She ___ her teeth every morning.", "She ___ her teeth every morning.", "🪥", "brushes", [{ id: "brushes", ur: "brushes", en: "brushes" }, { id: "brushed", ur: "brushed tomorrow", en: "brushed tomorrow" }, { id: "brushing", ur: "brush yesterday", en: "brush yesterday" }, { id: "brushs", ur: "brushs", en: "brushs" }]),
      qItem(5, "They ___ cricket last Sunday.", "They ___ cricket last Sunday.", "🏏", "played", [{ id: "played", ur: "played", en: "played" }, { id: "play", ur: "play now", en: "play now" }, { id: "plays", ur: "plays tomorrow", en: "plays tomorrow" }, { id: "playing", ur: "play yesterday", en: "play yesterday" }]),
      qItem(6, "I ___ my homework now.", "I ___ my homework now.", "📘", "am", [{ id: "am", ur: "am doing", en: "am doing" }, { id: "did", ur: "did tomorrow", en: "did tomorrow" }, { id: "does", ur: "does yesterday", en: "does yesterday" }, { id: "doed", ur: "doed", en: "doed" }]),
      qItem(6, "We ___ to Lahore next week.", "We ___ to Lahore next week.", "🚆", "will", [{ id: "will", ur: "will go", en: "will go" }, { id: "went", ur: "went", en: "went" }, { id: "goes", ur: "goes yesterday", en: "goes yesterday" }, { id: "gone", ur: "goed", en: "goed" }]),
      qItem(7, "By evening, Ali ___ the letter.", "By evening, Ali ___ the letter.", "✉️", "had", [{ id: "had", ur: "had written", en: "had written" }, { id: "write", ur: "write tomorrow", en: "write tomorrow" }, { id: "writes", ur: "writes yesterday", en: "writes yesterday" }, { id: "writed", ur: "writed", en: "writed" }]),
      qItem(7, "Future tense often uses ___.", "Future tense often uses ___.", "🔮", "will", [{ id: "will", ur: "will or shall", en: "will or shall" }, { id: "was", ur: "only was", en: "only was" }, { id: "did", ur: "only did", en: "only did" }, { id: "been", ur: "only been", en: "only been" }]),
      qItem(7, "They ___ in Karachi since 2020.", "They ___ in Karachi since 2020.", "🏙️", "have", [{ id: "have", ur: "have lived", en: "have lived" }, { id: "live", ur: "live yesterday", en: "live yesterday" }, { id: "lived", ur: "lives tomorrow", en: "lives tomorrow" }, { id: "living", ur: "live last year only", en: "live last year only" }]),
    ],
    urduverbs: [
      qItem(5, "احمد سکول ___ ہے۔", "احمد سکول ___ ہے۔", "🏫", "jata", [{ id: "jata", ur: "جاتا", en: "جاتا" }, { id: "kitab", ur: "کتاب", en: "کتاب" }, { id: "bara", ur: "بڑا", en: "بڑا" }, { id: "lal", ur: "لال", en: "لال" }]),
      qItem(5, "کون سا لفظ فعل ہے؟", "Which word is a verb?", "🏃", "daurna", [{ id: "daurna", ur: "دوڑنا", en: "دوڑنا" }, { id: "kursi", ur: "کرسی", en: "کرسی" }, { id: "neela", ur: "نیلا", en: "نیلا" }, { id: "kamra", ur: "کمرہ", en: "کمرہ" }]),
      qItem(5, "کون سا لفظ صفت ہے؟", "Which word is an adjective?", "✨", "acha", [{ id: "acha", ur: "اچھا", en: "اچھا" }, { id: "parhna", ur: "پڑھنا", en: "پڑھنا" }, { id: "larka", ur: "لڑکا", en: "لڑکا" }, { id: "ghar", ur: "گھر", en: "گھر" }]),
      qItem(5, "کون سا لفظ اسم ہے؟", "Which word is a noun?", "📘", "kitab", [{ id: "kitab", ur: "کتاب", en: "کتاب" }, { id: "likhna", ur: "لکھنا", en: "لکھنا" }, { id: "tez", ur: "تیز", en: "تیز" }, { id: "sona", ur: "سونا فعل", en: "سونا" }]),
      qItem(5, "فعل کیا بتاتا ہے؟", "What does a verb show?", "✍️", "kaam", [{ id: "kaam", ur: "کام", en: "کام" }, { id: "naam", ur: "صرف نام", en: "صرف نام" }, { id: "rang", ur: "صرف رنگ", en: "صرف رنگ" }, { id: "jagah", ur: "صرف جگہ", en: "صرف جگہ" }]),
      qItem(5, "صفت کس کی خوبی بتاتی ہے؟", "What does an adjective describe?", "🌟", "isim", [{ id: "isim", ur: "اسم کی", en: "اسم کی" }, { id: "fail", ur: "صرف فعل کی", en: "صرف فعل کی" }, { id: "harf", ur: "صرف حرف کی", en: "صرف حرف کی" }, { id: "none", ur: "کسی کی نہیں", en: "کسی کی نہیں" }]),
      qItem(5, "بچہ آم ___ ہے۔", "بچہ آم ___ ہے۔", "🥭", "khata", [{ id: "khata", ur: "کھاتا", en: "کھاتا" }, { id: "meetha", ur: "میٹھا اسم", en: "میٹھا" }, { id: "bazaar", ur: "بازار", en: "بازار" }, { id: "tokri", ur: "ٹوکری", en: "ٹوکری" }]),
      qItem(5, "کون سا جملہ درست ہے؟", "Which sentence is correct?", "📝", "ok", [{ id: "ok", ur: "علی کتاب پڑھتا ہے۔", en: "علی کتاب پڑھتا ہے۔" }, { id: "bad1", ur: "علی پڑھتا کتاب ہے۔", en: "علی پڑھتا کتاب ہے۔" }, { id: "bad2", ur: "کتاب علی پڑھتا۔", en: "کتاب علی پڑھتا۔" }, { id: "bad3", ur: "پڑھتا علی کتاب۔", en: "پڑھتا علی کتاب۔" }]),
      qItem(5, "کون سا لفظ اسم ہے؟", "Which word is a noun?", "🏠", "ghar", [{ id: "ghar", ur: "گھر", en: "گھر" }, { id: "jana", ur: "جانا", en: "جانا" }, { id: "bara", ur: "بڑا", en: "بڑا" }, { id: "tez", ur: "تیز", en: "تیز" }]),
      qItem(5, "لڑکی گانا ___ ہے۔", "لڑکی گانا ___ ہے۔", "🎵", "gati", [{ id: "gati", ur: "گاتی", en: "گاتی" }, { id: "geet", ur: "گیت", en: "گیت" }, { id: "achi", ur: "اچھی اسم", en: "اچھی" }, { id: "kamra", ur: "کمرہ", en: "کمرہ" }]),
      qItem(6, "“میٹھا آم” میں صفت کون سی ہے؟", "Which word is the adjective in میٹھا آم?", "🥭", "meetha", [{ id: "meetha", ur: "میٹھا", en: "میٹھا" }, { id: "aam", ur: "آم", en: "آم" }, { id: "khana", ur: "کھانا", en: "کھانا" }, { id: "jana", ur: "جانا", en: "جانا" }]),
      qItem(6, "فعل کی پہچان کیا ہے؟", "How do we recognise a verb?", "✍️", "kaam", [{ id: "kaam", ur: "اس سے کام کا پتہ چلتا ہے", en: "It shows an action" }, { id: "naam", ur: "اس سے صرف نام پتہ چلتا ہے", en: "It only shows a name" }, { id: "rang", ur: "اس سے صرف رنگ پتہ چلتا ہے", en: "It only shows a colour" }, { id: "none", ur: "کوئی پہچان نہیں", en: "There is no sign" }]),
      qItem(7, "“احمد تیز دوڑتا ہے” میں فعل کیا ہے؟", "What is the verb in احمد تیز دوڑتا ہے?", "🏃", "daurta", [{ id: "daurta", ur: "دوڑتا", en: "دوڑتا" }, { id: "ahmed", ur: "احمد", en: "احمد" }, { id: "tez", ur: "تیز", en: "تیز" }, { id: "hai", ur: "صرف ہے", en: "صرف ہے" }]),
      qItem(7, "اسم معرفہ کون سا ہے؟", "Which is a proper noun?", "🇵🇰", "pakistan", [{ id: "pakistan", ur: "پاکستان", en: "پاکستان" }, { id: "mulk", ur: "ملک", en: "ملک" }, { id: "shehar", ur: "شہر", en: "شہر" }, { id: "darya", ur: "دریا", en: "دریا" }]),
      qItem(7, "جملے کے آخر میں کیا لگاتے ہیں؟", "What do we put at the end of an Urdu sentence?", "۔", "khatma", [{ id: "khatma", ur: "ختمہ", en: "ختمہ" }, { id: "sawal", ur: "صرف سوالیہ", en: "صرف سوالیہ" }, { id: "coma", ur: "صرف سکتہ", en: "صرف سکتہ" }, { id: "none", ur: "کچھ نہیں", en: "کچھ نہیں" }]),
    ],
    matter: [
      qItem(5, "برف کس حالت میں ہے؟", "What state of matter is ice?", "🧊", "solid", [{ id: "solid", ur: "ٹھوس", en: "Solid" }, { id: "liquid", ur: "مائع", en: "Liquid" }, { id: "gas", ur: "گیس", en: "Gas" }, { id: "light", ur: "روشنی", en: "Light" }]),
      qItem(5, "پانی کس حالت میں ہے؟", "What state of matter is water?", "💧", "liquid", [{ id: "liquid", ur: "مائع", en: "Liquid" }, { id: "solid", ur: "ٹھوس", en: "Solid" }, { id: "gas", ur: "گیس", en: "Gas" }, { id: "stone", ur: "پتھر", en: "Stone" }]),
      qItem(5, "ہوا کس حالت میں ہے؟", "What state of matter is air?", "💨", "gas", [{ id: "gas", ur: "گیس", en: "Gas" }, { id: "solid", ur: "ٹھوس", en: "Solid" }, { id: "liquid", ur: "مائع", en: "Liquid" }, { id: "wood", ur: "لکڑی", en: "Wood" }]),
      qItem(5, "پانی گرم ہو کر کیا بنتا ہے؟", "What does water become when it boils?", "♨️", "steam", [{ id: "steam", ur: "بھاپ", en: "Steam" }, { id: "ice", ur: "برف", en: "Ice" }, { id: "stone", ur: "پتھر", en: "Stone" }, { id: "sand", ur: "ریت", en: "Sand" }]),
      qItem(5, "پانی ٹھنڈا ہو کر کیا بن سکتا ہے؟", "What can water become when it freezes?", "❄️", "ice", [{ id: "ice", ur: "برف", en: "Ice" }, { id: "steam", ur: "بھاپ", en: "Steam" }, { id: "smoke", ur: "دھواں", en: "Smoke" }, { id: "fire", ur: "آگ", en: "Fire" }]),
      qItem(5, "ٹھوس چیز کی شکل کیسی ہوتی ہے؟", "What is true of a solid?", "🧱", "shape", [{ id: "shape", ur: "اس کی اپنی شکل ہوتی ہے", en: "It has its own shape" }, { id: "flow", ur: "یہ ہمیشہ بہتی ہے", en: "It always flows" }, { id: "fill", ur: "یہ ہر برتن بھر دیتی ہے", en: "It fills every container as gas" }, { id: "none", ur: "اس کا کوئی وزن نہیں", en: "It has no weight" }]),
      qItem(5, "مائع کس میں ڈھل جاتا ہے؟", "What does a liquid take the shape of?", "🥛", "glass", [{ id: "glass", ur: "برتن کی", en: "Its container" }, { id: "sky", ur: "آسمان کی", en: "The sky" }, { id: "sun", ur: "سورج کی", en: "The sun" }, { id: "none", ur: "کسی کی نہیں", en: "Nothing" }]),
      qItem(5, "لکڑی کس حالت میں ہے؟", "What state of matter is wood?", "🪵", "solid", [{ id: "solid", ur: "ٹھوس", en: "Solid" }, { id: "liquid", ur: "مائع", en: "Liquid" }, { id: "gas", ur: "گیس", en: "Gas" }, { id: "sound", ur: "آواز", en: "Sound" }]),
      qItem(5, "دودھ کس حالت میں ہے؟", "What state of matter is milk?", "🥛", "liquid", [{ id: "liquid", ur: "مائع", en: "Liquid" }, { id: "solid", ur: "ٹھوس", en: "Solid" }, { id: "gas", ur: "گیس", en: "Gas" }, { id: "stone", ur: "پتھر", en: "Stone" }]),
      qItem(5, "بھاپ کس حالت میں ہے؟", "What state of matter is steam?", "♨️", "gas", [{ id: "gas", ur: "گیس", en: "Gas" }, { id: "solid", ur: "ٹھوس", en: "Solid" }, { id: "liquid", ur: "مائع", en: "Liquid" }, { id: "wood", ur: "لکڑی", en: "Wood" }]),
      qItem(6, "برف پگھل کر کیا بنتی ہے؟", "What does ice become when it melts?", "🧊", "water", [{ id: "water", ur: "پانی", en: "Water" }, { id: "steam", ur: "فوراً بھاپ", en: "Steam at once" }, { id: "stone", ur: "پتھر", en: "Stone" }, { id: "sand", ur: "ریت", en: "Sand" }]),
      qItem(6, "گیس کی شکل کیسی ہوتی ہے؟", "What is true of a gas?", "💨", "fill", [{ id: "fill", ur: "یہ برتن کی پوری جگہ بھر دیتی ہے", en: "It fills the whole container" }, { id: "shape", ur: "اس کی ہمیشہ اپنی شکل رہتی ہے", en: "It always keeps its own shape" }, { id: "hard", ur: "یہ ہمیشہ سخت ہوتی ہے", en: "It is always hard" }, { id: "none", ur: "اس کا کوئی وزن نہیں ہوتا", en: "It has no weight" }]),
      qItem(7, "پانی کا نقطہ ابال تقریباً کتنا ہے؟", "What is the boiling point of water?", "🌡️", "100", [{ id: "100", ur: "۱۰۰ ڈگری سینٹی گریڈ", en: "100°C" }, { id: "0", ur: "۰ ڈگری", en: "0°C" }, { id: "50", ur: "۵۰ ڈگری", en: "50°C" }, { id: "10", ur: "۱۰ ڈگری", en: "10°C" }]),
      qItem(7, "مادہ کی تین عام حالتیں کون سی ہیں؟", "What are the three common states of matter?", "🔬", "three", [{ id: "three", ur: "ٹھوس، مائع، گیس", en: "Solid, liquid and gas" }, { id: "two", ur: "صرف ٹھوس اور مائع", en: "Only solid and liquid" }, { id: "light", ur: "صرف روشنی اور آواز", en: "Only light and sound" }, { id: "one", ur: "صرف ہوا", en: "Only air" }]),
      qItem(7, "پانی جم کر برف بننا کیا کہلاتا ہے؟", "What is it called when water freezes into ice?", "❄️", "freeze", [{ id: "freeze", ur: "جمنا", en: "Freezing" }, { id: "boil", ur: "ابلنا", en: "Boiling" }, { id: "melt", ur: "پگھلنا", en: "Melting" }, { id: "evap", ur: "بخارات بننا", en: "Evaporation" }]),
    ],
    earth: [
      qItem(5, "ہمیں روشنی اور گرمی کون دیتا ہے؟", "What gives us light and heat?", "☀️", "sun", [{ id: "sun", ur: "سورج", en: "The Sun" }, { id: "moon", ur: "چاند", en: "The Moon" }, { id: "star", ur: "صرف رات کا تارا", en: "Only a night star" }, { id: "cloud", ur: "بادل", en: "A cloud" }]),
      qItem(5, "زمین کس کے گرد گھومتی ہے؟", "What does the Earth move around?", "🌍", "sun", [{ id: "sun", ur: "سورج", en: "The Sun" }, { id: "moon", ur: "چاند", en: "The Moon" }, { id: "mars", ur: "مریخ", en: "Mars" }, { id: "cloud", ur: "بادل", en: "A cloud" }]),
      qItem(5, "چاند زمین کے گرد کیوں روشن نظر آتا ہے؟", "Why does the Moon look bright?", "🌙", "reflect", [{ id: "reflect", ur: "سورج کی روشنی منعکس کرتا ہے", en: "It reflects sunlight" }, { id: "fire", ur: "چاند خود آگ ہے", en: "The Moon is fire" }, { id: "lamp", ur: "اس پر بلب ہیں", en: "It has lamps" }, { id: "star", ur: "یہ خود سورج ہے", en: "It is a sun" }]),
      qItem(5, "دن اور رات کیوں ہوتے ہیں؟", "Why do we have day and night?", "🌎", "spin", [{ id: "spin", ur: "زمین اپنے محور پر گھومتی ہے", en: "Earth spins on its axis" }, { id: "sunhide", ur: "سورج چھپ جاتا ہے", en: "The Sun hides" }, { id: "moon", ur: "چاند سورج بن جاتا ہے", en: "The Moon becomes the Sun" }, { id: "cloud", ur: "بادل سورج کھا لیتے ہیں", en: "Clouds eat the Sun" }]),
      qItem(5, "ہم کس سیارے پر رہتے ہیں؟", "Which planet do we live on?", "🌍", "earth", [{ id: "earth", ur: "زمین", en: "Earth" }, { id: "mars", ur: "مریخ", en: "Mars" }, { id: "moon", ur: "چاند", en: "Moon" }, { id: "sun", ur: "سورج", en: "Sun" }]),
      qItem(5, "سورج کیا ہے؟", "What is the Sun?", "☀️", "star", [{ id: "star", ur: "ایک ستارہ", en: "A star" }, { id: "planet", ur: "ایک سیارہ", en: "A planet" }, { id: "moon", ur: "ایک چاند", en: "A moon" }, { id: "cloud", ur: "ایک بادل", en: "A cloud" }]),
      qItem(5, "ایک سال میں زمین کیا کرتی ہے؟", "What does Earth do in one year?", "🗓️", "orbit", [{ id: "orbit", ur: "سورج کا ایک چکر لگاتی ہے", en: "It goes once around the Sun" }, { id: "stop", ur: "رک جاتی ہے", en: "It stops" }, { id: "moon", ur: "چاند بن جاتی ہے", en: "It becomes the Moon" }, { id: "small", ur: "چھوٹی ہو جاتی ہے", en: "It becomes smaller" }]),
      qItem(5, "آسمان پر رات کو کیا نظر آتے ہیں؟", "What do we see in the night sky?", "⭐", "stars", [{ id: "stars", ur: "ستارے", en: "Stars" }, { id: "fish", ur: "مچھلیاں", en: "Fish" }, { id: "trees", ur: "درخت", en: "Trees" }, { id: "cars", ur: "گاڑیاں", en: "Cars" }]),
      qItem(5, "زمین کی شکل کیسی ہے؟", "What is the shape of the Earth?", "🌍", "sphere", [{ id: "sphere", ur: "گول / کرہ نما", en: "Round, like a sphere" }, { id: "flat", ur: "بالکل چپٹی", en: "Completely flat" }, { id: "square", ur: "مربع", en: "Square" }, { id: "triangle", ur: "مثلث", en: "Triangle" }]),
      qItem(5, "چاند زمین کا کیا ہے؟", "What is the Moon to the Earth?", "🌙", "sat", [{ id: "sat", ur: "قدرتی سیارچہ", en: "A natural satellite" }, { id: "star", ur: "ایک ستارہ", en: "A star" }, { id: "sun", ur: "ایک سورج", en: "A sun" }, { id: "planet", ur: "ایک سیارہ", en: "A planet" }]),
      qItem(6, "موسم کس وجہ سے بدلتے ہیں؟", "Why do seasons change?", "🍂", "tilt", [{ id: "tilt", ur: "زمین جھکی ہوئی سورج کے گرد گھومتی ہے", en: "Earth is tilted as it orbits the Sun" }, { id: "moon", ur: "چاند رنگ بدلتا ہے", en: "The Moon changes colour" }, { id: "cloud", ur: "بادل سو جاتے ہیں", en: "Clouds fall asleep" }, { id: "stop", ur: "زمین رک جاتی ہے", en: "Earth stops moving" }]),
      qItem(6, "نظام شمسی میں زمین سورج سے کون سے نمبر پر ہے؟", "Earth is which planet from the Sun?", "🌍", "third", [{ id: "third", ur: "تیسرا", en: "Third" }, { id: "first", ur: "پہلا", en: "First" }, { id: "fifth", ur: "پانچواں", en: "Fifth" }, { id: "eighth", ur: "آٹھواں", en: "Eighth" }]),
      qItem(7, "کشش ثقل ہمیں کیا کرتی ہے؟", "What does gravity do?", "🍎", "pull", [{ id: "pull", ur: "زمین کی طرف کھینچتی ہے", en: "It pulls us toward Earth" }, { id: "push", ur: "ہمیں خلا میں دھکیلتی ہے", en: "It pushes us into space" }, { id: "light", ur: "صرف روشنی دیتی ہے", en: "It only gives light" }, { id: "none", ur: "کچھ نہیں کرتی", en: "It does nothing" }]),
      qItem(7, "سورج کے گرد کتنے سیارے گھومتے ہیں؟", "How many planets orbit the Sun?", "🪐", "eight", [{ id: "eight", ur: "آٹھ", en: "Eight" }, { id: "five", ur: "پانچ", en: "Five" }, { id: "nine", ur: "نو بشمول سورج", en: "Nine including the Sun" }, { id: "two", ur: "دو", en: "Two" }]),
      qItem(7, "چاند کا ایک چکر تقریباً کتنے دن کا ہوتا ہے؟", "About how long is one Moon cycle?", "🌙", "29", [{ id: "29", ur: "۲۹ سے ۳۰ دن", en: "29 to 30 days" }, { id: "7", ur: "۷ دن", en: "7 days" }, { id: "365", ur: "۳۶۵ دن", en: "365 days" }, { id: "1", ur: "ایک دن", en: "One day" }]),
    ],
    science: [
      qItem(6, "پودے اپنا کھانا کہاں بناتے ہیں؟", "Where do plants make their food?", "🍃", "leaf", [{ id: "leaf", ur: "پتوں میں", en: "In the leaves" }, { id: "root", ur: "صرف جڑ میں", en: "Only in the roots" }, { id: "flower", ur: "صرف پھول میں", en: "Only in the flower" }, { id: "soil", ur: "صرف مٹی میں", en: "Only in the soil" }]),
      qItem(6, "انسان سانس کس عضو سے لیتا ہے؟", "Which organs do we breathe with?", "🫁", "lungs", [{ id: "lungs", ur: "پھیپھڑے", en: "Lungs" }, { id: "heart", ur: "دل", en: "Heart" }, { id: "stomach", ur: "معدہ", en: "Stomach" }, { id: "bone", ur: "ہڈی", en: "Bone" }]),
      qItem(6, "خون جسم میں کون پمپ کرتا ہے؟", "Which organ pumps blood?", "❤️", "heart", [{ id: "heart", ur: "دل", en: "Heart" }, { id: "lungs", ur: "پھیپھڑے", en: "Lungs" }, { id: "brain", ur: "دماغ", en: "Brain" }, { id: "skin", ur: "جلد", en: "Skin" }]),
      qItem(6, "سایہ کب بنتا ہے؟", "When is a shadow formed?", "🌑", "block", [{ id: "block", ur: "جب روشنی رک جائے", en: "When light is blocked" }, { id: "dark", ur: "صرف اندھیرے کمرے میں", en: "Only in a dark room" }, { id: "water", ur: "صرف پانی میں", en: "Only in water" }, { id: "night", ur: "صرف رات کو", en: "Only at night" }]),
      qItem(6, "قوت کیا کر سکتی ہے؟", "What can a force do?", "🧲", "move", [{ id: "move", ur: "چیز کو حرکت یا روک سکتی ہے", en: "Move or stop an object" }, { id: "colour", ur: "صرف رنگ بدل سکتی ہے", en: "Only change colour" }, { id: "name", ur: "صرف نام بدل سکتی ہے", en: "Only change a name" }, { id: "none", ur: "کچھ نہیں", en: "Nothing" }]),
      qItem(6, "پودے روشنی میں کھانا بنانے کو کیا کہتے ہیں؟", "What is food-making in plants called?", "🌱", "photo", [{ id: "photo", ur: "ضیائی تالیف", en: "Photosynthesis" }, { id: "digest", ur: "ہاضمہ", en: "Digestion" }, { id: "freeze", ur: "جمنا", en: "Freezing" }, { id: "melt", ur: "پگھلنا", en: "Melting" }]),
      qItem(7, "نظام شمسی کا مرکز کیا ہے؟", "What is at the centre of the solar system?", "☀️", "sun", [{ id: "sun", ur: "سورج", en: "The Sun" }, { id: "earth", ur: "زمین", en: "Earth" }, { id: "moon", ur: "چاند", en: "The Moon" }, { id: "mars", ur: "مریخ", en: "Mars" }]),
      qItem(7, "آلودگی کم کرنے کا اچھا طریقہ کیا ہے؟", "Which habit reduces pollution?", "🌳", "trees", [{ id: "trees", ur: "درخت لگانا اور کچرا کم کرنا", en: "Plant trees and reduce waste" }, { id: "burn", ur: "کچرا جلانا", en: "Burn rubbish" }, { id: "waste", ur: "پانی ضائع کرنا", en: "Waste water" }, { id: "litter", ur: "سڑک پر کچرا پھینکنا", en: "Throw litter on the road" }]),
      qItem(7, "ہڈیاں جسم کو کیا دیتی ہیں؟", "What do bones give the body?", "🦴", "shape", [{ id: "shape", ur: "شکل اور سہارا", en: "Shape and support" }, { id: "food", ur: "صرف کھانا", en: "Only food" }, { id: "light", ur: "صرف روشنی", en: "Only light" }, { id: "sound", ur: "صرف آواز", en: "Only sound" }]),
      qItem(7, "روشنی کس رفتار سے سفر کرتی ہے؟", "How does light travel?", "💡", "straight", [{ id: "straight", ur: "سیدھی لکیروں میں", en: "In straight lines" }, { id: "curve", ur: "صرف گول دائروں میں", en: "Only in circles" }, { id: "stop", ur: "یہ سفر نہیں کرتی", en: "It does not travel" }, { id: "sound", ur: "آواز بن کر", en: "As sound" }]),
      qItem(6, "پودے سانس لینے کے لیے کیا لیتے ہیں؟", "What gas do plants take in to make food?", "🌿", "co2", [{ id: "co2", ur: "کاربن ڈائی آکسائیڈ", en: "Carbon dioxide" }, { id: "oxygen", ur: "صرف آکسیجن", en: "Only oxygen" }, { id: "smoke", ur: "دھواں", en: "Smoke" }, { id: "dust", ur: "صرف دھول", en: "Only dust" }]),
      qItem(6, "مقناطیس کس چیز کو کھینچتا ہے؟", "What does a magnet attract?", "🧲", "iron", [{ id: "iron", ur: "لوہا", en: "Iron" }, { id: "wood", ur: "لکڑی", en: "Wood" }, { id: "paper", ur: "کاغذ", en: "Paper" }, { id: "plastic", ur: "پلاسٹک", en: "Plastic" }]),
      qItem(6, "ہمیں صاف پانی کیوں پینا چاہیے؟", "Why should we drink clean water?", "💧", "health", [{ id: "health", ur: "بیماری سے بچنے کے لیے", en: "To stay free from disease" }, { id: "colour", ur: "صرف رنگ کے لیے", en: "Only for colour" }, { id: "game", ur: "صرف کھیل کے لیے", en: "Only for games" }, { id: "none", ur: "کوئی وجہ نہیں", en: "No reason" }]),
      qItem(7, "بجلی کا اچھا موصل کون سا ہے؟", "Which material is a good conductor of electricity?", "🔌", "copper", [{ id: "copper", ur: "تانبا", en: "Copper" }, { id: "rubber", ur: "ربڑ", en: "Rubber" }, { id: "wood", ur: "خشک لکڑی", en: "Dry wood" }, { id: "plastic", ur: "پلاسٹک", en: "Plastic" }]),
      qItem(7, "خوراک کا سفر معدے میں کس عمل سے ہوتا ہے؟", "What process breaks down food in the body?", "🍽️", "digest", [{ id: "digest", ur: "ہاضمہ", en: "Digestion" }, { id: "freeze", ur: "جمنا", en: "Freezing" }, { id: "photo", ur: "ضیائی تالیف", en: "Photosynthesis" }, { id: "melt", ur: "پگھلنا", en: "Melting" }]),
      qItem(7, "ماحول کو صاف رکھنے کا طریقہ کیا ہے؟", "Which action keeps the environment clean?", "♻️", "recycle", [{ id: "recycle", ur: "کچرا الگ کرنا اور ری سائیکل", en: "Separate waste and recycle" }, { id: "burn", ur: "پلاسٹک جلانا", en: "Burn plastic" }, { id: "river", ur: "ندی میں کچرا پھینکنا", en: "Throw rubbish in a river" }, { id: "waste", ur: "پانی کھلا چھوڑنا", en: "Leave taps running" }]),
      qItem(7, "آواز کیسے پیدا ہوتی ہے؟", "How is sound produced?", "🔔", "vibrate", [{ id: "vibrate", ur: "چیز کے تھرکنے سے", en: "By vibration" }, { id: "colour", ur: "رنگ بدلنے سے", en: "By changing colour" }, { id: "smell", ur: "خوشبو سے", en: "By smell" }, { id: "none", ur: "بغیر حرکت کے", en: "Without any movement" }]),
      qItem(6, "ہمیں سانس لینے کے لیے کون سی گیس چاہیے؟", "Which gas do we need to breathe?", "🫁", "oxygen", [{ id: "oxygen", ur: "آکسیجن", en: "Oxygen" }, { id: "smoke", ur: "دھواں", en: "Smoke" }, { id: "dust", ur: "صرف دھول", en: "Only dust" }, { id: "none", ur: "کوئی گیس نہیں", en: "No gas" }]),
      qItem(6, "پودے دن میں کون سی گیس خارج کرتے ہیں؟", "Which gas do plants give out in daylight?", "🌳", "oxygen", [{ id: "oxygen", ur: "آکسیجن", en: "Oxygen" }, { id: "smoke", ur: "دھواں", en: "Smoke" }, { id: "dust", ur: "دھول", en: "Dust" }, { id: "none", ur: "کوئی گیس نہیں", en: "No gas" }]),
    ],
    social: [
      qItem(6, "پاکستان کے کتنے صوبے ہیں؟", "How many provinces does Pakistan have?", "🗺️", "four", [{ id: "four", ur: "چار", en: "Four" }, { id: "two", ur: "دو", en: "Two" }, { id: "six", ur: "چھ", en: "Six" }, { id: "one", ur: "ایک", en: "One" }]),
      qItem(6, "پنجاب کا دارالحکومت کون سا ہے؟", "What is the capital of Punjab?", "🏙️", "lahore", [{ id: "lahore", ur: "لاہور", en: "Lahore" }, { id: "karachi", ur: "کراچی", en: "Karachi" }, { id: "peshawar", ur: "پشاور", en: "Peshawar" }, { id: "quetta", ur: "کوئٹہ", en: "Quetta" }]),
      qItem(6, "سندھ کا دارالحکومت کون سا ہے؟", "What is the capital of Sindh?", "🏙️", "karachi", [{ id: "karachi", ur: "کراچی", en: "Karachi" }, { id: "lahore", ur: "لاہور", en: "Lahore" }, { id: "multan", ur: "ملتان", en: "Multan" }, { id: "quetta", ur: "کوئٹہ", en: "Quetta" }]),
      qItem(6, "خیبر پختونخوا کا دارالحکومت کون سا ہے؟", "What is the capital of Khyber Pakhtunkhwa?", "🏙️", "peshawar", [{ id: "peshawar", ur: "پشاور", en: "Peshawar" }, { id: "quetta", ur: "کوئٹہ", en: "Quetta" }, { id: "lahore", ur: "لاہور", en: "Lahore" }, { id: "karachi", ur: "کراچی", en: "Karachi" }]),
      qItem(6, "بلوچستان کا دارالحکومت کون سا ہے؟", "What is the capital of Balochistan?", "🏙️", "quetta", [{ id: "quetta", ur: "کوئٹہ", en: "Quetta" }, { id: "peshawar", ur: "پشاور", en: "Peshawar" }, { id: "islamabad", ur: "اسلام آباد", en: "Islamabad" }, { id: "lahore", ur: "لاہور", en: "Lahore" }]),
      qItem(6, "پاکستان کا دارالحکومت کون سا ہے؟", "What is the capital of Pakistan?", "🇵🇰", "islamabad", [{ id: "islamabad", ur: "اسلام آباد", en: "Islamabad" }, { id: "lahore", ur: "لاہور", en: "Lahore" }, { id: "karachi", ur: "کراچی", en: "Karachi" }, { id: "peshawar", ur: "پشاور", en: "Peshawar" }]),
      qItem(6, "نقشے پر شمال کس طرف ہوتا ہے؟", "Which way is north on a map?", "🧭", "up", [{ id: "up", ur: "اوپر", en: "Up" }, { id: "down", ur: "نیچے", en: "Down" }, { id: "left", ur: "بائیں", en: "Left" }, { id: "right", ur: "دائیں", en: "Right" }]),
      qItem(7, "پاکستان کب آزاد ہوا؟", "When did Pakistan become independent?", "🇵🇰", "1947", [{ id: "1947", ur: "۱۹۴۷", en: "1947" }, { id: "1857", ur: "۱۸۵۷", en: "1857" }, { id: "1965", ur: "۱۹۶۵", en: "1965" }, { id: "2000", ur: "۲۰۰۰", en: "2000" }]),
      qItem(7, "قائد اعظم کون تھے؟", "Who was Quaid-e-Azam?", "🌟", "jinnah", [{ id: "jinnah", ur: "محمد علی جناح", en: "Muhammad Ali Jinnah" }, { id: "iqbal", ur: "صرف شاعر", en: "Only a poet" }, { id: "tipu", ur: "ٹیپو سلطان", en: "Tipu Sultan" }, { id: "babur", ur: "بابر", en: "Babur" }]),
      qItem(7, "پاکستان کا ہمسایہ ملک کون سا ہے؟", "Which country is a neighbour of Pakistan?", "🌏", "china", [{ id: "china", ur: "چین", en: "China" }, { id: "japan", ur: "جاپان", en: "Japan" }, { id: "egypt", ur: "مصر", en: "Egypt" }, { id: "uk", ur: "برطانیہ", en: "UK" }]),
      qItem(6, "پاکستان کے جنوب میں کون سا سمندر ہے؟", "Which sea is to the south of Pakistan?", "🌊", "arabian", [{ id: "arabian", ur: "بحیرہ عرب", en: "Arabian Sea" }, { id: "caspian", ur: "بحیرہ کیسپین", en: "Caspian Sea" }, { id: "red", ur: "بحیرہ احمر", en: "Red Sea" }, { id: "black", ur: "بحیرہ اسود", en: "Black Sea" }]),
      qItem(6, "پاکستان کا سب سے لمبا دریا کون سا ہے؟", "What is the longest river in Pakistan?", "🏞️", "indus", [{ id: "indus", ur: "دریائے سندھ", en: "River Indus" }, { id: "ravi", ur: "راوی", en: "Ravi" }, { id: "chenab", ur: "چناب", en: "Chenab" }, { id: "kabul", ur: "کابل", en: "Kabul" }]),
      qItem(6, "نقشے پر جنوب کس طرف ہوتا ہے؟", "Which way is south on a map?", "🧭", "down", [{ id: "down", ur: "نیچے", en: "Down" }, { id: "up", ur: "اوپر", en: "Up" }, { id: "left", ur: "بائیں", en: "Left" }, { id: "right", ur: "دائیں", en: "Right" }]),
      qItem(6, "گلگت بلتستان کس کے لیے مشہور ہے؟", "What is Gilgit-Baltistan famous for?", "🏔️", "k2", [{ id: "k2", ur: "اونچے پہاڑ جیسے کے ٹو", en: "High mountains such as K2" }, { id: "desert", ur: "صرف صحرا", en: "Only desert" }, { id: "sea", ur: "سمندر کا کنارہ", en: "A sea coast" }, { id: "plain", ur: "صرف میدان", en: "Only plains" }]),
      qItem(7, "پاکستان کی قومی زبان کیا ہے؟", "What is the national language of Pakistan?", "🗣️", "urdu", [{ id: "urdu", ur: "اردو", en: "Urdu" }, { id: "arabic", ur: "عربی", en: "Arabic" }, { id: "french", ur: "فرانسیسی", en: "French" }, { id: "chinese", ur: "چینی", en: "Chinese" }]),
      qItem(7, "یوم آزادی کب منایا جاتا ہے؟", "When is Independence Day celebrated?", "🇵🇰", "aug14", [{ id: "aug14", ur: "۱۴ اگست", en: "14 August" }, { id: "mar23", ur: "۲۳ مارچ", en: "23 March" }, { id: "dec25", ur: "۲۵ دسمبر", en: "25 December" }, { id: "nov9", ur: "۹ نومبر", en: "9 November" }]),
      qItem(7, "قرار داد پاکستان کب منظور ہوئی؟", "When was the Pakistan Resolution passed?", "📜", "1940", [{ id: "1940", ur: "۱۹۴۰", en: "1940" }, { id: "1947", ur: "۱۹۴۷", en: "1947" }, { id: "1857", ur: "۱۸۵۷", en: "1857" }, { id: "1965", ur: "۱۹۶۵", en: "1965" }]),
      qItem(7, "پاکستان کے مغرب میں کون سا ملک ہے؟", "Which country is to the west of Pakistan?", "🗺️", "iran", [{ id: "iran", ur: "ایران", en: "Iran" }, { id: "india", ur: "بھارت", en: "India" }, { id: "china", ur: "چین", en: "China" }, { id: "nepal", ur: "نیپال", en: "Nepal" }]),
    ],
    geometry: [
      qItem(6, "مثلث کے کتنے کونے ہوتے ہیں؟", "How many corners does a triangle have?", "🔺", "3", [{ id: "3", ur: "۳", en: "3" }, { id: "4", ur: "۴", en: "4" }, { id: "2", ur: "۲", en: "2" }, { id: "5", ur: "۵", en: "5" }]),
      qItem(6, "مربع کی کتنی برابر ضلعیں ہوتی ہیں؟", "How many equal sides does a square have?", "⬛", "4", [{ id: "4", ur: "۴", en: "4" }, { id: "3", ur: "۳", en: "3" }, { id: "2", ur: "۲", en: "2" }, { id: "6", ur: "۶", en: "6" }]),
      qItem(6, "دائرے کا مرکز سے کنارے تک فاصلہ کیا ہے؟", "What is the distance from the centre to the edge of a circle?", "⚪", "radius", [{ id: "radius", ur: "رداس", en: "Radius" }, { id: "side", ur: "ضلع", en: "Side" }, { id: "corner", ur: "کونا", en: "Corner" }, { id: "angle", ur: "صرف زاویہ", en: "Only an angle" }]),
      qItem(6, "قائمہ زاویہ کتنے درجے کا ہوتا ہے؟", "How many degrees is a right angle?", "📐", "90", [{ id: "90", ur: "۹۰", en: "90" }, { id: "45", ur: "۴۵", en: "45" }, { id: "180", ur: "۱۸۰", en: "180" }, { id: "60", ur: "۶۰", en: "60" }]),
      qItem(6, "مستطیل کے کتنے کونے ہوتے ہیں؟", "How many corners does a rectangle have?", "▭", "4", [{ id: "4", ur: "۴", en: "4" }, { id: "3", ur: "۳", en: "3" }, { id: "5", ur: "۵", en: "5" }, { id: "0", ur: "۰", en: "0" }]),
      qItem(7, "مربع کا رقبہ کیسے نکالتے ہیں؟", "How do we find the area of a square?", "⬛", "side", [{ id: "side", ur: "ضلع × ضلع", en: "Side × side" }, { id: "add", ur: "ضلع + ضلع", en: "Side + side" }, { id: "half", ur: "ضلع ÷ ۲", en: "Side ÷ 2" }, { id: "one", ur: "صرف ایک ضلع", en: "Only one side" }]),
      qItem(7, "مثلث کے زاویوں کا مجموعہ کتنا ہے؟", "What is the sum of angles in a triangle?", "🔺", "180", [{ id: "180", ur: "۱۸۰", en: "180" }, { id: "90", ur: "۹۰", en: "90" }, { id: "360", ur: "۳۶۰", en: "360" }, { id: "100", ur: "۱۰۰", en: "100" }]),
      qItem(7, "دائرے کے گرد فاصلہ کیا کہلاتا ہے؟", "What is the distance around a circle called?", "⚪", "circ", [{ id: "circ", ur: "محیط", en: "Circumference" }, { id: "area", ur: "رقبہ", en: "Area" }, { id: "radius", ur: "رداس", en: "Radius" }, { id: "side", ur: "ضلع", en: "Side" }]),
      qItem(6, "مربع کی تمام ضلعیں کیسی ہوتی ہیں؟", "What is true of the sides of a square?", "⬛", "equal", [{ id: "equal", ur: "سب برابر ہوتی ہیں", en: "All sides are equal" }, { id: "diff", ur: "سب مختلف ہوتی ہیں", en: "All sides are different" }, { id: "none", ur: "کوئی ضلع نہیں ہوتی", en: "There are no sides" }, { id: "curve", ur: "سب گول ہوتی ہیں", en: "All sides are curved" }]),
      qItem(6, "دائرے کا قطر رداس سے کتنا ہوتا ہے؟", "How does the diameter compare with the radius?", "⚪", "double", [{ id: "double", ur: "دگنا", en: "Twice as long" }, { id: "half", ur: "آدھا", en: "Half as long" }, { id: "same", ur: "برابر", en: "The same" }, { id: "triple", ur: "تین گنا", en: "Three times" }]),
      qItem(6, "مستطیل کی مقابل ضلعیں کیسی ہوتی ہیں؟", "What is true of opposite sides of a rectangle?", "▭", "equal", [{ id: "equal", ur: "برابر ہوتی ہیں", en: "They are equal" }, { id: "curve", ur: "گول ہوتی ہیں", en: "They are curved" }, { id: "none", ur: "ہوتی ہی نہیں", en: "They do not exist" }, { id: "three", ur: "صرف تین ہوتی ہیں", en: "There are only three" }]),
      qItem(7, "مستطیل کا رقبہ کیسے نکالتے ہیں؟", "How do we find the area of a rectangle?", "▭", "lb", [{ id: "lb", ur: "لمبائی × چوڑائی", en: "Length × width" }, { id: "add", ur: "لمبائی + چوڑائی", en: "Length + width" }, { id: "one", ur: "صرف لمبائی", en: "Only the length" }, { id: "half", ur: "لمبائی ÷ ۲", en: "Length ÷ 2" }]),
      qItem(7, "مربع کا احاطہ کیسے نکالتے ہیں؟", "How do we find the perimeter of a square?", "⬛", "four", [{ id: "four", ur: "۴ × ضلع", en: "4 × side" }, { id: "side", ur: "ضلع × ضلع", en: "Side × side" }, { id: "two", ur: "صرف ۲ × ضلع", en: "Only 2 × side" }, { id: "one", ur: "صرف ایک ضلع", en: "Only one side" }]),
      qItem(7, "ایک مکمل چکر کتنے درجے کا ہوتا ہے؟", "How many degrees are in a full turn?", "🔄", "360", [{ id: "360", ur: "۳۶۰", en: "360" }, { id: "180", ur: "۱۸۰", en: "180" }, { id: "90", ur: "۹۰", en: "90" }, { id: "100", ur: "۱۰۰", en: "100" }]),
      qItem(7, "قائمہ زاویے سے چھوٹا زاویہ کیا کہلاتا ہے؟", "What is an angle smaller than a right angle called?", "📐", "acute", [{ id: "acute", ur: "حادہ زاویہ", en: "Acute angle" }, { id: "obtuse", ur: "منفرجہ زاویہ", en: "Obtuse angle" }, { id: "straight", ur: "مستقیم زاویہ", en: "Straight angle" }, { id: "full", ur: "مکمل چکر", en: "A full turn" }]),
      qItem(6, "مثلث کی کتنی ضلعیں ہوتی ہیں؟", "How many sides does a triangle have?", "🔺", "3", [{ id: "3", ur: "۳", en: "3" }, { id: "4", ur: "۴", en: "4" }, { id: "2", ur: "۲", en: "2" }, { id: "5", ur: "۵", en: "5" }]),
      qItem(6, "کون سی شکل گول ہوتی ہے؟", "Which shape is round?", "⚪", "circle", [{ id: "circle", ur: "دائرہ", en: "Circle" }, { id: "square", ur: "مربع", en: "Square" }, { id: "triangle", ur: "مثلث", en: "Triangle" }, { id: "rect", ur: "مستطیل", en: "Rectangle" }]),
    ],
    money: [
      qItem(4, "پاکستان کی کرنسی کیا ہے؟", "What is Pakistan's currency?", "💵", "rupee", [{ id: "rupee", ur: "روپیہ", en: "Rupee" }, { id: "dollar", ur: "ڈالر", en: "Dollar" }, { id: "riyal", ur: "ریال", en: "Riyal" }, { id: "pound", ur: "پاؤنڈ", en: "Pound" }]),
      qItem(4, "ایک روپے میں کتنے پیسے ہوتے ہیں؟", "How many paisa are in one rupee?", "🪙", "100", [{ id: "100", ur: "۱۰۰", en: "100" }, { id: "10", ur: "۱۰", en: "10" }, { id: "50", ur: "۵۰", en: "50" }, { id: "20", ur: "۲۰", en: "20" }]),
      qItem(4, "۱۰ روپے اور ۵ روپے کتنے ہوئے؟", "10 rupees and 5 rupees make how many?", "💵", "15", [{ id: "15", ur: "۱۵", en: "15" }, { id: "10", ur: "۱۰", en: "10" }, { id: "5", ur: "۵", en: "5" }, { id: "20", ur: "۲۰", en: "20" }]),
      qItem(4, "۲۰ روپے میں سے ۷ روپے خرچ کیے تو کتنے بچے؟", "If you spend 7 rupees from 20, how many are left?", "🪙", "13", [{ id: "13", ur: "۱۳", en: "13" }, { id: "12", ur: "۱۲", en: "12" }, { id: "27", ur: "۲۷", en: "27" }, { id: "7", ur: "۷", en: "7" }]),
      qItem(4, "دو ۵ روپے کے سکے کتنے روپے ہیں؟", "Two 5-rupee coins make how many rupees?", "🪙", "10", [{ id: "10", ur: "۱۰", en: "10" }, { id: "5", ur: "۵", en: "5" }, { id: "15", ur: "۱۵", en: "15" }, { id: "2", ur: "۲", en: "2" }]),
      qItem(4, "۵۰ روپے کا نوٹ اور ۲۰ روپے کتنے ہوئے؟", "A 50-rupee note and 20 rupees make how many?", "💵", "70", [{ id: "70", ur: "۷۰", en: "70" }, { id: "60", ur: "۶۰", en: "60" }, { id: "50", ur: "۵۰", en: "50" }, { id: "30", ur: "۳۰", en: "30" }]),
      qItem(4, "۱۰۰ روپے میں سے ۴۰ روپے خرچ کیے تو کتنے بچے؟", "If you spend 40 from 100 rupees, how many are left?", "💵", "60", [{ id: "60", ur: "۶۰", en: "60" }, { id: "40", ur: "۴۰", en: "40" }, { id: "140", ur: "۱۴۰", en: "140" }, { id: "50", ur: "۵۰", en: "50" }]),
      qItem(4, "چار ۱۰ روپے کے نوٹ کتنے روپے ہیں؟", "Four 10-rupee notes make how many rupees?", "💵", "40", [{ id: "40", ur: "۴۰", en: "40" }, { id: "10", ur: "۱۰", en: "10" }, { id: "30", ur: "۳۰", en: "30" }, { id: "14", ur: "۱۴", en: "14" }]),
      qItem(4, "دو ۲۰ روپے کے نوٹ کتنے روپے ہیں؟", "Two 20-rupee notes make how many rupees?", "💵", "40", [{ id: "40", ur: "۴۰", en: "40" }, { id: "20", ur: "۲۰", en: "20" }, { id: "30", ur: "۳۰", en: "30" }, { id: "10", ur: "۱۰", en: "10" }]),
      qItem(4, "۵۰ روپے میں سے ۲۰ روپے خرچ کیے تو کتنے بچے؟", "If you spend 20 from 50 rupees, how many are left?", "🪙", "30", [{ id: "30", ur: "۳۰", en: "30" }, { id: "20", ur: "۲۰", en: "20" }, { id: "70", ur: "۷۰", en: "70" }, { id: "25", ur: "۲۵", en: "25" }]),
      qItem(5, "تین ۵۰ روپے کے نوٹ کتنے روپے ہیں؟", "Three 50-rupee notes make how many rupees?", "💵", "150", [{ id: "150", ur: "۱۵۰", en: "150" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "50", ur: "۵۰", en: "50" }, { id: "200", ur: "۲۰۰", en: "200" }]),
      qItem(5, "۱۰۰ روپے میں سے ۳۵ روپے خرچ کیے تو کتنے بچے؟", "If you spend 35 from 100 rupees, how many are left?", "💵", "65", [{ id: "65", ur: "۶۵", en: "65" }, { id: "35", ur: "۳۵", en: "35" }, { id: "75", ur: "۷۵", en: "75" }, { id: "55", ur: "۵۵", en: "55" }]),
      qItem(6, "دو ۱۰۰ روپے اور ایک ۵۰ روپے کتنے ہوئے؟", "Two 100-rupee notes and one 50-rupee note make how many?", "💵", "250", [{ id: "250", ur: "۲۵۰", en: "250" }, { id: "200", ur: "۲۰۰", en: "200" }, { id: "150", ur: "۱۵۰", en: "150" }, { id: "300", ur: "۳۰۰", en: "300" }]),
      qItem(6, "۵۰۰ روپے میں سے ۱۲۵ روپے خرچ کیے تو کتنے بچے؟", "If you spend 125 from 500 rupees, how many are left?", "💵", "375", [{ id: "375", ur: "۳۷۵", en: "375" }, { id: "125", ur: "۱۲۵", en: "125" }, { id: "400", ur: "۴۰۰", en: "400" }, { id: "350", ur: "۳۵۰", en: "350" }]),
      qItem(7, "ایک درجن میں کتنی چیزیں ہوتی ہیں؟", "How many items are in a dozen?", "🥚", "12", [{ id: "12", ur: "۱۲", en: "12" }, { id: "10", ur: "۱۰", en: "10" }, { id: "6", ur: "۶", en: "6" }, { id: "20", ur: "۲۰", en: "20" }]),
      qItem(7, "اگر ایک قلم ۲۰ روپے کا ہے تو ۵ قلم کتنے کے ہوں گے؟", "If one pen costs 20 rupees, what do 5 pens cost?", "🖊️", "100", [{ id: "100", ur: "۱۰۰", en: "100" }, { id: "25", ur: "۲۵", en: "25" }, { id: "80", ur: "۸۰", en: "80" }, { id: "120", ur: "۱۲۰", en: "120" }]),
    ],
    articles: [
      qItem(4, "___ apple.", "___ apple.", "🍎", "an", [{ id: "an", ur: "An", en: "An" }, { id: "a", ur: "A", en: "A" }, { id: "thes", ur: "Thes", en: "Thes" }, { id: "and", ur: "And", en: "And" }]),
      qItem(4, "___ book.", "___ book.", "📘", "a", [{ id: "a", ur: "A", en: "A" }, { id: "an", ur: "An", en: "An" }, { id: "am", ur: "Am", en: "Am" }, { id: "is", ur: "Is", en: "Is" }]),
      qItem(4, "___ orange.", "___ orange.", "🍊", "an", [{ id: "an", ur: "An", en: "An" }, { id: "a", ur: "A", en: "A" }, { id: "of", ur: "Of", en: "Of" }, { id: "on", ur: "On", en: "On" }]),
      qItem(4, "___ sun is bright.", "___ sun is bright.", "☀️", "the", [{ id: "the", ur: "The", en: "The" }, { id: "a", ur: "A", en: "A" }, { id: "an", ur: "An", en: "An" }, { id: "and", ur: "And", en: "And" }]),
      qItem(4, "I have ___ umbrella.", "I have ___ umbrella.", "☂️", "an", [{ id: "an", ur: "an", en: "an" }, { id: "a", ur: "a", en: "a" }, { id: "thea", ur: "thea", en: "thea" }, { id: "and", ur: "and", en: "and" }]),
      qItem(4, "She is ___ teacher.", "She is ___ teacher.", "👩‍🏫", "a", [{ id: "a", ur: "a", en: "a" }, { id: "an", ur: "an", en: "an" }, { id: "am", ur: "am", en: "am" }, { id: "are", ur: "are", en: "are" }]),
      qItem(5, "___ moon shines at night.", "___ moon shines at night.", "🌙", "the", [{ id: "the", ur: "The", en: "The" }, { id: "a", ur: "A", en: "A" }, { id: "an", ur: "An", en: "An" }, { id: "and", ur: "And", en: "And" }]),
      qItem(5, "He ate ___ egg.", "He ate ___ egg.", "🥚", "an", [{ id: "an", ur: "an", en: "an" }, { id: "a", ur: "a", en: "a" }, { id: "of", ur: "of", en: "of" }, { id: "in", ur: "in", en: "in" }]),
      qItem(5, "We saw ___ elephant.", "We saw ___ elephant.", "🐘", "an", [{ id: "an", ur: "an", en: "an" }, { id: "a", ur: "a", en: "a" }, { id: "and", ur: "and", en: "and" }, { id: "at", ur: "at", en: "at" }]),
      qItem(6, "___ Quran is a holy book.", "___ Quran is a holy book.", "📖", "the", [{ id: "the", ur: "The", en: "The" }, { id: "a", ur: "A", en: "A" }, { id: "an", ur: "An", en: "An" }, { id: "and", ur: "And", en: "And" }]),
      qItem(6, "Ali is ___ honest boy.", "Ali is ___ honest boy.", "👦", "an", [{ id: "an", ur: "an", en: "an" }, { id: "a", ur: "a", en: "a" }, { id: "thea", ur: "thea", en: "thea" }, { id: "and", ur: "and", en: "and" }]),
      qItem(7, "___ Indus is a long river.", "___ Indus is a long river.", "🏞️", "the", [{ id: "the", ur: "The", en: "The" }, { id: "a", ur: "A", en: "A" }, { id: "an", ur: "An", en: "An" }, { id: "and", ur: "And", en: "And" }]),
      qItem(4, "This is ___ pen.", "This is ___ pen.", "🖊️", "a", [{ id: "a", ur: "a", en: "a" }, { id: "an", ur: "an", en: "an" }, { id: "am", ur: "am", en: "am" }, { id: "is", ur: "is", en: "is" }]),
      qItem(4, "I eat ___ banana.", "I eat ___ banana.", "🍌", "a", [{ id: "a", ur: "a", en: "a" }, { id: "an", ur: "an", en: "an" }, { id: "of", ur: "of", en: "of" }, { id: "on", ur: "on", en: "on" }]),
      qItem(4, "Look at ___ moon.", "Look at ___ moon.", "🌙", "the", [{ id: "the", ur: "the", en: "the" }, { id: "a", ur: "a", en: "a" }, { id: "an", ur: "an", en: "an" }, { id: "and", ur: "and", en: "and" }]),
      qItem(4, "He has ___ inkpot.", "He has ___ inkpot.", "🖋️", "an", [{ id: "an", ur: "an", en: "an" }, { id: "a", ur: "a", en: "a" }, { id: "thea", ur: "thea", en: "thea" }, { id: "and", ur: "and", en: "and" }]),
      qItem(5, "___ Earth moves around the Sun.", "___ Earth moves around the Sun.", "🌍", "the", [{ id: "the", ur: "The", en: "The" }, { id: "a", ur: "A", en: "A" }, { id: "an", ur: "An", en: "An" }, { id: "and", ur: "And", en: "And" }]),
      qItem(5, "She bought ___ ice cream.", "She bought ___ ice cream.", "🍦", "an", [{ id: "an", ur: "an", en: "an" }, { id: "a", ur: "a", en: "a" }, { id: "of", ur: "of", en: "of" }, { id: "in", ur: "in", en: "in" }]),
      qItem(6, "___ Khyber Pass is in Pakistan.", "___ Khyber Pass is in Pakistan.", "🏔️", "the", [{ id: "the", ur: "The", en: "The" }, { id: "a", ur: "A", en: "A" }, { id: "an", ur: "An", en: "An" }, { id: "and", ur: "And", en: "And" }]),
      qItem(7, "He is ___ university student.", "He is ___ university student.", "🎓", "a", [{ id: "a", ur: "a", en: "a" }, { id: "an", ur: "an", en: "an" }, { id: "thea", ur: "thea", en: "thea" }, { id: "and", ur: "and", en: "and" }]),
    ],
    pronouns: [
      qItem(4, "Ali is a boy. ___ likes cricket.", "Ali is a boy. ___ likes cricket.", "👦", "he", [{ id: "he", ur: "He", en: "He" }, { id: "she", ur: "She", en: "She" }, { id: "it", ur: "It", en: "It" }, { id: "they", ur: "They", en: "They" }]),
      qItem(4, "Sara is a girl. ___ reads books.", "Sara is a girl. ___ reads books.", "👧", "she", [{ id: "she", ur: "She", en: "She" }, { id: "he", ur: "He", en: "He" }, { id: "it", ur: "It", en: "It" }, { id: "we", ur: "We", en: "We" }]),
      qItem(4, "The cat is small. ___ is white.", "The cat is small. ___ is white.", "🐱", "it", [{ id: "it", ur: "It", en: "It" }, { id: "he", ur: "He", en: "He" }, { id: "she", ur: "She only", en: "She only" }, { id: "we", ur: "We", en: "We" }]),
      qItem(4, "Ahmed and I are friends. ___ play together.", "Ahmed and I are friends. ___ play together.", "🤝", "we", [{ id: "we", ur: "We", en: "We" }, { id: "he", ur: "He", en: "He" }, { id: "she", ur: "She", en: "She" }, { id: "it", ur: "It", en: "It" }]),
      qItem(4, "The children are happy. ___ are playing.", "The children are happy. ___ are playing.", "🧒", "they", [{ id: "they", ur: "They", en: "They" }, { id: "he", ur: "He", en: "He" }, { id: "she", ur: "She", en: "She" }, { id: "it", ur: "It", en: "It" }]),
      qItem(4, "___ am a student.", "___ am a student.", "🎒", "i", [{ id: "i", ur: "I", en: "I" }, { id: "he", ur: "He", en: "He" }, { id: "she", ur: "She", en: "She" }, { id: "they", ur: "They", en: "They" }]),
      qItem(5, "This book is mine. That book is ___.", "This book is mine. That book is ___.", "📘", "yours", [{ id: "yours", ur: "yours", en: "yours" }, { id: "you", ur: "you", en: "you" }, { id: "your", ur: "your book only", en: "your book only" }, { id: "me", ur: "me", en: "me" }]),
      qItem(5, "Please give the bag to Ali. Give it to ___.", "Please give the bag to Ali. Give it to ___.", "🎒", "him", [{ id: "him", ur: "him", en: "him" }, { id: "he", ur: "he", en: "he" }, { id: "his", ur: "his only", en: "his only" }, { id: "they", ur: "they", en: "they" }]),
      qItem(5, "A pronoun is used in place of a ___.", "A pronoun is used in place of a ___.", "👤", "noun", [{ id: "noun", ur: "noun", en: "noun" }, { id: "verb", ur: "verb", en: "verb" }, { id: "adj", ur: "adjective only", en: "adjective only" }, { id: "stop", ur: "full stop", en: "full stop" }]),
      qItem(6, "The girls finished ___ work.", "The girls finished ___ work.", "👧", "their", [{ id: "their", ur: "their", en: "their" }, { id: "they", ur: "they", en: "they" }, { id: "them", ur: "them", en: "them" }, { id: "there", ur: "there", en: "there" }]),
      qItem(6, "This is ___ pencil. I bought it.", "This is ___ pencil. I bought it.", "✏️", "my", [{ id: "my", ur: "my", en: "my" }, { id: "I", ur: "I", en: "I" }, { id: "me", ur: "me", en: "me" }, { id: "mineonly", ur: "mine pencil", en: "mine pencil" }]),
      qItem(7, "___ who study hard succeed.", "___ who study hard succeed.", "📚", "those", [{ id: "those", ur: "Those", en: "Those" }, { id: "this", ur: "This", en: "This" }, { id: "thatone", ur: "That one book", en: "That one book" }, { id: "an", ur: "An", en: "An" }]),
      qItem(4, "The dog is hungry. ___ wants food.", "The dog is hungry. ___ wants food.", "🐶", "it", [{ id: "it", ur: "It", en: "It" }, { id: "he", ur: "He only", en: "He only" }, { id: "we", ur: "We", en: "We" }, { id: "they", ur: "They", en: "They" }]),
      qItem(4, "Fatima is my sister. ___ is kind.", "Fatima is my sister. ___ is kind.", "👧", "she", [{ id: "she", ur: "She", en: "She" }, { id: "he", ur: "He", en: "He" }, { id: "it", ur: "It", en: "It" }, { id: "we", ur: "We", en: "We" }]),
      qItem(4, "These are my friends. ___ live nearby.", "These are my friends. ___ live nearby.", "🧒", "they", [{ id: "they", ur: "They", en: "They" }, { id: "he", ur: "He", en: "He" }, { id: "she", ur: "She", en: "She" }, { id: "it", ur: "It", en: "It" }]),
      qItem(4, "___ like mangoes.", "___ like mangoes.", "🥭", "i", [{ id: "i", ur: "I", en: "I" }, { id: "he", ur: "He", en: "He" }, { id: "she", ur: "She", en: "She" }, { id: "it", ur: "It", en: "It" }]),
      qItem(5, "This bag is ___. I bought it.", "This bag is ___. I bought it.", "🎒", "mine", [{ id: "mine", ur: "mine", en: "mine" }, { id: "me", ur: "me", en: "me" }, { id: "I", ur: "I", en: "I" }, { id: "myonly", ur: "my bag only", en: "my bag only" }]),
      qItem(6, "Sara and Ali did the work ___.", "Sara and Ali did the work ___.", "🤝", "themselves", [{ id: "themselves", ur: "themselves", en: "themselves" }, { id: "they", ur: "they", en: "they" }, { id: "them", ur: "them", en: "them" }, { id: "their", ur: "their", en: "their" }]),
      qItem(7, "The boy ___ won the race is Ali.", "The boy ___ won the race is Ali.", "🏃", "who", [{ id: "who", ur: "who", en: "who" }, { id: "which", ur: "which", en: "which" }, { id: "whomonly", ur: "whom only for a book", en: "whom only for a book" }, { id: "whosebag", ur: "whose bag only", en: "whose bag only" }]),
    ],
    measure: [
      qItem(4, "لمبائی ناپنے کے لیے کیا استعمال کرتے ہیں؟", "What do we use to measure length?", "📏", "ruler", [{ id: "ruler", ur: "پیمانہ / میٹر", en: "A ruler or metre" }, { id: "clock", ur: "گھڑی", en: "A clock" }, { id: "scale", ur: "صرف ترازو", en: "Only a weighing scale" }, { id: "jug", ur: "صرف جگ", en: "Only a jug" }]),
      qItem(4, "ایک میٹر میں کتنے سینٹی میٹر ہوتے ہیں؟", "How many centimetres are in one metre?", "📏", "100", [{ id: "100", ur: "۱۰۰", en: "100" }, { id: "10", ur: "۱۰", en: "10" }, { id: "50", ur: "۵۰", en: "50" }, { id: "1000", ur: "۱۰۰۰", en: "1000" }]),
      qItem(4, "وزن ناپنے کے لیے کیا استعمال کرتے ہیں؟", "What do we use to measure weight?", "⚖️", "scale", [{ id: "scale", ur: "ترازو", en: "A weighing scale" }, { id: "ruler", ur: "پیمانہ", en: "A ruler" }, { id: "clock", ur: "گھڑی", en: "A clock" }, { id: "thermo", ur: "تھرمومیٹر", en: "A thermometer" }]),
      qItem(4, "ایک کلوگرام میں کتنے گرام ہوتے ہیں؟", "How many grams are in one kilogram?", "⚖️", "1000", [{ id: "1000", ur: "۱۰۰۰", en: "1000" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "10", ur: "۱۰", en: "10" }, { id: "500", ur: "۵۰۰", en: "500" }]),
      qItem(4, "دودھ ناپنے کے لیے کون سی اکائی عام ہے؟", "Which unit is common for measuring milk?", "🥛", "litre", [{ id: "litre", ur: "لیٹر", en: "Litre" }, { id: "metre", ur: "میٹر", en: "Metre" }, { id: "gram", ur: "گرام", en: "Gram" }, { id: "hour", ur: "گھنٹہ", en: "Hour" }]),
      qItem(4, "ایک لیٹر میں کتنے ملی لیٹر ہوتے ہیں؟", "How many millilitres are in one litre?", "🧴", "1000", [{ id: "1000", ur: "۱۰۰۰", en: "1000" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "10", ur: "۱۰", en: "10" }, { id: "50", ur: "۵۰", en: "50" }]),
      qItem(5, "ایک کلومیٹر میں کتنے میٹر ہوتے ہیں؟", "How many metres are in one kilometre?", "🛣️", "1000", [{ id: "1000", ur: "۱۰۰۰", en: "1000" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "10", ur: "۱۰", en: "10" }, { id: "500", ur: "۵۰۰", en: "500" }]),
      qItem(5, "وقت ناپنے کے لیے کیا استعمال کرتے ہیں؟", "What do we use to measure time?", "🕒", "clock", [{ id: "clock", ur: "گھڑی", en: "A clock" }, { id: "ruler", ur: "پیمانہ", en: "A ruler" }, { id: "jug", ur: "جگ", en: "A jug" }, { id: "scale", ur: "ترازو", en: "A scale" }]),
      qItem(5, "ایک گھنٹے میں کتنے منٹ ہوتے ہیں؟", "How many minutes are in one hour?", "⏰", "60", [{ id: "60", ur: "۶۰", en: "60" }, { id: "24", ur: "۲۴", en: "24" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "30", ur: "۳۰", en: "30" }]),
      qItem(6, "درجہ حرارت ناپنے کا آلہ کیا ہے؟", "Which instrument measures temperature?", "🌡️", "thermo", [{ id: "thermo", ur: "تھرمومیٹر", en: "Thermometer" }, { id: "ruler", ur: "پیمانہ", en: "Ruler" }, { id: "scale", ur: "ترازو", en: "Scale" }, { id: "clock", ur: "گھڑی", en: "Clock" }]),
      qItem(6, "آدھا کلوگرام کتنے گرام ہے؟", "How many grams are in half a kilogram?", "⚖️", "500", [{ id: "500", ur: "۵۰۰", en: "500" }, { id: "50", ur: "۵۰", en: "50" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "1000", ur: "۱۰۰۰", en: "1000" }]),
      qItem(7, "۲ میٹر ۵۰ سینٹی میٹر کتنے سینٹی میٹر ہیں؟", "How many centimetres are in 2 m 50 cm?", "📏", "250", [{ id: "250", ur: "۲۵۰", en: "250" }, { id: "205", ur: "۲۰۵", en: "205" }, { id: "25", ur: "۲۵", en: "25" }, { id: "2500", ur: "۲۵۰۰", en: "2500" }]),
      qItem(4, "ایک دن میں کتنے گھنٹے ہوتے ہیں؟", "How many hours are in one day?", "🕒", "24", [{ id: "24", ur: "۲۴", en: "24" }, { id: "12", ur: "۱۲", en: "12" }, { id: "60", ur: "۶۰", en: "60" }, { id: "7", ur: "۷", en: "7" }]),
      qItem(4, "چھوٹی پنسل ناپنے کے لیے کون سی اکائی آسان ہے؟", "Which unit is handy for measuring a short pencil?", "✏️", "cm", [{ id: "cm", ur: "سینٹی میٹر", en: "Centimetre" }, { id: "km", ur: "کلومیٹر", en: "Kilometre" }, { id: "kg", ur: "کلوگرام", en: "Kilogram" }, { id: "hour", ur: "گھنٹہ", en: "Hour" }]),
      qItem(4, "ایک ہفتے میں کتنے دن ہوتے ہیں؟", "How many days are in one week?", "📅", "7", [{ id: "7", ur: "۷", en: "7" }, { id: "5", ur: "۵", en: "5" }, { id: "10", ur: "۱۰", en: "10" }, { id: "30", ur: "۳۰", en: "30" }]),
      qItem(4, "بھاری بوری ناپنے کے لیے کون سی اکائی عام ہے؟", "Which unit is common for a heavy sack?", "⚖️", "kg", [{ id: "kg", ur: "کلوگرام", en: "Kilogram" }, { id: "cm", ur: "سینٹی میٹر", en: "Centimetre" }, { id: "ml", ur: "ملی لیٹر", en: "Millilitre" }, { id: "sec", ur: "سیکنڈ", en: "Second" }]),
      qItem(5, "ایک منٹ میں کتنے سیکنڈ ہوتے ہیں؟", "How many seconds are in one minute?", "⏱️", "60", [{ id: "60", ur: "۶۰", en: "60" }, { id: "24", ur: "۲۴", en: "24" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "12", ur: "۱۲", en: "12" }]),
      qItem(6, "آدھا لیٹر کتنے ملی لیٹر ہے؟", "How many millilitres are in half a litre?", "🧴", "500", [{ id: "500", ur: "۵۰۰", en: "500" }, { id: "50", ur: "۵۰", en: "50" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "1000", ur: "۱۰۰۰", en: "1000" }]),
      qItem(7, "۳ کلومیٹر کتنے میٹر ہیں؟", "How many metres are in 3 kilometres?", "🛣️", "3000", [{ id: "3000", ur: "۳۰۰۰", en: "3000" }, { id: "300", ur: "۳۰۰", en: "300" }, { id: "30", ur: "۳۰", en: "30" }, { id: "1300", ur: "۱۳۰۰", en: "1300" }]),
    ],
    health: [
      qItem(4, "روزانہ دانت کتنی بار صاف کرنے چاہئیں؟", "How often should we brush our teeth?", "🪥", "twice", [{ id: "twice", ur: "صبح اور رات", en: "Morning and night" }, { id: "never", ur: "کبھی نہیں", en: "Never" }, { id: "week", ur: "ہفتے میں ایک بار", en: "Once a week" }, { id: "month", ur: "مہینے میں ایک بار", en: "Once a month" }]),
      qItem(4, "کھانے سے پہلے کیا کرنا چاہیے؟", "What should we do before eating?", "🧼", "wash", [{ id: "wash", ur: "ہاتھ دھونا", en: "Wash our hands" }, { id: "run", ur: "باہر دوڑنا", en: "Run outside" }, { id: "sleep", ur: "سو جانا", en: "Go to sleep" }, { id: "tv", ur: "ٹی وی دیکھنا", en: "Watch TV" }]),
      qItem(4, "صحت مند رہنے کے لیے کیا کھانا چاہیے؟", "What should we eat to stay healthy?", "🥗", "fruit", [{ id: "fruit", ur: "پھل، سبزی اور متوازن غذا", en: "Fruit, vegetables and a balanced diet" }, { id: "candy", ur: "صرف ٹافیاں", en: "Only sweets" }, { id: "chips", ur: "صرف چپس", en: "Only chips" }, { id: "soda", ur: "صرف میٹھا مشروب", en: "Only fizzy drinks" }]),
      qItem(4, "صاف پانی کیوں پینا چاہیے؟", "Why should we drink clean water?", "💧", "safe", [{ id: "safe", ur: "بیماری سے بچنے کے لیے", en: "To avoid illness" }, { id: "colour", ur: "صرف رنگ کے لیے", en: "Only for colour" }, { id: "game", ur: "صرف کھیل کے لیے", en: "Only for games" }, { id: "none", ur: "کوئی وجہ نہیں", en: "No reason" }]),
      qItem(4, "روزانہ ورزش کیوں ضروری ہے؟", "Why is daily exercise important?", "🏃", "fit", [{ id: "fit", ur: "جسم مضبوط رہتا ہے", en: "It keeps the body strong" }, { id: "weak", ur: "جسم کمزور ہوتا ہے", en: "It makes the body weak" }, { id: "sleep", ur: "صرف سونے کے لیے", en: "Only for sleeping" }, { id: "none", ur: "کوئی فائدہ نہیں", en: "It has no benefit" }]),
      qItem(4, "بیمار ہوں تو کیا کریں؟", "What should we do when we are ill?", "🤒", "doctor", [{ id: "doctor", ur: "بڑوں کو بتائیں اور آرام کریں", en: "Tell a grown-up and rest" }, { id: "hide", ur: "بیماری چھپائیں", en: "Hide the illness" }, { id: "play", ur: "بارش میں کھیلیں", en: "Play in the rain" }, { id: "skip", ur: "دوا خود زیادہ کھا لیں", en: "Take extra medicine ourselves" }]),
      qItem(5, "ناخن کیوں کاٹنے چاہئیں؟", "Why should we cut our nails?", "💅", "germs", [{ id: "germs", ur: "جراثیم جمع نہ ہوں", en: "So germs do not collect" }, { id: "fashion", ur: "صرف فیشن کے لیے", en: "Only for fashion" }, { id: "game", ur: "کھیل جیتنے کے لیے", en: "To win a game" }, { id: "none", ur: "کوئی وجہ نہیں", en: "No reason" }]),
      qItem(5, "رات کو کتنی نیند بچوں کے لیے اچھی ہے؟", "How much sleep is good for children?", "😴", "early", [{ id: "early", ur: "جلدی سو کر پوری نیند", en: "A full night of early sleep" }, { id: "none", ur: "بالکل نہ سونا", en: "No sleep at all" }, { id: "day", ur: "سارا دن سونا", en: "Sleep all day" }, { id: "one", ur: "صرف ایک گھنٹہ", en: "Only one hour" }]),
      qItem(6, "متوازن غذا میں کیا شامل ہونا چاہیے؟", "What should a balanced diet include?", "🍽️", "groups", [{ id: "groups", ur: "اناج، دال، پھل، سبزی اور دودھ", en: "Grains, pulses, fruit, vegetables and milk" }, { id: "candy", ur: "صرف مٹھائی", en: "Only sweets" }, { id: "oil", ur: "صرف تیل", en: "Only oil" }, { id: "soda", ur: "صرف مشروب", en: "Only drinks" }]),
      qItem(6, "کھانسی ہو تو منہ پر کیا رکھیں؟", "What should we cover when we cough?", "🤧", "tissue", [{ id: "tissue", ur: "ٹشو یا کہنی", en: "A tissue or our elbow" }, { id: "hand", ur: "کھلا ہاتھ دوسروں کی طرف", en: "An open hand toward others" }, { id: "none", ur: "کچھ نہیں", en: "Nothing" }, { id: "book", ur: "کتاب", en: "A book" }]),
      qItem(7, "ویکسین کس لیے لگوائی جاتی ہے؟", "Why are vaccines given?", "💉", "protect", [{ id: "protect", ur: "بیماری سے بچاؤ کے لیے", en: "To protect against disease" }, { id: "game", ur: "کھیل کے لیے", en: "For games" }, { id: "colour", ur: "رنگ کے لیے", en: "For colour" }, { id: "none", ur: "کوئی فائدہ نہیں", en: "They have no use" }]),
      qItem(7, "ذہنی صحت کے لیے کیا اچھا ہے؟", "What is good for mental health?", "🧠", "talk", [{ id: "talk", ur: "بات کرنا، کھیلنا اور آرام", en: "Talking, playing and rest" }, { id: "hide", ur: "ہر بات چھپانا", en: "Hiding every feeling" }, { id: "alone", ur: "ہمیشہ اکیلے رہنا", en: "Always staying alone" }, { id: "screen", ur: "ساری رات اسکرین", en: "Screens all night" }]),
      qItem(4, "کھانے کے بعد کیا کرنا اچھا ہے؟", "What is good to do after eating?", "🪥", "brush", [{ id: "brush", ur: "دانت صاف کرنا", en: "Clean our teeth" }, { id: "sleepnow", ur: "فوراً دوڑ لگانا", en: "Run at once" }, { id: "dirty", ur: "گندے ہاتھ رکھنا", en: "Keep dirty hands" }, { id: "skip", ur: "کچھ نہ کرنا", en: "Do nothing" }]),
      qItem(4, "گندے ہاتھوں سے کھانا کیوں نہیں چاہیے؟", "Why should we not eat with dirty hands?", "🧼", "germs", [{ id: "germs", ur: "جراثیم پیٹ میں جا سکتے ہیں", en: "Germs can go into the stomach" }, { id: "taste", ur: "کھانا میٹھا ہو جاتا ہے", en: "Food becomes sweeter" }, { id: "colour", ur: "رنگ بدل جاتا ہے", en: "The colour changes" }, { id: "none", ur: "کوئی وجہ نہیں", en: "No reason" }]),
      qItem(4, "روزانہ نہانا کیوں اچھا ہے؟", "Why is a daily bath good?", "🛁", "clean", [{ id: "clean", ur: "جسم صاف اور تازہ رہتا ہے", en: "The body stays clean and fresh" }, { id: "weak", ur: "جسم کمزور ہوتا ہے", en: "The body becomes weak" }, { id: "game", ur: "صرف کھیل کے لیے", en: "Only for games" }, { id: "none", ur: "کوئی فائدہ نہیں", en: "It has no benefit" }]),
      qItem(4, "آنکھوں کو کیسے محفوظ رکھیں؟", "How should we care for our eyes?", "👀", "rest", [{ id: "rest", ur: "صاف رکھیں اور زیادہ دیر اسکرین نہ دیکھیں", en: "Keep them clean and do not stare at screens too long" }, { id: "rub", ur: "گندے ہاتھوں سے رگڑیں", en: "Rub them with dirty hands" }, { id: "sun", ur: "سیدھا سورج دیکھیں", en: "Look straight at the Sun" }, { id: "none", ur: "کچھ نہ کریں", en: "Do nothing" }]),
      qItem(5, "ورزش کے بعد کیا پینا اچھا ہے؟", "What is good to drink after exercise?", "💧", "water", [{ id: "water", ur: "صاف پانی", en: "Clean water" }, { id: "soda", ur: "صرف میٹھا مشروب", en: "Only fizzy drinks" }, { id: "none", ur: "کچھ نہیں", en: "Nothing" }, { id: "oil", ur: "تیل", en: "Oil" }]),
      qItem(6, "ناشتہ چھوڑنا کیوں نقصان دہ ہے؟", "Why is skipping breakfast harmful?", "🍳", "energy", [{ id: "energy", ur: "جسم کو توانائی کم ملتی ہے", en: "The body gets less energy" }, { id: "better", ur: "صحت اور بہتر ہوتی ہے", en: "Health becomes even better" }, { id: "none", ur: "کوئی اثر نہیں", en: "It has no effect" }, { id: "game", ur: "کھیل جیتنے کے لیے", en: "To win a game" }]),
    ],
    prepositions: [
      qItem(5, "The cat is ___ the table.", "The cat is ___ the table.", "🐱", "under", [{ id: "under", ur: "under", en: "under" }, { id: "run", ur: "run", en: "run" }, { id: "happy", ur: "happy", en: "happy" }, { id: "cat", ur: "cat", en: "cat" }]),
      qItem(5, "The book is ___ the bag.", "The book is ___ the bag.", "🎒", "in", [{ id: "in", ur: "in", en: "in" }, { id: "eat", ur: "eat", en: "eat" }, { id: "blue", ur: "blue", en: "blue" }, { id: "book", ur: "book", en: "book" }]),
      qItem(5, "The ball is ___ the box.", "The ball is ___ the box.", "⚽", "on", [{ id: "on", ur: "on", en: "on" }, { id: "sing", ur: "sing", en: "sing" }, { id: "red", ur: "red", en: "red" }, { id: "ball", ur: "ball", en: "ball" }]),
      qItem(5, "A preposition shows ___.", "A preposition shows ___.", "📍", "place", [{ id: "place", ur: "place or position", en: "place or position" }, { id: "action", ur: "only an action", en: "only an action" }, { id: "name", ur: "only a name", en: "only a name" }, { id: "colour", ur: "only a colour", en: "only a colour" }]),
      qItem(5, "Ali sat ___ the chair.", "Ali sat ___ the chair.", "🪑", "on", [{ id: "on", ur: "on", en: "on" }, { id: "eat", ur: "eat", en: "eat" }, { id: "happy", ur: "happy", en: "happy" }, { id: "chair", ur: "chair", en: "chair" }]),
      qItem(5, "The bird flew ___ the tree.", "The bird flew ___ the tree.", "🐦", "over", [{ id: "over", ur: "over", en: "over" }, { id: "eat", ur: "eat", en: "eat" }, { id: "green", ur: "green", en: "green" }, { id: "bird", ur: "bird", en: "bird" }]),
      qItem(6, "We go to school ___ bus.", "We go to school ___ bus.", "🚌", "by", [{ id: "by", ur: "by", en: "by" }, { id: "eat", ur: "eat", en: "eat" }, { id: "happy", ur: "happy", en: "happy" }, { id: "bus", ur: "bus", en: "bus" }]),
      qItem(6, "The shop is ___ the mosque.", "The shop is ___ the mosque.", "🕌", "near", [{ id: "near", ur: "near", en: "near" }, { id: "run", ur: "run", en: "run" }, { id: "blue", ur: "blue", en: "blue" }, { id: "shop", ur: "shop", en: "shop" }]),
      qItem(6, "She walked ___ the park.", "She walked ___ the park.", "🌳", "through", [{ id: "through", ur: "through", en: "through" }, { id: "happy", ur: "happy", en: "happy" }, { id: "walk", ur: "walk", en: "walk" }, { id: "park", ur: "park", en: "park" }]),
      qItem(7, "The gift is ___ the two books.", "The gift is ___ the two books.", "🎁", "between", [{ id: "between", ur: "between", en: "between" }, { id: "eat", ur: "eat", en: "eat" }, { id: "red", ur: "red", en: "red" }, { id: "gift", ur: "gift", en: "gift" }]),
      qItem(7, "He arrived ___ Monday.", "He arrived ___ Monday.", "📅", "on", [{ id: "on", ur: "on", en: "on" }, { id: "in", ur: "in Monday", en: "in Monday" }, { id: "at", ur: "at Monday", en: "at Monday" }, { id: "byday", ur: "by Mondaying", en: "by Mondaying" }]),
      qItem(7, "Class starts ___ 8 o'clock.", "Class starts ___ 8 o'clock.", "🕗", "at", [{ id: "at", ur: "at", en: "at" }, { id: "on", ur: "on 8 o'clock", en: "on 8 o'clock" }, { id: "in", ur: "in 8 o'clock", en: "in 8 o'clock" }, { id: "by", ur: "by o'clocking", en: "by o'clocking" }]),
      qItem(5, "The shoes are ___ the bed.", "The shoes are ___ the bed.", "👟", "under", [{ id: "under", ur: "under", en: "under" }, { id: "eat", ur: "eat", en: "eat" }, { id: "happy", ur: "happy", en: "happy" }, { id: "shoe", ur: "shoe", en: "shoe" }]),
      qItem(5, "Come ___ me.", "Come ___ me.", "🤝", "with", [{ id: "with", ur: "with", en: "with" }, { id: "eat", ur: "eat", en: "eat" }, { id: "blue", ur: "blue", en: "blue" }, { id: "come", ur: "come", en: "come" }]),
      qItem(5, "The picture is ___ the wall.", "The picture is ___ the wall.", "🖼️", "on", [{ id: "on", ur: "on", en: "on" }, { id: "sing", ur: "sing", en: "sing" }, { id: "red", ur: "red", en: "red" }, { id: "wall", ur: "wall", en: "wall" }]),
      qItem(5, "We live ___ Pakistan.", "We live ___ Pakistan.", "🇵🇰", "in", [{ id: "in", ur: "in", en: "in" }, { id: "eat", ur: "eat", en: "eat" }, { id: "happy", ur: "happy", en: "happy" }, { id: "live", ur: "live", en: "live" }]),
      qItem(6, "The cat jumped ___ the wall.", "The cat jumped ___ the wall.", "🐱", "over", [{ id: "over", ur: "over", en: "over" }, { id: "eat", ur: "eat", en: "eat" }, { id: "happy", ur: "happy", en: "happy" }, { id: "cat", ur: "cat", en: "cat" }]),
      qItem(7, "She has been waiting ___ morning.", "She has been waiting ___ morning.", "🌅", "since", [{ id: "since", ur: "since", en: "since" }, { id: "eat", ur: "eat", en: "eat" }, { id: "happy", ur: "happy", en: "happy" }, { id: "wait", ur: "wait", en: "wait" }]),
    ],
    punctuation: [
      qItem(5, "A sentence ends with a ___.", "A sentence ends with a ___.", "❗", "stop", [{ id: "stop", ur: "full stop", en: "full stop" }, { id: "comma", ur: "only a comma", en: "only a comma" }, { id: "and", ur: "the word and", en: "the word and" }, { id: "a", ur: "the letter a", en: "the letter a" }]),
      qItem(5, "Which mark is used for a question?", "Which mark is used for a question?", "❓", "q", [{ id: "q", ur: "?", en: "?" }, { id: "stop", ur: ".", en: "." }, { id: "comma", ur: ",", en: "," }, { id: "and", ur: "&", en: "&" }]),
      qItem(5, "A sentence begins with a ___ letter.", "A sentence begins with a ___ letter.", "🔠", "capital", [{ id: "capital", ur: "capital", en: "capital" }, { id: "small", ur: "small", en: "small" }, { id: "number", ur: "number", en: "number" }, { id: "comma", ur: "comma", en: "comma" }]),
      qItem(5, "Which sentence is correct?", "Which sentence is correct?", "📝", "ok", [{ id: "ok", ur: "Ali is reading.", en: "Ali is reading." }, { id: "bad1", ur: "ali is reading", en: "ali is reading" }, { id: "bad2", ur: "Ali is reading", en: "Ali is reading" }, { id: "bad3", ur: "ali is reading.", en: "ali is reading." }]),
      qItem(5, "What do we use in a list?", "What do we use in a list?", "📋", "comma", [{ id: "comma", ur: "comma", en: "comma" }, { id: "q", ur: "question mark only", en: "question mark only" }, { id: "stop", ur: "full stop after every word", en: "full stop after every word" }, { id: "and", ur: "only the word the", en: "only the word the" }]),
      qItem(5, "Wow! uses which mark?", "Wow! uses which mark?", "😮", "excl", [{ id: "excl", ur: "!", en: "!" }, { id: "q", ur: "?", en: "?" }, { id: "comma", ur: ",", en: "," }, { id: "stop", ur: ".", en: "." }]),
      qItem(6, "Names of people begin with a ___.", "Names of people begin with a ___.", "👤", "capital", [{ id: "capital", ur: "capital letter", en: "capital letter" }, { id: "small", ur: "small letter", en: "small letter" }, { id: "comma", ur: "comma", en: "comma" }, { id: "number", ur: "number", en: "number" }]),
      qItem(6, "Which sentence asks something?", "Which sentence asks something?", "❓", "ask", [{ id: "ask", ur: "Where is the book?", en: "Where is the book?" }, { id: "tell", ur: "The book is here.", en: "The book is here." }, { id: "excl", ur: "What a nice book!", en: "What a nice book!" }, { id: "list", ur: "books, pens, bags", en: "books, pens, bags" }]),
      qItem(6, "The days of the week begin with a ___.", "The days of the week begin with a ___.", "📅", "capital", [{ id: "capital", ur: "capital letter", en: "capital letter" }, { id: "small", ur: "small letter", en: "small letter" }, { id: "comma", ur: "comma", en: "comma" }, { id: "stop", ur: "full stop", en: "full stop" }]),
      qItem(7, "Which sentence uses a comma correctly?", "Which sentence uses a comma correctly?", "📝", "ok", [{ id: "ok", ur: "I bought apples, mangoes and bananas.", en: "I bought apples, mangoes and bananas." }, { id: "bad1", ur: "I bought, apples mangoes and bananas.", en: "I bought, apples mangoes and bananas." }, { id: "bad2", ur: "I, bought apples mangoes and bananas.", en: "I, bought apples mangoes and bananas." }, { id: "bad3", ur: "I bought apples mangoes, and, bananas.", en: "I bought apples mangoes, and, bananas." }]),
      qItem(7, "Inverted commas are used for ___.", "Inverted commas are used for ___.", "💬", "speech", [{ id: "speech", ur: "direct speech", en: "direct speech" }, { id: "add", ur: "addition only", en: "addition only" }, { id: "colour", ur: "colours only", en: "colours only" }, { id: "stop", ur: "ending every word", en: "ending every word" }]),
      qItem(7, "Choose the correctly punctuated sentence.", "Choose the correctly punctuated sentence.", "✅", "ok", [{ id: "ok", ur: "Where do you live?", en: "Where do you live?" }, { id: "bad1", ur: "Where do you live.", en: "Where do you live." }, { id: "bad2", ur: "where do you live?", en: "where do you live?" }, { id: "bad3", ur: "Where do you live", en: "Where do you live" }]),
      qItem(5, "Which mark ends this telling sentence: Ali is kind___", "Which mark ends this telling sentence: Ali is kind___", "📝", "stop", [{ id: "stop", ur: ".", en: "." }, { id: "q", ur: "?", en: "?" }, { id: "comma", ur: ",", en: "," }, { id: "and", ur: "&", en: "&" }]),
      qItem(5, "Pakistan begins with a ___.", "Pakistan begins with a ___.", "🇵🇰", "capital", [{ id: "capital", ur: "capital P", en: "capital P" }, { id: "small", ur: "small p", en: "small p" }, { id: "comma", ur: "comma", en: "comma" }, { id: "number", ur: "number", en: "number" }]),
      qItem(5, "Which sentence is a question?", "Which sentence is a question?", "❓", "ask", [{ id: "ask", ur: "What is your name?", en: "What is your name?" }, { id: "tell", ur: "My name is Sara.", en: "My name is Sara." }, { id: "excl", ur: "What a lovely day!", en: "What a lovely day!" }, { id: "list", ur: "pens, books, bags", en: "pens, books, bags" }]),
      qItem(5, "Help! uses which mark?", "Help! uses which mark?", "😮", "excl", [{ id: "excl", ur: "!", en: "!" }, { id: "q", ur: "?", en: "?" }, { id: "comma", ur: ",", en: "," }, { id: "stop", ur: ".", en: "." }]),
      qItem(6, "The months of the year begin with a ___.", "The months of the year begin with a ___.", "🗓️", "capital", [{ id: "capital", ur: "capital letter", en: "capital letter" }, { id: "small", ur: "small letter", en: "small letter" }, { id: "comma", ur: "comma", en: "comma" }, { id: "stop", ur: "full stop", en: "full stop" }]),
      qItem(7, "Choose the sentence with correct inverted commas.", "Choose the sentence with correct inverted commas.", "💬", "ok", [{ id: "ok", ur: "Ali said, \"I am ready.\"", en: "Ali said, \"I am ready.\"" }, { id: "bad1", ur: "Ali said, I am ready.", en: "Ali said, I am ready." }, { id: "bad2", ur: "Ali said I am ready\"", en: "Ali said I am ready\"" }, { id: "bad3", ur: "\"Ali said I am ready.", en: "\"Ali said I am ready." }]),
    ],
    jumlay: [
      qItem(5, "کون سا جملہ مکمل ہے؟", "Which is a complete sentence?", "📝", "ok", [{ id: "ok", ur: "بچہ سکول جاتا ہے۔", en: "بچہ سکول جاتا ہے۔" }, { id: "bad1", ur: "بچہ سکول", en: "بچہ سکول" }, { id: "bad2", ur: "جاتا ہے", en: "جاتا ہے" }, { id: "bad3", ur: "سکول بچہ", en: "سکول بچہ" }]),
      qItem(5, "سوالیہ جملے کے آخر میں کیا لگاتے ہیں؟", "What do we put at the end of a question?", "❓", "sawal", [{ id: "sawal", ur: "سوالیہ نشان", en: "سوالیہ نشان" }, { id: "khatma", ur: "صرف ختمہ", en: "صرف ختمہ" }, { id: "coma", ur: "صرف سکتہ", en: "صرف سکتہ" }, { id: "none", ur: "کچھ نہیں", en: "کچھ نہیں" }]),
      qItem(5, "کون سا جملہ سوال ہے؟", "Which sentence is a question?", "❓", "ask", [{ id: "ask", ur: "آپ کا نام کیا ہے؟", en: "آپ کا نام کیا ہے؟" }, { id: "tell", ur: "میرا نام علی ہے۔", en: "میرا نام علی ہے۔" }, { id: "order", ur: "دروازہ بند کرو۔", en: "دروازہ بند کرو۔" }, { id: "feel", ur: "واہ کیا بات ہے!", en: "واہ کیا بات ہے!" }]),
      qItem(5, "حکم والا جملہ کون سا ہے؟", "Which sentence is a command?", "👉", "order", [{ id: "order", ur: "کتاب کھولو۔", en: "کتاب کھولو۔" }, { id: "ask", ur: "کیا تم آؤ گے؟", en: "کیا تم آؤ گے؟" }, { id: "tell", ur: "علی پڑھتا ہے۔", en: "علی پڑھتا ہے۔" }, { id: "feel", ur: "اف کتنی گرمی ہے!", en: "اف کتنی گرمی ہے!" }]),
      qItem(5, "جملے میں فاعل کون ہوتا ہے؟", "What is the subject of a sentence?", "👤", "fail", [{ id: "fail", ur: "جو کام کرے", en: "جو کام کرے" }, { id: "kaam", ur: "صرف کام", en: "صرف کام" }, { id: "nishan", ur: "صرف نشان", en: "صرف نشان" }, { id: "rang", ur: "صرف رنگ", en: "صرف رنگ" }]),
      qItem(5, "“سارہ آم کھاتی ہے” میں فاعل کون ہے؟", "Who is the subject in سارہ آم کھاتی ہے?", "👧", "sara", [{ id: "sara", ur: "سارہ", en: "سارہ" }, { id: "aam", ur: "آم", en: "آم" }, { id: "khati", ur: "کھاتی", en: "کھاتی" }, { id: "hai", ur: "ہے", en: "ہے" }]),
      qItem(6, "منفی جملہ کون سا ہے؟", "Which sentence is negative?", "🚫", "neg", [{ id: "neg", ur: "علی سکول نہیں گیا۔", en: "علی سکول نہیں گیا۔" }, { id: "pos", ur: "علی سکول گیا۔", en: "علی سکول گیا۔" }, { id: "ask", ur: "کیا علی گیا؟", en: "کیا علی گیا؟" }, { id: "order", ur: "سکول جاؤ۔", en: "سکول جاؤ۔" }]),
      qItem(6, "جملے میں مفعول کیا ہوتا ہے؟", "What is the object in a sentence?", "🎯", "mafool", [{ id: "mafool", ur: "جس پر کام ہو", en: "جس پر کام ہو" }, { id: "fail", ur: "جو کام کرے", en: "جو کام کرے" }, { id: "nishan", ur: "صرف نشان", en: "صرف نشان" }, { id: "rang", ur: "صرف رنگ", en: "صرف رنگ" }]),
      qItem(6, "“احمد نے خط لکھا” میں مفعول کیا ہے؟", "What is the object in احمد نے خط لکھا?", "✉️", "khat", [{ id: "khat", ur: "خط", en: "خط" }, { id: "ahmed", ur: "احمد", en: "احمد" }, { id: "likha", ur: "لکھا", en: "لکھا" }, { id: "ne", ur: "نے", en: "نے" }]),
      qItem(7, "کون سا جملہ درست ترتیب میں ہے؟", "Which sentence is in the correct order?", "📝", "ok", [{ id: "ok", ur: "استاد نے سبق پڑھایا۔", en: "استاد نے سبق پڑھایا۔" }, { id: "bad1", ur: "سبق استاد پڑھایا نے۔", en: "سبق استاد پڑھایا نے۔" }, { id: "bad2", ur: "پڑھایا سبق استاد۔", en: "پڑھایا سبق استاد۔" }, { id: "bad3", ur: "نے استاد سبق۔", en: "نے استاد سبق۔" }]),
      qItem(7, "ندائیہ جملہ کون سا ہے؟", "Which sentence shows strong feeling?", "😮", "feel", [{ id: "feel", ur: "اف کتنا خوبصورت پھول ہے!", en: "اف کتنا خوبصورت پھول ہے!" }, { id: "tell", ur: "یہ پھول ہے۔", en: "یہ پھول ہے۔" }, { id: "ask", ur: "کیا یہ پھول ہے؟", en: "کیا یہ پھول ہے؟" }, { id: "order", ur: "پھول توڑو۔", en: "پھول توڑو۔" }]),
      qItem(7, "جملے کے اہم حصے کون سے ہیں؟", "What are the main parts of a sentence?", "📚", "parts", [{ id: "parts", ur: "فاعل اور خبر / فعل", en: "فاعل اور خبر / فعل" }, { id: "rang", ur: "صرف رنگ", en: "صرف رنگ" }, { id: "nishan", ur: "صرف نشان", en: "صرف نشان" }, { id: "none", ur: "کوئی حصہ نہیں", en: "کوئی حصہ نہیں" }]),
      qItem(5, "کون سا جملہ خبریہ ہے؟", "Which sentence is a statement?", "📝", "tell", [{ id: "tell", ur: "آسمان نیلا ہے۔", en: "آسمان نیلا ہے۔" }, { id: "ask", ur: "کیا آسمان نیلا ہے؟", en: "کیا آسمان نیلا ہے؟" }, { id: "order", ur: "دروازہ بند کرو۔", en: "دروازہ بند کرو۔" }, { id: "feel", ur: "واہ کیا رنگ ہے!", en: "واہ کیا رنگ ہے!" }]),
      qItem(5, "اردو جملے کے آخر میں عام طور پر کیا لگاتے ہیں؟", "What do we usually put at the end of an Urdu sentence?", "۔", "khatma", [{ id: "khatma", ur: "ختمہ", en: "ختمہ" }, { id: "coma", ur: "صرف سکتہ", en: "صرف سکتہ" }, { id: "none", ur: "کچھ نہیں", en: "کچھ نہیں" }, { id: "rang", ur: "صرف رنگ", en: "صرف رنگ" }]),
      qItem(5, "“احمد دوڑتا ہے” میں فعل کون سا ہے؟", "What is the verb in احمد دوڑتا ہے?", "🏃", "daurta", [{ id: "daurta", ur: "دوڑتا", en: "دوڑتا" }, { id: "ahmed", ur: "احمد", en: "احمد" }, { id: "hai", ur: "صرف ہے", en: "صرف ہے" }, { id: "tez", ur: "تیز", en: "تیز" }]),
      qItem(6, "کون سا جملہ سوالیہ ہے؟", "Which sentence is a question?", "❓", "ask", [{ id: "ask", ur: "تم کہاں جا رہے ہو؟", en: "تم کہاں جا رہے ہو؟" }, { id: "tell", ur: "میں سکول جا رہا ہوں۔", en: "میں سکول جا رہا ہوں۔" }, { id: "order", ur: "یہاں آؤ۔", en: "یہاں آؤ۔" }, { id: "feel", ur: "اف کتنی سردی ہے!", en: "اف کتنی سردی ہے!" }]),
      qItem(7, "“استاد نے سبق پڑھایا” میں فاعل کون ہے؟", "Who is the subject in استاد نے سبق پڑھایا?", "👩‍🏫", "ustad", [{ id: "ustad", ur: "استاد", en: "استاد" }, { id: "sabaq", ur: "سبق", en: "سبق" }, { id: "parhaya", ur: "پڑھایا", en: "پڑھایا" }, { id: "ne", ur: "نے", en: "نے" }]),
    ],
    habitats: [
      qItem(5, "مچھلی کہاں رہتی ہے؟", "Where does a fish live?", "🐟", "water", [{ id: "water", ur: "پانی میں", en: "In water" }, { id: "nest", ur: "گھونسلے میں", en: "In a nest" }, { id: "desert", ur: "صرف صحرا میں", en: "Only in a desert" }, { id: "tree", ur: "درخت کی چوٹی پر", en: "On a treetop" }]),
      qItem(5, "پرندہ عام طور پر کہاں رہتا ہے؟", "Where does a bird usually live?", "🐦", "nest", [{ id: "nest", ur: "گھونسلے میں", en: "In a nest" }, { id: "water", ur: "صرف پانی کے اندر", en: "Only under water" }, { id: "cave", ur: "صرف غار میں", en: "Only in a cave" }, { id: "burrow", ur: "صرف بل میں", en: "Only in a burrow" }]),
      qItem(5, "اونٹ کس جگہ رہتا ہے؟", "Where does a camel live?", "🐫", "desert", [{ id: "desert", ur: "صحرا میں", en: "In the desert" }, { id: "ice", ur: "برف میں", en: "In ice" }, { id: "sea", ur: "سمندر میں", en: "In the sea" }, { id: "nest", ur: "گھونسلے میں", en: "In a nest" }]),
      qItem(5, "شیر کہاں رہتا ہے؟", "Where does a lion live?", "🦁", "forest", [{ id: "forest", ur: "جنگل میں", en: "In the forest" }, { id: "sea", ur: "سمندر میں", en: "In the sea" }, { id: "nest", ur: "گھونسلے میں", en: "In a nest" }, { id: "ice", ur: "برفانی گھر میں", en: "In an ice house" }]),
      qItem(5, "خرگوش کہاں رہتا ہے؟", "Where does a rabbit live?", "🐰", "burrow", [{ id: "burrow", ur: "بل میں", en: "In a burrow" }, { id: "sea", ur: "سمندر میں", en: "In the sea" }, { id: "nest", ur: "اونچے گھونسلے میں", en: "In a high nest" }, { id: "cloud", ur: "بادل میں", en: "In a cloud" }]),
      qItem(5, "مینڈک کہاں رہ سکتا ہے؟", "Where can a frog live?", "🐸", "both", [{ id: "both", ur: "پانی اور خشکی دونوں پر", en: "On land and in water" }, { id: "space", ur: "صرف خلا میں", en: "Only in space" }, { id: "fire", ur: "آگ میں", en: "In fire" }, { id: "cloud", ur: "بادل میں", en: "In a cloud" }]),
      qItem(6, "قطبی ریچھ کہاں رہتا ہے؟", "Where does a polar bear live?", "🐻‍❄️", "ice", [{ id: "ice", ur: "برفیلے علاقے میں", en: "In icy regions" }, { id: "desert", ur: "گرم صحرا میں", en: "In a hot desert" }, { id: "nest", ur: "گھونسلے میں", en: "In a nest" }, { id: "tree", ur: "درخت پر", en: "On a tree" }]),
      qItem(6, "بندر عام طور پر کہاں رہتا ہے؟", "Where does a monkey usually live?", "🐵", "tree", [{ id: "tree", ur: "درختوں پر", en: "In trees" }, { id: "sea", ur: "سمندر کی تہہ میں", en: "On the sea floor" }, { id: "ice", ur: "برف میں", en: "In ice" }, { id: "burrow", ur: "صرف بل میں", en: "Only in a burrow" }]),
      qItem(6, "جانور کا گھر کیا کہلاتا ہے؟", "What do we call an animal's home area?", "🏡", "habitat", [{ id: "habitat", ur: "مسکن", en: "Habitat" }, { id: "food", ur: "صرف خوراک", en: "Only food" }, { id: "colour", ur: "صرف رنگ", en: "Only colour" }, { id: "sound", ur: "صرف آواز", en: "Only sound" }]),
      qItem(7, "اونٹ صحرا میں کیسے زندہ رہتا ہے؟", "How does a camel survive in the desert?", "🐫", "store", [{ id: "store", ur: "کم پانی میں گزارا کر لیتا ہے", en: "It can live with little water" }, { id: "swim", ur: "یہ سمندر میں تیرتا ہے", en: "It swims in the sea" }, { id: "fly", ur: "یہ اڑتا ہے", en: "It flies" }, { id: "ice", ur: "یہ برف کھاتا ہے", en: "It eats ice" }]),
      qItem(7, "آبی جانور سانس کے لیے کیا استعمال کرتے ہیں؟", "What do many water animals use to breathe?", "🐟", "gills", [{ id: "gills", ur: "گلپھڑے", en: "Gills" }, { id: "wings", ur: "صرف پر", en: "Only wings" }, { id: "fur", ur: "صرف بال", en: "Only fur" }, { id: "beak", ur: "صرف چونچ", en: "Only a beak" }]),
      qItem(7, "مسکن تباہ ہونے سے کیا ہوتا ہے؟", "What happens when a habitat is destroyed?", "🪓", "danger", [{ id: "danger", ur: "جانور خطرے میں پڑ جاتے ہیں", en: "Animals are put in danger" }, { id: "more", ur: "جانور خود بخود بڑھ جاتے ہیں", en: "Animals increase by themselves" }, { id: "none", ur: "کچھ نہیں ہوتا", en: "Nothing happens" }, { id: "gold", ur: "سونا بنتا ہے", en: "Gold is made" }]),
      qItem(5, "بکری عام طور پر کہاں رہتی ہے؟", "Where does a goat usually live?", "🐐", "farm", [{ id: "farm", ur: "کھیت یا باڑے میں", en: "On a farm or in a pen" }, { id: "sea", ur: "سمندر میں", en: "In the sea" }, { id: "ice", ur: "برف میں", en: "In ice" }, { id: "cloud", ur: "بادل میں", en: "In a cloud" }]),
      qItem(5, "وہیل کہاں رہتی ہے؟", "Where does a whale live?", "🐋", "sea", [{ id: "sea", ur: "سمندر میں", en: "In the sea" }, { id: "nest", ur: "گھونسلے میں", en: "In a nest" }, { id: "desert", ur: "صحرا میں", en: "In the desert" }, { id: "tree", ur: "درخت پر", en: "On a tree" }]),
      qItem(5, "چیونٹی کہاں رہتی ہے؟", "Where does an ant live?", "🐜", "soil", [{ id: "soil", ur: "زمین یا بل میں", en: "In the soil or a nest" }, { id: "cloud", ur: "بادل میں", en: "In a cloud" }, { id: "ice", ur: "صرف برف میں", en: "Only in ice" }, { id: "space", ur: "خلا میں", en: "In space" }]),
      qItem(6, "بطخ کہاں رہ سکتی ہے؟", "Where can a duck live?", "🦆", "both", [{ id: "both", ur: "پانی اور خشکی دونوں پر", en: "On land and in water" }, { id: "space", ur: "صرف خلا میں", en: "Only in space" }, { id: "fire", ur: "آگ میں", en: "In fire" }, { id: "cloud", ur: "بادل میں", en: "In a cloud" }]),
      qItem(7, "جنگل کاٹنے سے پرندوں کا کیا نقصان ہوتا ہے؟", "How does cutting forests harm birds?", "🐦", "home", [{ id: "home", ur: "ان کا گھر اور خوراک ختم ہو جاتی ہے", en: "They lose homes and food" }, { id: "more", ur: "ان کے گھر بڑھ جاتے ہیں", en: "Their homes increase" }, { id: "none", ur: "کوئی نقصان نہیں", en: "No harm" }, { id: "gold", ur: "سونا ملتا ہے", en: "They get gold" }]),
    ],
    synonyms: [
      qItem(6, "The synonym of “happy” is ___.", "The synonym of “happy” is ___.", "😊", "glad", [{ id: "glad", ur: "glad", en: "glad" }, { id: "sad", ur: "sad", en: "sad" }, { id: "angry", ur: "angry", en: "angry" }, { id: "tired", ur: "tired", en: "tired" }]),
      qItem(6, "The synonym of “big” is ___.", "The synonym of “big” is ___.", "🐘", "large", [{ id: "large", ur: "large", en: "large" }, { id: "small", ur: "small", en: "small" }, { id: "tiny", ur: "tiny", en: "tiny" }, { id: "short", ur: "short", en: "short" }]),
      qItem(6, "The synonym of “begin” is ___.", "The synonym of “begin” is ___.", "▶️", "start", [{ id: "start", ur: "start", en: "start" }, { id: "end", ur: "end", en: "end" }, { id: "stop", ur: "stop", en: "stop" }, { id: "finish", ur: "finish", en: "finish" }]),
      qItem(6, "The synonym of “smart” is ___.", "The synonym of “smart” is ___.", "🧠", "clever", [{ id: "clever", ur: "clever", en: "clever" }, { id: "dull", ur: "dull", en: "dull" }, { id: "slow", ur: "slow", en: "slow" }, { id: "lazy", ur: "lazy", en: "lazy" }]),
      qItem(6, "The synonym of “quick” is ___.", "The synonym of “quick” is ___.", "🏃", "fast", [{ id: "fast", ur: "fast", en: "fast" }, { id: "slow", ur: "slow", en: "slow" }, { id: "late", ur: "late", en: "late" }, { id: "weak", ur: "weak", en: "weak" }]),
      qItem(6, "A synonym is a word with a ___ meaning.", "A synonym is a word with a ___ meaning.", "🔁", "same", [{ id: "same", ur: "similar", en: "similar" }, { id: "opp", ur: "opposite", en: "opposite" }, { id: "none", ur: "no", en: "no" }, { id: "number", ur: "number", en: "number" }]),
      qItem(7, "The synonym of “brave” is ___.", "The synonym of “brave” is ___.", "🦁", "courageous", [{ id: "courageous", ur: "courageous", en: "courageous" }, { id: "afraid", ur: "afraid", en: "afraid" }, { id: "weak", ur: "weak", en: "weak" }, { id: "shy", ur: "shy", en: "shy" }]),
      qItem(7, "The synonym of “silent” is ___.", "The synonym of “silent” is ___.", "🤫", "quiet", [{ id: "quiet", ur: "quiet", en: "quiet" }, { id: "loud", ur: "loud", en: "loud" }, { id: "noisy", ur: "noisy", en: "noisy" }, { id: "angry", ur: "angry", en: "angry" }]),
      qItem(7, "The synonym of “ancient” is ___.", "The synonym of “ancient” is ___.", "🏛️", "old", [{ id: "old", ur: "very old", en: "very old" }, { id: "new", ur: "new", en: "new" }, { id: "modern", ur: "modern", en: "modern" }, { id: "young", ur: "young", en: "young" }]),
      qItem(7, "The synonym of “assist” is ___.", "The synonym of “assist” is ___.", "🤝", "help", [{ id: "help", ur: "help", en: "help" }, { id: "stop", ur: "stop", en: "stop" }, { id: "hide", ur: "hide", en: "hide" }, { id: "break", ur: "break", en: "break" }]),
      qItem(7, "The synonym of “difficult” is ___.", "The synonym of “difficult” is ___.", "🧩", "hard", [{ id: "hard", ur: "hard", en: "hard" }, { id: "easy", ur: "easy", en: "easy" }, { id: "simple", ur: "simple", en: "simple" }, { id: "soft", ur: "soft", en: "soft" }]),
      qItem(7, "The synonym of “gift” is ___.", "The synonym of “gift” is ___.", "🎁", "present", [{ id: "present", ur: "present", en: "present" }, { id: "punish", ur: "punishment", en: "punishment" }, { id: "bill", ur: "bill", en: "bill" }, { id: "tax", ur: "tax", en: "tax" }]),
      qItem(6, "The synonym of “close” is ___.", "The synonym of “close” is ___.", "🚪", "shut", [{ id: "shut", ur: "shut", en: "shut" }, { id: "open", ur: "open", en: "open" }, { id: "far", ur: "far", en: "far" }, { id: "loud", ur: "loud", en: "loud" }]),
      qItem(6, "The synonym of “tiny” is ___.", "The synonym of “tiny” is ___.", "🐜", "small", [{ id: "small", ur: "small", en: "small" }, { id: "huge", ur: "huge", en: "huge" }, { id: "tall", ur: "tall", en: "tall" }, { id: "wide", ur: "wide", en: "wide" }]),
      qItem(6, "The synonym of “speak” is ___.", "The synonym of “speak” is ___.", "🗣️", "talk", [{ id: "talk", ur: "talk", en: "talk" }, { id: "sleep", ur: "sleep", en: "sleep" }, { id: "hide", ur: "hide", en: "hide" }, { id: "run", ur: "run", en: "run" }]),
      qItem(6, "The synonym of “angry” is ___.", "The synonym of “angry” is ___.", "😠", "mad", [{ id: "mad", ur: "mad", en: "mad" }, { id: "glad", ur: "glad", en: "glad" }, { id: "calm", ur: "calm", en: "calm" }, { id: "kind", ur: "kind", en: "kind" }]),
      qItem(7, "The synonym of “purchase” is ___.", "The synonym of “purchase” is ___.", "🛒", "buy", [{ id: "buy", ur: "buy", en: "buy" }, { id: "sell", ur: "sell", en: "sell" }, { id: "lose", ur: "lose", en: "lose" }, { id: "break", ur: "break", en: "break" }]),
      qItem(7, "The synonym of “reply” is ___.", "The synonym of “reply” is ___.", "💬", "answer", [{ id: "answer", ur: "answer", en: "answer" }, { id: "ask", ur: "ask", en: "ask" }, { id: "hide", ur: "hide", en: "hide" }, { id: "sleep", ur: "sleep", en: "sleep" }]),
    ],
    watercycle: [
      qItem(6, "سورج پانی کو گرم کر کے کیا بناتا ہے؟", "What does the Sun do to water?", "☀️", "evap", [{ id: "evap", ur: "بخارات بناتا ہے", en: "It turns water into vapour" }, { id: "freeze", ur: "فوراً پتھر بناتا ہے", en: "It turns water into stone" }, { id: "gold", ur: "سونا بناتا ہے", en: "It turns water into gold" }, { id: "sand", ur: "ریت بناتا ہے", en: "It turns water into sand" }]),
      qItem(6, "بادل کیسے بنتے ہیں؟", "How do clouds form?", "☁️", "cond", [{ id: "cond", ur: "بخارات ٹھنڈے ہو کر", en: "When water vapour cools" }, { id: "fire", ur: "آگ جلنے سے", en: "When fire burns" }, { id: "sand", ur: "ریت اڑنے سے", en: "When sand blows" }, { id: "rock", ur: "پتھر ٹوٹنے سے", en: "When rocks break" }]),
      qItem(6, "بارش پانی کے چکر کا کون سا حصہ ہے؟", "Rain is which part of the water cycle?", "🌧️", "precip", [{ id: "precip", ur: "بارش / نزول", en: "Precipitation" }, { id: "evap", ur: "صرف بخارات", en: "Only evaporation" }, { id: "freeze", ur: "صرف جمنا", en: "Only freezing" }, { id: "melt", ur: "صرف پگھلنا", en: "Only melting" }]),
      qItem(6, "دریا کا پانی آخر کہاں جا سکتا ہے؟", "Where can river water finally go?", "🌊", "sea", [{ id: "sea", ur: "سمندر میں", en: "To the sea" }, { id: "sun", ur: "سورج کے اندر", en: "Inside the Sun" }, { id: "moon", ur: "چاند پر", en: "To the Moon" }, { id: "star", ur: "ستاروں میں", en: "Into the stars" }]),
      qItem(6, "پانی کا چکر کیوں اہم ہے؟", "Why is the water cycle important?", "💧", "fresh", [{ id: "fresh", ur: "اس سے پانی بار بار ملتا رہتا ہے", en: "It keeps giving us water again" }, { id: "stop", ur: "اس سے پانی ختم ہو جاتا ہے", en: "It uses up all water forever" }, { id: "gold", ur: "اس سے سونا بنتا ہے", en: "It makes gold" }, { id: "none", ur: "کوئی فائدہ نہیں", en: "It has no use" }]),
      qItem(6, "گیلے کپڑے دھوپ میں کیوں سوکھتے ہیں؟", "Why do wet clothes dry in the sun?", "👕", "evap", [{ id: "evap", ur: "پانی بخارات بن کر اڑ جاتا ہے", en: "Water evaporates" }, { id: "freeze", ur: "پانی جم جاتا ہے", en: "Water freezes" }, { id: "stone", ur: "پانی پتھر بن جاتا ہے", en: "Water becomes stone" }, { id: "none", ur: "کپڑے پانی پی لیتے ہیں", en: "Clothes drink the water" }]),
      qItem(7, "بخارات بننے کو کیا کہتے ہیں؟", "What is the change of water into vapour called?", "♨️", "evap", [{ id: "evap", ur: "عمل تبخیر", en: "Evaporation" }, { id: "cond", ur: "عمل تکثیف", en: "Condensation" }, { id: "freeze", ur: "جمنا", en: "Freezing" }, { id: "melt", ur: "پگھلنا", en: "Melting" }]),
      qItem(7, "بخارات کا پانی کی بوندیں بننا کیا ہے؟", "What is vapour turning into water drops called?", "💦", "cond", [{ id: "cond", ur: "عمل تکثیف", en: "Condensation" }, { id: "evap", ur: "عمل تبخیر", en: "Evaporation" }, { id: "boil", ur: "ابلنا", en: "Boiling" }, { id: "melt", ur: "پگھلنا", en: "Melting" }]),
      qItem(7, "برف باری پانی کے چکر میں کیا ہے؟", "Snowfall is a form of what?", "❄️", "precip", [{ id: "precip", ur: "نزول", en: "Precipitation" }, { id: "evap", ur: "تبخیر", en: "Evaporation" }, { id: "cond", ur: "صرف تکثیف", en: "Only condensation" }, { id: "filter", ur: "فلٹر", en: "Filtering" }]),
      qItem(7, "پودے پانی کہاں سے فضا میں چھوڑتے ہیں؟", "How do plants return water to the air?", "🍃", "trans", [{ id: "trans", ur: "پتوں سے بخارات بنا کر", en: "By transpiration from leaves" }, { id: "root", ur: "صرف جڑ سے پتھر بنا کر", en: "By turning roots into stone" }, { id: "flower", ur: "پھول کھا کر", en: "By eating flowers" }, { id: "none", ur: "پودے پانی نہیں چھوڑتے", en: "Plants never release water" }]),
      qItem(7, "زیر زمین پانی کہاں جمع ہوتا ہے؟", "Where does underground water collect?", "🕳️", "ground", [{ id: "ground", ur: "زمین کے اندر", en: "Under the ground" }, { id: "sun", ur: "سورج پر", en: "On the Sun" }, { id: "cloud", ur: "صرف بادلوں میں", en: "Only in clouds" }, { id: "moon", ur: "چاند پر", en: "On the Moon" }]),
      qItem(7, "پانی بچانے کا اچھا طریقہ کیا ہے؟", "Which habit saves water?", "🚰", "tap", [{ id: "tap", ur: "نل بند رکھنا", en: "Turning off the tap" }, { id: "open", ur: "نل کھلا چھوڑنا", en: "Leaving the tap open" }, { id: "waste", ur: "پانی سڑک پر بہانا", en: "Pouring water on the road" }, { id: "play", ur: "پائپ سے سارا دن کھیلنا", en: "Playing with a hose all day" }]),
      qItem(6, "بادلوں سے عام طور پر کیا گرتا ہے؟", "What usually falls from clouds?", "🌧️", "rain", [{ id: "rain", ur: "بارش", en: "Rain" }, { id: "sand", ur: "ریت", en: "Sand" }, { id: "stone", ur: "پتھر", en: "Stones" }, { id: "fire", ur: "آگ", en: "Fire" }]),
      qItem(6, "سمندر کا پانی گرم ہو کر کیا بنتا ہے؟", "What does sea water become when the Sun heats it?", "🌊", "vapour", [{ id: "vapour", ur: "بخارات", en: "Water vapour" }, { id: "stone", ur: "پتھر", en: "Stone" }, { id: "sand", ur: "ریت", en: "Sand" }, { id: "gold", ur: "سونا", en: "Gold" }]),
      qItem(6, "پہاڑوں کی برف پگھل کر کہاں جا سکتی ہے؟", "Where can melted mountain snow go?", "🏔️", "river", [{ id: "river", ur: "ندی اور دریا میں", en: "Into streams and rivers" }, { id: "sun", ur: "سورج کے اندر", en: "Inside the Sun" }, { id: "moon", ur: "چاند پر", en: "To the Moon" }, { id: "star", ur: "ستاروں میں", en: "Into the stars" }]),
      qItem(6, "پودے پانی زیادہ تر کہاں سے لیتے ہیں؟", "Where do plants take in most of their water?", "🌱", "roots", [{ id: "roots", ur: "جڑوں سے", en: "Through the roots" }, { id: "flower", ur: "صرف پھول سے", en: "Only through the flower" }, { id: "fruit", ur: "صرف پھل سے", en: "Only through the fruit" }, { id: "cloud", ur: "صرف بادل سے", en: "Only from clouds" }]),
      qItem(7, "بارش کا پانی زمین میں جذب ہونا کیا کہلاتا ہے؟", "What is rain soaking into the ground called?", "🌧️", "infil", [{ id: "infil", ur: "جذب ہونا", en: "Infiltration" }, { id: "evap", ur: "صرف تبخیر", en: "Only evaporation" }, { id: "boil", ur: "ابلنا", en: "Boiling" }, { id: "melt", ur: "صرف پگھلنا", en: "Only melting" }]),
      qItem(7, "پانی کے چکر میں توانائی زیادہ تر کون دیتا ہے؟", "What gives most of the energy for the water cycle?", "☀️", "sun", [{ id: "sun", ur: "سورج", en: "The Sun" }, { id: "moon", ur: "چاند", en: "The Moon" }, { id: "lamp", ur: "بلب", en: "A lamp" }, { id: "fan", ur: "پنکھا", en: "A fan" }]),
    ],
    antonyms: [
      qItem(6, "The antonym of “happy” is ___.", "The antonym of “happy” is ___.", "😊", "sad", [{ id: "sad", ur: "sad", en: "sad" }, { id: "glad", ur: "glad", en: "glad" }, { id: "joyful", ur: "joyful", en: "joyful" }, { id: "merry", ur: "merry", en: "merry" }]),
      qItem(6, "The antonym of “big” is ___.", "The antonym of “big” is ___.", "🐘", "small", [{ id: "small", ur: "small", en: "small" }, { id: "large", ur: "large", en: "large" }, { id: "huge", ur: "huge", en: "huge" }, { id: "giant", ur: "giant", en: "giant" }]),
      qItem(6, "The antonym of “hot” is ___.", "The antonym of “hot” is ___.", "🔥", "cold", [{ id: "cold", ur: "cold", en: "cold" }, { id: "warm", ur: "warm", en: "warm" }, { id: "boiling", ur: "boiling", en: "boiling" }, { id: "heat", ur: "heat", en: "heat" }]),
      qItem(6, "The antonym of “day” is ___.", "The antonym of “day” is ___.", "🌞", "night", [{ id: "night", ur: "night", en: "night" }, { id: "noon", ur: "noon", en: "noon" }, { id: "morning", ur: "morning", en: "morning" }, { id: "sun", ur: "sun", en: "sun" }]),
      qItem(6, "The antonym of “open” is ___.", "The antonym of “open” is ___.", "🚪", "close", [{ id: "close", ur: "close", en: "close" }, { id: "unlock", ur: "unlock", en: "unlock" }, { id: "wide", ur: "wide", en: "wide" }, { id: "enter", ur: "enter", en: "enter" }]),
      qItem(6, "The antonym of “fast” is ___.", "The antonym of “fast” is ___.", "🏃", "slow", [{ id: "slow", ur: "slow", en: "slow" }, { id: "quick", ur: "quick", en: "quick" }, { id: "rapid", ur: "rapid", en: "rapid" }, { id: "swift", ur: "swift", en: "swift" }]),
      qItem(6, "An antonym is a word with the ___ meaning.", "An antonym is a word with the ___ meaning.", "↔️", "opp", [{ id: "opp", ur: "opposite", en: "opposite" }, { id: "same", ur: "same", en: "same" }, { id: "number", ur: "number", en: "number" }, { id: "none", ur: "no", en: "no" }]),
      qItem(6, "The antonym of “early” is ___.", "The antonym of “early” is ___.", "⏰", "late", [{ id: "late", ur: "late", en: "late" }, { id: "soon", ur: "soon", en: "soon" }, { id: "first", ur: "first", en: "first" }, { id: "quick", ur: "quick", en: "quick" }]),
      qItem(6, "The antonym of “full” is ___.", "The antonym of “full” is ___.", "🥛", "empty", [{ id: "empty", ur: "empty", en: "empty" }, { id: "filled", ur: "filled", en: "filled" }, { id: "heavy", ur: "heavy", en: "heavy" }, { id: "round", ur: "round", en: "round" }]),
      qItem(6, "The antonym of “clean” is ___.", "The antonym of “clean” is ___.", "🧼", "dirty", [{ id: "dirty", ur: "dirty", en: "dirty" }, { id: "neat", ur: "neat", en: "neat" }, { id: "fresh", ur: "fresh", en: "fresh" }, { id: "pure", ur: "pure", en: "pure" }]),
      qItem(7, "The antonym of “ancient” is ___.", "The antonym of “ancient” is ___.", "🏛️", "modern", [{ id: "modern", ur: "modern", en: "modern" }, { id: "old", ur: "old", en: "old" }, { id: "aged", ur: "aged", en: "aged" }, { id: "past", ur: "past", en: "past" }]),
      qItem(7, "The antonym of “brave” is ___.", "The antonym of “brave” is ___.", "🦁", "cowardly", [{ id: "cowardly", ur: "cowardly", en: "cowardly" }, { id: "bold", ur: "bold", en: "bold" }, { id: "fearless", ur: "fearless", en: "fearless" }, { id: "heroic", ur: "heroic", en: "heroic" }]),
      qItem(7, "The antonym of “arrive” is ___.", "The antonym of “arrive” is ___.", "🚌", "depart", [{ id: "depart", ur: "depart", en: "depart" }, { id: "reach", ur: "reach", en: "reach" }, { id: "come", ur: "come", en: "come" }, { id: "enter", ur: "enter", en: "enter" }]),
      qItem(7, "The antonym of “increase” is ___.", "The antonym of “increase” is ___.", "📈", "decrease", [{ id: "decrease", ur: "decrease", en: "decrease" }, { id: "grow", ur: "grow", en: "grow" }, { id: "rise", ur: "rise", en: "rise" }, { id: "add", ur: "add", en: "add" }]),
    ],
    mutazad: [
      qItem(7, "“خوش” کا متضاد کیا ہے؟", "What is the antonym of خوش?", "😊", "gham", [{ id: "gham", ur: "غمگین", en: "غمگین" }, { id: "shad", ur: "شاد", en: "شاد" }, { id: "hans", ur: "ہنستا", en: "ہنستا" }, { id: "pyara", ur: "پیارا", en: "پیارا" }]),
      qItem(7, "“بڑا” کا متضاد کیا ہے؟", "What is the antonym of بڑا?", "🐘", "chhota", [{ id: "chhota", ur: "چھوٹا", en: "چھوٹا" }, { id: "azeem", ur: "عظیم", en: "عظیم" }, { id: "lamba", ur: "لمبا", en: "لمبا" }, { id: "mota", ur: "موٹا", en: "موٹا" }]),
      qItem(7, "“دن” کا متضاد کیا ہے؟", "What is the antonym of دن?", "🌞", "raat", [{ id: "raat", ur: "رات", en: "رات" }, { id: "subah", ur: "صبح", en: "صبح" }, { id: "dopahar", ur: "دوپہر", en: "دوپہر" }, { id: "sham", ur: "شام", en: "شام" }]),
      qItem(7, "“گرم” کا متضاد کیا ہے؟", "What is the antonym of گرم?", "🔥", "thanda", [{ id: "thanda", ur: "ٹھنڈا", en: "ٹھنڈا" }, { id: "garam", ur: "گرم", en: "گرم" }, { id: "tez", ur: "تیز", en: "تیز" }, { id: "naram", ur: "نرم", en: "نرم" }]),
      qItem(7, "“دوست” کا متضاد کیا ہے؟", "What is the antonym of دوست?", "🤝", "dushman", [{ id: "dushman", ur: "دشمن", en: "دشمن" }, { id: "yaar", ur: "یار", en: "یار" }, { id: "sathi", ur: "ساتھی", en: "ساتھی" }, { id: "bhai", ur: "بھائی", en: "بھائی" }]),
      qItem(7, "“تیز” کا متضاد کیا ہے؟", "What is the antonym of تیز?", "🏃", "sust", [{ id: "sust", ur: "سست", en: "سست" }, { id: "tezraftaar", ur: "تیز رفتار", en: "تیز رفتار" }, { id: "phurtila", ur: "پھرتیلا", en: "پھرتیلا" }, { id: "jaldi", ur: "جلدی", en: "جلدی" }]),
      qItem(7, "متضاد کا مطلب کیا ہے؟", "What does متضاد mean?", "🔄", "opp", [{ id: "opp", ur: "الٹ معنی والا لفظ", en: "الٹ معنی والا لفظ" }, { id: "same", ur: "ہم معنی لفظ", en: "ہم معنی لفظ" }, { id: "fail", ur: "صرف فعل", en: "صرف فعل" }, { id: "nishan", ur: "صرف نشان", en: "صرف نشان" }]),
      qItem(7, "“آغاز” کا متضاد کیا ہے؟", "What is the antonym of آغاز?", "▶️", "ikhtitam", [{ id: "ikhtitam", ur: "اختتام", en: "اختتام" }, { id: "shuru", ur: "شروع", en: "شروع" }, { id: "pehla", ur: "پہلا", en: "پہلا" }, { id: "naya", ur: "نیا", en: "نیا" }]),
      qItem(7, "“خوبصورت” کا متضاد کیا ہے؟", "What is the antonym of خوبصورت?", "🌸", "badsurat", [{ id: "badsurat", ur: "بدصورت", en: "بدصورت" }, { id: "haseen", ur: "حسین", en: "حسین" }, { id: "pyara", ur: "پیارا", en: "پیارا" }, { id: "saaf", ur: "صاف", en: "صاف" }]),
      qItem(7, "“علم” کا متضاد کیا ہے؟", "What is the antonym of علم?", "📚", "jahalat", [{ id: "jahalat", ur: "جہالت", en: "جہالت" }, { id: "danish", ur: "دانش", en: "دانش" }, { id: "seekh", ur: "سیکھ", en: "سیکھ" }, { id: "kitab", ur: "کتاب", en: "کتاب" }]),
      qItem(7, "“امیر” کا متضاد کیا ہے؟", "What is the antonym of امیر?", "💰", "ghareeb", [{ id: "ghareeb", ur: "غریب", en: "غریب" }, { id: "ameer", ur: "امیر", en: "امیر" }, { id: "daulat", ur: "دولت مند", en: "دولت مند" }, { id: "maal", ur: "مالدار", en: "مالدار" }]),
      qItem(7, "“سچ” کا متضاد کیا ہے؟", "What is the antonym of سچ?", "💬", "jhoot", [{ id: "jhoot", ur: "جھوٹ", en: "جھوٹ" }, { id: "sachai", ur: "سچائی", en: "سچائی" }, { id: "haq", ur: "حق", en: "حق" }, { id: "theek", ur: "ٹھیک", en: "ٹھیک" }]),
    ],
    mutradif: [
      qItem(7, "“خوش” کا مترادف کیا ہے؟", "What is a synonym of خوش?", "😊", "shad", [{ id: "shad", ur: "شاد", en: "شاد" }, { id: "gham", ur: "غمگین", en: "غمگین" }, { id: "naraaz", ur: "ناراض", en: "ناراض" }, { id: "thaka", ur: "تھکا", en: "تھکا" }]),
      qItem(7, "“بڑا” کا مترادف کیا ہے؟", "What is a synonym of بڑا?", "🐘", "azeem", [{ id: "azeem", ur: "عظیم", en: "عظیم" }, { id: "chhota", ur: "چھوٹا", en: "چھوٹا" }, { id: "patla", ur: "پتلا", en: "پتلا" }, { id: "kam", ur: "کم", en: "کم" }]),
      qItem(7, "“سورج” کا مترادف کیا ہے؟", "What is a synonym of سورج?", "☀️", "aftab", [{ id: "aftab", ur: "آفتاب", en: "آفتاب" }, { id: "chand", ur: "چاند", en: "چاند" }, { id: "sitara", ur: "ستارہ", en: "ستارہ" }, { id: "badal", ur: "بادل", en: "بادل" }]),
      qItem(7, "“دوست” کا مترادف کیا ہے؟", "What is a synonym of دوست?", "🤝", "yaar", [{ id: "yaar", ur: "یار / ساتھی", en: "ساتھی" }, { id: "dushman", ur: "دشمن", en: "دشمن" }, { id: "ajnabi", ur: "اجنبی", en: "اجنبی" }, { id: "chor", ur: "چور", en: "چور" }]),
      qItem(7, "“گھر” کا مترادف کیا ہے؟", "What is a synonym of گھر?", "🏠", "makan", [{ id: "makan", ur: "مکان", en: "مکان" }, { id: "bazaar", ur: "بازار", en: "بازار" }, { id: "school", ur: "سکول", en: "سکول" }, { id: "maidan", ur: "میدان", en: "میدان" }]),
      qItem(7, "“تیز” کا مترادف کیا ہے؟", "What is a synonym of تیز?", "🏃", "tez", [{ id: "tez", ur: "پھرتیلا / تیز رفتار", en: "تیز رفتار" }, { id: "sust", ur: "سست", en: "سست" }, { id: "der", ur: "دیر", en: "دیر" }, { id: "kamzor", ur: "کمزور", en: "کمزور" }]),
      qItem(7, "مترادف کا مطلب کیا ہے؟", "What does مترادف mean?", "🔤", "same", [{ id: "same", ur: "ہم معنی لفظ", en: "ہم معنی لفظ" }, { id: "opp", ur: "الٹ لفظ", en: "الٹ لفظ" }, { id: "fail", ur: "صرف فعل", en: "صرف فعل" }, { id: "nishan", ur: "صرف نشان", en: "صرف نشان" }]),
      qItem(7, "“علم” کا مترادف کیا ہے؟", "What is a synonym of علم?", "📚", "danish", [{ id: "danish", ur: "دانش / جانکاری", en: "دانش" }, { id: "jahalat", ur: "جہالت", en: "جہالت" }, { id: "khel", ur: "کھیل", en: "کھیل" }, { id: "neend", ur: "نیند", en: "نیند" }]),
      qItem(7, "“رات” کا مترادف کیا ہے؟", "What is a synonym of رات?", "🌙", "shab", [{ id: "shab", ur: "شب", en: "شب" }, { id: "din", ur: "دن", en: "دن" }, { id: "subah", ur: "صبح", en: "صبح" }, { id: "dopahar", ur: "دوپہر", en: "دوپہر" }]),
      qItem(7, "“بہادر” کا مترادف کیا ہے؟", "What is a synonym of بہادر?", "🦁", "diler", [{ id: "diler", ur: "دلیر", en: "دلیر" }, { id: "dar", ur: "ڈرا ہوا", en: "ڈرا ہوا" }, { id: "kamzor", ur: "کمزور", en: "کمزور" }, { id: "sust", ur: "سست", en: "سست" }]),
      qItem(7, "“آغاز” کا مترادف کیا ہے؟", "What is a synonym of آغاز?", "▶️", "shuru", [{ id: "shuru", ur: "شروع", en: "شروع" }, { id: "ikhtitam", ur: "اختتام", en: "اختتام" }, { id: "ruk", ur: "رکنا", en: "رکنا" }, { id: "band", ur: "بند", en: "بند" }]),
      qItem(7, "“خوبصورت” کا مترادف کیا ہے؟", "What is a synonym of خوبصورت?", "🌸", "haseen", [{ id: "haseen", ur: "حسین", en: "حسین" }, { id: "badsurat", ur: "بدصورت", en: "بدصورت" }, { id: "ganda", ur: "گندا", en: "گندا" }, { id: "toota", ur: "ٹوٹا", en: "ٹوٹا" }]),
    ],
  };

  const PAKISTAN = [
    {
      promptUr: "ہمارے جھنڈے کا خاص رنگ کون سا ہے؟",
      promptEn: "Which is the special colour of our flag?",
      visual: "flag",
      answer: "green",
      options: [
        { id: "green", ur: "سبز", en: "Green" },
        { id: "red", ur: "لال", en: "Red" },
        { id: "blue", ur: "نیلا", en: "Blue" },
        { id: "yellow", ur: "پیلا", en: "Yellow" },
      ],
    },
    {
      promptUr: "جھنڈے پر کیا بنا ہے؟",
      promptEn: "What is on our flag?",
      visual: "flag",
      answer: "moon",
      options: [
        { id: "moon", ur: "چاند تارا", en: "Moon and star" },
        { id: "sun", ur: "سورج", en: "Sun" },
        { id: "tree", ur: "درخت", en: "Tree" },
        { id: "fish", ur: "مچھلی", en: "Fish" },
      ],
    },
    {
      promptUr: "ہمارا ملک کون سا ہے؟",
      promptEn: "What is our country?",
      visualEmoji: "🇵🇰",
      answer: "pk",
      options: [
        { id: "pk", ur: "پاکستان", en: "Pakistan" },
        { id: "in", ur: "بھارت", en: "India" },
        { id: "cn", ur: "چین", en: "China" },
        { id: "uk", ur: "برطانیہ", en: "UK" },
      ],
    },
    {
      promptUr: "پاکستان کا قومی پھول کون سا ہے؟",
      promptEn: "What is Pakistan's national flower?",
      visualEmoji: "🌼",
      answer: "jasmine",
      options: [
        { id: "jasmine", ur: "یاسمین / چنبیلی", en: "Jasmine" },
        { id: "rose", ur: "گلاب", en: "Rose" },
        { id: "sun", ur: "سورج مکھی", en: "Sunflower" },
        { id: "lotus", ur: "کنول", en: "Lotus" },
      ],
    },
    {
      promptUr: "پاکستان کا دارالحکومت کون سا ہے؟",
      promptEn: "What is the capital of Pakistan?",
      visualEmoji: "🏛️",
      answer: "isb",
      options: [
        { id: "isb", ur: "اسلام آباد", en: "Islamabad" },
        { id: "khi", ur: "کراچی", en: "Karachi" },
        { id: "lhr", ur: "لاہور", en: "Lahore" },
        { id: "pew", ur: "پشاور", en: "Peshawar" },
      ],
    },
    {
      promptUr: "جھنڈے کی سفید پٹی کس کی علامت ہے؟",
      promptEn: "The white stripe on the flag stands for?",
      visual: "flag",
      answer: "minority",
      options: [
        { id: "minority", ur: "اقلیتیں", en: "Minorities" },
        { id: "sea", ur: "سمندر", en: "Sea" },
        { id: "night", ur: "رات", en: "Night" },
        { id: "snow", ur: "برف", en: "Snow" },
      ],
    },
    {
      promptUr: "ہمیں کس طرح سلام کرنا چاہیے؟",
      promptEn: "How should we greet each other?",
      visualEmoji: "🤝",
      answer: "salam",
      options: [
        { id: "salam", ur: "السلام علیکم", en: "Assalamu Alaikum" },
        { id: "bye", ur: "اللہ حافظ", en: "Allah Hafiz" },
        { id: "thx", ur: "شکریہ", en: "Thank you" },
        { id: "no", ur: "نہیں", en: "No" },
      ],
    },
    {
      promptUr: "قومی کھیل کون سا ہے؟",
      promptEn: "What is the national sport?",
      visualEmoji: "🏑",
      answer: "hockey",
      options: [
        { id: "hockey", ur: "ہاکی", en: "Hockey" },
        { id: "cricket", ur: "کرکٹ", en: "Cricket" },
        { id: "football", ur: "فٹ بال", en: "Football" },
        { id: "kabaddi", ur: "کبڈی", en: "Kabaddi" },
      ],
    },
    {
      promptUr: "پاکستان کا قومی جانور کون سا ہے؟",
      promptEn: "What is Pakistan's national animal?",
      visualEmoji: "🐐",
      answer: "markhor",
      options: [
        { id: "markhor", ur: "مارخور", en: "Markhor" },
        { id: "lion", ur: "شیر", en: "Lion" },
        { id: "camel", ur: "اونٹ", en: "Camel" },
        { id: "goat", ur: "عام بکری", en: "A farm goat" },
      ],
    },
    {
      promptUr: "پاکستان کا قومی پرندہ کون سا ہے؟",
      promptEn: "What is Pakistan's national bird?",
      visualEmoji: "🐦",
      answer: "chukar",
      options: [
        { id: "chukar", ur: "چکور", en: "Chukar" },
        { id: "parrot", ur: "طوطا", en: "Parrot" },
        { id: "peacock", ur: "مور", en: "Peacock" },
        { id: "crow", ur: "کوا", en: "Crow" },
      ],
    },
    {
      promptUr: "پاکستان کا قومی پھل کون سا ہے؟",
      promptEn: "What is Pakistan's national fruit?",
      visualEmoji: "🥭",
      answer: "mango",
      options: [
        { id: "mango", ur: "آم", en: "Mango" },
        { id: "apple", ur: "سیب", en: "Apple" },
        { id: "banana", ur: "کیلا", en: "Banana" },
        { id: "orange", ur: "مالٹا", en: "Orange" },
      ],
    },
    {
      promptUr: "پاکستان کا قومی درخت کون سا ہے؟",
      promptEn: "What is Pakistan's national tree?",
      visualEmoji: "🌲",
      answer: "deodar",
      options: [
        { id: "deodar", ur: "دیار", en: "Deodar" },
        { id: "palm", ur: "کھجور", en: "Palm" },
        { id: "neem", ur: "نیم", en: "Neem" },
        { id: "banyan", ur: "برگد", en: "Banyan" },
      ],
    },
    {
      promptUr: "یوم پاکستان کب منایا جاتا ہے؟",
      promptEn: "When is Pakistan Day celebrated?",
      visualEmoji: "🇵🇰",
      answer: "mar23",
      options: [
        { id: "mar23", ur: "۲۳ مارچ", en: "23 March" },
        { id: "aug14", ur: "۱۴ اگست", en: "14 August" },
        { id: "dec25", ur: "۲۵ دسمبر", en: "25 December" },
        { id: "nov9", ur: "۹ نومبر", en: "9 November" },
      ],
    },
    {
      promptUr: "پاکستان کا سب سے اونچا پہاڑ کون سا ہے؟",
      promptEn: "What is the highest mountain in Pakistan?",
      visualEmoji: "🏔️",
      answer: "k2",
      options: [
        { id: "k2", ur: "کے ٹو", en: "K2" },
        { id: "everest", ur: "ایورسٹ", en: "Everest" },
        { id: "murree", ur: "مری کی پہاڑی", en: "A Murree hill" },
        { id: "none", ur: "کوئی پہاڑ نہیں", en: "No mountain" },
      ],
    },
    {
      promptUr: "قومی ترانہ عام طور پر کس زبان میں ہے؟",
      promptEn: "In which language is the national anthem mainly written?",
      visualEmoji: "🎵",
      answer: "urdu",
      options: [
        { id: "urdu", ur: "اردو", en: "Urdu" },
        { id: "french", ur: "فرانسیسی", en: "French" },
        { id: "chinese", ur: "چینی", en: "Chinese" },
        { id: "spanish", ur: "ہسپانوی", en: "Spanish" },
      ],
    },
  ];

  const ISLAM = [
    { min: 0, promptUr: "ہمارا رب کون ہے؟", promptEn: "Who is our Lord?", emoji: "🌙", answer: "allah", options: [
      { id: "allah", ur: "اللہ", en: "Allah" }, { id: "sun", ur: "سورج", en: "Sun" }, { id: "king", ur: "بادشاہ", en: "King" }, { id: "moon", ur: "چاند", en: "Moon" },
    ]},
    { min: 0, promptUr: "اللہ کتنے ہیں؟", promptEn: "How many is Allah?", emoji: "☝️", answer: "one", options: [
      { id: "one", ur: "ایک", en: "One" }, { id: "two", ur: "دو", en: "Two" }, { id: "many", ur: "بہت سے", en: "Many" }, { id: "three", ur: "تین", en: "Three" },
    ]},
    { min: 0, promptUr: "کھانے سے پہلے کیا پڑھتے ہیں؟", promptEn: "What do we say before eating?", emoji: "🍽️", answer: "bism", options: [
      { id: "bism", ur: "بسم اللہ", en: "Bismillah" }, { id: "bye", ur: "اللہ حافظ", en: "Allah Hafiz" }, { id: "hi", ur: "ہیلو", en: "Hello" }, { id: "no", ur: "نہیں", en: "No" },
    ]},
    { min: 0, promptUr: "کھانے کے بعد کیا کہتے ہیں؟", promptEn: "What do we say after eating?", emoji: "😋", answer: "hamd", options: [
      { id: "hamd", ur: "الحمدللہ", en: "Alhamdulillah" }, { id: "bism", ur: "بسم اللہ", en: "Bismillah" }, { id: "sorry", ur: "معاف کیجیے", en: "Sorry" }, { id: "wow", ur: "واہ", en: "Wow" },
    ]},
    { min: 0, promptUr: "مسلمان کیسے سلام کرتے ہیں؟", promptEn: "How do Muslims greet each other?", emoji: "🤝", answer: "salam", options: [
      { id: "salam", ur: "السلام علیکم", en: "Assalamu Alaikum" }, { id: "hi", ur: "ہائے", en: "Hi" }, { id: "bye", ur: "بائے", en: "Bye" }, { id: "ok", ur: "ٹھیک", en: "OK" },
    ]},
    { min: 0, promptUr: "مسجد کیا ہے؟", promptEn: "What is a mosque?", emoji: "🕌", answer: "house", options: [
      { id: "house", ur: "اللہ کا گھر", en: "House of Allah" }, { id: "shop", ur: "دکان", en: "Shop" }, { id: "park", ur: "پارک", en: "Park" }, { id: "school", ur: "صرف اسکول", en: "Only a school" },
    ]},
    { min: 0, promptUr: "ہمیں صاف کیوں رہنا چاہیے؟", promptEn: "Why should we stay clean?", emoji: "🧼", answer: "islam", options: [
      { id: "islam", ur: "اسلام صفائی سکھاتا ہے", en: "Islam teaches cleanliness" }, { id: "play", ur: "صرف کھیل کے لیے", en: "Only for play" }, { id: "rain", ur: "بارش کی وجہ سے", en: "Because of rain" }, { id: "none", ur: "کوئی وجہ نہیں", en: "No reason" },
    ]},
    { min: 0, promptUr: "ہمیں امی ابو سے کیسا سلوک کرنا چاہیے؟", promptEn: "How should we treat Ammi and Abbu?", emoji: "👨‍👩‍👧", answer: "kind", options: [
      { id: "kind", ur: "پیار اور ادب سے", en: "With love and respect" }, { id: "shout", ur: "چلا کر", en: "By shouting" }, { id: "ignore", ur: "نظرانداز کر کے", en: "By ignoring" }, { id: "hide", ur: "چھپ کر", en: "By hiding" },
    ]},
    { min: 1, promptUr: "مسلمانوں کی کتاب کون سی ہے؟", promptEn: "What is the holy book of Muslims?", emoji: "📖", answer: "quran", options: [
      { id: "quran", ur: "قرآن مجید", en: "The Holy Quran" }, { id: "story", ur: "کہانی کی کتاب", en: "A story book" }, { id: "news", ur: "اخبار", en: "Newspaper" }, { id: "draw", ur: "رنگ بھرو", en: "Colouring book" },
    ]},
    { min: 1, promptUr: "ہمارے آخری نبی کون ہیں؟", promptEn: "Who is our last Prophet?", emoji: "🌟", answer: "muhammad", options: [
      { id: "muhammad", ur: "حضرت محمد ﷺ", en: "Prophet Muhammad ﷺ" }, { id: "teacher", ur: "استاد", en: "A teacher" }, { id: "doctor", ur: "ڈاکٹر", en: "A doctor" }, { id: "king", ur: "بادشاہ", en: "A king" },
    ]},
    { min: 1, promptUr: "کعبہ کس شہر میں ہے؟", promptEn: "In which city is the Kaaba?", emoji: "🕋", answer: "makkah", options: [
      { id: "makkah", ur: "مکہ مکرمہ", en: "Makkah" }, { id: "lahore", ur: "لاہور", en: "Lahore" }, { id: "karachi", ur: "کراچی", en: "Karachi" }, { id: "islamabad", ur: "اسلام آباد", en: "Islamabad" },
    ]},
    { min: 1, promptUr: "رمضان میں بڑے مسلمان کیا رکھتے ہیں؟", promptEn: "What do grown Muslims keep in Ramadan?", emoji: "🌙", answer: "fast", options: [
      { id: "fast", ur: "روزہ", en: "Fast" }, { id: "party", ur: "صرف پارٹی", en: "Only a party" }, { id: "sleep", ur: "سارا دن سونا", en: "Sleep all day" }, { id: "game", ur: "صرف کھیل", en: "Only games" },
    ]},
    { min: 1, promptUr: "نماز سے پہلے کیا کرتے ہیں؟", promptEn: "What do we do before Salah?", emoji: "💧", answer: "wudu", options: [
      { id: "wudu", ur: "وضو", en: "Wudu" }, { id: "run", ur: "دوڑ", en: "Running" }, { id: "eat", ur: "کھانا", en: "Eating" }, { id: "tv", ur: "ٹی وی", en: "TV" },
    ]},
    { min: 2, promptUr: "مسلمان دن میں کتنی فرض نمازیں پڑھتے ہیں؟", promptEn: "How many daily obligatory prayers are there?", emoji: "🕌", answer: "five", options: [
      { id: "five", ur: "پانچ", en: "Five" }, { id: "two", ur: "دو", en: "Two" }, { id: "one", ur: "ایک", en: "One" }, { id: "ten", ur: "دس", en: "Ten" },
    ]},
    { min: 2, promptUr: "فجر کی نماز کب ہوتی ہے؟", promptEn: "When is Fajr prayer?", emoji: "🌅", answer: "dawn", options: [
      { id: "dawn", ur: "صبح سویرے", en: "Early morning" }, { id: "night", ur: "رات گئے", en: "Late night" }, { id: "noon", ur: "دوپہر", en: "Noon" }, { id: "evening", ur: "شام", en: "Evening" },
    ]},
    { min: 2, promptUr: "کلمہ طیبہ کا پہلا حصہ کیا ہے؟", promptEn: "What is the first part of Kalima Tayyaba?", emoji: "☝️", answer: "lailaha", options: [
      { id: "lailaha", ur: "لا الہ الا اللہ", en: "La ilaha illallah" }, { id: "bism", ur: "بسم اللہ", en: "Bismillah" }, { id: "salam", ur: "السلام علیکم", en: "Assalamu Alaikum" }, { id: "shukr", ur: "شکریہ", en: "Thank you" },
    ]},
    { min: 2, promptUr: "اسلام کے کتنے ارکان ہیں؟", promptEn: "How many pillars of Islam are there?", emoji: "5️⃣", answer: "five", options: [
      { id: "five", ur: "پانچ", en: "Five" }, { id: "three", ur: "تین", en: "Three" }, { id: "two", ur: "دو", en: "Two" }, { id: "seven", ur: "سات", en: "Seven" },
    ]},
    { min: 2, promptUr: "نماز میں منہ کس طرف کرتے ہیں؟", promptEn: "Which way do we face in Salah?", emoji: "🕋", answer: "qibla", options: [
      { id: "qibla", ur: "قبلہ / کعبہ", en: "Qibla / Kaaba" }, { id: "sun", ur: "سورج", en: "The sun" }, { id: "door", ur: "دروازہ", en: "The door" }, { id: "tv", ur: "ٹی وی", en: "TV" },
    ]},
    { min: 2, promptUr: "جمعہ کی نماز کس دن ہوتی ہے؟", promptEn: "On which day is Jummah prayer?", emoji: "📅", answer: "friday", options: [
      { id: "friday", ur: "جمعہ", en: "Friday" }, { id: "sunday", ur: "اتوار", en: "Sunday" }, { id: "monday", ur: "پیر", en: "Monday" }, { id: "sat", ur: "ہفتہ", en: "Saturday" },
    ]},
    { min: 3, promptUr: "مغرب کی نماز کب ہوتی ہے؟", promptEn: "When is Maghrib prayer?", emoji: "🌇", answer: "sunset", options: [
      { id: "sunset", ur: "سورج غروب کے بعد", en: "After sunset" }, { id: "dawn", ur: "فجر سے پہلے", en: "Before dawn" }, { id: "noon", ur: "دوپہر", en: "Noon" }, { id: "midnight", ur: "آدھی رات", en: "Midnight" },
    ]},
    { min: 3, promptUr: "زکوٰۃ کیا ہے؟", promptEn: "What is Zakat?", emoji: "💝", answer: "charity", options: [
      { id: "charity", ur: "غریبوں کی مدد / صدقہ", en: "Help for the poor" }, { id: "game", ur: "ایک کھیل", en: "A game" }, { id: "food", ur: "صرف مٹھائی", en: "Only sweets" }, { id: "sleep", ur: "نیند", en: "Sleep" },
    ]},
    { min: 3, promptUr: "حج کہاں ادا ہوتا ہے؟", promptEn: "Where is Hajj performed?", emoji: "🕋", answer: "makkah", options: [
      { id: "makkah", ur: "مکہ مکرمہ", en: "Makkah" }, { id: "madinah", ur: "صرف بازار", en: "Only a market" }, { id: "home", ur: "گھر", en: "Home" }, { id: "park", ur: "پارک", en: "Park" },
    ]},
    { min: 3, promptUr: "وضو میں سب سے پہلے کیا دھوتے ہیں؟", promptEn: "What do we wash first in Wudu?", emoji: "🙌", answer: "hands", options: [
      { id: "hands", ur: "ہاتھ", en: "Hands" }, { id: "feet", ur: "پاؤں", en: "Feet" }, { id: "hair", ur: "بال", en: "Hair" }, { id: "bag", ur: "بستہ", en: "School bag" },
    ]},
    { min: 3, promptUr: "ہمیں سچ کیوں بولنا چاہیے؟", promptEn: "Why should we always tell the truth?", emoji: "💬", answer: "allah", options: [
      { id: "allah", ur: "اللہ سچ پسند کرتا ہے", en: "Allah loves truth" }, { id: "game", ur: "کھیل جیتنے کے لیے", en: "To win a game" }, { id: "hide", ur: "چھپنے کے لیے", en: "To hide" }, { id: "none", ur: "کوئی وجہ نہیں", en: "No reason" },
    ]},
    { min: 3, promptUr: "عید کب منائی جاتی ہے؟", promptEn: "When do Muslims celebrate Eid?", emoji: "🎉", answer: "eid", options: [
      { id: "eid", ur: "رمضان اور حج کے بعد", en: "After Ramadan and Hajj" }, { id: "rain", ur: "ہر بارش پر", en: "After every rain" }, { id: "monday", ur: "ہر پیر", en: "Every Monday" }, { id: "school", ur: "روزانہ اسکول میں", en: "Every school day" },
    ]},
    { min: 4, promptUr: "اسلامی سال کا پہلا مہینہ کون سا ہے؟", promptEn: "What is the first Islamic month?", emoji: "🌙", answer: "muh", options: [
      { id: "muh", ur: "محرم", en: "Muharram" }, { id: "ram", ur: "رمضان", en: "Ramadan" }, { id: "shaw", ur: "شوال", en: "Shawwal" }, { id: "hij", ur: "ذوالحجہ", en: "Dhul Hijjah" },
    ]},
    { min: 4, promptUr: "روزے کس مہینے میں رکھے جاتے ہیں؟", promptEn: "In which month do Muslims fast?", emoji: "🌴", answer: "ram", options: [
      { id: "ram", ur: "رمضان", en: "Ramadan" }, { id: "muh", ur: "محرم", en: "Muharram" }, { id: "raj", ur: "رجب", en: "Rajab" }, { id: "saf", ur: "صفر", en: "Safar" },
    ]},
    { min: 4, promptUr: "مغرب کی فرض رکعتیں کتنی ہیں؟", promptEn: "How many fard rakats are in Maghrib?", emoji: "🌇", answer: "three", options: [
      { id: "three", ur: "تین", en: "Three" }, { id: "two", ur: "دو", en: "Two" }, { id: "four", ur: "چار", en: "Four" }, { id: "five", ur: "پانچ", en: "Five" },
    ]},
    { min: 4, promptUr: "فجر کی فرض رکعتیں کتنی ہیں؟", promptEn: "How many fard rakats are in Fajr?", emoji: "🌅", answer: "two", options: [
      { id: "two", ur: "دو", en: "Two" }, { id: "three", ur: "تین", en: "Three" }, { id: "four", ur: "چار", en: "Four" }, { id: "one", ur: "ایک", en: "One" },
    ]},
    { min: 4, promptUr: "افطار کب کرتے ہیں؟", promptEn: "When do we break the fast?", emoji: "🌇", answer: "sunset", options: [
      { id: "sunset", ur: "سورج ڈوبنے پر", en: "At sunset" }, { id: "noon", ur: "دوپہر کو", en: "At noon" }, { id: "midnight", ur: "آدھی رات", en: "At midnight" }, { id: "morning", ur: "صبح سویرے", en: "Early morning" },
    ]},
    { min: 5, promptUr: "حج کس مہینے میں ہوتا ہے؟", promptEn: "In which month is Hajj performed?", emoji: "🕋", answer: "hij", options: [
      { id: "hij", ur: "ذوالحجہ", en: "Dhul Hijjah" }, { id: "ram", ur: "رمضان", en: "Ramadan" }, { id: "shaw", ur: "شوال", en: "Shawwal" }, { id: "muh", ur: "محرم", en: "Muharram" },
    ]},
    { min: 5, promptUr: "عید الفطر کس مہینے میں آتی ہے؟", promptEn: "In which month is Eid ul-Fitr?", emoji: "🎉", answer: "shaw", options: [
      { id: "shaw", ur: "شوال", en: "Shawwal" }, { id: "ram", ur: "رمضان", en: "Ramadan" }, { id: "hij", ur: "ذوالحجہ", en: "Dhul Hijjah" }, { id: "sha", ur: "شعبان", en: "Shaban" },
    ]},
    { min: 5, promptUr: "رکوع میں کیا پڑھتے ہیں؟", promptEn: "What do we say in Ruku?", emoji: "🙇", answer: "azeem", options: [
      { id: "azeem", ur: "سبحان ربی العظیم", en: "Subhana Rabbiyal Azeem" }, { id: "ala", ur: "سبحان ربی الاعلی", en: "Subhana Rabbiyal A'la" }, { id: "salam", ur: "السلام علیکم", en: "Assalamu Alaikum" }, { id: "bism", ur: "بسم اللہ", en: "Bismillah" },
    ]},
    { min: 5, promptUr: "سجدے میں کیا پڑھتے ہیں؟", promptEn: "What do we say in Sajdah?", emoji: "🧎", answer: "ala", options: [
      { id: "ala", ur: "سبحان ربی الاعلی", en: "Subhana Rabbiyal A'la" }, { id: "azeem", ur: "سبحان ربی العظیم", en: "Subhana Rabbiyal Azeem" }, { id: "akbar", ur: "صرف اللہ اکبر", en: "Only Allahu Akbar" }, { id: "hamd", ur: "الحمدللہ", en: "Alhamdulillah" },
    ]},
    { min: 6, promptUr: "اسلام کے پانچ ارکان میں روزہ کس نمبر پر آتا ہے؟", promptEn: "Fasting in Ramadan is which pillar of Islam?", emoji: "🌙", answer: "sawm", options: [
      { id: "sawm", ur: "صوم", en: "Sawm" }, { id: "zakat", ur: "زکوٰۃ", en: "Zakat" }, { id: "hajj", ur: "حج", en: "Hajj" }, { id: "salah", ur: "صرف نماز", en: "Only Salah" },
    ]},
    { min: 6, promptUr: "وضو میں چہرہ کتنی بار دھوتے ہیں؟", promptEn: "How many times do we wash the face in Wudu?", emoji: "💧", answer: "three", options: [
      { id: "three", ur: "تین بار", en: "Three times" }, { id: "one", ur: "ایک بار", en: "Once" }, { id: "five", ur: "پانچ بار", en: "Five times" }, { id: "seven", ur: "سات بار", en: "Seven times" },
    ]},
    { min: 6, promptUr: "جمعہ کے دن کون سی نماز خاص ہے؟", promptEn: "Which special prayer is on Friday?", emoji: "🕌", answer: "jummah", options: [
      { id: "jummah", ur: "جمعہ کی نماز", en: "Jummah prayer" }, { id: "fajr", ur: "صرف فجر", en: "Only Fajr" }, { id: "isha", ur: "صرف عشاء", en: "Only Isha" }, { id: "none", ur: "کوئی نہیں", en: "None" },
    ]},
    { min: 7, promptUr: "عید الاضحیٰ کس مہینے میں آتی ہے؟", promptEn: "In which month is Eid ul-Adha?", emoji: "🐑", answer: "hij", options: [
      { id: "hij", ur: "ذوالحجہ", en: "Dhul Hijjah" }, { id: "shaw", ur: "شوال", en: "Shawwal" }, { id: "ram", ur: "رمضان", en: "Ramadan" }, { id: "raj", ur: "رجب", en: "Rajab" },
    ]},
    { min: 7, promptUr: "نماز میں منہ کس طرف کرتے ہیں؟", promptEn: "Which direction do we face in Salah?", emoji: "🕋", answer: "qibla", options: [
      { id: "qibla", ur: "قبلہ یعنی کعبہ کی طرف", en: "Qibla, towards the Kaaba" }, { id: "east", ur: "ہمیشہ مشرق", en: "Always east" }, { id: "north", ur: "ہمیشہ شمال", en: "Always north" }, { id: "sun", ur: "سورج کی طرف", en: "Towards the sun" },
    ]},
    { min: 7, promptUr: "زکوٰۃ کس پر فرض ہوتی ہے؟", promptEn: "Who must pay Zakat?", emoji: "💝", answer: "wealth", options: [
      { id: "wealth", ur: "صاحب نصاب مسلمان پر", en: "A Muslim who has enough wealth" }, { id: "child", ur: "ہر چھوٹے بچے پر", en: "Every small child" }, { id: "guest", ur: "ہر مہمان پر", en: "Every guest" }, { id: "none", ur: "کسی پر نہیں", en: "No one" },
    ]},
    { min: 4, promptUr: "ظہر کی فرض رکعتیں کتنی ہیں؟", promptEn: "How many fard rakats are in Zuhr?", emoji: "🌞", answer: "four", options: [
      { id: "four", ur: "چار", en: "Four" }, { id: "two", ur: "دو", en: "Two" }, { id: "three", ur: "تین", en: "Three" }, { id: "five", ur: "پانچ", en: "Five" },
    ]},
    { min: 4, promptUr: "ہمارے نبی ﷺ کا نام کیا ہے؟", promptEn: "What is the name of our Prophet ﷺ?", emoji: "🌙", answer: "muhammad", options: [
      { id: "muhammad", ur: "حضرت محمد ﷺ", en: "Prophet Muhammad ﷺ" }, { id: "ibrahim", ur: "صرف ایک بادشاہ", en: "Only a king" }, { id: "teacher", ur: "صرف استاد", en: "Only a teacher" }, { id: "none", ur: "کوئی نام نہیں", en: "No name" },
    ]},
    { min: 4, promptUr: "قرآن کس زبان میں نازل ہوا؟", promptEn: "In which language was the Quran revealed?", emoji: "📖", answer: "arabic", options: [
      { id: "arabic", ur: "عربی", en: "Arabic" }, { id: "urdu", ur: "اردو", en: "Urdu" }, { id: "english", ur: "انگریزی", en: "English" }, { id: "persian", ur: "فارسی", en: "Persian" },
    ]},
    { min: 5, promptUr: "عشاء کی فرض رکعتیں کتنی ہیں؟", promptEn: "How many fard rakats are in Isha?", emoji: "🌙", answer: "four", options: [
      { id: "four", ur: "چار", en: "Four" }, { id: "two", ur: "دو", en: "Two" }, { id: "three", ur: "تین", en: "Three" }, { id: "one", ur: "ایک", en: "One" },
    ]},
    { min: 5, promptUr: "پہلی وحی کہاں نازل ہوئی؟", promptEn: "Where was the first revelation sent down?", emoji: "🕋", answer: "hira", options: [
      { id: "hira", ur: "غار حرا", en: "Cave Hira" }, { id: "school", ur: "ایک سکول", en: "A school" }, { id: "market", ur: "بازار", en: "A market" }, { id: "palace", ur: "محل", en: "A palace" },
    ]},
    { min: 5, promptUr: "مسلمان کس کتاب پر ایمان رکھتے ہیں؟", promptEn: "Which book do Muslims believe in?", emoji: "📗", answer: "quran", options: [
      { id: "quran", ur: "قرآن مجید", en: "The Holy Quran" }, { id: "comic", ur: "صرف کہانی کی کتاب", en: "Only a story book" }, { id: "map", ur: "نقشہ", en: "A map" }, { id: "diary", ur: "ڈائری", en: "A diary" },
    ]},
    { min: 6, promptUr: "اسلام کا پہلا رکن کیا ہے؟", promptEn: "What is the first pillar of Islam?", emoji: "☝️", answer: "kalima", options: [
      { id: "kalima", ur: "کلمہ / ایمان", en: "Kalima / faith" }, { id: "hajj", ur: "صرف حج", en: "Only Hajj" }, { id: "zakat", ur: "صرف زکوٰۃ", en: "Only Zakat" }, { id: "fast", ur: "صرف روزہ", en: "Only fasting" },
    ]},
    { min: 6, promptUr: "ہجرت کس شہر کی طرف ہوئی؟", promptEn: "To which city did the Hijrah take place?", emoji: "🕋", answer: "madinah", options: [
      { id: "madinah", ur: "مدینہ منورہ", en: "Madinah" }, { id: "lahore", ur: "لاہور", en: "Lahore" }, { id: "karachi", ur: "کراچی", en: "Karachi" }, { id: "taif", ur: "صرف طائف", en: "Only Taif" },
    ]},
    { min: 6, promptUr: "وضو ٹوٹ جائے تو نماز سے پہلے کیا کریں؟", promptEn: "What should we do before Salah if Wudu is broken?", emoji: "💧", answer: "wudu", options: [
      { id: "wudu", ur: "دوبارہ وضو", en: "Make Wudu again" }, { id: "sleep", ur: "سو جائیں", en: "Go to sleep" }, { id: "eat", ur: "کھانا کھائیں", en: "Eat a meal" }, { id: "run", ur: "دوڑ لگائیں", en: "Go for a run" },
    ]},
    { min: 7, promptUr: "آخری نبی کون ہیں؟", promptEn: "Who is the last Prophet?", emoji: "🌙", answer: "muhammad", options: [
      { id: "muhammad", ur: "حضرت محمد ﷺ", en: "Prophet Muhammad ﷺ" }, { id: "isa", ur: "حضرت عیسیٰ علیہ السلام", en: "Prophet Isa" }, { id: "musa", ur: "حضرت موسیٰ علیہ السلام", en: "Prophet Musa" }, { id: "nuh", ur: "حضرت نوح علیہ السلام", en: "Prophet Nuh" },
    ]},
    { min: 7, promptUr: "قرآن مجید کی کتنی سورتیں ہیں؟", promptEn: "How many surahs are in the Quran?", emoji: "📖", answer: "114", options: [
      { id: "114", ur: "۱۱۴", en: "114" }, { id: "30", ur: "۳۰", en: "30" }, { id: "99", ur: "۹۹", en: "99" }, { id: "100", ur: "۱۰۰", en: "100" },
    ]},
    { min: 7, promptUr: "شب قدر کس مہینے میں آتی ہے؟", promptEn: "In which month is Laylatul Qadr?", emoji: "🌌", answer: "ram", options: [
      { id: "ram", ur: "رمضان", en: "Ramadan" }, { id: "shaw", ur: "شوال", en: "Shawwal" }, { id: "muh", ur: "محرم", en: "Muharram" }, { id: "raj", ur: "رجب", en: "Rajab" },
    ]},
  ];

  const DUAS = [
    { min: 0, id: "bism", occasionUr: "کھانے سے پہلے", occasionEn: "Before eating", arabic: "بِسْمِ اللّٰہِ", ur: "بسم اللہ", en: "Bismillah", meaningUr: "اللہ کے نام سے شروع", meaningEn: "I begin in the name of Allah", emoji: "🍽️" },
    { min: 0, id: "hamd", occasionUr: "کھانے کے بعد", occasionEn: "After eating", arabic: "اَلْحَمْدُ لِلّٰہِ", ur: "الحمدللہ", en: "Alhamdulillah", meaningUr: "سب تعریف اللہ کے لیے", meaningEn: "All praise is for Allah", emoji: "😊" },
    { min: 0, id: "salam", occasionUr: "سلام کرتے وقت", occasionEn: "When greeting", arabic: "اَلسَّلَامُ عَلَيْكُمْ", ur: "السلام علیکم", en: "Assalamu Alaikum", meaningUr: "آپ پر سلامتی ہو", meaningEn: "Peace be upon you", emoji: "🤝" },
    { min: 0, id: "shukr", occasionUr: "شکریہ کہتے وقت", occasionEn: "When saying thank you", arabic: "جَزَاكَ اللّٰہُ خَيْرًا", ur: "جزاک اللہ خیرا", en: "JazakAllahu Khairan", meaningUr: "اللہ آپ کو اچھا بدلہ دے", meaningEn: "May Allah reward you with good", emoji: "💛" },
    { min: 1, id: "sleep", occasionUr: "سونے سے پہلے", occasionEn: "Before sleeping", arabic: "اَللّٰھُمَّ بِسْمِكَ أَمُوْتُ وَأَحْيَا", ur: "اللھم باسمک اموت واحیا", en: "Allahumma bismika amutu wa ahya", meaningUr: "اے اللہ! تیرے نام سے مرتا اور جیتا ہوں", meaningEn: "O Allah, in Your name I die and live", emoji: "😴" },
    { min: 1, id: "wake", occasionUr: "جاگنے کے بعد", occasionEn: "After waking up", arabic: "اَلْحَمْدُ لِلّٰہِ الَّذِيْ أَحْيَانَا", ur: "الحمدللہ الذی احیانا", en: "Alhamdulillahil-ladhi ahyana", meaningUr: "اللہ کا شکر جس نے ہمیں زندگی دی", meaningEn: "Praise Allah who gave us life again", emoji: "🌅" },
    { min: 1, id: "leave", occasionUr: "گھر سے نکلتے وقت", occasionEn: "When leaving home", arabic: "بِسْمِ اللّٰہِ تَوَكَّلْتُ عَلَى اللّٰہِ", ur: "بسم اللہ توکلت علی اللہ", en: "Bismillahi tawakkaltu alallah", meaningUr: "اللہ کے نام سے، اللہ پر بھروسہ", meaningEn: "In Allah's name, I trust in Allah", emoji: "🚪" },
    { min: 1, id: "enter", occasionUr: "گھر میں داخل ہوتے وقت", occasionEn: "When entering home", arabic: "بِسْمِ اللّٰہِ وَلَجْنَا", ur: "بسم اللہ ولجنا", en: "Bismillahi walajna", meaningUr: "اللہ کے نام سے ہم داخل ہوئے", meaningEn: "In Allah's name we enter", emoji: "🏠" },
    { min: 2, id: "toiletin", occasionUr: "بیت الخلا جانے سے پہلے", occasionEn: "Before entering the toilet", arabic: "اَللّٰھُمَّ إِنِّيْ أَعُوْذُبِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ", ur: "اللھم انی اعوذبک من الخبث والخبائث", en: "Allahumma inni a'udhu bika minal khubuthi wal khaba'ith", meaningUr: "اے اللہ! میں ناپاکی سے تیری پناہ چاہتا ہوں", meaningEn: "O Allah, I seek refuge from impurity", emoji: "🚻" },
    { min: 2, id: "toileout", occasionUr: "بیت الخلا سے نکلتے وقت", occasionEn: "After leaving the toilet", arabic: "غُفْرَانَكَ", ur: "غفرانک", en: "Ghufranaka", meaningUr: "اے اللہ! تیری بخشش چاہتا ہوں", meaningEn: "I seek Your forgiveness", emoji: "🫧" },
    { min: 2, id: "mosque", occasionUr: "مسجد میں داخل ہوتے وقت", occasionEn: "When entering the mosque", arabic: "اَللّٰھُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ", ur: "اللھم افتح لی ابواب رحمتک", en: "Allahumma aftah li abwaba rahmatik", meaningUr: "اے اللہ! میرے لیے رحمت کے دروازے کھول دے", meaningEn: "O Allah, open the doors of Your mercy", emoji: "🕌" },
    { min: 2, id: "wudu", occasionUr: "وضو کے بعد", occasionEn: "After Wudu", arabic: "أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللّٰہُ", ur: "اشہد ان لا الہ الا اللہ", en: "Ashhadu alla ilaha illallah", meaningUr: "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں", meaningEn: "I bear witness that none is worthy of worship except Allah", emoji: "💧" },
    { min: 3, id: "ilm", occasionUr: "علم مانگنے کی دعا", occasionEn: "Dua for knowledge", whenEn: "when asking for knowledge", arabic: "رَبِّ زِدْنِيْ عِلْمًا", ur: "رب زدنی علما", en: "Rabbi zidni ilma", meaningUr: "اے میرے رب! میرے علم میں اضافہ فرما", meaningEn: "My Lord, increase me in knowledge", emoji: "📚" },
    { min: 3, id: "parents", occasionUr: "والدین کے لیے دعا", occasionEn: "Dua for parents", whenEn: "for Ammi and Abbu", arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا", ur: "رب ارحمہما کما ربیانی صغیرا", en: "Rabbir hamhuma kama rabbayani sagheera", meaningUr: "اے رب! ان پر رحم فرما جیسے انہوں نے بچپن میں مجھے پالا", meaningEn: "My Lord, have mercy on them as they raised me when I was small", emoji: "💞" },
    { min: 3, id: "travel", occasionUr: "سفر کی دعا", occasionEn: "Dua for travel", whenEn: "when travelling", arabic: "سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا", ur: "سبحان الذی سخر لنا ھذا", en: "Subhanalladhi sakhkhara lana hadha", meaningUr: "پاک ہے وہ ذات جس نے اسے ہمارے تابع کیا", meaningEn: "Glory to Him who made this subservient to us", emoji: "🚌" },
    { min: 3, id: "forgive", occasionUr: "معافی مانگتے وقت", occasionEn: "When asking forgiveness", arabic: "أَسْتَغْفِرُ اللّٰہَ", ur: "استغفر اللہ", en: "Astaghfirullah", meaningUr: "میں اللہ سے معافی مانگتا ہوں", meaningEn: "I seek forgiveness from Allah", emoji: "🤍" },
    { min: 4, id: "sehri", occasionUr: "سحری کی نیت", occasionEn: "Intention for fasting", whenEn: "when intending to fast", arabic: "وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ", ur: "وبصوم غد نویت من شہر رمضان", en: "Wa bisawmi ghadin nawaitu min shahri Ramadan", meaningUr: "میں نے رمضان کے کل کے روزے کی نیت کی", meaningEn: "I intend to keep the fast of tomorrow in Ramadan", emoji: "🌌" },
    { min: 4, id: "iftar", occasionUr: "افطار کی دعا", occasionEn: "Dua at iftar", whenEn: "when breaking the fast", arabic: "اَللّٰھُمَّ اِنِّیْ لَکَ صُمْتُ وَبِکَ اٰمَنْتُ وَعَلَیْکَ تَوَکَّلْتُ وَعَلٰی رِزْقِکَ اَفْطَرْتُ", ur: "اللھم انی لک صمت وبک آمنت وعلیک توکلت وعلی رزقک افطرت", en: "Allahumma inni laka sumtu wa bika aamantu wa alaika tawakkaltu wa ala rizqika aftartu", meaningUr: "اے اللہ! میں نے تیرے لیے روزہ رکھا، تجھ پر ایمان لایا، تجھ پر بھروسہ کیا اور تیرے رزق سے افطار کیا", meaningEn: "O Allah, I fasted for You, believed in You, trusted You, and broke my fast with Your provision", emoji: "🌴" },
    { min: 5, id: "adhan", occasionUr: "اذان کے بعد", occasionEn: "After the Adhan", whenEn: "after the Adhan", arabic: "اَللّٰھُمَّ رَبَّ ھٰذِہِ الدَّعْوَۃِ التَّامَّۃِ", ur: "اللھم رب ھذہ الدعوۃ التامہ", en: "Allahumma Rabba hazihid-dawatit-tammah", meaningUr: "اے اللہ! اس کامل پکار کے رب", meaningEn: "O Allah, Lord of this perfect call", emoji: "📢" },
    { min: 6, id: "istikhara", occasionUr: "استخارہ کی دعا", occasionEn: "Dua of Istikhara", whenEn: "when asking Allah for guidance", arabic: "اَللّٰھُمَّ إِنِّيْ أَسْتَخِيْرُكَ بِعِلْمِكَ", ur: "اللھم انی استخیرک بعلمک", en: "Allahumma inni astakhiruka bi ilmika", meaningUr: "اے اللہ! میں تیرے علم کے ذریعے بھلائی مانگتا ہوں", meaningEn: "O Allah, I seek the good through Your knowledge", emoji: "🤲" },
    { min: 7, id: "yunus", occasionUr: "مشکل وقت کی دعا", occasionEn: "Dua in difficulty", whenEn: "in a difficult time", arabic: "لَّا إِلٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", ur: "لا الہ الا انت سبحانک انی کنت من الظالمین", en: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin", meaningUr: "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں قصوروار ہوں", meaningEn: "There is no god but You. Glory be to You. I have been among the wrongdoers", emoji: "🌊" },
    { min: 4, id: "sneez", occasionUr: "چھینک آنے پر", occasionEn: "After sneezing", whenEn: "after sneezing", arabic: "اَلْحَمْدُ لِلّٰہِ", ur: "الحمدللہ", en: "Alhamdulillah", meaningUr: "چھینک کے بعد الحمدللہ کہتے ہیں", meaningEn: "After sneezing we say Alhamdulillah", emoji: "🤧" },
    { min: 5, id: "rain", occasionUr: "بارش کی دعا", occasionEn: "Dua when it rains", whenEn: "when it rains", arabic: "اَللّٰھُمَّ صَيِّبًا نَّافِعًا", ur: "اللھم صیبا نافعا", en: "Allahumma sayyiban nafi'an", meaningUr: "اے اللہ! نفع دینے والی بارش برسا", meaningEn: "O Allah, make it a beneficial rain", emoji: "🌧️" },
    { min: 6, id: "afraid", occasionUr: "ڈر کے وقت", occasionEn: "When afraid", whenEn: "when feeling afraid", arabic: "حَسْبُنَا اللّٰہُ وَنِعْمَ الْوَكِيْلُ", ur: "حسبنا اللہ ونعم الوکیل", en: "Hasbunallahu wa ni'mal wakeel", meaningUr: "ہمارے لیے اللہ کافی ہے اور وہ بہترین کارساز ہے", meaningEn: "Allah is enough for us, and He is the best disposer of affairs", emoji: "🛡️" },
    { min: 7, id: "market", occasionUr: "بازار میں داخل ہوتے وقت", occasionEn: "When entering a market", whenEn: "when entering a market", arabic: "لَا إِلٰهَ إِلَّا اللّٰہُ وَحْدَهُ لَا شَرِيْكَ لَهُ", ur: "لا الہ الا اللہ وحدہ لا شریک لہ", en: "La ilaha illallahu wahdahu la sharika lah", meaningUr: "اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں", meaningEn: "There is no god but Allah alone, with no partner", emoji: "🛒" },
  ];

  const STORIES = [
    {
      min: 0, id: "bism-story", emoji: "🍽️", titleUr: "کھانے سے پہلے بسم اللہ", titleEn: "Bismillah before eating",
      pages: [
        { ur: "علی بھوکا تھا۔ امی نے گرم روٹی اور سالن رکھا۔ علی نے جلدی سے نوالہ اٹھایا۔", en: "Ali was hungry. Ammi placed warm roti and curry. Ali quickly lifted a bite." },
        { ur: "امی نے پیار سے کہا، بیٹا پہلے بسم اللہ پڑھو۔ علی مسکرایا اور بولا، بسم اللہ۔", en: "Ammi said gently, first say Bismillah. Ali smiled and said, Bismillah." },
        { ur: "کھانے کے بعد علی نے کہا، الحمدللہ۔ امی نے دعا دی۔", en: "After eating Ali said, Alhamdulillah. Ammi made dua for him." },
      ],
      moralUr: "کھانے سے پہلے بسم اللہ اور بعد میں الحمدللہ کہتے ہیں۔",
      moralEn: "We say Bismillah before eating and Alhamdulillah after.",
      quiz: { promptUr: "علی نے کھانے سے پہلے کیا کہا؟", promptEn: "What did Ali say before eating?", answer: "bism", options: [
        { id: "bism", ur: "بسم اللہ", en: "Bismillah" }, { id: "bye", ur: "اللہ حافظ", en: "Allah Hafiz" }, { id: "hi", ur: "ہیلو", en: "Hello" }, { id: "no", ur: "نہیں", en: "No" },
      ]},
    },
    {
      min: 0, id: "salam-story", emoji: "🤝", titleUr: "سلام کی کہانی", titleEn: "The story of Salam",
      pages: [
        { ur: "سارہ اسکول سے گھر آئی۔ دروازے پر ابو کھڑے تھے۔", en: "Sara came home from school. Abbu was standing at the door." },
        { ur: "سارہ نے مسکرا کر کہا، السلام علیکم۔ ابو نے جواب دیا، وعلیکم السلام۔", en: "Sara smiled and said, Assalamu Alaikum. Abbu replied, Wa Alaikum Assalam." },
        { ur: "گھر میں خوشی پھیل گئی۔ سلام محبت بڑھاتا ہے۔", en: "The home felt happy. Salam grows love." },
      ],
      moralUr: "مسلمان ملتے وقت السلام علیکم کہتے ہیں۔",
      moralEn: "Muslims greet each other with Assalamu Alaikum.",
      quiz: { promptUr: "سارہ نے ابو سے کیا کہا؟", promptEn: "What did Sara say to Abbu?", answer: "salam", options: [
        { id: "salam", ur: "السلام علیکم", en: "Assalamu Alaikum" }, { id: "bye", ur: "بائے", en: "Bye" }, { id: "hi", ur: "ہائے", en: "Hi" }, { id: "ok", ur: "ٹھیک", en: "OK" },
      ]},
    },
    {
      min: 0, id: "cat-story", emoji: "🐱", titleUr: "پیاری بلی", titleEn: "The little cat",
      pages: [
        { ur: "حسن نے باغ میں ایک چھوٹی بلی دیکھی۔ بلی بھوکی لگ رہی تھی۔", en: "Hasan saw a little cat in the garden. The cat looked hungry." },
        { ur: "حسن نے امی سے دودھ مانگا اور بلی کے سامنے رکھ دیا۔", en: "Hasan asked Ammi for milk and placed it before the cat." },
        { ur: "بلی نے دودھ پیا۔ حسن نے کہا، اللہ کی مخلوق پر رحم کرنا اچھی بات ہے۔", en: "The cat drank the milk. Hasan said, being kind to Allah's creatures is good." },
      ],
      moralUr: "جانوروں پر رحم کرنا اسلام سکھاتا ہے۔",
      moralEn: "Islam teaches us to be kind to animals.",
      quiz: { promptUr: "حسن نے بلی کو کیا دیا؟", promptEn: "What did Hasan give the cat?", answer: "milk", options: [
        { id: "milk", ur: "دودھ", en: "Milk" }, { id: "stone", ur: "پتھر", en: "A stone" }, { id: "shoe", ur: "جوتا", en: "A shoe" }, { id: "toy", ur: "صرف کھلونا", en: "Only a toy" },
      ]},
    },
    {
      min: 0, id: "clean-story", emoji: "🧼", titleUr: "صاف ہاتھ", titleEn: "Clean hands",
      pages: [
        { ur: "کھیل کے بعد عائشہ کے ہاتھ مٹی سے بھر گئے۔", en: "After play, Ayesha's hands were full of mud." },
        { ur: "امی نے کہا، کھانے سے پہلے ہاتھ دھو لو۔ صفائی ایمان کا حصہ ہے۔", en: "Ammi said, wash your hands before eating. Cleanliness is part of faith." },
        { ur: "عائشہ نے صابن سے ہاتھ دھوئے اور خوش ہو کر کھانا کھایا۔", en: "Ayesha washed her hands with soap and ate happily." },
      ],
      moralUr: "اسلام صفائی سکھاتا ہے۔",
      moralEn: "Islam teaches cleanliness.",
      quiz: { promptUr: "عائشہ نے کھانے سے پہلے کیا کیا؟", promptEn: "What did Ayesha do before eating?", answer: "wash", options: [
        { id: "wash", ur: "ہاتھ دھوئے", en: "Washed her hands" }, { id: "sleep", ur: "سو گئی", en: "Went to sleep" }, { id: "hide", ur: "ہاتھ چھپائے", en: "Hid her hands" }, { id: "run", ur: "باہر بھاگی", en: "Ran outside" },
      ]},
    },
    {
      min: 1, id: "share-story", emoji: "🥭", titleUr: "آم بانٹنا", titleEn: "Sharing a mango",
      pages: [
        { ur: "احمد کے پاس ایک میٹھا آم تھا۔ اس کا دوست بلاول پاس آیا۔", en: "Ahmed had one sweet mango. His friend Bilal came near." },
        { ur: "احمد نے آم کاٹا اور آدھا بلاول کو دیا۔ دونوں نے بسم اللہ پڑھ کر کھایا۔", en: "Ahmed cut the mango and gave half to Bilal. Both said Bismillah and ate." },
        { ur: "بانٹنے سے دل خوش ہوتا ہے اور دوست مضبوط ہوتے ہیں۔", en: "Sharing makes the heart happy and friendships stronger." },
      ],
      moralUr: "اچھی چیزیں بانٹنی چاہئیں۔",
      moralEn: "We should share good things.",
      quiz: { promptUr: "احمد نے آم کا کیا کیا؟", promptEn: "What did Ahmed do with the mango?", answer: "share", options: [
        { id: "share", ur: "دوست کے ساتھ بانٹا", en: "Shared it with his friend" }, { id: "hide", ur: "چھپا دیا", en: "Hid it" }, { id: "throw", ur: "پھینک دیا", en: "Threw it away" }, { id: "sell", ur: "بیچ دیا", en: "Sold it" },
      ]},
    },
    {
      min: 1, id: "help-story", emoji: "🧸", titleUr: "امی کی مدد", titleEn: "Helping Ammi",
      pages: [
        { ur: "کھیل کے بعد کمرے میں کھلونے بکھرے ہوئے تھے۔", en: "After play, toys were scattered in the room." },
        { ur: "مریم نے کہا، امی تھکی ہوئی ہیں۔ میں کھلونے سمیٹتی ہوں۔", en: "Maryam said, Ammi is tired. I will put the toys away." },
        { ur: "امی نے مریم کو گلے لگایا۔ والدین کی مدد عبادت جیسا اجر رکھتی ہے۔", en: "Ammi hugged Maryam. Helping parents brings a reward like worship." },
      ],
      moralUr: "امی ابو کی مدد کرنی چاہیے۔",
      moralEn: "We should help Ammi and Abbu.",
      quiz: { promptUr: "مریم نے کیا کیا؟", promptEn: "What did Maryam do?", answer: "help", options: [
        { id: "help", ur: "کھلونے سمیٹے", en: "Put the toys away" }, { id: "mess", ur: "اور بکھیر دیے", en: "Made more mess" }, { id: "shout", ur: "چلائی", en: "Shouted" }, { id: "tv", ur: "صرف ٹی وی دیکھا", en: "Only watched TV" },
      ]},
    },
    {
      min: 1, id: "quran-story", emoji: "📖", titleUr: "قرآن کی روشنی", titleEn: "The light of the Quran",
      pages: [
        { ur: "رات کو ابو نے قرآن مجید کھولا۔ حفصہ پاس آ کر بیٹھ گئی۔", en: "At night Abbu opened the Holy Quran. Hafsa sat beside him." },
        { ur: "ابو نے کہا، یہ اللہ کی کتاب ہے۔ اس میں ہدایت اور رحمت ہے۔", en: "Abbu said, this is Allah's book. In it there is guidance and mercy." },
        { ur: "حفصہ نے ادب سے سنا اور بولی، میں بھی قرآن پڑھنا سیکھوں گی۔", en: "Hafsa listened with respect and said, I will learn to read the Quran too." },
      ],
      moralUr: "قرآن مجید مسلمانوں کی مقدس کتاب ہے۔",
      moralEn: "The Holy Quran is the sacred book of Muslims.",
      quiz: { promptUr: "ابو نے کون سی کتاب کھولی؟", promptEn: "Which book did Abbu open?", answer: "quran", options: [
        { id: "quran", ur: "قرآن مجید", en: "The Holy Quran" }, { id: "comic", ur: "مزاحیہ رسالہ", en: "A comic" }, { id: "news", ur: "اخبار", en: "A newspaper" }, { id: "menu", ur: "کھانے کی فہرست", en: "A food menu" },
      ]},
    },
    {
      min: 1, id: "wudu-story", emoji: "💧", titleUr: "وضو کی تیاری", titleEn: "Getting ready with Wudu",
      pages: [
        { ur: "مغرب کا وقت قریب تھا۔ دادا جان نے عمر سے کہا، نماز سے پہلے وضو کرتے ہیں۔", en: "Maghrib was near. Dada jan told Umar, we make Wudu before Salah." },
        { ur: "عمر نے ہاتھ دھوئے، کلی کی، ناک صاف کی، چہرہ اور بازو دھوئے، سر کا مسح کیا اور پاؤں دھوئے۔", en: "Umar washed his hands, rinsed his mouth and nose, washed his face and arms, wiped his head, and washed his feet." },
        { ur: "وضو کے بعد عمر صاف اور پرسکون ہو کر نماز کے لیے کھڑا ہوا۔", en: "After Wudu, Umar stood for prayer clean and calm." },
      ],
      moralUr: "نماز سے پہلے وضو کرتے ہیں۔",
      moralEn: "We make Wudu before Salah.",
      quiz: { promptUr: "نماز سے پہلے عمر نے کیا کیا؟", promptEn: "What did Umar do before Salah?", answer: "wudu", options: [
        { id: "wudu", ur: "وضو", en: "Wudu" }, { id: "game", ur: "صرف کھیل", en: "Only a game" }, { id: "sleep", ur: "نیند", en: "A nap" }, { id: "run", ur: "دوڑ", en: "A race" },
      ]},
    },
    {
      min: 2, id: "truth-story", emoji: "🥛", titleUr: "سچ بولنے والا بچہ", titleEn: "The child who told the truth",
      pages: [
        { ur: "زین سے گلاس ٹوٹ گیا۔ وہ ڈر گیا کہ ڈانٹ پڑے گی۔", en: "Zain broke a glass. He was afraid he would be scolded." },
        { ur: "اس نے امی سے سچ بولا، امی گلاس مجھ سے ٹوٹا ہے۔ معاف کر دیں۔", en: "He told Ammi the truth: Ammi, I broke the glass. Please forgive me." },
        { ur: "امی نے کہا، سچ بولنے پر اللہ خوش ہوتا ہے۔ آئندہ احتیاط کرنا۔", en: "Ammi said, Allah is pleased when we tell the truth. Be careful next time." },
      ],
      moralUr: "سچ بولنا چاہیے، چاہے مشکل ہو۔",
      moralEn: "We should tell the truth, even when it is hard.",
      quiz: { promptUr: "زین نے امی سے کیا کہا؟", promptEn: "What did Zain tell Ammi?", answer: "truth", options: [
        { id: "truth", ur: "سچ بولا", en: "The truth" }, { id: "lie", ur: "جھوٹ بولا", en: "A lie" }, { id: "blame", ur: "بلی پر ڈال دیا", en: "Blamed the cat" }, { id: "hide", ur: "بات چھپائی", en: "Hid the matter" },
      ]},
    },
    {
      min: 2, id: "neighbor-story", emoji: "🏡", titleUr: "پڑوسی کا خیال", titleEn: "Caring for a neighbour",
      pages: [
        { ur: "پڑوس کی خالہ بیمار تھیں۔ ان کے گھر دودھ ختم ہو گیا تھا۔", en: "Aunty next door was ill. Their home had run out of milk." },
        { ur: "ہانیہ کے ابو نے دودھ اور پھل بھیجے۔ ہانیہ نے سلام کیا اور حال پوچھا۔", en: "Hania's Abbu sent milk and fruit. Hania said Salam and asked how she was." },
        { ur: "نبی کریم ﷺ نے پڑوسی کے حقوق پر بہت زور دیا ہے۔", en: "The Prophet ﷺ strongly taught the rights of neighbours." },
      ],
      moralUr: "پڑوسی سے اچھا سلوک کرنا چاہیے۔",
      moralEn: "We should treat neighbours well.",
      quiz: { promptUr: "ہانیہ کے گھر والوں نے پڑوسی کی کیا مدد کی؟", promptEn: "How did Hania's family help the neighbour?", answer: "food", options: [
        { id: "food", ur: "دودھ اور پھل بھیجے", en: "They sent milk and fruit" }, { id: "ignore", ur: "نظرانداز کیا", en: "They ignored her" }, { id: "noise", ur: "شور مچایا", en: "They made noise" }, { id: "close", ur: "دروازہ بند رکھا", en: "They kept the door shut" },
      ]},
    },
    {
      min: 2, id: "prayer-story", emoji: "🕌", titleUr: "پانچ نمازیں", titleEn: "Five prayers",
      pages: [
        { ur: "استاد نے پوچھا، مسلمان دن میں کتنی فرض نمازیں پڑھتے ہیں؟", en: "The teacher asked, how many obligatory prayers do Muslims pray each day?" },
        { ur: "کلاس نے جواب دیا، پانچ: فجر، ظہر، عصر، مغرب اور عشاء۔", en: "The class answered, five: Fajr, Zuhr, Asr, Maghrib, and Isha." },
        { ur: "استاد نے کہا، نماز اللہ سے ملاقات ہے۔ وقت پر پڑھنے کی کوشش کرو۔", en: "The teacher said, Salah is meeting Allah. Try to pray on time." },
      ],
      moralUr: "دن میں پانچ فرض نمازیں ہیں۔",
      moralEn: "There are five obligatory prayers each day.",
      quiz: { promptUr: "فرض نمازیں کتنی ہیں؟", promptEn: "How many obligatory prayers are there?", answer: "five", options: [
        { id: "five", ur: "پانچ", en: "Five" }, { id: "two", ur: "دو", en: "Two" }, { id: "one", ur: "ایک", en: "One" }, { id: "ten", ur: "دس", en: "Ten" },
      ]},
    },
    {
      min: 2, id: "mosque-story", emoji: "🌙", titleUr: "جمعہ کی نماز", titleEn: "Friday prayer",
      pages: [
        { ur: "جمعہ کے دن اذان ہوئی۔ ابراہیم نے صاف کپڑے پہنے۔", en: "On Friday the Adhan was called. Ibrahim put on clean clothes." },
        { ur: "وہ ابو کے ساتھ مسجد گیا۔ مسجد میں خاموشی اور ادب تھا۔", en: "He went to the mosque with Abbu. The mosque was quiet and respectful." },
        { ur: "نماز کے بعد سب نے ایک دوسرے کو سلام کیا۔ جمعہ مسلمانوں کا مبارک دن ہے۔", en: "After prayer everyone greeted one another. Friday is a blessed day for Muslims." },
      ],
      moralUr: "جمعہ کی نماز خاص اہمیت رکھتی ہے۔",
      moralEn: "Friday prayer has special importance.",
      quiz: { promptUr: "ابراہیم جمعہ کو کہاں گیا؟", promptEn: "Where did Ibrahim go on Friday?", answer: "mosque", options: [
        { id: "mosque", ur: "مسجد", en: "The mosque" }, { id: "market", ur: "صرف بازار", en: "Only the market" }, { id: "park", ur: "صرف پارک", en: "Only the park" }, { id: "cinema", ur: "سینما", en: "The cinema" },
      ]},
    },
    {
      min: 3, id: "amin-story", emoji: "🌟", titleUr: "الامین کا لقب", titleEn: "The title Al-Amin",
      pages: [
        { ur: "ہمارے پیارے نبی حضرت محمد ﷺ بچپن سے سچ بولتے اور امانت رکھتے تھے۔", en: "Our beloved Prophet Muhammad ﷺ told the truth and kept trusts from childhood." },
        { ur: "مکہ کے لوگ انہیں الامین کہتے تھے، یعنی سچا اور امانت دار۔", en: "The people of Makkah called him Al-Amin, the truthful and trustworthy." },
        { ur: "ہمیں بھی سچ بولنا اور کسی کی چیز حفاظت سے رکھنی چاہیے۔", en: "We too should tell the truth and look after what belongs to others." },
      ],
      moralUr: "سچائی اور امانت نبی ﷺ کی سنت ہے۔",
      moralEn: "Truth and trust are the way of the Prophet ﷺ.",
      quiz: { promptUr: "مکہ والے نبی ﷺ کو کیا کہتے تھے؟", promptEn: "What did the people of Makkah call the Prophet ﷺ?", answer: "amin", options: [
        { id: "amin", ur: "الامین", en: "Al-Amin" }, { id: "king", ur: "بادشاہ", en: "The king" }, { id: "poet", ur: "صرف شاعر", en: "Only a poet" }, { id: "trader", ur: "صرف دکاندار", en: "Only a shopkeeper" },
      ]},
    },
    {
      min: 3, id: "charity-story", emoji: "💝", titleUr: "صدقے کی خوشی", titleEn: "The joy of charity",
      pages: [
        { ur: "عید سے پہلے فاطمہ نے اپنی جمع پونجی دیکھی۔ باہر ایک ضرورت مند بچہ کھڑا تھا۔", en: "Before Eid, Fatima looked at her saved money. A child in need stood outside." },
        { ur: "فاطمہ نے امی سے پوچھ کر کچھ رقم صدقہ دی۔ بچے کے چہرے پر مسکراہٹ آ گئی۔", en: "Fatima asked Ammi, then gave some money in charity. The child smiled." },
        { ur: "اسلام سکھاتا ہے کہ مال میں غریبوں کا بھی حق ہے۔", en: "Islam teaches that the poor also have a right in our wealth." },
      ],
      moralUr: "صدقہ اور زکوٰۃ سے دوسروں کی مدد ہوتی ہے۔",
      moralEn: "Charity and Zakat help others.",
      quiz: { promptUr: "فاطمہ نے ضرورت مند بچے کی کیا مدد کی؟", promptEn: "How did Fatima help the child in need?", answer: "sadaqah", options: [
        { id: "sadaqah", ur: "صدقہ دیا", en: "She gave charity" }, { id: "laugh", ur: "اس پر ہنسی", en: "She laughed at him" }, { id: "hide", ur: "پیسے چھپا لیے", en: "She hid the money" }, { id: "ignore", ur: "نظرانداز کیا", en: "She ignored him" },
      ]},
    },
    {
      min: 3, id: "nuh-story", emoji: "🚢", titleUr: "حضرت نوح کی کشتی", titleEn: "The ark of Prophet Nuh",
      pages: [
        { ur: "حضرت نوح علیہ السلام نے لوگوں کو اللہ کی طرف بلایا۔ بہت سے لوگوں نے بات نہ مانی۔", en: "Prophet Nuh عليه السلام called people to Allah. Many people did not listen." },
        { ur: "اللہ کے حکم سے انہوں نے ایک بڑی کشتی بنائی۔ ایمان والوں اور جانوروں کو اس میں سوار کیا۔", en: "By Allah's command he built a great ark. He took the believers and animals on board." },
        { ur: "اللہ نے ایمان والوں کی حفاظت کی۔ ہمیں بھی اللہ کی بات ماننی چاہیے۔", en: "Allah protected the believers. We too should obey Allah." },
      ],
      moralUr: "اللہ اپنے نیک بندوں کی حفاظت کرتا ہے۔",
      moralEn: "Allah protects His righteous servants.",
      quiz: { promptUr: "حضرت نوح علیہ السلام نے کیا بنایا؟", promptEn: "What did Prophet Nuh عليه السلام build?", answer: "ark", options: [
        { id: "ark", ur: "کشتی", en: "An ark" }, { id: "shop", ur: "دکان", en: "A shop" }, { id: "tower", ur: "صرف مینار", en: "Only a tower" }, { id: "bridge", ur: "پل", en: "A bridge" },
      ]},
    },
    {
      min: 3, id: "parents-story", emoji: "💞", titleUr: "والدین کا ادب", titleEn: "Respect for parents",
      pages: [
        { ur: "یوسف کے ابو تھکے ہوئے گھر آئے۔ یوسف نے سلام کیا اور پانی پیش کیا۔", en: "Yusuf's Abbu came home tired. Yusuf said Salam and offered water." },
        { ur: "اس نے آہستہ آواز میں بات کی اور ابو کی بات غور سے سنی۔", en: "He spoke softly and listened carefully to Abbu." },
        { ur: "قرآن ہمیں سکھاتا ہے کہ والدین کے ساتھ نرمی اور احسان کریں۔", en: "The Quran teaches us to be gentle and kind to our parents." },
      ],
      moralUr: "والدین کا ادب اور خدمت ضروری ہے۔",
      moralEn: "Respect and care for parents is essential.",
      quiz: { promptUr: "یوسف نے ابو کے ساتھ کیسا سلوک کیا؟", promptEn: "How did Yusuf treat Abbu?", answer: "respect", options: [
        { id: "respect", ur: "ادب اور نرمی سے", en: "With respect and gentleness" }, { id: "shout", ur: "چلا کر", en: "By shouting" }, { id: "ignore", ur: "نظرانداز کر کے", en: "By ignoring him" }, { id: "rude", ur: "بدتمیزی سے", en: "Rudely" },
      ]},
    },
    {
      min: 4, id: "ramadan-story", emoji: "🌙", titleUr: "رمضان کا پہلا روزہ", titleEn: "The first fast of Ramadan",
      pages: [
        { ur: "رمضان آیا تو سارہ نے امی کے ساتھ سحری کی۔", en: "When Ramadan came, Sara had sehri with Ammi." },
        { ur: "اس نے نیت کی اور دن بھر صبر سے رہی۔", en: "She made the intention and stayed patient all day." },
        { ur: "افطار پر اس نے دعا پڑھی اور اللہ کا شکر ادا کیا۔", en: "At iftar she said the dua and thanked Allah." },
      ],
      moralUr: "روزے میں صبر اور شکر ضروری ہے۔",
      moralEn: "Patience and thanks are part of fasting.",
      quiz: { promptUr: "سارہ نے افطار پر کیا کیا؟", promptEn: "What did Sara do at iftar?", answer: "dua", options: [
        { id: "dua", ur: "دعا پڑھی اور شکر کیا", en: "She said the dua and thanked Allah" }, { id: "fight", ur: "لڑائی کی", en: "She fought" }, { id: "waste", ur: "کھانا پھینکا", en: "She wasted food" }, { id: "sleep", ur: "بغیر دعا سو گئی", en: "She slept without dua" },
      ]},
    },
    {
      min: 5, id: "bilal-story", emoji: "📢", titleUr: "حضرت بلالؓ کی اذان", titleEn: "The Adhan of Hazrat Bilal",
      pages: [
        { ur: "حضرت بلالؓ اسلام کے پہلے مؤذن تھے۔", en: "Hazrat Bilal was the first muezzin of Islam." },
        { ur: "وہ بلند آواز سے اللہ اکبر کہہ کر لوگوں کو نماز کی طرف بلاتے۔", en: "He called people to prayer by saying Allahu Akbar." },
        { ur: "ان کی اذان سن کر مسلمان وضو کرتے اور مسجد جاتے۔", en: "When Muslims heard the Adhan, they made Wudu and went to the mosque." },
      ],
      moralUr: "اذان سن کر نماز کی تیاری کرنی چاہیے۔",
      moralEn: "When we hear the Adhan, we should get ready for Salah.",
      quiz: { promptUr: "حضرت بلالؓ کیا کرتے تھے؟", promptEn: "What did Hazrat Bilal do?", answer: "adhan", options: [
        { id: "adhan", ur: "اذان دیتے تھے", en: "He called the Adhan" }, { id: "shop", ur: "دکان چلاتے تھے", en: "He ran a shop" }, { id: "hide", ur: "نماز چھپاتے تھے", en: "He hid the prayer" }, { id: "sleep", ur: "سوتے رہتے تھے", en: "He kept sleeping" },
      ]},
    },
    {
      min: 6, id: "hijrah-story", emoji: "🕋", titleUr: "ہجرت کا سفر", titleEn: "The journey of Hijrah",
      pages: [
        { ur: "ہمارے نبی ﷺ مکہ سے مدینہ ہجرت کر کے گئے۔", en: "Our Prophet ﷺ migrated from Makkah to Madinah." },
        { ur: "حضرت ابوبکرؓ ان کے ساتھ تھے۔", en: "Hazrat Abu Bakr was with him." },
        { ur: "اللہ نے ان کی حفاظت فرمائی اور مدینہ میں اسلام پھیلا۔", en: "Allah protected them, and Islam spread in Madinah." },
      ],
      moralUr: "اللہ پر بھروسہ مشکل سفر میں بھی ساتھ رہتا ہے۔",
      moralEn: "Trust in Allah stays with us even on a hard journey.",
      quiz: { promptUr: "نبی ﷺ نے کہاں ہجرت کی؟", promptEn: "Where did the Prophet ﷺ migrate?", answer: "madinah", options: [
        { id: "madinah", ur: "مدینہ", en: "Madinah" }, { id: "taif", ur: "صرف طائف", en: "Only Taif" }, { id: "rome", ur: "روم", en: "Rome" }, { id: "yemen", ur: "یمن", en: "Yemen" },
      ]},
    },
    {
      min: 7, id: "justice-story", emoji: "⚖️", titleUr: "انصاف کی بات", titleEn: "A lesson in justice",
      pages: [
        { ur: "اسلام ہمیں ہر ایک کے ساتھ انصاف سکھاتا ہے۔", en: "Islam teaches us to be fair with everyone." },
        { ur: "حضرت عمرؓ رات کو گلیوں میں دیکھتے کہ کوئی بھوکا تو نہیں۔", en: "Hazrat Umar walked at night to see if anyone was hungry." },
        { ur: "سچا مسلمان کمزور کا حق نہیں مارتا۔", en: "A true Muslim does not take the right of the weak." },
      ],
      moralUr: "انصاف اور دوسروں کا خیال رکھنا عبادت ہے۔",
      moralEn: "Justice and care for others are part of faith.",
      quiz: { promptUr: "حضرت عمرؓ رات کو کیا دیکھتے تھے؟", promptEn: "What did Hazrat Umar check at night?", answer: "hungry", options: [
        { id: "hungry", ur: "کوئی بھوکا تو نہیں", en: "Whether anyone was hungry" }, { id: "gold", ur: "صرف سونا", en: "Only gold" }, { id: "games", ur: "صرف کھیل", en: "Only games" }, { id: "shops", ur: "صرف دکانیں بند کرنا", en: "Only closing shops" },
      ]},
    },
    {
      min: 4, id: "truth-story", emoji: "💬", titleUr: "سچ بولنے والا لڑکا", titleEn: "The boy who told the truth",
      pages: [
        { ur: "حامد سے گلاس ٹوٹ گیا۔ اس نے سوچا کہ جھوٹ بول دے۔", en: "Hamid broke a glass. He thought of telling a lie." },
        { ur: "پھر اسے یاد آیا کہ اللہ سچ پسند کرتا ہے۔ اس نے امی سے سچ کہہ دیا۔", en: "Then he remembered that Allah loves truth. He told Ammi the truth." },
        { ur: "امی نے کہا، سچ بولنے سے دل ہلکا ہوتا ہے اور اللہ راضی ہوتا ہے۔", en: "Ammi said that truth makes the heart light and pleases Allah." },
      ],
      moralUr: "نقصان ہو جائے تب بھی سچ بولنا چاہیے۔",
      moralEn: "We should tell the truth even when something goes wrong.",
      quiz: { promptUr: "حامد نے امی سے کیا کہا؟", promptEn: "What did Hamid tell Ammi?", answer: "truth", options: [
        { id: "truth", ur: "سچ", en: "The truth" }, { id: "lie", ur: "جھوٹ", en: "A lie" }, { id: "hide", ur: "بات چھپا دی", en: "He hid it" }, { id: "blame", ur: "دوسرے پر الزام", en: "He blamed someone else" },
      ]},
    },
    {
      min: 5, id: "yunus-story", emoji: "🌊", titleUr: "حضرت یونس علیہ السلام", titleEn: "Prophet Yunus عليه السلام",
      pages: [
        { ur: "حضرت یونس علیہ السلام مچھلی کے پیٹ میں چلے گئے۔", en: "Prophet Yunus عليه السلام was swallowed by a great fish." },
        { ur: "انہوں نے اندھیرے میں اللہ کو پکارا: لا الہ الا انت سبحانک انی کنت من الظالمین۔", en: "In the darkness he called Allah: There is no god but You. Glory be to You." },
        { ur: "اللہ نے ان کی دعا سنی اور انہیں نجات دی۔", en: "Allah heard his dua and rescued him." },
      ],
      moralUr: "مشکل میں اللہ کو پکارنا چاہیے۔",
      moralEn: "In hardship we should call upon Allah.",
      quiz: { promptUr: "حضرت یونس علیہ السلام نے مشکل میں کیا کیا؟", promptEn: "What did Prophet Yunus عليه السلام do in hardship?", answer: "dua", options: [
        { id: "dua", ur: "اللہ سے دعا کی", en: "He made dua to Allah" }, { id: "angry", ur: "صرف غصہ کیا", en: "He only became angry" }, { id: "hide", ur: "دعا چھوڑ دی", en: "He stopped praying" }, { id: "blame", ur: "دوسروں کو برا کہا", en: "He blamed others" },
      ]},
    },
    {
      min: 6, id: "khadija-story", emoji: "💛", titleUr: "حضرت خدیجہؓ کی حمایت", titleEn: "The support of Hazrat Khadijah",
      pages: [
        { ur: "جب پہلی وحی آئی تو ہمارے نبی ﷺ گھبرا گئے۔", en: "When the first revelation came, our Prophet ﷺ was shaken." },
        { ur: "حضرت خدیجہؓ نے انہیں تسلی دی اور ان کی بات پر یقین کیا۔", en: "Hazrat Khadijah comforted him and believed him." },
        { ur: "انہوں نے اسلام کے شروع میں مال اور ہمت سے ساتھ دیا۔", en: "She supported Islam from the beginning with wealth and courage." },
      ],
      moralUr: "سچے ساتھی مشکل وقت میں ساتھ دیتے ہیں۔",
      moralEn: "True companions stand with us in hard times.",
      quiz: { promptUr: "حضرت خدیجہؓ نے نبی ﷺ کے ساتھ کیا کیا؟", promptEn: "What did Hazrat Khadijah do for the Prophet ﷺ?", answer: "support", options: [
        { id: "support", ur: "تسلی دی اور ساتھ دیا", en: "She comforted and supported him" }, { id: "leave", ur: "انہیں چھوڑ دیا", en: "She left him" }, { id: "laugh", ur: "ان کا مذاق اڑایا", en: "She mocked him" }, { id: "hide", ur: "بات چھپا دی", en: "She hid the news" },
      ]},
    },
    {
      min: 7, id: "badr-story", emoji: "🛡️", titleUr: "صبر اور بھروسہ", titleEn: "Patience and trust",
      pages: [
        { ur: "مسلمان مشکل حالات میں بھی اللہ پر بھروسہ رکھتے تھے۔", en: "The Muslims trusted Allah even in hard times." },
        { ur: "وہ صبر کرتے، دعا کرتے اور ایک دوسرے کا ساتھ دیتے۔", en: "They stayed patient, made dua, and stood by one another." },
        { ur: "اللہ صبر کرنے والوں کے ساتھ ہے۔", en: "Allah is with those who are patient." },
      ],
      moralUr: "مشکل میں صبر اور اللہ پر بھروسہ ضروری ہے۔",
      moralEn: "Patience and trust in Allah matter in hardship.",
      quiz: { promptUr: "مشکل وقت میں مسلمان کیا کرتے تھے؟", promptEn: "What did the Muslims do in hard times?", answer: "trust", options: [
        { id: "trust", ur: "صبر اور اللہ پر بھروسہ", en: "They were patient and trusted Allah" }, { id: "giveup", ur: "ہمت ہار دیتے", en: "They gave up" }, { id: "lie", ur: "جھوٹ بولتے", en: "They told lies" }, { id: "alone", ur: "ایک دوسرے کو چھوڑ دیتے", en: "They abandoned one another" },
      ]},
    },
  ];

  const TWINKLE_TUNE = [
    523, 523, 784, 784, 880, 880, 784,
    698, 698, 659, 659, 587, 587, 523,
    784, 784, 698, 698, 659, 659, 587,
    784, 784, 698, 698, 659, 659, 587,
    523, 523, 784, 784, 880, 880, 784,
    698, 698, 659, 659, 587, 587, 523,
  ];

  const POEMS = [
    {
      min: 0, id: "twinkle", emoji: "⭐", titleUr: "ٹمٹماؤ ٹمٹماؤ ننھے تارے", titleEn: "Twinkle, Twinkle, Little Star",
      tune: TWINKLE_TUNE,
      linesUr: ["ٹمٹماؤ، ٹمٹماؤ، ننھے تارے،", "میں حیران ہوں تم کیا ہو۔", "دنیا سے اتنے اوپر،", "آسمان میں ہیرے جیسے چمکو۔", "ٹمٹماؤ، ٹمٹماؤ، ننھے تارے،", "میں حیران ہوں تم کیا ہو۔"],
      linesEn: ["Twinkle, twinkle, little star,", "How I wonder what you are!", "Up above the world so high,", "Like a diamond in the sky.", "Twinkle, twinkle, little star,", "How I wonder what you are!"],
      quiz: { promptUr: "نظم میں ستارہ کس چیز جیسا چمکتا ہے؟", promptEn: "In the poem, the star shines like what?", answer: "diamond", options: [
        { id: "diamond", ur: "ہیرا", en: "A diamond" }, { id: "ball", ur: "گیند", en: "A ball" }, { id: "leaf", ur: "پتا", en: "A leaf" }, { id: "shoe", ur: "جوتا", en: "A shoe" },
      ]},
    },
    {
      min: 0, id: "baa", emoji: "🐑", titleUr: "با با کالی بھیڑ", titleEn: "Baa, Baa, Black Sheep",
      tune: TWINKLE_TUNE,
      linesUr: ["با، با، کالی بھیڑ،", "کیا تمہارے پاس اون ہے؟", "جی ہاں، جی ہاں،", "تین تھیلے بھرے۔", "ایک مالک کے لیے،", "ایک مالکن کے لیے،", "اور ایک اس چھوٹے لڑکے کے لیے", "جو گلی کے آخر میں رہتا ہے۔"],
      linesEn: ["Baa, baa, black sheep,", "Have you any wool?", "Yes, sir, yes, sir,", "Three bags full;", "One for the master,", "And one for the dame,", "And one for the little boy", "Who lives down the lane."],
      quiz: { promptUr: "بھیڑ کے پاس کتنے تھیلے اون ہیں؟", promptEn: "How many bags of wool does the sheep have?", answer: "three", options: [
        { id: "three", ur: "تین", en: "Three" }, { id: "one", ur: "ایک", en: "One" }, { id: "five", ur: "پانچ", en: "Five" }, { id: "ten", ur: "دس", en: "Ten" },
      ]},
    },
    {
      min: 0, id: "humpty", emoji: "🥚", titleUr: "ہمپٹی ڈمپٹی", titleEn: "Humpty Dumpty",
      linesUr: ["ہمپٹی ڈمپٹی دیوار پر بیٹھا،", "ہمپٹی ڈمپٹی زور سے گرا۔", "بادشاہ کے سارے گھوڑے اور سارے آدمی", "ہمپٹی کو پھر جوڑ نہ سکے۔"],
      linesEn: ["Humpty Dumpty sat on a wall,", "Humpty Dumpty had a great fall.", "All the king's horses and all the king's men", "Couldn't put Humpty together again."],
      quiz: { promptUr: "ہمپٹی ڈمپٹی کہاں بیٹھا تھا؟", promptEn: "Where did Humpty Dumpty sit?", answer: "wall", options: [
        { id: "wall", ur: "دیوار پر", en: "On a wall" }, { id: "tree", ur: "درخت پر", en: "On a tree" }, { id: "boat", ur: "کشتی میں", en: "In a boat" }, { id: "bed", ur: "بستر پر", en: "On a bed" },
      ]},
    },
    {
      min: 0, id: "rain", emoji: "🌧️", titleUr: "بارش بارش چلی جاؤ", titleEn: "Rain, Rain, Go Away",
      linesUr: ["بارش، بارش، چلی جاؤ،", "کسی اور دن پھر آنا۔", "ننھے بچے کھیلنا چاہتے ہیں،", "بارش، بارش، چلی جاؤ۔"],
      linesEn: ["Rain, rain, go away,", "Come again another day.", "Little children want to play,", "Rain, rain, go away."],
      quiz: { promptUr: "بچے بارش سے کیا چاہتے ہیں؟", promptEn: "What do the children want the rain to do?", answer: "away", options: [
        { id: "away", ur: "چلی جائے", en: "Go away" }, { id: "stay", ur: "سارا دن رہے", en: "Stay all day" }, { id: "snow", ur: "برف بن جائے", en: "Turn into snow" }, { id: "sleep", ur: "سو جائے", en: "Go to sleep" },
      ]},
    },
    {
      min: 1, id: "jackjill", emoji: "⛰️", titleUr: "جیک اور جل", titleEn: "Jack and Jill",
      linesUr: ["جیک اور جل پہاڑی پر گئے", "پانی کا گھڑا لانے۔", "جیک گر پڑا اور سر پھوٹ گیا،", "اور جل بھی پیچھے لڑھک آئی۔"],
      linesEn: ["Jack and Jill went up the hill", "To fetch a pail of water.", "Jack fell down and broke his crown,", "And Jill came tumbling after."],
      quiz: { promptUr: "جیک اور جل پہاڑی پر کیا لینے گئے؟", promptEn: "What did Jack and Jill go up the hill to fetch?", answer: "water", options: [
        { id: "water", ur: "پانی", en: "Water" }, { id: "milk", ur: "دودھ", en: "Milk" }, { id: "books", ur: "کتابیں", en: "Books" }, { id: "flowers", ur: "پھول", en: "Flowers" },
      ]},
    },
    {
      min: 1, id: "hickory", emoji: "🕰️", titleUr: "ہکری ڈکری ڈاک", titleEn: "Hickory, Dickory, Dock",
      tune: [392, 440, 494, 523, 494, 440, 392, 330, 392, 494, 523, 587, 523, 494, 392],
      linesUr: ["ہکری، ڈکری، ڈاک،", "چوہا گھڑی پر چڑھ گیا۔", "گھڑی نے ایک بجایا،", "چوہا نیچے اتر آیا،", "ہکری، ڈکری، ڈاک۔"],
      linesEn: ["Hickory, dickory, dock,", "The mouse ran up the clock.", "The clock struck one,", "The mouse ran down,", "Hickory, dickory, dock."],
      quiz: { promptUr: "چوہا کس پر چڑھا؟", promptEn: "What did the mouse run up?", answer: "clock", options: [
        { id: "clock", ur: "گھڑی", en: "The clock" }, { id: "tree", ur: "درخت", en: "A tree" }, { id: "hill", ur: "پہاڑی", en: "A hill" }, { id: "boat", ur: "کشتی", en: "A boat" },
      ]},
    },
    {
      min: 1, id: "rowboat", emoji: "🚣", titleUr: "چلاؤ چلاؤ اپنی کشتی", titleEn: "Row, Row, Row Your Boat",
      tune: [523, 523, 523, 587, 659, 659, 587, 659, 698, 784, 1046, 1046, 1046, 784, 784, 784, 659, 659, 659, 523, 523, 523, 784, 698, 659, 587, 523],
      linesUr: ["چلاؤ، چلاؤ، چلاؤ اپنی کشتی،", "نرمی سے ندی میں۔", "خوشی سے، خوشی سے، خوشی سے، خوشی سے،", "زندگی ایک خواب ہے۔"],
      linesEn: ["Row, row, row your boat,", "Gently down the stream.", "Merrily, merrily, merrily, merrily,", "Life is but a dream."],
      quiz: { promptUr: "کشتی کہاں چلائی جاتی ہے؟", promptEn: "Where does the boat go?", answer: "stream", options: [
        { id: "stream", ur: "ندی میں", en: "Down the stream" }, { id: "road", ur: "سڑک پر", en: "On the road" }, { id: "sky", ur: "آسمان میں", en: "In the sky" }, { id: "sand", ur: "ریت پر", en: "On the sand" },
      ]},
    },
    {
      min: 1, id: "patcake", emoji: "🎂", titleUr: "تھپکی تھپکی کیک", titleEn: "Pat-a-Cake",
      linesUr: ["تھپکی تھپکی، نانبائی،", "جلدی سے میرے لیے کیک بناؤ۔", "اسے تھپکو، گودو، اور B لکھو،", "پھر تندور میں رکھو، میرے اور بچے کے لیے۔"],
      linesEn: ["Pat-a-cake, pat-a-cake, baker's man,", "Bake me a cake as fast as you can;", "Pat it and prick it, and mark it with B,", "Put it in the oven for baby and me."],
      quiz: { promptUr: "نانبائی سے کیا بنوانے کو کہا گیا؟", promptEn: "What is the baker asked to make?", answer: "cake", options: [
        { id: "cake", ur: "کیک", en: "A cake" }, { id: "soup", ur: "سوپ", en: "Soup" }, { id: "shoe", ur: "جوتا", en: "A shoe" }, { id: "kite", ur: "پتنگ", en: "A kite" },
      ]},
    },
    {
      min: 2, id: "marylamb", emoji: "🐑", titleUr: "میری کا ننھا میمنہ", titleEn: "Mary Had a Little Lamb",
      tune: [659, 587, 523, 587, 659, 659, 659, 587, 587, 587, 659, 784, 784, 659, 587, 523, 587, 659, 659, 659, 659, 587, 587, 659, 587, 523],
      linesUr: ["میری کا ایک ننھا میمنہ تھا،", "اس کی اون برف جیسی سفید تھی۔", "میری جہاں بھی جاتی،", "میمنہ ضرور ساتھ جاتا۔"],
      linesEn: ["Mary had a little lamb,", "Its fleece was white as snow;", "And everywhere that Mary went,", "The lamb was sure to go."],
      quiz: { promptUr: "میمنے کی اون کیسی تھی؟", promptEn: "What was the lamb's fleece like?", answer: "snow", options: [
        { id: "snow", ur: "برف جیسی سفید", en: "White as snow" }, { id: "black", ur: "کالی", en: "Black" }, { id: "green", ur: "سبز", en: "Green" }, { id: "gold", ur: "سنہری", en: "Gold" },
      ]},
    },
    {
      min: 2, id: "spider", emoji: "🕷️", titleUr: "ننھی مکڑی", titleEn: "The Itsy Bitsy Spider",
      tune: [392, 392, 392, 440, 494, 494, 440, 392, 440, 494, 392, 494, 494, 523, 587, 587, 523, 494, 523, 587, 494],
      linesUr: ["ننھی مکڑی پانی کی نالی پر چڑھی۔", "بارش آئی اور مکڑی کو بہا لے گئی۔", "سورج نکلا اور ساری بارش سوکھ گئی،", "اور ننھی مکڑی پھر نالی پر چڑھ گئی۔"],
      linesEn: ["The itsy bitsy spider climbed up the waterspout.", "Down came the rain and washed the spider out.", "Out came the sun and dried up all the rain,", "And the itsy bitsy spider climbed up the spout again."],
      quiz: { promptUr: "بارش نے مکڑی کے ساتھ کیا کیا؟", promptEn: "What did the rain do to the spider?", answer: "washed", options: [
        { id: "washed", ur: "اسے بہا دیا", en: "Washed it out" }, { id: "fed", ur: "اسے کھانا دیا", en: "Fed it" }, { id: "hid", ur: "اسے چھپا دیا", en: "Hid it" }, { id: "painted", ur: "اسے رنگ دیا", en: "Painted it" },
      ]},
    },
    {
      min: 2, id: "diddle", emoji: "🐄", titleUr: "ہے ڈڈل ڈڈل", titleEn: "Hey Diddle Diddle",
      linesUr: ["ہے ڈڈل ڈڈل،", "بلی اور سارنگی،", "گائے چاند کے اوپر کود گئی۔", "چھوٹا کتا ہنسا", "یہ کھیل دیکھ کر،", "اور پلیٹ چمچ کے ساتھ بھاگ گئی۔"],
      linesEn: ["Hey diddle diddle,", "The cat and the fiddle,", "The cow jumped over the moon.", "The little dog laughed", "To see such sport,", "And the dish ran away with the spoon."],
      quiz: { promptUr: "گائے کس کے اوپر کودی؟", promptEn: "What did the cow jump over?", answer: "moon", options: [
        { id: "moon", ur: "چاند", en: "The moon" }, { id: "car", ur: "گاڑی", en: "A car" }, { id: "house", ur: "گھر", en: "A house" }, { id: "river", ur: "دریا", en: "A river" },
      ]},
    },
    {
      min: 2, id: "london", emoji: "🌉", titleUr: "لندن برج", titleEn: "London Bridge",
      tune: [784, 880, 784, 698, 659, 698, 784, 587, 659, 698, 659, 698, 784, 784, 880, 784, 698, 659, 698, 784, 587, 784, 659, 523],
      linesUr: ["لندن برج گر رہا ہے،", "گر رہا ہے، گر رہا ہے۔", "لندن برج گر رہا ہے،", "میری پیاری خاتون۔"],
      linesEn: ["London Bridge is falling down,", "Falling down, falling down.", "London Bridge is falling down,", "My fair lady."],
      quiz: { promptUr: "نظم میں کیا گر رہا ہے؟", promptEn: "What is falling down in the poem?", answer: "bridge", options: [
        { id: "bridge", ur: "پل", en: "The bridge" }, { id: "star", ur: "ستارہ", en: "A star" }, { id: "apple", ur: "سیب", en: "An apple" }, { id: "hat", ur: "ٹوپی", en: "A hat" },
      ]},
    },
    {
      min: 3, id: "macdonald", emoji: "🚜", titleUr: "اولڈ میکڈونلڈ کا فارم", titleEn: "Old MacDonald Had a Farm",
      tune: [523, 523, 523, 392, 440, 440, 392, 659, 659, 587, 587, 523, 392, 523, 523, 523, 392, 440, 440, 392],
      linesUr: ["اولڈ میکڈونلڈ کا ایک فارم تھا،", "ای آئی ای آئی او۔", "اور اس فارم پر ایک گائے تھی،", "ای آئی ای آئی او۔", "یہاں مو، وہاں مو،", "ہر جگہ مو مو۔", "اولڈ میکڈونلڈ کا ایک فارم تھا،", "ای آئی ای آئی او۔"],
      linesEn: ["Old MacDonald had a farm,", "E-I-E-I-O.", "And on his farm he had a cow,", "E-I-E-I-O.", "With a moo-moo here and a moo-moo there,", "Here a moo, there a moo, everywhere a moo-moo.", "Old MacDonald had a farm,", "E-I-E-I-O."],
      quiz: { promptUr: "فارم پر کون سا جانور تھا؟", promptEn: "Which animal was on the farm?", answer: "cow", options: [
        { id: "cow", ur: "گائے", en: "A cow" }, { id: "lion", ur: "شیر", en: "A lion" }, { id: "whale", ur: "وہیل", en: "A whale" }, { id: "penguin", ur: "پینگوئن", en: "A penguin" },
      ]},
    },
    {
      min: 3, id: "muffet", emoji: "🥣", titleUr: "ننھی مس مفٹ", titleEn: "Little Miss Muffet",
      linesUr: ["ننھی مس مفٹ", "ایک چھوٹی سی نشست پر بیٹھی", "دہی کھا رہی تھی۔", "اتنے میں ایک مکڑی آئی،", "اس کے پاس بیٹھ گئی،", "اور مس مفٹ ڈر کر بھاگ گئی۔"],
      linesEn: ["Little Miss Muffet", "Sat on a tuffet,", "Eating her curds and whey;", "Along came a spider,", "Who sat down beside her", "And frightened Miss Muffet away."],
      quiz: { promptUr: "مس مفٹ کیا کھا رہی تھی؟", promptEn: "What was Miss Muffet eating?", answer: "curds", options: [
        { id: "curds", ur: "دہی", en: "Curds and whey" }, { id: "cake", ur: "کیک", en: "Cake" }, { id: "rice", ur: "چاول", en: "Rice" }, { id: "apple", ur: "سیب", en: "An apple" },
      ]},
    },
    {
      min: 3, id: "buckle", emoji: "👟", titleUr: "ایک دو جوتا باندھو", titleEn: "One, Two, Buckle My Shoe",
      linesUr: ["ایک، دو، میرا جوتا باندھو۔", "تین، چار، دروازہ کھٹکھٹاؤ۔", "پانچ، چھ، لکڑیاں اٹھاؤ۔", "سات، آٹھ، انہیں سیدھا رکھو۔", "نو، دس، ایک موٹی مرغی۔"],
      linesEn: ["One, two, buckle my shoe;", "Three, four, knock at the door;", "Five, six, pick up sticks;", "Seven, eight, lay them straight;", "Nine, ten, a big fat hen."],
      quiz: { promptUr: "نظم نو دس پر کس کا ذکر کرتی ہے؟", promptEn: "What does the poem name at nine, ten?", answer: "hen", options: [
        { id: "hen", ur: "مرغی", en: "A hen" }, { id: "cat", ur: "بلی", en: "A cat" }, { id: "fish", ur: "مچھلی", en: "A fish" }, { id: "horse", ur: "گھوڑا", en: "A horse" },
      ]},
    },
    {
      min: 3, id: "nimble", emoji: "🕯️", titleUr: "جیک پھرتیلا", titleEn: "Jack Be Nimble",
      linesUr: ["جیک پھرتیلا بنو،", "جیک جلدی کرو،", "جیک موم بتی کے اوپر", "چھلانگ لگاؤ۔"],
      linesEn: ["Jack be nimble,", "Jack be quick,", "Jack jump over", "The candlestick."],
      quiz: { promptUr: "جیک کو کس کے اوپر کودنا ہے؟", promptEn: "What should Jack jump over?", answer: "candle", options: [
        { id: "candle", ur: "موم بتی", en: "The candlestick" }, { id: "river", ur: "دریا", en: "A river" }, { id: "wall", ur: "دیوار", en: "A wall" }, { id: "car", ur: "گاڑی", en: "A car" },
      ]},
    },
  ];

  const MASCOT = `
    <svg class="brand-mark" viewBox="0 0 80 80" aria-hidden="true">
      <rect width="80" height="80" rx="20" fill="#0f3d3a"/>
      <path d="M24 54 L40 18 L56 54" fill="none" stroke="#d4b06a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="40" cy="58" r="5" fill="#7ddec0"/>
    </svg>`;

  const FLAG_SVG = `
    <svg class="flag-svg" viewBox="0 0 300 200" role="img" aria-label="Pakistan flag">
      <rect width="300" height="200" rx="12" fill="#01411C"/>
      <rect width="75" height="200" rx="12" fill="#fff"/>
      <rect x="60" width="20" height="200" fill="#fff"/>
      <circle cx="188" cy="100" r="46" fill="#fff"/>
      <circle cx="204" cy="92" r="38" fill="#01411C"/>
      <polygon points="214,62 219,76 234,76 222,85 226,100 214,91 202,100 206,85 194,76 209,76" fill="#fff"/>
    </svg>`;

  const defaultState = () => ({
    classId: "playgroup",
    track: "school",
    lang: "en",
    sound: true,
    stars: 0,
    plays: {},
    best: {},
    childName: "",
    dailyDate: "",
    dailyStars: 0,
    streak: 0,
    lastPlayDate: "",
  });

  let state = defaultState();
  let session = null;
  let audioCtx = null;
  let authView = "welcome";
  let pendingChildName = "";
  let pendingProfileClass = "";
  let classPickMode = "play";
  let classPickFrom = "splash";
  let admissionClassId = "class2";
  let classPickedThisOpen = false;
  let askFrom = "splash";
  let pendingCertificate = null;
  let hubQuery = "";
  let certFrom = "result";
  let parentFrom = "home";

  const $ = (id) => document.getElementById(id);

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function loadGuest() {
    return { ...defaultState(), ...readJson(STORE_KEY, {}), lang: "en" };
  }

  function loadAccounts() {
    const data = readJson(ACCOUNTS_KEY, { users: {} });
    if (!data.users || typeof data.users !== "object") return { users: {} };
    return data;
  }

  function saveAccounts(data) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(data));
  }

  function loadSession() {
    return readJson(SESSION_KEY, null);
  }

  function saveSession(next) {
    if (!next) localStorage.removeItem(SESSION_KEY);
    else localStorage.setItem(SESSION_KEY, JSON.stringify(next));
  }

  function currentUser() {
    const sess = loadSession();
    if (!sess || sess.mode !== "user" || !sess.username) return null;
    return loadAccounts().users[sess.username] || null;
  }

  function currentChild() {
    const id = localStorage.getItem(ACTIVE_KEY);
    if (!id) return null;
    return loadProfiles().find((child) => child.id === id) || null;
  }

  function loadProfiles() {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (raw == null) return migrateProfiles();
    try {
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list.filter((child) => child && child.id && child.name) : [];
    } catch {
      return [];
    }
  }

  function saveProfiles(list) {
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(list));
    } catch {
      toast("Could not save the profile on this device.");
    }
  }

  function migrateProfiles() {
    const profiles = [];
    const seen = new Set();
    const accounts = loadAccounts();
    Object.values(accounts.users || {}).forEach((user) => {
      (user.children || []).forEach((child) => {
        if (!child?.id || !child?.name || seen.has(child.id)) return;
        seen.add(child.id);
        profiles.push({
          id: child.id,
          name: child.name,
          classId: child.classId || "playgroup",
          track: child.track || "school",
          sound: child.sound !== false,
          stars: child.stars || 0,
          plays: child.plays || {},
          best: child.best || {},
          dailyDate: child.dailyDate || "",
          dailyStars: child.dailyStars || 0,
          streak: child.streak || 0,
          lastPlayDate: child.lastPlayDate || "",
        });
      });
    });
    saveProfiles(profiles);
    const sess = loadSession();
    if (sess?.childId && profiles.some((child) => child.id === sess.childId)) {
      localStorage.setItem(ACTIVE_KEY, sess.childId);
    }
    return profiles;
  }

  function setActiveProfile(id) {
    if (id) localStorage.setItem(ACTIVE_KEY, id);
    else localStorage.removeItem(ACTIVE_KEY);
  }

  function classById(id) {
    return CLASSES.find((item) => item.id === id) || CLASSES[0];
  }

  const CUSTOM_STOP = new Set(
    "the a an and or of to in on for with from is are was were be this that these those your you they their them into about after before then than also only just more most some any each other such will can should lesson topic class syllabus".split(" ")
  );
  const CUSTOM_EMOJIS = ["📘", "📗", "📙", "📕", "📒", "✏️", "🧠", "📝", "🔤", "🔢", "🔬", "🌍"];
  const CUSTOM_TINTS = ["#dcecff", "#fff0c2", "#ffe8d6", "#d9f5ea", "#e7f8ea", "#f3e8ff", "#ffe0ea", "#d9f3ff"];
  const CUSTOM_FILLERS = ["poetry", "cooking", "driving", "painting", "music notes", "sports rules", "weather maps", "shop prices"];

  function loadCustomClasses() {
    try {
      const list = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]");
      return Array.isArray(list) ? list.filter((item) => item && item.id && item.name && item.syllabus) : [];
    } catch {
      return [];
    }
  }

  function saveCustomClasses(list) {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
    } catch {
      toast("Could not save the custom class on this device.");
    }
  }

  function customClassById(id) {
    return loadCustomClasses().find((item) => item.id === id) || null;
  }

  function parseSyllabus(text) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    let lines = raw
      .split(/\r?\n/)
      .map((line) => line.replace(/^[\s\-\*\u2022\d\.\)\:]+/, "").trim())
      .filter(Boolean);
    if (lines.length === 1) {
      const parts = lines[0]
        .split(/\s*[;•]\s*|,\s+(?=[A-Z])/)
        .map((part) => part.trim())
        .filter((part) => part.length > 2);
      if (parts.length > 1) lines = parts;
      else {
        const sentences = lines[0]
          .split(/(?<=[.!?])\s+/)
          .map((part) => part.trim())
          .filter((part) => part.length > 8);
        if (sentences.length > 1) lines = sentences;
      }
    }
    return lines.slice(0, 16).map((line) => {
      const match = line.match(/^([^:]{2,48}):\s*(.+)$/);
      if (match) return { title: match[1].trim(), body: match[2].trim() };
      const title = line.length > 52 ? `${line.slice(0, 49).trim()}…` : line;
      return { title, body: line };
    });
  }

  function customWords(text) {
    const seen = new Set();
    const words = [];
    String(text || "")
      .replace(/[^A-Za-z0-9\s]/g, " ")
      .split(/\s+/)
      .forEach((word) => {
        const key = word.toLowerCase();
        if (key.length > 3 && !CUSTOM_STOP.has(key) && !seen.has(key)) {
          seen.add(key);
          words.push(word);
        }
      });
    return words;
  }

  function uniqueList(list) {
    return [...new Set(list.filter(Boolean))];
  }

  function pickWrong(pool, answer, count = 3) {
    const wrong = uniqueList(pool).filter((item) => String(item).toLowerCase() !== String(answer).toLowerCase());
    CUSTOM_FILLERS.forEach((item) => {
      if (wrong.length < count && item.toLowerCase() !== String(answer).toLowerCase() && !wrong.includes(item)) wrong.push(item);
    });
    return wrong.slice(0, count);
  }

  function makeCustomQuestion(prompt, answer, wrong) {
    if (window.NanheCatalog?.question) return window.NanheCatalog.question(prompt, answer, wrong);
    const options = [answer, ...wrong].map((text, i) => ({ id: "c" + i, ur: String(text), en: String(text) }));
    return { promptEn: prompt, promptUr: prompt, visual: { type: "emoji", value: "📘" }, answerId: "c0", options };
  }

  function buildCustomQuiz(className, topic, allTopics) {
    const otherTitles = allTopics.filter((item) => item.title !== topic.title).map((item) => item.title);
    const otherBodies = allTopics.filter((item) => item.title !== topic.title).map((item) => item.body);
    const words = uniqueList(customWords(`${topic.title} ${topic.body}`));
    const otherWords = uniqueList(allTopics.filter((item) => item.title !== topic.title).flatMap((item) => customWords(`${item.title} ${item.body}`)));
    const keyWord = words[0] || topic.title;
    const secondWord = words[1] || words[0] || topic.title;
    const sentence = topic.body.split(/(?<=[.!?])\s+/)[0] || topic.body;
    const quiz = [
      makeCustomQuestion("This lesson is about", topic.title, pickWrong(otherTitles.concat(CUSTOM_FILLERS), topic.title)),
      makeCustomQuestion("This class is called", className, pickWrong(["Class 2 Admission", "Computer Courses", "O Level", "Playgroup"], className)),
      makeCustomQuestion("Which statement matches this lesson?", sentence, pickWrong(otherBodies.concat(["This lesson is about cooking.", "This lesson is about driving.", "This lesson is about painting."]), sentence)),
      makeCustomQuestion("Which idea belongs to this syllabus topic?", keyWord, pickWrong(otherWords.concat(CUSTOM_FILLERS), keyWord)),
      makeCustomQuestion("A learner should study this topic by", "reading the lesson, then taking the quiz", ["skipping the lesson", "guessing every answer", "closing the app"]),
      makeCustomQuestion(`Which word is part of ${topic.title}?`, secondWord, pickWrong(otherWords.concat(CUSTOM_FILLERS), secondWord)),
      makeCustomQuestion("The topic you just learned is", topic.title, pickWrong(otherTitles.concat(CUSTOM_FILLERS), topic.title)),
      makeCustomQuestion("After the lesson, the quiz checks", "the same syllabus idea", ["a random song", "a cooking recipe", "a driving test"]),
    ];
    words.slice(2, 4).forEach((word) => {
      quiz.push(makeCustomQuestion(`Which term is taught in ${topic.title}?`, word, pickWrong(otherWords.concat(CUSTOM_FILLERS), word)));
    });
    return quiz.slice(0, 8);
  }

  function buildCustomTopics(custom) {
    const parsed = parseSyllabus(custom.syllabus);
    const units = parsed.length ? parsed : [{ title: custom.name, body: custom.syllabus }];
    return units.map((unit, index) => {
      const id = `${custom.id}_t${index + 1}`;
      const teach = [
        ["What this topic covers", "یہ موضوع کیا پڑھاتا ہے", unit.body, unit.body, `${custom.name} includes ${unit.title}.`, `${custom.name} میں ${unit.title} شامل ہے۔`],
        ["Key points", "اہم نکات", unit.body, unit.body, `Say the main idea of ${unit.title} in your own words.`, `${unit.title} کا مرکزی خیال اپنے الفاظ میں کہیں۔`],
        ["How to prepare", "تیاری کیسے کریں", "Read the syllabus point carefully. Repeat the key words. Then answer the quiz from this same lesson.", "نصاب کا نکتہ غور سے پڑھیں۔ اہم الفاظ دہرائیں۔ پھر اسی سبق سے کوئز دیں۔", "Learn first, then check.", "پہلے سیکھیں، پھر جانچیں۔"],
        ["Recap", "خلاصہ", `Finish ${unit.title}, then take the quiz. A certificate is available after a score of at least 80%.`, `${unit.title} مکمل کریں، پھر کوئز دیں۔ کم از کم ۸۰٪ کے بعد سرٹیفکیٹ مل سکتا ہے۔`, unit.title, unit.title],
      ];
      return {
        id,
        track: "custom",
        classId: custom.id,
        group: "custom",
        en: unit.title,
        ur: unit.title,
        emoji: CUSTOM_EMOJIS[index % CUSTOM_EMOJIS.length],
        min: 0,
        tint: CUSTOM_TINTS[index % CUSTOM_TINTS.length],
        cls: custom.id,
        teach,
        quiz: buildCustomQuiz(custom.name, unit, units),
      };
    });
  }

  function registerCustomCatalog() {
    if (!window.NanheCatalog) return;
    window.NanheCatalog.clearCustom();
    loadCustomClasses().forEach((custom) => {
      window.NanheCatalog.registerMany(buildCustomTopics(custom));
    });
  }

  function createCustomClass(name, syllabus) {
    const custom = {
      id: `custom_${makeId()}`,
      name: name.trim(),
      syllabus: syllabus.trim(),
      createdAt: Date.now(),
    };
    const list = loadCustomClasses();
    list.push(custom);
    saveCustomClasses(list);
    registerCustomCatalog();
    return custom;
  }

  function childToState(child) {
    return {
      ...defaultState(),
      classId: child.classId || "playgroup",
      track: child.track || "school",
      lang: "en",
      sound: child.sound !== false,
      stars: child.stars || 0,
      plays: child.plays || {},
      best: child.best || {},
      childName: child.name || "",
      dailyDate: child.dailyDate || "",
      dailyStars: child.dailyStars || 0,
      streak: child.streak || 0,
      lastPlayDate: child.lastPlayDate || "",
    };
  }

  function applyStateToChild(child) {
    child.classId = state.classId;
    child.track = state.track || "school";
    child.lang = state.lang;
    child.sound = state.sound;
    child.stars = state.stars;
    child.plays = state.plays;
    child.best = state.best;
    child.name = state.childName || child.name;
    child.dailyDate = state.dailyDate;
    child.dailyStars = state.dailyStars;
    child.streak = state.streak;
    child.lastPlayDate = state.lastPlayDate;
  }

  function load() {
    const child = currentChild();
    if (child) return childToState(child);
    return defaultState();
  }

  function save() {
    const id = localStorage.getItem(ACTIVE_KEY);
    if (!id) return;
    const profiles = loadProfiles();
    const child = profiles.find((item) => item.id === id);
    if (!child) return;
    applyStateToChild(child);
    saveProfiles(profiles);
  }

  function makeId() {
    return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function normalizeUsername(value) {
    return String(value || "").trim().toLowerCase();
  }

  async function sha256(text) {
    if (window.crypto?.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    return (hash >>> 0).toString(16);
  }

  function randomSalt() {
    const bytes = new Uint8Array(16);
    if (window.crypto?.getRandomValues) crypto.getRandomValues(bytes);
    else bytes.forEach((_, i) => { bytes[i] = Math.floor(Math.random() * 256); });
    return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function showAuthError(message) {
    const el = $("auth-error");
    if (el) el.textContent = message || "";
  }

  function toast(message) {
    const el = $("toast");
    if (!el) return;
    el.hidden = false;
    el.textContent = message;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  function admissionData() {
    return window.NanheAdmission || { SCHOOL: {}, GROUPS: [], GAMES: [], BANKS: {} };
  }

  function admissionTrack() {
    const tracks = admissionData().TRACKS || {};
    return tracks[admissionClassId] || tracks.class2 || null;
  }

  function admissionGames() {
    const games = admissionData().GAMES || [];
    return games.filter((g) => g.cls === admissionClassId);
  }

  function isUrduModule(game) {
    if (!game) return false;
    if (game.group === "urdu") return true;
    return ["urdu", "urdunum"].includes(game.id);
  }

  function setUrduMode(game) {
    document.body.classList.toggle("urdu-module", isUrduModule(game));
  }

  function openAdmission(trackId) {
    if (trackId === "class2" || trackId === "class5") admissionClassId = trackId;
    renderAdmission();
    show("admission");
  }

  function openAskIslam(from) {
    askFrom = from || "splash";
    window.NanheAskIslam?.open(askFrom);
    show("ask");
  }

  function allAdmissionGames() {
    return admissionData().GAMES || [];
  }

  function isAdmissionGame(gameId) {
    return allAdmissionGames().some((g) => g.id === gameId);
  }

  function catalogGame(gameId) {
    return window.NanheCatalog && window.NanheCatalog.has(gameId) ? window.NanheCatalog.game(gameId) : null;
  }

  function findGame(gameId) {
    return GAMES.find((g) => g.id === gameId) || allAdmissionGames().find((g) => g.id === gameId) || catalogGame(gameId);
  }

  function classIndex() {
    return Math.max(0, CLASSES.findIndex((c) => c.id === state.classId));
  }

  function currentTrack() {
    return state.track || "school";
  }

  function currentClass() {
    const track = currentTrack();
    if (track === "olevel") return { id: "olevel", ur: "او لیول", en: "O Level", age: "Cambridge", emoji: "🎓", rounds: 8 };
    if (track === "alevel") return { id: "alevel", ur: "اے لیول", en: "A Level", age: "Cambridge", emoji: "🏛️", rounds: 8 };
    if (track === "course") return { id: "courses", ur: "کمپیوٹر کورسز", en: "Computer Courses", age: "Basic to advanced", emoji: "💻", rounds: 8 };
    if (track === "admission") {
      const cls5 = state.classId === "class5";
      return {
        id: cls5 ? "class5" : "class2",
        ur: cls5 ? "جماعت پنجم داخلہ" : "جماعت دوم داخلہ",
        en: cls5 ? "Class 5 Admission" : "Class 2 Admission",
        age: "Sharjah admission",
        emoji: cls5 ? "🎓" : "📝",
        rounds: 8,
      };
    }
    if (track === "custom") {
      const custom = customClassById(state.classId);
      return {
        id: custom?.id || state.classId || "custom",
        ur: custom?.name || "Custom class",
        en: custom?.name || "Custom class",
        age: "Parent syllabus",
        emoji: "📘",
        rounds: 8,
      };
    }
    return CLASSES[classIndex()] || CLASSES[0];
  }

  function trackLabel() {
    const cls = currentClass();
    return `${cls.en} · ${cls.age}`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function refreshDaily() {
    const today = todayKey();
    let changed = false;
    if (state.dailyDate !== today) {
      state.dailyDate = today;
      state.dailyStars = 0;
      changed = true;
    }
    if (state.lastPlayDate && state.lastPlayDate !== today && state.lastPlayDate !== yesterdayKey() && state.streak) {
      state.streak = 0;
      changed = true;
    }
    return changed;
  }

  function unlockedGames() {
    const track = currentTrack();
    if (track === "olevel" || track === "alevel" || track === "course") {
      return window.NanheCatalog ? window.NanheCatalog.trackGames(track) : [];
    }
    if (track === "custom") {
      return window.NanheCatalog ? window.NanheCatalog.customGames(state.classId) : [];
    }
    if (classIndex() >= 8) {
      return window.NanheCatalog ? window.NanheCatalog.schoolGames(state.classId) : [];
    }
    return GAMES.filter((g) => g.min <= classIndex());
  }

  function recommendedGame() {
    const games = unlockedGames();
    return games.slice().sort((a, b) => {
      const playDiff = (state.plays[a.id] || 0) - (state.plays[b.id] || 0);
      if (playDiff) return playDiff;
      return (state.best[a.id] || 0) - (state.best[b.id] || 0);
    })[0];
  }

  function recordPlay(stars) {
    refreshDaily();
    const today = todayKey();
    if (state.lastPlayDate !== today) {
      state.streak = state.lastPlayDate === yesterdayKey() ? (state.streak || 0) + 1 : 1;
      state.lastPlayDate = today;
    }
    const before = state.dailyStars || 0;
    state.dailyStars = before + stars;
    if (before < 9 && state.dailyStars >= 9) toast("Today's goal complete!");
  }

  function show(name) {
    document.querySelectorAll(".screen").forEach((el) => {
      const on = el.dataset.screen === name;
      el.classList.toggle("active", on);
      el.hidden = !on;
    });
    if (name !== "game" && name !== "result") document.body.classList.remove("urdu-module");
    window.NanheAskIslam?.showChrome(name === "ask");
    const extra = {};
    if (name === "home") {
      extra.title = `${currentClass().en} lessons | Ilmora`;
      extra.description = `Learn ${currentClass().en} syllabus topics, take the quiz, and download a completion certificate.`;
      extra.path = `/#/${currentTrack() === "school" ? "class/" + state.classId : currentTrack() === "course" ? "courses" : currentTrack() === "admission" ? "admission/" + state.classId : currentTrack() === "custom" ? "custom/" + state.classId : currentTrack()}`;
    }
    if (name === "admission") extra.path = `/#/admission/${admissionClassId}`;
    window.NanheSEO?.apply(name, extra);
    const hashMap = {
      splash: "",
      class: "#/start",
      home: currentTrack() === "school" ? `#/class/${state.classId}` : currentTrack() === "course" ? "#/courses" : currentTrack() === "admission" ? `#/admission/${state.classId}` : currentTrack() === "custom" ? `#/custom/${state.classId}` : `#/${currentTrack()}`,
      admission: `#/admission/${admissionClassId}`,
      ask: "#/ask-islam",
      certificate: "#/certificate",
      result: "#/result",
      auth: "#/account",
      kids: "#/children",
      game: "#/lesson",
      parent: "#/parent",
    };
    if (history.replaceState) history.replaceState(null, "", hashMap[name] || location.pathname);
    window.scrollTo(0, 0);
    const active = document.querySelector(`.screen[data-screen="${name}"]`);
    if (active) {
      active.classList.remove("screen-enter");
      void active.offsetWidth;
      active.classList.add("screen-enter");
      requestAnimationFrame(() => staggerMotion(active));
    }
  }

  function staggerMotion(root) {
    const nodes = (root || document).querySelectorAll(
      ".kid-card, .game-card, .class-card, .track-card, .class-chip, .hub-section, .opt, .teach-step, .lesson-card, .cert-item, .stat"
    );
    nodes.forEach((el, i) => {
      el.style.setProperty("--stagger", `${Math.min(i, 16) * 45}ms`);
      el.classList.remove("motion-in");
      void el.offsetWidth;
      el.classList.add("motion-in");
    });
  }

  function applyLang() {
    state.lang = "en";
    document.body.classList.remove("lang-ur", "lang-en", "lang-both");
    document.body.classList.add("lang-en");
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }

  function updateSoundButtons() {
    const label = state.sound ? "🔊 Sound on" : "🔇 Sound off";
    const short = state.sound ? "🔊" : "🔇";
    const homeBtn = $("btn-sound");
    const gameBtn = $("btn-sound-game");
    if (homeBtn) {
      homeBtn.textContent = label;
      homeBtn.classList.toggle("off", !state.sound);
      homeBtn.setAttribute("aria-label", state.sound ? "Turn sound off" : "Turn sound on");
    }
    if (gameBtn) {
      gameBtn.textContent = short;
      gameBtn.classList.toggle("off", !state.sound);
      gameBtn.setAttribute("aria-label", state.sound ? "Turn sound off" : "Turn sound on");
    }
  }

  function toggleSound() {
    state.sound = !state.sound;
    save();
    updateSoundButtons();
    if (!state.sound) {
      speechSynthesis.cancel();
      stopPoemMusic();
    }
  }

  function mascot(id) {
    const el = $(id);
    if (el) el.innerHTML = MASCOT;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(arr, n) {
    return shuffle(arr).slice(0, n);
  }

  function sampleOthers(arr, correctId, n, key = "id") {
    return pick(arr.filter((x) => x[key] !== correctId), n);
  }

  function itemKey(item, key) {
    if (item == null) return "";
    if (typeof item !== "object") return String(item);
    return String(item[key] ?? item.letter ?? item.ur ?? item.id ?? "");
  }

  function uniqueItems(pool, n, key = "id") {
    const source = pool.slice();
    const out = [];
    let bag = shuffle(source);
    while (out.length < n && source.length) {
      if (!bag.length) bag = shuffle(source);
      const next = bag.pop();
      const k = itemKey(next, key);
      const last = out[out.length - 1];
      if (last && itemKey(last, key) === k && source.length > 1) {
        bag.unshift(next);
        if (bag.every((item) => itemKey(item, key) === k)) break;
        continue;
      }
      if (out.some((item) => itemKey(item, key) === k) && out.length < source.length) continue;
      out.push(next);
    }
    return out;
  }

  function duasForClass() {
    return DUAS.filter((d) => d.min <= classIndex());
  }

  function islamForClass() {
    return ISLAM.filter((q) => q.min <= classIndex());
  }

  function storiesForClass() {
    return STORIES.filter((item) => item.min <= classIndex());
  }

  function poemsForClass() {
    return POEMS.filter((item) => item.min <= classIndex());
  }

  let cachedVoices = [];
  let warnedNoUrduVoice = false;
  let speakTimer = null;

  function refreshVoices() {
    if (!window.speechSynthesis) return;
    cachedVoices = speechSynthesis.getVoices() || [];
  }

  function findVoice(prefixes) {
    refreshVoices();
    for (const prefix of prefixes) {
      const match = cachedVoices.find((voice) => voice.lang.toLowerCase().startsWith(prefix));
      if (match) return match;
    }
    return null;
  }

  let speakWaiters = [];
  let speakGen = 0;

  function finishSpeakWaiters() {
    speakWaiters.splice(0).forEach((done) => done());
  }

  function forSpeech(text, urdu) {
    const blank = urdu ? "خالی جگہ" : "blank";
    return String(text || "")
      .replace(/_{2,}/g, ` ${blank} `)
      .replace(/(^|\s)_+(\s|$)/g, `$1${blank}$2`)
      .replace(/\s+/g, " ")
      .replace(/\s+([.?!,])/g, "$1")
      .trim();
  }

  function speak(text, fallbackEn) {
    return new Promise((resolve) => {
      if (!state.sound || !window.speechSynthesis) {
        resolve();
        return;
      }
      const primary = String(text || "").trim();
      const fallback = String(fallbackEn || "").trim();
      if (!primary && !fallback) {
        resolve();
        return;
      }
      const urduModule = isUrduModule(session?.game);
      const teachUrdu = session?.learnKind === "topic" && session.teachLang === "ur";
      const wantsUrdu = (urduModule || teachUrdu) && /[\u0600-\u06FF]/.test(primary);
      const urduVoice = findVoice(["ur", "ar"]);
      const englishVoice = findVoice(["en"]);
      let spoken = urduModule || teachUrdu ? primary || fallback : fallback || primary;
      let voice = wantsUrdu ? urduVoice : englishVoice;
      if (!urduModule && !teachUrdu && /[\u0600-\u06FF]/.test(spoken) && fallback && !/[\u0600-\u06FF]/.test(fallback)) {
        spoken = fallback;
        voice = englishVoice;
      }
      if (wantsUrdu && !urduVoice) {
        spoken = fallback || primary;
        voice = englishVoice;
        if (!warnedNoUrduVoice && fallback) {
          warnedNoUrduVoice = true;
          toast("Urdu voice not found, playing English instead.");
        }
      }
      spoken = forSpeech(spoken, wantsUrdu);
      if (!spoken) {
        resolve();
        return;
      }
      const gen = ++speakGen;
      const u = new SpeechSynthesisUtterance(spoken);
      u.lang = voice?.lang || (wantsUrdu && urduVoice ? "ur-PK" : "en-US");
      u.rate = 0.88;
      u.pitch = 1.1;
      if (voice) u.voice = voice;
      finishSpeakWaiters();
      speakWaiters.push(resolve);
      u.onend = () => {
        if (gen === speakGen) finishSpeakWaiters();
      };
      u.onerror = () => {
        if (gen === speakGen) finishSpeakWaiters();
      };
      clearTimeout(speakTimer);
      speechSynthesis.cancel();
      speechSynthesis.resume();
      speakTimer = setTimeout(() => {
        if (gen === speakGen) speechSynthesis.speak(u);
      }, 80);
      setTimeout(() => {
        if (gen === speakGen) finishSpeakWaiters();
      }, Math.max(5000, spoken.length * 140 + 2000));
    });
  }

  function speakPair(urText, enText) {
    if (isUrduModule(session?.game)) speak(urText || enText, enText);
    else speak(enText || urText, enText || urText);
  }

  function promptSpeech(q) {
    if (isUrduModule(session?.game)) return { ur: q.promptUr, en: q.promptEn };
    return { ur: q.promptEn, en: q.promptEn };
  }

  function speakPrompt(q) {
    const pair = promptSpeech(q);
    speak(pair.ur, pair.en);
  }

  function beep(kind) {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const notes = kind === "ok" ? [523, 659, 784] : kind === "bad" ? [220, 196] : [440];
      notes.forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "sine";
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.08, now + i * 0.09 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.16);
        o.connect(g).connect(audioCtx.destination);
        o.start(now + i * 0.09);
        o.stop(now + i * 0.09 + 0.18);
      });
    } catch {
      /* ignore */
    }
  }

  let poemAudio = { playing: false, music: true, poemId: "" };

  function stopPoemMusic() {
    poemAudio.playing = false;
    poemAudio.poemId = "";
    window.PoemSongs?.stop();
    document.querySelectorAll(".poem-lines p").forEach((line) => line.classList.remove("active"));
  }

  function playPoemSong(poem, options = {}) {
    if (!state.sound) {
      toast("Turn sound on first.");
      return;
    }
    speechSynthesis.cancel();
    poemAudio.playing = true;
    poemAudio.poemId = poem.id;
    poemAudio.music = options.music !== false;
    window.PoemSongs.play(poem.id, {
      voice: options.voice !== false,
      music: poemAudio.music,
      onEnd: () => {
        poemAudio.playing = false;
      },
    });
    const musicBtn = $("btn-poem-music");
    if (musicBtn) {
      musicBtn.textContent = poemAudio.music ? "Stop music" : "Play music";
    }
  }

  function toast(msg) {
    const el = $("toast");
    el.hidden = false;
    el.textContent = msg;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.hidden = true;
    }, 1600);
  }

  function shapeSvg(id, color = "#1f8a4c") {
    const common = `fill="${color}" stroke="#fff" stroke-width="6"`;
    const map = {
      circle: `<circle cx="90" cy="90" r="62" ${common}/>`,
      square: `<rect x="28" y="28" width="124" height="124" rx="16" ${common}/>`,
      rectangle: `<rect x="18" y="48" width="144" height="84" rx="14" ${common}/>`,
      triangle: `<polygon points="90,22 162,154 18,154" ${common}/>`,
      star: `<polygon points="90,16 108,66 162,66 118,98 134,150 90,120 46,150 62,98 18,66 72,66" ${common}/>`,
      heart: `<path d="M90 150 C20 100 28 40 90 70 C152 40 160 100 90 150Z" ${common}/>`,
    };
    return `<svg class="shape-box" viewBox="0 0 180 180">${map[id] || map.circle}</svg>`;
  }

  function optionCount() {
    return classIndex() === 0 ? 3 : 4;
  }

  function maxCount() {
    return [5, 10, 10, 20, 20, 20, 20, 20][classIndex()] || 20;
  }

  function letterPool() {
    const n = [0, 8, 16, URDU_LETTERS.length, URDU_LETTERS.length, URDU_LETTERS.length, URDU_LETTERS.length, URDU_LETTERS.length][classIndex()];
    return URDU_LETTERS.slice(0, Math.max(n || URDU_LETTERS.length, 8));
  }

  function abcPool() {
    const n = [0, 10, 18, 26, 26, 26, 26, 26][classIndex()];
    return ABC.slice(0, Math.max(n || 26, 10));
  }

  function bankForClass(bank) {
    return (bank || []).filter((item) => item.min <= classIndex());
  }

  function pushBankQuestions(qs, bank) {
    const pool = bankForClass(bank);
    shuffle(pool)
      .slice(0, Math.min(currentClass().rounds, pool.length))
      .forEach((item) => {
        const options = shuffle(item.options).slice(0, optionCount());
        if (!options.some((o) => o.id === item.answer)) {
          options[0] = item.options.find((o) => o.id === item.answer);
        }
        qs.push({
          promptUr: item.promptUr,
          promptEn: item.promptEn,
          visual: item.visual || { type: "emoji", value: item.emoji },
          answerId: item.answer,
          options: shuffle(options),
        });
      });
  }

  function numberOptions(answer, spread = 4) {
    const opts = new Set([answer]);
    let guard = 0;
    while (opts.size < optionCount() && guard < 30) {
      const delta = Math.floor(Math.random() * (spread * 2 + 1)) - spread;
      const next = answer + (delta === 0 ? 1 : delta);
      if (next >= 0) opts.add(next);
      guard += 1;
    }
    return shuffle([...opts]).map((num) => ({
      id: String(num),
      ur: toUrduNum(num),
      en: String(num),
    }));
  }

  function buildCalendarQuiz(pool, labels) {
    const rounds = currentClass().rounds;
    const items = uniqueItems(pool, Math.min(rounds, pool.length));
    return items.map((item, i) => {
      const index = pool.findIndex((x) => x.id === item.id);
      const mode = i % 3;
      if (mode === 0) {
        return {
          promptUr: `${item.en} کو اردو میں کیا کہتے ہیں؟`,
          promptEn: `What is ${item.en} called in Urdu?`,
          visual: { type: "equation", text: item.en },
          answerId: item.id,
          options: shuffle([item, ...sampleOthers(pool, item.id, optionCount() - 1)]).map((x) => ({
            id: x.id,
            ur: x.ur,
            en: x.ur,
          })),
        };
      }
      if (mode === 1) {
        const next = pool[(index + 1) % pool.length];
        return {
          promptUr: `${item.ur} کے بعد کیا آتا ہے؟`,
          promptEn: `What comes after ${item.en}?`,
          visual: { type: "word", ur: item.ur, en: item.en },
          answerId: next.id,
          options: shuffle([next, ...sampleOthers(pool, next.id, optionCount() - 1)]).map((x) => ({
            id: x.id,
            ur: x.ur,
            en: x.en,
          })),
        };
      }
      const prev = pool[(index - 1 + pool.length) % pool.length];
      return {
        promptUr: `${item.ur} سے پہلے کیا آتا ہے؟`,
        promptEn: `What comes before ${item.en}?`,
        visual: { type: "word", ur: item.ur, en: item.en },
        answerId: prev.id,
        options: shuffle([prev, ...sampleOthers(pool, prev.id, optionCount() - 1)]).map((x) => ({
          id: x.id,
          ur: x.ur,
          en: x.en,
        })),
      };
    });
  }

  function makeChoiceQuestion({ promptUr, promptEn, visual, answer, pool, labelKey = "id" }) {
    const n = optionCount() - 1;
    const wrong = sampleOthers(pool, answer[labelKey] || answer.id, n, labelKey);
    const options = shuffle([answer, ...wrong]).map((item) => ({
      id: item.id || item.letter || item.ur,
      ur: item.ur || item.word || item.letter,
      en: item.en || item.word || item.letter,
      emoji: item.emoji,
      hex: item.hex,
      letter: item.letter,
    }));
    return {
      promptUr,
      promptEn,
      visual,
      answerId: answer.id || answer.letter || answer.ur,
      options,
    };
  }

  function bigNumberOptions(answer, spread = 1200) {
    const opts = new Set([answer]);
    let guard = 0;
    while (opts.size < optionCount() && guard < 40) {
      const delta = Math.floor(Math.random() * (spread * 2 + 1)) - spread;
      const next = answer + (delta === 0 ? 11 : delta);
      if (next >= 0) opts.add(next);
      guard += 1;
    }
    return shuffle([...opts]).map((num) => ({
      id: String(num),
      ur: toUrduNum(num),
      en: String(num),
    }));
  }

  function buildAdmissionNumbers(qs, rounds) {
    const placeNames = [
      { id: "ones", ur: "اکائی", en: "Ones" },
      { id: "tens", ur: "دہائی", en: "Tens" },
      { id: "hundreds", ur: "سینکڑہ", en: "Hundreds" },
      { id: "thousands", ur: "ہزار", en: "Thousands" },
      { id: "tenthousands", ur: "دس ہزار", en: "Ten thousands" },
      { id: "lakhs", ur: "لاکھ", en: "Hundred thousands" },
    ];
    for (let i = 0; i < rounds; i++) {
      const mode = i % 4;
      if (mode === 0) {
        const n = 100000 + Math.floor(Math.random() * 800000);
        const place = 1 + Math.floor(Math.random() * 5);
        const digit = Math.floor(n / 10 ** place) % 10;
        qs.push({
          promptUr: `${toUrduNum(n)} میں ${placeNames[place].ur} کے مقام پر کون سا ہندسہ ہے؟`,
          promptEn: `In ${n}, which digit is in the ${placeNames[place].en} place?`,
          visual: { type: "equation", text: String(n) },
          answerId: String(digit),
          options: numberOptions(digit, 3),
        });
      } else if (mode === 1) {
        let a = 10000 + Math.floor(Math.random() * 90000);
        let b = 10000 + Math.floor(Math.random() * 90000);
        if (a === b) b += 17;
        const greater = Math.max(a, b);
        const compareOpts = new Set([a, b]);
        while (compareOpts.size < 4) compareOpts.add(10000 + Math.floor(Math.random() * 90000));
        qs.push({
          promptUr: "کون سا پانچ ہندسوں کا عدد بڑا ہے؟",
          promptEn: "Which 5-digit number is greater?",
          visual: { type: "equation", text: `${a}  ?  ${b}` },
          answerId: String(greater),
          options: shuffle([...compareOpts]).map((num) => ({ id: String(num), ur: toUrduNum(num), en: String(num) })),
        });
      } else if (mode === 2) {
        const nums = uniqueItems(
          Array.from({ length: 8 }, (_, k) => 10000 + Math.floor(Math.random() * 90000) + k),
          4
        );
        const smallest = Math.min(...nums);
        qs.push({
          promptUr: "ان میں سب سے چھوٹا عدد کون سا ہے؟",
          promptEn: "Which of these numbers is the smallest?",
          visual: { type: "equation", text: nums.join(" , ") },
          answerId: String(smallest),
          options: nums.map((num) => ({ id: String(num), ur: toUrduNum(num), en: String(num) })),
        });
      } else {
        qs.push({
          promptUr: "ایک لاکھ کو ہندسوں میں کیا لکھتے ہیں؟",
          promptEn: "How do we write one hundred thousand in figures?",
          visual: { type: "word", ur: "ایک لاکھ", en: "One hundred thousand" },
          answerId: "100000",
          options: shuffle([
            { id: "100000", ur: "۱۰۰۰۰۰", en: "100000" },
            { id: "10000", ur: "۱۰۰۰۰", en: "10000" },
            { id: "1000", ur: "۱۰۰۰", en: "1000" },
            { id: "1000000", ur: "۱۰۰۰۰۰۰", en: "1000000" },
          ]),
        });
      }
    }
  }

  function buildAdmissionOps(qs, rounds) {
    for (let i = 0; i < rounds; i++) {
      const mode = i % 4;
      if (mode === 0) {
        const a = 1200 + Math.floor(Math.random() * 7000);
        const b = 800 + Math.floor(Math.random() * 4000);
        const ans = a + b;
        qs.push({
          promptUr: "جمع کریں۔ جواب کیا ہے؟",
          promptEn: "Add. What is the answer?",
          visual: { type: "equation", text: `${a} + ${b}` },
          answerId: String(ans),
          options: bigNumberOptions(ans, 80),
        });
      } else if (mode === 1) {
        const a = 5000 + Math.floor(Math.random() * 4000);
        const b = 800 + Math.floor(Math.random() * 3000);
        const ans = a - b;
        qs.push({
          promptUr: "تفریق کریں۔ جواب کیا ہے؟",
          promptEn: "Subtract. What is the answer?",
          visual: { type: "equation", text: `${a} − ${b}` },
          answerId: String(ans),
          options: bigNumberOptions(ans, 80),
        });
      } else if (mode === 2) {
        const a = 12 + Math.floor(Math.random() * 28);
        const b = 11 + Math.floor(Math.random() * 18);
        const ans = a * b;
        qs.push({
          promptUr: "ضرب کریں۔ جواب کیا ہے؟",
          promptEn: "Multiply. What is the answer?",
          visual: { type: "equation", text: `${a} × ${b}` },
          answerId: String(ans),
          options: bigNumberOptions(ans, 40),
        });
      } else {
        const b = 6 + Math.floor(Math.random() * 9);
        const ans = 12 + Math.floor(Math.random() * 20);
        const a = b * ans;
        qs.push({
          promptUr: "تقسیم کریں۔ جواب کیا ہے؟",
          promptEn: "Divide. What is the answer?",
          visual: { type: "equation", text: `${a} ÷ ${b}` },
          answerId: String(ans),
          options: numberOptions(ans, 5),
        });
      }
    }
  }

  function buildAdmissionArea(qs, rounds) {
    for (let i = 0; i < rounds; i++) {
      const mode = i % 4;
      if (mode === 0) {
        const l = 8 + Math.floor(Math.random() * 10);
        const w = 3 + Math.floor(Math.random() * 6);
        const ans = 2 * (l + w);
        qs.push({
          promptUr: `مستطیل کی لمبائی ${toUrduNum(l)} اور چوڑائی ${toUrduNum(w)} ہے۔ احاطہ کیا ہے؟`,
          promptEn: `A rectangle is ${l} long and ${w} wide. What is its perimeter?`,
          visual: { type: "equation", text: `${l} × ${w} rectangle` },
          answerId: String(ans),
          options: numberOptions(ans, 6),
        });
      } else if (mode === 1) {
        const l = 6 + Math.floor(Math.random() * 9);
        const w = 3 + Math.floor(Math.random() * 6);
        const ans = l * w;
        qs.push({
          promptUr: `مستطیل کی لمبائی ${toUrduNum(l)} اور چوڑائی ${toUrduNum(w)} ہے۔ رقبہ کیا ہے؟`,
          promptEn: `A rectangle is ${l} long and ${w} wide. What is its area?`,
          visual: { type: "equation", text: `${l} × ${w}` },
          answerId: String(ans),
          options: numberOptions(ans, 8),
        });
      } else if (mode === 2) {
        const a = 5 + Math.floor(Math.random() * 6);
        const b = 6 + Math.floor(Math.random() * 6);
        const c = 7 + Math.floor(Math.random() * 6);
        const ans = a + b + c;
        qs.push({
          promptUr: `مثلث کی ضلعیں ${toUrduNum(a)}، ${toUrduNum(b)} اور ${toUrduNum(c)} ہیں۔ احاطہ کیا ہے؟`,
          promptEn: `A triangle has sides ${a}, ${b} and ${c}. What is its perimeter?`,
          visual: { type: "equation", text: `${a} + ${b} + ${c}` },
          answerId: String(ans),
          options: numberOptions(ans, 5),
        });
      } else {
        const base = 6 + Math.floor(Math.random() * 8);
        const height = 4 + Math.floor(Math.random() * 6);
        const evenBase = base % 2 === 0 ? base : base + 1;
        const ans = (evenBase * height) / 2;
        qs.push({
          promptUr: `مثلث کا قاعدہ ${toUrduNum(evenBase)} اور اونچائی ${toUrduNum(height)} ہے۔ رقبہ کیا ہے؟`,
          promptEn: `A triangle has base ${evenBase} and height ${height}. What is its area?`,
          visual: { type: "equation", text: `½ × ${evenBase} × ${height}` },
          answerId: String(ans),
          options: numberOptions(ans, 6),
        });
      }
    }
  }

  function fillUniqueAdmission(qs, rounds, maker) {
    const used = new Set();
    let guard = 0;
    while (qs.length < rounds && guard < 120) {
      guard += 1;
      const item = maker(qs.length);
      if (!item || used.has(item.key)) continue;
      used.add(item.key);
      qs.push(item.question);
    }
  }

  function buildAdmission2Numbers(qs, rounds) {
    fillUniqueAdmission(qs, rounds, (i) => {
      const mode = i % 8;
      if (mode === 0) {
        const n = 1 + Math.floor(Math.random() * 999);
        return {
          key: `after-${n}`,
          question: {
            promptUr: `${toUrduNum(n)} کے بعد کون سا عدد آتا ہے؟`,
            promptEn: `What comes after ${n}?`,
            visual: { type: "equation", text: `${n} , ?` },
            answerId: String(n + 1),
            options: numberOptions(n + 1, 4),
          },
        };
      }
      if (mode === 1) {
        const n = 2 + Math.floor(Math.random() * 998);
        return {
          key: `before-${n}`,
          question: {
            promptUr: `${toUrduNum(n)} سے پہلے کون سا عدد آتا ہے؟`,
            promptEn: `What comes before ${n}?`,
            visual: { type: "equation", text: `? , ${n}` },
            answerId: String(n - 1),
            options: numberOptions(n - 1, 4),
          },
        };
      }
      if (mode === 2) {
        const n = 2 + Math.floor(Math.random() * 997);
        return {
          key: `between-${n}`,
          question: {
            promptUr: `${toUrduNum(n - 1)} اور ${toUrduNum(n + 1)} کے درمیان کون سا عدد ہے؟`,
            promptEn: `What comes between ${n - 1} and ${n + 1}?`,
            visual: { type: "equation", text: `${n - 1} , ? , ${n + 1}` },
            answerId: String(n),
            options: numberOptions(n, 4),
          },
        };
      }
      if (mode === 3) {
        let a = 10 + Math.floor(Math.random() * 990);
        let b = 10 + Math.floor(Math.random() * 990);
        if (a === b) b = Math.min(1000, a + 7);
        const greater = Math.max(a, b);
        const opts = new Set([a, b]);
        while (opts.size < 4) opts.add(1 + Math.floor(Math.random() * 1000));
        return {
          key: `gt-${a}-${b}`,
          question: {
            promptUr: "کون سا عدد بڑا ہے؟",
            promptEn: "Which number is greater?",
            visual: { type: "equation", text: `${a}  ?  ${b}` },
            answerId: String(greater),
            options: shuffle([...opts]).map((num) => ({ id: String(num), ur: toUrduNum(num), en: String(num) })),
          },
        };
      }
      if (mode === 4) {
        const n = 20 + Math.floor(Math.random() * 80);
        return {
          key: `back-${n}`,
          question: {
            promptUr: "الٹی گنتی میں اگلا عدد کیا ہے؟",
            promptEn: "What comes next when counting backwards?",
            visual: { type: "equation", text: `${n} , ${n - 1} , ${n - 2} , ?` },
            answerId: String(n - 3),
            options: numberOptions(n - 3, 3),
          },
        };
      }
      if (mode === 5) {
        const n = 1 + Math.floor(Math.random() * 1000);
        const even = n % 2 === 0;
        return {
          key: `even-${n}`,
          question: {
            promptUr: `${toUrduNum(n)} جفت ہے یا طاق؟`,
            promptEn: `Is ${n} even or odd?`,
            visual: { type: "equation", text: String(n) },
            answerId: even ? "even" : "odd",
            options: shuffle([
              { id: "even", ur: "جفت", en: "Even" },
              { id: "odd", ur: "طاق", en: "Odd" },
              { id: "prime", ur: "صرف مفرد", en: "Only prime" },
              { id: "zero", ur: "صفر", en: "Zero" },
            ]),
          },
        };
      }
      if (mode === 6) {
        const start = 10 + Math.floor(Math.random() * 40);
        const asc = [start, start + 2, start + 5, start + 9];
        return {
          key: `asc-${start}`,
          question: {
            promptUr: "بڑھتی ترتیب کون سی ہے؟",
            promptEn: "Which list is in ascending order?",
            visual: { type: "word", ur: "چھوٹے سے بڑے", en: "Smallest to largest" },
            answerId: "asc",
            options: shuffle([
              { id: "asc", ur: asc.join(" ، "), en: asc.join(", ") },
              { id: "desc", ur: [...asc].reverse().join(" ، "), en: [...asc].reverse().join(", ") },
              { id: "mix", ur: `${asc[1]} ، ${asc[0]} ، ${asc[3]} ، ${asc[2]}`, en: `${asc[1]}, ${asc[0]}, ${asc[3]}, ${asc[2]}` },
              { id: "same", ur: `${asc[0]} ، ${asc[0]} ، ${asc[0]} ، ${asc[0]}`, en: `${asc[0]}, ${asc[0]}, ${asc[0]}, ${asc[0]}` },
            ]),
          },
        };
      }
      const n = 50 + Math.floor(Math.random() * 200);
      return {
        key: `eq-${n}`,
        question: {
          promptUr: `${toUrduNum(n)} اور ${toUrduNum(n)} کا تعلق کیا ہے؟`,
          promptEn: `How do ${n} and ${n} compare?`,
          visual: { type: "equation", text: `${n}  ?  ${n}` },
          answerId: "eq",
          options: shuffle([
            { id: "eq", ur: "برابر", en: "Equal to" },
            { id: "gt", ur: "بڑا", en: "Greater than" },
            { id: "lt", ur: "چھوٹا", en: "Less than" },
            { id: "none", ur: "کوئی تعلق نہیں", en: "No relation" },
          ]),
        },
      };
    });
  }

  function buildAdmission2Tables(qs, rounds) {
    fillUniqueAdmission(qs, rounds, () => {
      const table = 2 + Math.floor(Math.random() * 4);
      const n = 1 + Math.floor(Math.random() * 10);
      const ans = table * n;
      return {
        key: `${table}x${n}`,
        question: {
          promptUr: `${toUrduNum(table)} کا پہاڑا: ${toUrduNum(table)} × ${toUrduNum(n)} = ؟`,
          promptEn: `Table of ${table}: ${table} × ${n} = ?`,
          visual: { type: "equation", text: `${table} × ${n}` },
          answerId: String(ans),
          options: numberOptions(ans, 6),
        },
      };
    });
  }

  function buildAdmission2Ops(qs, rounds) {
    fillUniqueAdmission(qs, rounds, (i) => {
      if (i % 2 === 0) {
        const a = 12 + Math.floor(Math.random() * 80);
        const b = 8 + Math.floor(Math.random() * 60);
        const ans = a + b;
        return {
          key: `add-${a}-${b}`,
          question: {
            promptUr: "جمع کریں۔ جواب کیا ہے؟",
            promptEn: "Add. What is the answer?",
            visual: { type: "equation", text: `${a} + ${b}` },
            answerId: String(ans),
            options: numberOptions(ans, 8),
          },
        };
      }
      const a = 40 + Math.floor(Math.random() * 80);
      const b = 8 + Math.floor(Math.random() * 30);
      const ans = a - b;
      return {
        key: `sub-${a}-${b}`,
        question: {
          promptUr: "تفریق کریں۔ جواب کیا ہے؟",
          promptEn: "Subtract. What is the answer?",
          visual: { type: "equation", text: `${a} − ${b}` },
          answerId: String(ans),
          options: numberOptions(ans, 8),
        },
      };
    });
  }

  function buildAdmission2Multiply(qs, rounds) {
    fillUniqueAdmission(qs, rounds, () => {
      const a = 2 + Math.floor(Math.random() * 4);
      const b = 2 + Math.floor(Math.random() * 8);
      const ans = a * b;
      return {
        key: `mul-${a}-${b}`,
        question: {
          promptUr: `${toUrduNum(a)} گروہ، ہر گروہ میں ${toUrduNum(b)}۔ کل کتنے؟`,
          promptEn: `${a} groups of ${b}. How many altogether?`,
          visual: { type: "equation", text: `${a} × ${b}` },
          answerId: String(ans),
          options: numberOptions(ans, 5),
        },
      };
    });
  }

  function buildQuestions(gameId) {
    const game = findGame(gameId);
    const previousClass = state.classId;
    if (game && game.cls) state.classId = game.cls;
    try {
      return buildQuestionsForClass(gameId);
    } finally {
      state.classId = previousClass;
    }
  }

  function buildQuestionsForClass(gameId) {
    const rounds = currentClass().rounds;
    const qs = [];

    if (window.NanheCatalog && window.NanheCatalog.has(gameId)) {
      return window.NanheCatalog.questions(gameId, rounds);
    }

    if (
      classIndex() >= 3 &&
      !isAdmissionGame(gameId) &&
      window.NanheClassQuiz &&
      window.NanheClassQuiz.has(gameId) &&
      window.NanheClassQuiz.push(qs, gameId, classIndex(), rounds)
    ) {
      return qs;
    }

    if (gameId === "colors") {
      const pool = classIndex() === 0 ? COLORS.slice(0, 6) : COLORS;
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((color) => {
        qs.push(
          makeChoiceQuestion({
            promptUr: "یہ کون سا رنگ ہے؟",
            promptEn: "What colour is this?",
            visual: { type: "color", hex: color.hex },
            answer: color,
            pool,
          })
        );
      });
    }

    if (gameId === "shapes") {
      const pool = classIndex() === 0 ? SHAPES.slice(0, 5) : SHAPES;
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((shape) => {
        qs.push(
          makeChoiceQuestion({
            promptUr: "یہ کون سی شکل ہے؟",
            promptEn: "Which shape is this?",
            visual: { type: "shape", id: shape.id },
            answer: shape,
            pool,
          })
        );
      });
    }

    if (gameId === "animals") {
      const pool = classIndex() === 0 ? ANIMALS.slice(0, 8) : ANIMALS;
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((animal) => {
        qs.push(
          makeChoiceQuestion({
            promptUr: "یہ کون سا جانور ہے؟",
            promptEn: "Which animal is this?",
            visual: { type: "emoji", value: animal.emoji },
            answer: animal,
            pool,
          })
        );
      });
    }

    if (gameId === "fruits") {
      uniqueItems(FRUITS, Math.min(rounds, FRUITS.length)).forEach((fruit) => {
        qs.push(
          makeChoiceQuestion({
            promptUr: "یہ کون سا پھل ہے؟",
            promptEn: "Which fruit is this?",
            visual: { type: "emoji", value: fruit.emoji },
            answer: fruit,
            pool: FRUITS,
          })
        );
      });
    }

    const pictureGames = {
      weather: { pool: WEATHER, promptUr: "یہ کون سا موسم ہے؟", promptEn: "What weather is this?" },
      family: { pool: FAMILY, promptUr: "یہ کون ہے؟", promptEn: "Who is this?" },
      habits: { pool: HABITS, promptUr: "یہ کون سی اچھی عادت ہے؟", promptEn: "Which good habit is this?" },
      veggies: { pool: VEGGIES, promptUr: "یہ کون سی سبزی ہے؟", promptEn: "Which vegetable is this?" },
      feelings: { pool: FEELINGS, promptUr: "یہ بچہ کیسا محسوس کر رہا ہے؟", promptEn: "How does this child feel?" },
      clothes: { pool: CLOTHES, promptUr: "یہ کون سا کپڑا ہے؟", promptEn: "Which clothing is this?" },
      vehicles: { pool: VEHICLES, promptUr: "یہ کون سی سواری ہے؟", promptEn: "Which vehicle is this?" },
      helpers: { pool: HELPERS, promptUr: "یہ کون ہے؟", promptEn: "Who is this helper?" },
      meals: { pool: MEALS, promptUr: "یہ کیا ہے؟", promptEn: "What food or meal is this?" },
      seasons: { pool: SEASONS, promptUr: "یہ کون سا موسم ہے؟", promptEn: "Which season is this?" },
      daytime: { pool: DAYTIME, promptUr: "یہ دن کا کون سا وقت ہے؟", promptEn: "What time of day is this?" },
      clock: { pool: CLOCKS, promptUr: "گھڑی میں کتنے بجے ہیں؟", promptEn: "What time is it?" },
    };
    if (pictureGames[gameId]) {
      const { pool, promptUr, promptEn } = pictureGames[gameId];
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((item) => {
        qs.push(
          makeChoiceQuestion({
            promptUr,
            promptEn,
            visual: { type: "emoji", value: item.emoji },
            answer: item,
            pool,
          })
        );
      });
    }

    if (gameId === "days") {
      qs.push(...buildCalendarQuiz(DAYS, { urduHint: "اردو نام چنیں" }));
    }

    if (gameId === "months") {
      qs.push(...buildCalendarQuiz(MONTHS, { urduHint: "اردو نام چنیں" }));
    }

    if (gameId === "hijri") {
      qs.push(...buildCalendarQuiz(HIJRI, { urduHint: "اردو نام چنیں" }));
    }

    if (BANKS[gameId]) {
      pushBankQuestions(qs, BANKS[gameId]);
    }

    if (admissionData().BANKS[gameId]) {
      pushBankQuestions(qs, admissionData().BANKS[gameId]);
    }

    if (gameId === "adm_numbers") {
      buildAdmissionNumbers(qs, rounds);
    }
    if (gameId === "adm_ops") {
      buildAdmissionOps(qs, rounds);
    }
    if (gameId === "adm_area") {
      buildAdmissionArea(qs, rounds);
    }
    if (gameId === "adm2_numbers") {
      buildAdmission2Numbers(qs, rounds);
    }
    if (gameId === "adm2_tables") {
      buildAdmission2Tables(qs, rounds);
    }
    if (gameId === "adm2_ops") {
      buildAdmission2Ops(qs, rounds);
    }
    if (gameId === "adm2_multiply") {
      buildAdmission2Multiply(qs, rounds);
    }

    if (gameId === "opposites") {
      const pool = classIndex() === 0 ? OPPOSITES.slice(0, 8) : OPPOSITES;
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((item) => {
        const answer = OPPOSITES.find((x) => x.id === item.opposite);
        qs.push(
          makeChoiceQuestion({
            promptUr: "اس کا الٹ کیا ہے؟",
            promptEn: "What is the opposite?",
            visual: { type: "emoji", value: item.emoji, captionUr: item.ur, captionEn: item.en },
            answer,
            pool: pool.filter((x) => x.id !== item.id),
          })
        );
      });
    }

    if (gameId === "urdunum") {
      const max = classIndex() >= 3 ? 20 : 10;
      uniqueItems(
        Array.from({ length: max }, (_, i) => ({ id: i + 1 })),
        Math.min(rounds, max)
      ).forEach(({ id: n }) => {
        const nums = [n];
        const used = new Set([n]);
        while (nums.length < optionCount()) {
          const x = 1 + Math.floor(Math.random() * max);
          if (!used.has(x)) {
            used.add(x);
            nums.push(x);
          }
        }
        qs.push({
          promptUr: "یہ اردو عدد کون سا ہے؟",
          promptEn: "Which number is this?",
          visual: { type: "letter", value: toUrduNum(n) },
          answerId: String(n),
          options: shuffle(nums).map((num) => ({
            id: String(num),
            ur: toUrduNum(num),
            en: String(num),
          })),
        });
      });
    }

    if (gameId === "body") {
      const pool = classIndex() === 0 ? BODY.slice(0, 6) : BODY;
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((part) => {
        qs.push(
          makeChoiceQuestion({
            promptUr: "یہ جسم کا کون سا حصہ ہے؟",
            promptEn: "Which body part is this?",
            visual: { type: "emoji", value: part.emoji },
            answer: part,
            pool,
          })
        );
      });
    }

    if (gameId === "count") {
      const max = maxCount();
      const emoji = ["🥭", "⭐", "🎈", "🐐", "🌸"][Math.floor(Math.random() * 5)];
      const numbers = uniqueItems(
        Array.from({ length: max }, (_, i) => ({ id: i + 1 })),
        Math.min(rounds, max)
      ).map((x) => x.id);
      numbers.forEach((n) => {
        const nums = [n];
        const used = new Set([n]);
        while (nums.length < optionCount()) {
          const x = 1 + Math.floor(Math.random() * max);
          if (!used.has(x)) {
            used.add(x);
            nums.push(x);
          }
        }
        qs.push({
          promptUr: "کتنے ہیں؟ گن کر بتائیں۔",
          promptEn: "How many are there? Count them.",
          visual: { type: "count", n, emoji },
          answerId: String(n),
          options: shuffle(nums).map((num) => ({
            id: String(num),
            ur: toUrduNum(num),
            en: String(num),
          })),
        });
      });
    }

    if (gameId === "abc") {
      const pool = abcPool();
      uniqueItems(pool, Math.min(rounds, pool.length), "letter").forEach((item) => {
        const askLetter = Math.random() > 0.45;
        if (askLetter) {
          qs.push({
            promptUr: "اس حرف کی تصویر چنیں۔",
            promptEn: "Pick the picture for this letter.",
            visual: { type: "letter", value: item.letter },
            answerId: item.letter,
            options: shuffle([item, ...sampleOthers(pool, item.letter, optionCount() - 1, "letter")]).map((x) => ({
              id: x.letter,
              ur: x.word,
              en: x.word,
              emoji: x.emoji,
            })),
          });
        } else {
          qs.push({
            promptUr: "یہ حرف کون سا ہے؟",
            promptEn: "Which letter is this?",
            visual: { type: "emoji", value: item.emoji },
            answerId: item.letter,
            options: shuffle([item, ...sampleOthers(pool, item.letter, optionCount() - 1, "letter")]).map((x) => ({
              id: x.letter,
              ur: x.letter,
              en: x.letter + " for " + x.word,
            })),
          });
        }
      });
    }

    if (gameId === "urdu") {
      const pool = letterPool();
      uniqueItems(pool, Math.min(rounds, pool.length), "letter").forEach((item) => {
        const showLetter = Math.random() > 0.4;
        if (showLetter) {
          qs.push({
            promptUr: "یہ حرف کس لفظ کا ہے؟",
            promptEn: "Which word starts with this letter?",
            visual: { type: "urdu", value: item.letter, name: item.ur },
            answerId: item.letter,
            options: shuffle([item, ...sampleOthers(pool, item.letter, optionCount() - 1, "letter")]).map((x) => ({
              id: x.letter,
              ur: x.word,
              en: x.ur,
              emoji: x.emoji,
            })),
          });
        } else {
          qs.push({
            promptUr: "تصویر کا پہلا حرف چنیں۔",
            promptEn: "Pick the first letter of this picture.",
            visual: { type: "emoji", value: item.emoji, captionUr: item.word },
            answerId: item.letter,
            options: shuffle([item, ...sampleOthers(pool, item.letter, optionCount() - 1, "letter")]).map((x) => ({
              id: x.letter,
              ur: x.letter,
              en: x.ur,
            })),
          });
        }
      });
    }

    if (gameId === "math") {
      if (classIndex() >= 4) {
        const max = classIndex() >= 6 ? 80 : 40;
        const pairs = [];
        for (let i = 0; i < 24; i++) {
          const a = 10 + Math.floor(Math.random() * max);
          const b = 5 + Math.floor(Math.random() * Math.floor(max / 2));
          pairs.push({ id: a + "+" + b + "-" + i, a, b });
        }
        uniqueItems(pairs, Math.min(currentClass().rounds, pairs.length)).forEach(({ a, b }) => {
          const sum = a + b;
          qs.push({
            promptUr: "جمع کریں۔ کتنے ہوئے؟",
            promptEn: "Add them. How many altogether?",
            visual: { type: "equation", text: `${a} + ${b}` },
            answerId: String(sum),
            options: numberOptions(sum, 6),
          });
        });
      } else {
      const max = classIndex() >= 3 ? 10 : 5;
      const pairs = [];
      for (let a = 1; a <= max; a++) {
        for (let b = 1; b <= max; b++) {
          if (classIndex() < 3 && a + b > 10) continue;
          pairs.push({ id: a + "+" + b, a, b });
        }
      }
      uniqueItems(pairs, Math.min(rounds, pairs.length)).forEach(({ a, b }) => {
        const sum = a + b;
        const opts = new Set([sum]);
        let guard = 0;
        while (opts.size < optionCount() && guard < 20) {
          const delta = Math.floor(Math.random() * 5) - 2;
          opts.add(Math.max(1, sum + (delta === 0 ? 1 : delta)));
          guard += 1;
        }
        qs.push({
          promptUr: "جمع کریں۔ کتنے ہوئے؟",
          promptEn: "Add them. How many altogether?",
          visual: { type: "math", a, b, emoji: "🥭" },
          answerId: String(sum),
          options: shuffle([...opts]).map((num) => ({
            id: String(num),
            ur: toUrduNum(num),
            en: String(num),
          })),
        });
      });
      }
    }

    if (gameId === "moreless") {
      const max = classIndex() >= 3 ? 8 : 5;
      const pairs = [];
      for (let a = 1; a <= max; a++) {
        for (let b = 1; b <= max; b++) {
          if (a !== b) pairs.push({ id: a + "v" + b, a, b });
        }
      }
      uniqueItems(pairs, Math.min(rounds, pairs.length)).forEach(({ a, b }) => {
        const askMore = Math.random() > 0.4;
        const leftWins = askMore ? a > b : a < b;
        qs.push({
          promptUr: askMore ? "کس طرف زیادہ ہیں؟" : "کس طرف کم ہیں؟",
          promptEn: askMore ? "Which side has more?" : "Which side has fewer?",
          visual: { type: "compare", a, b, emoji: "⭐" },
          answerId: leftWins ? "left" : "right",
          ltr: true,
          options: [
            { id: "left", ur: "بائیں", en: "Left" },
            { id: "right", ur: "دائیں", en: "Right" },
          ],
        });
      });
    }

    if (gameId === "subtract") {
      if (classIndex() >= 4) {
        const pairs = [];
        for (let i = 0; i < 24; i++) {
          const a = 20 + Math.floor(Math.random() * (classIndex() >= 6 ? 70 : 40));
          const b = 5 + Math.floor(Math.random() * 18);
          if (b < a) pairs.push({ id: a + "-" + b + "-" + i, a, b });
        }
        uniqueItems(pairs, Math.min(currentClass().rounds, pairs.length)).forEach(({ a, b }) => {
          const diff = a - b;
          qs.push({
            promptUr: "تفریق کریں۔ کتنے بچے؟",
            promptEn: "Subtract. How many are left?",
            visual: { type: "equation", text: `${a} − ${b}` },
            answerId: String(diff),
            options: numberOptions(diff, 6),
          });
        });
      } else {
      const max = 10;
      const pairs = [];
      for (let a = 2; a <= max; a++) {
        for (let b = 1; b < a; b++) pairs.push({ id: a + "-" + b, a, b });
      }
      uniqueItems(pairs, Math.min(rounds, pairs.length)).forEach(({ a, b }) => {
        const diff = a - b;
        const opts = new Set([diff]);
        let guard = 0;
        while (opts.size < optionCount() && guard < 20) {
          const delta = Math.floor(Math.random() * 5) - 2;
          opts.add(Math.max(0, diff + (delta === 0 ? 1 : delta)));
          guard += 1;
        }
        qs.push({
          promptUr: "تفریق کریں۔ کتنے بچے؟",
          promptEn: "Subtract. How many are left?",
          visual: { type: "math", a, b, emoji: "⭐", op: "minus" },
          answerId: String(diff),
          options: shuffle([...opts]).map((num) => ({
            id: String(num),
            ur: toUrduNum(num),
            en: String(num),
          })),
        });
      });
      }
    }

    if (gameId === "place") {
      const pairs = [];
      const useHundreds = classIndex() >= 5;
      for (let i = 0; i < 20; i++) {
        if (useHundreds) {
          const hundreds = 1 + Math.floor(Math.random() * 8);
          const tens = Math.floor(Math.random() * 10);
          const ones = Math.floor(Math.random() * 10);
          pairs.push({ id: `${hundreds}${tens}${ones}-${i}`, n: hundreds * 100 + tens * 10 + ones, hundreds, tens, ones });
        } else {
          const tens = 1 + Math.floor(Math.random() * 9);
          const ones = Math.floor(Math.random() * 10);
          pairs.push({ id: `${tens}${ones}-${i}`, n: tens * 10 + ones, tens, ones });
        }
      }
      uniqueItems(pairs, Math.min(currentClass().rounds, pairs.length)).forEach((item) => {
        const roll = Math.random();
        const askHundreds = useHundreds && roll > 0.66;
        const askTens = !askHundreds && roll > 0.33;
        const answer = askHundreds ? item.hundreds : askTens ? item.tens : item.ones;
        qs.push({
          promptUr: askHundreds
            ? `${toUrduNum(item.n)} میں کتنے سینکڑے ہیں؟`
            : askTens
              ? `${toUrduNum(item.n)} میں کتنی دہائیاں ہیں؟`
              : `${toUrduNum(item.n)} میں کتنی اکائیاں ہیں؟`,
          promptEn: askHundreds
            ? `How many hundreds are in ${item.n}?`
            : askTens
              ? `How many tens are in ${item.n}?`
              : `How many ones are in ${item.n}?`,
          visual: { type: "equation", text: String(item.n) },
          answerId: String(answer),
          options: numberOptions(answer, 3),
        });
      });
    }

    if (gameId === "multiply") {
      const tables = classIndex() >= 6 ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : classIndex() >= 5 ? [2, 3, 4, 5, 6, 10] : [2, 3, 4, 5, 10];
      const pairs = [];
      tables.forEach((a) => {
        for (let b = 1; b <= 10; b++) pairs.push({ id: a + "x" + b, a, b });
      });
      uniqueItems(pairs, Math.min(currentClass().rounds, pairs.length)).forEach(({ a, b }) => {
        const product = a * b;
        qs.push({
          promptUr: "ضرب کریں۔ جواب کیا ہے؟",
          promptEn: "Multiply. What is the answer?",
          visual: { type: "equation", text: `${a} × ${b}` },
          answerId: String(product),
          options: numberOptions(product, 5),
        });
      });
    }

    if (gameId === "divide") {
      const pairs = [];
      const tables = classIndex() >= 6 ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : [2, 3, 4, 5, 10];
      tables.forEach((b) => {
        for (let q = 1; q <= 10; q++) pairs.push({ id: b * q + "/" + b, a: b * q, b, q });
      });
      uniqueItems(pairs, Math.min(currentClass().rounds, pairs.length)).forEach(({ a, b, q }) => {
        qs.push({
          promptUr: "تقسیم کریں۔ جواب کیا ہے؟",
          promptEn: "Divide. What is the answer?",
          visual: { type: "equation", text: `${a} ÷ ${b}` },
          answerId: String(q),
          options: numberOptions(q, 3),
        });
      });
    }

    if (gameId === "fractions") {
      const items = [
        { id: "half", ur: "آدھا", en: "One half", emoji: "🍕", promptUr: "آدھا کس کسر کو کہتے ہیں؟", promptEn: "Which fraction is one half?", answer: "12", options: [{ id: "12", ur: "۱/۲", en: "1/2" }, { id: "13", ur: "۱/۳", en: "1/3" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "34", ur: "۳/۴", en: "3/4" }] },
        { id: "quarter", ur: "چوتھائی", en: "One quarter", emoji: "🥧", promptUr: "چوتھائی کس کسر کو کہتے ہیں؟", promptEn: "Which fraction is one quarter?", answer: "14", options: [{ id: "14", ur: "۱/۴", en: "1/4" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "13", ur: "۱/۳", en: "1/3" }, { id: "23", ur: "۲/۳", en: "2/3" }] },
        { id: "twothird", ur: "دو تہائی", en: "Two thirds", emoji: "🍰", promptUr: "دو تہائی کون سی کسر ہے؟", promptEn: "Which fraction is two thirds?", answer: "23", options: [{ id: "23", ur: "۲/۳", en: "2/3" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "34", ur: "۳/۴", en: "3/4" }] },
        { id: "threeq", ur: "تین چوتھائی", en: "Three quarters", emoji: "🍫", promptUr: "تین چوتھائی کون سی کسر ہے؟", promptEn: "Which fraction is three quarters?", answer: "34", options: [{ id: "34", ur: "۳/۴", en: "3/4" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { id: "bigger", ur: "بڑی کسر", en: "Larger fraction", emoji: "⚖️", promptUr: "کون سی کسر بڑی ہے؟", promptEn: "Which fraction is larger?", answer: "12", options: [{ id: "12", ur: "۱/۲", en: "1/2" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "18", ur: "۱/۸", en: "1/8" }, { id: "16", ur: "۱/۶", en: "1/6" }] },
        { id: "equal", ur: "برابر حصے", en: "Equal parts", emoji: "🍎", promptUr: "کسر میں نیچے والا عدد کیا بتاتا ہے؟", promptEn: "What does the bottom number of a fraction show?", answer: "parts", options: [{ id: "parts", ur: "کل برابر حصے", en: "The total equal parts" }, { id: "taken", ur: "صرف لیے گئے حصے", en: "Only the parts taken" }, { id: "color", ur: "رنگ", en: "The colour" }, { id: "name", ur: "نام", en: "The name" }] },
        { id: "one", ur: "پوری چیز", en: "One whole", emoji: "🌕", promptUr: "۴/۴ کس کے برابر ہے؟", promptEn: "4/4 is equal to what?", answer: "whole", options: [{ id: "whole", ur: "ایک پوری چیز", en: "One whole" }, { id: "half", ur: "آدھا", en: "One half" }, { id: "zero", ur: "صفر", en: "Zero" }, { id: "two", ur: "دو", en: "Two" }] },
        { id: "third", ur: "تہائی", en: "One third", emoji: "🍊", promptUr: "تہائی کون سی کسر ہے؟", promptEn: "Which fraction is one third?", answer: "13", options: [{ id: "13", ur: "۱/۳", en: "1/3" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "23", ur: "۲/۳", en: "2/3" }] },
        { id: "num", ur: "اوپر والا عدد", en: "Top number", emoji: "🔢", promptUr: "کسر میں اوپر والا عدد کیا بتاتا ہے؟", promptEn: "What does the top number of a fraction show?", answer: "taken", options: [{ id: "taken", ur: "لیے گئے حصے", en: "The parts taken" }, { id: "parts", ur: "کل برابر حصے", en: "The total equal parts" }, { id: "color", ur: "رنگ", en: "The colour" }, { id: "name", ur: "نام", en: "The name" }] },
        { id: "twofour", ur: "دو چوتھائی", en: "Two quarters", emoji: "🍕", promptUr: "۲/۴ کس کے برابر ہے؟", promptEn: "2/4 is equal to what?", answer: "12", options: [{ id: "12", ur: "۱/۲", en: "1/2" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "34", ur: "۳/۴", en: "3/4" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { id: "smaller", ur: "چھوٹی کسر", en: "Smaller fraction", emoji: "⚖️", promptUr: "کون سی کسر چھوٹی ہے؟", promptEn: "Which fraction is smaller?", answer: "18", options: [{ id: "18", ur: "۱/۸", en: "1/8" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { id: "threewhole", ur: "تین تہائی", en: "Three thirds", emoji: "🌕", promptUr: "۳/۳ کس کے برابر ہے؟", promptEn: "3/3 is equal to what?", answer: "whole", options: [{ id: "whole", ur: "ایک پوری چیز", en: "One whole" }, { id: "half", ur: "آدھا", en: "One half" }, { id: "zero", ur: "صفر", en: "Zero" }, { id: "two", ur: "دو", en: "Two" }] },
        { id: "eighth", ur: "آٹھواں", en: "One eighth", emoji: "🍫", promptUr: "آٹھواں حصہ کون سی کسر ہے؟", promptEn: "Which fraction is one eighth?", answer: "18", options: [{ id: "18", ur: "۱/۸", en: "1/8" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "16", ur: "۱/۶", en: "1/6" }] },
      ];
      uniqueItems(items, Math.min(currentClass().rounds, items.length)).forEach((item) => {
        qs.push({
          promptUr: item.promptUr,
          promptEn: item.promptEn,
          visual: { type: "emoji", value: item.emoji },
          answerId: item.answer,
          options: shuffle(item.options),
        });
      });
    }

    if (gameId === "decimals") {
      const items = [
        { promptUr: "۰.۵ کس کے برابر ہے؟", promptEn: "0.5 is equal to what?", answer: "half", options: [{ id: "half", ur: "آدھا", en: "One half" }, { id: "quarter", ur: "چوتھائی", en: "One quarter" }, { id: "two", ur: "دو", en: "Two" }, { id: "ten", ur: "دس", en: "Ten" }] },
        { promptUr: "۰.۲۵ کس کسر کے برابر ہے؟", promptEn: "0.25 is equal to which fraction?", answer: "14", options: [{ id: "14", ur: "۱/۴", en: "1/4" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "34", ur: "۳/۴", en: "3/4" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { promptUr: "۱.۵ میں کتنے پورے ہیں؟", promptEn: "How many wholes are in 1.5?", answer: "1", options: [{ id: "1", ur: "۱", en: "1" }, { id: "5", ur: "۵", en: "5" }, { id: "15", ur: "۱۵", en: "15" }, { id: "0", ur: "۰", en: "0" }] },
        { promptUr: "۰.۱ کس کے برابر ہے؟", promptEn: "0.1 is equal to what?", answer: "tenth", options: [{ id: "tenth", ur: "ایک دہائی حصہ", en: "One tenth" }, { id: "half", ur: "آدھا", en: "One half" }, { id: "one", ur: "ایک پورا", en: "One whole" }, { id: "ten", ur: "دس", en: "Ten" }] },
        { promptUr: "کون سا عدد بڑا ہے؟", promptEn: "Which number is greater?", answer: "08", options: [{ id: "08", ur: "۰.۸", en: "0.8" }, { id: "03", ur: "۰.۳", en: "0.3" }, { id: "01", ur: "۰.۱", en: "0.1" }, { id: "02", ur: "۰.۲", en: "0.2" }] },
        { promptUr: "۲.۰ کس کے برابر ہے؟", promptEn: "2.0 is equal to what?", answer: "2", options: [{ id: "2", ur: "۲", en: "2" }, { id: "20", ur: "۲۰", en: "20" }, { id: "02", ur: "۰.۲", en: "0.2" }, { id: "12", ur: "۱/۲", en: "1/2" }] },
        { promptUr: "۰.۷۵ کس کسر کے برابر ہے؟", promptEn: "0.75 is equal to which fraction?", answer: "34", options: [{ id: "34", ur: "۳/۴", en: "3/4" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { promptUr: "اعشاریہ کے بعد پہلا ہندسہ کیا بتاتا ہے؟", promptEn: "What does the first digit after the decimal point show?", answer: "tenth", options: [{ id: "tenth", ur: "دسواں حصہ", en: "Tenths" }, { id: "hundred", ur: "صرف سینکڑہ", en: "Only hundreds" }, { id: "ten", ur: "صرف دہائی", en: "Only tens" }, { id: "one", ur: "صرف اکائی", en: "Only ones" }] },
        { promptUr: "۰.۵ + ۰.۵ کتنا ہے؟", promptEn: "What is 0.5 + 0.5?", answer: "1", options: [{ id: "1", ur: "۱", en: "1" }, { id: "05", ur: "۰.۵", en: "0.5" }, { id: "10", ur: "۱۰", en: "10" }, { id: "0", ur: "۰", en: "0" }] },
        { promptUr: "کون سا عدد چھوٹا ہے؟", promptEn: "Which number is smaller?", answer: "02", options: [{ id: "02", ur: "۰.۲", en: "0.2" }, { id: "09", ur: "۰.۹", en: "0.9" }, { id: "07", ur: "۰.۷", en: "0.7" }, { id: "05", ur: "۰.۵", en: "0.5" }] },
        { promptUr: "۳.۰ کس کے برابر ہے؟", promptEn: "3.0 is equal to what?", answer: "3", options: [{ id: "3", ur: "۳", en: "3" }, { id: "30", ur: "۳۰", en: "30" }, { id: "03", ur: "۰.۳", en: "0.3" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { promptUr: "۰.۴ کس کسر کے برابر ہے؟", promptEn: "0.4 is equal to which fraction?", answer: "25", options: [{ id: "25", ur: "۲/۵", en: "2/5" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "34", ur: "۳/۴", en: "3/4" }] },
      ];
      uniqueItems(items.map((item, i) => ({ ...item, id: "d" + i })), Math.min(currentClass().rounds, items.length)).forEach((item) => {
        qs.push({
          promptUr: item.promptUr,
          promptEn: item.promptEn,
          visual: { type: "emoji", value: "🔢" },
          answerId: item.answer,
          options: shuffle(item.options),
        });
      });
    }

    if (gameId === "percent") {
      const items = [
        { promptUr: "۵۰٪ کس کے برابر ہے؟", promptEn: "50% is equal to what?", answer: "half", options: [{ id: "half", ur: "آدھا", en: "One half" }, { id: "quarter", ur: "چوتھائی", en: "One quarter" }, { id: "full", ur: "پورا", en: "The whole" }, { id: "tenth", ur: "دسواں", en: "One tenth" }] },
        { promptUr: "۱۰۰٪ کس کے برابر ہے؟", promptEn: "100% is equal to what?", answer: "full", options: [{ id: "full", ur: "پوری چیز", en: "The whole" }, { id: "half", ur: "آدھا", en: "One half" }, { id: "zero", ur: "صفر", en: "Zero" }, { id: "quarter", ur: "چوتھائی", en: "One quarter" }] },
        { promptUr: "۲۵٪ کس کسر کے برابر ہے؟", promptEn: "25% is equal to which fraction?", answer: "14", options: [{ id: "14", ur: "۱/۴", en: "1/4" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "34", ur: "۳/۴", en: "3/4" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { promptUr: "۱۰۰ کا ۵۰٪ کتنا ہے؟", promptEn: "What is 50% of 100?", answer: "50", options: [{ id: "50", ur: "۵۰", en: "50" }, { id: "25", ur: "۲۵", en: "25" }, { id: "100", ur: "۱۰۰", en: "100" }, { id: "10", ur: "۱۰", en: "10" }] },
        { promptUr: "۸۰ کا ۲۵٪ کتنا ہے؟", promptEn: "What is 25% of 80?", answer: "20", options: [{ id: "20", ur: "۲۰", en: "20" }, { id: "25", ur: "۲۵", en: "25" }, { id: "40", ur: "۴۰", en: "40" }, { id: "10", ur: "۱۰", en: "10" }] },
        { promptUr: "۱۰٪ کا مطلب کیا ہے؟", promptEn: "What does 10% mean?", answer: "tenth", options: [{ id: "tenth", ur: "سو میں سے دس", en: "10 out of 100" }, { id: "half", ur: "آدھا", en: "Half" }, { id: "full", ur: "پورا", en: "The whole" }, { id: "one", ur: "صرف ایک", en: "Only one" }] },
        { promptUr: "۲۰ کا ۱۰٪ کتنا ہے؟", promptEn: "What is 10% of 20?", answer: "2", options: [{ id: "2", ur: "۲", en: "2" }, { id: "10", ur: "۱۰", en: "10" }, { id: "20", ur: "۲۰", en: "20" }, { id: "5", ur: "۵", en: "5" }] },
        { promptUr: "۷۵٪ کس کسر کے برابر ہے؟", promptEn: "75% is equal to which fraction?", answer: "34", options: [{ id: "34", ur: "۳/۴", en: "3/4" }, { id: "14", ur: "۱/۴", en: "1/4" }, { id: "12", ur: "۱/۲", en: "1/2" }, { id: "13", ur: "۱/۳", en: "1/3" }] },
        { promptUr: "۵۰ کا ۱۰٪ کتنا ہے؟", promptEn: "What is 10% of 50?", answer: "5", options: [{ id: "5", ur: "۵", en: "5" }, { id: "10", ur: "۱۰", en: "10" }, { id: "50", ur: "۵۰", en: "50" }, { id: "15", ur: "۱۵", en: "15" }] },
        { promptUr: "۲۰۰ کا ۵۰٪ کتنا ہے؟", promptEn: "What is 50% of 200?", answer: "100", options: [{ id: "100", ur: "۱۰۰", en: "100" }, { id: "50", ur: "۵۰", en: "50" }, { id: "200", ur: "۲۰۰", en: "200" }, { id: "25", ur: "۲۵", en: "25" }] },
        { promptUr: "۲۰٪ کس کے برابر ہے؟", promptEn: "What does 20% mean?", answer: "fifth", options: [{ id: "fifth", ur: "سو میں سے بیس", en: "20 out of 100" }, { id: "half", ur: "آدھا", en: "Half" }, { id: "full", ur: "پورا", en: "The whole" }, { id: "one", ur: "صرف ایک", en: "Only one" }] },
        { promptUr: "۴۰ کا ۲۵٪ کتنا ہے؟", promptEn: "What is 25% of 40?", answer: "10", options: [{ id: "10", ur: "۱۰", en: "10" }, { id: "25", ur: "۲۵", en: "25" }, { id: "40", ur: "۴۰", en: "40" }, { id: "20", ur: "۲۰", en: "20" }] },
      ];
      uniqueItems(items.map((item, i) => ({ ...item, id: "p" + i })), Math.min(currentClass().rounds, items.length)).forEach((item) => {
        qs.push({
          promptUr: item.promptUr,
          promptEn: item.promptEn,
          visual: { type: "emoji", value: "%" },
          answerId: item.answer,
          options: shuffle(item.options),
        });
      });
    }

    if (gameId === "factors") {
      const items = [
        { promptUr: "۱۲ کا عاد کون سا ہے؟", promptEn: "Which number is a factor of 12?", answer: "3", options: [{ id: "3", ur: "۳", en: "3" }, { id: "5", ur: "۵", en: "5" }, { id: "7", ur: "۷", en: "7" }, { id: "8", ur: "۸", en: "8" }] },
        { promptUr: "۵ کا اضعاف کون سا ہے؟", promptEn: "Which number is a multiple of 5?", answer: "20", options: [{ id: "20", ur: "۲۰", en: "20" }, { id: "12", ur: "۱۲", en: "12" }, { id: "18", ur: "۱۸", en: "18" }, { id: "22", ur: "۲۲", en: "22" }] },
        { promptUr: "۹ کا عاد کون سا ہے؟", promptEn: "Which number is a factor of 9?", answer: "3", options: [{ id: "3", ur: "۳", en: "3" }, { id: "2", ur: "۲", en: "2" }, { id: "4", ur: "۴", en: "4" }, { id: "5", ur: "۵", en: "5" }] },
        { promptUr: "۲، ۴، ۶، ۸ کس کے اضعاف ہیں؟", promptEn: "2, 4, 6, 8 are multiples of which number?", answer: "2", options: [{ id: "2", ur: "۲", en: "2" }, { id: "3", ur: "۳", en: "3" }, { id: "5", ur: "۵", en: "5" }, { id: "7", ur: "۷", en: "7" }] },
        { promptUr: "۱۵ کے عاد کون سے ہیں؟", promptEn: "Which pair are both factors of 15?", answer: "35", options: [{ id: "35", ur: "۳ اور ۵", en: "3 and 5" }, { id: "24", ur: "۲ اور ۴", en: "2 and 4" }, { id: "78", ur: "۷ اور ۸", en: "7 and 8" }, { id: "49", ur: "۴ اور ۹", en: "4 and 9" }] },
        { promptUr: "۱۰ کا سب سے چھوٹا عاد کون سا ہے؟", promptEn: "What is the smallest factor of 10?", answer: "1", options: [{ id: "1", ur: "۱", en: "1" }, { id: "2", ur: "۲", en: "2" }, { id: "5", ur: "۵", en: "5" }, { id: "10", ur: "۱۰", en: "10" }] },
        { promptUr: "۷ کا اضعاف کون سا ہے؟", promptEn: "Which number is a multiple of 7?", answer: "21", options: [{ id: "21", ur: "۲۱", en: "21" }, { id: "16", ur: "۱۶", en: "16" }, { id: "18", ur: "۱۸", en: "18" }, { id: "20", ur: "۲۰", en: "20" }] },
        { promptUr: "ہر عدد کا ایک عاد کون سا ہوتا ہے؟", promptEn: "Which number is a factor of every whole number?", answer: "1", options: [{ id: "1", ur: "۱", en: "1" }, { id: "0", ur: "۰", en: "0" }, { id: "2", ur: "۲", en: "2" }, { id: "10", ur: "۱۰", en: "10" }] },
        { promptUr: "۸ کا عاد کون سا ہے؟", promptEn: "Which number is a factor of 8?", answer: "4", options: [{ id: "4", ur: "۴", en: "4" }, { id: "3", ur: "۳", en: "3" }, { id: "5", ur: "۵", en: "5" }, { id: "6", ur: "۶", en: "6" }] },
        { promptUr: "۳ کا اضعاف کون سا ہے؟", promptEn: "Which number is a multiple of 3?", answer: "12", options: [{ id: "12", ur: "۱۲", en: "12" }, { id: "10", ur: "۱۰", en: "10" }, { id: "14", ur: "۱۴", en: "14" }, { id: "16", ur: "۱۶", en: "16" }] },
        { promptUr: "کون سا عدد جفت ہے؟", promptEn: "Which number is even?", answer: "18", options: [{ id: "18", ur: "۱۸", en: "18" }, { id: "15", ur: "۱۵", en: "15" }, { id: "21", ur: "۲۱", en: "21" }, { id: "27", ur: "۲۷", en: "27" }] },
        { promptUr: "۱۶ کے عاد کون سے ہیں؟", promptEn: "Which pair are both factors of 16?", answer: "28", options: [{ id: "28", ur: "۲ اور ۸", en: "2 and 8" }, { id: "35", ur: "۳ اور ۵", en: "3 and 5" }, { id: "79", ur: "۷ اور ۹", en: "7 and 9" }, { id: "56", ur: "۵ اور ۶", en: "5 and 6" }] },
      ];
      uniqueItems(items.map((item, i) => ({ ...item, id: "f" + i })), Math.min(currentClass().rounds, items.length)).forEach((item) => {
        qs.push({
          promptUr: item.promptUr,
          promptEn: item.promptEn,
          visual: { type: "emoji", value: "🔢" },
          answerId: item.answer,
          options: shuffle(item.options),
        });
      });
    }

    if (gameId === "evenodd") {
      const max = classIndex() >= 6 ? 200 : classIndex() >= 5 ? 99 : 50;
      const nums = [];
      for (let n = 2; n <= max; n++) nums.push({ id: "n" + n, n });
      uniqueItems(nums, Math.min(currentClass().rounds, nums.length)).forEach(({ n }) => {
        const even = n % 2 === 0;
        qs.push({
          promptUr: `${toUrduNum(n)} جفت ہے یا طاق؟`,
          promptEn: `Is ${n} even or odd?`,
          visual: { type: "equation", text: String(n) },
          answerId: even ? "even" : "odd",
          options: shuffle([
            { id: "even", ur: "جفت", en: "Even" },
            { id: "odd", ur: "طاق", en: "Odd" },
            { id: "both", ur: "دونوں", en: "Both" },
            { id: "none", ur: "کوئی نہیں", en: "Neither" },
          ]),
        });
      });
    }

    if (gameId === "pakistan") {
      shuffle(PAKISTAN)
        .slice(0, Math.min(rounds, PAKISTAN.length))
        .forEach((item) => {
          qs.push({
            promptUr: item.promptUr,
            promptEn: item.promptEn,
            visual: item.visual === "flag" ? { type: "flag" } : { type: "emoji", value: item.visualEmoji },
            answerId: item.answer,
            options: shuffle(item.options).slice(0, optionCount()),
          });
          const last = qs[qs.length - 1];
          if (!last.options.some((o) => o.id === item.answer)) {
            last.options[0] = item.options.find((o) => o.id === item.answer);
            last.options = shuffle(last.options);
          }
        });
    }

    if (gameId === "words") {
      uniqueItems(WORDS, Math.min(rounds, WORDS.length), "ur").forEach((item) => {
        qs.push({
          promptUr: "تصویر کا لفظ چنیں۔",
          promptEn: "Pick the word for this picture.",
          visual: { type: "emoji", value: item.emoji },
          answerId: item.ur,
          options: shuffle([item, ...sampleOthers(WORDS, item.ur, optionCount() - 1, "ur")]).map((x) => ({
            id: x.ur,
            ur: x.ur,
            en: x.en,
          })),
        });
      });
    }

    if (gameId === "islam") {
      shuffle(islamForClass())
        .slice(0, Math.min(rounds, islamForClass().length))
        .forEach((item) => {
          const options = shuffle(item.options).slice(0, optionCount());
          if (!options.some((o) => o.id === item.answer)) {
            options[0] = item.options.find((o) => o.id === item.answer);
          }
          qs.push({
            promptUr: item.promptUr,
            promptEn: item.promptEn,
            visual: { type: "emoji", value: item.emoji },
            answerId: item.answer,
            options: shuffle(options),
          });
        });
    }

    if (gameId === "stories" || gameId === "poems") {
      const pool = gameId === "stories" ? storiesForClass() : poemsForClass();
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((item) => {
        const options = shuffle(item.quiz.options).slice(0, optionCount());
        if (!options.some((o) => o.id === item.quiz.answer)) {
          options[0] = item.quiz.options.find((o) => o.id === item.quiz.answer);
        }
        qs.push({
          promptUr: item.quiz.promptUr,
          promptEn: item.quiz.promptEn,
          visual: { type: "emoji", value: item.emoji },
          answerId: item.quiz.answer,
          options: shuffle(options),
        });
      });
    }

    if (gameId === "roza") {
      const pool = ROZA.filter((d) => d.min <= classIndex());
      uniqueItems(pool, Math.min(currentClass().rounds, pool.length)).forEach((dua) => {
        qs.push({
          promptUr: "یہ دعا کب پڑھتے ہیں؟",
          promptEn: "When do we say this dua?",
          visual: { type: "arabic", value: dua.arabic, captionUr: dua.ur, captionEn: dua.en },
          answerId: dua.id,
          options: shuffle(pool).map((x) => ({
            id: x.id,
            ur: x.occasionUr,
            en: x.occasionEn,
            emoji: x.emoji,
          })),
        });
      });
    }

    if (gameId === "wudu") {
      const pool = WUDU.filter((d) => d.min <= classIndex());
      uniqueItems(pool, Math.min(currentClass().rounds, pool.length)).forEach((item) => {
        const askName = Math.random() > 0.45;
        if (askName) {
          qs.push({
            promptUr: "وضو کا یہ کون سا حصہ ہے؟",
            promptEn: "Which step of Wudu is this?",
            visual: { type: "arabic", value: item.arabic, captionUr: item.ur, captionEn: item.en },
            answerId: item.id,
            options: shuffle([item, ...sampleOthers(pool, item.id, optionCount() - 1)]).map((x) => ({
              id: x.id,
              ur: x.occasionUr,
              en: x.occasionEn,
              emoji: x.emoji,
            })),
          });
        } else {
          qs.push({
            promptUr: `${item.occasionUr} کے بارے میں درست بات چنیں۔`,
            promptEn: `Choose the correct fact about ${item.occasionEn}.`,
            visual: { type: "emoji", value: item.emoji },
            answerId: item.id,
            options: shuffle([item, ...sampleOthers(pool, item.id, optionCount() - 1)]).map((x) => ({
              id: x.id,
              ur: x.meaningUr,
              en: x.meaningEn,
            })),
          });
        }
      });
    }

    if (gameId === "namaz") {
      const pool = NAMAZ.filter((d) => d.min <= classIndex());
      uniqueItems(pool, Math.min(currentClass().rounds, pool.length)).forEach((item) => {
        const askName = Math.random() > 0.45;
        if (askName) {
          qs.push({
            promptUr: "یہ نماز کا کون سا حصہ یا وقت ہے؟",
            promptEn: "Which part or prayer is this?",
            visual: { type: "arabic", value: item.arabic, captionUr: item.ur, captionEn: item.en },
            answerId: item.id,
            options: shuffle([item, ...sampleOthers(pool, item.id, optionCount() - 1)]).map((x) => ({
              id: x.id,
              ur: x.occasionUr,
              en: x.occasionEn,
              emoji: x.emoji,
            })),
          });
        } else {
          qs.push({
            promptUr: `${item.occasionUr} کے بارے میں درست بات چنیں۔`,
            promptEn: `Choose the correct fact about ${item.occasionEn}.`,
            visual: { type: "emoji", value: item.emoji },
            answerId: item.id,
            options: shuffle([item, ...sampleOthers(pool, item.id, optionCount() - 1)]).map((x) => ({
              id: x.id,
              ur: x.meaningUr,
              en: x.meaningEn,
            })),
          });
        }
      });
    }

    if (gameId === "dua") {
      const pool = duasForClass();
      uniqueItems(pool, Math.min(rounds, pool.length)).forEach((dua) => {
        const askOccasion = Math.random() > 0.45;
        if (askOccasion) {
          qs.push({
            promptUr: "یہ دعا کب پڑھتے ہیں؟",
            promptEn: "When do we say this dua?",
            visual: { type: "arabic", value: dua.arabic, captionUr: dua.ur, captionEn: dua.en },
            answerId: dua.id,
            options: shuffle([dua, ...sampleOthers(pool, dua.id, optionCount() - 1)]).map((x) => ({
              id: x.id,
              ur: x.occasionUr,
              en: x.occasionEn,
              emoji: x.emoji,
            })),
          });
        } else {
          qs.push({
            promptUr: `${dua.occasionUr} کیا پڑھتے ہیں؟`,
            promptEn: `What do we say ${dua.whenEn || dua.occasionEn.toLowerCase()}?`,
            visual: { type: "emoji", value: dua.emoji },
            answerId: dua.id,
            options: shuffle([dua, ...sampleOthers(pool, dua.id, optionCount() - 1)]).map((x) => ({
              id: x.id,
              ur: x.ur,
              en: x.en,
            })),
          });
        }
      });
    }

    return qs;
  }

  function toUrduNum(n) {
    return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  }

  function renderVisual(visual) {
    if (!visual) return "";
    if (visual.type === "color") return `<div class="color-blob" style="background:${visual.hex}"></div>`;
    if (visual.type === "shape") return shapeSvg(visual.id);
    if (visual.type === "emoji") {
      return `<div><div class="big-emoji">${visual.value}</div>${
        visual.captionUr ? `<div class="q-ur">${visual.captionUr}</div>` : ""
      }${visual.captionEn ? `<div class="q-en">${visual.captionEn}</div>` : ""}</div>`;
    }
    if (visual.type === "letter") return `<div class="big-letter">${visual.value}</div>`;
    if (visual.type === "word") {
      return `<div class="big-word"><div class="q-ur">${visual.ur}</div><div class="q-en">${visual.en}</div></div>`;
    }
    if (visual.type === "equation") {
      return `<div class="equation-board">${visual.text}</div>`;
    }
    if (visual.type === "urdu") {
      return `<div><div class="big-letter ur">${visual.value}</div><div class="q-ur">${visual.name}</div></div>`;
    }
    if (visual.type === "flag") return FLAG_SVG;
    if (visual.type === "arabic") {
      return `<div class="arabic-box">
        <div class="arabic-text" dir="rtl">${visual.value}</div>
        <div class="q-ur">${visual.captionUr || ""}</div>
        <div class="q-en">${visual.captionEn || ""}</div>
      </div>`;
    }
    if (visual.type === "count") {
      const size = visual.n > 12 ? "font-size:1.6rem" : "";
      return `<div class="count-row" style="${size}">${Array.from({ length: visual.n }, () => `<span>${visual.emoji}</span>`).join("")}</div>`;
    }
    if (visual.type === "math") {
      const left = Array.from({ length: visual.a }, () => `<span>${visual.emoji}</span>`).join("");
      const right = Array.from({ length: visual.b }, () => `<span>${visual.emoji}</span>`).join("");
      const op = visual.op === "minus" ? "➖" : "➕";
      return `<div class="math-board">
        <div class="math-group">${left}</div>
        <span class="math-op">${op}</span>
        <div class="math-group">${right}</div>
        <span class="math-op">🟰</span>
        <span class="math-op">❓</span>
      </div>`;
    }
    if (visual.type === "passage") {
      return `<div class="passage-box">
        <h4>${visual.titleUr || ""}</h4>
        <div class="p-ur">${visual.ur || ""}</div>
        <div class="p-en">${visual.en || ""}</div>
        <div class="q-en">${visual.titleEn || ""}</div>
      </div>`;
    }
    if (visual.type === "bars") {
      const max = Math.max(...visual.items.map((item) => item.n), 1);
      return `<div class="bar-chart">${visual.items
        .map(
          (item) => `<div class="bar-col">
            <b>${item.n}</b>
            <div class="bar" style="height:${Math.round((item.n / max) * 110)}px"></div>
            <span>${item.label}</span>
          </div>`
        )
        .join("")}</div>`;
    }
    if (visual.type === "line") {
      const max = Math.max(...visual.items.map((item) => item.n), 1);
      const points = visual.items
        .map((item, i) => {
          const x = 30 + i * 70;
          const y = 130 - Math.round((item.n / max) * 100);
          return `${x},${y}`;
        })
        .join(" ");
      const labels = visual.items
        .map((item, i) => `<text x="${30 + i * 70}" y="150" text-anchor="middle" font-size="12">${item.label}</text>`)
        .join("");
      return `<div class="line-chart"><svg viewBox="0 0 340 160" role="img">
        <polyline fill="none" stroke="#1f8a4c" stroke-width="4" points="${points}"></polyline>
        ${visual.items
          .map((item, i) => {
            const x = 30 + i * 70;
            const y = 130 - Math.round((item.n / max) * 100);
            return `<circle cx="${x}" cy="${y}" r="5" fill="#f0b429"></circle>`;
          })
          .join("")}
        ${labels}
      </svg></div>`;
    }
    if (visual.type === "pie") {
      const total = visual.items.reduce((sum, item) => sum + item.n, 0) || 1;
      let cursor = 0;
      const stops = visual.items
        .map((item) => {
          const start = cursor;
          cursor += (item.n / total) * 100;
          return `${item.color} ${start}% ${cursor}%`;
        })
        .join(", ");
      return `<div class="pie-chart pie-wrap">
        <div class="pie" style="background:conic-gradient(${stops})"></div>
        <div class="pie-legend">${visual.items
          .map((item) => `<span><i style="background:${item.color}"></i>${item.label} ${item.n}%</span>`)
          .join("")}</div>
      </div>`;
    }
    if (visual.type === "compare") {
      const left = Array.from({ length: visual.a }, () => `<span>${visual.emoji}</span>`).join("");
      const right = Array.from({ length: visual.b }, () => `<span>${visual.emoji}</span>`).join("");
      return `<div class="compare-board">
        <div class="compare-side"><div class="q-ur">بائیں</div><div class="q-en">Left</div><div class="math-group">${left}</div></div>
        <div class="compare-side"><div class="q-ur">دائیں</div><div class="q-en">Right</div><div class="math-group">${right}</div></div>
      </div>`;
    }
    return "";
  }

  function renderOptions(q) {
    return `<div class="options${q.ltr ? " options-ltr" : ""}">${q.options
      .map((opt) => {
        const swatch = opt.hex ? `<span class="swatch" style="background:${opt.hex}"></span>` : "";
        const emoji = opt.emoji ? `<span class="o-emoji">${opt.emoji}</span>` : "";
        const same = !opt.en || opt.en === opt.ur;
        return `<button class="opt ${opt.hex ? "color-opt" : ""}" type="button" data-id="${escapeHtml(opt.id)}">
          ${swatch}${emoji}
          <span class="o-ur">${escapeHtml(opt.ur)}</span>
          <span class="o-en${same ? " o-en-same" : ""}">${escapeHtml(opt.en || opt.ur)}</span>
        </button>`;
      })
      .join("")}</div>`;
  }

  function startGame(gameId) {
    const game = findGame(gameId);
    if (!game) return;
    setUrduMode(game);
    if (gameId === "match") {
      startTopicLesson(game);
      return;
    }
    if (gameId === "dua") {
      startDuaLearn(game);
      return;
    }
    if (gameId === "roza") {
      startCardLearn(game, ROZA.filter((d) => d.min <= classIndex()), "roza", "روزے کی دعائیں", "Roza Duas");
      return;
    }
    if (gameId === "namaz") {
      startCardLearn(game, NAMAZ.filter((d) => d.min <= classIndex()), "namaz", "نماز سیکھیں", "Learn Namaz");
      return;
    }
    if (gameId === "wudu") {
      startCardLearn(game, WUDU.filter((d) => d.min <= classIndex()), "wudu", "وضو سیکھیں", "Learn Wudu");
      return;
    }
    if (gameId === "stories") {
      startStoryLearn(game);
      return;
    }
    if (gameId === "poems") {
      startPoemLearn(game);
      return;
    }
    startTopicLesson(game);
  }

  function teachClassIndex(game) {
    if (game?.cls === "class5") return 7;
    if (game?.cls === "class2") return 4;
    return classIndex();
  }

  function speakTeach(urText, enText) {
    if (session?.teachLang === "ur") speak(urText || enText, enText);
    else speak(enText || urText, enText || urText);
  }

  function startTopicLesson(game, teachLang) {
    const pack = window.NanheTeach
      ? window.NanheTeach.sessionFor(game, teachClassIndex(game))
      : { titleEn: game.en, titleUr: game.ur, steps: [] };
    session = {
      game,
      learn: true,
      learnKind: "topic",
      teachLang: teachLang || null,
      teachPack: pack,
      step: 0,
      fromAdmission: isAdmissionGame(game.id),
      questions: { length: pack.steps.length },
      index: 0,
      score: 0,
    };
    $("game-title").textContent = isUrduModule(game) ? game.ur : game.en;
    show("game");
    setUrduMode(game);
    if (!session.teachLang) renderTeachLang();
    else renderTeachStep(0);
  }

  function renderTeachLang() {
    const game = session.game;
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = "Choose language";
    $("game-stage").innerHTML = `
      <div class="teach-lang">
        <div class="teach-emoji">${game.emoji || "📘"}</div>
        <h3>Choose the lesson language</h3>
        <p>Learn this topic in detail, then take the quiz.</p>
        <button class="btn btn-leaf btn-xl" id="btn-teach-en" type="button">English</button>
        <button class="btn btn-sun btn-xl" id="btn-teach-ur" type="button"><span class="teach-ur-label">اردو</span></button>
      </div>
    `;
    session.listenUr = "سبق کی زبان چنیں۔ اردو یا انگریزی۔";
    session.listenEn = "Choose the lesson language. English or Urdu.";
    speakPair(session.listenUr, session.listenEn);
    $("btn-teach-en").addEventListener("click", () => {
      session.teachLang = "en";
      renderTeachStep(0);
    });
    $("btn-teach-ur").addEventListener("click", () => {
      session.teachLang = "ur";
      renderTeachStep(0);
    });
  }

  function renderTeachStep(index) {
    const pack = session.teachPack || { steps: [] };
    const steps = pack.steps || [];
    const total = Math.max(1, steps.length);
    const i = Math.max(0, Math.min(index, total - 1));
    session.step = i;
    const item = steps[i] || {
      emoji: session.game.emoji || "📘",
      headingEn: session.game.en,
      headingUr: session.game.ur,
      bodyEn: "Read this topic, then start the quiz.",
      bodyUr: "یہ موضوع پڑھیں، پھر کوئز شروع کریں۔",
      exampleEn: "",
      exampleUr: "",
    };
    const ur = session.teachLang === "ur";
    const last = i >= total - 1;
    $("progress-bar").style.width = `${((i + 1) / total) * 100}%`;
    $("progress-label").textContent = ur ? `سبق ${i + 1} / ${total}` : `Lesson ${i + 1} / ${total}`;
    $("game-stage").innerHTML = `
      <article class="teach-step ${ur ? "teach-ur" : ""}">
        <div class="teach-kicker">${ur ? "تفصیلی سبق" : "Detailed lesson"}</div>
        <div class="teach-emoji">${item.emoji}</div>
        <h3>${ur ? item.headingUr : item.headingEn}</h3>
        <p class="teach-body">${ur ? item.bodyUr : item.bodyEn}</p>
        ${
          (ur ? item.exampleUr : item.exampleEn)
            ? `<div class="teach-example"><strong>${ur ? "مثال" : "Example"}</strong><p>${ur ? item.exampleUr : item.exampleEn}</p></div>`
            : ""
        }
        <button class="btn btn-leaf" id="btn-teach-listen" type="button">${ur ? "سنیں" : "Listen"}</button>
      </article>
      <div class="teach-nav">
        <button class="btn btn-ghost" id="btn-teach-prev" type="button" ${i === 0 ? "disabled" : ""}>${ur ? "پچھلا" : "Previous"}</button>
        ${
          last
            ? `<button class="btn btn-sun btn-xl" id="btn-topic-quiz" type="button">${ur ? "کوئز شروع کریں" : "Start the quiz"}</button>`
            : `<button class="btn btn-sun" id="btn-teach-next" type="button">${ur ? "اگلا" : "Next"}</button>`
        }
      </div>
    `;
    session.listenUr = `${item.headingUr}. ${item.bodyUr}. ${item.exampleUr || ""}`;
    session.listenEn = `${item.headingEn}. ${item.bodyEn}. ${item.exampleEn || ""}`;
    speakTeach(session.listenUr, session.listenEn);
    $("btn-teach-listen").addEventListener("click", () => speakTeach(session.listenUr, session.listenEn));
    $("btn-teach-prev")?.addEventListener("click", () => renderTeachStep(i - 1));
    $("btn-teach-next")?.addEventListener("click", () => renderTeachStep(i + 1));
    $("btn-topic-quiz")?.addEventListener("click", () => {
      if (session.game.id === "match") startMatch(session.game);
      else beginQuiz(session.game);
    });
  }

  function beginQuiz(game) {
    stopPoemMusic();
    const fromLearn = session && session.game && session.game.id === game.id && session.learn
      ? (session.learnKind || (game.id === "dua" ? "dua" : null))
      : null;
    const teachLang = session && session.game && session.game.id === game.id ? session.teachLang : null;
    session = {
      game,
      questions: buildQuestions(game.id),
      index: 0,
      score: 0,
      locked: false,
      fromLearn,
      teachLang,
      fromAdmission: isAdmissionGame(game.id),
    };
    $("game-title").textContent = isUrduModule(game) ? game.ur : game.en;
    show("game");
    setUrduMode(game);
    renderQuestion();
  }

  function startDuaLearn(game) {
    const duas = duasForClass();
    session = { game, learn: true, learnKind: "dua", questions: { length: duas.length }, index: 0, score: 0 };
    $("game-title").textContent = state.lang === "en" ? "Learn Duas" : "دعائیں سیکھیں";
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `${duas.length} duas`;
    show("game");
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="q-ur">پہلے دعائیں سیکھیں، پھر کھیل کھیلیں۔</div>
        <div class="q-en">Learn the duas first, then play the quiz.</div>
      </div>
      <div class="dua-list">
        ${duas
          .map(
            (d, i) => `<article class="dua-card">
              <div class="dua-top"><span>${d.emoji}</span><div>
                <div class="q-ur">${d.occasionUr}</div>
                <div class="q-en">${d.occasionEn}</div>
              </div></div>
              <div class="arabic-text" dir="rtl">${d.arabic}</div>
              <div class="q-ur">${d.ur}</div>
              <div class="q-en">${d.en}</div>
              <p class="dua-meaning"><span class="q-ur" dir="rtl">${d.meaningUr}</span><span class="q-en" dir="ltr">${d.meaningEn}</span></p>
              <button class="btn btn-leaf dua-listen" type="button" data-i="${i}">Listen</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-dua-quiz" type="button">
        <span class="en">Play the quiz</span>
      </button>
    `;
    session.listenUr = "پہلے دعائیں سیکھیں، پھر کھیل کھیلیں۔";
    session.listenEn = "Learn the duas first, then play.";
    speakPair(session.listenUr, session.listenEn);
    $("game-stage").querySelectorAll(".dua-listen").forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = duas[Number(btn.dataset.i)];
        speakPair(`${d.ur}. ${d.meaningUr}`, `${d.en}. ${d.meaningEn}`);
      });
    });
    $("btn-dua-quiz").addEventListener("click", () => beginQuiz(game));
  }

  function startCardLearn(game, items, kind, titleUr, titleEn) {
    session = { game, learn: true, learnKind: kind, questions: { length: items.length }, index: 0, score: 0 };
    $("game-title").textContent = state.lang === "en" ? titleEn : titleUr;
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `${items.length} lessons`;
    show("game");
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="q-ur">پہلے سیکھیں، پھر کھیل کھیلیں۔</div>
        <div class="q-en">Learn first, then play the quiz.</div>
      </div>
      <div class="dua-list">
        ${items
          .map(
            (d, i) => `<article class="dua-card">
              <div class="dua-top"><span>${d.emoji}</span><div>
                <div class="q-ur">${d.occasionUr}</div>
                <div class="q-en">${d.occasionEn}</div>
              </div></div>
              <div class="arabic-text" dir="rtl">${d.arabic}</div>
              <div class="q-ur">${d.ur}</div>
              <div class="q-en">${d.en}</div>
              <p class="dua-meaning"><span class="q-ur" dir="rtl">${d.meaningUr}</span><span class="q-en" dir="ltr">${d.meaningEn}</span></p>
              <button class="btn btn-leaf dua-listen" type="button" data-i="${i}">Listen</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-card-quiz" type="button">
        <span class="en">Play the quiz</span>
      </button>
    `;
    session.listenUr = "پہلے سیکھیں، پھر کھیل کھیلیں۔";
    session.listenEn = "Learn first, then play.";
    speakPair(session.listenUr, session.listenEn);
    $("game-stage").querySelectorAll(".dua-listen").forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = items[Number(btn.dataset.i)];
        speakPair(`${d.ur}. ${d.meaningUr}`, `${d.en}. ${d.meaningEn}`);
      });
    });
    $("btn-card-quiz").addEventListener("click", () => beginQuiz(game));
  }

  function startStoryLearn(game) {
    const stories = storiesForClass();
    session = { game, learn: true, learnKind: "story", questions: { length: stories.length }, index: 0, score: 0, page: 0 };
    $("game-title").textContent = state.lang === "en" ? "Islamic Stories" : "اسلامی کہانیاں";
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `${stories.length} stories`;
    show("game");
    renderStoryList(stories, game);
  }

  function renderStoryList(stories, game) {
    session.learn = true;
    session.reading = false;
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `${stories.length} stories`;
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="q-ur">پہلے کہانی پڑھیں، پھر کھیل کھیلیں۔</div>
        <div class="q-en">Read a story first, then play the quiz.</div>
      </div>
      <div class="story-list">
        ${stories
          .map(
            (story, i) => `<article class="story-card">
              <div class="story-emoji">${story.emoji}</div>
              <div class="q-ur">${story.titleUr}</div>
              <div class="q-en">${story.titleEn}</div>
              <button class="btn btn-leaf story-open" type="button" data-i="${i}">Read</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-story-quiz" type="button">
        <span class="en">Play the quiz</span>
      </button>
    `;
    session.listenUr = "پہلے کہانی پڑھیں، پھر کھیل کھیلیں۔";
    session.listenEn = "Read a story first, then play.";
    speakPair(session.listenUr, session.listenEn);
    $("game-stage").querySelectorAll(".story-open").forEach((btn) => {
      btn.addEventListener("click", () => renderStoryReader(stories, game, Number(btn.dataset.i), 0));
    });
    $("btn-story-quiz").addEventListener("click", () => beginQuiz(game));
  }

  function renderStoryReader(stories, game, index, page) {
    const story = stories[index];
    const last = page >= story.pages.length;
    session.learn = true;
    session.reading = true;
    session.index = index;
    session.page = page;
    $("progress-bar").style.width = `${((page + (last ? 1 : 0)) / (story.pages.length + 1)) * 100}%`;
    $("progress-label").textContent = last ? "Moral" : `${page + 1} / ${story.pages.length}`;
    const body = last
      ? `<div class="story-moral"><div class="q-ur">${story.moralUr}</div><div class="q-en">${story.moralEn}</div></div>`
      : `<div class="story-page"><div class="q-ur">${story.pages[page].ur}</div><div class="q-en">${story.pages[page].en}</div></div>`;
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="story-emoji">${story.emoji}</div>
        <div class="q-ur">${story.titleUr}</div>
        <div class="q-en">${story.titleEn}</div>
      </div>
      ${body}
      <div class="reader-actions">
        <button class="btn btn-leaf" id="btn-story-listen" type="button">Listen</button>
        ${last ? "" : `<button class="btn btn-sun" id="btn-story-next" type="button">Next</button>`}
        <button class="btn btn-coral" id="btn-story-back" type="button">Stories</button>
      </div>
    `;
    const spokenUr = last ? story.moralUr : story.pages[page].ur;
    const spokenEn = last ? story.moralEn : story.pages[page].en;
    session.listenUr = spokenUr;
    session.listenEn = spokenEn;
    speakPair(spokenUr, spokenEn);
    $("btn-story-listen").addEventListener("click", () => speakPair(spokenUr, spokenEn));
    $("btn-story-next")?.addEventListener("click", () => renderStoryReader(stories, game, index, page + 1));
    $("btn-story-back").addEventListener("click", () => renderStoryList(stories, game));
  }

  function startPoemLearn(game) {
    const poems = poemsForClass();
    session = { game, learn: true, learnKind: "poem", questions: { length: poems.length }, index: 0, score: 0 };
    $("game-title").textContent = state.lang === "en" ? "Poems" : "نظمیں";
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `${poems.length} poems`;
    show("game");
    renderPoemList(poems, game);
  }

  function renderPoemList(poems, game) {
    stopPoemMusic();
    session.learn = true;
    session.reading = false;
    session.poem = null;
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `${poems.length} poems`;
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="q-ur">پہلے نظم گائیں، پھر کھیل کھیلیں۔</div>
        <div class="q-en">Sing a poem first, then play the quiz.</div>
      </div>
      <div class="story-list">
        ${poems
          .map(
            (poem, i) => `<article class="story-card">
              <div class="story-emoji">${poem.emoji}</div>
              <div class="q-ur">${poem.titleUr}</div>
              <div class="q-en">${poem.titleEn}</div>
              <button class="btn btn-leaf poem-open" type="button" data-i="${i}">Sing</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-poem-quiz" type="button">
        <span class="en">Play the quiz</span>
      </button>
    `;
    session.listenUr = "پہلے نظم گائیں، پھر کھیل کھیلیں۔";
    session.listenEn = "Sing a poem first, then play.";
    speakPair(session.listenUr, session.listenEn);
    $("game-stage").querySelectorAll(".poem-open").forEach((btn) => {
      btn.addEventListener("click", () => renderPoemReader(poems, game, Number(btn.dataset.i)));
    });
    $("btn-poem-quiz").addEventListener("click", () => beginQuiz(game));
  }

  function renderPoemReader(poems, game, index) {
    const poem = poems[index];
    session.learn = true;
    session.reading = true;
    session.index = index;
    $("progress-bar").style.width = "100%";
    $("progress-label").textContent = `${index + 1} / ${poems.length}`;
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="story-emoji">${poem.emoji}</div>
        <div class="q-ur">${poem.titleUr}</div>
        <div class="q-en">${poem.titleEn}</div>
      </div>
      <div class="reader-actions">
        <button class="btn btn-sun" id="btn-poem-sing" type="button">Sing</button>
        <button class="btn btn-leaf" id="btn-poem-listen" type="button">Listen</button>
        <button class="btn btn-leaf" id="btn-poem-music" type="button">Music</button>
        <button class="btn btn-coral" id="btn-poem-back" type="button">Poems</button>
      </div>
      <div class="poem-lines">
        ${poem.linesUr.map((line, i) => `<p><span class="q-ur" dir="rtl">${line}</span><span class="q-en" dir="ltr">${poem.linesEn[i]}</span></p>`).join("")}
      </div>
    `;
    session.listenUr = poem.linesUr.join(" ");
    session.listenEn = poem.linesEn.join(" ");
    session.poem = poem;
    playPoemSong(poem);
    $("btn-poem-sing").addEventListener("click", () => playPoemSong(poem));
    $("btn-poem-listen").addEventListener("click", () => playPoemSong(poem));
    $("btn-poem-music").addEventListener("click", () => {
      if (!state.sound) {
        toast("Turn sound on first.");
        return;
      }
      if (poemAudio.playing && poemAudio.music) {
        poemAudio.music = false;
        window.PoemSongs.setMusic(false);
        $("btn-poem-music").textContent = "Play music";
      } else if (poemAudio.playing) {
        poemAudio.music = true;
        window.PoemSongs.setMusic(true);
        $("btn-poem-music").textContent = "Stop music";
      } else {
        playPoemSong(poem, { voice: false, music: true });
      }
    });
    $("btn-poem-music").textContent = "Stop music";
    $("btn-poem-back").addEventListener("click", () => renderPoemList(poems, game));
  }

  function renderQuestion() {
    const q = session.questions[session.index];
    const total = session.questions.length;
    $("progress-bar").style.width = `${((session.index + 1) / total) * 100}%`;
    $("progress-label").textContent = `${session.index + 1} / ${total}`;
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="q-ur">${q.promptUr}</div>
        <div class="q-en">${q.promptEn}</div>
      </div>
      <div class="visual">${renderVisual(q.visual)}</div>
      ${renderOptions(q)}
    `;
    session.locked = false;
    session.listenUr = q.promptUr;
    session.listenEn = q.promptEn;
    speakPrompt(q);
    $("game-stage").querySelectorAll(".opt").forEach((btn) => {
      btn.addEventListener("click", () => onAnswer(btn, q));
    });
  }

  function onAnswer(btn, q) {
    if (session.locked) return;
    session.locked = true;
    const ok = btn.dataset.id === q.answerId;
    const buttons = [...$("game-stage").querySelectorAll(".opt")];
    buttons.forEach((b) => {
      b.disabled = true;
      if (b.dataset.id === q.answerId) b.classList.add("correct");
    });
    if (ok) {
      session.score += 1;
      beep("ok");
      speakPair("شاباش!", "Well done!");
    } else {
      btn.classList.add("wrong");
      beep("bad");
      const correct = q.options.find((o) => o.id === q.answerId);
      const ur = correct ? `درست جواب ہے ${correct.ur}` : "کوئی بات نہیں، اگلا سوال۔";
      const en = correct ? `The answer is ${correct.en}` : "Try the next one.";
      speakPair(ur, en);
    }
    setTimeout(() => {
      session.index += 1;
      if (session.index >= session.questions.length) finishGame();
      else renderQuestion();
    }, ok ? 900 : 1600);
  }

  function startMatch(game) {
    const pairCount = classIndex() === 0 ? 3 : classIndex() === 1 ? 4 : 6;
    const pool = classIndex() >= 2 ? [...ANIMALS, ...FRUITS, ...VEGGIES] : classIndex() === 1 ? [...ANIMALS, ...FRUITS] : ANIMALS;
    const source = shuffle(pool).slice(0, pairCount);
    const cards = shuffle([...source, ...source].map((item, i) => ({ ...item, key: item.id + "-" + i })));
    const fromLearn = session && session.game && session.game.id === game.id && session.learn ? "topic" : null;
    const teachLang = session && session.game && session.game.id === game.id ? session.teachLang : null;
    session = { game, match: { cards, open: [], done: 0, pairCount, lock: false, moves: 0 }, score: 0, fromLearn, teachLang };
    $("game-title").textContent = game.en;
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `0 / ${pairCount}`;
    show("game");
    setUrduMode(game);
    $("game-stage").innerHTML = `
      <div class="prompt">
        <div class="q-ur">ایک جیسی تصویروں کی جوڑی ملاؤ۔</div>
        <div class="q-en">Match the same pictures.</div>
      </div>
      <div class="memory-grid ${cards.length > 6 ? "cols-4" : ""}">
        ${cards
          .map(
            (c, i) =>
              `<button class="mem-card" type="button" data-i="${i}" aria-label="card">⭐</button>`
          )
          .join("")}
      </div>
    `;
    session.listenUr = "ایک جیسی تصویروں کی جوڑی ملاؤ۔";
    session.listenEn = "Match the same pictures.";
    speakPair(session.listenUr, session.listenEn);
    $("game-stage").querySelectorAll(".mem-card").forEach((btn) => {
      btn.addEventListener("click", () => flipCard(btn));
    });
  }

  function flipCard(btn) {
    const m = session.match;
    if (m.lock) return;
    const i = Number(btn.dataset.i);
    if (btn.classList.contains("open") || btn.classList.contains("done")) return;
    const card = m.cards[i];
    btn.classList.add("open");
    btn.textContent = card.emoji;
    m.open.push({ btn, card });
    beep("tap");
    if (m.open.length < 2) return;
    m.lock = true;
    m.moves += 1;
    const [a, b] = m.open;
    if (a.card.id === b.card.id) {
      a.btn.classList.add("done");
      b.btn.classList.add("done");
      m.done += 1;
      session.score = m.done;
      beep("ok");
      $("progress-label").textContent = `${m.done} / ${m.pairCount}`;
      $("progress-bar").style.width = `${(m.done / m.pairCount) * 100}%`;
      m.open = [];
      m.lock = false;
      if (m.done === m.pairCount) {
        session.questions = { length: m.pairCount };
        session.score = m.pairCount;
        setTimeout(finishGame, 500);
      }
    } else {
      beep("bad");
      setTimeout(() => {
        a.btn.classList.remove("open");
        b.btn.classList.remove("open");
        a.btn.textContent = "⭐";
        b.btn.textContent = "⭐";
        m.open = [];
        m.lock = false;
      }, 700);
    }
  }

  function finishGame() {
    const total = session.questions.length;
    const score = session.score;
    const ratio = score / total;
    const stars = ratio === 1 ? 3 : ratio >= 0.6 ? 2 : 1;
    state.stars += stars;
    recordPlay(stars);
    state.plays[session.game.id] = (state.plays[session.game.id] || 0) + 1;
    state.best[session.game.id] = Math.max(state.best[session.game.id] || 0, score);
    save();
    if (session.fromAdmission && session.game.cls) admissionClassId = session.game.cls;
    const admissionList = admissionGames();
    const next = session.fromAdmission
      ? admissionList[(admissionList.findIndex((g) => g.id === session.game.id) + 1) % admissionList.length]
      : recommendedGame();
    const nextBtn = $("btn-next-game");
    if (nextBtn && next) {
      nextBtn.hidden = false;
      nextBtn.dataset.game = next.id;
      const nextLabel = nextBtn.querySelector("span[dir='ltr']") || nextBtn.querySelector("span");
      if (nextLabel) nextLabel.textContent = `Next: ${isUrduModule(next) ? next.ur : next.en}`;
    }
    $("star-count").textContent = state.stars;
    $("result-title").textContent = ratio === 1 ? "Perfect!" : "Well done!";
    $("result-sub").textContent = ratio >= 0.8 ? (ratio === 1 ? "You got them all right." : "You earned a certificate.") : "Score at least 80% to earn a certificate.";
    $("result-stars").textContent = "⭐".repeat(stars);
    $("result-score").textContent = `${score} / ${total}`;
    const certBtn = $("btn-certificate");
    if (certBtn) {
      const eligible = total > 0 && ratio >= 0.8;
      certBtn.hidden = !eligible;
      pendingCertificate = eligible
        ? {
            topicId: session.game.id,
            topic: isUrduModule(session.game) ? session.game.ur : session.game.en,
            track: trackLabel(),
            score: `${score} / ${total}`,
            profileId: currentChild()?.id || "",
          }
        : null;
      if (eligible && state.childName && window.NanheCertificates) {
        window.NanheCertificates.saveName(state.childName);
        window.NanheCertificates.awardOnce({ ...pendingCertificate, name: state.childName });
      }
    }
    show("result");
    speakPair(ratio === 1 ? "زبردست! بہت خوب" : "شاباش! اچھی کوشش", ratio === 1 ? "Perfect! Well done." : "Well done! Good try.");
    burstConfetti();
    beep("ok");
  }

  function burstConfetti() {
    const canvas = $("confetti");
    const ctx = canvas.getContext("2d");
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const bits = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 80,
      r: 4 + Math.random() * 6,
      c: ["#ffd166", "#1f8a4c", "#ff6b6b", "#7ec8e3", "#ef5d8c"][Math.floor(Math.random() * 5)],
      v: 2 + Math.random() * 4,
      a: Math.random() * Math.PI,
    }));
    let frames = 0;
    (function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.forEach((b) => {
        b.y += b.v;
        b.x += Math.sin(b.a + frames / 10);
        ctx.fillStyle = b.c;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      });
      frames += 1;
      if (frames < 90) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    })();
  }

  function startSchoolClass(classId) {
    if (classPickMode === "new-child") {
      createChildProfile(pendingChildName, classId);
      return;
    }
    state.classId = classId;
    state.track = "school";
    classPickedThisOpen = true;
    save();
    renderHome();
    show("home");
  }

  function startTrack(track) {
    if (classPickMode === "new-child" && track === "school") return;
    state.track = track;
    if (track === "olevel") state.classId = "olevel";
    if (track === "alevel") state.classId = "alevel";
    if (track === "course") state.classId = "courses";
    classPickedThisOpen = true;
    save();
    renderHome();
    show("home");
  }

  function startCustomClass(classId) {
    state.track = "custom";
    state.classId = classId;
    classPickedThisOpen = true;
    save();
    renderHome();
    show("home");
  }

  function openParentProgress(from) {
    parentFrom = from || "home";
    renderParent();
    show("parent");
  }

  function openCertificates(from) {
    certFrom = from || "home";
    pendingCertificate = from === "result" ? pendingCertificate : null;
    renderCertificate();
    show("certificate");
  }

  function classCard(c, i) {
    return `<button class="class-card${c.id === state.classId && currentTrack() === "school" ? " current" : ""}" type="button" data-class="${c.id}">
      <span class="step">${i + 1}</span>
      <span class="emoji">${c.emoji}</span>
      <span>
        <h3>${c.en}</h3>
        <p>${c.age}</p>
      </span>
    </button>`;
  }

  function renderClassGrid() {
    const host = $("hub-body") || $("class-grid");
    const q = hubQuery.trim().toLowerCase();
    const matchesClass = (c) => !q || `${c.en} ${c.age} ${c.id}`.toLowerCase().includes(q);
    const groups = [
      { title: "Early years", ids: ["playgroup", "nursery", "kg"] },
      { title: "Primary", ids: ["class1", "class2", "class3", "class4", "class5"] },
      { title: "Middle", ids: ["class6", "class7", "class8"] },
      { title: "Matric", ids: ["class9", "class10"] },
    ];
    const topicHits = q && window.NanheCatalog ? window.NanheCatalog.search(q).slice(0, 12) : [];
    host.innerHTML = `
      ${
        classPickedThisOpen || state.classId
          ? `<section class="hub-continue">
              <h3>Continue</h3>
              <button class="btn btn-leaf" type="button" id="btn-continue-last">Open ${escapeHtml(currentClass().en)}</button>
            </section>`
          : ""
      }
      ${groups
        .map((group) => {
          const cards = CLASSES.filter((c) => group.ids.includes(c.id) && matchesClass(c));
          if (!cards.length) return "";
          return `<section class="hub-section">
            <h3>${group.title}</h3>
            <div class="class-grid">${cards.map((c) => classCard(c, CLASSES.indexOf(c))).join("")}</div>
          </section>`;
        })
        .join("")}
      ${
        !q || "o level cambridge".includes(q) || q.includes("o level") || q.includes("olevel")
          ? `<section class="hub-section">
              <h3>Cambridge O Level</h3>
              <button class="track-card" type="button" data-track="olevel">
                <span class="emoji">🎓</span>
                <span><h3>O Level</h3><p>Maths 4024, Physics, Chemistry, Biology, Computer Science, English, Pakistan Studies, Islamiyat</p></span>
              </button>
            </section>`
          : ""
      }
      ${
        !q || "a level cambridge".includes(q) || q.includes("a level") || q.includes("alevel")
          ? `<section class="hub-section">
              <h3>Cambridge A Level</h3>
              <button class="track-card" type="button" data-track="alevel">
                <span class="emoji">🏛️</span>
                <span><h3>A Level</h3><p>Mathematics, Physics, Chemistry, Biology, Computer Science</p></span>
              </button>
            </section>`
          : ""
      }
      ${
        !q || "computer course ai html css javascript cloud".includes(q) || q.includes("course") || q.includes("computer") || q.includes("ai")
          ? `<section class="hub-section">
              <h3>Free computer and AI courses</h3>
              <button class="track-card" type="button" data-track="course">
                <span class="emoji">💻</span>
                <span><h3>Computer Courses</h3><p>C language, HTML, CSS, JavaScript, frontend, backend, databases, cloud and AI</p></span>
              </button>
            </section>`
          : ""
      }
      ${
        loadCustomClasses().filter((item) => !q || `${item.name} ${item.syllabus}`.toLowerCase().includes(q)).length
          ? `<section class="hub-section">
              <h3>Your own classes</h3>
              ${loadCustomClasses()
                .filter((item) => !q || `${item.name} ${item.syllabus}`.toLowerCase().includes(q))
                .map(
                  (item) => `<button class="track-card" type="button" data-custom="${escapeHtml(item.id)}">
                    <span class="emoji">📘</span>
                    <span><h3>${escapeHtml(item.name)}</h3><p>Parent syllabus · teach first, then quiz</p></span>
                  </button>`
                )
                .join("")}
            </section>`
          : ""
      }
      ${
        !q || q.includes("admission") || q.includes("class 2") || q.includes("class 5") || q.includes("sharjah")
          ? `<section class="hub-section admission-pick">
              <h3>Admission Test Prep</h3>
              <p>Open Class 2 or Class 5 admission without changing class.</p>
              <div class="admission-pick-grid">
                <button class="btn btn-sun" type="button" data-admission="class2">Class 2 Admission</button>
                <button class="btn btn-leaf" type="button" data-admission="class5">Class 5 Admission</button>
              </div>
            </section>`
          : ""
      }
      ${
        topicHits.length
          ? `<section class="hub-section">
              <h3>Matching topics</h3>
              <div class="game-grid">${topicHits
                .map(
                  (item) => `<button class="game-card" type="button" data-topic="${item.id}" data-topic-track="${item.track}" data-topic-class="${item.classId}" style="--tint:${item.tint}">
                    <span class="emoji">${item.emoji}</span>
                    <h3>${escapeHtml(item.en)}</h3>
                    <p>${escapeHtml(item.classId)}</p>
                  </button>`
                )
                .join("")}</div>
            </section>`
          : ""
      }
      <section class="hub-section">
        <h3>Certificates</h3>
        <button class="btn btn-sun" id="btn-open-certs" type="button">View and download certificates</button>
      </section>
    `;
    host.querySelectorAll("[data-class]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        startSchoolClass(btn.dataset.class);
      });
    });
    host.querySelectorAll("[data-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        startTrack(btn.dataset.track);
      });
    });
    host.querySelectorAll("[data-custom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        startCustomClass(btn.dataset.custom);
      });
    });
    host.querySelectorAll("[data-admission]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        openAdmission(btn.dataset.admission);
      });
    });
    host.querySelectorAll("[data-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        const track = btn.dataset.topicTrack;
        if (track === "school") {
          state.classId = btn.dataset.topicClass;
          state.track = "school";
        } else if (track === "custom") {
          state.track = "custom";
          state.classId = btn.dataset.topicClass;
        } else {
          state.track = track;
        }
        classPickedThisOpen = true;
        save();
        startGame(btn.dataset.topic);
      });
    });
    $("btn-continue-last")?.addEventListener("click", () => {
      beep("tap");
      classPickedThisOpen = true;
      renderHome();
      show("home");
    });
    $("btn-open-certs")?.addEventListener("click", () => {
      beep("tap");
      openCertificates("class");
    });
    staggerMotion(host);
  }

  function renderCertificate() {
    const nameInput = $("cert-name");
    const saved = state.childName || currentChild()?.name || "";
    if (nameInput) nameInput.value = saved;
    const preview = $("cert-preview");
    const profileId = currentChild()?.id || "";
    const list = (window.NanheCertificates?.list() || []).filter((item) => {
      if (item.profileId) return item.profileId === profileId;
      return !state.childName || item.name === state.childName;
    });
    const current = pendingCertificate;
    const name = (nameInput?.value || saved || "").trim();
    if (preview && current && name) {
      window.NanheCertificates.preview(preview, { ...current, name, date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) });
      preview.hidden = false;
    } else if (preview) {
      preview.hidden = true;
    }
    const downloadBtn = $("btn-cert-download");
    if (downloadBtn) downloadBtn.hidden = !(current && name);
    const box = $("cert-list");
    if (box) {
      box.innerHTML = list.length
        ? list
            .map(
              (item) => `<article class="cert-item">
                <div>
                  <h3>${escapeHtml(item.topic)}</h3>
                  <p>${escapeHtml(item.name)} · ${escapeHtml(item.track)} · ${escapeHtml(item.date)}</p>
                </div>
                <button class="btn btn-leaf" type="button" data-cert="${escapeHtml(item.id)}">Download</button>
              </article>`
            )
            .join("")
        : `<p class="hint">Score at least 80% on a topic quiz to earn a certificate for this learner.</p>`;
      box.querySelectorAll("[data-cert]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const record = list.find((item) => item.id === btn.dataset.cert);
          if (record) window.NanheCertificates.download(record);
        });
      });
    }
  }

  function renderHome() {
    const cls = currentClass();
    const childLabel = $("home-child-label");
    if (childLabel) childLabel.textContent = state.childName || "";
    $("home-class-label").textContent = trackLabel();
    $("star-count").textContent = state.stars;
    updateSoundButtons();
    if (refreshDaily()) save();
    const goal = 9;
    const daily = Math.min(goal, state.dailyStars || 0);
    const lesson = recommendedGame();
    $("daily-card").innerHTML = `
      <div class="daily-top">
        <div>
          <div class="q-ur">آج کا ہدف</div>
          <div class="q-en">Today's goal</div>
        </div>
        <div class="daily-streak">🔥 ${state.streak || 0}</div>
      </div>
      <div class="daily-bar"><i style="width:${(daily / goal) * 100}%"></i></div>
      <p class="daily-meta"><span dir="rtl">${toUrduNum(daily)} / ${toUrduNum(goal)} ستارے آج</span><span dir="ltr">${daily} / ${goal} stars today</span></p>
      ${
        lesson
          ? `<button class="btn btn-sun" id="btn-today-lesson" type="button" data-game="${lesson.id}">
              <span class="en">Today's lesson: ${isUrduModule(lesson) ? lesson.ur : lesson.en}</span>
            </button>`
          : ""
      }
    `;
    $("btn-today-lesson")?.addEventListener("click", () => {
      beep("tap");
      startGame(lesson.id);
    });
    const banner = $("admission-banner");
    if (banner) {
      const school = admissionData().SCHOOL || {};
      banner.hidden = false;
      banner.innerHTML = `
        <div class="admission-banner">
          <h3>Admission Test Prep</h3>
          <p class="school-en">${school.nameEn || "Pakistan Islamia Higher Secondary School, Sharjah"} · ${school.session || ""}</p>
          <p>Open Class 2 or Class 5 admission from any class.</p>
          <div class="admission-pick-grid">
            <button class="btn btn-sun" type="button" data-admission="class2">Class 2 Admission</button>
            <button class="btn btn-leaf" type="button" data-admission="class5">Class 5 Admission</button>
          </div>
        </div>`;
      banner.querySelectorAll("[data-admission]").forEach((btn) => {
        btn.addEventListener("click", () => {
          beep("tap");
          openAdmission(btn.dataset.admission);
        });
      });
    }
    const homeGames = unlockedGames();
    $("game-sections").innerHTML = GAME_GROUPS.map((group) => {
      const games = homeGames.filter((g) => g.group === group.id);
      if (!games.length) return "";
      return `<section class="game-section">
        <h3 class="section-title"><span dir="rtl">${group.ur}</span><span dir="ltr">${group.en}</span></h3>
        <div class="game-grid">
          ${games
            .map((g) => {
              const best = state.best[g.id] || 0;
              const plays = state.plays[g.id] || 0;
              const badge = plays ? `<span class="badge">⭐ ${best}</span>` : "";
              const urdu = isUrduModule(g);
              return `<button class="game-card" type="button" data-game="${g.id}" style="--tint:${g.tint}">
                ${badge}
                <span class="emoji">${g.emoji}</span>
                <h3>${urdu ? g.ur : g.en}</h3>
                ${urdu ? `<p>${g.en}</p>` : ""}
              </button>`;
            })
            .join("")}
        </div>
      </section>`;
    }).join("");
    $("game-sections").querySelectorAll("[data-game]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        startGame(btn.dataset.game);
      });
    });
    applyLang();
    staggerMotion($("screen-home"));
  }

  function renderAdmission() {
    const data = admissionData();
    const school = data.SCHOOL || {};
    const track = admissionTrack() || { classEn: "", classUr: "" };
    const body = $("admission-body");
    if (!body) return;
    const locked = currentTrack() === "admission";
    body.innerHTML = `
      ${
        locked
          ? `<div class="admission-profile-bar">
              <div>
                <p class="eyebrow">${escapeHtml(state.childName || "Admission prep")}</p>
                <h3>${escapeHtml(currentClass().en)}</h3>
                <p>These topics stay with this profile.</p>
              </div>
              <div class="kid-tools">
                <button class="btn btn-leaf" id="btn-admission-progress" type="button">Progress</button>
                <button class="btn btn-sun" id="btn-admission-certs" type="button">Certificates</button>
                <button class="btn btn-sun" id="btn-switch-admission" type="button">Switch learner</button>
              </div>
            </div>`
          : `<div class="admission-switch">
              <button class="btn btn-sun${admissionClassId === "class2" ? " active" : ""}" type="button" data-admission="class2">Class 2</button>
              <button class="btn btn-leaf${admissionClassId === "class5" ? " active" : ""}" type="button" data-admission="class5">Class 5</button>
            </div>`
      }
      <div class="admission-hero">
        <h3>${track.classEn} Admission Test</h3>
        <p class="school-en">${school.nameEn || ""}</p>
        <p>Session ${school.session || ""} · ${track.classEn} · English, Mathematics, Science, Urdu</p>
      </div>
      ${(data.GROUPS || [])
        .map((group) => {
          const games = admissionGames().filter((g) => g.group === group.id);
          if (!games.length) return "";
          return `<section class="game-section">
            <h3 class="section-title"><span dir="ltr">${group.en}</span></h3>
            <div class="game-grid">
              ${games
                .map((g) => {
                  const best = state.best[g.id] || 0;
                  const plays = state.plays[g.id] || 0;
                  const badge = plays ? `<span class="badge">⭐ ${best}</span>` : "";
                  const urdu = isUrduModule(g);
                  return `<button class="game-card" type="button" data-game="${g.id}" style="--tint:${g.tint}">
                    ${badge}
                    <span class="emoji">${g.emoji}</span>
                    <h3>${urdu ? g.ur : g.en}</h3>
                    ${urdu ? `<p>${g.en}</p>` : ""}
                  </button>`;
                })
                .join("")}
            </div>
          </section>`;
        })
        .join("")}
    `;
    $("btn-switch-admission")?.addEventListener("click", () => {
      beep("tap");
      save();
      renderKids();
      show("kids");
    });
    $("btn-admission-progress")?.addEventListener("click", () => {
      beep("tap");
      openParentProgress("admission");
    });
    $("btn-admission-certs")?.addEventListener("click", () => {
      beep("tap");
      openCertificates("admission");
    });
    body.querySelectorAll("[data-admission]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        if (currentTrack() === "admission") return;
        openAdmission(btn.dataset.admission);
      });
    });
    body.querySelectorAll("[data-game]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        startGame(btn.dataset.game);
      });
    });
    applyLang();
  }

  function profileCertificates() {
    const profileId = currentChild()?.id || "";
    return (window.NanheCertificates?.list() || []).filter((item) => {
      if (item.profileId) return item.profileId === profileId;
      return !state.childName || item.name === state.childName;
    });
  }

  function renderParent() {
    if (refreshDaily()) save();
    const cls = currentClass();
    const rows = unlockedGames()
      .concat(currentTrack() === "admission" ? allAdmissionGames() : [])
      .map((g) => {
        const plays = state.plays[g.id] || 0;
        const best = state.best[g.id] || 0;
        return `<li><b>${isUrduModule(g) ? g.ur : g.en}</b><span>${plays} plays · best ${best}</span></li>`;
      })
      .join("");
    const certs = profileCertificates();
    $("parent-card").innerHTML = `
      <div class="stat-row">
        <div class="stat"><b>${state.stars}</b><span>Total stars</span></div>
        <div class="stat"><b>${escapeHtml(cls.en)}</b><span>Class</span></div>
        <div class="stat"><b>${state.dailyStars || 0}</b><span>Stars today</span></div>
        <div class="stat"><b>${state.streak || 0}</b><span>Day streak</span></div>
      </div>
      <h3>Learner profile</h3>
      <p>${state.childName ? `<b>${escapeHtml(state.childName)}</b> · ${escapeHtml(cls.en)}` : "No learner selected."}</p>
      <p>Profiles, class, stars, and best scores stay saved on this device after the app is closed.</p>
      <h3>Progress</h3>
      <ul>${rows || "<li>No topics yet.</li>"}</ul>
      <h3>Needs practice</h3>
      <p>${
        unlockedGames()
          .slice()
          .sort((a, b) => (state.plays[a.id] || 0) - (state.plays[b.id] || 0) || (state.best[a.id] || 0) - (state.best[b.id] || 0))
          .slice(0, 3)
          .map((g) => (isUrduModule(g) ? g.ur : g.en))
          .join(", ") || "Open a topic to start tracking practice."
      }</p>
      <h3>Certificates</h3>
      <div class="parent-cert-list">
        ${
          certs.length
            ? certs
                .map(
                  (item) => `<article class="cert-item">
                    <div>
                      <h3>${escapeHtml(item.topic)}</h3>
                      <p>${escapeHtml(item.name)} · ${escapeHtml(item.track)} · ${escapeHtml(item.date)}</p>
                    </div>
                    <button class="btn btn-leaf" type="button" data-parent-cert="${escapeHtml(item.id)}">Download</button>
                  </article>`
                )
                .join("")
            : `<p class="hint">Score at least 80% on a topic quiz to earn a certificate for this learner.</p>`
        }
      </div>
      <button class="btn btn-sun" id="btn-parent-certs" type="button">Open certificates</button>
      <h3>Ask Islam</h3>
      <p>Ask Islamic questions with ayat, hadith and fatwa. This family section stays off the lesson screens.</p>
      <button class="btn btn-leaf" id="btn-ask-parent" type="button">Open Ask Islam</button>
      <h3>Your own class</h3>
      <p>Add a named class and syllabus from the learner profile form. Each syllabus topic becomes a lesson and quiz.</p>
      <h3>About Ilmora</h3>
      <p>Ilmora covers Playgroup to Class 10, Cambridge O Level and A Level, computer and AI courses, Class 2 and Class 5 admission prep, and custom classes. Each topic is taught first, then quizzed. A named certificate is issued after a topic quiz score of at least 80%.</p>
      <div class="auth-actions">
        <button class="btn btn-leaf" id="btn-switch-child" type="button">Switch learner</button>
        <button class="btn btn-sun" id="btn-add-child-parent" type="button">Add another learner</button>
        <button class="btn btn-coral" id="btn-reset" type="button">Reset this learner progress</button>
      </div>
    `;
    $("btn-reset").addEventListener("click", () => {
      if (confirm("Reset progress for this learner?")) {
        const keep = { classId: state.classId, track: state.track, lang: state.lang, sound: state.sound, childName: state.childName };
        state = { ...defaultState(), ...keep };
        save();
        renderParent();
        renderHome();
      }
    });
    $("btn-switch-child")?.addEventListener("click", () => {
      renderKids();
      show("kids");
    });
    $("btn-add-child-parent")?.addEventListener("click", () => {
      renderKids(true);
      show("kids");
    });
    $("btn-ask-parent")?.addEventListener("click", () => {
      beep("tap");
      openAskIslam("parent");
    });
    $("btn-parent-certs")?.addEventListener("click", () => {
      beep("tap");
      openCertificates("parent");
    });
    $("parent-card").querySelectorAll("[data-parent-cert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const record = certs.find((item) => item.id === btn.dataset.parentCert);
        if (record) window.NanheCertificates.download(record);
      });
    });
  }

  function renderAuth(view = "welcome") {
    authView = view;
    const card = $("auth-card");
    const title = $("auth-title");
    if (view === "login") {
      title.textContent = "Log in";
      card.innerHTML = `
        <h3>Welcome back</h3>
        <p class="auth-lead"><span dir="ltr">Open your account and keep the saved progress.</span></p>
        <form class="auth-form" id="login-form">
          <div class="field">
            <label>Username</label>
            <input id="login-user" name="username" autocomplete="username" maxlength="20" />
          </div>
          <div class="field">
            <label>Password</label>
            <input id="login-pass" name="password" type="password" autocomplete="current-password" maxlength="40" />
          </div>
          <p class="auth-error" id="auth-error"></p>
          <div class="auth-actions">
            <button class="btn btn-sun" type="submit">Log in</button>
          </div>
        </form>
        <button class="text-btn auth-switch" id="btn-go-signup" type="button"><span dir="ltr">Create an account</span></button>
      `;
      $("login-form").addEventListener("submit", onLogin);
      $("btn-go-signup").addEventListener("click", () => renderAuth("signup"));
      return;
    }
    if (view === "signup") {
      title.textContent = "Create account";
      card.innerHTML = `
        <h3>Family account</h3>
        <p class="auth-lead"><span dir="ltr">Create the account, then add a learner profile.</span></p>
        <form class="auth-form" id="signup-form">
          <div class="field">
            <label>Username, 3 to 20 letters or numbers</label>
            <input id="signup-user" name="username" autocomplete="username" maxlength="20" />
          </div>
          <div class="field">
            <label>Password, at least 4 characters</label>
            <input id="signup-pass" name="password" type="password" autocomplete="new-password" maxlength="40" />
          </div>
          <div class="field">
            <label>Learner name</label>
            <input id="signup-child" name="child" maxlength="20" dir="auto" />
          </div>
          <p class="auth-error" id="auth-error"></p>
          <div class="auth-actions">
            <button class="btn btn-leaf" type="submit">Create account</button>
          </div>
        </form>
        <button class="text-btn auth-switch" id="btn-go-login" type="button"><span dir="ltr">Already have an account? Log in</span></button>
      `;
      $("signup-form").addEventListener("submit", onSignup);
      $("btn-go-login").addEventListener("click", () => renderAuth("login"));
      return;
    }
    if (view === "add-child") {
      title.textContent = "Add a learner";
      card.innerHTML = `
        <h3>Learner name</h3>
        <p class="auth-lead"><span dir="ltr">Each learner keeps separate saved progress.</span></p>
        <form class="auth-form" id="child-form">
          <div class="field">
            <label>Learner name</label>
            <input id="new-child-name" maxlength="20" dir="auto" />
          </div>
          <p class="auth-error" id="auth-error"></p>
          <div class="auth-actions">
            <button class="btn btn-leaf" type="submit">Choose class</button>
          </div>
        </form>
      `;
      $("child-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const name = $("new-child-name").value.trim();
        if (name.length < 1) {
          showAuthError("Write the learner name.");
          return;
        }
        pendingChildName = name;
        classPickMode = "new-child";
        renderClassGrid();
        show("class");
      });
      return;
    }
    title.textContent = "Account";
    card.innerHTML = `
      <h3>Save progress</h3>
      <p class="auth-lead"><span dir="ltr">Create an account so stars and scores stay saved.</span></p>
      <div class="auth-actions">
        <button class="btn btn-leaf" id="btn-open-signup" type="button">Create account</button>
        <button class="btn btn-sun" id="btn-open-login" type="button">Log in</button>
        <button class="btn btn-coral" id="btn-guest" type="button">Play as guest</button>
      </div>
    `;
    $("btn-open-signup").addEventListener("click", () => renderAuth("signup"));
    $("btn-open-login").addEventListener("click", () => renderAuth("login"));
    $("btn-guest").addEventListener("click", startGuest);
  }

  function profileTrackLabel(child) {
    if (child.track === "olevel") return "O Level";
    if (child.track === "alevel") return "A Level";
    if (child.track === "course") return "Computer Courses";
    if (child.track === "admission") return child.classId === "class5" ? "Class 5 Admission" : "Class 2 Admission";
    if (child.track === "custom") return customClassById(child.classId)?.name || "Custom class";
    return classById(child.classId).en;
  }

  function profileEmoji(child) {
    if (child.track === "admission") return child.classId === "class5" ? "🎓" : "📝";
    if (child.track === "olevel") return "🎓";
    if (child.track === "alevel") return "🏛️";
    if (child.track === "course") return "💻";
    if (child.track === "custom") return "📘";
    return classById(child.classId).emoji;
  }

  function profileInitials(name) {
    return String(name || "?")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] || "")
      .join("")
      .toUpperCase();
  }

  function renderProfileClasses() {
    const host = $("profile-classes");
    if (!host) return;
    const groups = [
      { title: "Early years", ids: ["playgroup", "nursery", "kg"] },
      { title: "Primary", ids: ["class1", "class2", "class3", "class4", "class5"] },
      { title: "Middle and matric", ids: ["class6", "class7", "class8", "class9", "class10"] },
    ];
    const chip = (id, emoji, label) =>
      `<button class="class-chip${pendingProfileClass === id ? " selected" : ""}" type="button" data-profile-class="${escapeHtml(id)}">
        <span>${emoji} ${escapeHtml(label)}</span>
      </button>`;
    const custom = loadCustomClasses();
    host.innerHTML = `
      ${groups
        .map(
          (group) => `<div class="chip-group">
            <p class="chip-group-title">${group.title}</p>
            <div class="class-chip-grid">${CLASSES.filter((cls) => group.ids.includes(cls.id))
              .map((cls) => chip(cls.id, cls.emoji, cls.en))
              .join("")}</div>
          </div>`
        )
        .join("")}
      <div class="chip-group">
        <p class="chip-group-title">Computer and IT courses</p>
        <div class="class-chip-grid">
          ${chip("courses", "💻", "Computer Courses")}
        </div>
      </div>
      <div class="chip-group">
        <p class="chip-group-title">Cambridge</p>
        <div class="class-chip-grid">
          ${chip("olevel", "🎓", "O Level")}
          ${chip("alevel", "🏛️", "A Level")}
        </div>
      </div>
      <div class="chip-group admission-chip-group">
        <p class="chip-group-title">Admission prep</p>
        <div class="class-chip-grid">
          ${chip("admission2", "📝", "Class 2 Admission")}
          ${chip("admission5", "🎓", "Class 5 Admission")}
        </div>
      </div>
      <div class="chip-group">
        <p class="chip-group-title">Your own class</p>
        <div class="class-chip-grid">
          ${
            custom.length
              ? custom.map((item) => chip(item.id, "📘", item.name)).join("")
              : `<p class="hint">No custom class yet. Create one below.</p>`
          }
        </div>
      </div>
    `;
    host.querySelectorAll("[data-profile-class]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pendingProfileClass = btn.dataset.profileClass;
        renderProfileClasses();
      });
    });
  }

  function submitCustomClass() {
    const name = ($("custom-class-name")?.value || "").trim();
    const syllabus = ($("custom-class-syllabus")?.value || "").trim();
    const error = $("custom-class-error");
    if (name.length < 3) {
      if (error) error.textContent = "Write a class name with at least 3 letters.";
      $("custom-class-name")?.focus();
      return;
    }
    if (syllabus.length < 20 || !parseSyllabus(syllabus).length) {
      if (error) error.textContent = "Add a syllabus with the topics this class should teach.";
      $("custom-class-syllabus")?.focus();
      return;
    }
    if (error) error.textContent = "";
    const custom = createCustomClass(name, syllabus);
    pendingProfileClass = custom.id;
    if ($("custom-class-name")) $("custom-class-name").value = "";
    if ($("custom-class-syllabus")) $("custom-class-syllabus").value = "";
    renderProfileClasses();
    toast(`${custom.name} is ready. Save the learner profile to open it.`);
  }

  function showProfileForm(force) {
    const form = $("profile-form");
    const grid = $("kid-grid");
    const addBtn = $("btn-add-child");
    const hint = $("kids-hint");
    const profiles = loadProfiles();
    const adding = force || !profiles.length;
    if (form) form.hidden = !adding;
    if (grid) grid.hidden = adding && !profiles.length;
    if (addBtn) addBtn.hidden = adding;
    if (hint) hint.hidden = adding;
    const strip = document.querySelector(".parent-strip");
    if (strip) strip.hidden = adding && !profiles.length;
    if ($("kids-title")) $("kids-title").textContent = adding ? "Add a learner" : "Choose a learner";
    if ($("kids-hero-title")) $("kids-hero-title").textContent = adding ? "Add a learner" : "Choose a learner";
    if (adding) {
      pendingProfileClass = pendingProfileClass || "";
      renderProfileClasses();
      $("profile-name")?.focus();
    }
  }

  function renderKids(adding = false) {
    const profiles = loadProfiles();
    const grid = $("kid-grid");
    if (!grid) return;
    grid.innerHTML = profiles
      .map((child) => {
        return `<article class="kid-card">
          <button class="kid-open-btn" type="button" data-child="${escapeHtml(child.id)}">
            <span class="kid-avatar">${escapeHtml(profileInitials(child.name))}</span>
            <span class="emoji">${profileEmoji(child)}</span>
            <h3>${escapeHtml(child.name)}</h3>
            <p>${escapeHtml(profileTrackLabel(child))} · ⭐ ${child.stars || 0}</p>
            <span class="kid-open">Open topics</span>
          </button>
          <div class="kid-tools">
            <button class="btn btn-leaf" type="button" data-progress="${escapeHtml(child.id)}">Progress</button>
            <button class="btn btn-sun" type="button" data-certs="${escapeHtml(child.id)}">Certificates</button>
          </div>
        </article>`;
      })
      .join("");
    grid.querySelectorAll("[data-child]").forEach((btn) => {
      btn.addEventListener("click", () => selectChild(btn.dataset.child));
    });
    grid.querySelectorAll("[data-progress]").forEach((btn) => {
      btn.addEventListener("click", () => openChildTools(btn.dataset.progress, "progress"));
    });
    grid.querySelectorAll("[data-certs]").forEach((btn) => {
      btn.addEventListener("click", () => openChildTools(btn.dataset.certs, "certs"));
    });
    showProfileForm(adding || !profiles.length);
    staggerMotion($("screen-kids"));
  }

  function submitProfileForm(event) {
    event.preventDefault();
    const name = ($("profile-name")?.value || "").trim();
    const error = $("profile-error");
    if (name.length < 1) {
      if (error) error.textContent = "Write the learner name.";
      $("profile-name")?.focus();
      return;
    }
    if (!pendingProfileClass) {
      if (error) error.textContent = "Choose a class, course, admission track, or your own class.";
      return;
    }
    if (error) error.textContent = "";
    createChildProfile(name, pendingProfileClass);
  }

  function startGuest() {
    saveSession({ mode: "guest" });
    state = loadGuest();
    applyLang();
    beep("tap");
    askClass("splash");
  }

  async function onSignup(event) {
    event.preventDefault();
    const username = normalizeUsername($("signup-user").value);
    const password = $("signup-pass").value;
    const childName = $("signup-child").value.trim();
    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      showAuthError("Use 3-20 letters or numbers.");
      return;
    }
    if (password.length < 4) {
      showAuthError("Password needs at least 4 characters.");
      return;
    }
    if (!childName) {
      showAuthError("Write the learner name.");
      return;
    }
    const data = loadAccounts();
    if (data.users[username]) {
      showAuthError("That username is already taken.");
      return;
    }
    const salt = randomSalt();
    const hash = await sha256(salt + password);
    data.users[username] = { username, salt, hash, children: [] };
    saveAccounts(data);
    saveSession({ mode: "user", username, childId: null });
    pendingChildName = childName;
    classPickMode = "new-child";
    beep("ok");
    show("class");
  }

  async function onLogin(event) {
    event.preventDefault();
    const username = normalizeUsername($("login-user").value);
    const password = $("login-pass").value;
    const user = loadAccounts().users[username];
    if (!user) {
      showAuthError("Account not found.");
      return;
    }
    const hash = await sha256(user.salt + password);
    if (hash !== user.hash) {
      showAuthError("Wrong password.");
      return;
    }
    saveSession({ mode: "user", username, childId: null });
    beep("ok");
    if ((user.children || []).length === 1) {
      selectChild(user.children[0].id);
      return;
    }
    if (!(user.children || []).length) {
      renderAuth("add-child");
      show("auth");
      return;
    }
    renderKids();
    show("kids");
  }

  function createChildProfile(name, classId) {
    const profiles = loadProfiles();
    const admission = classId === "admission2" || classId === "admission5";
    const custom = String(classId || "").startsWith("custom_");
    let track = "school";
    let savedClassId = classId;
    if (admission) {
      track = "admission";
      savedClassId = classId === "admission5" ? "class5" : "class2";
    } else if (classId === "courses") {
      track = "course";
      savedClassId = "courses";
    } else if (classId === "olevel" || classId === "alevel") {
      track = classId;
      savedClassId = classId;
    } else if (custom) {
      track = "custom";
    }
    const child = {
      id: makeId(),
      name,
      classId: savedClassId,
      track,
      lang: "en",
      sound: true,
      stars: 0,
      plays: {},
      best: {},
      dailyDate: "",
      dailyStars: 0,
      streak: 0,
      lastPlayDate: "",
    };
    profiles.push(child);
    saveProfiles(profiles);
    pendingChildName = "";
    pendingProfileClass = "";
    if ($("profile-name")) $("profile-name").value = "";
    classPickMode = "play";
    beep("ok");
    selectChild(child.id);
    toast(`${name} is saved in ${profileTrackLabel(child)}.`);
  }

  function askClass(from) {
    classPickMode = "play";
    classPickFrom = from || "splash";
    classPickedThisOpen = false;
    hubQuery = "";
    if ($("hub-search")) $("hub-search").value = "";
    renderClassGrid();
    show("class");
  }

  function activateChild(childId) {
    const child = loadProfiles().find((item) => item.id === childId);
    if (!child) return null;
    save();
    setActiveProfile(childId);
    state = childToState(child);
    applyLang();
    classPickedThisOpen = true;
    return child;
  }

  function selectChild(childId) {
    const child = activateChild(childId);
    if (!child) return;
    beep("tap");
    if (currentTrack() === "admission") {
      openAdmission(state.classId === "class5" ? "class5" : "class2");
      return;
    }
    renderHome();
    show("home");
  }

  function openChildTools(childId, tool) {
    const child = activateChild(childId);
    if (!child) return;
    beep("tap");
    if (tool === "certs") {
      openCertificates("kids");
      return;
    }
    openParentProgress("kids");
  }

  function logoutAccount() {
    save();
    saveSession(null);
    state = defaultState();
    applyLang();
    renderAuth("welcome");
    show("auth");
    toast("Logged out. Progress is saved.");
  }

  function continueFromSplash() {
    loadProfiles();
    const profiles = loadProfiles();
    if (!profiles.length) {
      renderKids(true);
      show("kids");
      return;
    }
    renderKids();
    show("kids");
  }

  function addSparkles() {
    const box = $("sparkles");
    if (!box) return;
    box.innerHTML = Array.from({ length: 18 }, (_, i) => {
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      const size = 3 + Math.random() * 5;
      return `<span class="spark" style="top:${top}%;left:${left}%;width:${size}px;height:${size}px;animation-delay:${i * 0.18}s"></span>`;
    }).join("");
  }

  function goHome() {
    stopPoemMusic();
    speechSynthesis.cancel();
    if (currentTrack() === "admission") {
      openAdmission(state.classId === "class5" ? "class5" : "class2");
      return;
    }
    renderHome();
    show("home");
  }

  function goBackFromHome() {
    beep("tap");
    save();
    renderKids();
    show("kids");
  }

  function goBackFromGame() {
    stopPoemMusic();
    speechSynthesis.cancel();
    if (!session) {
      goHome();
      return;
    }
    if (session.reading && session.learnKind === "story") {
      if ((session.page || 0) > 0) {
        renderStoryReader(storiesForClass(), session.game, session.index, session.page - 1);
        return;
      }
      renderStoryList(storiesForClass(), session.game);
      return;
    }
    if (session.reading && session.learnKind === "poem") {
      renderPoemList(poemsForClass(), session.game);
      return;
    }
    if (session.fromLearn === "dua") {
      startDuaLearn(session.game);
      return;
    }
    if (session.fromLearn === "roza") {
      startCardLearn(session.game, ROZA.filter((d) => d.min <= classIndex()), "roza", "روزے کی دعائیں", "Roza Duas");
      return;
    }
    if (session.fromLearn === "namaz") {
      startCardLearn(session.game, NAMAZ.filter((d) => d.min <= classIndex()), "namaz", "نماز سیکھیں", "Learn Namaz");
      return;
    }
    if (session.fromLearn === "wudu") {
      startCardLearn(session.game, WUDU.filter((d) => d.min <= classIndex()), "wudu", "وضو سیکھیں", "Learn Wudu");
      return;
    }
    if (session.fromLearn === "story") {
      startStoryLearn(session.game);
      return;
    }
    if (session.fromLearn === "poem") {
      startPoemLearn(session.game);
      return;
    }
    if (session.learn && session.learnKind === "topic") {
      if (session.teachLang && (session.step || 0) > 0) {
        renderTeachStep(session.step - 1);
        return;
      }
      if (session.teachLang) {
        session.teachLang = null;
        renderTeachLang();
        return;
      }
      if (session.fromAdmission) {
        renderAdmission();
        show("admission");
        return;
      }
      goHome();
      return;
    }
    if (session.fromLearn === "topic") {
      startTopicLesson(session.game, session.teachLang);
      return;
    }
    if (session.fromAdmission) {
      renderAdmission();
      show("admission");
      return;
    }
    goHome();
  }

  function bind() {
    $("btn-start").addEventListener("click", () => {
      beep("tap");
      continueFromSplash();
    });
    $("hub-search")?.addEventListener("input", (event) => {
      hubQuery = event.target.value || "";
      renderClassGrid();
    });
    $("btn-certificate")?.addEventListener("click", () => {
      beep("tap");
      certFrom = "result";
      renderCertificate();
      show("certificate");
    });
    $("btn-cert-back")?.addEventListener("click", () => {
      beep("tap");
      if (pendingCertificate && certFrom === "result") show("result");
      else if (certFrom === "parent") {
        renderParent();
        show("parent");
      } else if (certFrom === "kids") {
        renderKids();
        show("kids");
      } else if (certFrom === "admission" || currentTrack() === "admission") {
        openAdmission(state.classId === "class5" ? "class5" : "class2");
      } else if (currentChild()) {
        goHome();
      } else {
        renderKids();
        show("kids");
      }
    });
    $("cert-name")?.addEventListener("input", () => renderCertificate());
    $("btn-cert-download")?.addEventListener("click", () => {
      const name = (state.childName || currentChild()?.name || $("cert-name")?.value || "").trim();
      if (!name) {
        toast("Save a learner profile name before downloading a certificate.");
        return;
      }
      if ($("cert-name")) $("cert-name").value = name;
      if (!pendingCertificate) {
        toast("Score at least 80% on a topic quiz to make a new certificate.");
        return;
      }
      window.NanheCertificates.saveName(name);
      const record = window.NanheCertificates.awardOnce({ ...pendingCertificate, name, profileId: currentChild()?.id || "" });
      window.NanheCertificates.download(record);
      toast("Certificate downloaded.");
      renderCertificate();
    });
    $("btn-ask-back")?.addEventListener("click", () => {
      beep("tap");
      if (askFrom === "parent") {
        renderParent();
        show("parent");
        return;
      }
      renderKids();
      show("kids");
    });
    $("btn-back-splash").addEventListener("click", () => {
      if (classPickFrom === "home" && currentChild()) {
        renderHome();
        show("home");
        return;
      }
      renderKids();
      show("kids");
    });
    $("btn-change-class").addEventListener("click", () => {
      classPickMode = "play";
      classPickFrom = "home";
      hubQuery = "";
      if ($("hub-search")) $("hub-search").value = "";
      renderClassGrid();
      show("class");
    });
    $("btn-auth-back").addEventListener("click", () => {
      if (authView === "welcome") show("splash");
      else if (authView === "add-child") {
        renderKids();
        show("kids");
      } else renderAuth("welcome");
    });
    $("btn-kids-back").addEventListener("click", () => {
      if (!$("profile-form")?.hidden && loadProfiles().length) {
        renderKids();
        return;
      }
      if (currentChild()) {
        goHome();
        return;
      }
      show("splash");
    });
    $("btn-add-child").addEventListener("click", () => {
      renderKids(true);
    });
    $("profile-form")?.addEventListener("submit", submitProfileForm);
    $("btn-save-custom-class")?.addEventListener("click", () => {
      beep("tap");
      submitCustomClass();
    });
    $("btn-kids-ask")?.addEventListener("click", () => {
      beep("tap");
      openAskIslam("kids");
    });
    $("btn-home-progress")?.addEventListener("click", () => {
      beep("tap");
      openParentProgress("home");
    });
    $("btn-home-certs")?.addEventListener("click", () => {
      beep("tap");
      openCertificates("home");
    });
    $("btn-switch-home")?.addEventListener("click", () => {
      beep("tap");
      save();
      renderKids();
      show("kids");
    });
    $("btn-quit").addEventListener("click", goBackFromGame);
    $("btn-home-back").addEventListener("click", goBackFromHome);
    $("btn-result-back").addEventListener("click", () => {
      if (session?.fromAdmission) {
        renderAdmission();
        show("admission");
        return;
      }
      goHome();
    });
    $("btn-admission-back").addEventListener("click", () => {
      beep("tap");
      if (currentTrack() === "admission") {
        save();
        renderKids();
        show("kids");
        return;
      }
      if (!classPickedThisOpen) {
        askClass(classPickFrom);
        return;
      }
      renderHome();
      show("home");
    });
    $("btn-listen").addEventListener("click", () => {
      if (!session) return;
      if (session.reading && session.learnKind === "poem" && session.poem) {
        playPoemSong(session.poem);
        return;
      }
      if (session.learnKind === "topic" && session.teachLang) {
        speakTeach(session.listenUr || session.listenEn, session.listenEn || session.listenUr);
      } else if (session.listenUr || session.listenEn) {
        speakPair(session.listenUr || session.listenEn, session.listenEn || session.listenUr);
      } else if (session.questions && session.questions[session.index]) {
        speakPrompt(session.questions[session.index]);
      } else {
        speakPair("ایک جیسی تصویروں کی جوڑی ملاؤ۔", "Match the same pictures.");
      }
    });
    $("btn-again").addEventListener("click", () => startGame(session.game.id));
    $("btn-home").addEventListener("click", () => {
      if (session?.fromAdmission) {
        renderAdmission();
        show("admission");
        return;
      }
      goHome();
    });
    $("btn-next-game").addEventListener("click", () => {
      const id = $("btn-next-game").dataset.game;
      if (id) startGame(id);
      else goHome();
    });
    document.addEventListener("keydown", (event) => {
      if (!$("screen-game") || $("screen-game").hidden) return;
      if (!session || session.learn || session.match || session.locked) return;
      const n = Number(event.key);
      if (!n || n < 1 || n > 4) return;
      const btn = $("game-stage")?.querySelectorAll(".opt")[n - 1];
      btn?.click();
    });
    $("btn-sound").addEventListener("click", toggleSound);
    $("btn-sound-game")?.addEventListener("click", toggleSound);
    $("btn-parent").addEventListener("click", () => {
      openParentProgress("home");
    });
    $("btn-parent-admission")?.addEventListener("click", () => {
      openParentProgress("admission");
    });
    $("btn-parent-back").addEventListener("click", () => {
      if (parentFrom === "kids") {
        renderKids();
        show("kids");
        return;
      }
      goHome();
    });
    document.querySelectorAll(".chip[data-lang]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.lang = chip.dataset.lang;
        save();
        renderHome();
      });
    });
  }

  function init() {
    mascot("mascot-splash");
    mascot("mascot-home");
    mascot("mascot-result");
    mascot("mascot-kids");
    addSparkles();
    state = load();
    registerCustomCatalog();
    if (refreshDaily()) save();
    renderClassGrid();
    renderHome();
    bind();
    applyLang();
    window.addEventListener("pagehide", () => save());
    window.addEventListener("beforeunload", () => save());
    continueFromSplash();
    if (window.speechSynthesis) {
      refreshVoices();
      speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    }
  }

  init();
})();
