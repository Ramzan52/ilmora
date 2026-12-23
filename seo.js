(() => {
  const PAGES = {
    splash: {
      title: "Ilmora | Classes, O Level, A Level, Courses and Admission Prep",
      description: "Save a learner with a name and class. Lessons run from Playgroup to Class 10, O Level, A Level, computer courses and admission prep, with a certificate after a topic quiz score of at least 80%.",
      path: "/",
    },
    class: {
      title: "Choose a Class, Course or Admission Track | Ilmora",
      description: "Start Playgroup to Class 10, O Level, A Level, computer courses, or Sharjah Class 2 and Class 5 admission prep from one simple hub.",
      path: "/#/start",
    },
    home: {
      title: "Today's Lessons | Ilmora",
      description: "Open syllabus topics, learn the lesson in English or Urdu, take the quiz, and download a certificate after scoring at least 80%.",
      path: "/#/lessons",
    },
    admission: {
      title: "Class 2 and Class 5 Admission Test Prep | Ilmora",
      description: "Prepare for Pakistan Islamia Higher Secondary School Sharjah admission tests for Class 2 and Class 5, Session 2024-25.",
      path: "/#/admission",
    },
    ask: {
      title: "Ask Islam | Ayat, Hadith and Fatwa Search",
      description: "Ask Islamic questions and read answers with Quran ayat, hadith and published fatwa sources.",
      path: "/#/ask-islam",
    },
    certificate: {
      title: "Download Your Certificate | Ilmora",
      description: "Download a named Ilmora certificate after scoring at least 80% on a class, course, or admission topic quiz.",
      path: "/#/certificate",
    },
    result: {
      title: "Quiz Result | Ilmora",
      description: "See the quiz score and download a certificate after scoring at least 80%.",
      path: "/#/result",
    },
    game: {
      title: "Lesson and Quiz | Ilmora",
      description: "Learn the topic in English or Urdu, then take the quiz.",
      path: "/#/lesson",
    },
    auth: {
      title: "Account | Ilmora",
      description: "Create an account or continue as a guest to save learning progress.",
      path: "/#/account",
    },
    kids: {
      title: "Learner Profiles | Ilmora",
      description: "Add a learner with a name and class, including computer courses, O Level, A Level, or admission prep. Profiles stay saved and open those topics.",
      path: "/#/children",
    },
    parent: {
      title: "Progress | Ilmora",
      description: "Review a learner profile, check progress, view certificates, and open Ask Islam.",
      path: "/#/parent",
    },
  };

  function upsert(selector, attrs) {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement(selector.startsWith("link") ? "link" : "meta");
      document.head.appendChild(el);
    }
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
  }

  function apply(name, extra) {
    const page = { ...(PAGES[name] || PAGES.splash), ...(extra || {}) };
    const origin = location.origin && location.origin !== "null" ? location.origin : "https://ilmora-sigma.vercel.app";
    const url = origin + (page.path || "/");
    const image = origin + "/og.svg";
    document.title = page.title;
    upsert('meta[name="description"]', { name: "description", content: page.description });
    upsert('meta[name="robots"]', { name: "robots", content: "index,follow" });
    upsert('meta[name="author"]', { name: "author", content: "Ilmora" });
    upsert('meta[name="application-name"]', { name: "application-name", content: "Ilmora" });
    upsert('meta[name="apple-mobile-web-app-title"]', { name: "apple-mobile-web-app-title", content: "Ilmora" });
    upsert('meta[property="og:site_name"]', { property: "og:site_name", content: "Ilmora" });
    upsert('meta[property="og:title"]', { property: "og:title", content: page.title });
    upsert('meta[property="og:description"]', { property: "og:description", content: page.description });
    upsert('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsert('meta[property="og:url"]', { property: "og:url", content: url });
    upsert('meta[property="og:image"]', { property: "og:image", content: image });
    upsert('meta[property="og:image:alt"]', { property: "og:image:alt", content: "Ilmora" });
    upsert('meta[name="twitter:image"]', { name: "twitter:image", content: image });
    upsert('meta[name="twitter:image:alt"]', { name: "twitter:image:alt", content: "Ilmora" });
    upsert('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsert('meta[name="twitter:title"]', { name: "twitter:title", content: page.title });
    upsert('meta[name="twitter:description"]', { name: "twitter:description", content: page.description });
    upsert('link[rel="canonical"]', { rel: "canonical", href: url });
    let schema = document.getElementById("seo-schema");
    if (!schema) {
      schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.id = "seo-schema";
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Ilmora",
      alternateName: "Ilmora Learning",
      url: origin + "/",
      description: page.description,
      educationalLevel: ["Playgroup", "Class 10", "O Level", "A Level"],
    });
  }

  window.NanheSEO = { apply };
})();
