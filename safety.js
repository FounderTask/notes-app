/* ================= Lead Well: safety extras =================
   Home Screen + backup reminders, password-locked backups, the scene check-in timer, and discreet mode.
   Everything here runs on the phone; nothing is sent anywhere. */

const daysSince = iso => Math.floor((new Date(today() + 'T12:00:00') - new Date(iso + 'T12:00:00')) / 864e5);
const appName = () => getAcct()?.discreet ? 'Notes' : 'Lead Well';

/* ---------- 1. Home Screen + backup reminders ---------- */
let DEFERRED_INSTALL = null;   // Android/Chrome's own install prompt, when offered
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); DEFERRED_INSTALL = e; });
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const platform = () => (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) ? 'ios'
  : /Android/.test(navigator.userAgent) ? 'android' : 'other';

function installGuide() {
  const p = platform(), app = appName();
  const steps = p === 'ios' ? [`Tap the <b>Share</b> button (the square with an arrow) at the bottom of Safari.`, `Scroll down and tap <b>Add to Home Screen</b>.`, `Tap <b>Add</b>, then always open ${app} from the new icon.`]
    : p === 'android' ? [`Tap the <b>⋮</b> menu in Chrome.`, `Tap <b>Install app</b> or <b>Add to Home screen</b>.`, `Always open ${app} from the new icon.`]
    : [`Open this page on your phone: Safari on iPhone, Chrome on Android.`, `Choose <b>Add to Home Screen</b> from the browser's Share or ⋮ menu.`];
  return `
  <div class="callout danger"><strong>Your data can be deleted if you skip this</strong>Everything you put into ${app} lives only on this phone, with no copy anywhere else.
    ${p === 'ios' ? `On iPhone, Safari <b>deletes a website's data</b> if it isn't on your Home Screen and you don't open it for about 7 days.` : `Your browser can <b>delete it</b> if you clear browsing data or the phone runs low on space.`}
    Adding ${app} to your Home Screen, and keeping a backup, protects it.</div>
  ${needsTransfer() ? transferCard() : ''}
  ${isStandalone() ? `<div class="callout good"><strong>✓ You're on the Home Screen</strong>You're protected. Keep a backup too (Me → Back up).</div>` : `
  <div class="card"><b>${p === 'ios' ? 'On iPhone (Safari)' : p === 'android' ? 'On Android (Chrome)' : 'How to add it'}</b>
    <ol class="steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol>
    ${DEFERRED_INSTALL ? `<button class="btn" data-x="installNow">Install now</button>` : ''}
    ${p === 'ios' ? `<p style="font-size:13px;color:var(--muted);margin:6px 0 0">In Chrome or another browser on iPhone? Copy the link and open it in Safari first.</p>` : ''}
  </div>`}`;
}
function todayBanners() {
  const out = [];
  if (isStandalone()) D.installAck = true;
  if (needsTransfer() && !D.transferAt)
    out.push(`<div class="card banner danger"><div class="bi">📲</div><div class="bt"><b>Move ${appName()} to your Home Screen</b><small>On iPhone, the Home Screen icon can't see what's saved in Safari. Copy your account across so nothing is lost.</small></div>
      <div class="bb"><button class="btn sm" data-x="showInstall">How</button></div></div>`);
  else if (!D.installAck && (!D.installSnooze || daysSince(D.installSnooze) >= 2))
    out.push(`<div class="card banner danger"><div class="bi">📲</div><div class="bt"><b>Add ${appName()} to your Home Screen</b><small>If you don't, your phone may delete your data.</small></div>
      <div class="bb"><button class="btn sm" data-x="showInstall">How</button><button class="mini-x" data-x="snoozeInstall" aria-label="Later">✕</button></div></div>`);
  const age = daysSince(getAcct()?.created || today());
  if (age >= 7 && (!D.lastBackup || daysSince(D.lastBackup) >= 30) && (!D.backupSnooze || daysSince(D.backupSnooze) >= 7))
    out.push(`<div class="card banner"><div class="bi">💾</div><div class="bt"><b>Time for a backup</b><small>${D.lastBackup ? `Last one was ${daysSince(D.lastBackup)} days ago.` : `You haven't made one yet.`} It's locked with your password.</small></div>
      <div class="bb"><button class="btn sm" data-x="backupNow">Back up</button><button class="mini-x" data-x="snoozeBackup" aria-label="Later">✕</button></div></div>`);
  return out.join('');
}

/* ---------- 2. Password-locked backups ---------- */
async function openSealed(key, { iv, ct }) {
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, key, unb64(ct))));
}
function download(text, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function backupFile() {
  const acct = getAcct(), sealed = JSON.parse(await sealData(CRYPTO_KEY, D));
  return { app: 'leadwell-backup', v: 2, made: today(), salt: acct.salt, iter: acct.iter || ITER, discreet: !!acct.discreet, ...sealed };
}
async function exportBackup() {
  const file = await backupFile();
  download(JSON.stringify(file), `${file.discreet ? 'notes' : 'lead-well'}-backup-${today()}.json`);
  D.lastBackup = today(); D.backupSnooze = null; save();
  toast('Backup saved, locked with your password');
}
/* Returns { data, salt, iter, raw } for a locked backup, or { data, legacy: true } for an old unlocked one. Throws on a wrong password. */
async function openBackup(f, pw) {
  if (f?.app === 'leadwell-backup') {
    const raw = await deriveRaw(pw, unb64(f.salt), f.iter || ITER);
    return { data: await openSealed(await importRaw(raw), f), salt: f.salt, iter: f.iter || ITER, raw };
  }
  if (f && typeof f === 'object' && (f.profile || f.days || f.done || f.neg)) return { data: f, legacy: true };
  throw new Error('not a backup');
}
let RESTORE = null;   // { file, err } while restoring inside the app (Me)
function restoreCard() {
  if (!RESTORE) return '';
  const locked = RESTORE.file?.app === 'leadwell-backup';
  return `<div class="card hero-q" style="margin:8px 0">
    <b>Restore backup${RESTORE.file?.made ? ` from ${prettyDate(RESTORE.file.made)}` : ''}</b>
    <p style="font-size:14px;color:var(--muted);margin:6px 0 0">This replaces everything currently in ${appName()} on this phone. Your current password stays the same.</p>
    ${locked ? `<input type="password" id="rsPw" placeholder="The password this backup was made with" autocomplete="off" style="margin-top:10px">` : `<p style="font-size:14px;margin:8px 0 0">This is an older backup that isn't locked with a password.</p>`}
    ${RESTORE.err ? `<div class="callout danger" style="margin:8px 0 0">${esc(RESTORE.err)}</div>` : ''}
    <div class="row" style="gap:8px"><button class="btn green" data-x="restoreGo">Restore</button><button class="btn ghost" data-x="restoreCancel">Cancel</button></div>
  </div>`;
}
async function restoreInApp(btn) {
  try {
    btn.disabled = true; btn.textContent = 'Restoring…';
    const { data } = await openBackup(RESTORE.file, $('#rsPw')?.value || '');
    D = Object.assign(EMPTY(), data, { onboarded: true, partnerKey: data.partnerKey || D.partnerKey });
    migrate(); save(); RESTORE = null; toast('Backup restored ✓'); go('today');
  } catch { RESTORE.err = 'That password didn\'t open this backup.'; render(); }
}

/* ---------- iPhone: carry the account from Safari into the Home Screen app ----------
   iOS gives Home Screen web apps their own storage, separate from Safari's, so an account made in Safari
   is invisible to the icon. The user copies a password-locked code in Safari and pastes it in the icon. */
let TRANSFER = null;   // { copied } or { manual: code } after "Copy my account"
const needsTransfer = () => platform() === 'ios' && !isStandalone() && !!D && !!CRYPTO_KEY;
const TRANSFER_PREFIX = 'LEADWELL1:';
async function copyTransfer() {
  const code = backupFile().then(f => TRANSFER_PREFIX + btoa(JSON.stringify(f)));
  try {
    if (window.ClipboardItem && navigator.clipboard?.write)   // keeps the tap's permission while the code is prepared
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': code.then(c => new Blob([c], { type: 'text/plain' })) })]);
    else await navigator.clipboard.writeText(await code);
    TRANSFER = { copied: true }; toast('Account copied ✓');
  } catch { TRANSFER = { manual: await code }; }
  D.transferAt = today(); save(); render();
}
function readTransfer(text) {
  const t = String(text || '').replace(/\s+/g, '');
  const body = t.includes(TRANSFER_PREFIX) ? t.slice(t.indexOf(TRANSFER_PREFIX) + TRANSFER_PREFIX.length) : t;
  try { const f = JSON.parse(body.startsWith('{') ? body : atob(body)); if (f?.app === 'leadwell-backup') return f; } catch {}
  return null;
}
function transferCard() {
  const app = appName();
  return `<div class="card hero-q">
    <b>Bring your account with you</b>
    <p style="font-size:14.5px;margin:6px 0 0">On iPhone, the Home Screen icon keeps its own storage, separate from Safari. It won't see the account you made here until you move it across:</p>
    <ol class="steps">
      <li>Tap <b>Copy my account</b> below. It stays locked with your password.</li>
      <li>Add ${app} to your Home Screen (steps below), then open it from the new icon.</li>
      <li>Tap <b>Paste my account from Safari</b> and enter your password.</li>
    </ol>
    <button class="btn green" data-x="copyTransfer">${TRANSFER ? 'Copy it again' : 'Copy my account'}</button>
    ${TRANSFER?.copied ? `<div class="callout good" style="margin:10px 0 0"><strong>Copied ✓</strong>Now open ${app} from your Home Screen and paste it. Copy again right before you paste if you change anything here.</div>` : ''}
    ${TRANSFER?.manual ? `<p style="font-size:13.5px;margin:10px 0 6px">Your phone didn't let us copy automatically. Tap the box, choose <b>Select All</b>, then <b>Copy</b>:</p><textarea readonly rows="3" onclick="this.select()">${esc(TRANSFER.manual)}</textarea>` : ''}
  </div>`;
}

/* ---------- 3. Scene check-in timer ---------- */
let TICK = null, WAKE = null, AUDIO = null, NUDGE_T = null;
const fmtClock = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const timerPrefs = () => ({ every: 15, chime: false, ...(D.timerPrefs || {}) });
function startScene() {
  const p = timerPrefs(), planned = parseInt(D.plan?.length) || null;
  D.sceneTimer = { start: Date.now(), every: p.every, lastPrompt: Date.now(), restraintSince: null, lastRestraint: null, planned, plannedDone: false };
  save(); if (p.chime) chime(true); ensureTicker(); requestWake(); render();
}
function endScene() { D.sceneTimer = null; save(); stopTicker(); releaseWake(); hideNudge(); }
function ensureTicker() { if (!TICK && D?.sceneTimer) TICK = setInterval(tick, 1000); }
function stopTicker() { clearInterval(TICK); TICK = null; }
function tick() {
  const t = D?.sceneTimer; if (!t) { stopTicker(); return; }
  const now = Date.now();
  if (t.every && now - t.lastPrompt >= t.every * 60000) { t.lastPrompt = now; save(); nudge('Quiet check-in', 'A touch, a look, or a soft "Color?"'); }
  if (t.restraintSince) {
    const since = t.lastRestraint || t.restraintSince, gap = t.lastRestraint ? 10 : 15;
    if (now - since >= gap * 60000) { t.lastRestraint = now; save(); nudge('Restraint check', 'Hands warm? Any tingling or numbness? Two fingers under each cuff.', true); }
  }
  if (t.planned && !t.plannedDone && now - t.start >= t.planned * 60000) { t.plannedDone = true; save(); nudge('Planned time reached', 'Start winding down when it feels right.'); }
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set('tmClock', fmtClock(now - t.start));
  set('tmNext', t.every ? fmtClock(t.every * 60000 - (now - t.lastPrompt)) : 'off');
  set('tmRes', t.restraintSince ? fmtClock(now - t.restraintSince) : '');
  set('tmChip', fmtClock(now - t.start));
}
function nudge(title, text, urgent = false) {
  const n = document.getElementById('nudge');
  n.innerHTML = `<b>${esc(title)}</b><span>${esc(text)}</span>`; n.className = 'nudge show' + (urgent ? ' urgent' : '');
  if (navigator.vibrate) navigator.vibrate(urgent ? [60, 80, 60] : 50);
  if (timerPrefs().chime) chime();
  clearTimeout(NUDGE_T); NUDGE_T = setTimeout(hideNudge, urgent ? 30000 : 15000);
}
function hideNudge() { const n = document.getElementById('nudge'); if (n) n.className = 'nudge'; }
function chime(unlockOnly = false) {   // a very soft, short tone
  try {
    AUDIO ??= new (window.AudioContext || window.webkitAudioContext)();
    if (unlockOnly) { AUDIO.resume(); return; }
    const o = AUDIO.createOscillator(), g = AUDIO.createGain(), t = AUDIO.currentTime;
    o.type = 'sine'; o.frequency.value = 660; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    o.connect(g).connect(AUDIO.destination); o.start(t); o.stop(t + 0.65);
  } catch {}
}
async function requestWake() { try { WAKE = await navigator.wakeLock?.request('screen'); } catch {} }
function releaseWake() { try { WAKE?.release(); } catch {} WAKE = null; }

TOOLS.splice(2, 0, ['timer', '⏱️', 'Scene Timer', 'Quiet check-in nudges and restraint reminders']);
TOOL_VIEWS.timer = () => {
  const t = D.sceneTimer, p = timerPrefs(), iosNote = platform() === 'ios';
  if (!t) return `
    <p class="subtle" style="margin-top:4px">${isSub() ? 'Keeps time for both of you.' : `For the ${g('{dom}')}'s eyes only.`} It keeps time so you don't have to, and nudges you quietly, never often enough to pull you both out of the moment.</p>
    <div class="card">
      <ul style="margin:0;padding-left:18px;font-size:15px">
        <li><b>Check-in nudge</b> every ${p.every ? p.every + ' minutes' : '… (off)'}: a soft glow on screen${iosNote ? '' : ' and a tiny buzz'}. A touch, a look, or a quiet "Color?" is enough.</li>
        <li><b>Restraint reminder</b> when restraints are on: after 15 minutes, then every 10, to check hands and circulation.</li>
        <li><b>Planned length</b>: ${D.plan?.length ? `you planned "${esc(D.plan.length)}", so you'll get one nudge when you reach it.` : 'set a length in Plan a Scene to get one nudge when you reach it.'}</li>
        <li>The screen stays awake while the timer runs.</li>
      </ul>
    </div>
    <div class="card">
      <label class="f" style="margin-top:0">Check-in nudge</label>
      <select data-tp="every">${[[10, 'Every 10 minutes'], [15, 'Every 15 minutes (recommended)'], [20, 'Every 20 minutes'], [30, 'Every 30 minutes'], [0, 'Off (restraint reminders still on)']].map(([v, l]) => `<option value="${v}" ${p.every === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label class="check" style="border:0;margin-top:8px"><input type="checkbox" data-tp="chime" ${p.chime ? 'checked' : ''}><span>Soft chime too${iosNote ? ' (iPhones can\'t buzz from web apps, so this or keeping the phone in view helps)' : ''}</span></label>
    </div>
    <button class="btn" data-x="startScene">Start scene timer</button>`;
  return `
    <div class="timer-face"><small>Scene time</small><div id="tmClock">${fmtClock(Date.now() - t.start)}</div>
      <small>Next check-in: <b id="tmNext">${t.every ? fmtClock(t.every * 60000 - (Date.now() - t.lastPrompt)) : 'off'}</b></small></div>
    <button class="btn ${t.restraintSince ? 'danger' : 'ghost'}" data-x="toggleRestraint">${t.restraintSince ? `Restraints on · <span id="tmRes">${fmtClock(Date.now() - t.restraintSince)}</span><small style="display:block;font-weight:500;font-size:12.5px;opacity:.8">Tap when they're off</small>` : 'Restraints going on (start reminders)'}</button>
    <button class="btn ghost" data-x="checkedIn">I just checked in (reset nudge)</button>
    <div class="callout" style="margin-top:14px"><strong>Signals</strong>Green: keep going · Yellow: ease off · Red: stop everything${D.plan?.safeword ? ` · Your safeword: <b>${esc(D.plan.safeword)}</b>` : ''}${D.plan?.nonverbal ? ` · Nonverbal: <b>${esc(D.plan.nonverbal)}</b>` : ''}</div>
    <button class="btn" data-x="endScene">End scene</button>`;
};
TOOL_VIEWS.afterScene = () => `
  <div class="done-card card hero"><div class="big">♡</div><h2 style="margin-top:10px">Scene ended</h2>
  <p class="subtle" style="margin:0">Time to come back down together.</p></div>
  <div class="list">
    <div class="item" data-open-tool="aftercare" data-replace="1"><div class="ic emoji">🫶</div><div class="tx"><b>Your aftercare plan</b><small>What you each said you'd need</small></div><div class="chev">›</div></div>
    <div class="item" data-open-tool="debrief" data-replace="1"><div class="ic emoji">💬</div><div class="tx"><b>Debrief later</b><small>A day or so after, once you've both come down</small></div><div class="chev">›</div></div>
  </div>`;

/* ---------- 4. Discreet mode ---------- */
function setAcct(patch) { localStorage.setItem(ACCT, JSON.stringify({ ...getAcct(), ...patch })); }
function applyDiscreet() {
  const on = !!getAcct()?.discreet, set = (sel, attr, v) => { const e = document.querySelector(sel); if (e) e.setAttribute(attr, v); };
  document.title = on ? 'Notes' : 'Lead Well';
  set('link[rel="manifest"]', 'href', on ? 'manifest-notes.json' : 'manifest.json');
  set('link[rel="icon"]', 'href', on ? 'notes.svg' : 'icon.svg');
  set('link[rel="apple-touch-icon"]', 'href', on ? 'notes-180.png' : 'icon-180.png');
  set('meta[name="apple-mobile-web-app-title"]', 'content', on ? 'Notes' : 'Lead Well');
  set('meta[name="theme-color"]', 'content', on ? '#1c1c1e' : '#15131a');
}
function lockNow() {
  stopTicker(); releaseWake(); hideNudge();
  D = null; CRYPTO_KEY = null; OB = null; CHPW = false; RESTORE = null;
  loginScreen(); window.scrollTo(0, 0);
}
function discreetCard() {
  const on = !!getAcct()?.discreet;
  return `<div class="card">
    <label class="toggle-row"><span><b>Discreet mode</b><small>${on ? 'On' : 'Off'}</small></span><input type="checkbox" class="switch" data-x-discreet ${on ? 'checked' : ''}></label>
    <p style="font-size:14px;color:var(--muted);margin:10px 0 6px">When it's on:</p>
    <ul style="margin:0;padding-left:18px;font-size:14px">
      <li>The app calls itself <b>Notes</b>, with a plain notepad icon, in your browser tab and when you add it to your Home Screen.</li>
      <li>It asks for your <b>password every time</b> you open it ("Stay signed in" is turned off).</li>
      <li>It <b>locks itself</b> if you switch away for more than a minute, and blurs its preview in the app switcher.</li>
      <li>Tap <b>Notes 🔒</b> at the top of any screen to lock it instantly.</li>
      <li>Backup files get a plain name, and invites you send don't include your name.</li>
    </ul>
    <p style="font-size:13px;color:var(--muted);margin:10px 0 0">Already on your Home Screen? The icon there won't change by itself. To swap it: make a backup, remove the icon, then add it again from the browser. Removing it can erase its data, so <b>back up first</b>.</p>
  </div>`;
}

/* ---------- wiring ---------- */
let HIDDEN_AT = 0;
function initExtras() {
  applyDiscreet();
  const n = document.createElement('div'); n.id = 'nudge'; n.className = 'nudge'; n.onclick = hideNudge; document.body.appendChild(n);
  document.addEventListener('visibilitychange', () => {
    const discreet = !!getAcct()?.discreet;
    if (document.hidden) { HIDDEN_AT = Date.now(); if (discreet) document.body.classList.add('veil'); return; }
    document.body.classList.remove('veil');
    if (discreet && D && Date.now() - HIDDEN_AT > 60000) lockNow();
    if (D?.sceneTimer) requestWake();
  });
  document.addEventListener('click', async e => {
    const el = e.target.closest('[data-x]'); if (!el) return;
    switch (el.dataset.x) {
      case 'showInstall': go('me', 'install', { tab: S.tab, sub: S.sub }); break;
      case 'installNow': if (DEFERRED_INSTALL) { DEFERRED_INSTALL.prompt(); const r = await DEFERRED_INSTALL.userChoice; DEFERRED_INSTALL = null; if (r.outcome === 'accepted') { D.installAck = true; save(); toast('Installed ✓'); } render(); } break;
      case 'copyTransfer': copyTransfer(); break;
      case 'installAck': if (needsTransfer() && !D.transferAt) { toast('Tap "Copy my account" first'); break; } D.installAck = true; save(); toast('Great, your data is safer now'); go('today'); break;
      case 'snoozeInstall': D.installSnooze = today(); save(); render(); break;
      case 'backupNow': exportBackup().then(render); break;
      case 'snoozeBackup': D.backupSnooze = today(); save(); render(); break;
      case 'restoreGo': restoreInApp(el); break;
      case 'restoreCancel': RESTORE = null; render(); break;
      case 'startScene': if (!D.sceneTimer) startScene(); go('tools', 'timer'); break;
      case 'endScene': if (confirm('End the scene timer?')) { endScene(); go('tools', 'afterScene'); } break;
      case 'toggleRestraint': { const t = D.sceneTimer; t.restraintSince = t.restraintSince ? null : Date.now(); t.lastRestraint = null; save(); render(); break; }
      case 'checkedIn': D.sceneTimer.lastPrompt = Date.now(); save(); hideNudge(); toast('Nice. Next nudge reset'); break;
      case 'openTimer': go('tools', 'timer'); break;
      case 'quickLock': lockNow(); break;
    }
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.tp) { D.timerPrefs = { ...timerPrefs(), [el.dataset.tp]: el.type === 'checkbox' ? el.checked : +el.value }; if (el.dataset.tp === 'chime' && el.checked) chime(true); save(); render(); }
    if (el.dataset.xDiscreet !== undefined) {
      setAcct({ discreet: el.checked });
      if (el.checked) localStorage.removeItem(REMEMBER);
      applyDiscreet(); toast(el.checked ? 'Discreet mode on' : 'Discreet mode off'); render();
    }
  });
}
