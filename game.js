(() => {
  const STORE_KEY = "nanhe-sitare-v1";
  const ACCOUNTS_KEY = "nanhe-sitare-accounts-v1";
  const SESSION_KEY = "nanhe-sitare-session-v1";

  const CLASSES = [
    { id: "playgroup", ur: "پلے گروپ", en: "Playgroup", age: "3–4 سال", emoji: "🧸", rounds: 5 },
    { id: "nursery", ur: "نرسری", en: "Nursery", age: "4–5 سال", emoji: "🌱", rounds: 6 },
    { id: "kg", ur: "کے جی", en: "KG", age: "5–6 سال", emoji: "🌼", rounds: 7 },
    { id: "class1", ur: "جماعت اول", en: "Class 1", age: "6–7 سال", emoji: "📘", rounds: 8 },
    { id: "class2", ur: "جماعت دوم", en: "Class 2", age: "7–8 سال", emoji: "📗", rounds: 8 },
    { id: "class3", ur: "جماعت سوم", en: "Class 3", age: "8–9 سال", emoji: "📙", rounds: 9 },
    { id: "class4", ur: "جماعت چہارم", en: "Class 4", age: "9–10 سال", emoji: "📕", rounds: 10 },
    { id: "class5", ur: "جماعت پنجم", en: "Class 5", age: "10–11 سال", emoji: "📓", rounds: 10 },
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
    <svg class="mascot-svg" viewBox="0 0 200 200" aria-hidden="true">
      <ellipse cx="100" cy="178" rx="48" ry="10" fill="rgba(15,92,50,0.18)"/>
      <circle cx="100" cy="108" r="62" fill="#ffcc4d" stroke="#f0b429" stroke-width="4"/>
      <polygon points="100,16 113,48 146,48 120,68 130,100 100,80 70,100 80,68 54,48 87,48" fill="#ffe08a" stroke="#e0a100" stroke-width="3"/>
      <circle cx="78" cy="104" r="11" fill="#1c3328" class="blink"/>
      <circle cx="122" cy="104" r="11" fill="#1c3328" class="blink"/>
      <circle cx="82" cy="100" r="3.4" fill="#fff"/>
      <circle cx="126" cy="100" r="3.4" fill="#fff"/>
      <ellipse cx="68" cy="122" rx="11" ry="7" fill="#ff8f8f"/>
      <ellipse cx="132" cy="122" rx="11" ry="7" fill="#ff8f8f"/>
      <path d="M80 132 Q100 150 120 132" fill="none" stroke="#b85a1a" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M56 150 Q100 178 144 150" fill="#1f8a4c"/>
      <circle cx="100" cy="158" r="8" fill="#ffe08a" stroke="#e0a100" stroke-width="2"/>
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
    lang: "both",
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
  let classPickMode = "play";
  let classPickFrom = "splash";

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
    return { ...defaultState(), ...readJson(STORE_KEY, {}) };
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
    const user = currentUser();
    const sess = loadSession();
    if (!user || !sess?.childId) return null;
    return (user.children || []).find((child) => child.id === sess.childId) || null;
  }

  function childToState(child) {
    return {
      ...defaultState(),
      classId: child.classId || "playgroup",
      lang: child.lang || "both",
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
    const sess = loadSession();
    if (sess?.mode === "user") {
      const child = currentChild();
      if (child) return childToState(child);
    }
    if (sess?.mode === "guest") return loadGuest();
    return defaultState();
  }

  function save() {
    const sess = loadSession();
    if (sess?.mode === "user") {
      const data = loadAccounts();
      const user = data.users[sess.username];
      const child = user?.children?.find((item) => item.id === sess.childId);
      if (child) {
        applyStateToChild(child);
        saveAccounts(data);
      }
      return;
    }
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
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

  function classIndex() {
    return Math.max(0, CLASSES.findIndex((c) => c.id === state.classId));
  }

  function currentClass() {
    return CLASSES[classIndex()] || CLASSES[0];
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
    if (before < 9 && state.dailyStars >= 9) toast("آج کا ہدف پورا! Today's goal complete!");
  }

  function show(name) {
    document.querySelectorAll(".screen").forEach((el) => {
      const on = el.dataset.screen === name;
      el.classList.toggle("active", on);
      el.hidden = !on;
    });
    window.scrollTo(0, 0);
  }

  function applyLang() {
    document.body.classList.remove("lang-ur", "lang-en", "lang-both");
    document.body.classList.add("lang-" + state.lang);
    document.documentElement.lang = state.lang === "en" ? "en" : "ur";
    document.documentElement.dir = state.lang === "en" ? "ltr" : "rtl";
    document.querySelectorAll(".chip[data-lang]").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.lang === state.lang);
    });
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
      const wantsUrdu = /[\u0600-\u06FF]/.test(primary);
      const urduVoice = findVoice(["ur", "ar"]);
      const englishVoice = findVoice(["en"]);
      let spoken = primary || fallback;
      let voice = wantsUrdu ? urduVoice : englishVoice;
      if (wantsUrdu && !urduVoice) {
        spoken = fallback || primary;
        voice = englishVoice;
        if (!warnedNoUrduVoice && fallback) {
          warnedNoUrduVoice = true;
          toast("اردو آواز نہیں ملی، انگریزی میں سنایا جا رہا ہے۔");
        }
      }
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
    if (state.lang === "en") speak(enText, enText);
    else if (state.lang === "ur") speak(urText, enText);
    else speak(urText + ". " + enText, enText);
  }

  function promptSpeech(q) {
    if (state.lang === "en") return { ur: q.promptEn, en: q.promptEn };
    if (state.lang === "ur") return { ur: q.promptUr, en: q.promptEn };
    return { ur: q.promptUr + ". " + q.promptEn, en: q.promptEn };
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
      toast("پہلے آواز چالو کریں۔ Turn sound on first.");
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
      musicBtn.textContent = poemAudio.music ? "موسیقی بند · Stop music" : "موسیقی چلائیں · Play music";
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
          visual: { type: "emoji", value: item.emoji },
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

  function buildQuestions(gameId) {
    const rounds = currentClass().rounds;
    const qs = [];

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
      for (let i = 0; i < 20; i++) {
        const tens = 1 + Math.floor(Math.random() * 9);
        const ones = Math.floor(Math.random() * 10);
        pairs.push({ id: `${tens}${ones}-${i}`, n: tens * 10 + ones, tens, ones });
      }
      uniqueItems(pairs, Math.min(currentClass().rounds, pairs.length)).forEach((item) => {
        const askTens = Math.random() > 0.5;
        const answer = askTens ? item.tens : item.ones;
        qs.push({
          promptUr: askTens ? `${toUrduNum(item.n)} میں کتنی دہائیاں ہیں؟` : `${toUrduNum(item.n)} میں کتنی اکائیاں ہیں؟`,
          promptEn: askTens ? `How many tens are in ${item.n}?` : `How many ones are in ${item.n}?`,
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
        return `<button class="opt ${opt.hex ? "color-opt" : ""}" type="button" data-id="${opt.id}">
          ${swatch}${emoji}
          <span class="o-ur">${opt.ur}</span>
          <span class="o-en${same ? " o-en-same" : ""}">${opt.en || opt.ur}</span>
        </button>`;
      })
      .join("")}</div>`;
  }

  function startGame(gameId) {
    const game = GAMES.find((g) => g.id === gameId);
    if (gameId === "match") {
      startMatch(game);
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
    if (gameId === "stories") {
      startStoryLearn(game);
      return;
    }
    if (gameId === "poems") {
      startPoemLearn(game);
      return;
    }
    beginQuiz(game);
  }

  function beginQuiz(game) {
    stopPoemMusic();
    const fromLearn = session && session.game && session.game.id === game.id && session.learn
      ? (session.learnKind || (game.id === "dua" ? "dua" : null))
      : null;
    session = {
      game,
      questions: buildQuestions(game.id),
      index: 0,
      score: 0,
      locked: false,
      fromLearn,
    };
    $("game-title").textContent = state.lang === "en" ? game.en : game.ur;
    show("game");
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
              <button class="btn btn-leaf dua-listen" type="button" data-i="${i}">سنیں · Listen</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-dua-quiz" type="button">
        <span class="ur">اب کھیل کھیلیں</span>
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
              <button class="btn btn-leaf dua-listen" type="button" data-i="${i}">سنیں · Listen</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-card-quiz" type="button">
        <span class="ur">اب کھیل کھیلیں</span>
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
              <button class="btn btn-leaf story-open" type="button" data-i="${i}">پڑھیں · Read</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-story-quiz" type="button">
        <span class="ur">اب کھیل کھیلیں</span>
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
        <button class="btn btn-leaf" id="btn-story-listen" type="button">سنیں · Listen</button>
        ${last ? "" : `<button class="btn btn-sun" id="btn-story-next" type="button">آگے · Next</button>`}
        <button class="btn btn-coral" id="btn-story-back" type="button">کہانیاں · Stories</button>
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
              <button class="btn btn-leaf poem-open" type="button" data-i="${i}">گائیں · Sing</button>
            </article>`
          )
          .join("")}
      </div>
      <button class="btn btn-sun btn-xl" id="btn-poem-quiz" type="button">
        <span class="ur">اب کھیل کھیلیں</span>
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
        <button class="btn btn-sun" id="btn-poem-sing" type="button">گانا · Sing</button>
        <button class="btn btn-leaf" id="btn-poem-listen" type="button">سنیں · Listen</button>
        <button class="btn btn-leaf" id="btn-poem-music" type="button">موسیقی · Music</button>
        <button class="btn btn-coral" id="btn-poem-back" type="button">نظمیں · Poems</button>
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
        toast("پہلے آواز چالو کریں۔ Turn sound on first.");
        return;
      }
      if (poemAudio.playing && poemAudio.music) {
        poemAudio.music = false;
        window.PoemSongs.setMusic(false);
        $("btn-poem-music").textContent = "موسیقی چلائیں · Play music";
      } else if (poemAudio.playing) {
        poemAudio.music = true;
        window.PoemSongs.setMusic(true);
        $("btn-poem-music").textContent = "موسیقی بند · Stop music";
      } else {
        playPoemSong(poem, { voice: false, music: true });
      }
    });
    $("btn-poem-music").textContent = "موسیقی بند · Stop music";
    $("btn-poem-back").addEventListener("click", () => renderPoemList(poems, game));
  }

  function renderQuestion() {
    const q = session.questions[session.index];
    const total = session.questions.length;
    $("progress-bar").style.width = `${(session.index / total) * 100}%`;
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
    session = { game, match: { cards, open: [], done: 0, pairCount, lock: false, moves: 0 }, score: 0 };
    $("game-title").textContent = state.lang === "en" ? game.en : game.ur;
    $("progress-bar").style.width = "0%";
    $("progress-label").textContent = `0 / ${pairCount}`;
    show("game");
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
    const next = recommendedGame();
    const nextBtn = $("btn-next-game");
    if (nextBtn && next) {
      nextBtn.hidden = false;
      nextBtn.dataset.game = next.id;
      nextBtn.querySelector("span[dir='rtl']").textContent = `اگلا سبق: ${next.ur}`;
      nextBtn.querySelector("span[dir='ltr']").textContent = `Next: ${next.en}`;
    }
    $("star-count").textContent = state.stars;
    $("result-title").textContent = ratio === 1 ? "زبردست!" : "شاباش!";
    $("result-sub").innerHTML =
      ratio === 1
        ? '<span dir="rtl">آپ نے سب درست کیے</span><span dir="ltr">Perfect!</span>'
        : '<span dir="rtl">اچھی کوشش</span><span dir="ltr">Good try!</span>';
    $("result-stars").textContent = "⭐".repeat(stars);
    $("result-score").textContent = `${score} / ${total}`;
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

  function renderClassGrid() {
    $("class-grid").innerHTML = CLASSES.map(
      (c) => `<button class="class-card" type="button" data-class="${c.id}">
        <span class="emoji">${c.emoji}</span>
        <h3>${c.ur}</h3>
        <p>${c.en} · ${c.age}</p>
      </button>`
    ).join("");
    $("class-grid").querySelectorAll("[data-class]").forEach((btn) => {
      btn.addEventListener("click", () => {
        beep("tap");
        if (classPickMode === "new-child") {
          createChildProfile(pendingChildName, btn.dataset.class);
          return;
        }
        state.classId = btn.dataset.class;
        save();
        renderHome();
        show("home");
      });
    });
  }

  function renderHome() {
    const cls = currentClass();
    const sess = loadSession();
    const childLabel = $("home-child-label");
    if (childLabel) {
      childLabel.textContent = state.childName
        ? state.childName
        : sess?.mode === "guest"
          ? state.lang === "en"
            ? "Guest"
            : "مہمان"
          : "";
    }
    $("home-class-label").textContent =
      state.lang === "en" ? `${cls.en} · ${cls.age}` : `${cls.ur} · ${cls.age}`;
    $("star-count").textContent = state.stars;
    $("btn-sound").textContent = state.sound ? "🔊" : "🔇";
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
              <span class="ur">آج کا سبق: ${lesson.ur}</span>
              <span class="en">Today's lesson: ${lesson.en}</span>
            </button>`
          : ""
      }
    `;
    $("btn-today-lesson")?.addEventListener("click", () => {
      beep("tap");
      startGame(lesson.id);
    });
    const idx = classIndex();
    $("game-sections").innerHTML = GAME_GROUPS.map((group) => {
      const games = GAMES.filter((g) => g.min <= idx && g.group === group.id);
      if (!games.length) return "";
      return `<section class="game-section">
        <h3 class="section-title"><span dir="rtl">${group.ur}</span><span dir="ltr">${group.en}</span></h3>
        <div class="game-grid">
          ${games
            .map((g) => {
              const best = state.best[g.id] || 0;
              const plays = state.plays[g.id] || 0;
              const badge = plays ? `<span class="badge">⭐ ${best}</span>` : "";
              return `<button class="game-card" type="button" data-game="${g.id}" style="background:${g.tint}">
                ${badge}
                <span class="emoji">${g.emoji}</span>
                <h3>${g.ur}</h3>
                <p>${g.en}</p>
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
  }

  function renderParent() {
    if (refreshDaily()) save();
    const cls = currentClass();
    const rows = GAMES.filter((g) => g.min <= classIndex())
      .map((g) => {
        const plays = state.plays[g.id] || 0;
        const best = state.best[g.id] || 0;
        return `<li><b dir="rtl">${g.ur}</b><span dir="ltr">${g.en} · ${plays} plays · best ${best}</span></li>`;
      })
      .join("");
    const sess = loadSession();
    const accountLine =
      sess?.mode === "user"
        ? `<p>اکاؤنٹ: <b dir="ltr">${sess.username}</b>${state.childName ? ` · بچہ: <b>${state.childName}</b>` : ""}</p>`
        : `<p>آپ مہمان کے طور پر کھیل رہے ہیں۔ پیش رفت صرف اسی فون یا کمپیوٹر پر محفوظ ہے۔</p>`;
    $("parent-card").innerHTML = `
      <div class="stat-row">
        <div class="stat"><b>${state.stars}</b><span>کل ستارے</span></div>
        <div class="stat"><b>${cls.ur}</b><span>${cls.en}</span></div>
        <div class="stat"><b>${state.dailyStars || 0}</b><span>آج کے ستارے</span></div>
        <div class="stat"><b>${state.streak || 0}</b><span>دن کی لڑی</span></div>
      </div>
      <h3>اکاؤنٹ اور پیش رفت</h3>
      ${accountLine}
      <p>ستارے، جماعت اور ہر کھیل کا بہترین اسکور خود محفوظ ہو جاتا ہے۔</p>
      <h3>اس کھیل کے بارے میں</h3>
      <p>ننھے ستارے پلے گروپ سے جماعت پنجم کے پاکستانی بچوں کے لیے ہے۔ جماعت دوم اور سوم میں انگریزی، اردو، حساب، معلومات عامہ اور اسلامیات ہیں۔ جماعت چہارم اور پنجم میں سائنس اور معاشرتی علوم بھی ہیں۔ آواز والے بٹن سے بچہ سوال سن سکتا ہے۔</p>
      <h3>پیش رفت</h3>
      <ul>${rows}</ul>
      <h3>مشق کی ضرورت</h3>
      <p>${
        unlockedGames()
          .slice()
          .sort((a, b) => (state.plays[a.id] || 0) - (state.plays[b.id] || 0) || (state.best[a.id] || 0) - (state.best[b.id] || 0))
          .slice(0, 3)
          .map((g) => `${g.ur} · ${g.en}`)
          .join(" ، ")
      }</p>
      <div class="auth-actions">
        ${
          sess?.mode === "user"
            ? `<button class="btn btn-leaf" id="btn-switch-child" type="button">بچہ بدلیں · Switch child</button>
               <button class="btn btn-sun" id="btn-logout" type="button">لاگ آؤٹ · Log out</button>`
            : `<button class="btn btn-leaf" id="btn-parent-login" type="button">اکاؤنٹ بنائیں / لاگ ان · Account</button>`
        }
        <button class="btn btn-coral" id="btn-reset" type="button">پیش رفت مٹائیں · Reset progress</button>
      </div>
    `;
    $("btn-reset").addEventListener("click", () => {
      if (confirm("ساری پیش رفت مٹانی ہے؟")) {
        const keep = { classId: state.classId, lang: state.lang, sound: state.sound, childName: state.childName };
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
    $("btn-logout")?.addEventListener("click", logoutAccount);
    $("btn-parent-login")?.addEventListener("click", () => {
      renderAuth("welcome");
      show("auth");
    });
  }

  function renderAuth(view = "welcome") {
    authView = view;
    const card = $("auth-card");
    const title = $("auth-title");
    if (view === "login") {
      title.innerHTML = "لاگ ان<br /><small>Log in</small>";
      card.innerHTML = `
        <h3>واپس خوش آمدید</h3>
        <p class="auth-lead"><span dir="rtl">اپنا اکاؤنٹ کھولیں اور پیش رفت جاری رکھیں۔</span><span dir="ltr">Open your account and keep the saved progress.</span></p>
        <form class="auth-form" id="login-form">
          <div class="field">
            <label>یوزر نیم<small>Username</small></label>
            <input id="login-user" name="username" autocomplete="username" maxlength="20" />
          </div>
          <div class="field">
            <label>پاس ورڈ<small>Password</small></label>
            <input id="login-pass" name="password" type="password" autocomplete="current-password" maxlength="40" />
          </div>
          <p class="auth-error" id="auth-error"></p>
          <div class="auth-actions">
            <button class="btn btn-sun" type="submit">لاگ ان · Log in</button>
          </div>
        </form>
        <button class="text-btn auth-switch" id="btn-go-signup" type="button"><span dir="rtl">نیا اکاؤنٹ بنائیں</span><span dir="ltr">Create an account</span></button>
      `;
      $("login-form").addEventListener("submit", onLogin);
      $("btn-go-signup").addEventListener("click", () => renderAuth("signup"));
      return;
    }
    if (view === "signup") {
      title.innerHTML = "نیا اکاؤنٹ<br /><small>Create account</small>";
      card.innerHTML = `
        <h3>خاندانی اکاؤنٹ</h3>
        <p class="auth-lead"><span dir="rtl">والدین اکاؤنٹ بنائیں، پھر بچے کا نام لکھیں۔</span><span dir="ltr">A parent creates the account, then adds the child.</span></p>
        <form class="auth-form" id="signup-form">
          <div class="field">
            <label>یوزر نیم<small>Username, 3 to 20 letters or numbers</small></label>
            <input id="signup-user" name="username" autocomplete="username" maxlength="20" />
          </div>
          <div class="field">
            <label>پاس ورڈ<small>Password, at least 4 characters</small></label>
            <input id="signup-pass" name="password" type="password" autocomplete="new-password" maxlength="40" />
          </div>
          <div class="field">
            <label>بچے کا نام<small>Child name</small></label>
            <input id="signup-child" name="child" maxlength="20" dir="auto" />
          </div>
          <p class="auth-error" id="auth-error"></p>
          <div class="auth-actions">
            <button class="btn btn-leaf" type="submit">اکاؤنٹ بنائیں · Create account</button>
          </div>
        </form>
        <button class="text-btn auth-switch" id="btn-go-login" type="button"><span dir="rtl">پہلے سے اکاؤنٹ ہے؟ لاگ ان</span><span dir="ltr">Already have an account? Log in</span></button>
      `;
      $("signup-form").addEventListener("submit", onSignup);
      $("btn-go-login").addEventListener("click", () => renderAuth("login"));
      return;
    }
    if (view === "add-child") {
      title.innerHTML = "نیا بچہ<br /><small>Add a child</small>";
      card.innerHTML = `
        <h3>بچے کا نام</h3>
        <p class="auth-lead"><span dir="rtl">ہر بچے کی اپنی پیش رفت الگ محفوظ ہوگی۔</span><span dir="ltr">Each child keeps separate saved progress.</span></p>
        <form class="auth-form" id="child-form">
          <div class="field">
            <label>بچے کا نام<small>Child name</small></label>
            <input id="new-child-name" maxlength="20" dir="auto" />
          </div>
          <p class="auth-error" id="auth-error"></p>
          <div class="auth-actions">
            <button class="btn btn-leaf" type="submit">جماعت چنیں · Choose class</button>
          </div>
        </form>
      `;
      $("child-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const name = $("new-child-name").value.trim();
        if (name.length < 1) {
          showAuthError("بچے کا نام لکھیں۔ Write the child name.");
          return;
        }
        pendingChildName = name;
        classPickMode = "new-child";
        show("class");
      });
      return;
    }
    title.innerHTML = "اکاؤنٹ<br /><small>Account</small>";
    card.innerHTML = `
      <h3>پیش رفت محفوظ کریں</h3>
      <p class="auth-lead"><span dir="rtl">اکاؤنٹ بنائیں تاکہ ستارے اور اسکور محفوظ رہیں۔</span><span dir="ltr">Create an account so stars and scores stay saved.</span></p>
      <div class="auth-actions">
        <button class="btn btn-leaf" id="btn-open-signup" type="button">نیا اکاؤنٹ · Create account</button>
        <button class="btn btn-sun" id="btn-open-login" type="button">لاگ ان · Log in</button>
        <button class="btn btn-coral" id="btn-guest" type="button">بغیر اکاؤنٹ کھیلیں · Play as guest</button>
      </div>
    `;
    $("btn-open-signup").addEventListener("click", () => renderAuth("signup"));
    $("btn-open-login").addEventListener("click", () => renderAuth("login"));
    $("btn-guest").addEventListener("click", startGuest);
  }

  function renderKids() {
    const user = currentUser();
    const grid = $("kid-grid");
    if (!user) {
      renderAuth("welcome");
      show("auth");
      return;
    }
    const children = user.children || [];
    grid.innerHTML = children
      .map((child) => {
        const cls = CLASSES.find((item) => item.id === child.classId) || CLASSES[0];
        return `<button class="kid-card" type="button" data-child="${child.id}">
          <span class="emoji">${cls.emoji}</span>
          <h3>${child.name}</h3>
          <p>${cls.ur} · ⭐ ${child.stars || 0}</p>
        </button>`;
      })
      .join("");
    grid.querySelectorAll("[data-child]").forEach((btn) => {
      btn.addEventListener("click", () => selectChild(btn.dataset.child));
    });
  }

  function startGuest() {
    saveSession({ mode: "guest" });
    state = loadGuest();
    applyLang();
    beep("tap");
    if (localStorage.getItem(STORE_KEY)) {
      renderHome();
      show("home");
    } else {
      classPickMode = "play";
      classPickFrom = "splash";
      show("class");
    }
  }

  async function onSignup(event) {
    event.preventDefault();
    const username = normalizeUsername($("signup-user").value);
    const password = $("signup-pass").value;
    const childName = $("signup-child").value.trim();
    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      showAuthError("یوزر نیم 3 سے 20 حروف یا نمبر کا ہو۔ Use 3-20 letters or numbers.");
      return;
    }
    if (password.length < 4) {
      showAuthError("پاس ورڈ کم از کم 4 حروف کا ہو۔ Password needs at least 4 characters.");
      return;
    }
    if (!childName) {
      showAuthError("بچے کا نام لکھیں۔ Write the child name.");
      return;
    }
    const data = loadAccounts();
    if (data.users[username]) {
      showAuthError("یہ یوزر نیم پہلے سے موجود ہے۔ That username is already taken.");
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
      showAuthError("اکاؤنٹ نہیں ملا۔ Account not found.");
      return;
    }
    const hash = await sha256(user.salt + password);
    if (hash !== user.hash) {
      showAuthError("پاس ورڈ غلط ہے۔ Wrong password.");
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
    const sess = loadSession();
    if (!sess || sess.mode !== "user") return;
    const data = loadAccounts();
    const user = data.users[sess.username];
    if (!user) return;
    const guest = loadGuest();
    const importGuest = !(user.children || []).length && localStorage.getItem(STORE_KEY);
    const child = {
      id: makeId(),
      name,
      classId,
      lang: importGuest ? guest.lang : "both",
      sound: importGuest ? guest.sound : true,
      stars: importGuest ? guest.stars || 0 : 0,
      plays: importGuest ? guest.plays || {} : {},
      best: importGuest ? guest.best || {} : {},
      dailyDate: importGuest ? guest.dailyDate || "" : "",
      dailyStars: importGuest ? guest.dailyStars || 0 : 0,
      streak: importGuest ? guest.streak || 0 : 0,
      lastPlayDate: importGuest ? guest.lastPlayDate || "" : "",
    };
    user.children = user.children || [];
    user.children.push(child);
    saveAccounts(data);
    if (importGuest) localStorage.removeItem(STORE_KEY);
    pendingChildName = "";
    classPickMode = "play";
    selectChild(child.id);
    if (importGuest) toast("پرانی پیش رفت اس بچے کے ساتھ محفوظ ہو گئی۔");
  }

  function selectChild(childId) {
    const sess = loadSession();
    if (!sess || sess.mode !== "user") return;
    saveSession({ ...sess, childId });
    const child = currentChild();
    if (!child) return;
    state = childToState(child);
    applyLang();
    renderHome();
    show("home");
    beep("tap");
  }

  function logoutAccount() {
    save();
    saveSession(null);
    state = defaultState();
    applyLang();
    renderAuth("welcome");
    show("auth");
    toast("لاگ آؤٹ ہو گیا۔ پیش رفت محفوظ ہے۔");
  }

  function continueFromSplash() {
    const sess = loadSession();
    if (sess?.mode === "user") {
      const user = currentUser();
      if (!user) {
        saveSession(null);
        renderAuth("welcome");
        show("auth");
        return;
      }
      if (sess.childId && currentChild()) {
        state = load();
        applyLang();
        renderHome();
        show("home");
        return;
      }
      if ((user.children || []).length) {
        renderKids();
        show("kids");
        return;
      }
      renderAuth("add-child");
      show("auth");
      return;
    }
    if (sess?.mode === "guest") {
      state = loadGuest();
      applyLang();
      if (localStorage.getItem(STORE_KEY)) {
        renderHome();
        show("home");
      } else {
        classPickMode = "play";
        classPickFrom = "splash";
        show("class");
      }
      return;
    }
    renderAuth("welcome");
    show("auth");
  }

  function addSparkles() {
    const box = $("sparkles");
    box.innerHTML = Array.from({ length: 12 }, (_, i) => {
      const top = 8 + Math.random() * 40;
      const left = Math.random() * 100;
      return `<span class="spark" style="top:${top}%;left:${left}%;animation-delay:${i * 0.2}s">✨</span>`;
    }).join("");
  }

  function goHome() {
    stopPoemMusic();
    speechSynthesis.cancel();
    renderHome();
    show("home");
  }

  function goBackFromHome() {
    beep("tap");
    if (currentUser()) {
      renderKids();
      show("kids");
      return;
    }
    classPickMode = "play";
    classPickFrom = "home";
    show("class");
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
    if (session.fromLearn === "story") {
      startStoryLearn(session.game);
      return;
    }
    if (session.fromLearn === "poem") {
      startPoemLearn(session.game);
      return;
    }
    goHome();
  }

  function bind() {
    $("btn-start").addEventListener("click", () => {
      beep("tap");
      continueFromSplash();
    });
    $("btn-back-splash").addEventListener("click", () => {
      if (classPickMode === "new-child") {
        const user = currentUser();
        if (user && (user.children || []).length) {
          renderKids();
          show("kids");
        } else {
          renderAuth(user ? "add-child" : "signup");
          show("auth");
        }
        return;
      }
      if (classPickFrom === "home") {
        renderHome();
        show("home");
        return;
      }
      show("splash");
    });
    $("btn-change-class").addEventListener("click", () => {
      classPickMode = "play";
      classPickFrom = "home";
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
      if (currentChild()) {
        renderHome();
        show("home");
      } else show("splash");
    });
    $("btn-add-child").addEventListener("click", () => {
      renderAuth("add-child");
      show("auth");
    });
    $("btn-logout-kids").addEventListener("click", logoutAccount);
    $("btn-quit").addEventListener("click", goBackFromGame);
    $("btn-home-back").addEventListener("click", goBackFromHome);
    $("btn-result-back").addEventListener("click", goHome);
    $("btn-listen").addEventListener("click", () => {
      if (!session) return;
      if (session.reading && session.learnKind === "poem" && session.poem) {
        playPoemSong(session.poem);
        return;
      }
      if (session.listenUr || session.listenEn) {
        speakPair(session.listenUr || session.listenEn, session.listenEn || session.listenUr);
      } else if (session.questions && session.questions[session.index]) {
        speakPrompt(session.questions[session.index]);
      } else {
        speakPair("ایک جیسی تصویروں کی جوڑی ملاؤ۔", "Match the same pictures.");
      }
    });
    $("btn-again").addEventListener("click", () => startGame(session.game.id));
    $("btn-home").addEventListener("click", goHome);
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
    $("btn-sound").addEventListener("click", () => {
      state.sound = !state.sound;
      save();
      $("btn-sound").textContent = state.sound ? "🔊" : "🔇";
      if (!state.sound) {
        speechSynthesis.cancel();
        stopPoemMusic();
      }
    });
    $("btn-parent").addEventListener("click", () => {
      renderParent();
      show("parent");
    });
    $("btn-parent-back").addEventListener("click", () => {
      renderHome();
      show("home");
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
    addSparkles();
    state = load();
    if (refreshDaily()) save();
    renderClassGrid();
    renderHome();
    bind();
    applyLang();
    if (window.speechSynthesis) {
      refreshVoices();
      speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    }
  }

  init();
})();
