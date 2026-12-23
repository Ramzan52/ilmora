(() => {
  const KEY = "nanhe-sitare-certificates-v1";

  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  }

  function write(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function today() {
    return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  function draw(canvas, data) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#f7f4ee";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#0f3d3a";
    ctx.lineWidth = 16;
    ctx.strokeRect(28, 28, w - 56, h - 56);
    ctx.strokeStyle = "#c4a15a";
    ctx.lineWidth = 3;
    ctx.strokeRect(50, 50, w - 100, h - 100);
    ctx.fillStyle = "#0f3d3a";
    ctx.font = "700 26px Outfit, Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ILMORA", w / 2, 110);
    ctx.font = "800 52px Outfit, Plus Jakarta Sans, sans-serif";
    ctx.fillStyle = "#16302c";
    ctx.fillText("Certificate of Completion", w / 2, 180);
    ctx.font = "600 22px Plus Jakarta Sans, sans-serif";
    ctx.fillStyle = "#5c6f6a";
    ctx.fillText("This certificate is proudly presented to", w / 2, 240);
    ctx.font = "800 46px Outfit, Plus Jakarta Sans, sans-serif";
    ctx.fillStyle = "#0f6b5c";
    ctx.fillText(data.name, w / 2, 310);
    ctx.font = "600 22px Plus Jakarta Sans, sans-serif";
    ctx.fillStyle = "#16302c";
    ctx.fillText("for completing", w / 2, 360);
    ctx.font = "800 32px Plus Jakarta Sans, sans-serif";
    ctx.fillText(data.topic, w / 2, 410);
    ctx.font = "600 20px Plus Jakarta Sans, sans-serif";
    ctx.fillStyle = "#5c6f6a";
    ctx.fillText(`${data.track}  ·  Score ${data.score}`, w / 2, 455);
    ctx.fillText(data.date, w / 2, 490);
    ctx.font = "700 18px Plus Jakarta Sans, sans-serif";
    ctx.fillStyle = "#0f3d3a";
    ctx.fillText("Learn · Practise · Grow", w / 2, 545);
  }

  window.NanheCertificates = {
    list: read,
    saveName(name) {
      localStorage.setItem("nanhe-sitare-cert-name-v1", name);
    },
    savedName() {
      return localStorage.getItem("nanhe-sitare-cert-name-v1") || "";
    },
    award(entry) {
      const list = read();
      const id = `${entry.topicId}-${Date.now()}`;
      const record = { id, ...entry, date: today() };
      list.unshift(record);
      write(list.slice(0, 80));
      return record;
    },
    awardOnce(entry) {
      const list = read();
      const existing = list.find(
        (item) =>
          item.topicId === entry.topicId &&
          item.profileId === entry.profileId &&
          item.name === entry.name
      );
      if (existing) {
        existing.score = entry.score;
        existing.track = entry.track;
        existing.date = today();
        write(list);
        return existing;
      }
      return this.award(entry);
    },
    download(record) {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 620;
      draw(canvas, record);
      const link = document.createElement("a");
      link.download = `Ilmora-${record.topic.replace(/\s+/g, "-")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    },
    preview(canvas, record) {
      draw(canvas, record);
    },
  };
})();
