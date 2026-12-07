const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const startMenu=$('#startMenu'),appWindow=$('#appWindow'),welcomeWindow=$('#welcomeWindow'),appTitle=$('#appTitle'),appContent=$('#appContent');
let activeEditorName='Notatka.txt';
$('#startButton').onclick=()=>startMenu.classList.toggle('hidden');
document.addEventListener('click',e=>{if(!startMenu.contains(e.target)&&!$('#startButton').contains(e.target))startMenu.classList.add('hidden');});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>openApp(b.dataset.open)));
$('#welcomeExplore').onclick=()=>openApp('about');
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('.window').classList.add('hidden'));
$$('[data-minimize]').forEach(b=>b.onclick=()=>b.closest('.window').classList.add('hidden'));
$$('[data-maximize]').forEach(b=>b.onclick=()=>{const w=b.closest('.window');w.classList.toggle('maximized');});
$('.show-desktop').onclick=()=>{$$('.window').forEach(w=>w.classList.add('hidden'));startMenu.classList.add('hidden');};
$('#powerButton').onclick=async()=>{if(confirm('Zamknąć NEXORA OS?'))await window.nexora.quit();};
$('#logoutButton').onclick=()=>{startMenu.classList.add('hidden');$$('.window').forEach(w=>w.classList.add('hidden'));welcomeWindow.classList.remove('hidden');};
$('#appSearch').addEventListener('input',e=>{$$('#startApps button').forEach(b=>b.style.display=b.textContent.toLowerCase().includes(e.target.value.toLowerCase())?'':'none');});
function openApp(name){startMenu.classList.add('hidden');appWindow.classList.remove('hidden');appWindow.classList.remove('maximized');let title='',html='';
if(name==='computer'){title='Komputer';html='<h2 class="panel-heading">Komputer</h2><p class="panel-sub">Informacje o urządzeniu i środowisku.</p><div class="tiles"><div class="tile"><b>System Windows</b><small>Pliki i aplikacje są obsługiwane przez Windows.</small></div><div class="tile"><b>NEXORA OS</b><small>Środowisko desktopowe AERO 2.1</small></div></div>';}
if(name==='files'){title='Pliki użytkownika';html='<h2 class="panel-heading">Pliki użytkownika</h2><p class="panel-sub">Otwórz dokument tekstowy z dysku.</p><button class="primary-btn" id="openFile">Otwórz plik…</button><p id="fileResult" class="panel-sub"></p>';}
if(name==='notepad'){title='Notatnik';html='<h2 class="panel-heading">Notatnik</h2><div class="editor-tools"><button class="primary-btn" id="openNote">Otwórz</button><button class="primary-btn" id="saveNote">Zapisz jako…</button></div><input id="noteName" class="note-name" value="Notatka.txt" aria-label="Nazwa pliku"><textarea id="noteText" class="note-editor" placeholder="Zacznij pisać..."></textarea><p class="panel-sub">Pliki są zapisywane na Twoim komputerze.</p>';}
if(name==='settings'){title='Ustawienia';html='<h2 class="panel-heading">Personalizacja</h2><p class="panel-sub">Zmień wygląd pulpitu NEXORA.</p><div class="settings-row"><span>Motyw</span><select id="themeSelect"><option value="blue">Aero Blue</option><option value="dark">Midnight</option><option value="light">Ice</option></select></div><div class="settings-row"><span>Tapeta</span><input type="color" id="wallColor" value="#062c5b"></div><div class="settings-row"><span>Przywróć wygląd</span><button class="toggle" id="resetTheme">Reset</button></div>';}
if(name==='about'){title='O systemie';html='<h2 class="panel-heading">NEXORA OS AERO 2.1</h2><p class="panel-sub">NEXORA SYSTEMS · Desktop Edition</p><div id="sysInfo" class="sys-info">Pobieranie informacji…</div>';}
appTitle.textContent=title;appContent.innerHTML=html;
if(name==='notepad'){$('#saveNote').onclick=saveNote;$('#openNote').onclick=openNote;}
if(name==='files')$('#openFile').onclick=async()=>{const f=await window.nexora.openText();if(f)$('#fileResult').textContent=`Otworzono: ${f.path}\n\n${f.text.slice(0,500)}`;};
if(name==='settings'){const saved=localStorage.getItem('nexoraTheme')||'blue';$('#themeSelect').value=saved;$('#themeSelect').onchange=e=>applyTheme(e.target.value);$('#wallColor').oninput=e=>{document.querySelector('.desktop').style.background=`radial-gradient(ellipse at 50% 48%,rgba(73,173,255,.55),transparent 42%),${e.target.value}`;localStorage.setItem('nexoraWall',e.target.value);};const c=localStorage.getItem('nexoraWall');if(c){$('#wallColor').value=c;$('#wallColor').dispatchEvent(new Event('input'));}$('#resetTheme').onclick=()=>{localStorage.removeItem('nexoraTheme');localStorage.removeItem('nexoraWall');applyTheme('blue');$('#wallColor').value='#062c5b';document.querySelector('.desktop').style.background='';};}
if(name==='about')window.nexora.systemInfo().then(i=>$('#sysInfo').innerHTML=`<p><b>System:</b> ${i.os}</p><p><b>Architektura:</b> ${i.arch}</p><p><b>Procesor:</b> ${i.cpu}</p><p><b>Rdzenie:</b> ${i.cores}</p><p><b>Pamięć RAM:</b> ${i.memory} GB</p><p><b>Użytkownik:</b> ${escapeHtml(i.user)}</p><p><b>Wersja:</b> 2.1</p>`);
}
async function saveNote(){const path=await window.nexora.saveText({name:$('#noteName').value,text:$('#noteText').value});if(path)$('#appStatus').textContent='Zapisano: '+path;}
async function openNote(){const f=await window.nexora.openText();if(f){$('#noteName').value=f.path.split(/[\\/]/).pop();$('#noteText').value=f.text;$('#appStatus').textContent='Otwarto plik';}}
function applyTheme(t){document.body.dataset.theme=t;localStorage.setItem('nexoraTheme',t);}function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const savedTheme=localStorage.getItem('nexoraTheme');if(savedTheme)applyTheme(savedTheme);
function clock(){ $('#clock').textContent=new Intl.DateTimeFormat('pl-PL',{hour:'2-digit',minute:'2-digit'}).format(new Date());}clock();setInterval(clock,10000);
