(() => {
  const VOWELS = {
    a: [730, 1090, 2440],
    e: [530, 1840, 2480],
    i: [270, 2290, 3010],
    o: [570, 840, 2410],
    u: [300, 870, 2240],
  };

  const CHORDS = {
    C: [60, 64, 67],
    F: [65, 69, 72],
    G: [67, 71, 74],
    Am: [69, 72, 76],
    Dm: [62, 65, 69],
    E: [64, 68, 71],
  };

  function parseNotes(text) {
    return text.trim().split(/\s+/).map((token) => {
      const [midi, beats, vowel] = token.split(":");
      return { midi: Number(midi), beats: Number(beats), vowel: vowel || "a" };
    });
  }

  function line(index, notes) {
    return { line: index, notes: parseNotes(notes) };
  }

  const SONGS = {
    twinkle: {
      bpm: 104,
      chords: ["C", "C", "F", "C", "C", "G", "C"],
      lines: [
        line(0, "60:1:i 60:1:e 67:1:i 67:1:e 69:1:i 69:1:e 67:2:a"),
        line(1, "65:1:o 65:1:i 64:1:o 64:1:e 62:1:o 62:1:u 60:2:a"),
        line(2, "67:1:u 67:1:u 65:1:o 65:1:e 64:1:o 64:1:o 62:2:i"),
        line(3, "67:1:i 67:1:e 65:1:i 65:1:o 64:1:i 64:1:e 62:2:i"),
        line(4, "60:1:i 60:1:e 67:1:i 67:1:e 69:1:i 69:1:e 67:2:a"),
        line(5, "65:1:o 65:1:i 64:1:o 64:1:e 62:1:o 62:1:u 60:2:a"),
      ],
    },
    baa: {
      bpm: 104,
      chords: ["C", "C", "F", "C", "G", "G", "C", "C"],
      lines: [
        line(0, "60:1:a 60:1:a 67:1:a 67:1:i"),
        line(1, "69:1:a 69:1:u 69:1:a 67:2:u"),
        line(2, "65:1:e 65:1:i 64:1:e 64:1:i"),
        line(3, "62:1:i 62:1:a 60:2:u"),
        line(4, "67:1:u 67:1:o 65:1:e 65:1:a"),
        line(5, "64:1:a 64:1:u 62:1:o 62:1:e"),
        line(6, "60:1:a 60:1:u 67:1:o 67:1:e 69:1:i 69:1:e"),
        line(7, "65:1:u 65:1:i 64:1:o 62:1:e 60:2:e"),
      ],
    },
    humpty: {
      bpm: 108,
      chords: ["C", "G", "C", "G", "C"],
      lines: [
        line(0, "60:1:u 64:1:i 67:1:u 67:1:i 69:1:a 67:1:o 64:2:a"),
        line(1, "60:1:u 64:1:i 67:1:u 67:1:i 69:1:a 67:1:e 64:2:a"),
        line(2, "65:1:a 65:1:e 67:1:i 69:1:o 67:1:a 65:1:e 64:1:a 62:1:e"),
        line(3, "60:1:u 62:1:u 64:1:u 65:1:u 67:1:e 64:1:e 60:2:e"),
      ],
    },
    rain: {
      bpm: 100,
      chords: ["C", "G", "F", "C"],
      lines: [
        line(0, "67:1:e 64:1:e 67:1:e 64:1:e 62:2:e"),
        line(1, "65:1:u 65:1:u 64:1:e 62:1:a 60:2:e"),
        line(2, "64:1:i 64:1:e 67:1:i 67:1:e 69:1:a 67:2:e"),
        line(3, "67:1:e 64:1:e 67:1:e 64:1:e 60:2:e"),
      ],
    },
    jackjill: {
      bpm: 108,
      chords: ["C", "G", "C", "G"],
      lines: [
        line(0, "60:1:a 60:1:a 60:1:i 62:1:e 64:1:u 64:1:e 65:2:i"),
        line(1, "67:1:u 67:1:e 65:1:e 64:1:e 62:1:e 60:2:o"),
        line(2, "60:1:a 62:1:e 64:1:o 65:1:a 67:1:o 67:1:i 69:2:u"),
        line(3, "67:1:a 65:1:i 64:1:e 62:1:u 60:1:i 62:1:a 60:2:e"),
      ],
    },
    hickory: {
      bpm: 112,
      chords: ["C", "G", "C", "G", "C"],
      lines: [
        line(0, "64:1:i 67:1:o 64:1:i 67:1:o 72:2:o"),
        line(1, "71:1:e 69:1:u 67:1:a 65:1:u 64:1:e 62:1:o 60:2:o"),
        line(2, "67:1:e 67:1:o 65:1:u 64:2:u"),
        line(3, "62:1:e 62:1:u 60:1:a 59:2:u"),
        line(4, "64:1:i 67:1:o 64:1:i 67:1:o 60:2:o"),
      ],
    },
    rowboat: {
      bpm: 96,
      chords: ["C", "C", "G", "C", "C"],
      lines: [
        line(0, "60:1:o 60:1:o 60:1:o 62:1:o 64:2:o"),
        line(1, "64:1:e 62:1:i 64:1:o 65:1:e 67:2:i"),
        line(2, "72:0.5:e 72:0.5:e 72:0.5:e 67:0.5:e 67:0.5:e 67:0.5:e 64:0.5:e 64:0.5:e 64:0.5:e 60:0.5:e 60:0.5:e 60:1:e"),
        line(3, "67:1:i 65:1:i 64:1:u 62:1:e 60:2:i"),
      ],
    },
    patcake: {
      bpm: 108,
      chords: ["C", "G", "F", "C"],
      lines: [
        line(0, "60:1:a 60:1:e 64:1:a 64:1:e 67:1:e 67:1:a 69:2:a"),
        line(1, "67:1:e 67:1:e 65:1:e 64:1:e 62:1:a 62:1:u 60:2:a"),
        line(2, "60:1:a 62:1:i 64:1:a 65:1:i 67:1:a 69:1:i 67:2:i"),
        line(3, "65:1:u 65:1:i 64:1:e 62:1:u 60:1:o 62:1:e 60:2:i"),
      ],
    },
    marylamb: {
      bpm: 108,
      chords: ["C", "G", "C", "G", "C"],
      lines: [
        line(0, "64:1:e 62:1:i 60:1:a 62:1:i 64:1:e 64:1:e 64:2:a"),
        line(1, "62:1:i 62:1:i 62:2:i 64:1:i 67:1:i 67:2:o"),
        line(2, "64:1:a 62:1:e 60:1:i 62:1:e 64:1:a 64:1:e 64:1:i 64:1:e"),
        line(3, "62:1:e 62:1:a 64:1:a 62:1:u 60:2:o"),
      ],
    },
    spider: {
      bpm: 104,
      chords: ["C", "G", "F", "C", "G", "C"],
      lines: [
        line(0, "60:0.5:i 60:0.5:i 60:1:i 62:1:i 64:1:i 64:1:i 62:1:i 60:1:i 62:1:i 64:1:i 60:2:i"),
        line(1, "64:1:o 64:1:e 65:1:e 67:2:e 67:1:e 65:1:e 64:1:e 65:1:e 67:1:e 64:2:o"),
        line(2, "60:1:o 60:1:e 62:1:e 64:1:u 64:1:a 62:1:u 60:1:a 62:1:e 64:1:e 60:2:e"),
        line(3, "64:1:a 64:1:e 65:1:i 67:1:i 67:1:i 65:1:e 64:1:i 65:1:e 67:1:e 64:1:u 60:2:e"),
      ],
    },
    diddle: {
      bpm: 112,
      chords: ["C", "G", "C", "F", "G", "C"],
      lines: [
        line(0, "67:1:e 67:1:i 67:1:e 67:1:e"),
        line(1, "64:1:e 64:1:a 67:2:i"),
        line(2, "65:1:e 65:1:o 69:1:u 69:1:e 67:2:u"),
        line(3, "64:1:e 64:1:i 64:1:e 62:1:o"),
        line(4, "60:1:u 62:1:i 64:1:u 65:2:o"),
        line(5, "67:1:a 67:1:e 65:1:i 64:1:a 62:1:e 60:2:u"),
      ],
    },
    london: {
      bpm: 112,
      chords: ["C", "G", "C", "G", "C"],
      lines: [
        line(0, "67:1:u 69:1:u 67:1:i 65:1:i 64:1:i 65:1:o 67:2:u"),
        line(1, "62:1:o 64:1:i 65:2:u 64:1:o 65:1:i 67:2:u"),
        line(2, "67:1:u 69:1:u 67:1:i 65:1:i 64:1:i 65:1:o 67:2:u"),
        line(3, "62:1:i 67:1:e 64:1:a 60:2:i"),
      ],
    },
    macdonald: {
      bpm: 112,
      chords: ["C", "G", "C", "G", "C", "G", "C", "C"],
      lines: [
        line(0, "60:1:o 60:1:a 60:1:o 67:1:a 69:1:a 69:1:a 67:2:a"),
        line(1, "64:1:i 64:1:i 62:1:i 62:1:i 60:2:o"),
        line(2, "60:1:a 60:1:o 60:1:i 67:1:a 69:1:a 69:1:a 67:2:a"),
        line(3, "64:1:i 64:1:i 62:1:i 62:1:i 60:2:o"),
        line(4, "67:1:i 67:1:e 67:1:u 67:1:u 65:1:e 65:1:e 64:2:e"),
        line(5, "62:1:i 62:1:e 62:1:u 62:1:u 60:2:o 60:2:o"),
        line(6, "60:1:o 60:1:a 60:1:o 67:1:a 69:1:a 69:1:a 67:2:a"),
        line(7, "64:1:i 64:1:i 62:1:i 62:1:i 60:2:o"),
      ],
    },
    muffet: {
      bpm: 104,
      chords: ["C", "G", "C", "F", "G", "C"],
      lines: [
        line(0, "64:1:i 64:1:e 67:2:u"),
        line(1, "65:1:a 65:1:o 64:1:e 62:2:u"),
        line(2, "60:1:i 62:1:i 64:1:e 67:2:e"),
        line(3, "69:1:a 67:1:o 65:1:e 64:2:e"),
        line(4, "62:1:u 62:1:a 64:1:o 65:2:e"),
        line(5, "67:1:a 65:1:i 64:1:e 62:1:u 60:2:e"),
      ],
    },
    buckle: {
      bpm: 108,
      chords: ["C", "G", "C", "G", "C"],
      lines: [
        line(0, "60:1:u 62:1:u 64:1:u 64:1:e 65:2:u"),
        line(1, "67:1:i 69:1:o 67:1:o 65:1:a 64:2:o"),
        line(2, "60:1:i 62:1:i 64:1:i 65:1:u 67:2:i"),
        line(3, "69:1:e 67:1:e 65:1:e 64:1:e 62:2:e"),
        line(4, "60:1:i 62:1:e 64:1:e 65:1:i 67:1:a 64:1:e 60:2:e"),
      ],
    },
    nimble: {
      bpm: 112,
      chords: ["C", "G", "C", "G"],
      lines: [
        line(0, "60:1:a 64:1:i 67:2:e"),
        line(1, "67:1:a 69:1:i 67:2:i"),
        line(2, "65:1:a 64:1:u 62:2:o"),
        line(3, "60:1:e 62:1:e 64:1:e 60:2:i"),
      ],
    },
  };

  let ctx = null;
  let master = null;
  let voiceBus = null;
  let musicBus = null;
  let nodes = [];
  let timers = [];
  let playing = false;
  let musicOn = true;
  let currentId = "";

  function midiFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function track(node) {
    nodes.push(node);
    return node;
  }

  function ensure() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    if (!master) {
      master = ctx.createGain();
      voiceBus = ctx.createGain();
      musicBus = ctx.createGain();
      master.gain.value = 0.9;
      voiceBus.gain.value = 1;
      musicBus.gain.value = 1;
      voiceBus.connect(master);
      musicBus.connect(master);
      master.connect(ctx.destination);
    }
    return ctx;
  }

  function stop() {
    playing = false;
    currentId = "";
    timers.forEach((id) => clearTimeout(id));
    timers = [];
    nodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        /* already stopped */
      }
    });
    nodes = [];
    document.querySelectorAll(".poem-lines p").forEach((el) => el.classList.remove("active"));
  }

  function tone(bus, midi, t, dur, type, peak) {
    if (!midi) return;
    const osc = track(ctx.createOscillator());
    const gain = track(ctx.createGain());
    osc.type = type;
    osc.frequency.setValueAtTime(midiFreq(midi), t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(bus);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  function musicBox(midi, t, dur) {
    [1, 2, 3.01].forEach((harm, i) => {
      const osc = track(ctx.createOscillator());
      const gain = track(ctx.createGain());
      osc.type = "sine";
      osc.frequency.setValueAtTime(midiFreq(midi) * harm, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.07 / (i + 1), t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(dur * 0.95, 0.7));
      osc.connect(gain).connect(musicBus);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  }

  function sungNote(midi, t, dur, vowel) {
    if (!midi) return;
    const freq = midiFreq(midi);
    const osc = track(ctx.createOscillator());
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, t);
    const vib = track(ctx.createOscillator());
    const vibAmt = track(ctx.createGain());
    vib.frequency.value = 5.4;
    vibAmt.gain.value = 5;
    vib.connect(vibAmt).connect(osc.frequency);
    vib.start(t);
    vib.stop(t + dur + 0.02);

    const mix = track(ctx.createGain());
    mix.gain.setValueAtTime(0.0001, t);
    mix.gain.exponentialRampToValueAtTime(0.2, t + 0.045);
    mix.gain.setValueAtTime(0.16, t + Math.max(0.07, dur - 0.07));
    mix.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    (VOWELS[vowel] || VOWELS.a).forEach((freqHz, i) => {
      const filter = track(ctx.createBiquadFilter());
      const gain = track(ctx.createGain());
      filter.type = "bandpass";
      filter.frequency.value = freqHz;
      filter.Q.value = i === 0 ? 8 : 10;
      gain.gain.value = i === 0 ? 1 : 0.4;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(mix);
    });
    mix.connect(voiceBus);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  function drum(t, kind) {
    const osc = track(ctx.createOscillator());
    const gain = track(ctx.createGain());
    if (kind === "kick") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(48, t + 0.12);
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(gain).connect(musicBus);
      osc.start(t);
      osc.stop(t + 0.18);
      return;
    }
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const noise = track(ctx.createBufferSource());
    noise.buffer = buffer;
    const filter = track(ctx.createBiquadFilter());
    filter.type = "highpass";
    filter.frequency.value = 6000;
    gain.gain.setValueAtTime(0.045, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    noise.connect(filter).connect(gain).connect(musicBus);
    noise.start(t);
    noise.stop(t + 0.06);
  }

  function play(poemId, options = {}) {
    const song = SONGS[poemId];
    if (!song) return 0;
    stop();
    ensure();
    playing = true;
    currentId = poemId;
    musicOn = options.music !== false;
    musicBus.gain.setValueAtTime(musicOn ? 1 : 0.0001, ctx.currentTime);
    voiceBus.gain.setValueAtTime(options.voice === false ? 0.0001 : 1, ctx.currentTime);

    const beat = 60 / song.bpm;
    const start = ctx.currentTime + 0.08;
    let cursor = start + beat * 2;
    const lineStarts = [];

    song.lines.forEach((entry) => {
      lineStarts.push({ line: entry.line, at: cursor });
      entry.notes.forEach((note) => {
        const dur = note.beats * beat;
        if (options.voice !== false) sungNote(note.midi, cursor, dur * 0.92, note.vowel);
        musicBox(note.midi, cursor, dur);
        cursor += dur;
      });
    });

    const totalBeats = Math.ceil((cursor - start) / beat) + 1;
    for (let i = 0; i < totalBeats; i++) {
      const t = start + i * beat;
      const chordName = song.chords[Math.floor(i / 4) % song.chords.length] || "C";
      const chord = CHORDS[chordName] || CHORDS.C;
      if (i % 4 === 0) {
        chord.forEach((midi) => tone(musicBus, midi, t, beat * 3.6, "sine", 0.035));
        drum(t, "kick");
      }
      if (i % 2 === 0) drum(t + beat * 0.5, "hat");
      tone(musicBus, chord[0] - 12, t, beat * 0.85, "triangle", 0.07);
    }

    lineStarts.forEach((item) => {
      const wait = Math.max(0, (item.at - ctx.currentTime) * 1000);
      timers.push(setTimeout(() => {
        if (!playing) return;
        const lines = document.querySelectorAll(".poem-lines p");
        lines.forEach((el) => el.classList.remove("active"));
        lines[item.line]?.classList.add("active");
        lines[item.line]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        options.onLine?.(item.line);
      }, wait));
    });

    const endWait = Math.max(0, (cursor + 0.4 - ctx.currentTime) * 1000);
    timers.push(setTimeout(() => {
      if (!playing) return;
      playing = false;
      document.querySelectorAll(".poem-lines p").forEach((el) => el.classList.remove("active"));
      options.onEnd?.();
    }, endWait));

    return endWait;
  }

  function setMusic(on) {
    musicOn = on;
    if (musicBus && ctx) musicBus.gain.setTargetAtTime(on ? 1 : 0.0001, ctx.currentTime, 0.03);
  }

  window.PoemSongs = {
    play,
    stop,
    setMusic,
    isPlaying: () => playing,
    current: () => currentId,
    has: (id) => Boolean(SONGS[id]),
  };
})();
