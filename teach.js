(() => {
  const CLASS_NAMES = ["Playgroup", "Nursery", "KG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
  const CLASS_NAMES_UR = ["پلے گروپ", "نرسری", "کے جی", "جماعت اول", "جماعت دوم", "جماعت سوم", "جماعت چہارم", "جماعت پنجم", "جماعت ششم", "جماعت ہفتم", "جماعت ہشتم", "جماعت نہم", "جماعت دہم"];

  function step(emoji, headingEn, headingUr, bodyEn, bodyUr, exampleEn, exampleUr) {
    return { emoji, headingEn, headingUr, bodyEn, bodyUr, exampleEn, exampleUr };
  }

  function session(titleEn, titleUr, steps) {
    return { titleEn, titleUr, steps };
  }

  function expandCards(game, classIdx, cards) {
    const levelEn = CLASS_NAMES[classIdx] || "this class";
    const levelUr = CLASS_NAMES_UR[classIdx] || "اس جماعت";
    const steps = [
      step(
        game.emoji || "📘",
        `Welcome to ${game.en}`,
        `${game.ur} میں خوش آمدید`,
        `This is a detailed ${levelEn} teaching session for ${game.en}. We will learn the idea slowly, look at examples, and then take the quiz. Read each step. You can listen if you want.`,
        `یہ ${levelUr} کا تفصیلی سبق ہے: ${game.ur}۔ ہم خیال آہستہ سیکھیں گے، مثالیں دیکھیں گے، پھر کوئز دیں گے۔ ہر قدم پڑھیں۔ چاہیں تو سن بھی سکتے ہیں۔`,
        `Topic: ${game.en}. Class: ${levelEn}.`,
        `موضوع: ${game.ur}۔ جماعت: ${levelUr}۔`
      ),
    ];
    cards.forEach((card, i) => {
      steps.push(
        step(
          card.emoji || game.emoji || "📘",
          card.titleEn,
          card.titleUr,
          `${card.bodyEn} Read this slowly. Say the idea in your own words. If a word is new, listen again and repeat it. This is idea ${i + 1} of ${cards.length} in the ${levelEn} lesson.`,
          `${card.bodyUr} اسے آہستہ پڑھیں۔ خیال اپنے الفاظ میں دہرائیں۔ اگر کوئی لفظ نیا ہو تو دوبارہ سنیں اور دہرائیں۔ یہ ${levelUr} کے سبق کا خیال ${i + 1} از ${cards.length} ہے۔`,
          `Key fact: ${card.bodyEn}`,
          `اہم بات: ${card.bodyUr}`
        )
      );
      steps.push(
        step(
          "✏️",
          `Practise: ${card.titleEn}`,
          `مشق: ${card.titleUr}`,
          `Now use the idea. Cover the example and try to explain ${card.titleEn} without looking. Then check yourself. A good learner can teach the idea back in one or two sentences.`,
          `اب خیال استعمال کریں۔ مثال چھپا کر ${card.titleUr} بغیر دیکھے سمجھائیں۔ پھر خود چیک کریں۔ اچھا سیکھنے والا خیال ایک دو جملوں میں واپس سکھا سکتا ہے۔`,
          `Try this: ${card.bodyEn}`,
          `یہ آزمائیں: ${card.bodyUr}`
        )
      );
    });
    const last = cards[cards.length - 1] || {};
    steps.push(
      step(
        "⚠️",
        "Common mistakes",
        "عام غلطیاں",
        `Do not rush. Do not guess from only one word. If two options look close, go back to the lesson fact. For ${game.en}, the correct answer must match the rule you just learned.`,
        `جلدی نہ کریں۔ صرف ایک لفظ سے اندازہ نہ لگائیں۔ اگر دو آپشن قریب لگیں تو سبق کی بات پر واپس جائیں۔ ${game.ur} میں درست جواب اسی اصول سے ملنا چاہیے جو آپ نے ابھی سیکھا۔`,
        last.bodyEn || `Match the answer to the lesson rule.`,
        last.bodyUr || `جواب کو سبق کے اصول سے ملائیں۔`
      ),
      step(
        "🧠",
        "How to answer the quiz",
        "کوئز کیسے حل کریں",
        `Read the question twice. Find the key word. Use what you just learned about ${game.en}. Check every option before you tap. If you are unsure, think of the example from this lesson.`,
        `سوال دو بار پڑھیں۔ اہم لفظ تلاش کریں۔ ${game.ur} میں جو سیکھا وہ استعمال کریں۔ ٹیپ کرنے سے پہلے ہر آپشن چیک کریں۔ اگر یقین نہ ہو تو اس سبق کی مثال سوچیں۔`,
        last.bodyEn || `Use the lesson ideas to choose the best answer.`,
        last.bodyUr || `سبق کے خیالات سے بہترین جواب چنیں۔`
      ),
      step(
        "⭐",
        "Lesson recap",
        "سبق کا خلاصہ",
        `You have finished the ${game.en} teaching session for ${levelEn}. Remember the main ideas, then start the quiz when you are ready.`,
        `آپ نے ${levelUr} کے لیے ${game.ur} کا سبق مکمل کر لیا ہے۔ اہم باتیں یاد رکھیں، پھر تیار ہوں تو کوئز شروع کریں۔`,
        cards.map((c) => c.titleEn).join(" · "),
        cards.map((c) => c.titleUr).join(" · ")
      )
    );
    return session(game.en, game.ur, steps);
  }

  const EARLY = {
    colors: session("Colors", "رنگ", [
      step("🎨", "What is a colour?", "رنگ کیا ہے؟", "A colour is how something looks to our eyes. The sky can look blue. A banana can look yellow. Grass can look green.", "رنگ وہ ہے جو ہماری آنکھیں دیکھتی ہیں۔ آسمان نیلا نظر آ سکتا ہے۔ کیلا پیلا نظر آ سکتا ہے۔ گھاس سبز نظر آ سکتی ہے۔", "Look around you. Name one colour you can see.", "اپنے ارد گرد دیکھیں۔ ایک رنگ کا نام بتائیں۔"),
      step("🔴", "Common colours", "عام رنگ", "Learn these colours: red, blue, green, yellow, orange, pink, black and white. Point to real things of each colour.", "یہ رنگ سیکھیں: لال، نیلا، سبز، پیلا، نارنجی، گلابی، کالا اور سفید۔ ہر رنگ کی اصل چیز کی طرف اشارہ کریں۔", "A tomato is red. A leaf is green. The sun looks yellow.", "ٹماٹر لال ہے۔ پتا سبز ہے۔ سورج پیلا نظر آتا ہے۔"),
      step("🌈", "Mix two colours", "دو رنگ ملائیں", "When we mix two colours we can get a new colour. Red and yellow make orange. Blue and yellow make green. Red and blue make purple.", "دو رنگ ملانے سے نیا رنگ بن سکتا ہے۔ لال اور پیلا نارنجی بناتے ہیں۔ نیلا اور پیلا سبز بناتے ہیں۔ لال اور نیلا جامنی بناتے ہیں۔", "Red + yellow = orange.", "لال + پیلا = نارنجی۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the picture or the colour name. Say the colour out loud. Then choose the matching option.", "تصویر یا رنگ کا نام دیکھیں۔ رنگ زور سے کہیں۔ پھر ملتا جلتا آپشن چنیں۔", "If you see a green leaf, choose green.", "اگر سبز پتا نظر آئے تو سبز چنیں۔"),
      step("⭐", "Recap", "خلاصہ", "Colours help us describe the world. Name the colour, then start the quiz.", "رنگ دنیا بیان کرنے میں مدد دیتے ہیں۔ رنگ کا نام بتائیں، پھر کوئز شروع کریں۔", "Red, blue, green, yellow.", "لال، نیلا، سبز، پیلا۔"),
    ]),
    shapes: session("Shapes", "شکلیں", [
      step("⭐", "What is a shape?", "شکل کیا ہے؟", "A shape is the outline of an object. A ball is round. A book looks like a rectangle. A slice of pizza can look like a triangle.", "شکل کسی چیز کا خاکہ ہے۔ گیند گول ہوتی ہے۔ کتاب مستطیل جیسی لگتی ہے۔ پیزا کا ٹکڑا مثلث جیسا لگ سکتا ہے۔", "Find one round thing near you.", "اپنے قریب ایک گول چیز تلاش کریں۔"),
      step("🔺", "Sides and corners", "ضلعیں اور کونے", "A triangle has 3 sides and 3 corners. A square has 4 equal sides and 4 corners. A circle is round and has no corners.", "مثلث کی ۳ ضلعیں اور ۳ کونے ہیں۔ مربع کی ۴ برابر ضلعیں اور ۴ کونے ہیں۔ دائرہ گول ہے اور اس کے کونے نہیں۔", "Count the sides of a square: 1, 2, 3, 4.", "مربع کی ضلعیں گنیں: ۱، ۲، ۳، ۴۔"),
      step("🧊", "Solid shapes", "ٹھوس شکلیں", "A cube looks like a dice. A sphere looks like a ball. A cylinder looks like a tin. These shapes can be held in the hand.", "مکعب پانسے جیسا ہوتا ہے۔ کرہ گیند جیسا ہوتا ہے۔ سلنڈر ڈبے جیسا ہوتا ہے۔ یہ شکلیں ہاتھ میں پکڑی جا سکتی ہیں۔", "A football is a sphere.", "فٹ بال کرہ ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Count sides and corners. Look for a curve or a straight line. Then choose the shape name.", "ضلعیں اور کونے گنیں۔ گولائی یا سیدھی لکیر دیکھیں۔ پھر شکل کا نام چنیں۔", "No corners and round means circle.", "کونے نہ ہوں اور گول ہو تو دائرہ۔"),
      step("⭐", "Recap", "خلاصہ", "Triangle, square, circle, rectangle, cube and sphere are useful shape names.", "مثلث، مربع، دائرہ، مستطیل، مکعب اور کرہ مفید شکل کے نام ہیں۔", "3 sides = triangle. 4 equal sides = square.", "۳ ضلعیں = مثلث۔ ۴ برابر ضلعیں = مربع۔"),
    ]),
    count: session("Counting", "گنتی", [
      step("🔢", "Count one by one", "ایک ایک کر کے گنیں", "Counting means saying numbers in order: 1, 2, 3, 4, 5. Touch each object once. The last number tells how many.", "گنتی کا مطلب ترتیب سے عدد کہنا ہے: ۱، ۲، ۳، ۴، ۵۔ ہر چیز کو ایک بار چھوئیں۔ آخری عدد بتاتا ہے کتنی چیزیں ہیں۔", "3 apples: one, two, three. There are 3 apples.", "۳ سیب: ایک، دو، تین۔ ۳ سیب ہیں۔"),
      step("🖐️", "Numbers to 10", "۱۰ تک اعداد", "Learn 1 to 10 first. Then practise 11 to 20. Use fingers, toys or pictures.", "پہلے ۱ سے ۱۰ سیکھیں۔ پھر ۱۱ سے ۲۰ کی مشق کریں۔ انگلیاں، کھلونے یا تصویریں استعمال کریں۔", "Show 5 fingers. That is five.", "۵ انگلیاں دکھائیں۔ یہ پانچ ہے۔"),
      step("➡️", "Before and after", "پہلے اور بعد", "The number just after 4 is 5. The number just before 4 is 3. Count forward and backward.", "۴ کے فوراً بعد ۵ آتا ہے۔ ۴ سے فوراً پہلے ۳ آتا ہے۔ آگے اور پیچھے گنیں۔", "After 7 comes 8. Before 7 comes 6.", "۷ کے بعد ۸۔ ۷ سے پہلے ۶۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Count carefully. Do not skip. If the question asks what comes next, say the next number.", "احتیاط سے گنیں۔ کوئی عدد نہ چھوڑیں۔ اگر سوال اگلا عدد پوچھے تو اگلا عدد کہیں۔", "What comes after 9? 10.", "۹ کے بعد کیا آتا ہے؟ ۱۰۔"),
      step("⭐", "Recap", "خلاصہ", "Count in order, find how many, and know the number before and after.", "ترتیب سے گنیں، کتنی چیزیں ہیں بتائیں، اور پہلے و بعد والا عدد جانیں۔", "1 2 3 4 5 6 7 8 9 10", "۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹ ۱۰"),
    ]),
    math: session("Easy Add", "آسان جمع", [
      step("➕", "What is addition?", "جمع کیا ہے؟", "Addition means putting groups together. If you have 2 toys and get 1 more, you add. 2 + 1 = 3.", "جمع کا مطلب گروہوں کو ملانا ہے۔ اگر آپ کے پاس ۲ کھلونے ہوں اور ۱ اور ملے تو جمع ہوتی ہے۔ ۲ + ۱ = ۳۔", "2 birds and 2 more birds make 4 birds.", "۲ پرندے اور ۲ اور پرندے ۴ پرندے بناتے ہیں۔"),
      step("🧮", "Count on", "آگے گنیں", "Start with the bigger number and count on. For 4 + 2, start at 4 and say 5, 6. The answer is 6.", "بڑے عدد سے شروع کر کے آگے گنیں۔ ۴ + ۲ کے لیے ۴ سے شروع کریں اور ۵، ۶ کہیں۔ جواب ۶ ہے۔", "5 + 3: start at 5, then 6, 7, 8.", "۵ + ۳: ۵ سے شروع، پھر ۶، ۷، ۸۔"),
      step("📝", "Story sums", "کہانی والے سوال", "Listen to the story. Find both numbers. Put them together. The total is the answer.", "کہانی سنیں۔ دونوں عدد تلاش کریں۔ انہیں ملائیں۔ کل جواب ہے۔", "Sara has 3 balloons. She gets 2 more. She has 5.", "سارہ کے پاس ۳ غبارے ہیں۔ ۲ اور ملتے ہیں۔ اس کے پاس ۵ ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Add the two numbers. Check by counting on your fingers. Then choose the total.", "دونوں عدد جمع کریں۔ انگلیوں پر گن کر چیک کریں۔ پھر کل چنیں۔", "3 + 4 = 7.", "۳ + ۴ = ۷۔"),
      step("⭐", "Recap", "خلاصہ", "Addition joins numbers. Count on to find the total.", "جمع اعداد ملاتی ہے۔ کل نکالنے کے لیے آگے گنیں۔", "2 + 2 = 4. 5 + 1 = 6.", "۲ + ۲ = ۴۔ ۵ + ۱ = ۶۔"),
    ]),
    moreless: session("More or Less", "زیادہ یا کم", [
      step("⚖️", "Compare groups", "گروہوں کا موازنہ", "More means a bigger number. Less means a smaller number. Equal means the same number.", "زیادہ کا مطلب بڑا عدد ہے۔ کم کا مطلب چھوٹا عدد ہے۔ برابر کا مطلب ایک جیسا عدد ہے۔", "5 is more than 3. 2 is less than 6. 4 and 4 are equal.", "۵، ۳ سے زیادہ ہے۔ ۲، ۶ سے کم ہے۔ ۴ اور ۴ برابر ہیں۔"),
      step("👀", "Look and count", "دیکھیں اور گنیں", "Count both groups. The group with the higher count has more.", "دونوں گروہ گنیں۔ جس گروہ کی گنتی زیادہ ہو اس میں زیادہ چیزیں ہیں۔", "4 stars and 2 stars: 4 is more.", "۴ ستارے اور ۲ ستارے: ۴ زیادہ ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read whether the question asks more, less or equal. Compare the numbers. Choose the correct group or number.", "پڑھیں کہ سوال زیادہ، کم یا برابر پوچھ رہا ہے۔ اعداد کا موازنہ کریں۔ درست گروہ یا عدد چنیں۔", "Which is less, 8 or 5? 5.", "کون سا کم ہے، ۸ یا ۵؟ ۵۔"),
      step("⭐", "Recap", "خلاصہ", "More is bigger. Less is smaller. Equal is the same.", "زیادہ بڑا ہے۔ کم چھوٹا ہے۔ برابر ایک جیسا ہے۔", "7 > 4. 3 < 9.", "۷ > ۴۔ ۳ < ۹۔"),
    ]),
    animals: session("Animals", "جانور", [
      step("🐐", "Animals around us", "ہمارے ارد گرد جانور", "Animals are living things. Some live at home, some on farms, and some in forests or water.", "جانور جاندار ہیں۔ کچھ گھر میں، کچھ فارم پر، اور کچھ جنگل یا پانی میں رہتے ہیں۔", "A cat can live at home. A cow lives on a farm. A fish lives in water.", "بلی گھر میں رہ سکتی ہے۔ گائے فارم پر رہتی ہے۔ مچھلی پانی میں رہتی ہے۔"),
      step("🔊", "Sounds and babies", "آوازیں اور بچے", "Many animals have special sounds and baby names. A dog barks. A cat says meow. A baby dog is a puppy.", "بہت سے جانوروں کی خاص آوازیں اور بچوں کے نام ہوتے ہیں۔ کتا بھونکتا ہے۔ بلی میاؤں کہتی ہے۔ کتے کا بچہ پلا ہے۔", "Cow → calf. Hen → chick.", "گائے → بچھڑا۔ مرغی → چوزہ۔"),
      step("🥬", "What animals eat", "جانور کیا کھاتے ہیں", "Some animals eat plants. Some eat meat. Some eat both. We should be kind to animals and give them care.", "کچھ جانور پودے کھاتے ہیں۔ کچھ گوشت کھاتے ہیں۔ کچھ دونوں کھاتے ہیں۔ ہمیں جانوروں سے نرمی اور خیال رکھنا چاہیے۔", "A goat eats grass. A lion eats meat.", "بکری گھاس کھاتی ہے۔ شیر گوشت کھاتا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the animal picture. Think of its home, sound or food. Then choose the matching answer.", "جانور کی تصویر دیکھیں۔ اس کا گھر، آواز یا خوراک سوچیں۔ پھر ملتا جواب چنیں۔", "Which animal lives in water? Fish.", "کون سا جانور پانی میں رہتا ہے؟ مچھلی۔"),
      step("⭐", "Recap", "خلاصہ", "Animals live in different homes, make sounds, and need food and care.", "جانور مختلف گھروں میں رہتے ہیں، آوازیں نکالتے ہیں، اور خوراک و خیال چاہتے ہیں۔", "Cat, dog, cow, bird, fish.", "بلی، کتا، گائے، پرندہ، مچھلی۔"),
    ]),
    body: session("My Body", "میرا جسم", [
      step("👀", "Body parts", "جسم کے حصے", "Our body has a head, eyes, ears, nose, mouth, hands, legs and feet. Each part has a job.", "ہمارے جسم میں سر، آنکھیں، کان، ناک، منہ، ہاتھ، ٹانگیں اور پاؤں ہیں۔ ہر حصے کا کام ہے۔", "We see with eyes. We walk with legs.", "ہم آنکھوں سے دیکھتے ہیں۔ ہم ٹانگوں سے چلتے ہیں۔"),
      step("👃", "Five senses", "پانچ حواس", "Eyes see. Ears hear. Nose smells. Tongue tastes. Skin feels hot, cold, soft or hard.", "آنکھیں دیکھتی ہیں۔ کان سنتے ہیں۔ ناک سونگھتی ہے۔ زبان چکھتی ہے۔ جلد گرم، ٹھنڈا، نرم یا سخت محسوس کرتی ہے۔", "A flower is smelled with the nose.", "پھول ناک سے سونگھا جاتا ہے۔"),
      step("🧼", "Keep the body clean", "جسم صاف رکھیں", "Wash hands, brush teeth and take a bath. Clean hands help stop germs.", "ہاتھ دھوئیں، دانت صاف کریں اور نہائیں۔ صاف ہاتھ جراثیم روکنے میں مدد دیتے ہیں۔", "Wash hands before eating.", "کھانے سے پہلے ہاتھ دھوئیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Think: which body part does this job? Then choose that part.", "سوچیں: یہ کام کون سا حصہ کرتا ہے؟ پھر وہ حصہ چنیں۔", "Which part hears? Ears.", "کون سا حصہ سنتا ہے؟ کان۔"),
      step("⭐", "Recap", "خلاصہ", "Know body parts, senses, and simple hygiene.", "جسم کے حصے، حواس اور صفائی جانیں۔", "Eyes, ears, nose, mouth, hands.", "آنکھیں، کان، ناک، منہ، ہاتھ۔"),
    ]),
    weather: session("Weather", "موسم", [
      step("⛅", "What is weather?", "موسم کیا ہے؟", "Weather is how the sky and air feel today. It can be sunny, rainy, cloudy, windy, hot or cold.", "موسم آج آسمان اور ہوا کا حال ہے۔ دھوپ، بارش، بادل، ہوا، گرمی یا سردی ہو سکتی ہے۔", "On a rainy day we may use an umbrella.", "بارش والے دن ہم چھتری استعمال کر سکتے ہیں۔"),
      step("☀️", "Dress for the weather", "موسم کے مطابق کپڑے", "Wear light clothes on a hot day. Wear a sweater on a cold day. Wear a raincoat in rain.", "گرم دن ہلکے کپڑے پہنیں۔ سرد دن سویٹر پہنیں۔ بارش میں برساتی پہنیں۔", "Sunny and hot: a cap can help.", "دھوپ اور گرمی: ٹوپی مدد کر سکتی ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the sky picture. Name the weather. Then choose the matching word.", "آسمان کی تصویر دیکھیں۔ موسم کا نام بتائیں۔ پھر ملتا لفظ چنیں۔", "Dark clouds and raindrops mean rainy.", "گہرے بادل اور بارش کے قطرے یعنی بارش۔"),
      step("⭐", "Recap", "خلاصہ", "Sunny, rainy, cloudy, windy, hot and cold are weather words.", "دھوپ، بارش، بادل، ہوا، گرمی اور سردی موسم کے الفاظ ہیں۔", "Rain → umbrella. Cold → sweater.", "بارش → چھتری۔ سردی → سویٹر۔"),
    ]),
    family: session("My Family", "میرا خاندان", [
      step("👨‍👩‍👧", "People in a family", "خاندان کے لوگ", "A family can include mother, father, brother, sister, grandparents and a baby. Families care for one another.", "خاندان میں امی، ابو، بھائی، بہن، دادا دادی اور ننھا بچہ ہو سکتے ہیں۔ خاندان ایک دوسرے کا خیال رکھتا ہے۔", "Mother is Ammi. Father is Abbu.", "امی ماں ہیں۔ ابو باپ ہیں۔"),
      step("❤️", "Respect and help", "احترام اور مدد", "We speak kindly to family members. We help at home. We say please and thank you.", "ہم خاندان سے نرمی سے بات کرتے ہیں۔ گھر میں مدد کرتے ہیں۔ براہ کرم اور شکریہ کہتے ہیں۔", "Help Ammi tidy toys.", "امی کی کھلونے سمیٹنے میں مدد کریں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the relation word. Think who that person is. Choose the matching picture or name.", "رشتے کا لفظ پڑھیں۔ سوچیں وہ کون ہے۔ ملتی تصویر یا نام چنیں۔", "Who is your father's father? Dada.", "آپ کے ابو کے ابو کون ہیں؟ دادا۔"),
      step("⭐", "Recap", "خلاصہ", "Family members have names and we treat them with love and respect.", "خاندان کے افراد کے نام ہوتے ہیں اور ہم ان سے محبت و احترام سے پیش آتے ہیں۔", "Ammi, Abbu, Bhai, Behan, Dada, Dadi.", "امی، ابو، بھائی، بہن، دادا، دادی۔"),
    ]),
    habits: session("Good Habits", "اچھی عادتیں", [
      step("🪥", "Healthy daily habits", "روزمرہ صحت مند عادتیں", "Good habits keep us healthy and kind. Wash hands, brush teeth, sleep early, drink water and tidy toys.", "اچھی عادتیں ہمیں صحت مند اور مہربان رکھتی ہیں۔ ہاتھ دھوئیں، دانت صاف کریں، جلدی سوئیں، پانی پئیں اور کھلونے سمیٹیں۔", "Brush teeth in the morning and at night.", "صبح اور رات دانت صاف کریں۔"),
      step("🙏", "Kind habits", "مہربان عادتیں", "Say thank you. Share toys. Wait for your turn. Speak softly indoors.", "شکریہ کہیں۔ کھلونے بانٹیں۔ اپنی باری کا انتظار کریں۔ گھر میں آہستہ بولیں۔", "If a friend shares a crayon, say thank you.", "اگر دوست رنگین پنسل دے تو شکریہ کہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Choose the safe and kind action. Do not choose a habit that can hurt or make a mess.", "محفوظ اور مہربان کام چنیں۔ ایسی عادت نہ چنیں جو تکلیف دے یا گندگی کرے۔", "Before eating, wash hands.", "کھانے سے پہلے ہاتھ دھوئیں۔"),
      step("⭐", "Recap", "خلاصہ", "Clean habits and kind habits help us every day.", "صاف عادتیں اور مہربان عادتیں ہر روز مدد کرتی ہیں۔", "Wash, brush, sleep, share, thank you.", "دھوئیں، صاف کریں، سوئیں، بانٹیں، شکریہ۔"),
    ]),
    feelings: session("Feelings", "جذبات", [
      step("😊", "We all have feelings", "ہم سب کے جذبات ہیں", "We can feel happy, sad, angry, scared or excited. Feelings can change during the day.", "ہم خوش، اداس، غصے، ڈرے یا پرجوش ہو سکتے ہیں۔ جذبات دن میں بدل سکتے ہیں۔", "A birthday can make us happy.", "سالگرہ ہمیں خوش کر سکتی ہے۔"),
      step("💬", "Talk about feelings", "جذبات کی بات", "It is good to tell a trusted adult how we feel. We should not hit when we are angry. We can take a breath and ask for help.", "کسی قابل اعتماد بڑے کو بتانا اچھا ہے کہ ہم کیسا محسوس کر رہے ہیں۔ غصے میں مارنا نہیں چاہیے۔ ہم سانس لے کر مدد مانگ سکتے ہیں۔", "If you feel sad, you can tell Ammi or Abbu.", "اگر اداس ہوں تو امی یا ابو کو بتا سکتے ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the face. Name the feeling. Choose the matching word.", "چہرہ دیکھیں۔ جذبہ کا نام بتائیں۔ ملتا لفظ چنیں۔", "A smile often means happy.", "مسکراہٹ اکثر خوشی بتاتی ہے۔"),
      step("⭐", "Recap", "خلاصہ", "Name feelings, speak kindly, and ask for help when needed.", "جذبات کے نام بتائیں، نرمی سے بولیں، اور ضرورت پر مدد مانگیں۔", "Happy, sad, angry, scared.", "خوش، اداس، غصہ، ڈرا ہوا۔"),
    ]),
    clothes: session("Clothes", "کپڑے", [
      step("👕", "Clothes we wear", "جو کپڑے ہم پہنتے ہیں", "We wear shirts, trousers, frocks, shoes, socks and caps. Clothes cover and protect the body.", "ہم قمیض، پتلون، فراک، جوتے، جرابیں اور ٹوپی پہنتے ہیں۔ کپڑے جسم ڈھانپتے اور بچاتے ہیں۔", "Shoes protect our feet.", "جوتے پاؤں بچاتے ہیں۔"),
      step("❄️", "Clothes and weather", "کپڑے اور موسم", "Light clothes are for hot days. Warm clothes are for cold days. A raincoat is for rain.", "ہلکے کپڑے گرم دن کے لیے ہیں۔ گرم کپڑے سرد دن کے لیے ہیں۔ برساتی بارش کے لیے ہے۔", "Winter: sweater. Rain: raincoat.", "سردی: سویٹر۔ بارش: برساتی۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the weather or the body part. Choose the clothing that fits.", "موسم یا جسم کا حصہ دیکھیں۔ مناسب کپڑا چنیں۔", "What do we wear on our feet? Shoes or socks.", "پاؤں پر کیا پہنتے ہیں؟ جوتے یا جرابیں۔"),
      step("⭐", "Recap", "خلاصہ", "Choose clothes for the body part and the weather.", "جسم کے حصے اور موسم کے مطابق کپڑے چنیں۔", "Shirt, shoes, cap, sweater, raincoat.", "قمیض، جوتے، ٹوپی، سویٹر، برساتی۔"),
    ]),
    opposites: session("Opposites", "الٹ الفاظ", [
      step("🔄", "What is an opposite?", "الٹ کیا ہے؟", "An opposite is a word with the reverse meaning. Big and small are opposites. Hot and cold are opposites.", "الٹ وہ لفظ ہے جس کا معنی الٹا ہو۔ بڑا اور چھوٹا الٹ ہیں۔ گرم اور ٹھنڈا الٹ ہیں۔", "Day is the opposite of night.", "دن رات کا الٹ ہے۔"),
      step("📏", "Everyday opposites", "روزمرہ الٹ", "Learn pairs: up/down, in/out, happy/sad, open/close, fast/slow, clean/dirty.", "جوڑیاں سیکھیں: اوپر/نیچے، اندر/باہر، خوش/اداس، کھولنا/بند کرنا، تیز/آہستہ، صاف/گندا۔", "The opposite of tall is short.", "لمبے کا الٹ چھوٹا/پست ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the given word. Think of the reverse meaning. Choose that word.", "دیا گیا لفظ پڑھیں۔ الٹا معنی سوچیں۔ وہ لفظ چنیں۔", "Opposite of hot? Cold.", "گرم کا الٹ؟ ٹھنڈا۔"),
      step("⭐", "Recap", "خلاصہ", "Opposites have reverse meanings. Learn them in pairs.", "الٹ الفاظ کے معنی الٹے ہوتے ہیں۔ انہیں جوڑیوں میں سیکھیں۔", "Big/small, hot/cold, day/night.", "بڑا/چھوٹا، گرم/ٹھنڈا، دن/رات۔"),
    ]),
    match: session("Match", "جوڑی ملاؤ", [
      step("🃏", "How the game works", "کھیل کیسے چلتا ہے", "Cards are face down. Turn two cards. If the pictures are the same, they stay open. If they are different, they turn back.", "کارڈ الٹے ہوتے ہیں۔ دو کارڈ پلٹیں۔ اگر تصویریں ایک جیسی ہوں تو کھلے رہتے ہیں۔ اگر مختلف ہوں تو واپس پلٹ جاتے ہیں۔", "A cat matches another cat.", "بلی دوسری بلی سے ملتی ہے۔"),
      step("🧠", "Remember places", "جگہیں یاد رکھیں", "Watch carefully. Remember where you saw each picture. Then you can find its pair faster.", "غور سے دیکھیں۔ یاد رکھیں ہر تصویر کہاں دیکھی۔ پھر جوڑی جلدی ملے گی۔", "If you saw a mango on the left, look for the other mango later.", "اگر بائیں آم دیکھا تو بعد میں دوسرا آم تلاش کریں۔"),
      step("🔁", "If they do not match", "اگر جوڑی نہ ملے", "If the two cards are different, look at both pictures, remember their places, then let them turn back. Do not tap the same wrong pair again and again.", "اگر دو کارڈ مختلف ہوں تو دونوں تصویریں دیکھیں، جگہیں یاد رکھیں، پھر انہیں واپس پلٹنے دیں۔ ایک ہی غلط جوڑی بار بار نہ دبائیں۔", "Cat and dog do not match. Remember both places.", "بلی اور کتا نہیں ملتے۔ دونوں جگہیں یاد رکھیں۔"),
      step("⭐", "Recap", "خلاصہ", "Turn two cards, match the same pictures, and remember positions.", "دو کارڈ پلٹیں، ایک جیسی تصویریں ملائیں، اور جگہیں یاد رکھیں۔", "Same picture = a pair.", "ایک جیسی تصویر = جوڑی۔"),
    ]),
    fruits: session("Fruits", "پھل", [
      step("🥭", "Fruits we eat", "جو پھل ہم کھاتے ہیں", "Fruits grow on plants and trees. Mango, apple, banana, orange and grapes are fruits. Wash fruit before eating.", "پھل پودوں اور درختوں پر اگتے ہیں۔ آم، سیب، کیلا، سنگترہ اور انگور پھل ہیں۔ کھانے سے پہلے پھل دھوئیں۔", "Mango is Pakistan's national fruit.", "آم پاکستان کا قومی پھل ہے۔"),
      step("🌱", "Seeds inside fruit", "پھل کے اندر بیج", "Many fruits have seeds. Seeds can grow into new plants. Some fruits, like banana, have very small seeds.", "بہت سے پھلوں میں بیج ہوتے ہیں۔ بیج نئے پودے بن سکتے ہیں۔ کیلے جیسے کچھ پھلوں میں بہت چھوٹے بیج ہوتے ہیں۔", "An apple has seeds in the middle.", "سیب کے بیچ میں بیج ہوتے ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the fruit picture or name. Choose the matching fruit.", "پھل کی تصویر یا نام دیکھیں۔ ملتا پھل چنیں۔", "Yellow and curved: banana.", "پیلا اور خم دار: کیلا۔"),
      step("⭐", "Recap", "خلاصہ", "Name common fruits, wash them, and know they come from plants.", "عام پھلوں کے نام جانیں، انہیں دھوئیں، اور جانیں کہ وہ پودوں سے آتے ہیں۔", "Mango, apple, banana, orange.", "آم، سیب، کیلا، سنگترہ۔"),
    ]),
    veggies: session("Vegetables", "سبزیاں", [
      step("🥕", "Vegetables we eat", "جو سبزیاں ہم کھاتے ہیں", "Vegetables help us grow strong. Carrot, potato, tomato, onion, peas and spinach are vegetables.", "سبزیاں ہمیں مضبوط بناتی ہیں۔ گاجر، آلو، ٹماٹر، پیاز، مٹر اور پالک سبزیاں ہیں۔", "Carrot is orange and crunchy.", "گاجر نارنجی اور کراری ہوتی ہے۔"),
      step("💧", "Wash and cook safely", "دھوئیں اور محفوظ پکائیں", "Wash vegetables before eating or cooking. An adult should help with cutting and the stove.", "کھانے یا پکانے سے پہلے سبزیاں دھوئیں۔ کاٹنے اور چولہے میں بڑا مدد کرے۔", "Wash spinach before cooking.", "پکانے سے پہلے پالک دھوئیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the colour and shape. Choose the vegetable name.", "رنگ اور شکل دیکھیں۔ سبزی کا نام چنیں۔", "A red round vegetable often used in salad: tomato.", "سلاد میں اکثر استعمال ہونے والی لال گول سبزی: ٹماٹر۔"),
      step("⭐", "Recap", "خلاصہ", "Vegetables are healthy food. Name them and wash them.", "سبزیاں صحت مند خوراک ہیں۔ ان کے نام جانیں اور انہیں دھوئیں۔", "Carrot, potato, tomato, onion.", "گاجر، آلو، ٹماٹر، پیاز۔"),
    ]),
    vehicles: session("Vehicles", "سواریاں", [
      step("🚌", "How we travel", "ہم کیسے سفر کرتے ہیں", "Vehicles take people and goods from one place to another. Cars, buses, bikes, trains, boats and aeroplanes are vehicles.", "سواریاں لوگوں اور سامان کو ایک جگہ سے دوسری جگہ لے جاتی ہیں۔ کار، بس، سائیکل، ریل، کشتی اور ہوائی جہاز سواریاں ہیں۔", "A bus can carry many people.", "بس بہت سے لوگوں کو لے جا سکتی ہے۔"),
      step("🛤️", "Where they move", "وہ کہاں چلتی ہیں", "Cars and buses move on roads. Trains move on rails. Boats move on water. Aeroplanes fly in the air.", "کار اور بس سڑک پر چلتی ہیں۔ ریل پٹری پر چلتی ہے۔ کشتی پانی پر چلتی ہے۔ ہوائی جہاز ہوا میں اڑتا ہے۔", "A train needs rails.", "ریل کو پٹری چاہیے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the vehicle. Think where it moves. Choose the matching name or place.", "سواری دیکھیں۔ سوچیں وہ کہاں چلتی ہے۔ ملتا نام یا جگہ چنیں۔", "Which vehicle flies? Aeroplane.", "کون سی سواری اڑتی ہے؟ ہوائی جہاز۔"),
      step("⭐", "Recap", "خلاصہ", "Vehicles move on roads, rails, water or in the air.", "سواریاں سڑک، پٹری، پانی یا ہوا میں چلتی ہیں۔", "Car, bus, train, boat, plane.", "کار، بس، ریل، کشتی، جہاز۔"),
    ]),
    helpers: session("Helpers", "مددگار", [
      step("👩‍⚕️", "People who help us", "جو لوگ ہماری مدد کرتے ہیں", "Community helpers do important jobs. A teacher teaches. A doctor treats the sick. A police officer keeps people safe. A farmer grows food.", "معاشرے کے مددگار اہم کام کرتے ہیں۔ استاد پڑھاتا ہے۔ ڈاکٹر بیمار کا علاج کرتا ہے۔ پولیس حفاظت کرتی ہے۔ کسان خوراک اگاتا ہے۔", "If you are ill, a doctor can help.", "اگر آپ بیمار ہوں تو ڈاکٹر مدد کر سکتا ہے۔"),
      step("🙏", "Respect every job", "ہر کام کا احترام", "Every helper deserves thanks and respect. We follow a teacher's instructions and a police officer's safety rules.", "ہر مددگار شکریہ اور احترام کا حق دار ہے۔ ہم استاد کی ہدایت اور پولیس کے حفاظتی اصول مانتے ہیں۔", "Say thank you to the bus driver.", "بس ڈرائیور کا شکریہ ادا کریں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the job. Think who does that work. Choose the helper.", "کام پڑھیں۔ سوچیں وہ کام کون کرتا ہے۔ مددگار چنیں۔", "Who teaches children? Teacher.", "بچوں کو کون پڑھاتا ہے؟ استاد۔"),
      step("⭐", "Recap", "خلاصہ", "Helpers keep us learning, healthy, safe and fed.", "مددگار ہمیں سیکھنے، صحت مند، محفوظ اور خوراک والا رکھتے ہیں۔", "Teacher, doctor, police, farmer.", "استاد، ڈاکٹر، پولیس، کسان۔"),
    ]),
    meals: session("Meals", "کھانا", [
      step("🍽️", "Meals of the day", "دن کے کھانے", "Breakfast is the morning meal. Lunch is the midday meal. Dinner is the evening meal. A snack is a small meal.", "ناشتہ صبح کا کھانا ہے۔ دوپہر کا کھانا لنچ ہے۔ رات کا کھانا ڈنر ہے۔ ہلکا کھانا اسنیک ہے۔", "Milk and egg can be breakfast.", "دودھ اور انڈا ناشتہ ہو سکتے ہیں۔"),
      step("🥗", "Healthy food", "صحت مند کھانا", "Eat fruit, vegetables, roti or rice, and milk. Drink clean water. Do not eat too many sweets.", "پھل، سبزی، روٹی یا چاول، اور دودھ کھائیں۔ صاف پانی پئیں۔ بہت زیادہ میٹھی چیزیں نہ کھائیں۔", "A balanced plate has different foods.", "متوازن پلیٹ میں مختلف کھانے ہوتے ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Think about the time of day or the healthy choice. Then choose the meal or food.", "دن کا وقت یا صحت مند انتخاب سوچیں۔ پھر کھانا چنیں۔", "The first meal of the day is breakfast.", "دن کا پہلا کھانا ناشتہ ہے۔"),
      step("⭐", "Recap", "خلاصہ", "Eat regular meals and choose healthy food.", "باقاعدہ کھانا کھائیں اور صحت مند خوراک چنیں۔", "Breakfast, lunch, dinner, water.", "ناشتہ، دوپہر، رات، پانی۔"),
    ]),
    abc: session("ABC", "اے بی سی", [
      step("🔤", "English letters", "انگریزی حروف", "English has 26 letters from A to Z. Each letter has a capital form and a small form. A is capital. a is small.", "انگریزی میں A سے Z تک ۲۶ حروف ہیں۔ ہر حرف کی بڑی اور چھوٹی شکل ہوتی ہے۔ A بڑا ہے۔ a چھوٹا ہے۔", "Apple starts with A.", "Apple A سے شروع ہوتا ہے۔"),
      step("🗣️", "Letter sounds", "حروف کی آوازیں", "Each letter can make a sound. B says /b/ as in ball. C often says /k/ as in cat. Practise saying the sound and a word.", "ہر حرف آواز دے سکتا ہے۔ B بال میں /ب/ کہتا ہے۔ C اکثر کیٹ میں /ک/ کہتا ہے۔ آواز اور ایک لفظ کہنے کی مشق کریں۔", "S for sun. T for tree.", "S سورج کے لیے۔ T درخت کے لیے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the letter or the picture. Say the first sound. Choose the matching letter or word.", "حرف یا تصویر دیکھیں۔ پہلی آواز کہیں۔ ملتا حرف یا لفظ چنیں۔", "Which letter starts Ball? B.", "Ball کس حرف سے شروع ہوتا ہے؟ B۔"),
      step("⭐", "Recap", "خلاصہ", "Know A to Z, capital and small letters, and first sounds.", "A سے Z، بڑے چھوٹے حروف، اور پہلی آوازیں جانیں۔", "A Apple, B Ball, C Cat.", "A Apple، B Ball، C Cat۔"),
    ]),
    urdu: session("Urdu Letters", "اردو حروف", [
      step("ا", "Urdu is written right to left", "اردو دائیں سے بائیں", "Urdu is written from right to left. The first letter of آم is ا. Practise reading and saying each letter.", "اردو دائیں سے بائیں لکھی جاتی ہے۔ آم کا پہلا حرف ا ہے۔ ہر حرف پڑھنے اور کہنے کی مشق کریں۔", "ب for بکری. پ for پتنگ.", "ب بکری کے لیے۔ پ پتنگ کے لیے۔"),
      step("📖", "Letters and words", "حروف اور الفاظ", "Letters join to make words. آم, بلی and کتاب are words. A full stop in Urdu is ۔", "حروف مل کر الفاظ بناتے ہیں۔ آم، بلی اور کتاب الفاظ ہیں۔ اردو میں ختمہ ۔ ہے۔", "ک + ت + ا + ب = کتاب.", "ک + ت + ا + ب = کتاب۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the letter or the picture word. Choose the matching Urdu letter.", "حرف یا تصویری لفظ دیکھیں۔ ملتا اردو حرف چنیں۔", "Which letter starts آم? ا", "آم کس حرف سے شروع ہوتا ہے؟ ا"),
      step("⭐", "Recap", "خلاصہ", "Urdu letters have names and sounds. Words are made from letters.", "اردو حروف کے نام اور آوازیں ہیں۔ الفاظ حروف سے بنتے ہیں۔", "ا آم، ب بکری، ک کتاب۔", "ا آم، ب بکری، ک کتاب۔"),
    ]),
    urdunum: session("Urdu Numbers", "اردو گنتی", [
      step("۱۲۳", "Urdu digits", "اردو ہندسے", "Urdu digits are ۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹. They match 0 to 9. Learn to read them from right to left in a number line, but the value is the same.", "اردو ہندسے ۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹ ہیں۔ یہ ۰ سے ۹ کے برابر ہیں۔ ان کی قیمت انگریزی ہندسوں جیسی ہے۔", "۵ means 5. ۱۰ means 10.", "۵ کا مطلب ۵۔ ۱۰ کا مطلب ۱۰۔"),
      step("🔢", "Count in Urdu", "اردو میں گنیں", "Say ایک، دو، تین، چار، پانچ. Then continue to دس. Match the Urdu digit with the English digit.", "ایک، دو، تین، چار، پانچ کہیں۔ پھر دس تک جاری رکھیں۔ اردو ہندسہ انگریزی ہندسے سے ملائیں۔", "۳ = 3. ۷ = 7.", "۳ = 3۔ ۷ = 7۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the Urdu digit carefully. Match it with the correct number.", "اردو ہندسہ غور سے پڑھیں۔ اسے درست عدد سے ملائیں۔", "What is ۸ in English digits? 8.", "۸ انگریزی ہندسوں میں کیا ہے؟ 8۔"),
      step("⭐", "Recap", "خلاصہ", "Urdu digits ۰ to ۹ match 0 to 9.", "اردو ہندسے ۰ سے ۹، 0 سے 9 کے برابر ہیں۔", "۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹ ۱۰", "۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹ ۱۰"),
    ]),
    days: session("Days", "دن", [
      step("📅", "Seven days", "سات دن", "A week has 7 days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday.", "ہفتے میں ۷ دن ہیں: پیر، منگل، بدھ، جمعرات، جمعہ، ہفتہ اور اتوار۔", "After Monday comes Tuesday.", "پیر کے بعد منگل آتا ہے۔"),
      step("🕌", "Friday and Sunday", "جمعہ اور اتوار", "Friday is a special day of prayer for many Muslim families. Sunday is often a rest day.", "جمعہ بہت سے مسلمان خاندانوں کے لیے نماز کا خاص دن ہے۔ اتوار اکثر آرام کا دن ہوتا ہے۔", "The day after Friday is Saturday.", "جمعہ کے بعد ہفتہ آتا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Say the days in order. If asked what comes next, say the following day.", "دن ترتیب سے کہیں۔ اگر اگلا دن پوچھا جائے تو اگلا دن بتائیں۔", "What comes after Wednesday? Thursday.", "بدھ کے بعد کیا آتا ہے؟ جمعرات۔"),
      step("⭐", "Recap", "خلاصہ", "Know the 7 days in order and their Urdu names.", "۷ دن ترتیب سے اور ان کے اردو نام جانیں۔", "Monday پیر ... Sunday اتوار", "پیر ... اتوار"),
    ]),
    months: session("Months", "مہینے", [
      step("🗓️", "Twelve months", "بارہ مہینے", "A year has 12 months from January to December. Months help us talk about birthdays, school and festivals.", "سال میں جنوری سے دسمبر تک ۱۲ مہینے ہیں۔ مہینے سالگرہ، اسکول اور تہوار بتانے میں مدد دیتے ہیں۔", "After January comes February.", "جنوری کے بعد فروری آتی ہے۔"),
      step("🇵🇰", "Special months", "خاص مہینے", "Pakistan's Independence Day is in August. Many schools start a new year after summer.", "پاکستان کا یوم آزادی اگست میں ہے۔ بہت سے اسکول گرمیوں کے بعد نیا سال شروع کرتے ہیں۔", "August is the 8th month.", "اگست آٹھواں مہینہ ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Say the months in order. Choose the next month or the named month.", "مہینے ترتیب سے کہیں۔ اگلا مہینہ یا نام والا مہینہ چنیں۔", "What comes after March? April.", "مارچ کے بعد کیا آتا ہے؟ اپریل۔"),
      step("⭐", "Recap", "خلاصہ", "There are 12 months. Learn their order.", "۱۲ مہینے ہیں۔ ان کی ترتیب سیکھیں۔", "January to December.", "جنوری سے دسمبر۔"),
    ]),
    seasons: session("Seasons", "موسم کے حصے", [
      step("🍂", "Four seasons", "چار موسم", "Pakistan has summer, winter, spring and autumn. Summer is hot. Winter is cold. Spring has flowers. Autumn leaves fall.", "پاکستان میں گرمی، سردی، بہار اور خزاں ہوتی ہیں۔ گرمی گرم ہوتی ہے۔ سردی ٹھنڈی ہوتی ہے۔ بہار میں پھول آتے ہیں۔ خزاں میں پتے گرتے ہیں۔", "We wear sweaters in winter.", "سردی میں ہم سویٹر پہنتے ہیں۔"),
      step("🌧️", "Rain and monsoon", "بارش اور مون سون", "In summer, monsoon rain can come. Plants need rain, but heavy rain can flood streets.", "گرمی میں مون سون کی بارش آ سکتی ہے۔ پودوں کو بارش چاہیے، مگر تیز بارش گلیاں بھر سکتی ہے۔", "Carry an umbrella in the rainy season.", "بارش کے موسم میں چھتری رکھیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Think of heat, cold, flowers or falling leaves. Choose the season.", "گرمی، سردی، پھول یا گرتے پتے سوچیں۔ موسم چنیں۔", "Hottest season? Summer.", "سب سے گرم موسم؟ گرمی۔"),
      step("⭐", "Recap", "خلاصہ", "Summer, winter, spring and autumn change the weather and our clothes.", "گرمی، سردی، بہار اور خزاں موسم اور کپڑے بدلتے ہیں۔", "Hot = summer. Cold = winter.", "گرم = گرمی۔ ٹھنڈا = سردی۔"),
    ]),
    daytime: session("Time of Day", "دن کے اوقات", [
      step("🌅", "Parts of the day", "دن کے حصے", "Morning comes after night. Afternoon is after lunch. Evening is when the sun goes down. Night is dark and time to sleep.", "رات کے بعد صبح آتی ہے۔ دوپہر کھانے کے بعد ہوتی ہے۔ شام سورج ڈھلنے کا وقت ہے۔ رات اندھیری اور سونے کا وقت ہے۔", "We eat breakfast in the morning.", "ہم صبح ناشتہ کرتے ہیں۔"),
      step("☀️", "Sun and routine", "سورج اور معمول", "The sun rises in the morning and sets in the evening. A daily routine helps us know what to do next.", "سورج صبح نکلتا اور شام کو ڈوبتا ہے۔ روزمرہ معمول بتاتا ہے آگے کیا کرنا ہے۔", "School often starts in the morning.", "اسکول اکثر صبح شروع ہوتا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the activity. Think when it usually happens. Choose morning, afternoon, evening or night.", "کام پڑھیں۔ سوچیں یہ عام طور پر کب ہوتا ہے۔ صبح، دوپہر، شام یا رات چنیں۔", "We sleep at night.", "ہم رات کو سوتے ہیں۔"),
      step("⭐", "Recap", "خلاصہ", "Morning, afternoon, evening and night make one day.", "صبح، دوپہر، شام اور رات مل کر ایک دن بناتے ہیں۔", "Sunrise = morning. Dark = night.", "طلوع = صبح۔ اندھیرا = رات۔"),
    ]),
    pakistan: session("My Pakistan", "میرا پاکستان", [
      step("🇵🇰", "Our country", "ہمارا ملک", "Our country is Pakistan. Its full name is the Islamic Republic of Pakistan. We love and respect our country.", "ہمارا ملک پاکستان ہے۔ اس کا پورا نام اسلامی جمہوریہ پاکستان ہے۔ ہم اپنے ملک سے محبت اور احترام کرتے ہیں۔", "Pakistan was formed on 14 August 1947.", "پاکستان ۱۴ اگست ۱۹۴۷ کو بنا۔"),
      step("🏳️", "Flag and language", "جھنڈا اور زبان", "The flag is green with a white stripe, crescent and star. Urdu is the national language.", "جھنڈا سبز ہے جس پر سفید پٹی، ہلال اور ستارہ ہے۔ اردو قومی زبان ہے۔", "The white part of the flag stands for minorities.", "جھنڈے کا سفید حصہ اقلیتوں کی علامت ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Remember the country name, flag colours and national language. Choose the matching fact.", "ملک کا نام، جھنڈے کے رنگ اور قومی زبان یاد رکھیں۔ ملتی بات چنیں۔", "What colour is most of the flag? Green.", "جھنڈے کا زیادہ حصہ کس رنگ کا ہے؟ سبز۔"),
      step("⭐", "Recap", "خلاصہ", "Pakistan is our country. Know the flag, language and Independence Day.", "پاکستان ہمارا ملک ہے۔ جھنڈا، زبان اور یوم آزادی جانیں۔", "Green flag, Urdu, 14 August.", "سبز جھنڈا، اردو، ۱۴ اگست۔"),
    ]),
    islam: session("Islamiat", "اسلامیات", [
      step("☝️", "Allah is One", "اللہ ایک ہے", "Muslims believe in one Allah. Allah created the world. We thank Allah and ask Allah for help.", "مسلمان ایک اللہ پر ایمان رکھتے ہیں۔ اللہ نے دنیا بنائی۔ ہم اللہ کا شکر کرتے اور مدد مانگتے ہیں۔", "Say Bismillah before eating.", "کھانے سے پہلے بسم اللہ کہیں۔"),
      step("📖", "Quran and Prophet ﷺ", "قرآن اور نبی ﷺ", "The Holy Quran is the book of Allah. Prophet Muhammad ﷺ is the last Prophet. We send durood upon him.", "قرآن مجید اللہ کی کتاب ہے۔ حضرت محمد ﷺ آخری نبی ہیں۔ ہم ان پر درود بھیجتے ہیں۔", "The Quran teaches us to be kind and truthful.", "قرآن ہمیں مہربان اور سچا بننا سکھاتا ہے۔"),
      step("🕌", "Good manners", "اچھے آداب", "Say Assalamu Alaikum when you meet. Respect parents and teachers. Speak the truth. Share with others.", "ملاقات پر السلام علیکم کہیں۔ والدین اور استاد کا ادب کریں۔ سچ بولیں۔ دوسروں کے ساتھ بانٹیں۔", "Greeting: Assalamu Alaikum.", "سلام: السلام علیکم۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Remember Allah, the Quran, the Prophet ﷺ and good manners. Choose the correct Islamic fact or adab.", "اللہ، قرآن، نبی ﷺ اور اچھے آداب یاد رکھیں۔ درست اسلامی بات یا ادب چنیں۔", "Who is the last Prophet? Muhammad ﷺ.", "آخری نبی کون ہیں؟ حضرت محمد ﷺ۔"),
      step("⭐", "Recap", "خلاصہ", "Believe in one Allah, love the Quran, follow the Prophet ﷺ and keep good manners.", "ایک اللہ پر ایمان رکھیں، قرآن سے محبت کریں، نبی ﷺ کی پیروی کریں اور اچھے آداب رکھیں۔", "Bismillah, Assalamu Alaikum, truth.", "بسم اللہ، السلام علیکم، سچ۔"),
    ]),
    hijri: session("Islamic Months", "اسلامی مہینے", [
      step("🌙", "The Islamic year", "اسلامی سال", "The Islamic year follows the moon. It starts with Muharram. There are 12 Islamic months.", "اسلامی سال چاند کے مطابق چلتا ہے۔ یہ محرم سے شروع ہوتا ہے۔ اسلامی مہینے ۱۲ ہیں۔", "Muharram is the first Islamic month.", "محرم پہلا اسلامی مہینہ ہے۔"),
      step("🕌", "Ramadan and Eid", "رمضان اور عید", "Ramadan is the month of fasting. Eid-ul-Fitr comes after Ramadan, in Shawwal. Hajj is in Dhul Hijjah.", "رمضان روزوں کا مہینہ ہے۔ عید الفطر رمضان کے بعد شوال میں آتی ہے۔ حج ذوالحجہ میں ہوتا ہے۔", "Muslims fast in Ramadan.", "مسلمان رمضان میں روزہ رکھتے ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Remember the special month for fasting, Eid or Hajj. Choose the matching month.", "روزے، عید یا حج کا خاص مہینہ یاد رکھیں۔ ملتا مہینہ چنیں۔", "Which month is fasting? Ramadan.", "روزوں کا مہینہ کون سا ہے؟ رمضان۔"),
      step("⭐", "Recap", "خلاصہ", "Muharram starts the year. Ramadan is fasting. Shawwal has Eid-ul-Fitr. Dhul Hijjah has Hajj.", "محرم سال شروع کرتا ہے۔ رمضان روزے ہیں۔ شوال میں عید الفطر ہے۔ ذوالحجہ میں حج ہے۔", "Muharram, Ramadan, Shawwal, Dhul Hijjah.", "محرم، رمضان، شوال، ذوالحجہ۔"),
    ]),
  };

  function adm(titleEn, titleUr, steps) {
    return session(titleEn, titleUr, steps);
  }

  const ADMISSION = {
    adm2_sentences: adm("Simple and Compound Sentences", "سادہ اور مرکب جملے", [
      step("✍️", "What is a sentence?", "جملہ کیا ہے؟", "A sentence is a group of words that gives a complete meaning. It starts with a capital letter and ends with a full stop, question mark or exclamation mark.", "جملہ الفاظ کا ایسا گروہ ہے جو مکمل مطلب دے۔ یہ بڑے حرف سے شروع ہوتا ہے اور ختمے، سوالیہ یا فجائیہ نشان پر ختم ہوتا ہے۔", "The sun is hot. This is a complete sentence.", "The sun is hot. یہ مکمل جملہ ہے۔"),
      step("1️⃣", "Simple sentence", "سادہ جملہ", "A simple sentence has one main idea and usually one verb. It can be short or a little longer, but it is still one thought.", "سادہ جملے میں ایک اہم خیال اور عام طور پر ایک فعل ہوتا ہے۔ یہ چھوٹا یا تھوڑا لمبا ہو سکتا ہے، مگر خیال ایک ہی رہتا ہے۔", "Ali reads a book. Sara plays cricket.", "Ali reads a book. Sara plays cricket."),
      step("🔗", "Compound sentence", "مرکب جملہ", "A compound sentence joins two simple sentences with a joining word such as and, but or or. Each part can stand as a sentence.", "مرکب جملہ دو سادہ جملوں کو and، but یا or جیسے جوڑنے والے لفظ سے ملاتا ہے۔ ہر حصہ الگ جملہ بن سکتا ہے۔", "Ali reads a book and Sara plays cricket.", "Ali reads a book and Sara plays cricket."),
      step("🧠", "How to tell them apart", "فرق کیسے پہچانیں", "Count the main ideas. One idea means simple. Two ideas joined by and/but/or means compound. Look for the joining word.", "اہم خیالات گنیں۔ ایک خیال ہو تو سادہ۔ and/but/or سے جڑے دو خیال ہوں تو مرکب۔ جوڑنے والا لفظ تلاش کریں۔", "I like tea but I do not like coffee. Compound.", "I like tea but I do not like coffee. مرکب۔"),
      step("⭐", "Recap", "خلاصہ", "Simple = one idea. Compound = two ideas joined by and, but or or.", "سادہ = ایک خیال۔ مرکب = and، but یا or سے جڑے دو خیال۔", "He ran. Simple. He ran and she walked. Compound.", "He ran. سادہ۔ He ran and she walked. مرکب۔"),
    ]),
    adm2_questions: adm("Direct Questions", "سیدھے سوالات", [
      step("❓", "What is a question?", "سوال کیا ہے؟", "A question asks for information. In English it often starts with who, what, where, when, why or how, or with is, are, do, does, can.", "سوال معلومات مانگتا ہے۔ انگریزی میں یہ اکثر who, what, where, when, why, how یا is, are, do, does, can سے شروع ہوتا ہے۔", "Where is the book? This is a question.", "Where is the book? یہ سوال ہے۔"),
      step("❔", "Question mark", "سوالیہ نشان", "A direct question ends with a question mark ?. A telling sentence ends with a full stop.", "سیدھا سوال سوالیہ نشان ؟ پر ختم ہوتا ہے۔ خبریہ جملہ ختمے پر ختم ہوتا ہے۔", "Are you ready? Yes, I am.", "Are you ready? Yes, I am."),
      step("🧩", "Question words", "سوالیہ الفاظ", "Who asks about a person. What asks about a thing. Where asks about a place. When asks about time. Why asks about a reason. How asks about manner.", "Who شخص پوچھتا ہے۔ What چیز پوچھتا ہے۔ Where جگہ پوچھتی ہے۔ When وقت پوچھتا ہے۔ Why وجہ پوچھتا ہے۔ How طریقہ پوچھتا ہے۔", "Who is your teacher? Where is the park?", "Who is your teacher? Where is the park?"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the question word. Decide what information is needed. Choose the answer that fits that question.", "سوالیہ لفظ پڑھیں۔ طے کریں کون سی معلومات چاہیے۔ اس سوال کے مطابق جواب چنیں۔", "Where do fish live? In water.", "Where do fish live? In water."),
      step("⭐", "Recap", "خلاصہ", "Questions ask. They often start with a question word and end with ?.", "سوال پوچھتے ہیں۔ یہ اکثر سوالیہ لفظ سے شروع اور ? پر ختم ہوتے ہیں۔", "Who, what, where, when, why, how.", "Who, what, where, when, why, how."),
    ]),
    adm2_narrative: adm("Short Narrative", "مختصر کہانی", [
      step("📝", "What is a narrative?", "کہانی کیا ہے؟", "A narrative tells a story. It has characters, a place, events in order, and often a beginning, middle and end.", "کہانی قصہ سناتی ہے۔ اس میں کردار، جگہ، ترتیب سے واقعات، اور اکثر آغاز، درمیان اور انجام ہوتا ہے۔", "First Ali woke up. Then he went to school. Finally he came home.", "پہلے علی اٹھا۔ پھر اسکول گیا۔ آخر گھر آیا۔"),
      step("1️⃣", "Order of events", "واقعات کی ترتیب", "A good short narrative follows time order. Words such as first, then, next and finally help the reader.", "اچھی مختصر کہانی وقت کی ترتیب پر چلتی ہے۔ first, then, next, finally جیسے الفاظ قاری کی مدد کرتے ہیں۔", "First I washed. Then I dressed. Finally I left.", "First I washed. Then I dressed. Finally I left."),
      step("👤", "Who, where, what", "کون، کہاں، کیا", "Ask: Who is in the story? Where does it happen? What happens? How does it end?", "پوچھیں: کہانی میں کون ہے؟ یہ کہاں ہوتی ہے؟ کیا ہوتا ہے؟ انجام کیا ہے؟", "Sara found a lost puppy and took it to a helper.", "سارہ کو کھویا پلا ملا اور اس نے اسے مددگار کے پاس پہنچایا۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the short story carefully. Look back for names, places and the order of events. Choose the answer that the story supports.", "مختصر کہانی غور سے پڑھیں۔ نام، جگہ اور واقعات کی ترتیب کے لیے واپس دیکھیں۔ وہ جواب چنیں جو کہانی ثابت کرے۔", "If the story says Ali planted a rose, do not choose a mango.", "اگر کہانی کہے علی نے گلاب لگایا تو آم نہ چنیں۔"),
      step("⭐", "Recap", "خلاصہ", "A narrative has characters, setting, ordered events and an ending.", "کہانی میں کردار، جگہ، ترتیب والے واقعات اور انجام ہوتا ہے۔", "First, then, finally.", "First, then, finally."),
    ]),
    adm2_sentence: adm("Sentence Features", "جملے کی پہچان", [
      step("🔤", "A sentence is complete", "جملہ مکمل ہوتا ہے", "A sentence must make sense on its own. A group of words with no complete meaning is not a sentence.", "جملہ خود مکمل مطلب دے۔ جس الفاظ کے گروہ کا مکمل مطلب نہ ہو وہ جملہ نہیں۔", "The cat sat on the mat. Complete. On the mat. Not complete.", "The cat sat on the mat. مکمل۔ On the mat. نامکمل۔"),
      step("🔠", "Capital letter", "بڑا حرف", "An English sentence starts with a capital letter. Names of people and places also start with a capital letter.", "انگریزی جملہ بڑے حرف سے شروع ہوتا ہے۔ لوگوں اور جگہوں کے نام بھی بڑے حرف سے شروع ہوتے ہیں۔", "Lahore is a city. Ali is my friend.", "Lahore is a city. Ali is my friend."),
      step(".", "Ending marks", "اختتامی نشان", "A telling sentence ends with a full stop. A question ends with ?. A strong feeling can end with !.", "خبریہ جملہ ختمے پر ختم ہوتا ہے۔ سوال ? پر ختم ہوتا ہے۔ تیز جذبہ ! پر ختم ہو سکتا ہے۔", "I am happy. Are you happy? What a lovely day!", "I am happy. Are you happy? What a lovely day!"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Check three things: capital letter, complete meaning, and the correct ending mark.", "تین باتیں چیک کریں: بڑا حرف، مکمل مطلب، اور درست اختتامی نشان۔", "which is a sentence? The bird can fly.", "جملہ کون سا ہے؟ The bird can fly."),
      step("⭐", "Recap", "خلاصہ", "Capital start, complete meaning, correct ending.", "بڑا آغاز، مکمل مطلب، درست اختتام۔", "Start big. End with . ? or !", "بڑے حرف سے شروع۔ . ? یا ! پر ختم۔"),
    ]),
    adm2_nounverb: adm("Noun and Verb", "اسم اور فعل", [
      step("🏷️", "Noun", "اسم", "A noun is a naming word. It names a person, place, animal or thing. Ali, Lahore, cat and book are nouns.", "اسم نام بتانے والا لفظ ہے۔ یہ شخص، جگہ، جانور یا چیز کا نام ہوتا ہے۔ Ali، Lahore، cat اور book اسم ہیں۔", "The girl has a bag. girl and bag are nouns.", "The girl has a bag. girl اور bag اسم ہیں۔"),
      step("🏃", "Verb", "فعل", "A verb is a doing or being word. run, eat, write, is and are are verbs. Every sentence needs a verb.", "فعل کام یا ہونے والا لفظ ہے۔ run, eat, write, is اور are فعل ہیں۔ ہر جملے کو فعل چاہیے۔", "Birds fly. fly is the verb.", "Birds fly. fly فعل ہے۔"),
      step("🔍", "Find them in a sentence", "جملے میں تلاش", "Ask: Who or what is named? That is the noun. What is happening? That is the verb.", "پوچھیں: کس کا نام ہے؟ وہ اسم ہے۔ کیا ہو رہا ہے؟ وہ فعل ہے۔", "Sara writes a letter. Sara and letter are nouns. writes is the verb.", "Sara writes a letter. Sara اور letter اسم ہیں۔ writes فعل ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "If the word names something, choose noun. If the word shows action or state, choose verb.", "اگر لفظ کسی کا نام بتائے تو اسم چنیں۔ اگر کام یا حالت بتائے تو فعل چنیں۔", "jump = verb. school = noun.", "jump = فعل۔ school = اسم۔"),
      step("⭐", "Recap", "خلاصہ", "Noun = name. Verb = action or being.", "اسم = نام۔ فعل = کام یا ہونا۔", "boy, city, mango = nouns. play, is = verbs.", "boy, city, mango = اسم۔ play, is = فعل۔"),
    ]),
    adm2_gender: adm("Masculine and Feminine", "مذکر اور مونث", [
      step("👦", "Gender in English", "انگریزی میں جنس", "Masculine words are for males. Feminine words are for females. Some words are the same for both.", "مذکر الفاظ مرد/نر کے لیے ہیں۔ مونث الفاظ عورت/مادہ کے لیے ہیں۔ کچھ الفاظ دونوں کے لیے ایک جیسے ہیں۔", "boy / girl. king / queen. lion / lioness.", "boy / girl. king / queen. lion / lioness."),
      step("🔁", "Common pairs", "عام جوڑیاں", "Learn pairs: man/woman, father/mother, brother/sister, uncle/aunt, actor/actress, hero/heroine, ox/cow.", "جوڑیاں سیکھیں: man/woman, father/mother, brother/sister, uncle/aunt, actor/actress, hero/heroine, ox/cow.", "The feminine of prince is princess.", "prince کی مونث princess ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Decide if the given word is male or female. Then choose its pair. Do not choose a plural by mistake.", "طے کریں دیا گیا لفظ نر ہے یا مادہ۔ پھر اس کی جوڑی چنیں۔ غلطی سے جمع نہ چنیں۔", "Feminine of lion is lioness, not lions.", "lion کی مونث lioness ہے، lions نہیں۔"),
      step("⭐", "Recap", "خلاصہ", "Masculine = male. Feminine = female. Learn the common pairs.", "مذکر = نر۔ مونث = مادہ۔ عام جوڑیاں یاد کریں۔", "king/queen, boy/girl, actor/actress.", "king/queen, boy/girl, actor/actress."),
    ]),
    adm2_plural: adm("Singular and Plural", "واحد اور جمع", [
      step("🍎", "One and many", "ایک اور بہت", "Singular means one. Plural means more than one. book is singular. books is plural.", "واحد کا مطلب ایک۔ جمع کا مطلب ایک سے زیادہ۔ book واحد ہے۔ books جمع ہے۔", "one cat, two cats.", "ایک cat، دو cats۔"),
      step("➕", "Add s or es", "s یا es لگائیں", "Most nouns add -s. Nouns ending in s, x, ch, sh often add -es. box becomes boxes. bus becomes buses.", "زیادہ تر اسموں میں -s لگتا ہے۔ s, x, ch, sh پر ختم ہونے والے اکثر -es لیتے ہیں۔ box کی جمع boxes۔ bus کی جمع buses۔", "class → classes. dish → dishes.", "class → classes. dish → dishes."),
      step("🔁", "Irregular plurals", "بے قاعدہ جمع", "Some plurals change more: child/children, man/men, mouse/mice, foot/feet, tooth/teeth, leaf/leaves.", "کچھ جمع زیادہ بدلتی ہیں: child/children, man/men, mouse/mice, foot/feet, tooth/teeth, leaf/leaves.", "The plural of child is children, not childs.", "child کی جمع children ہے، childs نہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "If the question asks for more than one, choose the plural form. Check irregular words carefully.", "اگر سوال ایک سے زیادہ پوچھے تو جمع چنیں۔ بے قاعدہ الفاظ غور سے چیک کریں۔", "Plural of leaf? leaves.", "leaf کی جمع؟ leaves۔"),
      step("⭐", "Recap", "خلاصہ", "Singular = one. Plural = many. Add -s/-es or learn the special change.", "واحد = ایک۔ جمع = بہت۔ -s/-es لگائیں یا خاص تبدیلی یاد کریں۔", "book/books, box/boxes, child/children.", "book/books, box/boxes, child/children."),
    ]),
    adm2_numbers: adm("Numbers 1 to 1000", "اعداد ۱ تا ۱۰۰۰", [
      step("🔢", "Place value", "مقامی قیمت", "A number up to 1000 can have ones, tens and hundreds. In 356, 3 means 300, 5 means 50 and 6 means 6.", "۱۰۰۰ تک عدد میں اکائی، دہائی اور سینکڑہ ہو سکتے ہیں۔ ۳۵۶ میں ۳ کا مطلب ۳۰۰، ۵ کا ۵۰ اور ۶ کا ۶ ہے۔", "472 = 4 hundreds + 7 tens + 2 ones.", "۴۷۲ = ۴ سینکڑے + ۷ دہائیاں + ۲ اکائیاں۔"),
      step("📖", "Read and write", "پڑھیں اور لکھیں", "Read from the left. 205 is two hundred five. 1000 is one thousand. Zero holds an empty place.", "بائیں سے پڑھیں۔ ۲۰۵ دو سو پانچ ہے۔ ۱۰۰۰ ایک ہزار ہے۔ صفر خالی مقام رکھتا ہے۔", "309 is three hundred nine.", "۳۰۹ تین سو نو ہے۔"),
      step("➡️", "Before, after, compare", "پہلے، بعد، موازنہ", "The number after 499 is 500. To compare, look at hundreds first, then tens, then ones.", "۴۹۹ کے بعد ۵۰۰ آتا ہے۔ موازنے میں پہلے سینکڑے، پھر دہائیاں، پھر اکائیاں دیکھیں۔", "620 is greater than 602.", "۶۲۰، ۶۰۲ سے بڑا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Break the number into hundreds, tens and ones. Then answer the place-value or comparison question.", "عدد کو سینکڑہ، دہائی اور اکائی میں توڑیں۔ پھر مقامی قیمت یا موازنے کا جواب دیں۔", "In 784, the digit 8 is in the tens place. Its value is 80.", "۷۸۴ میں ۸ دہائی پر ہے۔ اس کی قیمت ۸۰ ہے۔"),
      step("⭐", "Recap", "خلاصہ", "Hundreds, tens and ones make numbers to 1000.", "سینکڑہ، دہائی اور اکائی ۱۰۰۰ تک اعداد بناتے ہیں۔", "356 = 300 + 50 + 6.", "۳۵۶ = ۳۰۰ + ۵۰ + ۶۔"),
    ]),
    adm2_tables: adm("Tables 2 to 5", "پہاڑے ۲ تا ۵", [
      step("✖️", "What is a table?", "پہاڑہ کیا ہے؟", "A times table is repeated addition. 2 × 3 means 2 + 2 + 2 = 6. Learn tables of 2, 3, 4 and 5.", "پہاڑہ بار بار جمع ہے۔ ۲ × ۳ کا مطلب ۲ + ۲ + ۲ = ۶۔ ۲، ۳، ۴ اور ۵ کے پہاڑے سیکھیں۔", "5 × 4 = 5 + 5 + 5 + 5 = 20.", "۵ × ۴ = ۵ + ۵ + ۵ + ۵ = ۲۰۔"),
      step("2️⃣", "Tables of 2 and 3", "۲ اور ۳ کے پہاڑے", "Table of 2: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20. Table of 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30.", "۲ کا پہاڑہ: ۲، ۴، ۶، ۸، ۱۰، ۱۲، ۱۴، ۱۶، ۱۸، ۲۰۔ ۳ کا پہاڑہ: ۳، ۶، ۹، ۱۲، ۱۵، ۱۸، ۲۱، ۲۴، ۲۷، ۳۰۔", "2 × 7 = 14. 3 × 6 = 18.", "۲ × ۷ = ۱۴۔ ۳ × ۶ = ۱۸۔"),
      step("4️⃣", "Tables of 4 and 5", "۴ اور ۵ کے پہاڑے", "Table of 4: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40. Table of 5: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50.", "۴ کا پہاڑہ: ۴، ۸، ۱۲، ۱۶، ۲۰، ۲۴، ۲۸، ۳۲، ۳۶، ۴۰۔ ۵ کا پہاڑہ: ۵، ۱۰، ۱۵، ۲۰، ۲۵، ۳۰، ۳۵، ۴۰، ۴۵، ۵۰۔", "4 × 8 = 32. 5 × 9 = 45.", "۴ × ۸ = ۳۲۔ ۵ × ۹ = ۴۵۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "If you forget a fact, skip-count or add the number again. Then choose the product.", "اگر حقیقت بھول جائیں تو چھلانگ گنتی کریں یا عدد دوبارہ جمع کریں۔ پھر حاصل ضرب چنیں۔", "3 × 8: 3, 6, 9, 12, 15, 18, 21, 24. Answer 24.", "۳ × ۸: ۳، ۶، ۹، ۱۲، ۱۵، ۱۸، ۲۱، ۲۴۔ جواب ۲۴۔"),
      step("⭐", "Recap", "خلاصہ", "Tables 2 to 5 are skip counting. Multiplication is repeated addition.", "۲ سے ۵ کے پہاڑے چھلانگ گنتی ہیں۔ ضرب بار بار جمع ہے۔", "2×5=10, 3×5=15, 4×5=20, 5×5=25.", "۲×۵=۱۰، ۳×۵=۱۵، ۴×۵=۲۰، ۵×۵=۲۵۔"),
    ]),
    adm2_ops: adm("Addition and Subtraction", "جمع اور تفریق", [
      step("➕", "Addition", "جمع", "Addition finds the total. Line up ones and tens. Add from the right. If a column is 10 or more, carry 1 to the next place.", "جمع کل نکالتی ہے۔ اکائی اور دہائی سیدھ میں رکھیں۔ دائیں سے جمع کریں۔ اگر خانہ ۱۰ یا زیادہ ہو تو اگلے مقام پر ۱ حاصل لے جائیں۔", "47 + 28 = 75. 7+8=15, write 5 carry 1. 4+2+1=7.", "۴۷ + ۲۸ = ۷۵۔ ۷+۸=۱۵، ۵ لکھیں ۱ حاصل۔ ۴+۲+۱=۷۔"),
      step("➖", "Subtraction", "تفریق", "Subtraction finds the difference. Subtract from the right. If the top digit is smaller, borrow 1 ten.", "تفریق فرق نکالتی ہے۔ دائیں سے تفریق کریں۔ اگر اوپر کا ہندسہ چھوٹا ہو تو ایک دہائی ادھار لیں۔", "52 − 17 = 35. Borrow because 2 is smaller than 7.", "۵۲ − ۱۷ = ۳۵۔ ادھار لیں کیونکہ ۲، ۷ سے چھوٹا ہے۔"),
      step("📝", "Word problems", "کہانی والے سوال", "Words like total, altogether and sum often mean add. Words like left, remain and difference often mean subtract.", "کل، ملا کر اور مجموعہ جیسے الفاظ اکثر جمع بتاتے ہیں۔ باقی، رہ گئے اور فرق جیسے الفاظ اکثر تفریق بتاتے ہیں۔", "Ali has 36 sweets and gives 12 away. 36 − 12 = 24 left.", "علی کے پاس ۳۶ ٹافیاں ہیں اور ۱۲ دے دیتا ہے۔ ۳۶ − ۱۲ = ۲۴ باقی۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Decide add or subtract. Work carefully. Check addition by subtracting, and subtraction by adding.", "طے کریں جمع یا تفریق۔ احتیاط سے حل کریں۔ جمع کو تفریق سے اور تفریق کو جمع سے چیک کریں۔", "If 40 + 15 = 55, then 55 − 15 = 40.", "اگر ۴۰ + ۱۵ = ۵۵ تو ۵۵ − ۱۵ = ۴۰۔"),
      step("⭐", "Recap", "خلاصہ", "Add for totals. Subtract for what is left. Carry and borrow when needed.", "کل کے لیے جمع۔ باقی کے لیے تفریق۔ ضرورت پر حاصل اور ادھار۔", "47+28=75. 52−17=35.", "۴۷+۲۸=۷۵۔ ۵۲−۱۷=۳۵۔"),
    ]),
    adm2_multiply: adm("Multiplication", "ضرب", [
      step("✖️", "Multiplication meaning", "ضرب کا مطلب", "Multiplication is a short way to add the same number many times. 4 × 3 means three groups of 4, or 4 + 4 + 4.", "ضرب ایک ہی عدد کو کئی بار جمع کرنے کا مختصر طریقہ ہے۔ ۴ × ۳ کا مطلب ۴ کے تین گروہ، یا ۴ + ۴ + ۴۔", "4 × 3 = 12.", "۴ × ۳ = ۱۲۔"),
      step("📦", "Groups and arrays", "گروہ اور صفیں", "If there are 5 bags with 2 apples each, there are 5 × 2 = 10 apples. Draw groups if it helps.", "اگر ۵ تھیلوں میں ہر ایک میں ۲ سیب ہوں تو ۵ × ۲ = ۱۰ سیب ہیں۔ مدد کے لیے گروہ بنائیں۔", "3 rows of 4 stars = 12 stars.", "۴ ستاروں کی ۳ صفیں = ۱۲ ستارے۔"),
      step("🔁", "Order can swap", "ترتیب بدل سکتی ہے", "3 × 5 and 5 × 3 give the same product, 15. This can make a hard fact easier.", "۳ × ۵ اور ۵ × ۳ کا حاصل ضرب ایک ہی ہے، ۱۵۔ اس سے مشکل حقیقت آسان ہو سکتی ہے۔", "6 × 2 = 12, so 2 × 6 = 12.", "۶ × ۲ = ۱۲، اس لیے ۲ × ۶ = ۱۲۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Find the two numbers being multiplied. Use a table or repeated addition. Choose the product.", "ضرب ہونے والے دونوں عدد تلاش کریں۔ پہاڑہ یا بار بار جمع استعمال کریں۔ حاصل ضرب چنیں۔", "7 × 4 = 28.", "۷ × ۴ = ۲۸۔"),
      step("⭐", "Recap", "خلاصہ", "Multiplication joins equal groups. Use tables and repeated addition.", "ضرب برابر گروہ ملاتی ہے۔ پہاڑے اور بار بار جمع استعمال کریں۔", "Equal groups → multiply.", "برابر گروہ → ضرب۔"),
    ]),
    adm2_shapes: adm("Shapes", "شکلیں", [
      step("⭐", "Plane shapes", "سطحی شکلیں", "A triangle has 3 sides. A square has 4 equal sides. A rectangle has 4 sides and opposite sides equal. A circle is round.", "مثلث کی ۳ ضلعیں ہیں۔ مربع کی ۴ برابر ضلعیں ہیں۔ مستطیل کی ۴ ضلعیں اور مخالف ضلعیں برابر ہوتی ہیں۔ دائرہ گول ہے۔", "A window is often a rectangle.", "کھڑکی اکثر مستطیل ہوتی ہے۔"),
      step("📐", "Sides and corners", "ضلعیں اور کونے", "Count sides and corners to name a shape. A circle has a curved line and no corners.", "شکل کا نام بتانے کے لیے ضلعیں اور کونے گنیں۔ دائرے کی گول لکیر ہوتی ہے اور کونے نہیں۔", "4 equal sides and 4 corners = square.", "۴ برابر ضلعیں اور ۴ کونے = مربع۔"),
      step("🧊", "Solid shapes", "ٹھوس شکلیں", "A cube has 6 square faces. A sphere is like a ball. A cylinder has two circular faces. A cone has a circular base and a point.", "مکعب کے ۶ مربع چہرے ہیں۔ کرہ گیند جیسا ہے۔ سلنڈر کے دو گول چہرے ہیں۔ مخروط کا گول قاعدہ اور نوک ہوتی ہے۔", "A dice is a cube. A ball is a sphere.", "پانسا مکعب ہے۔ گیند کرہ ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Count sides, corners or faces. Then choose the shape name.", "ضلعیں، کونے یا چہرے گنیں۔ پھر شکل کا نام چنیں۔", "3 sides = triangle.", "۳ ضلعیں = مثلث۔"),
      step("⭐", "Recap", "خلاصہ", "Name shapes by sides, corners and faces.", "ضلعوں، کونوں اور چہروں سے شکلوں کے نام بتائیں۔", "triangle 3, square 4, circle 0 corners.", "مثلث ۳، مربع ۴، دائرہ ۰ کونے۔"),
    ]),
    adm2_compare: adm("Comparison", "موازنہ", [
      step("📏", "Compare length and size", "لمبائی اور سائز کا موازنہ", "We compare which object is longer, shorter, taller, heavier or lighter. Use the same unit when we measure.", "ہم موازنہ کرتے ہیں کون سی چیز لمبی، چھوٹی، اونچی، بھاری یا ہلکی ہے۔ ناپتے وقت ایک ہی اکائی استعمال کریں۔", "A pencil can be shorter than a ruler.", "پنسل پیمانے سے چھوٹی ہو سکتی ہے۔"),
      step("⚖️", "Compare numbers", "اعداد کا موازنہ", "Greater than means bigger. Less than means smaller. Equal means the same. Compare hundreds first in 3-digit numbers.", "بڑا کا مطلب زیادہ۔ چھوٹا کا مطلب کم۔ برابر کا مطلب ایک جیسا۔ تین ہندسوں میں پہلے سینکڑے کا موازنہ کریں۔", "450 > 405. 299 < 300.", "۴۵۰ > ۴۰۵۔ ۲۹۹ < ۳۰۰۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the comparing word: longer, more, less, equal. Measure or compare the numbers. Choose the correct object or number.", "موازنے کا لفظ پڑھیں: لمبا، زیادہ، کم، برابر۔ ناپیں یا اعداد کا موازنہ کریں۔ درست چیز یا عدد چنیں۔", "Which is heavier, 2 kg or 5 kg? 5 kg.", "کون سا بھاری ہے، ۲ کلو یا ۵ کلو؟ ۵ کلو۔"),
      step("⭐", "Recap", "خلاصہ", "Compare carefully using size, length, weight or number value.", "سائز، لمبائی، وزن یا عدد کی قیمت سے احتیاط سے موازنہ کریں۔", "Longer/shorter. More/less. Equal.", "لمبا/چھوٹا۔ زیادہ/کم۔ برابر۔"),
    ]),
    adm2_life: adm("Life Science", "حیاتی سائنس", [
      step("🫀", "Living things", "جاندار", "Living things grow, need food, water and air, and can make more of their kind. Plants and animals are living. A stone is non-living.", "جاندار بڑھتے ہیں، خوراک، پانی اور ہوا چاہتے ہیں، اور اپنی نسل بڑھا سکتے ہیں۔ پودے اور جانور جاندار ہیں۔ پتھر بے جان ہے۔", "A seed can grow into a plant. A toy car cannot grow.", "بیج پودا بن سکتا ہے۔ کھلونا کار نہیں بڑھ سکتی۔"),
      step("🌿", "Plants and animals", "پودے اور جانور", "Plants have roots, stems, leaves and often flowers. Animals need food and a habitat. Humans need a balanced diet and clean water.", "پودوں کی جڑ، تنا، پتے اور اکثر پھول ہوتے ہیں۔ جانوروں کو خوراک اور مسکن چاہیے۔ انسان کو متوازن غذا اور صاف پانی چاہیے۔", "Leaves help a plant make food.", "پتے پودے کو کھانا بنانے میں مدد دیتے ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Ask: Is it living? What does it need? Which part does this job? Choose the science fact.", "پوچھیں: کیا یہ جاندار ہے؟ اسے کیا چاہیے؟ یہ کام کون سا حصہ کرتا ہے؟ سائنسی حقیقت چنیں۔", "Which part takes water from soil? Roots.", "مٹی سے پانی کون سا حصہ لیتا ہے؟ جڑیں۔"),
      step("⭐", "Recap", "خلاصہ", "Living things grow and need care. Know plant parts and animal needs.", "جاندار بڑھتے اور خیال چاہتے ہیں۔ پودے کے حصے اور جانوروں کی ضرورتیں جانیں۔", "Roots, stem, leaves, food, water, air.", "جڑ، تنا، پتے، خوراک، پانی، ہوا۔"),
    ]),
    adm2_phys: adm("Physical Science", "طبعی سائنس", [
      step("⚡", "Push, pull and materials", "دھکا، کھینچ اور مادے", "A push or pull is a force. Forces can move or stop things. Materials can be hard, soft, rough, smooth, light or heavy.", "دھکا یا کھینچ قوت ہے۔ قوت چیز کو حرکت دے یا روک سکتی ہے۔ مادے سخت، نرم، کھردرے، ہموار، ہلکے یا بھاری ہو سکتے ہیں۔", "Opening a door is a pull or push.", "دروازہ کھولنا کھینچ یا دھکا ہے۔"),
      step("💡", "Light, heat and sound", "روشنی، حرارت اور آواز", "The sun gives light and heat. We see because of light. Sound is made when things vibrate. Some materials let light through; some do not.", "سورج روشنی اور حرارت دیتا ہے۔ ہم روشنی کی وجہ سے دیکھتے ہیں۔ آواز چیزوں کی تھرتھراہٹ سے بنتی ہے۔ کچھ مادے روشنی گزرنے دیتے ہیں؛ کچھ نہیں۔", "Glass can be transparent. Wood is opaque.", "شیشہ شفاف ہو سکتا ہے۔ لکڑی غیر شفاف ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Think about force, material, light or sound. Choose the observation that matches the question.", "قوت، مادہ، روشنی یا آواز سوچیں۔ وہ مشاہدہ چنیں جو سوال سے ملے۔", "What do we need to see? Light.", "دیکھنے کے لیے کیا چاہیے؟ روشنی۔"),
      step("⭐", "Recap", "خلاصہ", "Forces move things. Materials have properties. Light and sound help us sense the world.", "قوتیں چیزیں ہلاتی ہیں۔ مادوں کی خصوصیات ہوتی ہیں۔ روشنی اور آواز دنیا محسوس کرنے میں مدد دیتی ہیں۔", "Push, pull, light, sound, materials.", "دھکا، کھینچ، روشنی، آواز، مادے۔"),
    ]),
    adm2_earth: adm("Earth and Space", "زمین اور خلا", [
      step("🌍", "Earth, sun and moon", "زمین، سورج اور چاند", "We live on Earth. The sun gives light and heat. The moon shines because it reflects sunlight. Day and night happen as Earth turns.", "ہم زمین پر رہتے ہیں۔ سورج روشنی اور حرارت دیتا ہے۔ چاند اس لیے چمکتا ہے کہ وہ سورج کی روشنی منعکس کرتا ہے۔ زمین کے گھومنے سے دن رات ہوتے ہیں۔", "We see the sun in the day sky.", "ہم دن کے آسمان میں سورج دیکھتے ہیں۔"),
      step("🌦️", "Sky and weather", "آسمان اور موسم", "Clouds, rain, wind and sunshine are part of weather. The sky can look blue on a clear day.", "بادل، بارش، ہوا اور دھوپ موسم کا حصہ ہیں۔ صاف دن آسمان نیلا نظر آ سکتا ہے۔", "Rain comes from clouds.", "بارش بادلوں سے آتی ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Remember Earth, sun, moon, day, night and weather. Choose the matching fact.", "زمین، سورج، چاند، دن، رات اور موسم یاد رکھیں۔ ملتی حقیقت چنیں۔", "What gives Earth light and heat? The sun.", "زمین کو روشنی اور حرارت کون دیتا ہے؟ سورج۔"),
      step("⭐", "Recap", "خلاصہ", "Earth is our home. The sun lights the day. The moon reflects light.", "زمین ہمارا گھر ہے۔ سورج دن روشن کرتا ہے۔ چاند روشنی منعکس کرتا ہے۔", "Sun, moon, Earth, day, night.", "سورج، چاند، زمین، دن، رات۔"),
    ]),
    adm2_env: adm("Environment", "ماحول", [
      step("🌳", "Our environment", "ہمارا ماحول", "The environment is everything around us: air, water, land, plants, animals and people. A clean environment keeps us healthy.", "ماحول ہمارے ارد گرد سب کچھ ہے: ہوا، پانی، زمین، پودے، جانور اور لوگ۔ صاف ماحول ہمیں صحت مند رکھتا ہے۔", "Trees give shade and clean air.", "درخت سایہ اور صاف ہوا دیتے ہیں۔"),
      step("♻️", "Care for the environment", "ماحول کا خیال", "Do not litter. Save water. Plant trees. Reduce waste. Keep parks and streets clean.", "کچرا نہ پھینکیں۔ پانی بچائیں۔ درخت لگائیں۔ فضلہ کم کریں۔ پارک اور گلیاں صاف رکھیں۔", "Throw rubbish in a bin.", "کچرا ڈبے میں ڈالیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Choose the action that protects air, water, plants or cleanliness.", "وہ کام چنیں جو ہوا، پانی، پودوں یا صفائی کی حفاظت کرے۔", "Which is good for the environment? Planting a tree.", "ماحول کے لیے کیا اچھا ہے؟ درخت لگانا۔"),
      step("⭐", "Recap", "خلاصہ", "Keep the environment clean and protect living things.", "ماحول صاف رکھیں اور جانداروں کی حفاظت کریں۔", "No litter, save water, plant trees.", "کچرا نہیں، پانی بچائیں، درخت لگائیں۔"),
    ]),
    adm2_jortor: adm("Join and Break Words", "جوڑ / توڑ", [
      step("🔤", "Join letters", "حروف جوڑیں", "Urdu words are made by joining letters. ک + ت + ا + ب makes کتاب. Read from right to left.", "اردو الفاظ حروف جوڑ کر بنتے ہیں۔ ک + ت + ا + ب سے کتاب بنتی ہے۔ دائیں سے بائیں پڑھیں۔", "ا + م = آم", "ا + م = آم"),
      step("✂️", "Break a word", "لفظ توڑیں", "To break a word, say each letter in order. کتاب breaks into ک، ت، ا، ب.", "لفظ توڑنے کے لیے ہر حرف ترتیب سے کہیں۔ کتاب ٹوٹ کر ک، ت، ا، ب بنتی ہے۔", "قلم = ق + ل + م", "قلم = ق + ل + م"),
      step("🧠", "How to answer", "جواب کیسے دیں", "If letters are given, join them. If a word is given, break it into letters. Check the order carefully.", "اگر حروف دیے ہوں تو جوڑیں۔ اگر لفظ دیا ہو تو حروف میں توڑیں۔ ترتیب غور سے چیک کریں۔", "Join ب + ا + غ = باغ", "ب + ا + غ جوڑیں = باغ"),
      step("⭐", "Recap", "خلاصہ", "Join letters to make words. Break words into letters.", "حروف جوڑ کر الفاظ بنائیں۔ الفاظ کو حروف میں توڑیں۔", "Join and break in the right order.", "درست ترتیب میں جوڑیں اور توڑیں۔"),
    ]),
    adm2_jama: adm("Urdu Singular / Plural", "اردو واحد / جمع", [
      step("📚", "One and many in Urdu", "اردو میں ایک اور بہت", "واحد means one. جمع means more than one. کتاب is singular. کتابیں is plural.", "واحد کا مطلب ایک۔ جمع کا مطلب ایک سے زیادہ۔ کتاب واحد ہے۔ کتابیں جمع ہے۔", "لڑکا → لڑکے", "لڑکا → لڑکے"),
      step("🔁", "Common changes", "عام تبدیلیاں", "Many Urdu plurals add یں or ے. Some change more: مسجد → مساجد. Learn the common school words.", "بہت سی اردو جمع میں یں یا ے لگتا ہے۔ کچھ زیادہ بدلتی ہیں: مسجد → مساجد۔ اسکول کے عام الفاظ یاد کریں۔", "پھول can stay پھول, or become پھولوں in some sentences.", "پھول بعض جملوں میں پھول ہی رہتا ہے، یا پھولوں بنتا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "If the question asks جمع, choose the many form. If it asks واحد, choose the one form.", "اگر سوال جمع پوچھے تو بہت والی شکل چنیں۔ اگر واحد پوچھے تو ایک والی شکل چنیں۔", "کتاب کی جمع؟ کتابیں", "کتاب کی جمع؟ کتابیں"),
      step("⭐", "Recap", "خلاصہ", "واحد = one. جمع = many. Learn common Urdu pairs.", "واحد = ایک۔ جمع = بہت۔ عام اردو جوڑیاں یاد کریں۔", "کتاب/کتابیں، لڑکا/لڑکے", "کتاب/کتابیں، لڑکا/لڑکے"),
    ]),
    adm2_urgender: adm("Urdu Masculine / Feminine", "اردو مذکر / مونث", [
      step("👧", "Muzakkar and muannas", "مذکر اور مونث", "Urdu nouns are مذکر or مونث. لڑکا is مذکر. لڑکی is مونث. Verbs and adjectives often change with gender.", "اردو اسم مذکر یا مونث ہوتے ہیں۔ لڑکا مذکر ہے۔ لڑکی مونث ہے۔ فعل اور صفت اکثر جنس کے ساتھ بدلتے ہیں۔", "اچھا لڑکا۔ اچھی لڑکی۔", "اچھا لڑکا۔ اچھی لڑکی۔"),
      step("🔁", "Common pairs", "عام جوڑیاں", "Learn pairs: بیٹا/بیٹی، بھائی/بہن، استاد/استانی، مرغا/مرغی، شیر/شیرنی.", "جوڑیاں سیکھیں: بیٹا/بیٹی، بھائی/بہن، استاد/استانی، مرغا/مرغی، شیر/شیرنی۔", "استاد کی مونث استانی ہے۔", "استاد کی مونث استانی ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Decide the gender of the given word. Choose its pair. Watch the ending: ا often masculine, ی often feminine.", "دیے گئے لفظ کی جنس طے کریں۔ اس کی جوڑی چنیں۔ آخر دیکھیں: ا اکثر مذکر، ی اکثر مونث۔", "مرغا کا مونث؟ مرغی", "مرغا کا مونث؟ مرغی"),
      step("⭐", "Recap", "خلاصہ", "Urdu words have gender. Learn common masculine and feminine pairs.", "اردو الفاظ کی جنس ہوتی ہے۔ عام مذکر مونث جوڑیاں یاد کریں۔", "لڑکا/لڑکی، استاد/استانی", "لڑکا/لڑکی، استاد/استانی"),
    ]),
    adm2_garden: adm("A Garden", "ایک باغ", [
      step("🌳", "Read the garden passage", "باغ کا اقتباس پڑھیں", "The Class 2 Urdu passage is about a garden near a house. It has mango, guava and rose plants. The gardener waters plants in the morning. Children play there in the evening. The air is clean and fragrant.", "جماعت دوم کا اردو اقتباس گھر کے پاس باغ کے بارے میں ہے۔ اس میں آم، امرود اور گلاب کے پودے ہیں۔ مالی صبح پودوں کو پانی دیتا ہے۔ بچے شام کو وہاں کھیلتے ہیں۔ ہوا صاف اور خوشبودار ہے۔", "Who waters the plants? The gardener, in the morning.", "پودوں کو کون پانی دیتا ہے؟ مالی، صبح۔"),
      step("🔎", "How to read for answers", "جواب کے لیے کیسے پڑھیں", "Read the passage twice. Underline names of plants, people and times of day. Answer only from the passage.", "اقتباس دو بار پڑھیں۔ پودوں، لوگوں اور اوقات کے نام نشان زد کریں۔ صرف اقتباس سے جواب دیں۔", "When do children play? In the evening.", "بچے کب کھیلتے ہیں؟ شام کو۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "If the question asks who, where, when or what, find that line in the passage. Do not guess a fact that is not written.", "اگر سوال کون، کہاں، کب یا کیا پوچھے تو اقتباس میں وہ سطر تلاش کریں۔ جو بات لکھی نہ ہو وہ نہ چنیں۔", "The garden air is clean and fragrant.", "باغ کی ہوا صاف اور خوشبودار ہے۔"),
      step("⭐", "Recap", "خلاصہ", "A garden has plants. The gardener waters them. Children play in the evening.", "باغ میں پودے ہیں۔ مالی پانی دیتا ہے۔ بچے شام کو کھیلتے ہیں۔", "Mango, guava, rose, morning, evening.", "آم، امرود، گلاب، صبح، شام۔"),
    ]),
    adm2_intro: adm("My Introduction", "میرا تعارف", [
      step("🧒", "How to introduce yourself", "اپنا تعارف کیسے کرائیں", "A short introduction tells your name, age, class, school and city. Speak clearly and in full sentences.", "مختصر تعارف نام، عمر، جماعت، اسکول اور شہر بتاتا ہے۔ صاف اور مکمل جملوں میں بولیں۔", "My name is Ayesha. I am in Class 2. I live in Sharjah.", "میرا نام عائشہ ہے۔ میں جماعت دوم میں ہوں۔ میں شارجہ میں رہتی ہوں۔"),
      step("👨‍👩‍👧", "Family and likes", "خاندان اور پسند", "You may add your parents' names, a favourite subject and a hobby. Keep the information true and simple.", "آپ والدین کے نام، پسندیدہ مضمون اور مشغلہ بھی بتا سکتے ہیں۔ معلومات سچی اور سادہ رکھیں۔", "I like reading. My favourite game is cricket.", "مجھے پڑھنا پسند ہے۔ میرا پسندیدہ کھیل کرکٹ ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Questions may ask what a good introduction includes, or which sentence belongs in My Introduction.", "سوال پوچھ سکتے ہیں کہ اچھے تعارف میں کیا آتا ہے، یا کون سا جملہ میرے تعارف میں آتا ہے۔", "A name and class belong in an introduction. A random weather fact does not.", "نام اور جماعت تعارف میں آتے ہیں۔ موسم کی بے تعلق بات نہیں۔"),
      step("⭐", "Recap", "خلاصہ", "Introduce name, class, school, city and one true detail.", "نام، جماعت، اسکول، شہر اور ایک سچی بات بتائیں۔", "Name, class, school, city.", "نام، جماعت، اسکول، شہر۔"),
    ]),
    adm2_foods: adm("Fruits and Vegetables", "پھل اور سبزیاں", [
      step("🥭", "Fruits", "پھل", "Fruits are often sweet and grow on plants. Mango, apple, banana, orange and grapes are fruits. Wash them before eating.", "پھل اکثر میٹھے ہوتے اور پودوں پر اگتے ہیں۔ آم، سیب، کیلا، سنگترہ اور انگور پھل ہیں۔ کھانے سے پہلے دھوئیں۔", "آم is mango. کیلا is banana.", "آم mango ہے۔ کیلا banana ہے۔"),
      step("🥕", "Vegetables", "سبزیاں", "Vegetables are healthy foods such as carrot, potato, tomato, onion and spinach. Some are eaten cooked and some in salad.", "سبزیاں صحت مند خوراک ہیں جیسے گاجر، آلو، ٹماٹر، پیاز اور پالک۔ کچھ پکا کر اور کچھ سلاد میں کھائی جاتی ہیں۔", "گاجر is carrot. پالک is spinach.", "گاجر carrot ہے۔ پالک spinach ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Decide fruit or vegetable. Match the Urdu name with the picture or English name.", "طے کریں پھل ہے یا سبزی۔ اردو نام کو تصویر یا انگریزی نام سے ملائیں۔", "امرود is guava, a fruit.", "امرود guava ہے، ایک پھل۔"),
      step("⭐", "Recap", "خلاصہ", "Know common fruit and vegetable names in Urdu and English.", "عام پھل اور سبزیوں کے اردو اور انگریزی نام جانیں۔", "Mango آم, carrot گاجر.", "آم Mango، گاجر carrot۔"),
    ]),
    adm2_count: adm("Number Words 1 to 5", "لفظی گنتی", [
      step("🖐️", "Urdu number words", "اردو گنتی کے الفاظ", "Learn the words: ایک، دو، تین، چار، پانچ. These match 1, 2, 3, 4 and 5.", "الفاظ سیکھیں: ایک، دو، تین، چار، پانچ۔ یہ ۱، ۲، ۳، ۴ اور ۵ کے برابر ہیں۔", "Three fingers = تین.", "تین انگلیاں = تین۔"),
      step("🔢", "Match word and number", "لفظ اور عدد ملائیں", "When you see ۲, say دو. When you hear چار, think 4. Practise both ways.", "جب ۲ دیکھیں تو دو کہیں۔ جب چار سنیں تو ۴ سوچیں۔ دونوں طرف مشق کریں۔", "۵ = پانچ. ۱ = ایک.", "۵ = پانچ۔ ۱ = ایک۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the digit or the word. Choose the matching Urdu word or number.", "ہندسہ یا لفظ پڑھیں۔ ملتا اردو لفظ یا عدد چنیں۔", "What is 4 in Urdu words? چار", "۴ اردو الفاظ میں کیا ہے؟ چار"),
      step("⭐", "Recap", "خلاصہ", "ایک دو تین چار پانچ match 1 to 5.", "ایک دو تین چار پانچ، ۱ سے ۵ کے برابر ہیں۔", "1 ایک, 2 دو, 3 تین, 4 چار, 5 پانچ.", "۱ ایک، ۲ دو، ۳ تین، ۴ چار، ۵ پانچ۔"),
    ]),
    adm_pos: adm("Parts of Speech", "اجزائے کلام", [
      step("🏷️", "What are parts of speech?", "اجزائے کلام کیا ہیں؟", "Words have jobs in a sentence. The main parts of speech in this test are noun, pronoun, verb and adjective.", "جملے میں الفاظ کے کام ہوتے ہیں۔ اس ٹیسٹ کے اہم اجزائے کلام اسم، ضمیر، فعل اور صفت ہیں۔", "In “She writes a neat letter”, she=pronoun, writes=verb, neat=adjective, letter=noun.", "“She writes a neat letter” میں she=ضمیر، writes=فعل، neat=صفت، letter=اسم۔"),
      step("📘", "Noun and pronoun", "اسم اور ضمیر", "A noun names a person, place or thing: school, Ali, Pakistan. A pronoun takes the place of a noun: he, she, they, we, it.", "اسم شخص، جگہ یا چیز کا نام ہے: school, Ali, Pakistan۔ ضمیر اسم کی جگہ آتا ہے: he, she, they, we, it۔", "Ali is a boy. He is a boy. He replaces Ali.", "Ali is a boy. He is a boy. He نے Ali کی جگہ لی۔"),
      step("🏃", "Verb and adjective", "فعل اور صفت", "A verb shows action or state: run, write, is. An adjective describes a noun: brave, red, happy.", "فعل کام یا حالت بتاتا ہے: run, write, is۔ صفت اسم کی وضاحت کرتی ہے: brave, red, happy۔", "The red bag is new. red describes bag.", "The red bag is new. red بیگ کی وضاحت کرتا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Ask: Does the word name, replace a name, show action, or describe? Then choose noun, pronoun, verb or adjective.", "پوچھیں: کیا لفظ نام بتاتا، نام کی جگہ آتا، کام بتاتا، یا وضاحت کرتا ہے؟ پھر اسم، ضمیر، فعل یا صفت چنیں۔", "they = pronoun. write = verb. brave = adjective. school = noun.", "they = ضمیر۔ write = فعل۔ brave = صفت۔ school = اسم۔"),
      step("⭐", "Recap", "خلاصہ", "Noun names. Pronoun replaces. Verb acts. Adjective describes.", "اسم نام بتاتا ہے۔ ضمیر جگہ لیتا ہے۔ فعل کام کرتا ہے۔ صفت وضاحت کرتی ہے۔", "noun, pronoun, verb, adjective.", "اسم، ضمیر، فعل، صفت۔"),
    ]),
    adm_engnum: adm("Singular Plural Gender", "واحد جمع اور جنس", [
      step("🍎", "Singular and plural", "واحد اور جمع", "Singular is one. Plural is more than one. Add -s or -es, or learn irregular plurals: child/children, leaf/leaves, mouse/mice, man/men, city/cities.", "واحد ایک ہے۔ جمع ایک سے زیادہ ہے۔ -s یا -es لگائیں، یا بے قاعدہ جمع یاد کریں: child/children, leaf/leaves, mouse/mice, man/men, city/cities.", "box → boxes. city → cities.", "box → boxes. city → cities."),
      step("👑", "Masculine and feminine", "مذکر اور مونث", "Masculine is male. Feminine is female. Learn pairs: lion/lioness, king/queen, actor/actress, boy/girl, hero/heroine, ox/cow.", "مذکر نر ہے۔ مونث مادہ ہے۔ جوڑیاں یاد کریں: lion/lioness, king/queen, actor/actress, boy/girl, hero/heroine, ox/cow.", "The feminine of hero is heroine.", "hero کی مونث heroine ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read whether the question asks plural or feminine. Do not mix the two. Check irregular spellings.", "پڑھیں سوال جمع پوچھ رہا ہے یا مونث۔ دونوں نہ ملائیں۔ بے قاعدہ ہجے چیک کریں۔", "Plural of mouse is mice, not mouses.", "mouse کی جمع mice ہے، mouses نہیں۔"),
      step("⭐", "Recap", "خلاصہ", "Change number for plural. Change gender for feminine.", "جمع کے لیے تعداد بدلیں۔ مونث کے لیے جنس بدلیں۔", "child/children. king/queen.", "child/children. king/queen."),
    ]),
    adm_verbs: adm("Verb Tenses", "فعل کے زمانے", [
      step("⏳", "Three times", "تین زمانے", "Present tells what happens now or usually. Past tells what already happened. Future tells what will happen. Time words help: now, yesterday, tomorrow.", "حال اب یا عموماً ہونے والی بات بتاتا ہے۔ ماضی ہو چکی بات بتاتا ہے۔ مستقبل ہونے والی بات بتاتا ہے۔ وقت کے الفاظ مدد دیتے ہیں: now, yesterday, tomorrow.", "She reads every day. She read yesterday.", "She reads every day. She read yesterday."),
      step("🔁", "Present simple and continuous", "حال سادہ اور جاری", "Present simple: He goes to school every day. With he/she/it the verb often adds s. Present continuous: They are playing now. Use am/is/are + verb-ing.", "حال سادہ: He goes to school every day۔ he/she/it کے ساتھ فعل میں اکثر s لگتا ہے۔ حال جاری: They are playing now۔ am/is/are + verb-ing استعمال کریں۔", "I am doing my homework now.", "I am doing my homework now."),
      step("⏮️", "Past simple and continuous", "ماضی سادہ اور جاری", "Past simple: Ali wrote a letter yesterday. Many verbs add -ed; some are irregular: go/went, write/wrote. Past continuous: They were watching TV when I arrived. Use was/were + verb-ing.", "ماضی سادہ: Ali wrote a letter yesterday۔ بہت سے افعال میں -ed لگتا ہے؛ کچھ بے قاعدہ ہیں: go/went, write/wrote۔ ماضی جاری: They were watching TV when I arrived۔ was/were + verb-ing استعمال کریں۔", "We played football last Sunday.", "We played football last Sunday."),
      step("🧠", "How to answer", "جواب کیسے دیں", "Find the time word and the subject. Choose the verb form that matches tense and subject.", "وقت کا لفظ اور فاعل تلاش کریں۔ وہ فعل چنیں جو زمانے اور فاعل سے ملے۔", "He ___ to school every day. goes.", "He ___ to school every day. goes."),
      step("⭐", "Recap", "خلاصہ", "Match the verb to time and subject. Watch s, ed, ing and irregular past forms.", "فعل کو وقت اور فاعل سے ملائیں۔ s، ed، ing اور بے قاعدہ ماضی دیکھیں۔", "goes, are playing, wrote, were watching.", "goes, are playing, wrote, were watching."),
    ]),
    adm_para: adm("Paragraph Writing", "پیراگراف لکھنا", [
      step("📝", "What is a paragraph?", "پیراگراف کیا ہے؟", "A paragraph is a group of sentences about one main idea. The first sentence is often the topic sentence. The last sentence often closes the idea.", "پیراگراف ایک اہم خیال کے جملوں کا گروہ ہے۔ پہلا جملہ اکثر موضوعی جملہ ہوتا ہے۔ آخری جملہ اکثر خیال بند کرتا ہے۔", "My school is a happy place. Then give details. End with a closing sentence.", "My school is a happy place. پھر تفصیل دیں۔ اختتامی جملے پر ختم کریں۔"),
      step("1️⃣", "Order and linking", "ترتیب اور جوڑ", "Use order words: first, then, next, finally. Use because for a reason and so/therefore for a result. Keep every sentence on the same topic.", "ترتیب کے الفاظ استعمال کریں: first, then, next, finally۔ وجہ کے لیے because اور نتیجے کے لیے so/therefore۔ ہر جملہ ایک ہی موضوع پر رکھیں۔", "First I wake up. Then I brush. Finally I go to school.", "First I wake up. Then I brush. Finally I go to school."),
      step("🧠", "How to answer", "جواب کیسے دیں", "Choose the sentence that matches the topic. Choose the correct order. Reject sentences that jump to a new idea.", "وہ جملہ چنیں جو موضوع سے ملے۔ درست ترتیب چنیں۔ نئے خیال پر کودنے والے جملے رد کریں۔", "A paragraph on My School should not start with I like mangoes.", "My School کے پیراگراف کا آغاز I like mangoes سے نہیں ہونا چاہیے۔"),
      step("⭐", "Recap", "خلاصہ", "One idea, topic sentence, linking words, closing sentence.", "ایک خیال، موضوعی جملہ، جوڑنے والے الفاظ، اختتامی جملہ۔", "First, then, because, so, finally.", "First, then, because, so, finally."),
    ]),
    adm_comp: adm("Comprehension", "تفہیم", [
      step("📖", "Read the passage first", "پہلے اقتباس پڑھیں", "Comprehension means understanding a passage. Read the title and the whole passage before looking at the questions. The Class 5 passages include a school garden and a library visit.", "تفہیم کا مطلب اقتباس سمجھنا ہے۔ سوال دیکھنے سے پہلے عنوان اور پورا اقتباس پڑھیں۔ جماعت پنجم کے اقتباسات میں اسکول کا باغ اور کتب خانے کی سیر شامل ہیں۔", "In the garden passage, Class 5 children plant seeds every Friday.", "باغ والے اقتباس میں جماعت پنجم کے بچے ہر جمعہ بیج لگاتے ہیں۔"),
      step("🔎", "Find the evidence", "ثبوت تلاش کریں", "Answers must come from the passage. Look for who, what, where, when and why. Do not add facts that the passage does not say.", "جواب اقتباس سے آنے چاہئیں۔ کون، کیا، کہاں، کب اور کیوں تلاش کریں۔ جو بات اقتباس نہ کہے وہ نہ جوڑیں۔", "Ahmed took a science book. Fatima took a story book.", "احمد نے سائنس کی کتاب لی۔ فاطمہ نے کہانیوں کی کتاب لی۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the question. Go back to the passage. Choose the option that the text supports.", "سوال پڑھیں۔ اقتباس پر واپس جائیں۔ وہ آپشن چنیں جسے متن ثابت کرے۔", "Why were the children happy? Because they had worked together.", "بچے کیوں خوش تھے؟ کیونکہ انہوں نے مل کر کام کیا تھا۔"),
      step("⭐", "Recap", "خلاصہ", "Read carefully, find the line, answer from the passage only.", "غور سے پڑھیں، سطر تلاش کریں، صرف اقتباس سے جواب دیں۔", "Who, what, where, when, why.", "کون، کیا، کہاں، کب، کیوں۔"),
    ]),
    adm_numbers: adm("Whole Numbers", "اعداد", [
      step("🔢", "Place value", "مقامی قیمت", "Whole numbers use places: ones, tens, hundreds, thousands, and higher. The place tells the value of each digit.", "مکمل اعداد مقام استعمال کرتے ہیں: اکائی، دہائی، سینکڑہ، ہزار، اور اوپر۔ مقام ہر ہندسے کی قیمت بتاتا ہے۔", "In 4,582 the 5 means 500.", "۴٬۵۸۲ میں ۵ کا مطلب ۵۰۰ ہے۔"),
      step("📖", "Read, write, compare", "پڑھیں، لکھیں، موازنہ", "Read from the left. Compare the highest place first. The number with the greater highest different digit is larger.", "بائیں سے پڑھیں۔ پہلے اونچے مقام کا موازنہ کریں۔ جس عدد کا پہلا مختلف اونچا ہندسہ بڑا ہو وہ بڑا ہے۔", "7,205 > 6,980 because 7 thousands > 6 thousands.", "۷٬۲۰۵ > ۶٬۹۸۰ کیونکہ ۷ ہزار > ۶ ہزار۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Identify the place of the digit, or compare place by place. Choose the value or the larger/smaller number.", "ہندسے کا مقام پہچانیں، یا مقام بہ مقام موازنہ کریں۔ قیمت یا بڑا/چھوٹا عدد چنیں۔", "The value of 8 in 3,814 is 800.", "۳٬۸۱۴ میں ۸ کی قیمت ۸۰۰ ہے۔"),
      step("⭐", "Recap", "خلاصہ", "Place value tells digit worth. Compare from the left.", "مقامی قیمت ہندسے کی اصل قیمت بتاتی ہے۔ بائیں سے موازنہ کریں۔", "Thousands, hundreds, tens, ones.", "ہزار، سینکڑہ، دہائی، اکائی۔"),
    ]),
    adm_ops: adm("Four Operations", "حسابی عمل", [
      step("➕", "Add and subtract", "جمع اور تفریق", "Addition finds a total. Subtraction finds a difference. Line up places and work from the right. Carry or borrow when needed.", "جمع کل نکالتی ہے۔ تفریق فرق نکالتی ہے۔ مقام سیدھ میں رکھیں اور دائیں سے کام کریں۔ ضرورت پر حاصل یا ادھار لیں۔", "Check addition by subtraction.", "جمع کو تفریق سے چیک کریں۔"),
      step("✖️", "Multiply and divide", "ضرب اور تقسیم", "Multiplication joins equal groups. Division shares equally or finds how many groups. Division is the inverse of multiplication.", "ضرب برابر گروہ ملاتی ہے۔ تقسیم برابر بانٹتی یا گروہ گنتی ہے۔ تقسیم ضرب کا الٹ ہے۔", "If 12 × 4 = 48, then 48 ÷ 4 = 12.", "اگر ۱۲ × ۴ = ۴۸ تو ۴۸ ÷ ۴ = ۱۲۔"),
      step("📝", "Choose the operation", "عمل چنیں", "Total or altogether often means add. Left or difference often means subtract. Equal groups often means multiply. Share equally often means divide.", "کل یا ملا کر اکثر جمع بتاتا ہے۔ باقی یا فرق اکثر تفریق بتاتا ہے۔ برابر گروہ اکثر ضرب بتاتے ہیں۔ برابر بانٹنا اکثر تقسیم بتاتا ہے۔", "24 sweets shared among 6 children: 24 ÷ 6 = 4.", "۲۴ ٹافیاں ۶ بچوں میں: ۲۴ ÷ ۶ = ۴۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the story. Choose the operation. Calculate carefully. Check with the inverse operation.", "کہانی پڑھیں۔ عمل چنیں۔ احتیاط سے حساب کریں۔ الٹ عمل سے چیک کریں۔", "Inverse pairs: +/− and ×/÷.", "الٹ جوڑیاں: +/− اور ×/÷۔"),
      step("⭐", "Recap", "خلاصہ", "Know when to add, subtract, multiply or divide, and check your work.", "جانیں کب جمع، تفریق، ضرب یا تقسیم کرنی ہے، اور کام چیک کریں۔", "Four operations solve number stories.", "چار عمل عددی کہانیاں حل کرتے ہیں۔"),
    ]),
    adm_factors: adm("Factors and Multiples", "عاد اور اضعاف", [
      step("🔢", "Factors", "عاد", "A factor divides a number exactly, with no remainder. Factors of 12 are 1, 2, 3, 4, 6 and 12.", "عاد عدد کو بغیر باقی کے پورا تقسیم کرتا ہے۔ ۱۲ کے عاد ۱، ۲، ۳، ۴، ۶ اور ۱۲ ہیں۔", "3 is a factor of 12 because 12 ÷ 3 = 4.", "۳، ۱۲ کا عاد ہے کیونکہ ۱۲ ÷ ۳ = ۴۔"),
      step("✖️", "Multiples", "اضعاف", "A multiple is in the times table of a number. Multiples of 5 include 5, 10, 15, 20, 25.", "اضعاف کسی عدد کے پہاڑے میں آتا ہے۔ ۵ کے اضعاف میں ۵، ۱۰، ۱۵، ۲۰، ۲۵ ہیں۔", "18 is a multiple of 6.", "۱۸، ۶ کا اضعاف ہے۔"),
      step("🔍", "HCF, LCM and primes", "عاد اعظم، ذواضعاف اقل اور مفرد", "HCF is the greatest common factor. LCM is the least common multiple. A prime number has only two factors: 1 and itself. 2, 3, 5, 7 are primes.", "عاد اعظم سب سے بڑا مشترک عاد ہے۔ ذواضعاف اقل سب سے چھوٹا مشترک اضعاف ہے۔ مفرد عدد کے صرف دو عاد ہوتے ہیں: ۱ اور خود۔ ۲، ۳، ۵، ۷ مفرد ہیں۔", "HCF of 8 and 12 is 4. LCM of 4 and 6 is 12.", "۸ اور ۱۲ کا عاد اعظم ۴۔ ۴ اور ۶ کا ذواضعاف اقل ۱۲۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Decide if the question asks factor, multiple, HCF, LCM or prime. List factors or skip-count multiples.", "طے کریں سوال عاد، اضعاف، عاد اعظم، ذواضعاف اقل یا مفرد پوچھ رہا ہے۔ عاد لکھیں یا اضعاف کی چھلانگ گنتی کریں۔", "Is 9 prime? No, because 3 × 3 = 9.", "کیا ۹ مفرد ہے؟ نہیں، کیونکہ ۳ × ۳ = ۹۔"),
      step("⭐", "Recap", "خلاصہ", "Factors divide. Multiples are in the table. HCF greatest common. LCM least common. Prime has two factors.", "عاد تقسیم کرتے ہیں۔ اضعاف پہاڑے میں ہیں۔ عاد اعظم سب سے بڑا مشترک۔ ذواضعاف اقل سب سے چھوٹا مشترک۔ مفرد کے دو عاد۔", "12: factors 1,2,3,4,6,12.", "۱۲: عاد ۱،۲،۳،۴،۶،۱۲۔"),
    ]),
    adm_frac: adm("Fractions", "کسر", [
      step("🍕", "What is a fraction?", "کسر کیا ہے؟", "A fraction shows equal parts of a whole. The denominator is the bottom number: how many equal parts. The numerator is the top number: how many parts we take.", "کسر کسی چیز کے برابر حصے بتاتی ہے۔ مخرج نیچے کا عدد ہے: کتنے برابر حصے۔ شمار کنندہ اوپر کا عدد ہے: کتنے حصے لیے۔", "In 3/4, 4 is the denominator and 3 is the numerator.", "۳/۴ میں ۴ مخرج اور ۳ شمار کنندہ ہے۔"),
      step("⚖️", "Compare and equivalent", "موازنہ اور برابر کسور", "With the same denominator, the larger numerator is greater. 1/2 equals 2/4. 1/2 is greater than 1/4.", "ایک جیسے مخرج میں بڑا شمار کنندہ بڑی کسر ہے۔ ۱/۲، ۲/۴ کے برابر ہے۔ ۱/۲، ۱/۴ سے بڑی ہے۔", "3/5 > 2/5.", "۳/۵ > ۲/۵۔"),
      step("➕", "Add and subtract", "جمع اور تفریق", "If denominators are the same, add or subtract the numerators. If they are different, make them the same first. 1/2 + 1/4 = 2/4 + 1/4 = 3/4.", "اگر مخرج ایک ہوں تو شمار کنندہ جمع یا تفریق کریں۔ اگر مختلف ہوں تو پہلے برابر کریں۔ ۱/۲ + ۱/۴ = ۲/۴ + ۱/۴ = ۳/۴۔", "1/5 + 2/5 = 3/5.", "۱/۵ + ۲/۵ = ۳/۵۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read numerator and denominator. Compare, add or subtract as asked. Simplify if the question wants a simpler form.", "شمار کنندہ اور مخرج پڑھیں۔ جیسا پوچھا جائے موازنہ، جمع یا تفریق کریں۔ اگر سوال سادہ شکل چاہے تو مختصر کریں۔", "2/4 = 1/2.", "۲/۴ = ۱/۲۔"),
      step("⭐", "Recap", "خلاصہ", "Numerator over denominator. Same denominator: work with numerators. Unlike: make denominators equal.", "شمار کنندہ اوپر، مخرج نیچے۔ ایک مخرج: شمار کنندہ پر کام۔ مختلف: مخرج برابر کریں۔", "3/4 means 3 parts out of 4.", "۳/۴ کا مطلب ۴ میں سے ۳ حصے۔"),
    ]),
    adm_measure: adm("Measurements", "پیمائش", [
      step("📏", "Length, mass, capacity", "لمبائی، کمیت، گنجائش", "Length uses millimetres, centimetres, metres and kilometres. Mass uses grams and kilograms. Capacity uses millilitres and litres.", "لمبائی ملی میٹر، سینٹی میٹر، میٹر اور کلومیٹر میں۔ کمیت گرام اور کلوگرام میں۔ گنجائش ملی لیٹر اور لیٹر میں۔", "A classroom door is about 2 metres high.", "جماعت کا دروازہ تقریباً ۲ میٹر اونچا ہوتا ہے۔"),
      step("🔁", "Convert units", "اکائیاں بدلیں", "1 cm = 10 mm. 1 m = 100 cm. 1 km = 1000 m. 1 kg = 1000 g. 1 litre = 1000 ml.", "۱ سینٹی میٹر = ۱۰ ملی میٹر۔ ۱ میٹر = ۱۰۰ سینٹی میٹر۔ ۱ کلومیٹر = ۱۰۰۰ میٹر۔ ۱ کلو = ۱۰۰۰ گرام۔ ۱ لیٹر = ۱۰۰۰ ملی لیٹر۔", "3 m = 300 cm. 2 kg = 2000 g.", "۳ میٹر = ۳۰۰ سینٹی میٹر۔ ۲ کلو = ۲۰۰۰ گرام۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Choose the correct unit first. Then convert if the question asks for another unit.", "پہلے درست اکائی چنیں۔ پھر اگر سوال دوسری اکائی مانگے تو تبدیل کریں۔", "Milk is measured in litres, not kilometres.", "دودھ لیٹر میں ناپا جاتا ہے، کلومیٹر میں نہیں۔"),
      step("⭐", "Recap", "خلاصہ", "Know the unit and the conversion facts.", "اکائی اور تبدیلی کی حقیقیں جانیں۔", "100 cm = 1 m. 1000 g = 1 kg. 1000 ml = 1 l.", "۱۰۰ سینٹی میٹر = ۱ میٹر۔ ۱۰۰۰ گرام = ۱ کلو۔ ۱۰۰۰ ملی لیٹر = ۱ لیٹر۔"),
    ]),
    adm_area: adm("Perimeter and Area", "احاطہ اور رقبہ", [
      step("📐", "Perimeter", "احاطہ", "Perimeter is the distance around a shape. Add all sides. Perimeter of a rectangle = 2 × (length + width). Perimeter of a square = 4 × side.", "احاطہ شکل کے گرد فاصلہ ہے۔ سب ضلعیں جمع کریں۔ مستطیل کا احاطہ = ۲ × (لمبائی + چوڑائی)۔ مربع کا احاطہ = ۴ × ضلع۔", "A rectangle 6 cm by 4 cm has perimeter 2 × (6+4) = 20 cm.", "۶ سینٹی میٹر × ۴ سینٹی میٹر مستطیل کا احاطہ ۲ × (۶+۴) = ۲۰ سینٹی میٹر۔"),
      step("🟦", "Area", "رقبہ", "Area is the space inside a shape. Area of a rectangle = length × width. Area of a square = side × side.", "رقبہ شکل کے اندر کی جگہ ہے۔ مستطیل کا رقبہ = لمبائی × چوڑائی۔ مربع کا رقبہ = ضلع × ضلع۔", "A square of side 5 cm has area 25 cm².", "۵ سینٹی میٹر ضلع والے مربع کا رقبہ ۲۵ مربع سینٹی میٹر۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read whether the question asks around or inside. Around = perimeter. Inside = area. Use the matching formula.", "پڑھیں سوال گرد پوچھ رہا ہے یا اندر۔ گرد = احاطہ۔ اندر = رقبہ۔ ملتا فارمولا استعمال کریں۔", "Fence around a garden: perimeter. Tiles on a floor: area.", "باغ کے گرد باڑ: احاطہ۔ فرش پر ٹائلیں: رقبہ۔"),
      step("⭐", "Recap", "خلاصہ", "Perimeter goes around. Area covers inside.", "احاطہ گرد جاتا ہے۔ رقبہ اندر ڈھانپتا ہے۔", "Rectangle: P=2(l+w), A=l×w.", "مستطیل: احاطہ=۲(ل+چ)، رقبہ=ل×چ۔"),
    ]),
    adm_geo: adm("Lines and Angles", "خطوط اور زاویے", [
      step("📏", "Lines", "خطوط", "A line is straight and goes on forever. A line segment has two endpoints. Parallel lines never meet. Perpendicular lines meet at a right angle.", "خط سیدھا ہوتا اور آگے بڑھتا رہتا ہے۔ قطعہ خط کے دو سرے ہوتے ہیں۔ متوازی خطوط کبھی نہیں ملتے۔ عمودی خطوط قائمہ زاویے پر ملتے ہیں۔", "Railway tracks look parallel.", "ریل کی پٹریاں متوازی نظر آتی ہیں۔"),
      step("📐", "Angles", "زاویے", "An angle is formed when two rays meet. A right angle is 90°. An acute angle is less than 90°. An obtuse angle is more than 90° and less than 180°.", "زاویہ دو شعاعوں کے ملنے سے بنتا ہے۔ قائمہ زاویہ ۹۰ درجے کا ہے۔ حادہ زاویہ ۹۰ سے کم ہے۔ منفرجہ زاویہ ۹۰ سے زیادہ اور ۱۸۰ سے کم ہے۔", "The corner of a book is a right angle.", "کتاب کا کونا قائمہ زاویہ ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Look at the size of the angle or the way lines meet. Choose right, acute, obtuse, parallel or perpendicular.", "زاویے کا سائز یا خطوط کے ملنے کا طریقہ دیکھیں۔ قائمہ، حادہ، منفرجہ، متوازی یا عمودی چنیں۔", "Less than 90° = acute.", "۹۰ سے کم = حادہ۔"),
      step("⭐", "Recap", "خلاصہ", "Know line types and angle types, especially 90°.", "خطوط اور زاویوں کی اقسام جانیں، خاص طور پر ۹۰ درجے۔", "Right 90°. Acute <. Obtuse >.", "قائمہ ۹۰۔ حادہ کم۔ منفرجہ زیادہ۔"),
    ]),
    adm_data: adm("Data Handling", "اعداد و شمار", [
      step("📊", "What is data?", "اعداد و شمار کیا ہیں؟", "Data is information we collect, such as favourite fruits or study hours. We can show data in a table, bar graph, line graph or pie chart.", "اعداد و شمار وہ معلومات ہیں جو ہم جمع کرتے ہیں، جیسے پسندیدہ پھل یا پڑھائی کے گھنٹے۔ انہیں جدول، بار گراف، لائن گراف یا پائی چارٹ میں دکھا سکتے ہیں۔", "A bar graph uses bars of different heights.", "بار گراف مختلف اونچائی کی سلاخیں استعمال کرتا ہے۔"),
      step("📈", "Read a graph", "گراف پڑھیں", "Read the title, the labels and the scale. A taller bar means a larger number. A line graph shows change over time. A pie chart shows parts of a whole.", "عنوان، لیبل اور پیمانہ پڑھیں۔ اونچی سلاخ بڑا عدد بتاتی ہے۔ لائن گراف وقت کے ساتھ تبدیلی دکھاتا ہے۔ پائی چارٹ کل کے حصے دکھاتا ہے۔", "If mango bar is 8 and apple bar is 5, mango is more.", "اگر آم کی سلاخ ۸ اور سیب کی ۵ ہو تو آم زیادہ ہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Find the named item on the graph. Read its value. Compare if the question asks more, less or total.", "گراف پر نام والی چیز تلاش کریں۔ اس کی قیمت پڑھیں۔ اگر سوال زیادہ، کم یا کل پوچھے تو موازنہ کریں۔", "Total = add the values.", "کل = قیمتیں جمع کریں۔"),
      step("⭐", "Recap", "خلاصہ", "Read title, labels and scale. Compare bars, lines or pie parts.", "عنوان، لیبل اور پیمانہ پڑھیں۔ سلاخوں، لکیروں یا پائی حصوں کا موازنہ کریں۔", "Bar, line, pie, table.", "بار، لائن، پائی، جدول۔"),
    ]),
    adm_life: adm("Life Science", "حیاتی سائنس", [
      step("🫀", "Living systems", "جاندار نظام", "Living things need food, water, air and a suitable habitat. Plants make food in leaves. Animals get food from plants or other animals. The human body has organs with special jobs.", "جانداروں کو خوراک، پانی، ہوا اور مناسب مسکن چاہیے۔ پودے پتوں میں کھانا بناتے ہیں۔ جانور پودوں یا دوسرے جانوروں سے خوراک لیتے ہیں۔ انسانی جسم میں خاص کام والے اعضا ہیں۔", "The heart pumps blood. Lungs help us breathe.", "دل خون پمپ کرتا ہے۔ پھیپھڑے سانس میں مدد کرتے ہیں۔"),
      step("🌱", "Life processes", "حیاتی عمل", "Living things grow, respire, need energy and reproduce. A food chain shows who eats whom. Producers are plants. Consumers are animals.", "جاندار بڑھتے، سانس لیتے، توانائی چاہتے اور نسل بڑھاتے ہیں۔ غذائی زنجیر دکھاتی ہے کون کسے کھاتا ہے۔ پیدا کنندہ پودے ہیں۔ صارف جانور ہیں۔", "Grass → goat → lion is a food chain.", "گھاس → بکری → شیر ایک غذائی زنجیر ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Identify the living process, organ or food-chain role. Choose the science fact.", "حیاتی عمل، عضو یا غذائی زنجیر کا کردار پہچانیں۔ سائنسی حقیقت چنیں۔", "Which organ pumps blood? Heart.", "کون سا عضو خون پمپ کرتا ہے؟ دل۔"),
      step("⭐", "Recap", "خلاصہ", "Living things have needs, organs and places in food chains.", "جانداروں کی ضرورتیں، اعضا اور غذائی زنجیر میں جگہ ہوتی ہے۔", "Food, water, air, habitat, organs.", "خوراک، پانی، ہوا، مسکن، اعضا۔"),
    ]),
    adm_phys: adm("Physical Science", "طبعی سائنس", [
      step("⚡", "Force, energy and materials", "قوت، توانائی اور مادے", "A force is a push or pull. Energy can be light, heat, sound or electrical. Materials can be conductors or insulators.", "قوت دھکا یا کھینچ ہے۔ توانائی روشنی، حرارت، آواز یا برقی ہو سکتی ہے۔ مادے موصل یا حاجز ہو سکتے ہیں۔", "Copper conducts electricity. Rubber is an insulator.", "تانبا بجلی گزارتا ہے۔ ربڑ حاجز ہے۔"),
      step("💡", "Light and sound", "روشنی اور آواز", "Light travels in straight lines. A shadow forms when light is blocked. Sound is made by vibration and needs a medium to travel.", "روشنی سیدھی لکیروں میں سفر کرتی ہے۔ روشنی رکنے سے سایہ بنتا ہے۔ آواز تھرتھراہٹ سے بنتی ہے اور سفر کے لیے واسطہ چاہتی ہے۔", "We cannot hear sound in empty space with no air.", "بغیر ہوا کی خالی جگہ میں آواز نہیں سن سکتے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Decide if the question is about force, light, sound, heat or electricity. Choose the matching property.", "طے کریں سوال قوت، روشنی، آواز، حرارت یا بجلی کے بارے میں ہے۔ ملتی خصوصیت چنیں۔", "What makes sound? Vibration.", "آواز کیا بناتی ہے؟ تھرتھراہٹ۔"),
      step("⭐", "Recap", "خلاصہ", "Forces, light, sound and electricity follow clear rules.", "قوت، روشنی، آواز اور بجلی واضح اصولوں پر چلتی ہیں۔", "Push/pull, straight light, vibration, conductor.", "دھکا/کھینچ، سیدھی روشنی، تھرتھراہٹ، موصل۔"),
    ]),
    adm_earth: adm("Earth and Space", "زمین اور خلا", [
      step("🌍", "Earth in space", "خلا میں زمین", "Earth is a planet that orbits the Sun. The Moon orbits Earth. Day and night happen because Earth rotates. A year is the time Earth takes to orbit the Sun.", "زمین ایک سیارہ ہے جو سورج کے گرد گھومتا ہے۔ چاند زمین کے گرد گھومتا ہے۔ دن رات زمین کی گردش سے ہوتے ہیں۔ سال وہ وقت ہے جو زمین سورج کے گرد ایک چکر میں لیتی ہے۔", "Eight planets orbit the Sun.", "سورج کے گرد آٹھ سیارے گھومتے ہیں۔"),
      step("🌋", "Earth's features", "زمین کی خصوصیات", "Earth has land, water and air. Rocks, soil, mountains, rivers and oceans are Earth features. Weather happens in the atmosphere.", "زمین پر خشکی، پانی اور ہوا ہے۔ چٹانیں، مٹی، پہاڑ، دریا اور سمندر زمین کی خصوصیات ہیں۔ موسم فضا میں ہوتا ہے۔", "Most of Earth's surface is covered with water.", "زمین کی زیادہ سطح پانی سے ڈھکی ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Remember rotation, revolution, the Moon, planets and Earth's features. Choose the matching fact.", "گردش، چکر، چاند، سیارے اور زمین کی خصوصیات یاد رکھیں۔ ملتی حقیقت چنیں۔", "What causes day and night? Earth's rotation.", "دن رات کس وجہ سے ہوتے ہیں؟ زمین کی گردش۔"),
      step("⭐", "Recap", "خلاصہ", "Earth rotates and revolves. The Moon reflects sunlight. Earth has land, water and air.", "زمین گھومتی اور چکر لگاتی ہے۔ چاند سورج کی روشنی منعکس کرتا ہے۔ زمین پر خشکی، پانی اور ہوا ہے۔", "Rotation = day/night. Revolution = year.", "گردش = دن/رات۔ چکر = سال۔"),
    ]),
    adm_env: adm("Environment", "ماحول", [
      step("🌳", "Ecosystem and care", "ماحولی نظام اور خیال", "An environment includes living and non-living things that depend on one another. Pollution harms air, water and soil. People can protect the environment.", "ماحول میں جاندار اور بے جان چیزیں ایک دوسرے پر منحصر ہیں۔ آلودگی ہوا، پانی اور مٹی کو نقصان دیتی ہے۔ لوگ ماحول کی حفاظت کر سکتے ہیں۔", "Smoke and litter are forms of pollution.", "دھواں اور کچرا آلودگی کی شکلیں ہیں۔"),
      step("♻️", "Reduce, reuse, plant", "کم کریں، دوبارہ استعمال، لگائیں", "Reduce waste, reuse materials, recycle, save water and plant trees. Clean water and clean air are essential for life.", "فضلہ کم کریں، چیزیں دوبارہ استعمال کریں، ری سائیکل کریں، پانی بچائیں اور درخت لگائیں۔ صاف پانی اور صاف ہوا زندگی کے لیے ضروری ہیں۔", "A tree gives oxygen and shade.", "درخت آکسیجن اور سایہ دیتا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Choose the action or fact that protects the environment or explains pollution.", "وہ کام یا حقیقت چنیں جو ماحول بچائے یا آلودگی سمجھائے۔", "Which helps the environment? Planting trees.", "ماحول کی مدد کیا کرتی ہے؟ درخت لگانا۔"),
      step("⭐", "Recap", "خلاصہ", "Protect air, water, soil, plants and animals.", "ہوا، پانی، مٹی، پودوں اور جانوروں کی حفاظت کریں۔", "Reduce waste, save water, plant trees.", "فضلہ کم کریں، پانی بچائیں، درخت لگائیں۔"),
    ]),
    adm_mutazad: adm("Words and Antonyms", "الفاظ / متضاد", [
      step("🔄", "What is an antonym?", "متضاد کیا ہے؟", "متضاد are words with opposite meanings. علم/جہالت، امیر/غریب، سچ/جھوٹ، دن/رات are antonym pairs.", "متضاد الٹ معنی والے الفاظ ہیں۔ علم/جہالت، امیر/غریب، سچ/جھوٹ، دن/رات متضاد جوڑیاں ہیں۔", "سچ کا متضاد جھوٹ ہے۔", "سچ کا متضاد جھوٹ ہے۔"),
      step("📖", "How to find the opposite", "الٹ کیسے تلاش کریں", "Read the given word. Think of the reverse meaning. Check that the option is truly opposite, not just different.", "دیا گیا لفظ پڑھیں۔ الٹا معنی سوچیں۔ چیک کریں کہ آپشن واقعی الٹ ہے، صرف مختلف نہیں۔", "دن کا متضاد رات ہے، صبح نہیں۔", "دن کا متضاد رات ہے، صبح نہیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Choose the word whose meaning is the reverse of the given word.", "وہ لفظ چنیں جس کا معنی دیے گئے لفظ کا الٹ ہو۔", "امیر کا متضاد غریب۔", "امیر کا متضاد غریب۔"),
      step("⭐", "Recap", "خلاصہ", "Antonyms have opposite meanings. Learn common Urdu pairs.", "متضاد کے معنی الٹے ہوتے ہیں۔ عام اردو جوڑیاں یاد کریں۔", "علم/جہالت، سچ/جھوٹ، دن/رات۔", "علم/جہالت، سچ/جھوٹ، دن/رات۔"),
    ]),
    adm_jama: adm("Urdu Singular / Plural", "اردو واحد / جمع", [
      step("📚", "واحد and جمع", "واحد اور جمع", "واحد means one. جمع means more than one. Class 5 Urdu asks common school plurals and some irregular forms.", "واحد کا مطلب ایک۔ جمع کا مطلب ایک سے زیادہ۔ جماعت پنجم اردو عام اسکول جمع اور کچھ بے قاعدہ شکلیں پوچھتی ہے۔", "کتاب → کتابیں. لڑکا → لڑکے. مسجد → مساجد.", "کتاب → کتابیں. لڑکا → لڑکے. مسجد → مساجد."),
      step("🔁", "Watch the change", "تبدیلی دیکھیں", "Some words add یں. Some change ا to ے. Some Arabic-style plurals change more. Read the whole word.", "کچھ الفاظ میں یں لگتا ہے۔ کچھ میں ا، ے بنتا ہے۔ کچھ عربی طرز کی جمع زیادہ بدلتی ہے۔ پورا لفظ پڑھیں۔", "استاد can become اساتذہ.", "استاد اساتذہ بن سکتا ہے۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "If asked جمع, choose the many form. If asked واحد, choose the one form.", "اگر جمع پوچھا جائے تو بہت والی شکل چنیں۔ اگر واحد پوچھا جائے تو ایک والی شکل چنیں۔", "مساجد is plural of مسجد.", "مساجد مسجد کی جمع ہے۔"),
      step("⭐", "Recap", "خلاصہ", "Know common Urdu singular and plural pairs.", "عام اردو واحد جمع جوڑیاں جانیں۔", "کتاب/کتابیں، مسجد/مساجد۔", "کتاب/کتابیں، مسجد/مساجد۔"),
    ]),
    adm_gender: adm("Urdu Masculine / Feminine", "اردو مذکر / مونث", [
      step("👦", "Gender in Urdu", "اردو میں جنس", "Urdu nouns are مذکر or مونث. The verb and adjective often agree: اچھا لڑکا، اچھی لڑکی۔", "اردو اسم مذکر یا مونث ہوتے ہیں۔ فعل اور صفت اکثر مطابقت رکھتے ہیں: اچھا لڑکا، اچھی لڑکی۔", "استاد / استانی. مرغا / مرغی.", "استاد / استانی. مرغا / مرغی."),
      step("🔁", "Common pairs", "عام جوڑیاں", "Learn school pairs and endings. Many masculine words end with ا and feminine with ی, but not all.", "اسکول کی جوڑیاں اور آخر یاد کریں۔ بہت سے مذکر الفاظ ا پر اور مونث ی پر ختم ہوتے ہیں، مگر سب نہیں۔", "بیٹا / بیٹی. شیر / شیرنی.", "بیٹا / بیٹی. شیر / شیرنی."),
      step("🧠", "How to answer", "جواب کیسے دیں", "Find the gender of the given word and choose its pair. Check agreement if a sentence is given.", "دیے گئے لفظ کی جنس تلاش کریں اور اس کی جوڑی چنیں۔ اگر جملہ دیا ہو تو مطابقت چیک کریں۔", "لڑکی کے ساتھ اچھی آتا ہے، اچھا نہیں۔", "لڑکی کے ساتھ اچھی آتا ہے، اچھا نہیں۔"),
      step("⭐", "Recap", "خلاصہ", "Urdu gender changes some word forms. Learn pairs and agreement.", "اردو جنس کچھ لفظی شکلیں بدلتی ہے۔ جوڑیاں اور مطابقت یاد کریں۔", "مذکر / مونث pairs.", "مذکر / مونث جوڑیاں۔"),
    ]),
    adm_jumlay: adm("Words and Sentences", "الفاظ / جملے", [
      step("✍️", "Word and sentence", "لفظ اور جملہ", "A word has meaning. A sentence is a group of words with a complete meaning. In Urdu a sentence often ends with ۔ and a question with ؟.", "لفظ کا معنی ہوتا ہے۔ جملہ مکمل مطلب والے الفاظ کا گروہ ہے۔ اردو میں جملہ اکثر ۔ پر اور سوال ؟ پر ختم ہوتا ہے۔", "احمد خط لکھتا ہے۔ This is a complete sentence.", "احمد خط لکھتا ہے۔ یہ مکمل جملہ ہے۔"),
      step("🧩", "Parts of an Urdu sentence", "اردو جملے کے حصے", "فاعل is the doer. فعل is the action. مفعول is the object. In احمد خط لکھتا ہے, احمد is فاعل, خط is مفعول, لکھتا ہے is فعل.", "فاعل کام کرنے والا ہے۔ فعل کام ہے۔ مفعول وہ چیز ہے جس پر کام ہو۔ احمد خط لکھتا ہے میں احمد فاعل، خط مفعول، لکھتا ہے فعل ہے۔", "Find the doer first, then the verb.", "پہلے فاعل تلاش کریں، پھر فعل۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Decide if the item is a complete sentence, a question, or a part such as فاعل or فعل.", "طے کریں چیز مکمل جملہ ہے، سوال ہے، یا فاعل یا فعل جیسا حصہ۔", "A complete sentence has a full meaning.", "مکمل جملے کا پورا مطلب ہوتا ہے۔"),
      step("⭐", "Recap", "خلاصہ", "Words join to make sentences. Know فاعل, فعل and مفعول.", "الفاظ مل کر جملے بناتے ہیں۔ فاعل، فعل اور مفعول جانیں۔", "Sentence ends with ۔ Question ends with ؟", "جملہ ۔ پر ختم۔ سوال ؟ پر ختم۔"),
    ]),
    adm_essay: adm("Essay Writing", "مضمون", [
      step("🇵🇰", "What is an essay?", "مضمون کیا ہے؟", "An essay is a longer piece of writing on one topic. It usually has an introduction, a middle with details, and a conclusion.", "مضمون ایک موضوع پر لمبی تحریر ہے۔ اس میں عام طور پر تمہید، تفصیل والا درمیان، اور اختتام ہوتا ہے۔", "A school essay on میرا وطن starts by naming Pakistan, then gives details, then ends with love for the country.", "میرا وطن پر اسکول مضمون پاکستان کا نام لے کر شروع ہوتا ہے، پھر تفصیل دیتا ہے، پھر ملک سے محبت پر ختم ہوتا ہے۔"),
      step("🧱", "Plan before writing", "لکھنے سے پہلے منصوبہ", "Choose the topic. Write 3 or 4 main points. Put them in order. Use linking words. Keep spelling and punctuation careful.", "موضوع چنیں۔ ۳ یا ۴ اہم نکات لکھیں۔ انہیں ترتیب دیں۔ جوڑنے والے الفاظ استعمال کریں۔ ہجے اور رموز اوقاف کا خیال رکھیں۔", "Introduction → details → conclusion.", "تمہید → تفصیل → اختتام۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Questions may ask what an essay needs, which part comes first, or which sentence fits the topic.", "سوال پوچھ سکتے ہیں مضمون کو کیا چاہیے، کون سا حصہ پہلے آتا ہے، یا کون سا جملہ موضوع سے ملتا ہے۔", "The introduction comes first. A conclusion comes last.", "تمہید پہلے آتی ہے۔ اختتام آخر میں آتا ہے۔"),
      step("⭐", "Recap", "خلاصہ", "One topic, introduction, details, conclusion, careful language.", "ایک موضوع، تمہید، تفصیل، اختتام، محتاط زبان۔", "Plan, write, check.", "منصوبہ، لکھیں، چیک کریں۔"),
    ]),
    adm_story: adm("The Punishment of Greed", "لالچ کی سزا", [
      step("📜", "Read the story", "کہانی پڑھیں", "Hamid lived in a village and was greedy. He took extra food from a friend's lunch. The teacher advised him. Later he found a purse in the market and did not return it. Then his own bag was lost and nobody returned it.", "حامد ایک گاؤں میں رہتا تھا اور لالچی تھا۔ اس نے دوست کے ٹفن سے زیادہ کھانا لے لیا۔ استاد نے سمجھایا۔ بعد میں بازار میں بٹوا ملا اور اس نے واپس نہیں کیا۔ پھر اس کا اپنا بستہ کھو گیا اور کسی نے واپس نہیں کیا۔", "Hamid understood that greed is a bad habit.", "حامد کو سمجھ آئی کہ لالچ بری عادت ہے۔"),
      step("💡", "The lesson", "سبق", "Hamid returned the purse and said sorry. After that he became honest. The story teaches that greed harms us and honesty is better.", "حامد نے بٹوا لوٹایا اور معافی مانگی۔ اس کے بعد وہ ایماندار بن گیا۔ کہانی سکھاتی ہے کہ لالچ نقصان دیتا ہے اور ایمانداری بہتر ہے۔", "Moral: do not be greedy; be honest.", "سبق: لالچ نہ کریں؛ ایماندار بنیں۔"),
      step("🧠", "How to answer", "جواب کیسے دیں", "Read the story events in order. Answer who, what, why and the moral only from the story.", "کہانی کے واقعات ترتیب سے پڑھیں۔ کون، کیا، کیوں اور سبق صرف کہانی سے بتائیں۔", "What did Hamid return? The purse.", "حامد نے کیا لوٹایا؟ بٹوا۔"),
      step("⭐", "Recap", "خلاصہ", "Greed led to loss. Honesty and apology corrected the mistake.", "لالچ سے نقصان ہوا۔ ایمانداری اور معافی نے غلطی درست کی۔", "Greedy → sorry → honest.", "لالچی → معافی → ایماندار۔"),
    ]),
  };

  function earlyOrDefault(game, classIdx) {
    if (classIdx <= 2 && EARLY[game.id]) return EARLY[game.id];
    const cards = window.NanheLessons ? window.NanheLessons.forGame(game, classIdx) : [];
    return expandCards(game, classIdx, cards);
  }

  window.NanheTeach = {
    sessionFor(game, classIdx) {
      if (!game) return session("Lesson", "سبق", []);
      if (ADMISSION[game.id]) return ADMISSION[game.id];
      if (window.NanheCatalog && window.NanheCatalog.has(game.id)) {
        const pack = window.NanheCatalog.lesson(game.id);
        if (pack && pack.steps && pack.steps.length) return pack;
      }
      return earlyOrDefault(game, classIdx);
    },
  };
})();
