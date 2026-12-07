const startButton = document.getElementById('startButton');
const startMenu = document.getElementById('startMenu');
const appWindow = document.getElementById('appWindow');
const appTitle = document.getElementById('appTitle');
const appContent = document.getElementById('appContent');
const welcomeWindow = document.getElementById('welcomeWindow');

startButton.addEventListener('click', () => startMenu.classList.toggle('hidden'));
document.addEventListener('click', e => {
  if (!startMenu.contains(e.target) && !startButton.contains(e.target)) startMenu.classList.add('hidden');
});
document.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => openApp(btn.dataset.open)));
document.getElementById('welcomeExplore').addEventListener('click', () => openApp('about'));
document.getElementById('powerButton').addEventListener('click', () => {
  startMenu.classList.add('hidden');
  appContent.innerHTML = '<h2 class="panel-heading">Sesja NEXORA OS</h2><p class="panel-sub">To jest demonstracyjny pulpit. Zamknij okno aplikacji, aby zakończyć.</p><button class="primary-btn" onclick="document.getElementById(\\'appWindow\\').classList.add(\\'hidden\\')">Wróć do pulpitu</button>';
  appTitle.textContent = 'Zasilanie';
  appWindow.classList.remove('hidden');
});
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('.window').classList.add('hidden')));
document.querySelectorAll('[data-minimize]').forEach(b => b.addEventListener('click', () => b.closest('.window').classList.add('hidden')));
document.querySelectorAll('[data-maximize]').forEach(b => b.addEventListener('click', () => {
  const w = b.closest('.window');
  w.classList.toggle('maximized');
  if (w.classList.contains('maximized')) { w.dataset.oldStyle = w.getAttribute('style') || ''; w.style.cssText = 'left:10px;top:10px;transform:none;width:calc(100vw - 20px);height:calc(100vh - 68px);'; }
  else { w.style.cssText = w.dataset.oldStyle; }
}));
document.querySelector('.show-desktop').addEventListener('click', () => {
  welcomeWindow.classList.add('hidden'); appWindow.classList.add('hidden'); startMenu.classList.add('hidden');
});
function openApp(name) {
  startMenu.classList.add('hidden');
  const pages = {
    computer: ['Komputer', '<h2 class="panel-heading">Komputer</h2><p class="panel-sub">Dostępne lokalizacje w środowisku NEXORA.</p><div class="tiles"><button class="tile"><b>▣ Dysk lokalny (C:)</b><small>Główny dysk systemowy</small></button><button class="tile"><b>▰ Biblioteki</b><small>Dokumenty, obrazy, muzyka i wideo</small></button></div>'],
    files: ['Pliki użytkownika', '<h2 class="panel-heading">Pliki użytkownika</h2><p class="panel-sub">Twoje przykładowe foldery.</p><div class="file-list"><div class="file-item">📁 Dokumenty</div><div class="file-item">🖼 Obrazy</div><div class="file-item">🎵 Muzyka</div><div class="file-item">🎬 Wideo</div><div class="file-item">⬇ Pobrane</div></div>'],
    settings: ['Panel sterowania', '<h2 class="panel-heading">Panel sterowania</h2><p class="panel-sub">Dostosuj środowisko NEXORA OS.</p><div class="settings-row"><span>Efekty Aero Glass</span><button class="toggle" data-toggle>Włączone</button></div><div class="settings-row"><span>Animacje okien</span><button class="toggle" data-toggle>Włączone</button></div><div class="settings-row"><span>Motyw</span><b>Classic Blue</b></div><div class="settings-row"><span>Wersja systemu</span><b>1.0 AERO 2</b></div>'],
    about: ['O systemie NEXORA', '<div class="about-card"><div class="about-logo">N</div><div><h2>NEXORA OS</h2><p>AERO 2 · Wersja 1.0<br>Desktop Edition<br><br>Futurystyczny pulpit inspirowany klasycznym stylem Aero.</p></div></div>']
  };
  const page = pages[name] || pages.about;
  appTitle.textContent = page[0];
  appContent.innerHTML = page[1];
  appWindow.classList.remove('hidden');
  appContent.querySelectorAll('[data-toggle]').forEach(btn => btn.addEventListener('click', () => btn.textContent = btn.textContent === 'Włączone' ? 'Wyłączone' : 'Włączone'));
}
function updateClock() {
  document.getElementById('clock').textContent = new Intl.DateTimeFormat('pl-PL', {hour:'2-digit', minute:'2-digit'}).format(new Date());
}
updateClock(); setInterval(updateClock, 15000);