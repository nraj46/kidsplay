/** Voice narration + cheerful tones (Web Speech API + WebAudio). */

export function speak(text: string, rate = 0.95) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    u.pitch = 1.15;
    u.lang = "en-US";
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en[-_]US/i.test(v.lang) && /female|samantha|zira|google/i.test(v.name)) ??
      voices.find((v) => /^en/i.test(v.lang));
    if (preferred) u.voice = preferred;
    window.speechSynthesis.speak(u);
  } catch {
    /* speech unavailable — visuals still work */
  }
}

/** Phonics sound for a single letter, e.g. A -> "ah". Falls back to the letter name. */
const PHONICS: Record<string, string> = {
  A: "ah", B: "buh", C: "kuh", D: "duh", E: "eh", F: "fff", G: "guh", H: "huh",
  I: "ih", J: "juh", K: "kuh", L: "lll", M: "mmm", N: "nnn", O: "oh", P: "puh",
  Q: "kwuh", R: "rrr", S: "sss", T: "tuh", U: "uh", V: "vvv", W: "wuh", X: "ks",
  Y: "yuh", Z: "zzz",
};

export function speakLetter(letter: string) {
  const l = letter.toUpperCase();
  speak(`${l}. ${PHONICS[l] ?? l}`);
}

let audioCtx: AudioContext | null = null;

export function getAudioCtx(): AudioContext | null {
  try {
    if (typeof window === "undefined") return null;
    if (!audioCtx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") void audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

export function playTone(freq: number, seconds = 0.5, type: OscillatorType = "triangle", volume = 0.4) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + seconds + 0.05);
  } catch {
    /* ignore */
  }
}

/** Little happy arpeggio when a child finishes something. */
export function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => {
    setTimeout(() => playTone(f, 0.45, "triangle", 0.35), i * 110);
  });
}

/** Soft "try again" sound — gentle, never punishing. */
export function playOops() {
  playTone(330, 0.25, "sine", 0.25);
  setTimeout(() => playTone(392, 0.3, "sine", 0.25), 130);
}
