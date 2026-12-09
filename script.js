import { invitation } from './config.js';
const $ = selector => document.querySelector(selector);
document.querySelectorAll('[data-name]').forEach(node => node.textContent = invitation[node.dataset.name]);
document.querySelectorAll('[data-date]').forEach(node => node.textContent = invitation.dateLabel);
$('[data-invitation]').textContent = invitation.text;
document.title = invitation.groom + ' و' + invitation.bride + ' | دعوة خطوبة';
const preloader = $('#preloader'), opening = $('#opening'), hero = $('#heroVideo');
const music = $('#music'), site = $('#site');
let started = false, completed = false, timeout;
function finish() {
 if (completed) return;
 completed = true;
 clearTimeout(timeout);
 site.hidden = false;
 preloader.classList.add('fade-out');
 document.body.classList.remove('locked');
 document.body.style.overflow = '';
 if (!matchMedia('(prefers-reduced-motion: reduce)').matches) hero.play().catch(() => {});
 setTimeout(() => { preloader.hidden = true; opening.pause(); }, 900);
}
$('#open').addEventListener('click', () => {
 if (started) return;
 started = true;
 preloader.classList.add('started');
 music.volume = .65;
 music.play().catch(() => {});
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
 opening.play().catch(finish);
 timeout = setTimeout(finish, 14000);
});
opening.addEventListener('ended',finish);
opening.addEventListener('error', () => { if (started) finish(); });
$('#replay').addEventListener('click', () => {
 clearTimeout(timeout);
 music.pause(); hero.pause(); opening.pause();
 opening.currentTime = 0;
 preloader.hidden = false;
 preloader.classList.remove('started','fade-out');
 site.hidden = true;
 document.body.classList.add('locked');
 started = false; completed = false;
 window.scrollTo(0,0);
 $('#open').focus({preventScroll:true});
});
const target = Date.parse(invitation.date);
if (!Number.isFinite(target)) throw new Error('Set a valid engagement date in config.js');
function tick() {
 const total = Math.max(0,Math.floor((target-Date.now())/1000));
 const values={days:Math.floor(total/86400),hours:Math.floor(total/3600)%24,minutes:Math.floor(total/60)%60,seconds:total%60};
 document.querySelectorAll('[data-unit]').forEach(node => node.textContent = String(values[node.dataset.unit]).padStart(2,'0'));
}
tick(); setInterval(tick,1000);


const celebration = document.querySelector('.celebration');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
 let flowerFrame = 0;
 function updateFlowers() {
  flowerFrame = 0;
  const bounds = celebration.getBoundingClientRect();
  const progress = Math.max(-1,Math.min(1,(innerHeight / 2 - bounds.top) / innerHeight));
  celebration.style.setProperty('--flower-shift', (progress * 48).toFixed(1) + 'px');
 }
 window.addEventListener('scroll', () => {
  if (!flowerFrame) flowerFrame = requestAnimationFrame(updateFlowers);
 }, {passive:true});
 window.addEventListener('resize', updateFlowers);
}
