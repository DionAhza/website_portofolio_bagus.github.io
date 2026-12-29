const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menu HP
const tombol = document.getElementById('menu'), daftar = document.querySelector('nav ul');
if (tombol) {
  tombol.onclick = () => tombol.setAttribute('aria-expanded', daftar.classList.toggle('buka'));
  daftar.onclick = () => { daftar.classList.remove('buka'); tombol.setAttribute('aria-expanded', false); };
}

// Langit: bintang berkelip dan bintang jatuh
const c = document.getElementById('bintang'), x = c.getContext('2d');
let stars = [], meteor = null;
function ukur() {
  c.width = innerWidth; c.height = innerHeight;
  stars = Array.from({length: Math.min(220, innerWidth / 5)}, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    r: Math.random() * 1.5 + .3, f: Math.random() * 6 }));
  if (diam) gambar(0);
}
function gambar(t) {
  x.clearRect(0, 0, c.width, c.height);
  x.fillStyle = '#fff';
  for (const s of stars) {
    x.globalAlpha = .55 + .45 * Math.sin(t / 700 + s.f);
    const y = (s.y - scrollY * s.r * .15) % c.height;
    x.beginPath(); x.arc(s.x, y < 0 ? y + c.height : y, s.r, 0, 7); x.fill();
  }
  if (!meteor && Math.random() < .006) meteor = {x: Math.random() * c.width, y: 0, a: 1};
  if (meteor) {
    x.globalAlpha = meteor.a; x.strokeStyle = '#6ee7ff';
    x.beginPath(); x.moveTo(meteor.x, meteor.y); x.lineTo(meteor.x - 80, meteor.y - 40); x.stroke();
    meteor.x += 9; meteor.y += 4.5;
    if ((meteor.a -= .015) <= 0) meteor = null;
  }
  x.globalAlpha = 1;
  if (!diam) requestAnimationFrame(gambar);
}
addEventListener('resize', ukur); ukur();
if (!diam) requestAnimationFrame(gambar);

// Efek mengetik
const el = document.getElementById('ketik');
if (el && !diam) {
  const kata = ['web developer', 'pembuat antarmuka', 'pembelajar teknologi'];
  let k = 0, n = 0, maju = true;
  (function ketik() {
    n += maju ? 1 : -1;
    el.textContent = kata[k].slice(0, n);
    let jeda = maju ? 90 : 45;
    if (n === kata[k].length) { maju = false; jeda = 1600; }
    if (n === 0) { maju = true; k = (k + 1) % kata.length; }
    setTimeout(ketik, jeda);
  })();
}

// Muncul saat di-scroll
if (!diam && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('tampil'); io.unobserve(e.target); }
  }));
  document.querySelectorAll('section h2, .grid, .jalur').forEach(n => { n.classList.add('muncul'); io.observe(n); });
}
