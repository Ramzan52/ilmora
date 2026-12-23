(() => {
  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function urNum(n) {
    return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  }

  function numOpts(answer, spread) {
    const opts = new Set([answer]);
    let guard = 0;
    while (opts.size < 4 && guard < 40) {
      const delta = Math.floor(Math.random() * (spread * 2 + 1)) - spread;
      const next = answer + (delta === 0 ? 1 : delta);
      if (next >= 0) opts.add(next);
      guard += 1;
    }
    return shuffle([...opts]).map((num) => ({ id: String(num), ur: urNum(num), en: String(num) }));
  }

  function choice(promptEn, promptUr, visual, answerId, options) {
    return { promptEn, promptUr, visual, answerId, options: shuffle(options) };
  }

  function eq(text) {
    return { type: "equation", text };
  }

  function emoji(value) {
    return { type: "emoji", value };
  }

  function q(min, promptEn, promptUr, emojiValue, answer, options) {
    return {
      min,
      promptEn,
      promptUr,
      visual: emoji(emojiValue),
      answer,
      options: options.map(([id, en, ur]) => ({ id, en, ur: ur || en })),
    };
  }

  function rand(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function uniquePush(list, item, key) {
    if (!list.some((x) => x[key] === item[key])) list.push(item);
  }

  const BANKS = {
    colors: [
      q(3, "Which colour do we get when we mix red and yellow?", "سرخ اور پیلا ملانے سے کون سا رنگ بنتا ہے؟", "🎨", "orange", [["orange", "Orange", "نارنجی"], ["green", "Green", "سبز"], ["purple", "Purple", "جامنی"], ["brown", "Brown", "بھورا"]]),
      q(3, "Which colour do we get when we mix blue and yellow?", "نیلا اور پیلا ملانے سے کون سا رنگ بنتا ہے؟", "🎨", "green", [["green", "Green", "سبز"], ["orange", "Orange", "نارنجی"], ["pink", "Pink", "گلابی"], ["black", "Black", "کالا"]]),
      q(3, "Which of these is a primary colour?", "ان میں سے بنیادی رنگ کون سا ہے؟", "🔴", "red", [["red", "Red", "سرخ"], ["green", "Green", "سبز"], ["orange", "Orange", "نارنجی"], ["pink", "Pink", "گلابی"]]),
      q(3, "What colour is the sky on a clear day?", "صاف دن میں آسمان کا رنگ کیا ہوتا ہے؟", "🌤️", "blue", [["blue", "Blue", "نیلا"], ["green", "Green", "سبز"], ["red", "Red", "سرخ"], ["brown", "Brown", "بھورا"]]),
      q(3, "Which colour is made by mixing red and blue?", "سرخ اور نیلا ملانے سے کون سا رنگ بنتا ہے؟", "🎨", "purple", [["purple", "Purple", "جامنی"], ["green", "Green", "سبز"], ["yellow", "Yellow", "پیلا"], ["white", "White", "سفید"]]),
      q(3, "Leaves are usually which colour?", "پتے عام طور پر کس رنگ کے ہوتے ہیں؟", "🍃", "green", [["green", "Green", "سبز"], ["blue", "Blue", "نیلا"], ["pink", "Pink", "گلابی"], ["grey", "Grey", "سرمئی"]]),
      q(4, "White light can be split into how many rainbow colours?", "سفید روشنی قوس قزح کے کتنے رنگوں میں بٹتی ہے؟", "🌈", "7", [["7", "Seven", "سات"], ["3", "Three", "تین"], ["5", "Five", "پانچ"], ["10", "Ten", "دس"]]),
      q(4, "Which colour is not a primary colour?", "کون سا رنگ بنیادی نہیں ہے؟", "🎨", "green", [["green", "Green", "سبز"], ["red", "Red", "سرخ"], ["blue", "Blue", "نیلا"], ["yellow", "Yellow", "پیلا"]]),
      q(4, "If we mix all primary colours of light, we get which colour?", "روشنی کے تمام بنیادی رنگ ملانے سے کون سا رنگ بنتا ہے؟", "💡", "white", [["white", "White", "سفید"], ["black", "Black", "کالا"], ["brown", "Brown", "بھورا"], ["grey", "Grey", "سرمئی"]]),
      q(5, "An object looks red because it reflects which colour?", "کوئی چیز سرخ اس لیے نظر آتی ہے کہ وہ کون سا رنگ منعکس کرتی ہے؟", "🍎", "red", [["red", "Red light", "سرخ روشنی"], ["blue", "Blue light", "نیلی روشنی"], ["green", "Green light", "سبز روشنی"], ["none", "No light", "کوئی روشنی نہیں"]]),
      q(5, "Which pair are complementary colours on a colour wheel?", "رنگوں کے پہیے پر کون سا جوڑا ایک دوسرے کا مخالف ہے؟", "🎨", "rb", [["rb", "Red and green", "سرخ اور سبز"], ["ry", "Red and yellow", "سرخ اور پیلا"], ["bw", "Blue and white", "نیلا اور سفید"], ["bk", "Black and brown", "کالا اور بھورا"]]),
      q(6, "The three primary colours of light are red, green and ___.", "روشنی کے تین بنیادی رنگ سرخ، سبز اور ___ ہیں۔", "💡", "blue", [["blue", "Blue", "نیلا"], ["yellow", "Yellow", "پیلا"], ["black", "Black", "کالا"], ["brown", "Brown", "بھورا"]]),
      q(6, "A prism splits white light because different colours bend by ___ amounts.", "منشور سفید روشنی کو اس لیے توڑتا ہے کہ مختلف رنگ ___ مقدار میں مڑتے ہیں۔", "🔺", "diff", [["diff", "Different", "مختلف"], ["same", "The same", "ایک جیسی"], ["zero", "Zero", "صفر"], ["sound", "Sound", "آواز"]]),
      q(7, "Which colour of light has the longest wavelength in the visible spectrum?", "نظر آنے والی روشنی میں کس رنگ کی طول موج سب سے لمبی ہوتی ہے؟", "🌈", "red", [["red", "Red", "سرخ"], ["violet", "Violet", "بنفشی"], ["blue", "Blue", "نیلا"], ["green", "Green", "سبز"]]),
      q(7, "Pigment mixing of cyan, magenta and yellow is used in ___.", "سیان، میجنٹا اور پیلے رنگوں کا ملاپ کس میں استعمال ہوتا ہے؟", "🖨️", "print", [["print", "Colour printing", "رنگین چھپائی"], ["sound", "Making sound", "آواز بنانا"], ["magnet", "Magnets", "مقناطیس"], ["heat", "Only heating", "صرف گرمی"]]),
    ],
    shapes: [
      q(3, "How many sides does a triangle have?", "مثلث کی کتنی ضلعیں ہوتی ہیں؟", "🔺", "3", [["3", "3", "۳"], ["4", "4", "۴"], ["5", "5", "۵"], ["2", "2", "۲"]]),
      q(3, "Which shape has no corners?", "کس شکل کے کونے نہیں ہوتے؟", "⚪", "circle", [["circle", "Circle", "دائرہ"], ["square", "Square", "مربع"], ["triangle", "Triangle", "مثلث"], ["rectangle", "Rectangle", "مستطیل"]]),
      q(3, "A square has how many equal sides?", "مربع کی کتنی برابر ضلعیں ہوتی ہیں؟", "⬛", "4", [["4", "4", "۴"], ["3", "3", "۳"], ["2", "2", "۲"], ["6", "6", "۶"]]),
      q(3, "Which shape looks like a door?", "کون سی شکل دروازے جیسی ہوتی ہے؟", "🚪", "rect", [["rect", "Rectangle", "مستطیل"], ["circle", "Circle", "دائرہ"], ["triangle", "Triangle", "مثلث"], ["oval", "Oval", "بیضوی"]]),
      q(4, "A rectangle has how many right angles?", "مستطیل میں کتنے قائمہ زاویے ہوتے ہیں؟", "▭", "4", [["4", "4", "۴"], ["3", "3", "۳"], ["2", "2", "۲"], ["1", "1", "۱"]]),
      q(4, "Which 3D shape looks like a dice?", "کون سی ٹھوس شکل پانسے جیسی ہوتی ہے؟", "🎲", "cube", [["cube", "Cube", "مکعب"], ["sphere", "Sphere", "کرہ"], ["cone", "Cone", "مخروط"], ["cylinder", "Cylinder", "سلنڈر"]]),
      q(4, "A ball is an example of which 3D shape?", "گیند کس ٹھوس شکل کی مثال ہے؟", "⚽", "sphere", [["sphere", "Sphere", "کرہ"], ["cube", "Cube", "مکعب"], ["cone", "Cone", "مخروط"], ["pyramid", "Pyramid", "ہرم"]]),
      q(5, "How many faces does a cube have?", "مکعب کے کتنے چہرے ہوتے ہیں؟", "🧊", "6", [["6", "6", "۶"], ["4", "4", "۴"], ["8", "8", "۸"], ["12", "12", "۱۲"]]),
      q(5, "A cone has how many flat faces?", "مخروط کے کتنے چپٹے چہرے ہوتے ہیں؟", "🍦", "1", [["1", "1", "۱"], ["2", "2", "۲"], ["3", "3", "۳"], ["0", "0", "۰"]]),
      q(6, "The distance around a shape is called its ___.", "شکل کے گرد فاصلہ کیا کہلاتا ہے؟", "📐", "peri", [["peri", "Perimeter", "احاطہ"], ["area", "Area", "رقبہ"], ["volume", "Volume", "حجم"], ["radius", "Radius", "رداس"]]),
      q(6, "A right angle measures ___.", "قائمہ زاویہ کتنے درجے کا ہوتا ہے؟", "📐", "90", [["90", "90 degrees", "۹۰ درجے"], ["45", "45 degrees", "۴۵ درجے"], ["180", "180 degrees", "۱۸۰ درجے"], ["60", "60 degrees", "۶۰ درجے"]]),
      q(7, "The area of a rectangle is found by ___.", "مستطیل کا رقبہ کیسے نکالتے ہیں؟", "▭", "lw", [["lw", "Length × width", "لمبائی × چوڑائی"], ["add", "Length + width", "لمبائی + چوڑائی"], ["half", "Length ÷ 2", "لمبائی ÷ ۲"], ["one", "Only length", "صرف لمبائی"]]),
      q(7, "The sum of angles in a triangle is ___.", "مثلث کے زاویوں کا مجموعہ کتنا ہوتا ہے؟", "🔺", "180", [["180", "180 degrees", "۱۸۰ درجے"], ["90", "90 degrees", "۹۰ درجے"], ["360", "360 degrees", "۳۶۰ درجے"], ["100", "100 degrees", "۱۰۰ درجے"]]),
    ],
    animals: [
      q(3, "Which animal gives us milk?", "کون سا جانور ہمیں دودھ دیتا ہے؟", "🐄", "cow", [["cow", "Cow", "گائے"], ["lion", "Lion", "شیر"], ["crow", "Crow", "کوا"], ["snake", "Snake", "سانپ"]]),
      q(3, "Which animal lives in water and has fins?", "کون سا جانور پانی میں رہتا ہے اور اس کے پر ہوتے ہیں؟", "🐟", "fish", [["fish", "Fish", "مچھلی"], ["goat", "Goat", "بکری"], ["hen", "Hen", "مرغی"], ["cat", "Cat", "بلی"]]),
      q(3, "A baby goat is called a ___.", "بکری کے بچے کو کیا کہتے ہیں؟", "🐐", "kid", [["kid", "Kid", "میمنا"], ["calf", "Calf", "بچھڑا"], ["puppy", "Puppy", "پلا"], ["chick", "Chick", "چوزہ"]]),
      q(3, "Which animal is a mammal?", "کون سا جانور ممالیہ ہے؟", "🐄", "cow", [["cow", "Cow", "گائے"], ["fish", "Fish", "مچھلی"], ["frog", "Frog", "مینڈک"], ["sparrow", "Sparrow", "چڑیا"]]),
      q(4, "Which animal is a herbivore?", "کون سا جانور صرف پودے کھاتا ہے؟", "🐄", "cow", [["cow", "Cow", "گائے"], ["lion", "Lion", "شیر"], ["eagle", "Eagle", "عقاب"], ["wolf", "Wolf", "بھیڑیا"]]),
      q(4, "Birds are covered with ___.", "پرندوں کا جسم کس سے ڈھکا ہوتا ہے؟", "🐦", "feathers", [["feathers", "Feathers", "پر"], ["scales", "Scales", "چھلکے"], ["fur", "Only fur", "صرف بال"], ["shell", "A shell", "خول"]]),
      q(4, "Which animal lays eggs and has feathers?", "کون سا جانور انڈے دیتا ہے اور اس کے پر ہوتے ہیں؟", "🐔", "hen", [["hen", "Hen", "مرغی"], ["cow", "Cow", "گائے"], ["goat", "Goat", "بکری"], ["cat", "Cat", "بلی"]]),
      q(5, "Animals that eat both plants and meat are called ___.", "جو جانور پودے اور گوشت دونوں کھاتے ہیں انہیں کیا کہتے ہیں؟", "🐻", "omni", [["omni", "Omnivores", "ہمہ خور"], ["herbi", "Herbivores", "سبزی خور"], ["carni", "Carnivores", "گوشت خور"], ["insect", "Insects only", "صرف کیڑے"]]),
      q(5, "A frog starts life as a ___.", "مینڈک کی زندگی کس شکل سے شروع ہوتی ہے؟", "🐸", "tadpole", [["tadpole", "Tadpole", "ٹیڈپول"], ["chick", "Chick", "چوزہ"], ["calf", "Calf", "بچھڑا"], ["puppy", "Puppy", "پلا"]]),
      q(6, "Which group of animals has a backbone?", "کس گروہ کے جانوروں کی ریڑھ کی ہڈی ہوتی ہے؟", "🦴", "vert", [["vert", "Vertebrates", "فقاری"], ["insect", "Insects", "کیڑے"], ["worm", "Worms", "کیچوے"], ["jelly", "Jellyfish", "جیلی فش"]]),
      q(6, "Amphibians can live ___.", "جل تھلیے جانور کہاں رہ سکتے ہیں؟", "🐸", "both", [["both", "On land and in water", "خشکی اور پانی دونوں میں"], ["desert", "Only in deserts", "صرف صحرا میں"], ["ice", "Only on ice", "صرف برف پر"], ["air", "Only in air", "صرف ہوا میں"]]),
      q(7, "In a food chain, plants are called ___.", "غذائی زنجیر میں پودوں کو کیا کہتے ہیں؟", "🌱", "prod", [["prod", "Producers", "پیدا کنندہ"], ["cons", "Consumers only", "صرف صارف"], ["deco", "Only decomposers", "صرف تحلیل کنندہ"], ["pred", "Only predators", "صرف شکاری"]]),
      q(7, "Animals that eat other animals are called ___.", "جو جانور دوسرے جانور کھاتے ہیں انہیں کیا کہتے ہیں؟", "🦁", "carni", [["carni", "Carnivores", "گوشت خور"], ["herbi", "Herbivores", "سبزی خور"], ["prod", "Producers", "پیدا کنندہ"], ["plant", "Plants", "پودے"]]),
    ],
    fruits: [
      q(3, "Which fruit is the national fruit of Pakistan?", "پاکستان کا قومی پھل کون سا ہے؟", "🥭", "mango", [["mango", "Mango", "آم"], ["apple", "Apple", "سیب"], ["banana", "Banana", "کیلا"], ["grape", "Grape", "انگور"]]),
      q(3, "Which part of a fruit can grow into a new plant?", "پھل کا کون سا حصہ نیا پودا بن سکتا ہے؟", "🌱", "seed", [["seed", "Seed", "بیج"], ["skin", "Only the skin", "صرف چھلکا"], ["juice", "Only juice", "صرف رس"], ["leaf", "A leaf", "پتا"]]),
      q(3, "Citrus fruits such as oranges are rich in which vitamin?", "سنگترے جیسے پھلوں میں کون سا وٹامن زیادہ ہوتا ہے؟", "🍊", "c", [["c", "Vitamin C", "وٹامن سی"], ["d", "Vitamin D", "وٹامن ڈی"], ["k", "Vitamin K", "وٹامن کے"], ["b12", "Vitamin B12", "وٹامن بی ۱۲"]]),
      q(4, "Which fruit grows in bunches on a vine?", "کون سا پھل بیل پر گچھوں میں لگتا ہے؟", "🍇", "grape", [["grape", "Grapes", "انگور"], ["mango", "Mango", "آم"], ["apple", "Apple", "سیب"], ["melon", "Melon", "خربوزہ"]]),
      q(4, "A banana plant is not a tree because it has no ___.", "کیلے کا پودا درخت نہیں کیونکہ اس کا ___ نہیں ہوتا۔", "🍌", "wood", [["wood", "Woody trunk", "لکڑی کا تنا"], ["leaf", "Leaf", "پتا"], ["fruit", "Fruit", "پھل"], ["root", "Root", "جڑ"]]),
      q(5, "Fruits protect the ___ of a plant.", "پھل پودے کے ___ کی حفاظت کرتے ہیں۔", "🍎", "seeds", [["seeds", "Seeds", "بیج"], ["roots", "Only roots", "صرف جڑیں"], ["soil", "Soil", "مٹی"], ["stem", "Only the stem", "صرف تنا"]]),
      q(5, "Which fruit has one large seed called a stone?", "کس پھل میں ایک بڑا بیج ہوتا ہے جسے گٹھلی کہتے ہیں؟", "🥭", "mango", [["mango", "Mango", "آم"], ["banana", "Banana", "کیلا"], ["grape", "Grape", "انگور"], ["strawberry", "Strawberry", "اسٹرابیری"]]),
      q(6, "The juicy wall of a fruit develops from the ___.", "پھل کی گودا کس حصے سے بنتی ہے؟", "🌸", "ovary", [["ovary", "Ovary of the flower", "پھول کا بیضہ دان"], ["root", "Root tip", "جڑ کا سرا"], ["leaf", "Leaf vein", "پتے کی رگ"], ["soil", "Soil", "مٹی"]]),
      q(7, "Seed dispersal by wind is common in fruits with ___.", "ہوا سے بیج پھیلانے والے پھلوں میں کیا ہوتا ہے؟", "🌬️", "wing", [["wing", "Wings or hair", "پر یا بال"], ["stone", "A heavy stone only", "صرف بھاری گٹھلی"], ["water", "No seed", "کوئی بیج نہیں"], ["metal", "Metal skin", "دھات کا چھلکا"]]),
    ],
    veggies: [
      q(3, "Which vegetable grows under the ground?", "کون سی سبزی زمین کے اندر اگتی ہے؟", "🥕", "carrot", [["carrot", "Carrot", "گاجر"], ["tomato", "Tomato", "ٹماٹر"], ["pea", "Pea", "مٹر"], ["chili", "Chili", "مرچ"]]),
      q(3, "Spinach is eaten mainly for its ___.", "پالک زیادہ تر کس حصے کے لیے کھائی جاتی ہے؟", "🥬", "leaves", [["leaves", "Leaves", "پتے"], ["roots", "Roots", "جڑیں"], ["flowers", "Flowers", "پھول"], ["seeds", "Seeds", "بیج"]]),
      q(3, "Which vegetable is a good source of iron and is green?", "کون سی سبز سبزی فولاد کا اچھا ذریعہ ہے؟", "🥬", "spinach", [["spinach", "Spinach", "پالک"], ["potato", "Potato", "آلو"], ["onion", "Onion", "پیاز"], ["corn", "Corn", "مکئی"]]),
      q(4, "Potato is a stem that stores ___.", "آلو تنا ہے جو ___ جمع کرتا ہے۔", "🥔", "food", [["food", "Food", "خوراک"], ["water only", "Only water", "صرف پانی"], ["air", "Air", "ہوا"], ["light", "Light", "روشنی"]]),
      q(4, "Which vegetable is a fruit in science because it has seeds?", "سائنس میں کون سی سبزی پھل ہے کیونکہ اس میں بیج ہوتے ہیں؟", "🍅", "tomato", [["tomato", "Tomato", "ٹماٹر"], ["carrot", "Carrot", "گاجر"], ["potato", "Potato", "آلو"], ["onion", "Onion", "پیاز"]]),
      q(5, "Roots like carrots store food made by the ___.", "گاجر جیسی جڑیں کس کے بنائے ہوئے کھانے کو جمع کرتی ہیں؟", "🥕", "leaves", [["leaves", "Leaves", "پتے"], ["flowers", "Flowers", "پھول"], ["fruit", "Fruit skin", "پھل کا چھلکا"], ["soil", "Soil itself", "خود مٹی"]]),
      q(6, "Pulses such as peas are rich in ___.", "مٹر جیسی دالیں کس سے بھرپور ہوتی ہیں؟", "🟢", "protein", [["protein", "Protein", "پروٹین"], ["only sugar", "Only sugar", "صرف چینی"], ["only salt", "Only salt", "صرف نمک"], ["plastic", "Plastic", "پلاسٹک"]]),
      q(7, "Vegetables should be washed before eating to remove ___.", "کھانے سے پہلے سبزیاں کیوں دھونی چاہئیں؟", "💧", "germs", [["germs", "Dirt and germs", "مٹی اور جراثیم"], ["vitamins", "Vitamins", "وٹامن"], ["colour", "Colour", "رنگ"], ["taste", "Taste", "ذائقہ"]]),
    ],
    body: [
      q(3, "Which organ helps us see?", "دیکھنے میں کون سا عضو مدد کرتا ہے؟", "👀", "eyes", [["eyes", "Eyes", "آنکھیں"], ["ears", "Ears", "کان"], ["nose", "Nose", "ناک"], ["hands", "Hands", "ہاتھ"]]),
      q(3, "We hear with our ___.", "ہم کس سے سنتے ہیں؟", "👂", "ears", [["ears", "Ears", "کان"], ["eyes", "Eyes", "آنکھیں"], ["teeth", "Teeth", "دانت"], ["hair", "Hair", "بال"]]),
      q(3, "Which body part helps us smell?", "سونگھنے میں کون سا حصہ مدد کرتا ہے؟", "👃", "nose", [["nose", "Nose", "ناک"], ["ear", "Ear", "کان"], ["knee", "Knee", "گھٹنا"], ["elbow", "Elbow", "کہنی"]]),
      q(4, "Bones give the body ___.", "ہڈیاں جسم کو کیا دیتی ہیں؟", "🦴", "shape", [["shape", "Shape and support", "شکل اور سہارا"], ["food", "Only food", "صرف کھانا"], ["light", "Light", "روشنی"], ["sound", "Sound", "آواز"]]),
      q(4, "We breathe in air through the nose and it goes to the ___.", "ناک سے ہوا کہاں جاتی ہے؟", "🫁", "lungs", [["lungs", "Lungs", "پھیپھڑے"], ["stomach", "Stomach", "معدہ"], ["bones", "Bones", "ہڈیاں"], ["hair", "Hair", "بال"]]),
      q(5, "The heart pumps ___ around the body.", "دل جسم میں کیا پمپ کرتا ہے؟", "❤️", "blood", [["blood", "Blood", "خون"], ["air only", "Only air", "صرف ہوا"], ["food", "Solid food", "ٹھوس کھانا"], ["water only", "Only water", "صرف پانی"]]),
      q(5, "Teeth help us to ___ food.", "دانت کھانے میں کیا مدد کرتے ہیں؟", "😁", "chew", [["chew", "Chew", "چبانا"], ["see", "See", "دیکھنا"], ["hear", "Hear", "سننا"], ["smell", "Smell", "سونگھنا"]]),
      q(6, "The brain controls ___.", "دماغ کس کو کنٹرول کرتا ہے؟", "🧠", "body", [["body", "The whole body", "پورے جسم کو"], ["only hair", "Only hair", "صرف بال"], ["only nails", "Only nails", "صرف ناخن"], ["only clothes", "Only clothes", "صرف کپڑے"]]),
      q(7, "Digestion of food mainly happens in the ___.", "کھانے کا ہاضمہ زیادہ تر کہاں ہوتا ہے؟", "🍽️", "stomach", [["stomach", "Stomach and intestines", "معدہ اور آنتیں"], ["lungs", "Lungs", "پھیپھڑے"], ["heart", "Heart", "دل"], ["skin", "Skin", "جلد"]]),
    ],
    weather: [
      q(3, "Which weather needs an umbrella?", "کس موسم میں چھتری کی ضرورت ہوتی ہے؟", "🌧️", "rain", [["rain", "Rainy", "بارش"], ["sunny", "Sunny", "دھوپ"], ["dry", "Dry", "خشک"], ["calm", "Calm", "پرسکون"]]),
      q(3, "Clouds are made of tiny drops of ___.", "بادل کس کے ننھے قطروں سے بنتے ہیں؟", "☁️", "water", [["water", "Water", "پانی"], ["sand", "Sand", "ریت"], ["smoke only", "Only smoke", "صرف دھواں"], ["dust only", "Only dust", "صرف دھول"]]),
      q(4, "Wind is moving ___.", "ہوا کیا ہے؟", "💨", "air", [["air", "Air", "ہوا"], ["soil", "Soil", "مٹی"], ["rock", "Rock", "پتھر"], ["metal", "Metal", "دھات"]]),
      q(4, "In winter we wear woollen clothes because the weather is ___.", "سردیوں میں اونی کپڑے کیوں پہنتے ہیں؟", "❄️", "cold", [["cold", "Cold", "ٹھنڈا"], ["hot", "Hot", "گرم"], ["wet only", "Only wet", "صرف گیلا"], ["windless", "Always still", "ہمیشہ ساکت"]]),
      q(5, "A thermometer is used to measure ___.", "تھرمامیٹر کس چیز کو ناپتا ہے؟", "🌡️", "temp", [["temp", "Temperature", "درجہ حرارت"], ["rain", "Rainfall only", "صرف بارش"], ["wind", "Wind only", "صرف ہوا"], ["sound", "Sound", "آواز"]]),
      q(6, "Water evaporates faster on a ___ day.", "کس دن پانی زیادہ تیزی سے بخارات بنتا ہے؟", "☀️", "hot", [["hot", "Hot and sunny", "گرم اور دھوپ والا"], ["cold", "Cold and icy", "ٹھنڈا اور برفیلا"], ["night", "Dark night only", "صرف اندھیری رات"], ["closed", "Closed box", "بند ڈبہ"]]),
      q(7, "Climate is the average weather of a place over a ___ time.", "آب و ہوا کسی جگہ کے موسم کی ___ مدت کی اوسط ہے۔", "🌍", "long", [["long", "Long", "لمبی"], ["one", "One hour", "ایک گھنٹہ"], ["minute", "One minute", "ایک منٹ"], ["second", "One second", "ایک سیکنڈ"]]),
    ],
    family: [
      q(3, "Who is your mother's mother?", "آپ کی امی کی امی کون ہیں؟", "👵", "nani", [["nani", "Nani", "نانی"], ["dadi", "Dadi", "دادی"], ["khala", "Khala", "خالہ"], ["phuppo", "Phuppo", "پھوپھو"]]),
      q(3, "Who is your father's father?", "آپ کے ابو کے ابو کون ہیں؟", "👴", "dada", [["dada", "Dada", "دادا"], ["nana", "Nana", "نانا"], ["chacha", "Chacha", "چچا"], ["mamu", "Mamu", "ماموں"]]),
      q(4, "A family that lives together should show ___.", "ایک ساتھ رہنے والے خاندان کو کیا دکھانا چاہیے؟", "❤️", "care", [["care", "Care and respect", "خیال اور احترام"], ["fight", "Fighting", "لڑائی"], ["ignore", "Ignoring", "نظرانداز کرنا"], ["shout", "Shouting", "چلانا"]]),
      q(5, "Your mother's sister is your ___.", "آپ کی امی کی بہن آپ کی کیا لگتی ہیں؟", "👩", "khala", [["khala", "Khala", "خالہ"], ["phuppo", "Phuppo", "پھوپھو"], ["dadi", "Dadi", "دادی"], ["nani", "Nani", "نانی"]]),
      q(6, "Rights in a family come with ___.", "خاندان میں حقوق کے ساتھ کیا آتا ہے؟", "🏠", "duty", [["duty", "Responsibilities", "ذمہ داریاں"], ["only toys", "Only toys", "صرف کھلونے"], ["only TV", "Only TV", "صرف ٹی وی"], ["nothing", "Nothing", "کچھ نہیں"]]),
      q(7, "A joint family usually includes ___.", "مشترکہ خاندان میں عام طور پر کون شامل ہوتے ہیں؟", "👨‍👩‍👧‍👦", "many", [["many", "Parents, children and grandparents", "والدین، بچے اور دادا دادی"], ["one", "Only one child", "صرف ایک بچہ"], ["none", "No adults", "کوئی بڑا نہیں"], ["pets", "Only pets", "صرف پالتو جانور"]]),
    ],
    habits: [
      q(3, "When should we wash our hands?", "ہاتھ کب دھونے چاہئیں؟", "🧼", "eat", [["eat", "Before eating and after the toilet", "کھانے سے پہلے اور بیت الخلا کے بعد"], ["never", "Never", "کبھی نہیں"], ["once", "Once a year", "سال میں ایک بار"], ["play", "Only after play with mud, never otherwise", "صرف کیچڑ کے بعد"]]),
      q(3, "Brushing teeth twice a day keeps them ___.", "دن میں دو بار دانت صاف کرنے سے دانت کیسے رہتے ہیں؟", "🪥", "clean", [["clean", "Clean and strong", "صاف اور مضبوط"], ["dirty", "Dirty", "گندے"], ["weak", "Weak", "کمزور"], ["yellow", "Always yellow", "ہمیشہ پیلے"]]),
      q(4, "Sleeping early helps the body to ___.", "جلدی سونے سے جسم کو کیا فائدہ ہوتا ہے؟", "😴", "rest", [["rest", "Rest and grow", "آرام اور نشوونما"], ["tired", "Stay tired", "تھکا رہنا"], ["sick", "Fall sick", "بیمار ہونا"], ["none", "No change", "کوئی فرق نہیں"]]),
      q(5, "A balanced meal should include ___.", "متوازن کھانے میں کیا ہونا چاہیے؟", "🥗", "all", [["all", "Food from different food groups", "مختلف غذائی گروہ"], ["sweet", "Only sweets", "صرف مٹھائی"], ["chips", "Only chips", "صرف چپس"], ["soda", "Only fizzy drinks", "صرف بوتلیں"]]),
      q(6, "Exercise keeps the heart and muscles ___.", "ورزش دل اور پٹھوں کو کیسا رکھتی ہے؟", "🏃", "strong", [["strong", "Strong and healthy", "مضبوط اور صحت مند"], ["weak", "Weak", "کمزور"], ["lazy", "Lazy", "سست"], ["sick", "Sick", "بیمار"]]),
      q(7, "Covering the mouth while coughing stops the spread of ___.", "کھانستے وقت منہ ڈھانپنے سے کیا پھیلنا رکتا ہے؟", "😷", "germs", [["germs", "Germs", "جراثیم"], ["light", "Light", "روشنی"], ["sound", "Sound", "آواز"], ["air only", "Clean air", "صاف ہوا"]]),
    ],
    feelings: [
      q(3, "If a friend falls, a kind feeling is to ___.", "اگر دوست گر جائے تو مہربان جذبہ کیا ہے؟", "🤝", "help", [["help", "Help them", "مدد کرنا"], ["laugh", "Laugh at them", "ہنسنا"], ["run", "Run away", "بھاگ جانا"], ["ignore", "Ignore them", "نظرانداز کرنا"]]),
      q(4, "Feeling angry is normal, but we should not ___.", "غصہ آنا عام بات ہے، لیکن ہمیں کیا نہیں کرنا چاہیے؟", "😠", "hurt", [["hurt", "Hurt others", "دوسروں کو تکلیف دینا"], ["breathe", "Take a breath", "سانس لینا"], ["talk", "Talk calmly", "آرام سے بات کرنا"], ["wait", "Wait a little", "تھوڑا انتظار کرنا"]]),
      q(5, "Empathy means we try to ___.", "ہمدردی کا مطلب کیا ہے؟", "💛", "feel", [["feel", "Understand how others feel", "دوسروں کے جذبات سمجھنا"], ["copy", "Copy their clothes", "ان کے کپڑے نقل کرنا"], ["win", "Always win", "ہمیشہ جیتنا"], ["hide", "Hide feelings forever", "جذبات ہمیشہ چھپانا"]]),
      q(6, "A good way to handle worry is to ___.", "پریشانی سنبھالنے کا اچھا طریقہ کیا ہے؟", "😟", "talk", [["talk", "Talk to a trusted adult", "کسی قابل اعتماد بڑے سے بات کرنا"], ["hide", "Keep it secret forever", "ہمیشہ راز رکھنا"], ["shout", "Shout at everyone", "سب پر چلانا"], ["skip", "Skip school", "اسکول چھوڑنا"]]),
      q(7, "Self-control means we can ___.", "خود پر قابو کا مطلب کیا ہے؟", "🧘", "choose", [["choose", "Choose a calm action", "پرسکون عمل چننا"], ["hit", "Hit first", "پہلے مارنا"], ["blame", "Blame others always", "ہمیشہ دوسروں کو قصوروار ٹھہرانا"], ["quit", "Give up at once", "فوراً ہار ماننا"]]),
    ],
    clothes: [
      q(3, "In summer we wear ___ clothes.", "گرمیوں میں ہم کیسے کپڑے پہنتے ہیں؟", "👕", "light", [["light", "Light cotton", "ہلکے سوتی"], ["wool", "Heavy woollen", "موٹے اونی"], ["rain", "Raincoats only", "صرف برساتی"], ["fur", "Fur coats", "فر کوٹ"]]),
      q(4, "A raincoat protects us from ___.", "برساتی ہمیں کس سے بچاتی ہے؟", "🌧️", "rain", [["rain", "Rain", "بارش"], ["sun only", "Only the sun", "صرف دھوپ"], ["noise", "Noise", "شور"], ["dust only", "Only dust", "صرف دھول"]]),
      q(5, "Cotton clothes are good in summer because they ___.", "گرمیوں میں سوتی کپڑے کیوں اچھے ہوتے ہیں؟", "👕", "cool", [["cool", "Keep us cool and absorb sweat", "ٹھنڈا رکھتے اور پسینہ جذب کرتے ہیں"], ["hot", "Make us hotter", "زیادہ گرم کرتے ہیں"], ["wet", "Stay wet always", "ہمیشہ گیلے رہتے ہیں"], ["heavy", "Are very heavy", "بہت بھاری ہوتے ہیں"]]),
      q(6, "Woollen clothes keep us warm because they trap ___.", "اونی کپڑے گرم کیوں رکھتے ہیں؟", "🧥", "air", [["air", "Air", "ہوا"], ["water", "Water", "پانی"], ["metal", "Metal", "دھات"], ["sand", "Sand", "ریت"]]),
      q(7, "Uniforms help a school show ___.", "یونیفارم اسکول میں کیا ظاہر کرتا ہے؟", "👔", "equal", [["equal", "Equality and identity", "برابری اور شناخت"], ["rank", "Who is richest", "کون امیر ہے"], ["none", "Nothing", "کچھ نہیں"], ["weather", "Only the weather", "صرف موسم"]]),
    ],
    opposites: [
      q(3, "The opposite of ancient is ___.", "قدیم کا الٹ کیا ہے؟", "🏛️", "modern", [["modern", "Modern", "جدید"], ["old", "Old", "پرانا"], ["big", "Big", "بڑا"], ["slow", "Slow", "آہستہ"]]),
      q(3, "The opposite of increase is ___.", "اضافے کا الٹ کیا ہے؟", "📈", "decrease", [["decrease", "Decrease", "کمی"], ["grow", "Grow", "بڑھنا"], ["add", "Add", "جمع"], ["more", "More", "زیادہ"]]),
      q(4, "The opposite of victory is ___.", "فتح کا الٹ کیا ہے؟", "🏆", "defeat", [["defeat", "Defeat", "شکست"], ["win", "Win", "جیت"], ["prize", "Prize", "انعام"], ["game", "Game", "کھیل"]]),
      q(5, "The opposite of expand is ___.", "پھیلاؤ کا الٹ کیا ہے؟", "📦", "contract", [["contract", "Contract", "سکڑنا"], ["grow", "Grow", "بڑھنا"], ["open", "Open", "کھولنا"], ["fill", "Fill", "بھرنا"]]),
      q(6, "The opposite of scarce is ___.", "نایاب کا الٹ کیا ہے؟", "💎", "abundant", [["abundant", "Abundant", "وافر"], ["rare", "Rare", "کم"], ["few", "Few", "تھوڑے"], ["empty", "Empty", "خالی"]]),
      q(7, "The opposite of temporary is ___.", "عارضی کا الٹ کیا ہے؟", "⏳", "permanent", [["permanent", "Permanent", "مستقل"], ["short", "Short", "مختصر"], ["quick", "Quick", "جلدی"], ["weak", "Weak", "کمزور"]]),
    ],
    vehicles: [
      q(3, "Which vehicle travels on rails?", "کون سی سواری پٹری پر چلتی ہے؟", "🚆", "train", [["train", "Train", "ریل"], ["car", "Car", "گاڑی"], ["boat", "Boat", "کشتی"], ["bike", "Bicycle", "سائیکل"]]),
      q(4, "An aeroplane travels in the ___.", "ہوائی جہاز کہاں سفر کرتا ہے؟", "✈️", "air", [["air", "Air", "ہوا"], ["sea", "Sea only", "صرف سمندر"], ["rail", "Rails", "پٹری"], ["river", "River only", "صرف دریا"]]),
      q(5, "A tractor is used mainly on a ___.", "ٹریکٹر زیادہ تر کہاں استعمال ہوتا ہے؟", "🚜", "farm", [["farm", "Farm", "کھیت"], ["airport", "Airport", "ہوائی اڈہ"], ["sea", "Sea", "سمندر"], ["hospital", "Hospital", "ہسپتال"]]),
      q(6, "Public transport helps to reduce ___.", "عوامی سواری کس چیز کو کم کرتی ہے؟", "🚌", "traffic", [["traffic", "Traffic and pollution", "ٹریفک اور آلودگی"], ["schools", "Schools", "اسکول"], ["trees", "Trees", "درخت"], ["rain", "Rain", "بارش"]]),
      q(7, "Goods are often carried between cities by ___.", "شہروں کے درمیان سامان اکثر کس سے جاتا ہے؟", "🚚", "truck", [["truck", "Trucks and trains", "ٹرک اور ریل"], ["cycle", "Only bicycles", "صرف سائیکل"], ["foot", "Only walking", "صرف پیدل"], ["kite", "Kites", "پتنگیں"]]),
    ],
    helpers: [
      q(3, "Who teaches us in school?", "اسکول میں ہمیں کون پڑھاتا ہے؟", "👩‍🏫", "teacher", [["teacher", "Teacher", "استاد"], ["pilot", "Pilot", "پائلٹ"], ["chef", "Chef", "باورچی"], ["farmer", "Farmer", "کسان"]]),
      q(4, "A farmer grows ___ for us.", "کسان ہمارے لیے کیا اگاتا ہے؟", "👨‍🌾", "food", [["food", "Food crops", "فصلیں"], ["cars", "Cars", "گاڑیاں"], ["books", "Books", "کتابیں"], ["phones", "Phones", "فون"]]),
      q(5, "A doctor works in a ___.", "ڈاکٹر کہاں کام کرتا ہے؟", "👩‍⚕️", "hospital", [["hospital", "Hospital or clinic", "ہسپتال یا کلینک"], ["farm", "Farm", "کھیت"], ["airport", "Airport only", "صرف ہوائی اڈہ"], ["bank", "Bank", "بینک"]]),
      q(6, "Police officers help to keep people ___.", "پولیس لوگوں کو کیسا رکھنے میں مدد کرتی ہے؟", "👮", "safe", [["safe", "Safe and follow the law", "محفوظ اور قانون پر"], ["late", "Late", "دیر سے"], ["lost", "Lost", "کھوئے ہوئے"], ["noisy", "Noisy", "شور والے"]]),
      q(7, "Goods and services are provided by people in different ___.", "سامان اور خدمات مختلف ___ کے لوگ دیتے ہیں۔", "🧰", "jobs", [["jobs", "Occupations", "پیشے"], ["games", "Games", "کھیل"], ["colours", "Colours", "رنگ"], ["weathers", "Weathers", "موسم"]]),
    ],
    meals: [
      q(3, "The first meal of the day is ___.", "دن کا پہلا کھانا کیا ہے؟", "🍳", "breakfast", [["breakfast", "Breakfast", "ناشتہ"], ["dinner", "Dinner", "رات کا کھانا"], ["snack", "Only a sweet", "صرف مٹھائی"], ["lunch", "Lunch", "دوپہر کا کھانا"]]),
      q(4, "Milk, eggs and beans give us ___.", "دودھ، انڈے اور دالیں ہمیں کیا دیتی ہیں؟", "🥛", "protein", [["protein", "Protein", "پروٹین"], ["only sugar", "Only sugar", "صرف چینی"], ["only salt", "Only salt", "صرف نمک"], ["plastic", "Plastic", "پلاسٹک"]]),
      q(5, "Rice and roti mainly give us ___.", "چاول اور روٹی زیادہ تر کیا دیتے ہیں؟", "🍚", "energy", [["energy", "Energy from carbohydrates", "کاربوہائیڈریٹ سے توانائی"], ["only vitamins", "Only vitamins", "صرف وٹامن"], ["only water", "Only water", "صرف پانی"], ["metal", "Metal", "دھات"]]),
      q(6, "Too much junk food can harm our ___.", "زیادہ جنک فوڈ کس کو نقصان پہنچا سکتا ہے؟", "🍔", "health", [["health", "Health", "صحت"], ["books", "Books", "کتابیں"], ["shoes", "Shoes", "جوتے"], ["maps", "Maps", "نقشے"]]),
      q(7, "A balanced diet has the right amounts of ___.", "متوازن غذا میں کس کی صحیح مقدار ہوتی ہے؟", "🥗", "nutrients", [["nutrients", "Nutrients", "غذائی اجزا"], ["sweets", "Only sweets", "صرف مٹھائی"], ["oil", "Only oil", "صرف تیل"], ["salt", "Only salt", "صرف نمک"]]),
    ],
    abc: [
      q(3, "Which word begins with a vowel?", "کون سا لفظ حرف علت سے شروع ہوتا ہے؟", "🔤", "apple", [["apple", "Apple", "Apple"], ["ball", "Ball", "Ball"], ["cat", "Cat", "Cat"], ["dog", "Dog", "Dog"]]),
      q(3, "How many letters are there in the English alphabet?", "انگریزی حروف تہجی میں کتنے حروف ہیں؟", "🔤", "26", [["26", "26", "۲۶"], ["24", "24", "۲۴"], ["20", "20", "۲۰"], ["30", "30", "۳۰"]]),
      q(4, "Which letters are vowels?", "حروف علت کون سے ہیں؟", "🔤", "aeiou", [["aeiou", "A, E, I, O, U", "A, E, I, O, U"], ["bcd", "B, C, D", "B, C, D"], ["xyz", "X, Y, Z", "X, Y, Z"], ["rst", "R, S, T", "R, S, T"]]),
      q(5, "A silent letter is a letter we ___.", "خاموش حرف وہ حرف ہے جسے ہم ___۔", "🤫", "write", [["write", "Write but do not say", "لکھتے ہیں مگر بولتے نہیں"], ["shout", "Always shout", "ہمیشہ چلاتے ہیں"], ["skip", "Never write", "کبھی نہیں لکھتے"], ["draw", "Only draw", "صرف بناتے ہیں"]]),
      q(6, "In the word 'knight', which letter is silent?", "لفظ knight میں کون سا حرف خاموش ہے؟", "🔤", "k", [["k", "k", "k"], ["n", "n", "n"], ["t", "t", "t"], ["i", "i", "i"]]),
      q(7, "Alphabetical order of apple, mango, banana starts with ___.", "apple, mango, banana کی حروف تہجی ترتیب کس سے شروع ہوتی ہے؟", "🔤", "apple", [["apple", "Apple", "Apple"], ["mango", "Mango", "Mango"], ["banana", "Banana", "Banana"], ["none", "None", "کوئی نہیں"]]),
    ],
    urdu: [
      q(3, "اردو میں کتنے حروف تہجی ہیں؟", "اردو میں کتنے حروف تہجی ہیں؟", "ا", "38", [["38", "۳۸", "۳۸"], ["26", "۲۶", "۲۶"], ["30", "۳۰", "۳۰"], ["40", "۴۰", "۴۰"]]),
      q(3, "لفظ آم کا پہلا حرف کیا ہے؟", "لفظ آم کا پہلا حرف کیا ہے؟", "🥭", "alif", [["alif", "ا", "ا"], ["meem", "م", "م"], ["bay", "ب", "ب"], ["seen", "س", "س"]]),
      q(4, "اردو کس سمت میں لکھی جاتی ہے؟", "اردو کس سمت میں لکھی جاتی ہے؟", "✍️", "rtl", [["rtl", "دائیں سے بائیں", "دائیں سے بائیں"], ["ltr", "بائیں سے دائیں", "بائیں سے دائیں"], ["up", "نیچے سے اوپر", "نیچے سے اوپر"], ["circle", "گول", "گول"]]),
      q(5, "لفظ کتاب میں کتنے حروف ہیں؟", "لفظ کتاب میں کتنے حروف ہیں؟", "📖", "4", [["4", "۴", "۴"], ["3", "۳", "۳"], ["5", "۵", "۵"], ["2", "۲", "۲"]]),
      q(6, "حرف علت کی مثال کون سی ہے؟", "حرف علت کی مثال کون سی ہے؟", "🔤", "alif", [["alif", "ا", "ا"], ["bay", "ب", "ب"], ["jeem", "ج", "ج"], ["kaaf", "ک", "ک"]]),
      q(7, "جملے کے آخر میں اردو میں کون سا نشان لگاتے ہیں؟", "جملے کے آخر میں اردو میں کون سا نشان لگاتے ہیں؟", "۔", "stop", [["stop", "۔", "۔"], ["q", "؟", "؟"], ["comma", "،", "،"], ["colon", ":", ":"]]),
    ],
    words: [
      q(3, "What is آم called in English?", "آم کو انگریزی میں کیا کہتے ہیں؟", "🥭", "mango", [["mango", "Mango", "Mango"], ["apple", "Apple", "Apple"], ["banana", "Banana", "Banana"], ["grape", "Grape", "Grape"]]),
      q(3, "What is کتاب called in English?", "کتاب کو انگریزی میں کیا کہتے ہیں؟", "📖", "book", [["book", "Book", "Book"], ["pen", "Pen", "Pen"], ["bag", "Bag", "Bag"], ["desk", "Desk", "Desk"]]),
      q(4, "What is پانی called in English?", "پانی کو انگریزی میں کیا کہتے ہیں؟", "💧", "water", [["water", "Water", "Water"], ["milk", "Milk", "Milk"], ["juice", "Juice", "Juice"], ["tea", "Tea", "Tea"]]),
      q(5, "What is استاد called in English?", "استاد کو انگریزی میں کیا کہتے ہیں؟", "👩‍🏫", "teacher", [["teacher", "Teacher", "Teacher"], ["doctor", "Doctor", "Doctor"], ["farmer", "Farmer", "Farmer"], ["driver", "Driver", "Driver"]]),
      q(6, "What is آزادی called in English?", "آزادی کو انگریزی میں کیا کہتے ہیں؟", "🇵🇰", "freedom", [["freedom", "Freedom", "Freedom"], ["school", "School", "School"], ["market", "Market", "Market"], ["river", "River", "River"]]),
      q(7, "What is ماحول called in English?", "ماحول کو انگریزی میں کیا کہتے ہیں؟", "🌍", "env", [["env", "Environment", "Environment"], ["weather", "Weather only", "Weather only"], ["city", "City", "City"], ["food", "Food", "Food"]]),
    ],
    days: [
      q(3, "How many days are there in a week?", "ہفتے میں کتنے دن ہوتے ہیں؟", "📅", "7", [["7", "7", "۷"], ["5", "5", "۵"], ["6", "6", "۶"], ["8", "8", "۸"]]),
      q(3, "Which day comes after Friday?", "جمعہ کے بعد کون سا دن آتا ہے؟", "🕌", "sat", [["sat", "Saturday", "ہفتہ"], ["thu", "Thursday", "جمعرات"], ["sun", "Sunday", "اتوار"], ["mon", "Monday", "پیر"]]),
      q(4, "Which day comes before Sunday?", "اتوار سے پہلے کون سا دن ہوتا ہے؟", "📅", "sat", [["sat", "Saturday", "ہفتہ"], ["mon", "Monday", "پیر"], ["fri", "Friday", "جمعہ"], ["wed", "Wednesday", "بدھ"]]),
      q(5, "If today is Tuesday, which day will it be in two days?", "اگر آج منگل ہے تو دو دن بعد کون سا دن ہوگا؟", "📅", "thu", [["thu", "Thursday", "جمعرات"], ["wed", "Wednesday", "بدھ"], ["fri", "Friday", "جمعہ"], ["sat", "Saturday", "ہفتہ"]]),
      q(6, "If yesterday was Friday, which day is today?", "اگر کل جمعہ تھا تو آج کون سا دن ہے؟", "📅", "sat", [["sat", "Saturday", "ہفتہ"], ["thu", "Thursday", "جمعرات"], ["sun", "Sunday", "اتوار"], ["fri", "Friday", "جمعہ"]]),
      q(7, "About how many weeks are there in a year?", "ایک عام سال میں تقریباً کتنے ہفتے ہوتے ہیں؟", "📅", "52", [["52", "52", "۵۲"], ["12", "12", "۱۲"], ["30", "30", "۳۰"], ["24", "24", "۲۴"]]),
    ],
    months: [
      q(3, "How many months are there in a year?", "سال میں کتنے مہینے ہوتے ہیں؟", "🗓️", "12", [["12", "12", "۱۲"], ["10", "10", "۱۰"], ["7", "7", "۷"], ["24", "24", "۲۴"]]),
      q(3, "Which month comes after February?", "فروری کے بعد کون سا مہینہ آتا ہے؟", "🗓️", "mar", [["mar", "March", "مارچ"], ["jan", "January", "جنوری"], ["apr", "April", "اپریل"], ["may", "May", "مئی"]]),
      q(4, "Which month usually has 28 or 29 days?", "کس مہینے میں عام طور پر ۲۸ یا ۲۹ دن ہوتے ہیں؟", "🗓️", "feb", [["feb", "February", "فروری"], ["jan", "January", "جنوری"], ["mar", "March", "مارچ"], ["apr", "April", "اپریل"]]),
      q(5, "How many days does February have in a leap year?", "لیپ کے سال میں فروری کے کتنے دن ہوتے ہیں؟", "🗓️", "29", [["29", "29", "۲۹"], ["28", "28", "۲۸"], ["30", "30", "۳۰"], ["31", "31", "۳۱"]]),
      q(6, "In which month is Pakistan's Independence Day?", "پاکستان کا یوم آزادی کس مہینے میں آتا ہے؟", "🇵🇰", "aug", [["aug", "August", "اگست"], ["mar", "March", "مارچ"], ["dec", "December", "دسمبر"], ["jan", "January", "جنوری"]]),
      q(7, "Which month is the last month of the third quarter?", "تیسری سہ ماہی کا آخری مہینہ کون سا ہے؟", "🗓️", "sep", [["sep", "September", "ستمبر"], ["jun", "June", "جون"], ["mar", "March", "مارچ"], ["dec", "December", "دسمبر"]]),
    ],
    seasons: [
      q(3, "Which is the hottest season in Pakistan?", "پاکستان میں سب سے گرم موسم کون سا ہے؟", "☀️", "summer", [["summer", "Summer", "گرمی"], ["winter", "Winter", "سردی"], ["spring", "Spring", "بہار"], ["autumn", "Autumn", "خزاں"]]),
      q(4, "What appears on trees in spring?", "بہار میں درختوں پر کیا آتا ہے؟", "🌸", "flowers", [["flowers", "New leaves and flowers", "نئے پتے اور پھول"], ["snow", "Only snow", "صرف برف"], ["none", "Nothing", "کچھ نہیں"], ["ice", "Ice", "برف"]]),
      q(5, "What colour do leaves often become in autumn?", "خزاں میں پتے اکثر کس رنگ کے ہو جاتے ہیں؟", "🍂", "brown", [["brown", "Yellow and brown", "پیلے اور بھورے"], ["blue", "Blue", "نیلے"], ["pink", "Pink", "گلابی"], ["black", "Black", "کالے"]]),
      q(6, "The main reason seasons change is Earth's ___.", "موسم بدلنے کی بڑی وجہ زمین کا ___ ہے۔", "🌍", "tilt", [["tilt", "Tilt and orbit around the Sun", "جھکاؤ اور سورج کے گرد چکر"], ["moon", "Only the Moon", "صرف چاند"], ["wind", "Only wind", "صرف ہوا"], ["city", "City lights", "شہر کی روشنیاں"]]),
      q(7, "In which season does the monsoon usually bring rain to Pakistan?", "مون سون پاکستان میں زیادہ تر کس موسم میں بارش لاتا ہے؟", "🌧️", "summer", [["summer", "Summer", "گرمی"], ["winter", "Winter", "سردی"], ["autumn", "Autumn only", "صرف خزاں"], ["spring", "Spring only", "صرف بہار"]]),
    ],
    daytime: [
      q(3, "When does the Sun rise?", "سورج کس وقت نکلتا ہے؟", "🌅", "morning", [["morning", "Morning", "صبح"], ["night", "Night", "رات"], ["evening", "Evening", "شام"], ["midnight", "Midnight", "آدھی رات"]]),
      q(4, "When is lunch usually eaten?", "دوپہر کے کھانے کا وقت عام طور پر کب ہوتا ہے؟", "🌞", "noon", [["noon", "Noon", "دوپہر"], ["night", "Night", "رات"], ["dawn", "Dawn", "فجر"], ["midnight", "Midnight", "آدھی رات"]]),
      q(5, "How many hours are there in a day?", "ایک دن میں کتنے گھنٹے ہوتے ہیں؟", "🕒", "24", [["24", "24", "۲۴"], ["12", "12", "۱۲"], ["60", "60", "۶۰"], ["7", "7", "۷"]]),
      q(6, "How do day and night happen?", "دن اور رات کیسے بنتے ہیں؟", "🌍", "spin", [["spin", "Earth spins on its axis", "زمین اپنے محور پر گھومتی ہے"], ["moon", "The Moon makes day", "چاند دن بناتا ہے"], ["cloud", "Clouds make night", "بادل رات بناتے ہیں"], ["wind", "Wind makes day", "ہوا دن بناتی ہے"]]),
      q(7, "If it is noon in Pakistan, what might it be in parts of America?", "اگر پاکستان میں دوپہر ہو تو امریکہ کے کچھ حصوں میں کیا ہو سکتا ہے؟", "🌎", "night", [["night", "Night", "رات"], ["same", "Always the same noon", "ہمیشہ وہی دوپہر"], ["noon2", "Always noon too", "وہاں بھی دوپہر"], ["none", "No time", "کوئی وقت نہیں"]]),
    ],
    pakistan: [
      q(3, "What is the full name of our country?", "ہمارے ملک کا پورا نام کیا ہے؟", "🇵🇰", "irp", [["irp", "Islamic Republic of Pakistan", "اسلامی جمہوریہ پاکستان"], ["india", "India", "بھارت"], ["iran", "Iran", "ایران"], ["city", "Islamabad only", "صرف اسلام آباد"]]),
      q(3, "When was Pakistan formed?", "پاکستان کب بنا؟", "🇵🇰", "1947", [["1947", "14 August 1947", "۱۴ اگست ۱۹۴۷"], ["1940", "1940", "۱۹۴۰"], ["1857", "1857", "۱۸۵۷"], ["1965", "1965", "۱۹۶۵"]]),
      q(3, "What is on the flag of Pakistan?", "پاکستان کے جھنڈے پر کیا ہے؟", "🇵🇰", "moon", [["moon", "A white crescent and star", "سفید ہلال اور ستارہ"], ["sun", "A sun", "سورج"], ["tree", "A tree", "درخت"], ["lion", "A lion", "شیر"]]),
      q(3, "Which is the special colour of Pakistan's flag?", "پاکستان کے جھنڈے کا خاص رنگ کون سا ہے؟", "🇵🇰", "green", [["green", "Green", "سبز"], ["red", "Red", "لال"], ["blue", "Blue", "نیلا"], ["yellow", "Yellow", "پیلا"]]),
      q(3, "What is our country?", "ہمارا ملک کون سا ہے؟", "🇵🇰", "pk", [["pk", "Pakistan", "پاکستان"], ["india", "India", "بھارت"], ["iran", "Iran", "ایران"], ["china", "China", "چین"]]),
      q(3, "Every country has a ___.", "ہر ملک کا ایک ___ ہوتا ہے۔", "🏳️", "flag", [["flag", "Flag", "جھنڈا"], ["king", "King only", "صرف بادشاہ"], ["desert", "Desert only", "صرف صحرا"], ["island", "Island only", "صرف جزیرہ"]]),
      q(3, "The white stripe on Pakistan's flag stands for ___.", "جھنڈے کی سفید پٹی کس کی علامت ہے؟", "🇵🇰", "minor", [["minor", "Minorities", "اقلیتیں"], ["army", "Only the army", "صرف فوج"], ["sea", "The sea", "سمندر"], ["mountains", "Mountains", "پہاڑ"]]),
      q(4, "How many provinces does Pakistan have?", "پاکستان کے کتنے صوبے ہیں؟", "🗺️", "4", [["4", "Four", "چار"], ["2", "Two", "دو"], ["6", "Six", "چھ"], ["1", "One", "ایک"]]),
      q(4, "What is the capital of Pakistan?", "پاکستان کا دارالحکومت کون سا ہے؟", "🏙️", "isb", [["isb", "Islamabad", "اسلام آباد"], ["lahore", "Lahore", "لاہور"], ["karachi", "Karachi", "کراچی"], ["peshawar", "Peshawar", "پشاور"]]),
      q(4, "What is the national animal of Pakistan?", "پاکستان کا قومی جانور کون سا ہے؟", "🐐", "markhor", [["markhor", "Markhor", "مارخور"], ["lion", "Lion", "شیر"], ["cow", "Cow", "گائے"], ["camel", "Camel", "اونٹ"]]),
      q(5, "Who founded Pakistan?", "پاکستان کے بانی کون تھے؟", "🌟", "jinnah", [["jinnah", "Quaid-e-Azam Muhammad Ali Jinnah", "قائد اعظم محمد علی جناح"], ["iqbal", "Allama Iqbal only as founder", "صرف علامہ اقبال بطور بانی"], ["tipu", "Tipu Sultan", "ٹیپو سلطان"], ["babur", "Babur", "بابر"]]),
      q(5, "What is Allama Iqbal known as?", "علامہ اقبال کو کیا کہا جاتا ہے؟", "📜", "poet", [["poet", "National poet of Pakistan", "پاکستان کے قومی شاعر"], ["founder", "Founder of Pakistan", "پاکستان کے بانی"], ["king", "A king", "بادشاہ"], ["pilot", "A pilot", "پائلٹ"]]),
      q(6, "What is the capital of Punjab?", "پنجاب کا دارالحکومت کون سا ہے؟", "🏙️", "lahore", [["lahore", "Lahore", "لاہور"], ["karachi", "Karachi", "کراچی"], ["quetta", "Quetta", "کوئٹہ"], ["peshawar", "Peshawar", "پشاور"]]),
      q(6, "Which sea is to the south of Pakistan?", "پاکستان کے جنوب میں کون سا سمندر ہے؟", "🌊", "arabian", [["arabian", "Arabian Sea", "بحیرہ عرب"], ["caspian", "Caspian Sea", "بحیرہ کیسپین"], ["red", "Red Sea", "بحیرہ احمر"], ["black", "Black Sea", "بحیرہ اسود"]]),
      q(7, "When was the Pakistan Resolution passed?", "قرار داد پاکستان کب منظور ہوئی؟", "📜", "1940", [["1940", "23 March 1940", "۲۳ مارچ ۱۹۴۰"], ["1947", "1947", "۱۹۴۷"], ["1857", "1857", "۱۸۵۷"], ["1965", "1965", "۱۹۶۵"]]),
      q(7, "What is the longest river in Pakistan?", "پاکستان کا سب سے لمبا دریا کون سا ہے؟", "🏞️", "indus", [["indus", "River Indus", "دریائے سندھ"], ["ravi", "Ravi", "راوی"], ["chenab", "Chenab", "چناب"], ["kabul", "Kabul", "کابل"]]),
    ],
    islam: [
      q(3, "What does the Kalima Tayyiba declare?", "کلمہ طیبہ کس بات کا اقرار ہے؟", "☝️", "tawheed", [["tawheed", "Allah is One and Muhammad ﷺ is His Messenger", "اللہ ایک ہے اور محمد ﷺ اس کے رسول ہیں"], ["sun", "The Sun is God", "سورج خدا ہے"], ["many", "There are many gods", "بہت سے خدا ہیں"], ["none", "No belief", "کوئی عقیدہ نہیں"]]),
      q(3, "On which Prophet was the Holy Quran revealed?", "قرآن مجید کس نبی پر نازل ہوا؟", "📖", "muhammad", [["muhammad", "Prophet Muhammad ﷺ", "حضرت محمد ﷺ"], ["musa", "Hazrat Musa علیہ السلام", "حضرت موسیٰ علیہ السلام"], ["isa", "Hazrat Isa علیہ السلام", "حضرت عیسیٰ علیہ السلام"], ["ibrahim", "Hazrat Ibrahim علیہ السلام", "حضرت ابراہیم علیہ السلام"]]),
      q(3, "How many pillars does Islam have?", "اسلام کے کتنے ارکان ہیں؟", "🕌", "5", [["5", "Five", "پانچ"], ["3", "Three", "تین"], ["4", "Four", "چار"], ["7", "Seven", "سات"]]),
      q(3, "What do we say before eating?", "کھانے سے پہلے کیا پڑھتے ہیں؟", "🍽️", "bism", [["bism", "Bismillah", "بسم اللہ"], ["salam", "Assalamu Alaikum", "السلام علیکم"], ["hamd", "Alhamdulillah", "الحمدللہ"], ["bye", "Allah Hafiz", "اللہ حافظ"]]),
      q(3, "How do Muslims greet each other?", "مسلمان کیسے سلام کرتے ہیں؟", "🤝", "salam", [["salam", "Assalamu Alaikum", "السلام علیکم"], ["hi", "Hi", "ہائے"], ["bye", "Bye", "بائے"], ["ok", "OK", "ٹھیک"]]),
      q(3, "Who is our Lord?", "ہمارا رب کون ہے؟", "🌙", "allah", [["allah", "Allah", "اللہ"], ["sun", "The Sun", "سورج"], ["king", "A king", "بادشاہ"], ["moon", "The Moon", "چاند"]]),
      q(3, "What is the holy book of Muslims?", "مسلمانوں کی مقدس کتاب کون سی ہے؟", "📖", "quran", [["quran", "The Holy Quran", "قرآن مجید"], ["story", "A story book", "کہانی کی کتاب"], ["news", "A newspaper", "اخبار"], ["draw", "A colouring book", "رنگ بھرو"]]),
      q(3, "In which city is the Kaaba?", "کعبہ کس شہر میں ہے؟", "🕋", "makkah", [["makkah", "Makkah", "مکہ مکرمہ"], ["lahore", "Lahore", "لاہور"], ["karachi", "Karachi", "کراچی"], ["islamabad", "Islamabad", "اسلام آباد"]]),
      q(4, "After wudu, what is needed before salah?", "وضو کے بعد نماز سے پہلے کیا ضروری ہے؟", "🤍", "niyyah", [["niyyah", "Niyyah in the heart", "دل میں نیت"], ["run", "Running", "دوڑ"], ["eat", "Eating", "کھانا"], ["sleep", "Sleeping", "سونا"]]),
      q(4, "Where was our last Prophet ﷺ born?", "ہمارے آخری نبی ﷺ کہاں پیدا ہوئے؟", "🕋", "makkah", [["makkah", "Makkah", "مکہ مکرمہ"], ["madinah", "Madinah", "مدینہ منورہ"], ["lahore", "Lahore", "لاہور"], ["baghdad", "Baghdad", "بغداد"]]),
      q(5, "Where did the Prophet ﷺ go after the Hijrah?", "ہجرت کے بعد نبی ﷺ کہاں تشریف لے گئے؟", "🌙", "madinah", [["madinah", "Madinah", "مدینہ منورہ"], ["taif", "Taif only", "صرف طائف"], ["lahore", "Lahore", "لاہور"], ["rome", "Rome", "روم"]]),
      q(5, "On whom is Zakat obligatory?", "زکوٰۃ کس پر فرض ہے؟", "💰", "nisab", [["nisab", "A Muslim who has wealth equal to nisab", "صاحب نصاب مسلمان"], ["child", "Every small child", "ہر چھوٹا بچہ"], ["poor", "Only the poor", "صرف غریب"], ["none", "Nobody", "کوئی نہیں"]]),
      q(6, "In which cave was the first revelation sent down?", "پہلی وحی کس غار میں نازل ہوئی؟", "⛰️", "hira", [["hira", "Cave Hira", "غار حرا"], ["saur", "Cave Saur", "غار ثور"], ["uhud", "Mount Uhud", "احد"], ["noor", "Only a mosque", "صرف مسجد"]]),
      q(6, "Fasting in Ramadan is which pillar of Islam?", "رمضان کا روزہ اسلام کا کون سا رکن ہے؟", "🌙", "fourth", [["fourth", "The fourth pillar", "چوتھا رکن"], ["first", "The first pillar", "پہلا رکن"], ["fifth", "The fifth pillar", "پانچواں رکن"], ["none", "Not a pillar", "رکن نہیں"]]),
      q(7, "In which month is Hajj performed?", "حج کس مہینے میں ادا کیا جاتا ہے؟", "🕋", "hijjah", [["hijjah", "Dhul Hijjah", "ذوالحجہ"], ["ramadan", "Ramadan", "رمضان"], ["muharram", "Muharram", "محرم"], ["shawwal", "Shawwal", "شوال"]]),
      q(7, "Hadith is the saying or action of whom?", "حدیث کس کی بات یا عمل کو کہتے ہیں؟", "📜", "prophet", [["prophet", "Prophet Muhammad ﷺ", "حضرت محمد ﷺ"], ["poet", "A poet", "شاعر"], ["king", "A king", "بادشاہ"], ["friend", "Any friend", "کوئی دوست"]]),
    ],
    hijri: [
      q(3, "Which is the first month of the Islamic year?", "اسلامی سال کا پہلا مہینہ کون سا ہے؟", "🌙", "muh", [["muh", "Muharram", "محرم"], ["ram", "Ramadan", "رمضان"], ["shaw", "Shawwal", "شوال"], ["hij", "Dhul Hijjah", "ذوالحجہ"]]),
      q(3, "In which month are fasts kept?", "روزے کس مہینے میں رکھے جاتے ہیں؟", "🌙", "ram", [["ram", "Ramadan", "رمضان"], ["muh", "Muharram", "محرم"], ["raj", "Rajab", "رجب"], ["saf", "Safar", "صفر"]]),
      q(4, "In which month does Eid-ul-Fitr come?", "عید الفطر کس مہینے میں آتی ہے؟", "🌙", "shaw", [["shaw", "Shawwal", "شوال"], ["ram", "Ramadan", "رمضان"], ["hij", "Dhul Hijjah", "ذوالحجہ"], ["muh", "Muharram", "محرم"]]),
      q(5, "In which Islamic month is Hajj performed?", "حج کس اسلامی مہینے میں ہوتا ہے؟", "🕋", "hij", [["hij", "Dhul Hijjah", "ذوالحجہ"], ["ram", "Ramadan", "رمضان"], ["shaw", "Shawwal", "شوال"], ["raj", "Rajab", "رجب"]]),
      q(6, "An Islamic month starts with the moon, so it is ___ than a solar month.", "اسلامی مہینہ شمسی مہینے سے کیسا ہوتا ہے؟", "🌙", "short", [["short", "A little shorter", "تھوڑا چھوٹا"], ["long", "Much longer", "بہت لمبا"], ["same", "Always the same", "ہمیشہ برابر"], ["year", "One year long", "ایک سال لمبا"]]),
      q(3, "Which month comes after Ramadan?", "رمضان کے بعد کون سا مہینہ آتا ہے؟", "🌙", "shaw", [["shaw", "Shawwal", "شوال"], ["muh", "Muharram", "محرم"], ["raj", "Rajab", "رجب"], ["hij", "Dhul Hijjah", "ذوالحجہ"]]),
      q(3, "How many Islamic months are there in a year?", "اسلامی سال میں کتنے مہینے ہوتے ہیں؟", "🌙", "12", [["12", "12", "۱۲"], ["10", "10", "۱۰"], ["7", "7", "۷"], ["30", "30", "۳۰"]]),
      q(3, "Ramadan is which Islamic month in order?", "رمضان اسلامی سال کا کون سا مہینہ ہے؟", "🌙", "9", [["9", "The 9th month", "نواں مہینہ"], ["1", "The 1st month", "پہلا مہینہ"], ["12", "The 12th month", "بارہواں مہینہ"], ["3", "The 3rd month", "تیسرا مہینہ"]]),
      q(7, "Which event marks the start of the Islamic calendar?", "اسلامی کیلنڈر کا آغاز کس واقعے سے ہوتا ہے؟", "📜", "hijrah", [["hijrah", "Hijrah to Madinah", "مدینہ کی ہجرت"], ["birth", "The Prophet's birth", "نبی ﷺ کی ولادت"], ["fatah", "Fatah Makkah", "فتح مکہ"], ["badr", "Battle of Badr", "غزوہ بدر"]]),
    ],
    nouns: [
      q(4, "Which word is a noun?", "کون سا لفظ اسم ہے؟", "🏷️", "lahore", [["lahore", "Lahore", "Lahore"], ["run", "run", "run"], ["quickly", "quickly", "quickly"], ["and", "and", "and"]]),
      q(4, "A noun is the name of a ___.", "اسم کس کا نام ہوتا ہے؟", "🏷️", "ppt", [["ppt", "Person, place or thing", "شخص، جگہ یا چیز"], ["action", "Only an action", "صرف کام"], ["feeling", "Only a feeling word as verb", "صرف فعل"], ["sound", "Only a sound", "صرف آواز"]]),
      q(5, "Which word is a proper noun?", "کون سا خاص اسم ہے؟", "🇵🇰", "pakistan", [["pakistan", "Pakistan", "Pakistan"], ["country", "country", "country"], ["city", "city", "city"], ["river", "river", "river"]]),
      q(5, "A common noun is a ___ name.", "عام اسم کیسا نام ہوتا ہے؟", "🏷️", "general", [["general", "General", "عام"], ["special", "Special personal only", "صرف خاص"], ["action", "An action", "کام"], ["colour", "A colour only", "صرف رنگ"]]),
      q(6, "Which word is a collective noun?", "کون سا اجتماعی اسم ہے؟", "🐦", "flock", [["flock", "flock", "flock"], ["bird", "bird", "bird"], ["fly", "fly", "fly"], ["blue", "blue", "blue"]]),
      q(6, "Honesty is a ___ noun.", "Honesty کس قسم کا اسم ہے؟", "💛", "abstract", [["abstract", "Abstract", "مجرد"], ["proper", "Proper", "خاص"], ["animal", "Animal only", "صرف جانور"], ["place", "Place only", "صرف جگہ"]]),
      q(7, "Which noun cannot be counted?", "کون سا اسم گنا نہیں جا سکتا؟", "💧", "water", [["water", "water", "water"], ["book", "book", "book"], ["apple", "apple", "apple"], ["chair", "chair", "chair"]]),
      q(7, "A noun that names a feeling is an ___ noun.", "جذبے کا نام بتانے والا اسم کیا کہلاتا ہے؟", "😊", "abstract", [["abstract", "Abstract", "مجرد"], ["proper", "Proper", "خاص"], ["collective", "Collective", "اجتماعی"], ["material", "Material only", "صرف مادہ"]]),
    ],
    verbs: [
      q(4, "Which word is a verb?", "کون سا لفظ فعل ہے؟", "🏃", "write", [["write", "write", "write"], ["book", "book", "book"], ["red", "red", "red"], ["school", "school", "school"]]),
      q(4, "A verb shows an ___.", "فعل کیا بتاتا ہے؟", "✍️", "action", [["action", "Action or state", "کام یا حالت"], ["name", "Only a name", "صرف نام"], ["colour", "Only a colour", "صرف رنگ"], ["place", "Only a place", "صرف جگہ"]]),
      q(5, "Choose the correct verb: She ___ to school every day.", "درست فعل چنیں: She ___ to school every day.", "🏫", "goes", [["goes", "goes", "goes"], ["go", "go", "go"], ["going", "going", "going"], ["gone", "gone", "gone"]]),
      q(5, "The past tense of play is ___.", "play کا ماضی کیا ہے؟", "⚽", "played", [["played", "played", "played"], ["playing", "playing", "playing"], ["plays", "plays", "plays"], ["playes", "playes", "playes"]]),
      q(6, "Which sentence has a helping verb?", "کس جملے میں معاون فعل ہے؟", "📝", "is", [["is", "Ali is reading.", "Ali is reading."], ["run", "Ali runs.", "Ali runs."], ["play", "They play cricket.", "They play cricket."], ["write", "Sara writes a letter.", "Sara writes a letter."]]),
      q(7, "The past participle of write is ___.", "write کا past participle کیا ہے؟", "✍️", "written", [["written", "written", "written"], ["wrote", "wrote", "wrote"], ["writing", "writing", "writing"], ["writes", "writes", "writes"]]),
    ],
    plural: [
      q(4, "The plural of child is ___.", "child کی جمع کیا ہے؟", "👧", "children", [["children", "children", "children"], ["childs", "childs", "childs"], ["childes", "childes", "childes"], ["child", "child", "child"]]),
      q(4, "The plural of box is ___.", "box کی جمع کیا ہے؟", "📦", "boxes", [["boxes", "boxes", "boxes"], ["boxs", "boxs", "boxs"], ["box", "box", "box"], ["boxies", "boxies", "boxies"]]),
      q(5, "The plural of leaf is ___.", "leaf کی جمع کیا ہے؟", "🍃", "leaves", [["leaves", "leaves", "leaves"], ["leafs", "leafs", "leafs"], ["leafes", "leafes", "leafes"], ["leaf", "leaf", "leaf"]]),
      q(5, "The plural of mouse is ___.", "mouse کی جمع کیا ہے؟", "🐭", "mice", [["mice", "mice", "mice"], ["mouses", "mouses", "mouses"], ["mouse", "mouse", "mouse"], ["mices", "mices", "mices"]]),
      q(6, "The plural of knife is ___.", "knife کی جمع کیا ہے؟", "🔪", "knives", [["knives", "knives", "knives"], ["knifes", "knifes", "knifes"], ["knife", "knife", "knife"], ["knive", "knive", "knive"]]),
      q(7, "The plural of sheep is ___.", "sheep کی جمع کیا ہے؟", "🐑", "sheep", [["sheep", "sheep", "sheep"], ["sheeps", "sheeps", "sheeps"], ["sheepes", "sheepes", "sheepes"], ["sheepies", "sheepies", "sheepies"]]),
    ],
    gender: [
      q(4, "لڑکا کا مونث کیا ہے؟", "لڑکا کا مونث کیا ہے؟", "👦", "larki", [["larki", "لڑکی", "لڑکی"], ["larka", "لڑکا", "لڑکا"], ["bacha", "بچہ", "بچہ"], ["mard", "مرد", "مرد"]]),
      q(4, "استاد کا مونث کیا ہے؟", "استاد کا مونث کیا ہے؟", "👩‍🏫", "ustani", [["ustani", "استانی", "استانی"], ["ustad", "استاد", "استاد"], ["talib", "طالب", "طالب"], ["doctor", "ڈاکٹر", "ڈاکٹر"]]),
      q(5, "بادشاہ کا مونث کیا ہے؟", "بادشاہ کا مونث کیا ہے؟", "👑", "malika", [["malika", "ملکہ", "ملکہ"], ["badshah", "بادشاہ", "بادشاہ"], ["shehzada", "شہزادہ", "شہزادہ"], ["wazir", "وزیر", "وزیر"]]),
      q(6, "مرغا کا مونث کیا ہے؟", "مرغا کا مونث کیا ہے؟", "🐔", "murghi", [["murghi", "مرغی", "مرغی"], ["murga", "مرغا", "مرغا"], ["chuza", "چوزہ", "چوزہ"], ["kabootar", "کبوتر", "کبوتر"]]),
      q(7, "شاعر کا مونث کیا ہے؟", "شاعر کا مونث کیا ہے؟", "📜", "shaira", [["shaira", "شاعرہ", "شاعرہ"], ["shair", "شاعر", "شاعر"], ["adib", "ادیب", "ادیب"], ["katib", "کاتب", "کاتب"]]),
    ],
    jama: [
      q(4, "کتاب کی جمع کیا ہے؟", "کتاب کی جمع کیا ہے؟", "📚", "kutub", [["kutub", "کتابیں", "کتابیں"], ["kitab", "کتاب", "کتاب"], ["kitabi", "کتابی", "کتابی"], ["maktab", "مکتب", "مکتب"]]),
      q(4, "لڑکا کی جمع کیا ہے؟", "لڑکا کی جمع کیا ہے؟", "👦", "larke", [["larke", "لڑکے", "لڑکے"], ["larka", "لڑکا", "لڑکا"], ["larki", "لڑکی", "لڑکی"], ["bacha", "بچہ", "بچہ"]]),
      q(5, "درخت کی جمع کیا ہے؟", "درخت کی جمع کیا ہے؟", "🌳", "darakht", [["darakht", "درخت", "درخت"], ["darakhton", "درختوں (حالت)", "درختوں"], ["paudha", "پودا", "پودا"], ["patta", "پتا", "پتا"]]),
      q(6, "مسجد کی جمع کیا ہے؟", "مسجد کی جمع کیا ہے؟", "🕌", "masajid", [["masajid", "مساجد", "مساجد"], ["masjid", "مسجد", "مسجد"], ["masjidi", "مسجدی", "مسجدی"], ["minar", "مینار", "مینار"]]),
      q(7, "علم کی جمع کیا ہے؟", "علم کی جمع کیا ہے؟", "📘", "uloom", [["uloom", "علوم", "علوم"], ["ilm", "علم", "علم"], ["alim", "عالم", "عالم"], ["taleem", "تعلیم", "تعلیم"]]),
    ],
    living: [
      q(4, "Which of these is a living thing?", "ان میں سے جاندار کون ہے؟", "🌱", "plant", [["plant", "A plant", "پودا"], ["stone", "A stone", "پتھر"], ["chair", "A chair", "کرسی"], ["bottle", "A bottle", "بوتل"]]),
      q(4, "Living things need food, water and ___.", "جانداروں کو خوراک، پانی اور ___ چاہیے۔", "💨", "air", [["air", "Air", "ہوا"], ["plastic", "Plastic", "پلاسٹک"], ["metal", "Metal", "دھات"], ["glass", "Glass", "شیشہ"]]),
      q(5, "Which of these is a non-living thing?", "ان میں سے بے جان چیز کون سی ہے؟", "🪨", "rock", [["rock", "A rock", "پتھر"], ["bird", "A bird", "پرندہ"], ["tree", "A tree", "درخت"], ["fish", "A fish", "مچھلی"]]),
      q(5, "Living things can ___.", "جاندار کیا کر سکتے ہیں؟", "🌱", "grow", [["grow", "Grow and reproduce", "بڑھنا اور نسل بڑھانا"], ["rust", "Only rust", "صرف زنگ"], ["melt", "Only melt", "صرف پگھلنا"], ["none", "Nothing", "کچھ نہیں"]]),
      q(6, "Plants make their own food, so they are ___.", "پودے اپنا کھانا خود بناتے ہیں، اس لیے وہ کیا ہیں؟", "🍃", "auto", [["auto", "Autotrophs / producers", "خود خوراک بنانے والے"], ["hetero", "Only consumers", "صرف صارف"], ["dead", "Non-living", "بے جان"], ["rock", "Rocks", "پتھر"]]),
      q(7, "Microorganisms are living things that are ___.", "خوردبینی جاندار کیسے ہوتے ہیں؟", "🔬", "tiny", [["tiny", "Too small to see without a microscope", "خوردبین کے بغیر نظر نہیں آتے"], ["huge", "Always huge", "ہمیشہ بہت بڑے"], ["rock", "A kind of rock", "پتھر کی قسم"], ["cloud", "A kind of cloud", "بادل کی قسم"]]),
    ],
    plants: [
      q(4, "Which part of a plant takes water from the soil?", "پودے کا کون سا حصہ مٹی سے پانی لیتا ہے؟", "🌱", "root", [["root", "Root", "جڑ"], ["flower", "Flower", "پھول"], ["fruit", "Fruit", "پھل"], ["seed only", "Only the seed coat", "صرف بیج کا چھلکا"]]),
      q(4, "Leaves make food using sunlight. This process needs ___.", "پتے سورج کی روشنی سے کھانا بناتے ہیں۔ اس عمل کو کیا چاہیے؟", "☀️", "sun", [["sun", "Sunlight, water and carbon dioxide", "روشنی، پانی اور کاربن ڈائی آکسائیڈ"], ["only soil", "Only soil", "صرف مٹی"], ["only wind", "Only wind", "صرف ہوا"], ["only stones", "Only stones", "صرف پتھر"]]),
      q(5, "The stem carries water from roots to ___.", "تنا پانی جڑوں سے کہاں لے جاتا ہے؟", "🌿", "leaves", [["leaves", "Leaves", "پتوں تک"], ["soil", "Back to soil only", "صرف مٹی میں"], ["stones", "Stones", "پتھروں تک"], ["air only", "Only air", "صرف ہوا میں"]]),
      q(5, "A seed needs water, air and a suitable ___ to grow.", "بیج کو اگنے کے لیے پانی، ہوا اور مناسب ___ چاہیے۔", "🌡️", "temp", [["temp", "Temperature", "درجہ حرارت"], ["plastic", "Plastic", "پلاسٹک"], ["metal", "Metal", "دھات"], ["noise", "Noise", "شور"]]),
      q(6, "Photosynthesis happens mainly in the ___.", "ضیائی تالیف زیادہ تر کہاں ہوتی ہے؟", "🍃", "leaf", [["leaf", "Leaves", "پتوں میں"], ["root", "Roots only", "صرف جڑوں میں"], ["flower only", "Flowers only", "صرف پھولوں میں"], ["soil", "Soil", "مٹی میں"]]),
      q(7, "Plants take in carbon dioxide and give out ___.", "پودے کاربن ڈائی آکسائیڈ لیتے اور کیا خارج کرتے ہیں؟", "🌳", "oxygen", [["oxygen", "Oxygen", "آکسیجن"], ["smoke", "Smoke", "دھواں"], ["dust", "Dust", "دھول"], ["salt", "Salt", "نمک"]]),
    ],
    safety: [
      q(4, "When the traffic light is red, we should ___.", "جب ٹریفک بتی سرخ ہو تو ہمیں کیا کرنا چاہیے؟", "🚦", "stop", [["stop", "Stop", "رکنا"], ["go", "Go fast", "تیز جانا"], ["run", "Run across", "دوڑ کر پار کرنا"], ["play", "Play on the road", "سڑک پر کھیلنا"]]),
      q(4, "We should cross the road at a ___.", "سڑک کہاں سے پار کرنی چاہیے؟", "🚸", "zebra", [["zebra", "Zebra crossing", "زیبرا کراسنگ"], ["middle", "Middle of the road", "سڑک کے بیچ"], ["corner", "Blind corner running", "موڑ پر دوڑ کر"], ["anywhere", "Anywhere", "کہیں بھی"]]),
      q(5, "If there is a fire, we should ___.", "اگر آگ لگ جائے تو ہمیں کیا کرنا چاہیے؟", "🔥", "exit", [["exit", "Leave calmly and tell an adult", "آرام سے نکلنا اور بڑے کو بتانا"], ["hide", "Hide under a bed", "پلنگ کے نیچے چھپنا"], ["lift", "Use the lift", "لفٹ استعمال کرنا"], ["play", "Keep playing", "کھیلتے رہنا"]]),
      q(6, "We should not touch a broken electric wire because it can give an ___.", "ٹوٹی بجلی کی تار کو کیوں نہیں چھونا چاہیے؟", "⚡", "shock", [["shock", "Electric shock", "بجلی کا جھٹکا"], ["gift", "A gift", "تحفہ"], ["light", "Safe light", "محفوظ روشنی"], ["food", "Food", "کھانا"]]),
      q(7, "A first-aid box is used for ___.", "فرسٹ ایڈ باکس کس لیے ہوتا ہے؟", "🩹", "injury", [["injury", "Small injuries and emergencies", "چھوٹی چوٹ اور ہنگامی مدد"], ["games", "Only games", "صرف کھیل"], ["books", "Storing books", "کتابیں رکھنا"], ["food", "Storing food", "کھانا رکھنا"]]),
    ],
    money: [
      q(4, "Pakistan's currency is the ___.", "پاکستان کی کرنسی کیا ہے؟", "💵", "rupee", [["rupee", "Rupee", "روپیہ"], ["dollar", "Dollar", "ڈالر"], ["riyal", "Riyal", "ریال"], ["pound", "Pound", "پاؤنڈ"]]),
      q(4, "How many paisa are in one rupee?", "ایک روپے میں کتنے پیسے ہوتے ہیں؟", "🪙", "100", [["100", "100", "۱۰۰"], ["10", "10", "۱۰"], ["50", "50", "۵۰"], ["20", "20", "۲۰"]]),
      q(5, "A notebook costs 45 rupees. You pay 50. How much change do you get?", "کاپی ۴۵ روپے کی ہے۔ آپ ۵۰ دیتے ہیں۔ کتنے واپس ملیں گے؟", "💵", "5", [["5", "5 rupees", "۵ روپے"], ["10", "10 rupees", "۱۰ روپے"], ["45", "45 rupees", "۴۵ روپے"], ["95", "95 rupees", "۹۵ روپے"]]),
      q(6, "Three 100-rupee notes and one 50-rupee note make ___.", "تین ۱۰۰ کے نوٹ اور ایک ۵۰ کا نوٹ کتنے روپے ہیں؟", "💵", "350", [["350", "350", "۳۵۰"], ["300", "300", "۳۰۰"], ["250", "250", "۲۵۰"], ["150", "150", "۱۵۰"]]),
      q(7, "If one pen costs 25 rupees, 8 pens cost ___.", "اگر ایک قلم ۲۵ روپے کا ہے تو ۸ قلم کتنے کے ہوں گے؟", "🖊️", "200", [["200", "200", "۲۰۰"], ["100", "100", "۱۰۰"], ["175", "175", "۱۷۵"], ["225", "225", "۲۲۵"]]),
    ],
    articles: [
      q(4, "___ apple.", "___ apple.", "🍎", "an", [["an", "An", "An"], ["a", "A", "A"], ["thes", "Thes", "Thes"], ["and", "And", "And"]]),
      q(4, "___ book.", "___ book.", "📘", "a", [["a", "A", "A"], ["an", "An", "An"], ["am", "Am", "Am"], ["is", "Is", "Is"]]),
      q(5, "___ sun rises in the east.", "___ sun rises in the east.", "☀️", "the", [["the", "The", "The"], ["a", "A", "A"], ["an", "An", "An"], ["some", "Some", "Some"]]),
      q(6, "He is ___ honest boy.", "He is ___ honest boy.", "👦", "an", [["an", "an", "an"], ["a", "a", "a"], ["the", "the only choice always", "the"], ["no", "no article ever", "no"]]),
      q(7, "___ Quran is the holy book of Muslims.", "___ Quran is the holy book of Muslims.", "📖", "the", [["the", "The", "The"], ["a", "A", "A"], ["an", "An", "An"], ["some", "Some", "Some"]]),
    ],
    pronouns: [
      q(4, "Ali is a boy. ___ is kind.", "Ali is a boy. ___ is kind.", "👦", "he", [["he", "He", "He"], ["she", "She", "She"], ["it", "It", "It"], ["they", "They", "They"]]),
      q(4, "Ayesha is a girl. ___ likes reading.", "Ayesha is a girl. ___ likes reading.", "👧", "she", [["she", "She", "She"], ["he", "He", "He"], ["it", "It", "It"], ["we", "We", "We"]]),
      q(5, "The books are new. ___ are on the table.", "The books are new. ___ are on the table.", "📚", "they", [["they", "They", "They"], ["he", "He", "He"], ["she", "She", "She"], ["it", "It", "It"]]),
      q(6, "This is my bag. The bag is ___.", "This is my bag. The bag is ___.", "🎒", "mine", [["mine", "mine", "mine"], ["my", "my", "my"], ["me", "me", "me"], ["I", "I", "I"]]),
      q(7, "Sara and I went to the park. ___ played there.", "Sara and I went to the park. ___ played there.", "🏞️", "we", [["we", "We", "We"], ["they", "They", "They"], ["us", "Us", "Us"], ["our", "Our", "Our"]]),
    ],
    evenodd: [],
    measure: [
      q(4, "We measure length in ___.", "لمبائی کس میں ناپتے ہیں؟", "📏", "metre", [["metre", "Metres or centimetres", "میٹر یا سینٹی میٹر"], ["litre", "Litres", "لیٹر"], ["kg", "Kilograms", "کلوگرام"], ["hour", "Hours", "گھنٹے"]]),
      q(4, "1 metre = ___ centimetres.", "۱ میٹر = ___ سینٹی میٹر۔", "📏", "100", [["100", "100", "۱۰۰"], ["10", "10", "۱۰"], ["1000", "1000", "۱۰۰۰"], ["50", "50", "۵۰"]]),
      q(5, "We measure the mass of a bag in ___.", "بستے کا وزن کس میں ناپتے ہیں؟", "⚖️", "kg", [["kg", "Kilograms", "کلوگرام"], ["litre", "Litres", "لیٹر"], ["metre", "Metres", "میٹر"], ["hour", "Hours", "گھنٹے"]]),
      q(5, "1 kilogram = ___ grams.", "۱ کلوگرام = ___ گرام۔", "⚖️", "1000", [["1000", "1000", "۱۰۰۰"], ["100", "100", "۱۰۰"], ["10", "10", "۱۰"], ["500", "500", "۵۰۰"]]),
      q(6, "1 litre = ___ millilitres.", "۱ لیٹر = ___ ملی لیٹر۔", "🧴", "1000", [["1000", "1000", "۱۰۰۰"], ["100", "100", "۱۰۰"], ["10", "10", "۱۰"], ["500", "500", "۵۰۰"]]),
      q(7, "1 kilometre = ___ metres.", "۱ کلومیٹر = ___ میٹر۔", "🛣️", "1000", [["1000", "1000", "۱۰۰۰"], ["100", "100", "۱۰۰"], ["10", "10", "۱۰"], ["500", "500", "۵۰۰"]]),
    ],
    health: [
      q(4, "Which food group helps us grow?", "کون سا غذائی گروہ بڑھنے میں مدد کرتا ہے؟", "🥛", "protein", [["protein", "Body-building foods like milk and eggs", "دودھ اور انڈے جیسی غذا"], ["sweets", "Only sweets", "صرف مٹھائی"], ["soda", "Only fizzy drinks", "صرف بوتلیں"], ["chips", "Only chips", "صرف چپس"]]),
      q(5, "Clean drinking water helps prevent ___.", "صاف پینے کا پانی کس سے بچاتا ہے؟", "💧", "disease", [["disease", "Water-borne diseases", "پانی سے پھیلنے والی بیماریاں"], ["rain", "Rain", "بارش"], ["wind", "Wind", "ہوا"], ["night", "Night", "رات"]]),
      q(6, "Vaccines help the body fight ___.", "ویکسین جسم کو کس سے لڑنے میں مدد دیتی ہیں؟", "💉", "disease", [["disease", "Some diseases", "کچھ بیماریاں"], ["hunger", "Only hunger", "صرف بھوک"], ["coldwind", "Only wind", "صرف ہوا"], ["noise", "Noise", "شور"]]),
      q(7, "A deficiency of vitamin C can cause ___.", "وٹامن سی کی کمی سے کیا ہو سکتا ہے؟", "🍊", "scurvy", [["scurvy", "Scurvy", "سکوروی"], ["night", "Night blindness only", "صرف شب کوری"], ["rickets", "Rickets only", "صرف رکٹس"], ["none", "No effect", "کوئی اثر نہیں"]]),
    ],
    divide: [],
    fractions: [
      q(5, "1/2 is equal to which fraction?", "۱/۲ کس کسر کے برابر ہے؟", "🍕", "24", [["24", "2/4", "۲/۴"], ["13", "1/3", "۱/۳"], ["14", "1/4", "۱/۴"], ["34", "3/4", "۳/۴"]]),
      q(5, "Which fraction is greater?", "کون سی کسر بڑی ہے؟", "⚖️", "12", [["12", "1/2", "۱/۲"], ["14", "1/4", "۱/۴"], ["18", "1/8", "۱/۸"], ["16", "1/6", "۱/۶"]]),
      q(5, "The bottom number of a fraction is the ___.", "کسر کا نچلا عدد کیا کہلاتا ہے؟", "🔢", "den", [["den", "Denominator", "مخرج"], ["num", "Numerator", "شمار کنندہ"], ["sum", "Sum", "مجموعہ"], ["diff", "Difference", "فرق"]]),
      q(6, "1/4 + 1/4 = ?", "۱/۴ + ۱/۴ = ؟", "🍕", "half", [["half", "1/2", "۱/۲"], ["14", "1/4", "۱/۴"], ["1", "1", "۱"], ["34", "3/4", "۳/۴"]]),
      q(6, "3/5 of 20 is ___.", "۲۰ کا ۳/۵ کتنا ہے؟", "🔢", "12", [["12", "12", "۱۲"], ["15", "15", "۱۵"], ["8", "8", "۸"], ["5", "5", "۵"]]),
      q(7, "2/3 + 1/6 = ?", "۲/۳ + ۱/۶ = ؟", "🔢", "56", [["56", "5/6", "۵/۶"], ["36", "3/6", "۳/۶"], ["1", "1", "۱"], ["23", "2/3", "۲/۳"]]),
      q(7, "3/4 - 1/2 = ?", "۳/۴ - ۱/۲ = ؟", "🔢", "14", [["14", "1/4", "۱/۴"], ["12", "1/2", "۱/۲"], ["1", "1", "۱"], ["24", "2/4", "۲/۴"]]),
    ],
    adjectives: [
      q(5, "Which word is an adjective?", "کون سا لفظ صفت ہے؟", "✨", "brave", [["brave", "brave", "brave"], ["run", "run", "run"], ["school", "school", "school"], ["quickly", "quickly", "quickly"]]),
      q(5, "An adjective describes a ___.", "صفت کس کی وضاحت کرتی ہے؟", "✨", "noun", [["noun", "Noun", "اسم"], ["verb", "Only a verb", "صرف فعل"], ["comma", "A comma", "کوما"], ["number only", "Only a number sign", "صرف نشان"]]),
      q(6, "The comparative of tall is ___.", "tall کا تقابلی درجہ کیا ہے؟", "🌴", "taller", [["taller", "taller", "taller"], ["tallest", "tallest", "tallest"], ["more tallest", "more tallest", "more tallest"], ["talling", "talling", "talling"]]),
      q(7, "The superlative of good is ___.", "good کا اعلیٰ درجہ کیا ہے؟", "⭐", "best", [["best", "best", "best"], ["better", "better", "better"], ["goodest", "goodest", "goodest"], ["more good", "more good", "more good"]]),
    ],
    tenses: [
      q(5, "I ___ a letter yesterday.", "I ___ a letter yesterday.", "✉️", "wrote", [["wrote", "wrote", "wrote"], ["write", "write", "write"], ["writing", "writing", "writing"], ["writes", "writes", "writes"]]),
      q(5, "They ___ cricket now.", "They ___ cricket now.", "🏏", "are", [["are", "are playing", "are playing"], ["play", "play", "play"], ["played", "played", "played"], ["plays", "plays", "plays"]]),
      q(6, "She ___ her homework already.", "She ___ her homework already.", "📘", "has", [["has", "has finished", "has finished"], ["finish", "finish", "finish"], ["finishing", "finishing", "finishing"], ["finishes yesterday", "finishes yesterday", "finishes yesterday"]]),
      q(7, "By next year, they ___ the new school.", "By next year, they ___ the new school.", "🏫", "will", [["will", "will have built", "will have built"], ["build", "build", "build"], ["built", "built", "built"], ["building", "building", "building"]]),
    ],
    urduverbs: [
      q(5, "کون سا لفظ فعل ہے؟", "کون سا لفظ فعل ہے؟", "✍️", "parhna", [["parhna", "پڑھنا", "پڑھنا"], ["kitab", "کتاب", "کتاب"], ["bara", "بڑا", "بڑا"], ["school", "اسکول", "اسکول"]]),
      q(5, "کون سا لفظ صفت ہے؟", "کون سا لفظ صفت ہے؟", "✨", "nek", [["nek", "نیک", "نیک"], ["durna", "دوڑنا", "دوڑنا"], ["larka", "لڑکا", "لڑکا"], ["ghar", "گھر", "گھر"]]),
      q(6, "جملہ 'احمد خط لکھتا ہے' میں فعل کون سا ہے؟", "جملہ 'احمد خط لکھتا ہے' میں فعل کون سا ہے؟", "✉️", "likhta", [["likhta", "لکھتا ہے", "لکھتا ہے"], ["ahmad", "احمد", "احمد"], ["khat", "خط", "خط"], ["hai only as noun", "صرف احمد", "صرف احمد"]]),
      q(7, "ماضی کی مثال کون سی ہے؟", "ماضی کی مثال کون سی ہے؟", "⏳", "gaya", [["gaya", "وہ گیا", "وہ گیا"], ["jata", "وہ جاتا ہے", "وہ جاتا ہے"], ["jayega", "وہ جائے گا", "وہ جائے گا"], ["ja", "جا", "جا"]]),
    ],
    matter: [
      q(5, "Which of these is a solid?", "ان میں سے ٹھوس کون سا ہے؟", "🧊", "ice", [["ice", "Ice", "برف"], ["water", "Water", "پانی"], ["steam", "Steam", "بھاپ"], ["air", "Air", "ہوا"]]),
      q(5, "Water is a ___.", "پانی کیا ہے؟", "💧", "liquid", [["liquid", "Liquid", "مائع"], ["solid", "Solid", "ٹھوس"], ["gas", "Gas", "گیس"], ["metal", "Metal", "دھات"]]),
      q(6, "Steam is water in the ___ state.", "بھاپ پانی کی کون سی حالت ہے؟", "♨️", "gas", [["gas", "Gas", "گیس"], ["solid", "Solid", "ٹھوس"], ["liquid", "Liquid", "مائع"], ["metal", "Metal", "دھات"]]),
      q(6, "Ice melts into water when we ___.", "برف پانی کب بنتی ہے؟", "🧊", "heat", [["heat", "Heat it", "اسے گرم کریں"], ["cool", "Cool it more", "اور ٹھنڈا کریں"], ["freeze", "Freeze it", "جما دیں"], ["hide", "Hide it", "چھپا دیں"]]),
      q(7, "Matter is anything that has mass and occupies ___.", "مادہ وہ چیز ہے جس کی کمیت ہو اور جو ___ گھیرے۔", "📦", "space", [["space", "Space", "جگہ"], ["sound", "Only sound", "صرف آواز"], ["light", "Only light", "صرف روشنی"], ["time", "Only time", "صرف وقت"]]),
    ],
    earth: [
      q(5, "Earth moves around the ___.", "زمین کس کے گرد گھومتی ہے؟", "☀️", "sun", [["sun", "Sun", "سورج"], ["moon", "Moon", "چاند"], ["mars", "Mars", "مریخ"], ["star only other", "Only other stars", "صرف دوسرے ستارے"]]),
      q(5, "The Moon gets its light from the ___.", "چاند کو روشنی کہاں سے ملتی ہے؟", "🌙", "sun", [["sun", "Sun", "سورج"], ["earth", "Earth", "زمین"], ["itself", "Itself", "خود سے"], ["stars only", "Only stars", "صرف ستارے"]]),
      q(6, "Day and night happen because Earth ___.", "دن رات کیوں ہوتے ہیں؟", "🌍", "spin", [["spin", "Rotates on its axis", "اپنے محور پر گھومتی ہے"], ["stop", "Stops moving", "رک جاتی ہے"], ["moonspin", "The Moon spins around us daily as the only cause", "صرف چاند"], ["cloud", "Clouds cover the Sun", "بادل سورج ڈھانپتے ہیں"]]),
      q(7, "How many planets orbit the Sun?", "سورج کے گرد کتنے سیارے گھومتے ہیں؟", "🪐", "8", [["8", "Eight", "آٹھ"], ["9", "Nine including the Sun", "نو بشمول سورج"], ["5", "Five", "پانچ"], ["12", "Twelve", "بارہ"]]),
    ],
    prepositions: [
      q(5, "The cat is ___ the table.", "The cat is ___ the table.", "🐱", "under", [["under", "under", "under"], ["run", "run", "run"], ["blue", "blue", "blue"], ["quickly", "quickly", "quickly"]]),
      q(5, "A preposition shows ___.", "حرف جار کیا بتاتا ہے؟", "📍", "place", [["place", "Place, time or direction", "جگہ، وقت یا سمت"], ["action", "Only action", "صرف کام"], ["name", "Only a name", "صرف نام"], ["feeling", "Only a feeling", "صرف جذبہ"]]),
      q(6, "The book is ___ the bag.", "The book is ___ the bag.", "🎒", "in", [["in", "in", "in"], ["under", "under", "under"], ["behind", "behind", "behind"], ["near", "near", "near"]]),
      q(7, "We reached school ___ 8 o'clock.", "We reached school ___ 8 o'clock.", "🕗", "at", [["at", "at", "at"], ["in", "in", "in"], ["on", "on", "on"], ["under", "under", "under"]]),
    ],
    punctuation: [
      q(5, "A sentence that asks something ends with a ___.", "سوالیہ جملہ کس نشان پر ختم ہوتا ہے؟", "❓", "q", [["q", "Question mark", "سوالیہ نشان"], ["stop", "Full stop", "ختمہ"], ["comma", "Comma", "سکتہ"], ["colon", "Colon", "رابطہ"]]),
      q(5, "A telling sentence ends with a ___.", "خبریہ جملہ کس نشان پر ختم ہوتا ہے؟", "۔", "stop", [["stop", "Full stop", "ختمہ"], ["q", "Question mark", "سوالیہ نشان"], ["excl", "Exclamation mark", "فجائیہ"], ["comma", "Comma", "سکتہ"]]),
      q(6, "We use a comma to ___.", "سکتہ کس لیے استعمال ہوتا ہے؟", "،", "pause", [["pause", "Show a short pause", "مختصر وقفہ"], ["end", "Always end a question", "ہمیشہ سوال ختم کرنا"], ["shout", "Show shouting only", "صرف چلانا"], ["name", "Name a person", "شخص کا نام"]]),
      q(7, "Inverted commas are used for ___.", "واوین کس لیے استعمال ہوتی ہیں؟", "❝", "speech", [["speech", "Direct speech", "براہ راست گفتگو"], ["add", "Adding numbers", "اعداد جمع کرنا"], ["maps", "Drawing maps", "نقشے بنانا"], ["time", "Telling time only", "صرف وقت"]]),
    ],
    jumlay: [
      q(5, "درست جملہ کون سا ہے؟", "درست جملہ کون سا ہے؟", "📝", "ok", [["ok", "احمد اسکول جاتا ہے۔", "احمد اسکول جاتا ہے۔"], ["bad", "جاتا احمد اسکول۔", "جاتا احمد اسکول۔"], ["bad2", "اسکول احمد۔", "اسکول احمد۔"], ["bad3", "ہے۔ جاتا", "ہے۔ جاتا"]]),
      q(5, "سوالیہ جملے کے آخر میں کیا لگاتے ہیں؟", "سوالیہ جملے کے آخر میں کیا لگاتے ہیں؟", "❓", "q", [["q", "؟", "؟"], ["stop", "۔", "۔"], ["comma", "،", "،"], ["excl", "!", "!"]]),
      q(6, "فاعل جملے میں کیا ہوتا ہے؟", "فاعل جملے میں کیا ہوتا ہے؟", "👤", "doer", [["doer", "کام کرنے والا", "کام کرنے والا"], ["verb", "صرف فعل", "صرف فعل"], ["sign", "صرف نشان", "صرف نشان"], ["place", "صرف جگہ کا نام بغیر کام", "صرف جگہ"]]),
      q(7, "مرکب جملے میں کتنے جملے جڑے ہوتے ہیں؟", "مرکب جملے میں کتنے جملے جڑے ہوتے ہیں؟", "📝", "two", [["two", "دو یا زیادہ", "دو یا زیادہ"], ["one", "صرف ایک", "صرف ایک"], ["zero", "کوئی نہیں", "کوئی نہیں"], ["half", "آدھا", "آدھا"]]),
    ],
    habitats: [
      q(5, "A fish lives in ___.", "مچھلی کہاں رہتی ہے؟", "🐟", "water", [["water", "Water", "پانی"], ["desert", "A desert", "صحرا"], ["tree", "A tree nest only", "صرف گھونسلہ"], ["cave fire", "Fire", "آگ"]]),
      q(5, "A camel is adapted to live in a ___.", "اونٹ کس جگہ رہنے کے لیے موزوں ہے؟", "🐪", "desert", [["desert", "Desert", "صحرا"], ["ocean", "Ocean", "سمندر"], ["ice", "Ice only", "صرف برف"], ["river", "River only", "صرف دریا"]]),
      q(6, "Polar bears live in ___ regions.", "قطبی ریچھ کہاں رہتے ہیں؟", "🐻‍❄️", "cold", [["cold", "Very cold", "بہت ٹھنڈے"], ["hot", "Hot deserts", "گرم صحرا"], ["jungle", "Hot jungles only", "صرف گرم جنگل"], ["city", "Cities", "شہر"]]),
      q(7, "A habitat is the ___ of a living thing.", "مسکن کیا ہوتا ہے؟", "🏡", "home", [["home", "Natural home", "قدرتی گھر"], ["food", "Only its food", "صرف خوراک"], ["name", "Only its name", "صرف نام"], ["colour", "Only its colour", "صرف رنگ"]]),
    ],
    decimals: [
      q(6, "0.5 is equal to which fraction?", "۰.۵ کس کسر کے برابر ہے؟", "🔢", "half", [["half", "1/2", "۱/۲"], ["quarter", "1/4", "۱/۴"], ["tenth", "1/10", "۱/۱۰"], ["third", "1/3", "۱/۳"]]),
      q(6, "The first digit after the decimal point shows ___.", "اعشاریہ کے بعد پہلا ہندسہ کیا بتاتا ہے؟", "🔢", "tenth", [["tenth", "Tenths", "دسواں حصہ"], ["ones", "Ones", "اکائی"], ["tens", "Tens", "دہائی"], ["hundreds", "Hundreds", "سینکڑہ"]]),
      q(6, "0.7 + 0.2 = ?", "۰.۷ + ۰.۲ = ؟", "🔢", "09", [["09", "0.9", "۰.۹"], ["09b", "0.09", "۰.۰۹"], ["9", "9", "۹"], ["72", "0.72", "۰.۷۲"]]),
      q(7, "Which decimal is greater?", "کون سا اعشاریہ بڑا ہے؟", "🔢", "075", [["075", "0.75", "۰.۷۵"], ["07", "0.7", "۰.۷"], ["705", "0.705", "۰.۷۰۵"], ["0750", "0.075", "۰.۰۷۵"]]),
      q(7, "2.5 × 10 = ?", "۲.۵ × ۱۰ = ؟", "🔢", "25", [["25", "25", "۲۵"], ["2.5", "2.5", "۲.۵"], ["0.25", "0.25", "۰.۲۵"], ["250", "250", "۲۵۰"]]),
    ],
    geometry: [
      q(6, "A right angle measures ___.", "قائمہ زاویہ کتنے درجے کا ہوتا ہے؟", "📐", "90", [["90", "90°", "۹۰"], ["45", "45°", "۴۵"], ["180", "180°", "۱۸۰"], ["60", "60°", "۶۰"]]),
      q(6, "The radius of a circle is ___ the diameter.", "دائرے کا رداس قطر کا کتنا ہوتا ہے؟", "⚪", "half", [["half", "Half", "آدھا"], ["double", "Double", "دگنا"], ["same", "The same", "برابر"], ["triple", "Triple", "تین گنا"]]),
      q(7, "Area of a square with side 6 cm is ___.", "ضلع ۶ سینٹی میٹر والے مربع کا رقبہ کتنا ہے؟", "⬛", "36", [["36", "36 cm²", "۳۶"], ["24", "24 cm²", "۲۴"], ["12", "12 cm²", "۱۲"], ["18", "18 cm²", "۱۸"]]),
      q(7, "Perimeter of a rectangle 8 cm by 3 cm is ___.", "۸ سینٹی میٹر لمبائی اور ۳ سینٹی میٹر چوڑائی والے مستطیل کا احاطہ کتنا ہے؟", "▭", "22", [["22", "22 cm", "۲۲"], ["24", "24 cm", "۲۴"], ["11", "11 cm", "۱۱"], ["16", "16 cm", "۱۶"]]),
      q(7, "The sum of angles in a triangle is ___.", "مثلث کے زاویوں کا مجموعہ کتنا ہے؟", "🔺", "180", [["180", "180°", "۱۸۰"], ["90", "90°", "۹۰"], ["360", "360°", "۳۶۰"], ["100", "100°", "۱۰۰"]]),
      q(6, "How many sides does a hexagon have?", "مسدس کی کتنی ضلعیں ہوتی ہیں؟", "⬡", "6", [["6", "6", "۶"], ["5", "5", "۵"], ["8", "8", "۸"], ["4", "4", "۴"]]),
      q(6, "An angle greater than 90° but less than 180° is ___.", "۹۰ سے بڑا اور ۱۸۰ سے چھوٹا زاویہ کیا کہلاتا ہے؟", "📐", "obtuse", [["obtuse", "Obtuse", "منفرجہ"], ["acute", "Acute", "حادہ"], ["right", "Right", "قائمہ"], ["full", "Full turn", "مکمل چکر"]]),
      q(7, "Area of a rectangle 9 cm by 4 cm is ___.", "۹ سینٹی میٹر لمبائی اور ۴ سینٹی میٹر چوڑائی والے مستطیل کا رقبہ کتنا ہے؟", "▭", "36", [["36", "36 cm²", "۳۶"], ["26", "26 cm²", "۲۶"], ["13", "13 cm²", "۱۳"], ["18", "18 cm²", "۱۸"]]),
      q(7, "Perimeter of a square with side 7 cm is ___.", "ضلع ۷ سینٹی میٹر والے مربع کا احاطہ کتنا ہے؟", "⬛", "28", [["28", "28 cm", "۲۸"], ["49", "49 cm", "۴۹"], ["14", "14 cm", "۱۴"], ["21", "21 cm", "۲۱"]]),
      q(7, "The average of 8, 10 and 12 is ___.", "۸، ۱۰ اور ۱۲ کا اوسط کیا ہے؟", "🔢", "10", [["10", "10", "۱۰"], ["8", "8", "۸"], ["12", "12", "۱۲"], ["30", "30", "۳۰"]]),
    ],
    science: [
      q(6, "Plants make food in the leaves by ___.", "پودے پتوں میں کھانا کس عمل سے بناتے ہیں؟", "🍃", "photo", [["photo", "Photosynthesis", "ضیائی تالیف"], ["digest", "Digestion", "ہاضمہ"], ["freeze", "Freezing", "جمنا"], ["melt", "Melting", "پگھلنا"]]),
      q(6, "We breathe with our ___.", "ہم کس عضو سے سانس لیتے ہیں؟", "🫁", "lungs", [["lungs", "Lungs", "پھیپھڑے"], ["heart", "Heart", "دل"], ["stomach", "Stomach", "معدہ"], ["bone", "Bones", "ہڈیاں"]]),
      q(6, "A shadow forms when light is ___.", "سایہ کب بنتا ہے؟", "🌑", "block", [["block", "Blocked", "روکی جائے"], ["bent only", "Only bent by water", "صرف پانی سے مڑے"], ["sound", "Turned into sound", "آواز بنے"], ["none", "Never blocked", "کبھی نہ رکے"]]),
      q(7, "Light travels in ___.", "روشنی کیسے سفر کرتی ہے؟", "💡", "straight", [["straight", "Straight lines", "سیدھی لکیروں میں"], ["circle", "Only circles", "صرف دائروں میں"], ["stop", "It does not travel", "سفر نہیں کرتی"], ["sound", "As sound", "آواز بن کر"]]),
      q(7, "Sound is produced by ___.", "آواز کیسے پیدا ہوتی ہے؟", "🔔", "vibrate", [["vibrate", "Vibration", "تھرتھراہٹ"], ["colour", "Changing colour", "رنگ بدلنا"], ["smell", "Smell", "خوشبو"], ["none", "No movement", "بغیر حرکت"]]),
      q(7, "A good conductor of electricity is ___.", "بجلی کا اچھا موصل کون سا ہے؟", "🔌", "copper", [["copper", "Copper", "تانبا"], ["rubber", "Rubber", "ربڑ"], ["wood", "Dry wood", "خشک لکڑی"], ["plastic", "Plastic", "پلاسٹک"]]),
      q(6, "The heart pumps ___.", "دل کیا پمپ کرتا ہے؟", "❤️", "blood", [["blood", "Blood", "خون"], ["air", "Air", "ہوا"], ["food", "Food", "کھانا"], ["water only", "Only water", "صرف پانی"]]),
      q(6, "A magnet attracts ___.", "مقناطیس کس کو کھینچتا ہے؟", "🧲", "iron", [["iron", "Iron", "لوہا"], ["wood", "Wood", "لکڑی"], ["paper", "Paper", "کاغذ"], ["plastic", "Plastic", "پلاسٹک"]]),
      q(7, "Friction is a force that ___.", "رگڑ ایسی قوت ہے جو ___۔", "🧲", "oppose", [["oppose", "Opposes motion", "حرکت کی مخالفت کرتی ہے"], ["help", "Always speeds things up", "ہمیشہ تیز کرتی ہے"], ["light", "Makes light", "روشنی بناتی ہے"], ["sound", "Only makes sound", "صرف آواز بناتی ہے"]]),
      q(7, "Bones give the body ___.", "ہڈیاں جسم کو کیا دیتی ہیں؟", "🦴", "shape", [["shape", "Shape and support", "شکل اور سہارا"], ["food", "Only food", "صرف کھانا"], ["light", "Light", "روشنی"], ["sound", "Sound", "آواز"]]),
    ],
    social: [
      q(6, "How many provinces does Pakistan have?", "پاکستان کے کتنے صوبے ہیں؟", "🗺️", "4", [["4", "Four", "چار"], ["2", "Two", "دو"], ["6", "Six", "چھ"], ["1", "One", "ایک"]]),
      q(6, "The capital of Sindh is ___.", "سندھ کا دارالحکومت کون سا ہے؟", "🏙️", "karachi", [["karachi", "Karachi", "کراچی"], ["lahore", "Lahore", "لاہور"], ["quetta", "Quetta", "کوئٹہ"], ["peshawar", "Peshawar", "پشاور"]]),
      q(6, "On a map, north is usually shown ___.", "نقشے پر شمال عام طور پر کس طرف ہوتا ہے؟", "🧭", "up", [["up", "At the top", "اوپر"], ["down", "At the bottom", "نیچے"], ["left", "On the left", "بائیں"], ["right", "On the right", "دائیں"]]),
      q(7, "Pakistan became independent in ___.", "پاکستان کب آزاد ہوا؟", "🇵🇰", "1947", [["1947", "1947", "۱۹۴۷"], ["1940", "1940", "۱۹۴۰"], ["1857", "1857", "۱۸۵۷"], ["1965", "1965", "۱۹۶۵"]]),
      q(7, "The national language of Pakistan is ___.", "پاکستان کی قومی زبان کیا ہے؟", "🗣️", "urdu", [["urdu", "Urdu", "اردو"], ["arabic", "Arabic", "عربی"], ["french", "French", "فرانسیسی"], ["chinese", "Chinese", "چینی"]]),
      q(7, "Which country is to the west of Pakistan?", "پاکستان کے مغرب میں کون سا ملک ہے؟", "🗺️", "iran", [["iran", "Iran", "ایران"], ["india", "India", "بھارت"], ["china", "China", "چین"], ["nepal", "Nepal", "نیپال"]]),
    ],
    percent: [
      q(7, "50% is equal to which fraction?", "۵۰٪ کس کسر کے برابر ہے؟", "%", "half", [["half", "1/2", "۱/۲"], ["quarter", "1/4", "۱/۴"], ["full", "1", "۱"], ["tenth", "1/10", "۱/۱۰"]]),
      q(7, "What is 25% of 80?", "۸۰ کا ۲۵٪ کتنا ہے؟", "%", "20", [["20", "20", "۲۰"], ["25", "25", "۲۵"], ["40", "40", "۴۰"], ["10", "10", "۱۰"]]),
      q(7, "What is 10% of 250?", "۲۵۰ کا ۱۰٪ کتنا ہے؟", "%", "25", [["25", "25", "۲۵"], ["10", "10", "۱۰"], ["50", "50", "۵۰"], ["15", "15", "۱۵"]]),
      q(7, "75% is equal to which fraction?", "۷۵٪ کس کسر کے برابر ہے؟", "%", "34", [["34", "3/4", "۳/۴"], ["14", "1/4", "۱/۴"], ["12", "1/2", "۱/۲"], ["13", "1/3", "۱/۳"]]),
      q(7, "A shirt costs 400 rupees. A 10% discount is ___.", "قمیض ۴۰۰ روپے کی ہے۔ ۱۰٪ رعایت کتنی ہے؟", "👕", "40", [["40", "40 rupees", "۴۰ روپے"], ["10", "10 rupees", "۱۰ روپے"], ["50", "50 rupees", "۵۰ روپے"], ["400", "400 rupees", "۴۰۰ روپے"]]),
      q(7, "What is 20% of 150?", "۱۵۰ کا ۲۰٪ کتنا ہے؟", "%", "30", [["30", "30", "۳۰"], ["20", "20", "۲۰"], ["15", "15", "۱۵"], ["50", "50", "۵۰"]]),
      q(7, "What is 5% of 200?", "۲۰۰ کا ۵٪ کتنا ہے؟", "%", "10", [["10", "10", "۱۰"], ["5", "5", "۵"], ["20", "20", "۲۰"], ["25", "25", "۲۵"]]),
      q(7, "A class has 40 students. 25% are absent. How many are absent?", "کلاس میں ۴۰ طلبہ ہیں۔ ۲۵٪ غیر حاضر ہیں۔ کتنے غیر حاضر ہیں؟", "🏫", "10", [["10", "10", "۱۰"], ["25", "25", "۲۵"], ["15", "15", "۱۵"], ["8", "8", "۸"]]),
      q(7, "100% of 64 is ___.", "۶۴ کا ۱۰۰٪ کتنا ہے؟", "%", "64", [["64", "64", "۶۴"], ["100", "100", "۱۰۰"], ["32", "32", "۳۲"], ["0", "0", "۰"]]),
      q(7, "If 30 out of 50 questions are correct, the percentage is ___.", "اگر ۵۰ میں سے ۳۰ سوال درست ہوں تو فیصد کیا ہے؟", "📝", "60", [["60", "60%", "۶۰٪"], ["30", "30%", "۳۰٪"], ["50", "50%", "۵۰٪"], ["80", "80%", "۸۰٪"]]),
    ],
    factors: [
      q(7, "Which number is a factor of 18?", "۱۸ کا عاد کون سا ہے؟", "🔢", "6", [["6", "6", "۶"], ["5", "5", "۵"], ["7", "7", "۷"], ["8", "8", "۸"]]),
      q(7, "Which number is a multiple of 9?", "۹ کا اضعاف کون سا ہے؟", "🔢", "27", [["27", "27", "۲۷"], ["20", "20", "۲۰"], ["16", "16", "۱۶"], ["25", "25", "۲۵"]]),
      q(7, "The HCF of 8 and 12 is ___.", "۸ اور ۱۲ کا عاد اعظم کیا ہے؟", "🔢", "4", [["4", "4", "۴"], ["2", "2", "۲"], ["8", "8", "۸"], ["24", "24", "۲۴"]]),
      q(7, "The LCM of 4 and 6 is ___.", "۴ اور ۶ کا ذواضعاف اقل کیا ہے؟", "🔢", "12", [["12", "12", "۱۲"], ["24", "24", "۲۴"], ["6", "6", "۶"], ["10", "10", "۱۰"]]),
      q(7, "Which number is prime?", "کون سا عدد مفرد ہے؟", "🔢", "13", [["13", "13", "۱۳"], ["9", "9", "۹"], ["15", "15", "۱۵"], ["21", "21", "۲۱"]]),
      q(7, "Which number is a factor of 24?", "۲۴ کا عاد کون سا ہے؟", "🔢", "8", [["8", "8", "۸"], ["5", "5", "۵"], ["7", "7", "۷"], ["9", "9", "۹"]]),
      q(7, "The HCF of 12 and 18 is ___.", "۱۲ اور ۱۸ کا عاد اعظم کیا ہے؟", "🔢", "6", [["6", "6", "۶"], ["3", "3", "۳"], ["12", "12", "۱۲"], ["36", "36", "۳۶"]]),
      q(7, "The LCM of 3 and 5 is ___.", "۳ اور ۵ کا ذواضعاف اقل کیا ہے؟", "🔢", "15", [["15", "15", "۱۵"], ["8", "8", "۸"], ["30", "30", "۳۰"], ["10", "10", "۱۰"]]),
      q(7, "Which number is a multiple of 8?", "۸ کا اضعاف کون سا ہے؟", "🔢", "32", [["32", "32", "۳۲"], ["18", "18", "۱۸"], ["20", "20", "۲۰"], ["28", "28", "۲۸"]]),
      q(7, "1 is a factor of ___.", "۱ کس کا عاد ہے؟", "🔢", "every", [["every", "Every whole number", "ہر مکمل عدد"], ["even", "Only even numbers", "صرف جفت اعداد"], ["prime", "Only prime numbers", "صرف مفرد اعداد"], ["none", "No number", "کوئی عدد نہیں"]]),
    ],
    synonyms: [
      q(6, "A synonym of happy is ___.", "happy کا مترادف کیا ہے؟", "😊", "glad", [["glad", "glad", "glad"], ["sad", "sad", "sad"], ["angry", "angry", "angry"], ["tired", "tired", "tired"]]),
      q(6, "A synonym of begin is ___.", "begin کا مترادف کیا ہے؟", "▶️", "start", [["start", "start", "start"], ["end", "end", "end"], ["stop", "stop", "stop"], ["finish", "finish", "finish"]]),
      q(7, "A synonym of ancient is ___.", "ancient کا مترادف کیا ہے؟", "🏛️", "old", [["old", "very old", "very old"], ["modern", "modern", "modern"], ["new", "new", "new"], ["young", "young", "young"]]),
      q(7, "A synonym of brave is ___.", "brave کا مترادف کیا ہے؟", "🦁", "courageous", [["courageous", "courageous", "courageous"], ["afraid", "afraid", "afraid"], ["weak", "weak", "weak"], ["lazy", "lazy", "lazy"]]),
      q(6, "A synonym of big is ___.", "big کا مترادف کیا ہے؟", "🐘", "large", [["large", "large", "large"], ["small", "small", "small"], ["tiny", "tiny", "tiny"], ["short", "short", "short"]]),
      q(6, "A synonym of quick is ___.", "quick کا مترادف کیا ہے؟", "🐇", "fast", [["fast", "fast", "fast"], ["slow", "slow", "slow"], ["late", "late", "late"], ["lazy", "lazy", "lazy"]]),
      q(7, "A synonym of silent is ___.", "silent کا مترادف کیا ہے؟", "🤫", "quiet", [["quiet", "quiet", "quiet"], ["noisy", "noisy", "noisy"], ["loud", "loud", "loud"], ["angry", "angry", "angry"]]),
      q(7, "A synonym of difficult is ___.", "difficult کا مترادف کیا ہے؟", "📘", "hard", [["hard", "hard", "hard"], ["easy", "easy", "easy"], ["simple", "simple", "simple"], ["soft", "soft", "soft"]]),
    ],
    watercycle: [
      q(6, "Water changes into vapour by ___.", "پانی بخارات کس عمل سے بنتا ہے؟", "☀️", "evap", [["evap", "Evaporation", "عمل تبخیر"], ["freeze", "Freezing", "جمنا"], ["melt", "Melting only", "صرف پگھلنا"], ["condense", "Condensation", "عمل تکثیف"]]),
      q(6, "Clouds form by ___.", "بادل کس عمل سے بنتے ہیں؟", "☁️", "cond", [["cond", "Condensation", "عمل تکثیف"], ["evap", "Evaporation only", "صرف تبخیر"], ["melt", "Melting", "پگھلنا"], ["rust", "Rusting", "زنگ"]]),
      q(7, "Rain, snow and hail are forms of ___.", "بارش، برف اور اولے کس کی شکلیں ہیں؟", "🌧️", "precip", [["precip", "Precipitation", "بارش / نزول"], ["evap", "Evaporation", "تبخیر"], ["filter", "Filtration", "فلٹریشن"], ["digest", "Digestion", "ہاضمہ"]]),
      q(7, "The water cycle is powered mainly by the ___.", "پانی کا چکر زیادہ تر کس سے چلتا ہے؟", "☀️", "sun", [["sun", "Sun", "سورج"], ["moon", "Moon", "چاند"], ["wind only", "Only wind without heat", "صرف ہوا"], ["city", "City lights", "شہر کی روشنیاں"]]),
      q(6, "Water vapour cools and changes back into liquid by ___.", "آبی بخارات ٹھنڈے ہو کر مائع کس عمل سے بنتے ہیں؟", "💧", "cond", [["cond", "Condensation", "عمل تکثیف"], ["evap", "Evaporation", "تبخیر"], ["melt", "Melting", "پگھلنا"], ["boil", "Boiling only", "صرف ابالنا"]]),
      q(6, "Rivers and seas get water back mainly by ___.", "دریا اور سمندر کو پانی زیادہ تر کس سے واپس ملتا ہے؟", "🏞️", "runoff", [["runoff", "Rain and runoff", "بارش اور بہاؤ"], ["digest", "Digestion", "ہاضمہ"], ["rust", "Rusting", "زنگ"], ["magnet", "Magnetism", "مقناطیسیت"]]),
      q(7, "Transpiration is the loss of water from ___.", "عمل اخراج کس سے پانی کے اخراج کو کہتے ہیں؟", "🍃", "plants", [["plants", "Plant leaves", "پودوں کے پتے"], ["rocks", "Rocks", "پتھر"], ["clouds", "Clouds only", "صرف بادل"], ["metal", "Metal", "دھات"]]),
      q(7, "Which process turns liquid water into ice?", "کون سا عمل مائع پانی کو برف بناتا ہے؟", "🧊", "freeze", [["freeze", "Freezing", "جمنا"], ["evap", "Evaporation", "تبخیر"], ["cond", "Condensation", "تکثیف"], ["melt", "Melting", "پگھلنا"]]),
    ],
    antonyms: [
      q(6, "The antonym of victory is ___.", "victory کا متضاد کیا ہے؟", "🏆", "defeat", [["defeat", "defeat", "defeat"], ["win", "win", "win"], ["prize", "prize", "prize"], ["success", "success", "success"]]),
      q(6, "The antonym of expand is ___.", "expand کا متضاد کیا ہے؟", "📦", "contract", [["contract", "contract", "contract"], ["grow", "grow", "grow"], ["open", "open", "open"], ["increase", "increase", "increase"]]),
      q(7, "The antonym of scarce is ___.", "scarce کا متضاد کیا ہے؟", "💎", "abundant", [["abundant", "abundant", "abundant"], ["rare", "rare", "rare"], ["few", "few", "few"], ["little", "little", "little"]]),
      q(7, "The antonym of temporary is ___.", "temporary کا متضاد کیا ہے؟", "⏳", "permanent", [["permanent", "permanent", "permanent"], ["short", "short", "short"], ["brief", "brief", "brief"], ["quick", "quick", "quick"]]),
      q(6, "The antonym of ancient is ___.", "ancient کا متضاد کیا ہے؟", "🏛️", "modern", [["modern", "modern", "modern"], ["old", "old", "old"], ["aged", "aged", "aged"], ["past", "past", "past"]]),
      q(6, "The antonym of increase is ___.", "increase کا متضاد کیا ہے؟", "📈", "decrease", [["decrease", "decrease", "decrease"], ["grow", "grow", "grow"], ["add", "add", "add"], ["rise", "rise", "rise"]]),
      q(7, "The antonym of generous is ___.", "generous کا متضاد کیا ہے؟", "🎁", "stingy", [["stingy", "stingy", "stingy"], ["kind", "kind", "kind"], ["giving", "giving", "giving"], ["helpful", "helpful", "helpful"]]),
      q(7, "The antonym of arrive is ___.", "arrive کا متضاد کیا ہے؟", "🚪", "depart", [["depart", "depart", "depart"], ["reach", "reach", "reach"], ["come", "come", "come"], ["enter", "enter", "enter"]]),
    ],
    mutradif: [
      q(7, "خوش کا مترادف کیا ہے؟", "خوش کا مترادف کیا ہے؟", "😊", "shad", [["shad", "شاد", "شاد"], ["gham", "غمگین", "غمگین"], ["naraaz", "ناراض", "ناراض"], ["thaka", "تھکا", "تھکا"]]),
      q(7, "سورج کا مترادف کیا ہے؟", "سورج کا مترادف کیا ہے؟", "☀️", "aftab", [["aftab", "آفتاب", "آفتاب"], ["chand", "چاند", "چاند"], ["sitara", "ستارہ", "ستارہ"], ["badal", "بادل", "بادل"]]),
      q(7, "دوست کا مترادف کیا ہے؟", "دوست کا مترادف کیا ہے؟", "🤝", "rafiq", [["rafiq", "رفیق", "رفیق"], ["dushman", "دشمن", "دشمن"], ["ajnabi", "اجنبی", "اجنبی"], ["chor", "چور", "چور"]]),
      q(7, "آغاز کا مترادف کیا ہے؟", "آغاز کا مترادف کیا ہے؟", "▶️", "shuru", [["shuru", "شروع", "شروع"], ["ikhtitam", "اختتام", "اختتام"], ["ruk", "رکنا", "رکنا"], ["band", "بند", "بند"]]),
    ],
    mutazad: [
      q(7, "علم کا متضاد کیا ہے؟", "علم کا متضاد کیا ہے؟", "📚", "jahalat", [["jahalat", "جہالت", "جہالت"], ["danish", "دانش", "دانش"], ["seekh", "سیکھ", "سیکھ"], ["kitab", "کتاب", "کتاب"]]),
      q(7, "امیر کا متضاد کیا ہے؟", "امیر کا متضاد کیا ہے؟", "💰", "ghareeb", [["ghareeb", "غریب", "غریب"], ["ameer", "امیر", "امیر"], ["daulat", "دولت مند", "دولت مند"], ["maal", "مالدار", "مالدار"]]),
      q(7, "سچ کا متضاد کیا ہے؟", "سچ کا متضاد کیا ہے؟", "💬", "jhoot", [["jhoot", "جھوٹ", "جھوٹ"], ["sachai", "سچائی", "سچائی"], ["haq", "حق", "حق"], ["theek", "ٹھیک", "ٹھیک"]]),
      q(7, "دن کا متضاد کیا ہے؟", "دن کا متضاد کیا ہے؟", "🌞", "raat", [["raat", "رات", "رات"], ["subah", "صبح", "صبح"], ["dopahar", "دوپہر", "دوپہر"], ["sham", "شام", "شام"]]),
    ],
  };

  function mathAdd(classIdx, rounds) {
    const qs = [];
    const spec = [
      null, null, null,
      { min: 12, max: 68, add: 29 },
      { min: 45, max: 280, add: 175 },
      { min: 240, max: 1800, add: 960 },
      { min: 2400, max: 18000, add: 7600 },
      { min: 18000, max: 240000, add: 86000 },
    ][classIdx];
    while (qs.length < rounds) {
      const a = rand(spec.min, spec.max);
      const b = rand(8, spec.add);
      const sum = a + b;
      uniquePush(qs, {
        id: a + "+" + b,
        promptEn: classIdx >= 6 ? `A school has ${a} books and buys ${b} more. How many books are there now?` : `What is ${a} + ${b}?`,
        promptUr: classIdx >= 6 ? `ایک اسکول میں ${urNum(a)} کتابیں ہیں اور ${urNum(b)} اور آتی ہیں۔ اب کتنی کتابیں ہیں؟` : `${urNum(a)} + ${urNum(b)} کتنا ہے؟`,
        visual: eq(`${a} + ${b}`),
        answerId: String(sum),
        options: numOpts(sum, classIdx >= 6 ? 40 : 8),
      }, "id");
    }
    return qs;
  }

  function mathSub(classIdx, rounds) {
    const qs = [];
    const spec = [
      null, null, null,
      { min: 30, max: 99, sub: 28 },
      { min: 80, max: 420, sub: 175 },
      { min: 400, max: 2800, sub: 960 },
      { min: 4000, max: 28000, sub: 7600 },
      { min: 40000, max: 280000, sub: 86000 },
    ][classIdx];
    while (qs.length < rounds) {
      const a = rand(spec.min, spec.max);
      const b = rand(9, Math.min(spec.sub, a - 3));
      const diff = a - b;
      uniquePush(qs, {
        id: a + "-" + b,
        promptEn: classIdx >= 5 ? `Ali had ${a} rupees and spent ${b}. How many rupees are left?` : `What is ${a} − ${b}?`,
        promptUr: classIdx >= 5 ? `علی کے پاس ${urNum(a)} روپے تھے اور اس نے ${urNum(b)} خرچ کیے۔ کتنے بچے؟` : `${urNum(a)} − ${urNum(b)} کتنا ہے؟`,
        visual: eq(`${a} − ${b}`),
        answerId: String(diff),
        options: numOpts(diff, classIdx >= 6 ? 40 : 8),
      }, "id");
    }
    return qs;
  }

  function mathCount(classIdx, rounds) {
    const qs = [];
    const max = [0, 0, 0, 99, 999, 9999, 99999, 999999][classIdx];
    while (qs.length < rounds) {
      const n = rand(Math.floor(max / 10), max);
      const before = Math.random() > 0.5;
      const answer = before ? n - 1 : n + 1;
      uniquePush(qs, {
        id: (before ? "b" : "a") + n,
        promptEn: before ? `Which number comes just before ${n}?` : `Which number comes just after ${n}?`,
        promptUr: before ? `${urNum(n)} سے پہلے کون سا عدد آتا ہے؟` : `${urNum(n)} کے بعد کون سا عدد آتا ہے؟`,
        visual: eq(String(n)),
        answerId: String(answer),
        options: numOpts(answer, 3),
      }, "id");
    }
    return qs;
  }

  function mathPlace(classIdx, rounds) {
    const qs = [];
    while (qs.length < rounds) {
      let n;
      let place;
      let value;
      if (classIdx <= 4) {
        n = rand(105, 999);
        const places = [
          { name: "hundreds", ur: "سینکڑے", digit: Math.floor(n / 100), value: Math.floor(n / 100) * 100 },
          { name: "tens", ur: "دہائیاں", digit: Math.floor((n % 100) / 10), value: Math.floor((n % 100) / 10) * 10 },
          { name: "ones", ur: "اکائیاں", digit: n % 10, value: n % 10 },
        ];
        place = places[rand(0, 2)];
        value = classIdx >= 4 ? place.value : place.digit;
      } else if (classIdx === 5) {
        n = rand(1200, 9800);
        const d = Math.floor((n % 1000) / 100);
        place = { name: "hundreds", ur: "سینکڑے" };
        value = d * 100;
      } else if (classIdx === 6) {
        n = rand(12000, 98000);
        const d = Math.floor((n % 100000) / 10000);
        place = { name: "ten thousands", ur: "دس ہزار" };
        value = d * 10000;
      } else {
        n = rand(120000, 980000);
        const d = Math.floor(n / 100000);
        place = { name: "hundred thousands", ur: "لاکھ" };
        value = d * 100000;
      }
      uniquePush(qs, {
        id: n + place.name,
        promptEn: classIdx >= 4 ? `What is the place value of the ${place.name} digit in ${n}?` : `How many ${place.name} are in ${n}?`,
        promptUr: classIdx >= 4 ? `${urNum(n)} میں ${place.ur} کی مقامی قیمت کیا ہے؟` : `${urNum(n)} میں کتنی ${place.ur} ہیں؟`,
        visual: eq(String(n)),
        answerId: String(value),
        options: numOpts(value, Math.max(3, Math.floor(value / 4) || 3)),
      }, "id");
    }
    return qs;
  }

  function mathMultiply(classIdx, rounds) {
    const qs = [];
    while (qs.length < rounds) {
      let a;
      let b;
      if (classIdx <= 4) {
        a = rand(2, 10);
        b = rand(2, 10);
      } else if (classIdx === 5) {
        a = rand(12, 48);
        b = rand(3, 9);
      } else if (classIdx === 6) {
        a = rand(24, 180);
        b = rand(12, 28);
      } else {
        a = rand(120, 860);
        b = rand(12, 36);
      }
      const product = a * b;
      uniquePush(qs, {
        id: a + "x" + b,
        promptEn: classIdx >= 5 ? `There are ${a} boxes with ${b} pencils in each. How many pencils are there?` : `What is ${a} × ${b}?`,
        promptUr: classIdx >= 5 ? `${urNum(a)} ڈبوں میں ہر ایک میں ${urNum(b)} پنسلیں ہیں۔ کل کتنی پنسلیں ہیں؟` : `${urNum(a)} × ${urNum(b)} کتنا ہے؟`,
        visual: eq(`${a} × ${b}`),
        answerId: String(product),
        options: numOpts(product, Math.max(6, Math.floor(product / 8))),
      }, "id");
    }
    return qs;
  }

  function mathDivide(classIdx, rounds) {
    const qs = [];
    while (qs.length < rounds) {
      let b;
      let qn;
      if (classIdx <= 5) {
        b = rand(2, 10);
        qn = rand(3, 12);
      } else if (classIdx === 6) {
        b = rand(4, 12);
        qn = rand(12, 40);
      } else {
        b = rand(12, 28);
        qn = rand(14, 48);
      }
      const a = b * qn;
      uniquePush(qs, {
        id: a + "/" + b,
        promptEn: classIdx >= 6 ? `${a} sweets are shared equally among ${b} children. How many does each child get?` : `What is ${a} ÷ ${b}?`,
        promptUr: classIdx >= 6 ? `${urNum(a)} مٹھائیاں ${urNum(b)} بچوں میں برابر بانٹی گئیں۔ ہر بچے کو کتنی ملیں؟` : `${urNum(a)} ÷ ${urNum(b)} کتنا ہے؟`,
        visual: eq(`${a} ÷ ${b}`),
        answerId: String(qn),
        options: numOpts(qn, 4),
      }, "id");
    }
    return qs;
  }

  function mathEvenOdd(classIdx, rounds) {
    const qs = [];
    const max = [0, 0, 0, 40, 99, 240, 800, 2400][classIdx];
    while (qs.length < rounds) {
      const n = rand(12, max);
      const even = n % 2 === 0;
      uniquePush(qs, {
        id: "n" + n,
        promptEn: `Is ${n} even or odd?`,
        promptUr: `${urNum(n)} جفت ہے یا طاق؟`,
        visual: eq(String(n)),
        answerId: even ? "even" : "odd",
        options: shuffle([
          { id: "even", ur: "جفت", en: "Even" },
          { id: "odd", ur: "طاق", en: "Odd" },
          { id: "both", ur: "دونوں", en: "Both" },
          { id: "none", ur: "کوئی نہیں", en: "Neither" },
        ]),
      }, "id");
    }
    return qs;
  }

  function mathMoreLess(classIdx, rounds) {
    const qs = [];
    const max = [0, 0, 0, 99, 999, 9999, 99999, 999999][classIdx];
    while (qs.length < rounds) {
      let a = rand(10, max);
      let b = rand(10, max);
      if (a === b) b += 7;
      const askGreater = Math.random() > 0.4;
      const answer = askGreater ? (a > b ? "a" : "b") : a < b ? "a" : "b";
      uniquePush(qs, {
        id: a + "v" + b + (askGreater ? "g" : "s"),
        promptEn: askGreater ? `Which number is greater: ${a} or ${b}?` : `Which number is smaller: ${a} or ${b}?`,
        promptUr: askGreater ? `${urNum(a)} اور ${urNum(b)} میں بڑا عدد کون سا ہے؟` : `${urNum(a)} اور ${urNum(b)} میں چھوٹا عدد کون سا ہے؟`,
        visual: eq(`${a}  ?  ${b}`),
        answerId: answer,
        options: shuffle([
          { id: "a", ur: urNum(a), en: String(a) },
          { id: "b", ur: urNum(b), en: String(b) },
          { id: "eq", ur: "برابر", en: "Equal" },
          { id: "none", ur: "کوئی نہیں", en: "Neither" },
        ]),
      }, "id");
    }
    return qs;
  }

  function mathClock(classIdx, rounds) {
    const qs = [];
    while (qs.length < rounds) {
      const h = rand(1, 12);
      const m = classIdx >= 5 ? [0, 15, 30, 45][rand(0, 3)] : classIdx >= 4 ? [0, 30][rand(0, 1)] : 0;
      const label = `${h}:${String(m).padStart(2, "0")}`;
      let promptEn = `What time is ${label}?`;
      let answer = label;
      let options = [
        { id: label, en: label, ur: label },
        { id: `${(h % 12) + 1}:${String(m).padStart(2, "0")}`, en: `${(h % 12) + 1}:${String(m).padStart(2, "0")}`, ur: `${(h % 12) + 1}:${String(m).padStart(2, "0")}` },
        { id: `${h}:${String((m + 15) % 60).padStart(2, "0")}`, en: `${h}:${String((m + 15) % 60).padStart(2, "0")}`, ur: `${h}:${String((m + 15) % 60).padStart(2, "0")}` },
        { id: `${((h + 2 - 1) % 12) + 1}:00`, en: `${((h + 2 - 1) % 12) + 1}:00`, ur: `${((h + 2 - 1) % 12) + 1}:00` },
      ];
      if (classIdx >= 6) {
        const add = [15, 30, 45, 60][rand(0, 3)];
        let total = h * 60 + m + add;
        const nh = ((Math.floor(total / 60) - 1) % 12) + 1;
        const nm = total % 60;
        answer = `${nh}:${String(nm).padStart(2, "0")}`;
        promptEn = `It is ${label}. What time will it be after ${add} minutes?`;
        options = [
          { id: answer, en: answer, ur: answer },
          { id: label, en: label, ur: label },
          { id: `${h}:${String((m + 10) % 60).padStart(2, "0")}`, en: `${h}:${String((m + 10) % 60).padStart(2, "0")}`, ur: `${h}:${String((m + 10) % 60).padStart(2, "0")}` },
          { id: `${((h + 3 - 1) % 12) + 1}:00`, en: `${((h + 3 - 1) % 12) + 1}:00`, ur: `${((h + 3 - 1) % 12) + 1}:00` },
        ];
      }
      uniquePush(qs, {
        id: promptEn,
        promptEn,
        promptUr: promptEn,
        visual: eq(label),
        answerId: answer,
        options: shuffle(options.filter((o, i, arr) => arr.findIndex((x) => x.id === o.id) === i)).slice(0, 4),
      }, "id");
      const last = qs[qs.length - 1];
      if (!last.options.some((o) => o.id === last.answerId)) {
        last.options[0] = { id: last.answerId, en: last.answerId, ur: last.answerId };
      }
    }
    return qs;
  }

  function mathUrduNum(classIdx, rounds) {
    const qs = [];
    const max = [0, 0, 0, 99, 999, 9999, 20000, 50000][classIdx];
    while (qs.length < rounds) {
      const n = rand(11, max);
      uniquePush(qs, {
        id: "u" + n,
        promptEn: `Which number is ${n} in Urdu digits?`,
        promptUr: `${n} کو اردو ہندسوں میں کیا لکھتے ہیں؟`,
        visual: eq(String(n)),
        answerId: String(n),
        options: numOpts(n, 8),
      }, "id");
      qs[qs.length - 1].options = qs[qs.length - 1].options.map((o) => ({ ...o, en: urNum(o.en), ur: urNum(o.ur) }));
    }
    return qs;
  }

  const GENERATORS = {
    math: mathAdd,
    subtract: mathSub,
    count: mathCount,
    place: mathPlace,
    multiply: mathMultiply,
    divide: mathDivide,
    evenodd: mathEvenOdd,
    moreless: mathMoreLess,
    clock: mathClock,
    urdunum: mathUrduNum,
  };

  function bankForClass(bank, classIdx) {
    const available = bank.filter((item) => item.min <= classIdx);
    const current = available.filter((item) => item.min === classIdx);
    if (current.length >= 8) return current.concat(available.filter((item) => item.min < classIdx).slice(0, 2));
    return available;
  }

  window.NanheClassQuiz = {
    has(gameId) {
      return Boolean(GENERATORS[gameId] || (BANKS[gameId] && BANKS[gameId].length));
    },
    push(qs, gameId, classIdx, rounds) {
      if (classIdx < 3) return false;
      if (GENERATORS[gameId]) {
        GENERATORS[gameId](classIdx, rounds).forEach((item) => qs.push(item));
        return true;
      }
      const bank = BANKS[gameId];
      if (!bank || !bank.length) return false;
      const pool = bankForClass(bank, classIdx);
      if (!pool.length) return false;
      shuffle(pool)
        .slice(0, Math.min(rounds, pool.length))
        .forEach((item) => {
          const options = shuffle(item.options).slice(0, 4);
          if (!options.some((o) => o.id === item.answer)) {
            options[0] = item.options.find((o) => o.id === item.answer);
          }
          qs.push({
            promptUr: item.promptUr,
            promptEn: item.promptEn,
            visual: item.visual || emoji("⭐"),
            answerId: item.answer,
            options: shuffle(options),
          });
        });
      return qs.length > 0;
    },
  };
})();
