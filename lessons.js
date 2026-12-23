(() => {
  const CLASS_NAMES = ["Playgroup", "Nursery", "KG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5"];

  function card(emoji, titleEn, titleUr, bodyEn, bodyUr) {
    return { emoji, titleEn, titleUr, bodyEn, bodyUr };
  }

  const BY_CLASS = {
    math: {
      3: [
        card("➕", "Class 1 addition", "جماعت اول جمع", "In Class 1 we add numbers up to 99. First add the ones, then the tens. Example: 27 + 15 = 42.", "جماعت اول میں ۹۹ تک جمع سیکھتے ہیں۔ پہلے اکائیاں، پھر دہائیاں جمع کریں۔ مثال: ۲۷ + ۱۵ = ۴۲۔"),
        card("🔟", "Tens and ones", "دہائی اور اکائی", "In 48, 4 is in the tens place and 8 is in the ones place. 48 = 4 tens + 8 ones.", "۴۸ میں ۴ دہائی اور ۸ اکائی ہیں۔ ۴۸ = ۴ دہائیاں + ۸ اکائیاں۔"),
        card("📝", "Word problems", "کہانی والے سوال", "Read the story, find the numbers, then add. If Sara has 16 stickers and gets 7 more, she has 23.", "کہانی پڑھیں، عدد نکالیں، پھر جمع کریں۔ اگر سارہ کے پاس ۱۶ اسٹیکر ہوں اور ۷ اور ملیں تو کل ۲۳ ہوں گے۔"),
      ],
      4: [
        card("➕", "Class 2 addition", "جماعت دوم جمع", "Class 2 adds 2-digit and 3-digit numbers, sometimes with carrying. Example: 68 + 47 = 115.", "جماعت دوم میں دو اور تین ہندسوں کی جمع ہوتی ہے، کبھی حاصل کے ساتھ۔ مثال: ۶۸ + ۴۷ = ۱۱۵۔"),
        card("📦", "Hundreds", "سینکڑے", "A 3-digit number has hundreds, tens and ones. 356 = 3 hundreds + 5 tens + 6 ones.", "تین ہندسوں کے عدد میں سینکڑہ، دہائی اور اکائی ہوتی ہے۔ ۳۵۶ = ۳ سینکڑے + ۵ دہائیاں + ۶ اکائیاں۔"),
      ],
      5: [
        card("➕", "Class 3 addition", "جماعت سوم جمع", "Class 3 adds numbers up to 10,000. Line up ones, tens, hundreds and thousands.", "جماعت سوم میں ۱۰٬۰۰۰ تک جمع ہوتی ہے۔ اکائی، دہائی، سینکڑہ اور ہزار سیدھ میں رکھیں۔"),
        card("📏", "Estimate first", "پہلے اندازہ", "Round numbers to estimate. 498 + 203 is about 500 + 200 = 700.", "اندازے کے لیے اعداد کو گول کریں۔ ۴۹۸ + ۲۰۳ تقریباً ۵۰۰ + ۲۰۰ = ۷۰۰ ہے۔"),
      ],
      6: [
        card("➕", "Class 4 addition", "جماعت چہارم جمع", "Class 4 adds numbers up to 5 digits and solves real-life stories.", "جماعت چہارم میں ۵ ہندسوں تک جمع اور روزمرہ کہانیاں حل ہوتی ہیں۔"),
        card("🏫", "Check your answer", "جواب چیک کریں", "After adding, subtract one number from the sum. If you get the other number, the answer is correct.", "جمع کے بعد مجموعے میں سے ایک عدد تفریق کریں۔ اگر دوسرا عدد آئے تو جواب درست ہے۔"),
      ],
      7: [
        card("➕", "Class 5 addition", "جماعت پنجم جمع", "Class 5 adds numbers up to 1,000,000 and solves multi-step stories.", "جماعت پنجم میں ۱۰ لاکھ تک جمع اور کئی مرحلوں والی کہانیاں حل ہوتی ہیں۔"),
        card("📚", "Place value to millions", "لاکھ تک مقامی قیمت", "In 4,582,190 the digit 5 is in the hundred-thousands place, so its value is 500,000.", "۴٬۵۸۲٬۱۹۰ میں ۵ لاکھ کے مقام پر ہے، اس لیے اس کی قیمت ۵۰۰٬۰۰۰ ہے۔"),
      ],
    },
    subtract: {
      3: [
        card("➖", "Class 1 subtraction", "جماعت اول تفریق", "Subtract ones first, then tens. If the ones digit is smaller, borrow 1 ten. Example: 42 − 17 = 25.", "پہلے اکائیاں، پھر دہائیاں تفریق کریں۔ اگر اکائی چھوٹی ہو تو ایک دہائی ادھار لیں۔ مثال: ۴۲ − ۱۷ = ۲۵۔"),
      ],
      4: [
        card("➖", "Class 2 subtraction", "جماعت دوم تفریق", "Class 2 subtracts 2-digit and 3-digit numbers with borrowing. Example: 305 − 148 = 157.", "جماعت دوم میں ادھار کے ساتھ دو اور تین ہندسوں کی تفریق ہوتی ہے۔ مثال: ۳۰۵ − ۱۴۸ = ۱۵۷۔"),
      ],
      5: [
        card("➖", "Class 3 subtraction", "جماعت سوم تفریق", "Subtract numbers up to 10,000. Always subtract from right to left.", "۱۰٬۰۰۰ تک تفریق کریں۔ ہمیشہ دائیں سے بائیں تفریق کریں۔"),
      ],
      6: [
        card("➖", "Class 4 subtraction", "جماعت چہارم تفریق", "Class 4 subtracts up to 5-digit numbers and solves money and measurement stories.", "جماعت چہارم ۵ ہندسوں تک تفریق اور رقم و پیمائش کی کہانیاں حل کرتی ہے۔"),
      ],
      7: [
        card("➖", "Class 5 subtraction", "جماعت پنجم تفریق", "Class 5 subtracts up to 6-digit numbers. Check by adding the difference to the smaller number.", "جماعت پنجم ۶ ہندسوں تک تفریق کرتی ہے۔ فرق کو چھوٹے عدد میں جمع کر کے جواب چیک کریں۔"),
      ],
    },
    place: {
      4: [
        card("🔟", "Place value to 999", "۹۹۹ تک مقامی قیمت", "In 472, 4 means 400, 7 means 70 and 2 means 2. Place value tells the worth of a digit.", "۴۷۲ میں ۴ کا مطلب ۴۰۰، ۷ کا ۷۰ اور ۲ کا ۲ ہے۔ مقامی قیمت ہندسے کی اصل قیمت بتاتی ہے۔"),
      ],
      5: [
        card("💯", "Place value to 10,000", "۱۰٬۰۰۰ تک مقامی قیمت", "A 4-digit number has thousands, hundreds, tens and ones. In 5,308 the 3 means 300.", "چار ہندسوں کے عدد میں ہزار، سینکڑہ، دہائی اور اکائی ہوتی ہے۔ ۵٬۳۰۸ میں ۳ کا مطلب ۳۰۰ ہے۔"),
      ],
      6: [
        card("🏫", "Place value to 100,000", "۱۰۰٬۰۰۰ تک مقامی قیمت", "Class 4 reads and writes numbers up to one hundred thousand and finds the value of each digit.", "جماعت چہارم ایک لاکھ تک عدد پڑھتی لکھتی ہے اور ہر ہندسے کی قیمت نکالتی ہے۔"),
      ],
      7: [
        card("🇵🇰", "Place value to 1,000,000", "۱۰ لاکھ تک مقامی قیمت", "Class 5 works with numbers up to one million. 1 million = 10 hundred thousands.", "جماعت پنجم دس لاکھ تک اعداد پر کام کرتی ہے۔ ۱۰ لاکھ = ۱۰ سو ہزار۔"),
      ],
    },
    multiply: {
      4: [
        card("✖️", "Tables 2 to 10", "۲ سے ۱۰ کے پہاڑے", "Multiplication is repeated addition. 4 × 3 means 4 + 4 + 4 = 12. Learn tables up to 10.", "ضرب بار بار جمع ہے۔ ۴ × ۳ کا مطلب ۴ + ۴ + ۴ = ۱۲ ہے۔ ۱۰ تک پہاڑے یاد کریں۔"),
      ],
      5: [
        card("✖️", "2-digit by 1-digit", "دو ہندسوں کو ایک ہندسے سے ضرب", "Multiply ones first, then tens. 23 × 4 = 92.", "پہلے اکائی، پھر دہائی ضرب کریں۔ ۲۳ × ۴ = ۹۲۔"),
      ],
      6: [
        card("✖️", "Up to 4-digit by 2-digit", "چار ہندسوں کو دو ہندسوں سے ضرب", "Class 4 multiplies larger numbers and solves real-life problems.", "جماعت چہارم بڑے اعداد ضرب کرتی اور روزمرہ سوال حل کرتی ہے۔"),
      ],
      7: [
        card("✖️", "Multiply by 10, 100, 1000", "۱۰، ۱۰۰، ۱۰۰۰ سے ضرب", "To multiply by 10, 100 or 1000, add that many zeros if the number is a whole number. 36 × 100 = 3600.", "۱۰، ۱۰۰ یا ۱۰۰۰ سے ضرب پر اتنے صفر لگتے ہیں۔ ۳۶ × ۱۰۰ = ۳۶۰۰۔"),
      ],
    },
    divide: {
      5: [
        card("➗", "Division as sharing", "تقسیم یعنی بانٹنا", "Division shares equally. 12 ÷ 3 = 4 because 12 shared among 3 gives 4 each. Division is the inverse of multiplication.", "تقسیم برابر بانٹنا ہے۔ ۱۲ ÷ ۳ = ۴ کیونکہ ۱۲ کو ۳ میں بانٹیں تو ہر ایک کو ۴ ملتے ہیں۔ تقسیم ضرب کا الٹ ہے۔"),
      ],
      6: [
        card("➗", "4-digit by 1 or 2 digits", "چار ہندسوں کو تقسیم", "Class 4 divides larger numbers. Check: quotient × divisor = dividend.", "جماعت چہارم بڑے اعداد تقسیم کرتی ہے۔ چیک: حاصل قسمت × مقسوم علیہ = مقسوم۔"),
      ],
      7: [
        card("➗", "Divide by 10, 100, 1000", "۱۰، ۱۰۰، ۱۰۰۰ پر تقسیم", "When dividing a whole number by 10, 100 or 1000, the digits shift and zeros can be removed. 4500 ÷ 100 = 45.", "۱۰، ۱۰۰ یا ۱۰۰۰ پر تقسیم سے ہندسے کھسکتے ہیں۔ ۴۵۰۰ ÷ ۱۰۰ = ۴۵۔"),
      ],
    },
    fractions: {
      5: [
        card("🍕", "What is a fraction?", "کسر کیا ہے؟", "A fraction shows equal parts of a whole. In 3/4, 4 is the denominator and 3 is the numerator.", "کسر کسی چیز کے برابر حصے بتاتی ہے۔ ۳/۴ میں ۴ مخرج اور ۳ شمار کنندہ ہے۔"),
        card("⚖️", "Compare fractions", "کسروں کا موازنہ", "With the same denominator, the larger numerator is greater. 3/5 > 2/5. 1/2 is greater than 1/4.", "ایک جیسے مخرج میں بڑا شمار کنندہ بڑی کسر ہوتا ہے۔ ۳/۵ > ۲/۵۔ ۱/۲، ۱/۴ سے بڑی ہے۔"),
      ],
      6: [
        card("➕", "Add like fractions", "ہم مخرج کسور جمع", "If denominators are the same, add the numerators. 1/5 + 2/5 = 3/5.", "اگر مخرج ایک ہوں تو شمار کنندہ جمع کریں۔ ۱/۵ + ۲/۵ = ۳/۵۔"),
      ],
      7: [
        card("➕", "Unlike fractions", "مختلف مخرج", "Make denominators the same, then add or subtract. 1/2 + 1/4 = 2/4 + 1/4 = 3/4.", "پہلے مخرج برابر کریں، پھر جمع یا تفریق کریں۔ ۱/۲ + ۱/۴ = ۲/۴ + ۱/۴ = ۳/۴۔"),
      ],
    },
    decimals: {
      6: [
        card("🔢", "Tenths and hundredths", "دسواں اور سوواں", "The first digit after the decimal point is tenths. 0.5 means 5 tenths, which is one half.", "اعشاریہ کے بعد پہلا ہندسہ دسواں ہوتا ہے۔ ۰.۵ کا مطلب ۵ دسویں، یعنی آدھا۔"),
      ],
      7: [
        card("🔢", "Compare and multiply decimals", "اعشاریہ کا موازنہ اور ضرب", "Compare tenths first, then hundredths. Multiplying by 10 moves the point one place right. 2.5 × 10 = 25.", "پہلے دسویں، پھر سوویں کا موازنہ کریں۔ ۱۰ سے ضرب پر نقطہ ایک جگہ دائیں جاتا ہے۔ ۲.۵ × ۱۰ = ۲۵۔"),
      ],
    },
    percent: {
      7: [
        card("%", "Percent means out of 100", "فیصد یعنی سو میں سے", "25% means 25 out of 100, which is 1/4. 50% is one half. 10% of a number is found by dividing by 10.", "۲۵٪ کا مطلب سو میں سے ۲۵، یعنی ۱/۴۔ ۵۰٪ آدھا ہے۔ کسی عدد کا ۱۰٪ اسے ۱۰ پر تقسیم کر کے نکلتا ہے۔"),
        card("💵", "Percent in daily life", "روزمرہ فیصد", "A 10% discount on 400 rupees is 40 rupees. The sale price is 360 rupees.", "۴۰۰ روپے پر ۱۰٪ رعایت ۴۰ روپے ہے۔ فروخت قیمت ۳۶۰ روپے ہے۔"),
      ],
    },
    factors: {
      7: [
        card("🔢", "Factors and multiples", "عاد اور اضعاف", "Factors divide a number exactly. Multiples are in the times table. Factors of 12 include 1, 2, 3, 4, 6 and 12.", "عاد عدد کو پورا تقسیم کرتے ہیں۔ اضعاف پہاڑے میں آتے ہیں۔ ۱۲ کے عاد ۱، ۲، ۳، ۴، ۶ اور ۱۲ ہیں۔"),
        card("🔢", "HCF, LCM and primes", "عاد اعظم، ذواضعاف اقل اور مفرد", "HCF is the greatest common factor. LCM is the least common multiple. A prime number has only two factors: 1 and itself.", "عاد اعظم سب سے بڑا مشترک عاد ہے۔ ذواضعاف اقل سب سے چھوٹا مشترک اضعاف ہے۔ مفرد عدد کے صرف دو عاد ہوتے ہیں: ۱ اور خود عدد۔"),
      ],
    },
    science: {
      6: [
        card("🍃", "Living things", "جاندار", "Class 4 science studies plants, animals, food and the human body. Plants make food in leaves by photosynthesis.", "جماعت چہارم سائنس پودے، جانور، خوراک اور انسانی جسم پڑھاتی ہے۔ پودے پتوں میں ضیائی تالیف سے کھانا بناتے ہیں۔"),
        card("💡", "Force and light", "قوت اور روشنی", "A force can move or stop an object. A shadow forms when light is blocked. Magnets attract iron.", "قوت چیز کو حرکت دے یا روک سکتی ہے۔ روشنی رکنے سے سایہ بنتا ہے۔ مقناطیس لوہے کو کھینچتا ہے۔"),
      ],
      7: [
        card("🔔", "Light, sound and electricity", "روشنی، آواز اور بجلی", "Light travels in straight lines. Sound is made by vibration. Copper is a good conductor; rubber is an insulator.", "روشنی سیدھی لکیروں میں سفر کرتی ہے۔ آواز تھرتھراہٹ سے بنتی ہے۔ تانبا موصل ہے؛ ربڑ حاجز ہے۔"),
        card("🌍", "Earth and environment", "زمین اور ماحول", "Earth is part of the solar system. We keep the environment clean by reducing waste and planting trees.", "زمین نظام شمسی کا حصہ ہے۔ کچرا کم کر کے اور درخت لگا کر ماحول صاف رکھتے ہیں۔"),
      ],
    },
    social: {
      6: [
        card("🗺️", "Pakistan's map", "پاکستان کا نقشہ", "Pakistan has four provinces: Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan. The capital is Islamabad. North is usually at the top of a map.", "پاکستان کے چار صوبے ہیں: پنجاب، سندھ، خیبر پختونخوا اور بلوچستان۔ دارالحکومت اسلام آباد ہے۔ نقشے پر شمال عام طور پر اوپر ہوتا ہے۔"),
      ],
      7: [
        card("🇵🇰", "History and citizenship", "تاریخ اور شہریت", "Pakistan became independent on 14 August 1947. The Pakistan Resolution was passed on 23 March 1940. Urdu is the national language.", "پاکستان ۱۴ اگست ۱۹۴۷ کو آزاد ہوا۔ قرار داد پاکستان ۲۳ مارچ ۱۹۴۰ کو منظور ہوئی۔ اردو قومی زبان ہے۔"),
        card("🌏", "Neighbours and rights", "ہمسایہ اور حقوق", "India is to the east, Iran and Afghanistan to the west, China to the north. Citizens have rights and duties.", "مشرق میں بھارت، مغرب میں ایران اور افغانستان، شمال میں چین ہے۔ شہریوں کے حقوق اور فرائض ہوتے ہیں۔"),
      ],
    },
    islam: {
      3: [
        card("☝️", "Iman", "ایمان", "Class 1 Islamiat teaches that Allah is One, the Holy Quran is our book, and Prophet Muhammad ﷺ is the last Prophet.", "جماعت اول اسلامیات سکھاتی ہے کہ اللہ ایک ہے، قرآن مجید ہماری کتاب ہے، اور حضرت محمد ﷺ آخری نبی ہیں۔"),
        card("🕌", "Pillars and manners", "ارکان اور آداب", "Islam has five pillars. We say Bismillah before eating, Assalamu Alaikum when we meet, and we respect parents.", "اسلام کے پانچ ارکان ہیں۔ کھانے سے پہلے بسم اللہ، ملاقات پر السلام علیکم، اور والدین کا ادب کرتے ہیں۔"),
      ],
      4: [
        card("💧", "Ibadat", "عبادت", "Salah is prayed five times a day. We make wudu before salah and face the Qibla.", "نماز دن میں پانچ وقت پڑھی جاتی ہے۔ نماز سے پہلے وضو کرتے اور قبلہ رخ ہوتے ہیں۔"),
      ],
      5: [
        card("🌙", "Seerah", "سیرت", "The Prophet ﷺ was born in Makkah and migrated to Madinah. Zakat is a pillar of Islam for those who have nisab.", "نبی ﷺ مکہ میں پیدا ہوئے اور مدینہ ہجرت کی۔ زکوٰۃ صاحب نصاب پر اسلام کا رکن ہے۔"),
      ],
      6: [
        card("⛰️", "Quran and Ramadan", "قرآن اور رمضان", "The first revelation came in Cave Hira. Fasting in Ramadan is the fourth pillar of Islam.", "پہلی وحی غار حرا میں نازل ہوئی۔ رمضان کا روزہ اسلام کا چوتھا رکن ہے۔"),
      ],
      7: [
        card("🕋", "Hajj and Hadith", "حج اور حدیث", "Hajj is performed in Dhul Hijjah. Hadith is the saying or action of Prophet Muhammad ﷺ.", "حج ذوالحجہ میں ادا ہوتا ہے۔ حدیث حضرت محمد ﷺ کا قول یا عمل ہے۔"),
      ],
    },
    pakistan: {
      3: [
        card("🇵🇰", "My country", "میرا ملک", "Our country is the Islamic Republic of Pakistan. It was formed on 14 August 1947. The flag is green with a white crescent and star.", "ہمارا ملک اسلامی جمہوریہ پاکستان ہے۔ یہ ۱۴ اگست ۱۹۴۷ کو بنا۔ جھنڈا سبز ہے جس پر سفید ہلال اور ستارہ ہے۔"),
      ],
      4: [
        card("🗺️", "Map and symbols", "نقشہ اور علامات", "Pakistan has four provinces. The capital is Islamabad. The national animal is the markhor and the national fruit is the mango.", "پاکستان کے چار صوبے ہیں۔ دارالحکومت اسلام آباد ہے۔ قومی جانور مارخور اور قومی پھل آم ہے۔"),
      ],
      5: [
        card("🌟", "Founders", "بانی", "Quaid-e-Azam Muhammad Ali Jinnah founded Pakistan. Allama Iqbal is the national poet. Fatima Jinnah helped in the Pakistan Movement.", "قائد اعظم محمد علی جناح نے پاکستان بنایا۔ علامہ اقبال قومی شاعر ہیں۔ فاطمہ جناح نے تحریک پاکستان میں مدد کی۔"),
      ],
      6: [
        card("🏙️", "Provinces", "صوبے", "Lahore is the capital of Punjab, Karachi of Sindh, Peshawar of Khyber Pakhtunkhwa and Quetta of Balochistan. The Arabian Sea is to the south.", "لاہور پنجاب، کراچی سندھ، پشاور خیبر پختونخوا اور کوئٹہ بلوچستان کا دارالحکومت ہے۔ جنوب میں بحیرہ عرب ہے۔"),
      ],
      7: [
        card("📜", "History", "تاریخ", "The Pakistan Resolution was passed in Lahore on 23 March 1940. The River Indus is the longest river in Pakistan.", "قرار داد پاکستان ۲۳ مارچ ۱۹۴۰ کو لاہور میں منظور ہوئی۔ دریائے سندھ پاکستان کا سب سے لمبا دریا ہے۔"),
      ],
    },
  };

  const DEFAULTS = {
    colors: [
      card("🎨", "Primary colours", "بنیادی رنگ", "Red, yellow and blue are primary colours. Red + yellow = orange. Blue + yellow = green. Red + blue = purple.", "سرخ، پیلا اور نیلا بنیادی رنگ ہیں۔ سرخ + پیلا = نارنجی۔ نیلا + پیلا = سبز۔ سرخ + نیلا = جامنی۔"),
    ],
    shapes: [
      card("⭐", "2D and 3D shapes", "دو جہتی اور تین جہتی شکلیں", "A triangle has 3 sides. A square has 4 equal sides. A circle has no corners. A cube has 6 faces. A sphere is like a ball.", "مثلث کی ۳ ضلعیں ہیں۔ مربع کی ۴ برابر ضلعیں ہیں۔ دائرے کے کونے نہیں۔ مکعب کے ۶ چہرے ہیں۔ کرہ گیند جیسا ہوتا ہے۔"),
    ],
    animals: [
      card("🐐", "Animal groups", "جانوروں کے گروہ", "Mammals feed milk to their young. Birds have feathers. Fish live in water. Herbivores eat plants. Carnivores eat meat.", "ممالیہ بچوں کو دودھ پلاتے ہیں۔ پرندوں کے پر ہوتے ہیں۔ مچھلی پانی میں رہتی ہے۔ سبزی خور پودے کھاتے ہیں۔ گوشت خور گوشت کھاتے ہیں۔"),
    ],
    fruits: [
      card("🥭", "Fruits and seeds", "پھل اور بیج", "Fruits protect seeds. Mango is Pakistan's national fruit. Citrus fruits such as oranges are rich in vitamin C.", "پھل بیجوں کی حفاظت کرتے ہیں۔ آم پاکستان کا قومی پھل ہے۔ سنگترے جیسے پھلوں میں وٹامن سی زیادہ ہوتا ہے۔"),
    ],
    veggies: [
      card("🥕", "Vegetables", "سبزیاں", "Carrots are roots. Spinach is eaten for its leaves. Potato is a stem that stores food. Wash vegetables before eating.", "گاجر جڑ ہے۔ پالک پتوں کے لیے کھائی جاتی ہے۔ آلو تنا ہے جو خوراک جمع کرتا ہے۔ کھانے سے پہلے سبزیاں دھوئیں۔"),
    ],
    body: [
      card("👀", "Sense organs and body systems", "حواس اور نظام جسم", "Eyes see, ears hear, the nose smells. Bones support the body. Lungs help us breathe. The heart pumps blood.", "آنکھیں دیکھتی، کان سنتے، ناک سونگھتی ہے۔ ہڈیاں جسم کو سہارا دیتی ہیں۔ پھیپھڑے سانس میں مدد کرتے ہیں۔ دل خون پمپ کرتا ہے۔"),
    ],
    weather: [
      card("⛅", "Weather", "موسم", "Clouds are tiny water drops. Wind is moving air. A thermometer measures temperature. We use an umbrella in rain.", "بادل پانی کے ننھے قطرے ہیں۔ ہوا چلتی ہوئی ہوا ہے۔ تھرمامیٹر درجہ حرارت ناپتا ہے۔ بارش میں چھتری استعمال کرتے ہیں۔"),
    ],
    family: [
      card("👨‍👩‍👧", "Family relations", "خاندانی رشتے", "Nani is mother's mother. Dada is father's father. Khala is mother's sister. Families live with care and respect.", "نانی امی کی امی ہیں۔ دادا ابو کے ابو ہیں۔ خالہ امی کی بہن ہیں۔ خاندان خیال اور احترام سے رہتا ہے۔"),
    ],
    habits: [
      card("🪥", "Healthy habits", "صحت مند عادتیں", "Wash hands before eating and after the toilet. Brush teeth twice a day. Sleep early. Eat a balanced meal.", "کھانے سے پہلے اور بیت الخلا کے بعد ہاتھ دھوئیں۔ دن میں دو بار دانت صاف کریں۔ جلدی سوئیں۔ متوازن کھانا کھائیں۔"),
    ],
    feelings: [
      card("😊", "Feelings", "جذبات", "Feelings can change. We can feel happy, sad, angry or scared. Kindness means helping others. We should not hurt people when we are angry.", "جذبات بدل سکتے ہیں۔ ہم خوش، اداس، غصے یا ڈرے ہوئے ہو سکتے ہیں۔ مہربانی دوسروں کی مدد ہے۔ غصے میں کسی کو تکلیف نہیں دینی چاہیے۔"),
    ],
    clothes: [
      card("👕", "Clothes and seasons", "کپڑے اور موسم", "Cotton clothes keep us cool in summer. Woollen clothes keep us warm in winter. A raincoat protects us from rain.", "سوتی کپڑے گرمی میں ٹھنڈا رکھتے ہیں۔ اونی کپڑے سردی میں گرم رکھتے ہیں۔ برساتی بارش سے بچاتی ہے۔"),
    ],
    opposites: [
      card("🔄", "Opposites", "متضاد", "Opposites are words with reverse meanings: increase/decrease, victory/defeat, expand/contract, scarce/abundant.", "متضاد الٹ معنی والے الفاظ ہیں: اضافہ/کمی، فتح/شکست، پھیلاؤ/سکڑاؤ، نایاب/وافر۔"),
    ],
    match: [
      card("🃏", "Match the pairs", "جوڑی ملائیں", "Turn two cards. If they match, keep them. If they do not match, remember their places and try again.", "دو کارڈ پلٹیں۔ اگر جوڑی ملے تو رکھ لیں۔ اگر نہ ملے تو جگہ یاد رکھیں اور دوبارہ کوشش کریں۔"),
    ],
    vehicles: [
      card("🚌", "Transport", "سواریاں", "Trains run on rails. Aeroplanes fly in the air. Tractors work on farms. Public transport reduces traffic.", "ریل پٹری پر چلتی ہے۔ ہوائی جہاز ہوا میں اڑتا ہے۔ ٹریکٹر کھیت میں کام کرتا ہے۔ عوامی سواری ٹریفک کم کرتی ہے۔"),
    ],
    helpers: [
      card("👩‍⚕️", "Community helpers", "مددگار", "Teachers teach, farmers grow food, doctors treat the sick, and police keep people safe. Every occupation deserves respect.", "استاد پڑھاتے، کسان خوراک اگاتے، ڈاکٹر علاج کرتے، اور پولیس حفاظت کرتی ہے۔ ہر پیشے کا احترام ضروری ہے۔"),
    ],
    meals: [
      card("🍽️", "Meals and nutrients", "کھانا اور غذائی اجزا", "Breakfast is the first meal. Milk and eggs give protein. Rice and roti give energy. A balanced diet keeps us healthy.", "ناشتہ دن کا پہلا کھانا ہے۔ دودھ اور انڈے پروٹین دیتے ہیں۔ چاول اور روٹی توانائی دیتے ہیں۔ متوازن غذا صحت رکھتی ہے۔"),
    ],
    abc: [
      card("🔤", "English alphabet", "انگریزی حروف", "English has 26 letters. A, E, I, O and U are vowels. The other letters are consonants. Words can be put in alphabetical order.", "انگریزی میں ۲۶ حروف ہیں۔ A, E, I, O, U حروف علت ہیں۔ باقی حروف صحیح ہیں۔ الفاظ حروف تہجی کی ترتیب میں رکھے جا سکتے ہیں۔"),
    ],
    urdu: [
      card("ا", "Urdu letters", "اردو حروف", "Urdu has 38 letters and is written from right to left. The first letter of آم is ا. A sentence ends with ۔", "اردو میں ۳۸ حروف ہیں اور یہ دائیں سے بائیں لکھی جاتی ہے۔ آم کا پہلا حرف ا ہے۔ جملہ ۔ پر ختم ہوتا ہے۔"),
    ],
    words: [
      card("📖", "Everyday words", "روزمرہ الفاظ", "Learn useful Urdu and English words: mango/آم, book/کتاب, water/پانی, teacher/استاد, freedom/آزادی.", "مفید اردو اور انگریزی الفاظ سیکھیں: آم، کتاب، پانی، استاد، آزادی۔"),
    ],
    days: [
      card("📅", "Days of the week", "ہفتے کے دن", "There are 7 days. After Friday comes Saturday. A year has about 52 weeks. Practise before, after and two days later.", "ہفتے میں ۷ دن ہیں۔ جمعہ کے بعد ہفتہ آتا ہے۔ سال میں تقریباً ۵۲ ہفتے ہوتے ہیں۔ پہلے، بعد اور دو دن بعد کی مشق کریں۔"),
    ],
    months: [
      card("🗓️", "Months of the year", "سال کے مہینے", "A year has 12 months. February has 28 days, or 29 in a leap year. Independence Day is in August.", "سال میں ۱۲ مہینے ہیں۔ فروری میں ۲۸ دن، لیپ سال میں ۲۹ دن ہوتے ہیں۔ یوم آزادی اگست میں آتا ہے۔"),
    ],
    seasons: [
      card("🍂", "Seasons", "موسم", "Pakistan has summer, winter, spring and autumn. Summer is hottest. Monsoon rain often comes in summer. Seasons change because Earth is tilted as it orbits the Sun.", "پاکستان میں گرمی، سردی، بہار اور خزاں ہوتی ہیں۔ گرمی سب سے گرم موسم ہے۔ مون سون اکثر گرمی میں بارش لاتا ہے۔ موسم زمین کے جھکاؤ اور سورج کے گرد چکر سے بدلتے ہیں۔"),
    ],
    daytime: [
      card("🌅", "Day and night", "دن اور رات", "A day has 24 hours. The Sun rises in the morning. Day and night happen because Earth spins on its axis.", "ایک دن میں ۲۴ گھنٹے ہوتے ہیں۔ سورج صبح نکلتا ہے۔ دن رات اس لیے ہوتے ہیں کہ زمین اپنے محور پر گھومتی ہے۔"),
    ],
    count: [
      card("🔢", "Number order", "اعداد کی ترتیب", "Practise the number just before and just after a given number. Class 1 uses numbers to 99, Class 2 to 999, and higher classes use larger numbers.", "کسی عدد سے پہلے اور بعد والا عدد مشق کریں۔ جماعت اول ۹۹ تک، جماعت دوم ۹۹۹ تک، اور اوپر کی جماعتیں بڑے اعداد استعمال کرتی ہیں۔"),
    ],
    moreless: [
      card("⚖️", "Comparing numbers", "اعداد کا موازنہ", "Compare digits from the left. The number with the greater highest place is larger. 472 is greater than 427.", "بائیں سے ہندسوں کا موازنہ کریں۔ جس عدد کا اونچا مقام بڑا ہو وہ بڑا ہوتا ہے۔ ۴۷۲، ۴۲۷ سے بڑا ہے۔"),
    ],
    clock: [
      card("🕒", "Telling time", "وقت بتانا", "The short hand shows hours. The long hand shows minutes. Half past 3 is 3:30. Later classes add minutes to a given time.", "چھوٹی سوئی گھنٹے بتاتی ہے۔ لمبی سوئی منٹ بتاتی ہے۔ ساڑھے تین ۳:۳۰ ہے۔ اوپر کی جماعتیں دیے گئے وقت میں منٹ جمع کرتی ہیں۔"),
    ],
    urdunum: [
      card("۱۲۳", "Urdu digits", "اردو ہندسے", "Urdu digits are ۰۱۲۳۴۵۶۷۸۹. Class work uses larger numbers, so match the full Urdu number, not only 1 to 10.", "اردو ہندسے ۰۱۲۳۴۵۶۷۸۹ ہیں۔ جماعتی کام میں بڑے اعداد آتے ہیں، اس لیے صرف ۱ سے ۱۰ نہیں بلکہ پورا عدد ملائیں۔"),
    ],
    hijri: [
      card("🌙", "Islamic months", "اسلامی مہینے", "The Islamic year starts with Muharram. Ramadan is the month of fasting. Eid-ul-Fitr is in Shawwal. Hajj is in Dhul Hijjah.", "اسلامی سال محرم سے شروع ہوتا ہے۔ رمضان روزوں کا مہینہ ہے۔ عید الفطر شوال میں آتی ہے۔ حج ذوالحجہ میں ہوتا ہے۔"),
    ],
    nouns: [
      card("🏷️", "Nouns", "اسماء", "A noun names a person, place or thing. A proper noun is a special name and starts with a capital letter, such as Pakistan.", "اسم شخص، جگہ یا چیز کا نام ہوتا ہے۔ خاص اسم مخصوص نام ہوتا ہے اور بڑے حرف سے شروع ہوتا ہے، جیسے Pakistan۔"),
    ],
    verbs: [
      card("🏃", "Verbs", "افعال", "A verb shows an action or state: run, write, is. The verb must agree with the subject: She goes to school.", "فعل کام یا حالت بتاتا ہے: run, write, is۔ فعل فاعل کے مطابق ہونا چاہیے: She goes to school۔"),
    ],
    plural: [
      card("🍎", "Singular and plural", "واحد جمع", "Add -s or -es to many nouns. Some plurals are irregular: child/children, leaf/leaves, mouse/mice, sheep/sheep.", "بہت سے اسموں میں -s یا -es لگتا ہے۔ کچھ جمع بے قاعدہ ہیں: child/children, leaf/leaves, mouse/mice, sheep/sheep۔"),
    ],
    gender: [
      card("👦", "Urdu gender", "اردو تذکیر و تانیث", "Urdu nouns are masculine or feminine. لڑکا is masculine and لڑکی is feminine. استاد becomes استانی.", "اردو اسم مذکر یا مونث ہوتے ہیں۔ لڑکا مذکر اور لڑکی مونث ہے۔ استاد کی مونث استانی ہے۔"),
    ],
    jama: [
      card("📚", "Urdu plurals", "اردو واحد جمع", "کتاب becomes کتابیں. لڑکا becomes لڑکے. Some plurals change more: مسجد becomes مساجد.", "کتاب کی جمع کتابیں ہے۔ لڑکا کی جمع لڑکے ہے۔ کچھ جمع زیادہ بدلتی ہیں: مسجد کی جمع مساجد۔"),
    ],
    living: [
      card("🌱", "Living and non-living", "جاندار اور بے جان", "Living things grow, need food, water and air, and can reproduce. Stones, chairs and bottles are non-living.", "جاندار بڑھتے ہیں، خوراک، پانی اور ہوا چاہتے ہیں، اور نسل بڑھا سکتے ہیں۔ پتھر، کرسی اور بوتل بے جان ہیں۔"),
    ],
    plants: [
      card("🌿", "Parts of a plant", "پودے کے حصے", "Roots take water from the soil. The stem carries water. Leaves make food. Seeds grow into new plants.", "جڑیں مٹی سے پانی لیتی ہیں۔ تنا پانی لے جاتا ہے۔ پتے کھانا بناتے ہیں۔ بیج نئے پودے بنتے ہیں۔"),
    ],
    safety: [
      card("🚦", "Safety rules", "حفاظتی اصول", "Stop at a red light. Cross at a zebra crossing. In a fire, leave calmly and tell an adult. Do not touch broken electric wires.", "سرخ بتی پر رکیں۔ زیبرا کراسنگ سے سڑک پار کریں۔ آگ لگے تو آرام سے نکلیں اور بڑے کو بتائیں۔ ٹوٹی بجلی کی تار نہ چھوئیں۔"),
    ],
    money: [
      card("💵", "Money", "روپے پیسے", "Pakistan's currency is the rupee. 1 rupee = 100 paisa. To find change, subtract the price from the money paid.", "پاکستان کی کرنسی روپیہ ہے۔ ۱ روپیہ = ۱۰۰ پیسے۔ بقایا نکالنے کے لیے قیمت کو دی گئی رقم سے تفریق کریں۔"),
    ],
    articles: [
      card("🅰️", "A, an and the", "A, an اور the", "Use a before a consonant sound and an before a vowel sound. Use the for a special or already known noun.", "حرف صحیح کی آواز سے پہلے a اور حرف علت کی آواز سے پہلے an لگائیں۔ خاص یا معلوم اسم سے پہلے the لگائیں۔"),
    ],
    pronouns: [
      card("👤", "Pronouns", "ضمائر", "Pronouns replace nouns: he, she, it, they, we. Mine shows belonging. Sara and I becomes we.", "ضمائر اسم کی جگہ آتے ہیں: he, she, it, they, we۔ mine ملکیت بتاتا ہے۔ Sara and I کی جگہ we آتا ہے۔"),
    ],
    evenodd: [
      card("2️⃣", "Even and odd", "جفت اور طاق", "Even numbers end with 0, 2, 4, 6 or 8. Odd numbers end with 1, 3, 5, 7 or 9. Even numbers can be shared into two equal groups.", "جفت عدد ۰، ۲، ۴، ۶ یا ۸ پر ختم ہوتا ہے۔ طاق عدد ۱، ۳، ۵، ۷ یا ۹ پر ختم ہوتا ہے۔ جفت عدد دو برابر گروہوں میں بٹ سکتا ہے۔"),
    ],
    measure: [
      card("📏", "Measurement", "پیمائش", "Length is measured in metres and centimetres. Mass is measured in kilograms. Capacity is measured in litres. 1 m = 100 cm. 1 kg = 1000 g. 1 km = 1000 m.", "لمبائی میٹر اور سینٹی میٹر میں ناپی جاتی ہے۔ کمیت کلوگرام میں۔ گنجائش لیٹر میں۔ ۱ میٹر = ۱۰۰ سینٹی میٹر۔ ۱ کلو = ۱۰۰۰ گرام۔ ۱ کلومیٹر = ۱۰۰۰ میٹر۔"),
    ],
    health: [
      card("🥗", "Health", "صحت", "A healthy body needs a balanced diet, clean water, exercise and rest. Vaccines help prevent some diseases.", "صحت مند جسم کو متوازن غذا، صاف پانی، ورزش اور آرام چاہیے۔ ویکسین کچھ بیماریوں سے بچاتی ہیں۔"),
    ],
    adjectives: [
      card("✨", "Adjectives", "صفات", "An adjective describes a noun: a brave girl. Comparative: tall → taller. Superlative: good → best.", "صفت اسم کی وضاحت کرتی ہے: a brave girl۔ تقابلی: tall → taller۔ اعلیٰ: good → best۔"),
    ],
    tenses: [
      card("⏳", "Tenses", "زمانے", "Present tells what happens now or usually. Past tells what already happened. Future tells what will happen. Time words such as yesterday help you choose the tense.", "حال اب یا عموماً ہونے والی بات بتاتا ہے۔ ماضی ہو چکی بات بتاتا ہے۔ مستقبل ہونے والی بات بتاتا ہے۔ yesterday جیسے الفاظ زمانہ چننے میں مدد دیتے ہیں۔"),
    ],
    urduverbs: [
      card("✍️", "Ism, fail and sifat", "اسم، فعل اور صفت", "اسم names a person, place or thing. فعل shows action. صفت describes a noun. In احمد خط لکھتا ہے the verb is لکھتا ہے۔", "اسم شخص، جگہ یا چیز کا نام ہے۔ فعل کام بتاتا ہے۔ صفت اسم کی خوبی بتاتی ہے۔ احمد خط لکھتا ہے میں فعل لکھتا ہے۔"),
    ],
    matter: [
      card("💧", "States of matter", "مادے کی حالتیں", "Solids have a fixed shape. Liquids flow. Gases spread out. Ice is solid water, and steam is water as a gas. Heating and cooling change states.", "ٹھوس کی شکل مقرر ہوتی ہے۔ مائع بہتا ہے۔ گیس پھیل جاتی ہے۔ برف ٹھوس پانی ہے، اور بھاپ گیسی پانی ہے۔ گرمی اور سردی حالت بدلتی ہیں۔"),
    ],
    earth: [
      card("🌍", "Earth and space", "زمین اور خلا", "Earth orbits the Sun. The Moon reflects sunlight. Day and night happen because Earth rotates. Eight planets orbit the Sun.", "زمین سورج کے گرد گھومتی ہے۔ چاند سورج کی روشنی منعکس کرتا ہے۔ دن رات زمین کی گردش سے ہوتے ہیں۔ سورج کے گرد آٹھ سیارے گھومتے ہیں۔"),
    ],
    prepositions: [
      card("📍", "Prepositions", "حروف جار", "Prepositions show place, time or direction: in, on, under, at. The cat is under the table. We arrived at 8 o'clock.", "حروف جار جگہ، وقت یا سمت بتاتے ہیں: in, on, under, at۔ The cat is under the table۔ We arrived at 8 o'clock۔"),
    ],
    punctuation: [
      card("❗", "Punctuation", "رموز اوقاف", "A telling sentence ends with a full stop. A question ends with a question mark. A comma shows a short pause. Inverted commas mark direct speech.", "خبریہ جملہ ختمے پر ختم ہوتا ہے۔ سوال سوالیہ نشان پر ختم ہوتا ہے۔ سکتہ مختصر وقفہ بتاتا ہے۔ واوین براہ راست گفتگو دکھاتی ہیں۔"),
    ],
    jumlay: [
      card("📝", "Urdu sentences", "اردو جملے", "A sentence has a complete meaning. The doer is the فاعل. A question ends with ؟. A compound sentence joins two or more sentences.", "جملے کا مکمل مطلب ہوتا ہے۔ کام کرنے والا فاعل ہے۔ سوال ؟ پر ختم ہوتا ہے۔ مرکب جملہ دو یا زیادہ جملے جوڑتا ہے۔"),
    ],
    habitats: [
      card("🏡", "Habitats", "مساکن", "A habitat is the natural home of a living thing. Fish live in water. Camels live in deserts. Polar bears live in cold regions.", "مسکن جاندار کا قدرتی گھر ہے۔ مچھلی پانی میں رہتی ہے۔ اونٹ صحرا میں رہتا ہے۔ قطبی ریچھ ٹھنڈے علاقوں میں رہتے ہیں۔"),
    ],
    geometry: [
      card("📐", "Geometry", "جیومیٹری", "A right angle is 90°. The radius is half the diameter. Area of a square is side × side. Perimeter of a rectangle is 2 × (length + width).", "قائمہ زاویہ ۹۰ درجے کا ہوتا ہے۔ رداس قطر کا آدھا ہوتا ہے۔ مربع کا رقبہ ضلع × ضلع ہے۔ مستطیل کا احاطہ ۲ × (لمبائی + چوڑائی) ہے۔"),
    ],
    synonyms: [
      card("🔁", "Synonyms", "مترادف", "Synonyms are words with similar meanings: happy/glad, begin/start, brave/courageous.", "مترادف ملتے جلتے معنی والے الفاظ ہیں: happy/glad, begin/start, brave/courageous۔"),
    ],
    watercycle: [
      card("🌧️", "Water cycle", "پانی کا چکر", "The Sun evaporates water. Vapour condenses into clouds. Precipitation falls as rain, snow or hail. Water then flows back to rivers and seas.", "سورج پانی کو بخارات بناتا ہے۔ بخارات جم کر بادل بنتے ہیں۔ بارش، برف یا اولے گرتے ہیں۔ پھر پانی دریاؤں اور سمندر میں واپس جاتا ہے۔"),
    ],
    antonyms: [
      card("↔️", "Antonyms", "متضاد", "Antonyms are words with opposite meanings: victory/defeat, expand/contract, scarce/abundant, temporary/permanent.", "متضاد الٹ معنی والے الفاظ ہیں: victory/defeat, expand/contract, scarce/abundant, temporary/permanent۔"),
    ],
    mutradif: [
      card("🔤", "Urdu synonyms", "اردو مترادف", "مترادف ہم معنی الفاظ ہیں۔ خوش/شاد، سورج/آفتاب، دوست/رفیق، آغاز/شروع۔", "مترادف ہم معنی الفاظ ہیں۔ خوش/شاد، سورج/آفتاب، دوست/رفیق، آغاز/شروع۔"),
    ],
    mutazad: [
      card("🔄", "Urdu antonyms", "اردو متضاد", "متضاد الٹ معنی والے الفاظ ہیں۔ علم/جہالت، امیر/غریب، سچ/جھوٹ، دن/رات۔", "متضاد الٹ معنی والے الفاظ ہیں۔ علم/جہالت، امیر/غریب، سچ/جھوٹ، دن/رات۔"),
    ],
  };

  function fallback(game, classIdx) {
    const level = CLASS_NAMES[classIdx] || "this class";
    return [
      card(
        game.emoji || "📘",
        `${game.en} · ${level}`,
        `${game.ur} · ${level}`,
        `This ${level} lesson follows the Pakistan primary syllabus for ${game.en}. Read the key idea, listen, then start the quiz.`,
        `یہ ${level} کا سبق ${game.ur} کے پاکستانی نصاب کے مطابق ہے۔ اہم بات پڑھیں، سنیں، پھر کوئز شروع کریں۔`
      ),
    ];
  }

  window.NanheLessons = {
    forGame(game, classIdx) {
      const classPack = BY_CLASS[game.id];
      if (classPack) {
        const cards = classPack[classIdx] || classPack[Math.min(classIdx, 7)] || classPack[3];
        if (cards && cards.length) return cards;
      }
      if (DEFAULTS[game.id]) return DEFAULTS[game.id];
      return fallback(game, classIdx);
    },
  };
})();
