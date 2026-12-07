// 한 번 열면 인터넷 없이도 열리도록 파일을 저장해 두는 서비스 워커
const CACHE = 'eng-jobs-v6';
const CACHE_PREFIX = 'eng-jobs-';   // 같은 주소의 다른 앱 캐시는 건드리지 않는다
const FILES = [
  './', 'index.html', 'manifest.json', 'css/style.css', 'fonts/Jua.woff2', 'libs/confetti.js',
  'js/app.config.js', 'js/data.js', 'js/scenes.js', 'js/core.js', 'js/games1.js', 'js/games2.js',
  'js/games3.js', 'js/stickers.js', 'js/parent.js', 'js/start.js', 'js/app.js', 'js/single.js', 'sounds/correct.mp3',
  'sounds/pop.mp3', 'sounds/sparkle.mp3', 'sounds/tap.mp3', 'sounds/try-again.mp3', 'sounds/win.mp3', 'icons/icon-192.png',
  'icons/icon-512.png', 'images/bg/beach.webp', 'images/bg/farm.webp', 'images/bg/forest.webp', 'images/bg/home.webp', 'images/bg/jobs.webp',
  'images/bg/land.webp', 'images/bg/nature.webp', 'images/bg/night.webp', 'images/bg/savanna.webp', 'images/bg/skywater.webp', 'images/bg/town.webp',
  'images/bg/weather.webp', 'images/artist.webp',
  'images/builder.webp',
 
  'images/cleaner.webp',
  'images/cook.webp', 'images/delivery.webp', 'images/detective.webp', 'images/doctor.webp',
  'images/elephant.webp', 'images/rabbit-sleepy.webp', 'images/ui/back.webp', 'images/ui/home.webp', 'images/ui/play.webp', 'images/ui/settings.webp', 'images/ui/speaker.webp', 'images/ui/star.webp', 'images/factoryworker.webp', 'images/farmer.webp',
  'images/firefighter.webp',
  'images/girl.webp', 'images/goggles.webp', 'images/guard.webp',
  'images/hairdresser.webp', 'images/ice.webp',
  'images/lightning.webp',
  'images/mage.webp', 'images/mechanic.webp',
  'images/photographer.webp',
  'images/pilot.webp', 'images/policeofficer.webp',
  'images/rain.webp',
  'images/scientist.webp',
  'images/singer.webp',
  'images/snow.webp', 'images/sparkles.webp',
 
  'images/teacher.webp',
 
  'images/wind.webp',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // 인터넷이 되면 최신 파일, 안 되면 저장해 둔 파일을 쓴다
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {   // 브라우저가 저장해 둔 옛 파일 대신 늘 새 파일을 확인한다
    if (res.ok && new URL(e.request.url).origin === location.origin) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match(e.request)));
});
