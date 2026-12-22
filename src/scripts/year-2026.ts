const months = Array.from(document.querySelectorAll<HTMLButtonElement>('.month'));
let current = months.findIndex((month) => month.getAttribute('aria-pressed') === 'true');

function showMonth(index: number) {
  current = (index + months.length) % months.length;
  months.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === current));
    document.getElementById(button.getAttribute('aria-controls')!)!.hidden = i !== current;
  });
}
months.forEach((button, i) => {
  button.addEventListener('click', () => showMonth(i));
  button.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    showMonth(i + (event.key === 'ArrowRight' ? 1 : -1));
    months[current].focus();
  });
});
document.querySelector('.prev')!.addEventListener('click', () => showMonth(current - 1));
document.querySelector('.next')!.addEventListener('click', () => showMonth(current + 1));

const toggle = document.querySelector<HTMLButtonElement>('.toggle')!;
toggle.addEventListener('click', () => {
  const enabled = toggle.getAttribute('aria-pressed') !== 'true';
  toggle.setAttribute('aria-pressed', String(enabled));
  document.querySelectorAll<HTMLElement>('.sample em').forEach((el) => (el.hidden = !enabled));
});

// 只在读者主动点击后，用三个泛音合成一小段八音盒旋律。
const music = document.querySelector<HTMLButtonElement>('.melody')!;
if (window.AudioContext) music.hidden = false;
const score = [
  [50, 57, 66, 69, 76, 74, 69, 66],
  [47, 54, 62, 69, 73, 69, 66, 62],
  [43, 50, 59, 66, 69, 71, 74, 69],
  [45, 52, 61, 69, 64, 0, 61, 0],
  [54, 61, 69, 73, 76, 81, 78, 76],
  [47, 54, 62, 69, 74, 73, 69, 66],
  [43, 50, 59, 66, 71, 69, 66, 62],
  [45, 52, 61, 64, 69, 0, 0, 0],
];
let audio: AudioContext | undefined;
let timer: number | undefined;
let bar = 0;
let nextBar = 0;
function schedule(ctx: AudioContext) {
  if (nextBar < ctx.currentTime) nextBar = ctx.currentTime + 0.04;
  while (nextBar < ctx.currentTime + 1) {
    score[bar].forEach((note, i) => {
      if (!note) return;
      const at = nextBar + i * 0.39;
      [1, 2, 3.01].forEach((ratio, harmonic) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 440 * 2 ** ((note - 69) / 12) * ratio;
        gain.gain.setValueAtTime(0, at);
        gain.gain.linearRampToValueAtTime([0.07, 0.016, 0.005][harmonic], at + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 2.7 / (harmonic + 1));
        osc.connect(gain).connect(ctx.destination);
        osc.start(at);
        osc.stop(at + 2.75);
      });
    });
    bar = (bar + 1) % score.length;
    nextBar += 8 * 0.39;
  }
  timer = window.setTimeout(() => schedule(ctx), 450);
}
function label(playing: boolean) {
  music.setAttribute('aria-pressed', String(playing));
  music.title = playing ? '暂停八音盒' : '播放八音盒';
  music.setAttribute('aria-label', music.title);
}
async function pause() {
  window.clearTimeout(timer);
  label(false);
  if (audio?.state === 'running') await audio.suspend();
}
music.addEventListener('click', async () => {
  if (audio?.state === 'running') return pause();
  audio ??= new AudioContext();
  await audio.resume();
  window.clearTimeout(timer);
  schedule(audio);
  label(true);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) void pause();
});
export {};
