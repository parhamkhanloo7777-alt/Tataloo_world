const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const trackTitle = document.getElementById('trackTitle');
const trackStatus = document.getElementById('trackStatus');
const progressBar = document.getElementById('progressBar');
const timeLabel = document.getElementById('timeLabel');
let selectedSource = '';

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '00:00';
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
playBtn.addEventListener('click', () => {
  if (!selectedSource) {
    trackStatus.textContent = 'ابتدا یک آهنگ دارای فایل صوتی انتخاب کن.';
    return;
  }
  if (audio.paused) audio.play(); else audio.pause();
});
audio.addEventListener('play', () => { playBtn.textContent = 'Ⅱ'; trackStatus.textContent = 'در حال پخش'; });
audio.addEventListener('pause', () => { playBtn.textContent = '▶'; if (!audio.ended) trackStatus.textContent = 'متوقف شده'; });
audio.addEventListener('timeupdate', () => {
  progressBar.style.width = audio.duration ? `${(audio.currentTime / audio.duration) * 100}%` : '0%';
  timeLabel.textContent = formatTime(audio.currentTime);
});
audio.addEventListener('ended', () => { playBtn.textContent = '▶'; trackStatus.textContent = 'پایان پخش'; });
