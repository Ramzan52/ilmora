(() => {
  const LEVELS = [
    { id: "basics", title: "Level 1 · Basics", blurb: "Faith, pillars, Quran, dua, repentance", samples: ["What are the five pillars of Islam?", "How do I make dua?", "How do I repent?"] },
    { id: "worship", title: "Level 2 · Worship", blurb: "Wudu, salah, fasting, Hajj, missed prayers", samples: ["What breaks wudu?", "What if I miss a prayer?", "Who must fast in Ramadan?"] },
    { id: "family", title: "Level 3 · Family", blurb: "Parents, marriage, hijab, manners at home", samples: ["What does Islam say about parents?", "What makes a nikah valid?", "What is the ruling on hijab?"] },
    { id: "money", title: "Level 4 · Money and Zakat", blurb: "Nisab, gold, savings, business, zakat al-fitr", samples: ["What is the nisab for zakat?", "Is zakat due on gold jewelry?", "Can I give zakat to my brother?"] },
    { id: "daily", title: "Level 5 · Daily life", blurb: "Food, interest, honesty, neighbors", samples: ["Is bank interest haram?", "Is alcohol forbidden in small amounts?", "What rights do neighbors have?"] },
    { id: "advanced", title: "Level 6 · Advanced", blurb: "Death, inheritance, fatwa, personal cases", samples: ["What is a fatwa?", "How does Islamic inheritance work?", "What should Muslims do when someone dies?"] },
  ];

  const STOP = new Set("a an the of to for in on at by from with and or is are was were be been being do does did can could should would may might i me my we our you your it its this that these those what who whom whose which when where why how if then than as about into over after before not no yes please tell explain ruling islam islamic haram halal allowed permissible".split(" "));
  const SYNONYMS = {
    zakah: "zakat", zakaat: "zakat", zakaah: "zakat", zakāt: "zakat",
    salah: "prayer", salat: "prayer", namaz: "prayer", salaat: "prayer",
    sawm: "fasting", roza: "fasting", ramazan: "ramadan",
    wudhu: "wudu", ablution: "wudu",
    jummah: "jumuah", jumma: "jumuah", friday: "jumuah",
    jewellery: "jewelry",
    interest: "riba", usury: "riba",
    namazek: "prayer",
    songs: "music", song: "music", singing: "music", musical: "music",
    instruments: "music", instrument: "music", nasheed: "music",
  };

  const HADITH_FILES = [
    { id: "bukhari", name: "Sahih al-Bukhari", file: "hadith-bukhari.min.json" },
    { id: "muslim", name: "Sahih Muslim", file: "hadith-muslim.min.json" },
    { id: "abudawud", name: "Sunan Abi Dawud", file: "hadith-abudawud.min.json" },
  ];

  const state = {
    open: false,
    busy: false,
    from: "splash",
    hadithReady: null,
    hadiths: [],
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripHtml(value) {
    return String(value || "").replace(/<[^>]+>/g, "");
  }

  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function termsFrom(question) {
    const words = normalize(question).split(" ").filter(Boolean);
    const terms = [];
    words.forEach((word) => {
      const mapped = SYNONYMS[word] || word;
      if (STOP.has(mapped) || mapped.length < 3) return;
      if (!terms.includes(mapped)) terms.push(mapped);
    });
    if (terms.includes("zakat") && !terms.includes("zakah")) terms.push("zakah");
    if (terms.includes("prayer") && !terms.includes("salah")) terms.push("salah");
    return terms;
  }

  function scoreText(text, terms) {
    const hay = normalize(text);
    let score = 0;
    terms.forEach((term) => {
      if (hay.includes(term)) score += term.length >= 5 ? 4 : 2;
    });
    return score;
  }

  async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Request failed");
    return res.json();
  }

  async function loadHadith() {
    if (state.hadithReady) return state.hadithReady;
    state.hadithReady = Promise.all(
      HADITH_FILES.map(async (book) => {
        const rows = await fetchJson(book.file);
        return rows.map((row) => ({ ...row, bookId: book.id, book: book.name }));
      })
    ).then((groups) => {
      state.hadiths = groups.flat();
      return state.hadiths;
    }).catch(() => {
      state.hadiths = [];
      return state.hadiths;
    });
    return state.hadithReady;
  }

  async function searchQuran(question, terms) {
    const keyTerms = terms.filter((t) => t !== "zakah" && t !== "salah").slice(0, 4).join(" ");
    const queries = [keyTerms || question].filter(Boolean);
    if (terms.includes("zakat")) queries.push("zakah", "zakat");
    if (terms.includes("music")) queries.push("idle speech", "amusement of speech");
    const seen = new Set();
    const hits = [];
    for (const q of queries) {
      try {
        const data = await fetchJson(`https://api.quran.com/api/v4/search?q=${encodeURIComponent(q)}&size=8&language=en`);
        (data.search?.results || []).forEach((row) => {
          if (!row.verse_key || seen.has(row.verse_key)) return;
          seen.add(row.verse_key);
          const translation = stripHtml(row.translations?.[0]?.text || "");
          const blob = `${row.verse_key} ${translation} ${row.text || ""}`;
          const score = scoreText(blob, terms);
          if (terms.length && score <= 0 && !terms.includes("music")) return;
          hits.push({
            key: row.verse_key,
            arabic: row.text || "",
            translation,
            score: score + 1,
            url: `https://quran.com/${row.verse_key.replace(":", "/")}`,
          });
        });
      } catch (_) {
        /* keep going with other queries */
      }
    }
    hits.sort((a, b) => b.score - a.score);
    return hits.slice(0, 5);
  }

  async function fetchAyat(keys) {
    const out = [];
    for (const key of keys || []) {
      try {
        const data = await fetchJson(`https://api.quran.com/api/v4/verses/by_key/${key}?translations=20&fields=text_uthmani`);
        const verse = data.verse;
        if (!verse) continue;
        out.push({
          key: verse.verse_key,
          arabic: verse.text_uthmani || "",
          translation: stripHtml(verse.translations?.[0]?.text || ""),
          url: `https://quran.com/${String(verse.verse_key).replace(":", "/")}`,
        });
      } catch (_) {
        /* skip missing verse */
      }
    }
    return out;
  }

  function findHadith(bookId, number) {
    return state.hadiths.find((row) => row.bookId === bookId && Number(row.n) === Number(number));
  }

  async function searchHadith(terms, preferred) {
    await loadHadith();
    const picked = [];
    const seen = new Set();
    (preferred || []).forEach((ref) => {
      const row = findHadith(ref.book, ref.n);
      if (!row) return;
      const id = `${row.bookId}-${row.n}`;
      if (seen.has(id)) return;
      seen.add(id);
      picked.push(row);
    });
    const ranked = state.hadiths
      .map((row) => ({ row, score: scoreText(row.t, terms) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.row.t.length - b.row.t.length);
    ranked.forEach((item) => {
      const id = `${item.row.bookId}-${item.row.n}`;
      if (seen.has(id) || picked.length >= 5) return;
      seen.add(id);
      picked.push(item.row);
    });
    return picked.slice(0, 5).map((row) => ({
      book: row.book,
      number: row.n,
      text: row.t,
      grade: row.g || "",
      url: row.bookId === "bukhari"
        ? `https://sunnah.com/bukhari:${row.n}`
        : row.bookId === "muslim"
          ? `https://sunnah.com/muslim:${row.n}`
          : `https://sunnah.com/abudawud:${row.n}`,
    }));
  }

  function searchFatwa(question, terms) {
    const bank = window.NanheFatwas || [];
    return bank
      .map((item) => {
        const tags = (item.tags || []).join(" ");
        const blob = `${item.q} ${tags}`;
        let score = scoreText(blob, terms) * 2 + scoreText(item.a, terms);
        const titleHits = terms.filter((term) => normalize(item.q).includes(term)).length;
        score += titleHits * 8;
        if (normalize(item.q) === normalize(question)) score += 12;
        const matched = terms.filter((term) => normalize(`${blob} ${item.a}`).includes(term));
        return { item, score, matched: matched.length };
      })
      .filter((row) => row.matched > 0 && row.score >= 4)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((row) => row.item);
  }

  function excerpt(text, max) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    return clean.length > max ? `${clean.slice(0, max).trim()}…` : clean;
  }

  function renderAyat(list) {
    if (!list.length) return `<p class="ask-empty">No close ayah match was found for this wording. Try a shorter keyword such as zakat, prayer, or fasting.</p>`;
    return list.map((item) => `
      <article class="ask-source">
        <p class="ask-kicker">Ayah ${escapeHtml(item.key)}</p>
        <p class="ask-ar" dir="rtl">${escapeHtml(item.arabic)}</p>
        <p>${escapeHtml(item.translation)}</p>
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">Read on Quran.com</a>
      </article>
    `).join("");
  }

  function renderHadith(list) {
    if (!list.length) return `<p class="ask-empty">No close hadith match was found in Bukhari, Muslim, or Abu Dawud for these words.</p>`;
    return list.map((item) => `
      <article class="ask-source">
        <p class="ask-kicker">${escapeHtml(item.book)} ${escapeHtml(item.number)}${item.grade ? ` · ${escapeHtml(item.grade)}` : ""}</p>
        <p>${escapeHtml(excerpt(item.text, 520))}</p>
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">Read on Sunnah.com</a>
      </article>
    `).join("");
  }

  function renderFatwa(list, question) {
    const searchUrl = `https://islamqa.info/en/search?q=${encodeURIComponent(question)}&search_engine=internal&type=answer`;
    const cards = list.map((item) => `
      <article class="ask-source">
        <p class="ask-kicker">Fatwa · ${escapeHtml(item.source)}</p>
        <h4>${escapeHtml(item.q)}</h4>
        <p>${escapeHtml(item.a)}</p>
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">Open published fatwa</a>
      </article>
    `).join("");
    return `${cards || `<p class="ask-empty">No stored fatwa matched closely. You can still search published answers.</p>`}
      <p class="ask-more"><a href="${escapeHtml(searchUrl)}" target="_blank" rel="noopener">Search more fatwas on IslamQA</a></p>`;
  }

  function addMessage(html, who) {
    const log = $("ask-log");
    if (!log) return;
    const bubble = document.createElement("div");
    bubble.className = `ask-msg ${who}`;
    bubble.innerHTML = html;
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
  }

  async function answerQuestion(question) {
    const q = String(question || "").trim();
    if (!q || state.busy) return;
    state.busy = true;
    openChat();
    addMessage(`<p>${escapeHtml(q)}</p>`, "user");
    addMessage(`<p>Searching ayat, hadith, and fatwa…</p>`, "bot");
    const pending = $("ask-log")?.lastElementChild;
    const terms = termsFrom(q);
    try {
      const fatwas = searchFatwa(q, terms);
      const preferredHadith = fatwas.flatMap((item) => item.hadith || []);
      const preferredAyat = [...new Set(fatwas.flatMap((item) => item.ayat || []))];
      const [liveAyat, citedAyat, hadith] = await Promise.all([
        searchQuran(q, terms),
        fetchAyat(preferredAyat.slice(0, 4)),
        searchHadith(terms, preferredHadith),
      ]);
      const ayatMap = new Map();
      citedAyat.forEach((item) => {
        if (item?.key && !ayatMap.has(item.key)) ayatMap.set(item.key, item);
      });
      liveAyat.forEach((item) => {
        if (!item?.key || ayatMap.has(item.key)) return;
        const matched = scoreText(`${item.translation} ${item.arabic}`, terms);
        if (terms.length && matched <= 0 && citedAyat.length) return;
        ayatMap.set(item.key, item);
      });
      const ayat = [...ayatMap.values()].slice(0, 5);
      const lead = fatwas[0]
        ? fatwas[0].a
        : "Here are the closest ayat, hadith, and fatwa matches for your question. Read the sources, and ask a scholar if the case is personal.";
      if (pending) {
        pending.innerHTML = `
          <p class="ask-lead">${escapeHtml(lead)}</p>
          <p class="ask-note">This is a research helper for everyone. It is not a personal fatwa.</p>
          <h3>Ayat</h3>
          ${renderAyat(ayat)}
          <h3>Hadith</h3>
          ${renderHadith(hadith)}
          <h3>Fatwa</h3>
          ${renderFatwa(fatwas, q)}
        `;
      }
    } catch (_) {
      if (pending) pending.innerHTML = `<p>Search failed. Check the internet connection and try again.</p>`;
    }
    state.busy = false;
    $("ask-log").scrollTop = $("ask-log").scrollHeight;
  }

  function renderLevels() {
    const grid = $("ask-levels");
    if (!grid) return;
    grid.innerHTML = LEVELS.map((level) => `
      <article class="ask-level">
        <h3>${escapeHtml(level.title)}</h3>
        <p>${escapeHtml(level.blurb)}</p>
        <div class="ask-samples">
          ${level.samples.map((sample) => `<button type="button" class="ask-chip" data-ask="${escapeHtml(sample)}">${escapeHtml(sample)}</button>`).join("")}
        </div>
      </article>
    `).join("");
    grid.querySelectorAll("[data-ask]").forEach((btn) => {
      btn.addEventListener("click", () => answerQuestion(btn.dataset.ask));
    });
  }

  function openChat() {
    state.open = true;
    $("ask-chat")?.classList.add("open");
    $("ask-fab")?.setAttribute("aria-expanded", "true");
    $("ask-input")?.focus();
  }

  function closeChat() {
    state.open = false;
    $("ask-chat")?.classList.remove("open");
    $("ask-fab")?.setAttribute("aria-expanded", "false");
  }

  function showChrome(on) {
    document.body.classList.toggle("ask-open", on);
    if ($("ask-fab")) $("ask-fab").hidden = !on;
    if (!on) closeChat();
  }

  function open(from) {
    state.from = from || "splash";
    renderLevels();
    showChrome(true);
    openChat();
    loadHadith();
    if (!$("ask-log")?.children.length) {
      addMessage(`<p>Ask any Islamic question. I will search ayat, hadith, and published fatwa, then show the sources here. Example: What is the nisab for zakat?</p>`, "bot");
    }
  }

  function bind() {
    $("ask-fab")?.addEventListener("click", () => {
      if (state.open) closeChat();
      else openChat();
    });
    $("ask-close")?.addEventListener("click", closeChat);
    $("ask-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = $("ask-input");
      const value = input?.value || "";
      if (input) input.value = "";
      answerQuestion(value);
    });
    $("ask-page-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = $("ask-page-input");
      const value = input?.value || "";
      if (input) input.value = "";
      answerQuestion(value);
    });
  }

  window.NanheAskIslam = { open, showChrome, answerQuestion, bind, from: () => state.from };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
