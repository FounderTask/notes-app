/* ================= Lead Well: app logic ================= */

/* ---------- storage: everything is encrypted on this device with the user's own password ----------
   leadwell.acct  account record (salt only, no secrets)
   leadwell.data  all app data, AES-GCM encrypted with a key derived from the password (PBKDF2)
   leadwell.rk    the derived key, only if "Stay signed in on this phone" is on
   Nothing leaves the device except what the user sends in a partner link. */
const ACCT = 'leadwell.acct', DATA = 'leadwell.data', REMEMBER = 'leadwell.rk', LEGACY = 'leadwell.v1', ITER = 310000;
const EMPTY = () => ({ read: {}, neg: {}, negNote: {}, negText: {}, plan: {}, after: {}, journal: [], days: {}, extra: {}, mood: {}, ideas: {}, onboarded: false, profile: null, partnerKey: null });
let D = null, CRYPTO_KEY = null;
const b64 = buf => { const a = new Uint8Array(buf); let s = ''; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function deriveRaw(pw, salt, iterations = ITER) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, base, 256));
}
const importRaw = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
async function sealData(key, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(obj)));
  return JSON.stringify({ iv: b64(iv), ct: b64(ct) });
}
async function openData(key) {
  const { iv, ct } = JSON.parse(localStorage.getItem(DATA));
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, key, unb64(ct))));
}
/* save() is called everywhere; it re-encrypts the latest data in the background, one write at a time */
let saving = false, dirty = false;
function save() {
  if (!CRYPTO_KEY || !D) return;
  dirty = true; if (saving) return; saving = true;
  (async () => { try { while (dirty) { dirty = false; localStorage.setItem(DATA, await sealData(CRYPTO_KEY, D)); } } finally { saving = false; } })();
}
const getAcct = () => { try { return JSON.parse(localStorage.getItem(ACCT)); } catch { return null; } };
function wipeDevice() { for (const k of [ACCT, DATA, REMEMBER, LEGACY, 'lw.key']) localStorage.removeItem(k); D = null; CRYPTO_KEY = null; }

/* Bring data from earlier versions up to date */
function migrate() {
  if (D.done) {
    if (!Object.keys(D.days).length) for (const [d, r] of Object.entries(D.done)) D.days[d] = { p: { ...r }, q: { ...r, mode: r.mode === 'solo' ? 'skipped' : 'done' } };
    delete D.done;
  }
  for (const [dt, r] of Object.entries(D.extra)) if (r && r.date) D.extra[dt] = { p: { ...r } };
  if (D.profile && D.profile.dyn && !D.profile.dyns) { D.profile.dyns = [D.profile.dyn]; delete D.profile.dyn; }
  if (!D.partnerKey) D.partnerKey = b64u(crypto.getRandomValues(new Uint8Array(32)));
}

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
const prettyDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1700); }
const TYPE_LABEL = { solo: '◐ Solo', partner: '♡ With partner', reflect: '✎ Reflect' };
const KIND_LABEL = { p: '◐ Personal', q: '♡ With your partner' };

/* ---------- personalized plan (built from the profile) ---------- */
const dynById = id => DYNAMICS.find(x => x.id === id);
/* Role: 'd' = learning to lead (dominant), 's' = learning to follow (submissive). Older accounts are 'd'. */
const myRole = () => ((OB && OB.role) || D?.profile?.role) === 's' ? 's' : 'd';
const otherRole = r => r === 'd' ? 's' : 'd';
const RC = (r = myRole()) => ROLE_CONTENT[r];
const isSub = () => myRole() === 's';
const dynShort = d => (isSub() && SUB_DYN_SHORT[d.id]) || d.short;
/* GENDER.d is always the dominant's wording form, GENDER.s the submissive's */
const setGender = (me, them, r = myRole()) => { GENDER = r === 's' ? { d: formOf(them), s: formOf(me) } : { d: formOf(me), s: formOf(them) }; };
const selDyns = () => (D.profile?.dyns?.length ? D.profile.dyns : ['explore']).map(dynById).filter(Boolean);
const dynLabel = () => { const s = selDyns(); return s.map(d => d.emoji).join('') + ' ' + (s.length === 1 ? s[0].name : `${s.length} dynamics`); };

/* Interleave each chosen dynamic's tasks (learn → practice → fuller session) and spread
   them evenly across the flexible days. Unused flexible days keep their core task. */
function placeTasks(kind, slots, r) {
  const pools = selDyns().map(d => { const x = RC(r).dyn(d.id); return (kind === 'p' ? x.personal : x.partner).map(t => ({ ...t, dyn: d.id })); });
  const seq = [];
  for (let i = 0; i < 3; i++) for (const pool of pools) if (pool[i]) seq.push(pool[i]);
  const picks = seq.slice(0, slots.length), m = picks.length, out = {};
  picks.forEach((t, i) => { out[slots[m === 1 ? 0 : Math.round(i * (slots.length - 1) / (m - 1))]] = t; });
  return out;
}
function plan(r = myRole()) {
  const k = r + JSON.stringify(D.profile?.dyns);
  plan.c ??= {};
  return plan.c[k] ??= { p: placeTasks('p', P_SLOTS, r), q: placeTasks('q', Q_SLOTS, r) };
}
const gTask = t => ({ ...t, title: g(t.title), why: g(t.why), steps: t.steps.map(g), prompt: t.prompt && g(t.prompt), solo: t.solo && g(t.solo) });
const gIdea = i => ({ ...i, title: g(i.title), desc: g(i.desc), ex: i.ex && g(i.ex), steps: i.steps.map(g), safety: (i.safety || []).map(g) });
function dayTasks(day, r = myRole()) {
  const base = RC(r).days[day - 1], pl = plan(r), on = D.profile?.partner === 'onboard' ? RC(r).onboard[day] : null;
  const p = pl.p[day] ? { ...pl.p[day] } : { ...base.p };
  const q = pl.q[day] ? { ...pl.q[day] } : on?.q ? { ...base.q, ...on.q, partnerTailored: true } : { ...base.q };
  return { day, week: base.week, p: gTask(p), q: gTask(q) };
}
const tailoredList = () => DAYS.flatMap(b => { const t = dayTasks(b.day); return ['p', 'q'].filter(k => t[k].dyn || t[k].partnerTailored).map(k => ({ day: b.day, kind: k, ...t[k] })); });
function mods() {   // modules for chosen dynamics slot in right after "Starting Small"
  const sub = isSub();
  const list = sub ? MODULES.flatMap(m => m.id === 'mindset' ? SUB_MODULES : [m]) : [...MODULES];
  const at = list.findIndex(x => x.id === 'starting') + 1;
  list.splice(at, 0, ...selDyns().map(d => ({ ...d.module, mine: d,
    body: d.module.body + (sub && SUB_DYN_NOTES[d.id] ? `<h3>For you, as the submissive</h3>${SUB_DYN_NOTES[d.id]}` : '') })));
  return list;
}
const negList = () => negCats(selDyns().map(d => d.id));
let NEGTAB = 'mine', NEG_TOGETHER = false, LAST_LINK = '', PENDING = null;   // Negotiate screen state
const inviteLink = () => { const u = new URL('index.html', location.href); u.search = ''; u.hash = `join&k=${D.partnerKey}&as=${otherRole(myRole())}&d=${selDyns().map(d => d.id).filter(x => x !== 'explore').join(',')}&gd=${GENDER.d}&gs=${GENDER.s}${!getAcct()?.discreet && D.profile?.name ? `&n=${encodeURIComponent(D.profile.name)}` : ''}`; return u.href; };
const ongoingP = () => [...RC().ongP, ...selDyns().flatMap(d => d.ongoing.filter(t => t.type !== 'partner'))];
const ongoingQ = () => [...RC().ongQ, ...selDyns().flatMap(d => d.ongoing.filter(t => t.type === 'partner'))];
const dateHash = () => [...today()].reduce((a, c) => a + c.charCodeAt(0), 0);
const ongoingTask = kind => { const l = kind === 'p' ? ongoingP() : ongoingQ(); return gTask(l[dateHash() % l.length]); };

/* ---------- progress model ---------- */
const dayRec = d => D.days[d] || {};
const isComplete = d => { const r = dayRec(d); return !!(r.p && r.q); };
const completeDate = d => { const r = dayRec(d); return r.p && r.q ? (r.p.date > r.q.date ? r.p.date : r.q.date) : null; };
const nextDay = () => { for (const b of DAYS) if (!isComplete(b.day)) return b.day; return null; };
const finishedToday = () => DAYS.some(b => completeDate(b.day) === today()) || !!(D.extra[today()]?.p && D.extra[today()]?.q);
const completeCount = () => DAYS.filter(b => isComplete(b.day)).length;
function practicedDates() {
  const s = new Set();
  for (const r of Object.values(D.days)) for (const k of ['p', 'q']) if (r[k]) { if (r[k].mode !== 'skipped') s.add(r[k].date); if (r[k].doneOn) s.add(r[k].doneOn); }
  for (const [dt, r] of Object.entries(D.extra)) if (r.p || r.q) s.add(dt);
  return s;
}
function streak() {
  const s = practicedDates(); let d = s.has(today()) ? today() : addDays(today(), -1), n = 0;
  while (s.has(d)) { n++; d = addDays(d, -1); }
  return n;
}

/* ---------- navigation ---------- */
let S = { tab: 'today', sub: null, from: null };
let IDEA_RETURN = null;   // { id, y }: where the ideas list was when an idea was opened, so coming back lands there
function go(tab, sub = null, from = null) {
  S = { tab, sub, from }; render();
  const ret = tab === 'ideas' && !sub && IDEA_RETURN && document.querySelector(`[data-idea="${IDEA_RETURN.id}"]`);
  if (ret) window.scrollTo(0, IDEA_RETURN.y); else window.scrollTo(0, 0);
  if (tab !== 'ideas' || !sub) IDEA_RETURN = null;
}
function back() { if (S.from) { const f = S.from; S = { ...f, from: null }; render(); } else go(S.tab); }

/* ================= Views ================= */
const V = {};

/* ---------- Create account, edit profile, and the password screen ---------- */
let OB = null;   // { mode: 'create'|'edit', step: 1|2, name, gender, pgender, dyns, pw1, pw2, remember, adult, err }
const blankG = () => ({ id: '', text: '', form: '' });
function startCreate() {
  let legacy = null; try { legacy = JSON.parse(localStorage.getItem(LEGACY)); } catch {}
  const p = legacy?.profile || {};
  OB = { mode: 'create', step: 1, legacy, name: p.name || '', gender: p.gender || blankG(), pgender: p.partnerGender || blankG(),
    role: p.role || '', dyns: p.dyns || (p.dyn ? [p.dyn] : []), pw1: '', pw2: '', remember: true, adult: false, err: '' };
  joinOB(OB);
  render();
}
function startProfileEdit() {
  const p = D.profile || {};
  OB = { mode: 'edit', step: 1, name: p.name || '', gender: { ...blankG(), ...(p.gender || {}) }, pgender: { ...blankG(), ...(p.partnerGender || {}) }, dyns: [...(p.dyns || [])], err: '' };
  render(); window.scrollTo(0, 0);
}
const genderPicker = (who, gd, label, hint) => {
  const needsForm = gd.id && !GENDERS.find(x => x[0] === gd.id)?.[2];
  return `<label class="f">${label}${hint ? ` <span style="opacity:.7">${hint}</span>` : ''}</label>
    <div class="chip-wrap">${GENDERS.map(([id, l]) => `<button class="chip ${gd.id === id ? 'on' : ''}" data-g="${who}" data-gid="${id}">${l}</button>`).join('')}</div>
    ${gd.id === 'self' ? `<input type="text" data-gtext="${who}" maxlength="40" placeholder="How do you describe it?" value="${esc(gd.text)}" style="margin-top:8px">` : ''}
    ${needsForm ? `<p style="margin:10px 0 6px;font-size:13.5px;color:var(--muted)">Which wording fits ${who === 'me' ? 'you' : 'them'} best?</p>
      <div class="chip-wrap">${FORMS.map(([f, l, ex]) => `<button class="chip ${gd.form === f ? 'on' : ''}" data-g="${who}" data-gform="${f}">${l} <small style="opacity:.7">(${ex})</small></button>`).join('')}</div>` : ''}`;
};
function finishSetup() { OB = null; toast('Welcome to Day 1'); go('today'); }
async function restoreNewPhone(btn) {
  const f = OB.restore.file;
  try {
    btn.disabled = true; btn.textContent = 'Restoring…';
    const r = await openBackup(f, $('#obRsPw').value);
    CRYPTO_KEY = await importRaw(r.raw);
    D = Object.assign(EMPTY(), r.data, { onboarded: true }); migrate();
    localStorage.setItem(ACCT, JSON.stringify({ v: 1, salt: r.salt, iter: r.iter, created: today(), ...(f.discreet ? { discreet: true } : {}) }));
    localStorage.setItem(DATA, await sealData(CRYPTO_KEY, D));
    if ($('#obRsRem')?.checked && !f.discreet) localStorage.setItem(REMEMBER, b64(r.raw));
    applyDiscreet();
    localStorage.removeItem(LEGACY);
    OB = { mode: 'create', step: 4 };
    if (isStandalone()) { D.installAck = true; save(); finishSetup(); } else { toast('Backup restored ✓'); render(); window.scrollTo(0, 0); }
  } catch { OB.restore.err = OB.restore.transfer ? 'That password didn\'t open it. Use the password you made in Safari.' : 'That password didn\'t open this backup.'; onboarding(); }
}
function onboarding() {
  $('#topbar').style.display = 'none'; $('#tabbar').style.display = 'none';
  let html;
  if (OB.restore) html = `
    <img src="icon.svg" class="logo" alt="">
    <div class="big-title" style="font-size:30px">${OB.restore.transfer ? 'Open your account' : 'Restore your backup'}</div>
    <p class="subtle">${OB.restore.transfer ? 'Found your account from Safari. Enter your password to open it here.' : `Backup from ${OB.restore.file.made ? prettyDate(OB.restore.file.made) : 'earlier'}. Enter the password it was made with. That becomes your password on this phone.`}</p>
    <input type="password" id="obRsPw" placeholder="${OB.restore.transfer ? 'Your password' : 'Backup password'}" autocomplete="current-password">
    <label class="check" style="border:0;margin-top:8px"><input type="checkbox" id="obRsRem" checked><span>Stay signed in on this phone</span></label>
    ${OB.restore.err ? `<div class="callout danger" style="margin-bottom:0">${esc(OB.restore.err)}</div>` : ''}
    <button class="btn" data-ob="restoreGo">Restore</button>
    <button class="btn ghost" data-ob="restoreCancel">Back</button>`;
  else if (OB.step === 3) {
    const names = selDyns().map(d => `${d.emoji} ${d.name}`).join(', ');
    setGender(D.profile?.gender, D.profile?.partnerGender);
    html = `
    <div style="font-size:44px">💌</div>
    <div class="big-title" style="font-size:28px">Invite your partner</div>
    <p class="subtle">Send your partner their own private list of yes, maybe, and no. It opens already set up: your dynamics (${names}) are filled in, and everything is worded for their side. They just answer.</p>
    <div class="card"><ul style="margin:0;padding-left:18px;font-size:14.5px">
      <li>They create their own private account on their phone. They never see your answers or your password.</li>
      <li>Their answers come back to you as a private link, and appear side by side with yours.</li>
      <li>Send it in a private chat, and only if you've already talked about exploring this together.</li></ul></div>
    ${OB.invite && OB.invite.r !== 'cancelled' ? `<div class="callout good"><strong>${OB.invite.r === 'copied' ? 'Link copied' : OB.invite.r === 'shared' ? 'Invite sent ♡' : 'Copy the link below'}</strong>${OB.invite.r === 'copied' ? 'Paste it into a private chat with your partner.' : 'You can send a fresh one any time from Tools → Negotiate.'}</div>
      ${OB.invite.r === 'manual' ? `<input type="text" readonly value="${esc(OB.invite.link)}" onclick="this.select()">` : ''}
      <button class="btn" data-ob="toInstall">Continue</button>`
    : `<button class="btn green" data-ob="invite">Send invite to my partner</button>
      <button class="btn ghost" data-ob="toInstall">Skip for now</button>
      <p style="font-size:13px;color:var(--muted);text-align:center;margin-top:10px">You can send it later from Tools → Negotiate.</p>`}`;
  }
  else if (OB.step === 4) html = `
    <div style="font-size:44px">📲</div>
    <div class="big-title" style="font-size:28px">One last, important step</div>
    <p class="subtle">Put ${appName()} on your Home Screen so your phone doesn't delete your data.</p>
    ${installGuide()}
    <button class="btn green" data-ob="installed">${needsTransfer() ? 'Done, I copied it and added the icon' : 'I\'ve added it to my Home Screen'}</button>
    <button class="btn ghost" data-ob="laterInstall">Remind me later</button>
    <p style="font-size:13px;color:var(--muted);text-align:center;margin:10px 0 30px">Until you do, you'll see a reminder on the Today screen.</p>`;
  else if (OB.step === 1) {
    const create = OB.mode === 'create';
    html = `
    ${create ? `<img src="icon.svg" class="logo" alt="">` : `<button class="back-link" data-ob="back">‹ Back</button>`}
    <div class="big-title" style="font-size:30px">${create ? 'Create your account' : 'Edit your profile'}</div>
    ${create ? `<p class="subtle">Lead Well helps you build confidence in D/s, as the one who leads or the one who follows, one small step a day, with safety at the center. Everything stays on this phone, locked with your password.</p>` : ''}
    ${create && platform() === 'ios' && isStandalone() ? `<div class="card hero-q" style="margin-top:6px"><b>Already made an account in Safari?</b>
      <p style="font-size:14px;margin:6px 0 0">On iPhone the Home Screen icon can't see it. In Safari, open ${appName()} → <b>Me → Add to Home Screen</b> → <b>Copy my account</b>, then come back here.</p>
      <button class="btn green" data-ob="paste">Paste my account from Safari</button>
      ${OB.pasteBox ? `<p style="font-size:13.5px;margin:10px 0 6px">Long-press the box and tap <b>Paste</b>:</p><textarea id="obPaste" rows="3" placeholder="Paste here"></textarea><button class="btn" data-ob="pasteGo">Continue</button>` : ''}
    </div>` : ''}
    ${create && platform() === 'ios' && !isStandalone() ? `<div class="callout"><strong>Tip: add it to your Home Screen first</strong>On iPhone, the Home Screen icon keeps its own storage, separate from Safari. Add ${appName()} to your Home Screen now (Share → Add to Home Screen) and create your account from the icon, so everything lives in one place.</div>` : ''}
    ${create && OB.legacy ? `<div class="callout good"><strong>We found your progress from before</strong>It'll be kept and locked with your new password.</div>` : ''}
    ${OB.join ? joinSummary() : ''}
    ${create && !OB.join ? `<div class="section-label" style="margin-left:0">I'm learning to…</div>
    ${[['d', '🧭', 'Lead', 'I want to be the Dominant, and take the lead safely.'], ['s', '🕊️', 'Follow', 'I want to be the submissive, and let go with confidence.']].map(([r, e, n, d]) => `
      <button class="opt ${OB.role === r ? 'on' : ''}" data-ob-role="${r}" aria-pressed="${OB.role === r}">
        <span class="opt-emoji">${e}</span><span class="opt-tx"><b>${n}</b><small>${d}</small></span><span class="opt-check">${OB.role === r ? '✓' : ''}</span>
      </button>`).join('')}
    <p style="margin:8px 0 0;font-size:13px;color:var(--muted)">Your partner can use Lead Well too, from the other side. Your partner tasks match theirs day by day.</p>` : ''}
    <label class="f">Your name <span style="opacity:.7">(or a nickname)</span></label>
    <input type="text" data-ob-in="name" maxlength="30" placeholder="What should we call you?" value="${esc(OB.name)}" autocomplete="nickname">
    ${genderPicker('me', OB.gender, 'Your gender identity', '')}
    ${genderPicker('partner', OB.pgender, 'Your partner\'s gender identity', '(optional)')}
    <p style="margin:8px 0 0;font-size:13px;color:var(--muted)">Used to word titles and lists (for example Sir, Ma'am, or Mx), never shared.</p>
    ${OB.join ? '' : `<div class="section-label" style="margin-left:0">Which dynamics are you building?</div>
    <p class="subtle" style="margin-top:0;font-size:14px">Choose all that apply. Your daily tasks and lessons are tailored to them. You can change this any time.</p>
    ${DYNAMICS.map(d => { const on = OB.dyns.includes(d.id); return `
      <button class="opt ${on ? 'on' : ''}" data-ob-dyn="${d.id}" aria-pressed="${on}">
        <span class="opt-emoji">${d.emoji}</span><span class="opt-tx"><b>${d.name}</b><small>${dynShort(d)}</small></span><span class="opt-check">${on ? '✓' : ''}</span>
      </button>`; }).join('')}`}
    ${create ? `
    <div class="section-label" style="margin-left:0">Choose a password</div>
    <input type="password" data-ob-in="pw1" placeholder="Password (at least 6 characters)" value="${esc(OB.pw1)}" autocomplete="new-password">
    <input type="password" data-ob-in="pw2" placeholder="Type it again" value="${esc(OB.pw2)}" autocomplete="new-password" style="margin-top:8px">
    <p style="margin:8px 0 0;font-size:13px;color:var(--muted)">Lead Well has no server, so there's no "forgot password". Write it down somewhere safe.</p>
    <label class="check" style="border:0;margin-top:8px"><input type="checkbox" data-ob-chk="remember" ${OB.remember ? 'checked' : ''}><span>Stay signed in on this phone</span></label>
    <label class="check" style="border:0;padding-top:0"><input type="checkbox" data-ob-chk="adult" ${OB.adult ? 'checked' : ''}><span>I'm 18 or older, and I'm here to learn about consensual adult dynamics.</span></label>` : ''}
    ${OB.err ? `<div class="callout danger" style="margin-bottom:0">${esc(OB.err)}</div>` : ''}
    <button class="btn" data-ob="${create ? 'create' : 'next'}">${create ? 'Create account' : 'Continue'}</button>
    ${create ? `<p style="margin:14px 0 4px;font-size:13px;color:var(--muted);text-align:center">🔒 Your data never leaves this phone, except lists you choose to send your partner.</p>
    <button class="back-link" data-ob="restore" style="align-self:center;margin:8px 0 30px;color:var(--muted)">New phone? Restore from a backup</button>` : ''}`;
  } else if (OB.step === 2) {
    const chosen = OB.dyns.map(dynById);
    const tl = tailoredList();
    const focus = [...new Set(chosen.flatMap(d => d.focus))];
    html = `
    ${OB.mode === 'edit' ? `<button class="back-link" data-ob="back">‹ Back</button>` : ''}
    <div style="font-size:40px;letter-spacing:4px">${chosen.map(d => d.emoji).join('')}</div>
    <div class="big-title" style="font-size:28px">${OB.name ? esc(OB.name) + ', your' : 'Your'} plan is ready</div>
    <p class="subtle">Built for ${chosen.map(d => `<b style="color:var(--text)">${d.name}</b>`).join(' + ')}.</p>
    <div class="card">
      <div class="eyebrow">Every day</div>
      <p style="margin:6px 0 0;font-size:15px">◐ One personal task (5–15 min) and ♡ one partner task (5–20 min), for 30 days.</p>
      <div class="eyebrow" style="margin-top:18px">Your focus areas</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${focus.map(f => `<span class="tag solo">${f}</span>`).join('')}</div>
      <div class="eyebrow" style="margin-top:18px">Tailored for you (${tl.length} tasks)</div>
      <ul style="margin:8px 0 0;font-size:15px">${tl.map(t => `<li><b>Day ${t.day}</b> ${t.kind === 'p' ? '◐' : '♡'} ${esc(t.title)} ${t.dyn ? dynById(t.dyn).emoji : '✦'}</li>`).join('')}</ul>
      <div class="eyebrow" style="margin-top:18px">Added to Learn</div>
      <ul style="margin:8px 0 0;font-size:15px">${chosen.map(d => `<li>${d.module.title}</li>`).join('')}</ul>
    </div>
    ${chosen.length > 2 ? `<p style="font-size:14px;color:var(--muted)">With ${chosen.length} dynamics, each gets an intro and a practice. Pick fewer for deeper practice in each.</p>` : ''}
    <p style="font-size:14px;color:var(--muted)">The core safety, consent, and confidence practices stay the same for everyone. Where you are with your partner can be set under Me.</p>
    <button class="btn" data-ob="finish">${OB.mode === 'edit' ? 'Save changes' : 'Start Day 1'}</button>`;
  }
  $('#app').innerHTML = `<div class="onboard fade" style="justify-content:flex-start">${html}</div>`;
}
const profileFromOB = () => ({ ...(D?.profile || {}), role: myRole(), name: OB.name, gender: OB.gender.id ? OB.gender : null, partnerGender: OB.pgender.id ? OB.pgender : null, dyns: OB.dyns });
function validateProfile() {
  if (OB.mode === 'create' && !OB.role) return 'Choose whether you\'re learning to lead or to follow.';
  if (!OB.name) return 'Add a name or nickname.';
  if (!OB.gender.id) return 'Choose your gender identity (or "Prefer not to say").';
  for (const gd of [OB.gender, OB.pgender]) if (gd.id && !GENDERS.find(x => x[0] === gd.id)[2] && !gd.form) return 'Choose which wording fits best.';
  if (!OB.dyns.length) return 'Choose at least one dynamic.';
  return '';
}
async function createAccount() {
  OB.err = validateProfile();
  if (!OB.err && OB.pw1.length < 6) OB.err = 'Choose a password with at least 6 characters.';
  if (!OB.err && OB.pw1 !== OB.pw2) OB.err = 'The passwords don\'t match.';
  if (!OB.err && !OB.adult) OB.err = 'Please confirm you\'re 18 or older.';
  if (OB.err) { onboarding(); $('.callout.danger')?.scrollIntoView({ block: 'center' }); return; }
  const btn = $('[data-ob="create"]'); btn.disabled = true; btn.textContent = 'Creating your account…';
  const salt = crypto.getRandomValues(new Uint8Array(16)), raw = await deriveRaw(OB.pw1, salt);
  CRYPTO_KEY = await importRaw(raw);
  D = Object.assign(EMPTY(), OB.legacy || {});
  D.profile = { ...profileFromOB(), partner: OB.legacy?.profile?.partner || 'notyet', since: today() };
  D.onboarded = true; migrate();
  localStorage.setItem(ACCT, JSON.stringify({ v: 1, salt: b64(salt), iter: ITER, created: today() }));
  localStorage.setItem(DATA, await sealData(CRYPTO_KEY, D));
  if (OB.remember) localStorage.setItem(REMEMBER, b64(raw));
  localStorage.removeItem(LEGACY); localStorage.removeItem('lw.key');
  OB.pw1 = OB.pw2 = '';
  if (OB.join) return finishJoin();
  OB.step = 2; render(); window.scrollTo(0, 0);
}
$('#app').addEventListener('click', e => {
  if (!OB) return;
  const el = e.target.closest('[data-ob],[data-ob-dyn],[data-ob-role],[data-g]'); if (!el) return;
  const ds = el.dataset;
  if (ds.obDyn) {
    const id = ds.obDyn;
    if (id === 'explore') OB.dyns = OB.dyns.includes('explore') ? [] : ['explore'];   // "Not sure yet" stands alone
    else { OB.dyns = OB.dyns.filter(x => x !== 'explore'); OB.dyns = OB.dyns.includes(id) ? OB.dyns.filter(x => x !== id) : [...OB.dyns, id]; }
    document.querySelectorAll('[data-ob-dyn]').forEach(b => { const on = OB.dyns.includes(b.dataset.obDyn); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.querySelector('.opt-check').textContent = on ? '✓' : ''; });
    return;
  }
  if (ds.obRole) { OB.role = ds.obRole; const y = scrollY; onboarding(); window.scrollTo(0, y); return; }
  if (ds.g) {
    const gd = ds.g === 'me' ? OB.gender : OB.pgender;
    if (ds.gid) { const same = gd.id === ds.gid; gd.id = same ? '' : ds.gid; gd.form = same ? '' : (GENDERS.find(x => x[0] === ds.gid)[2] || ''); if (ds.gid !== 'self') gd.text = ''; }
    if (ds.gform) gd.form = ds.gform;
    const y = scrollY; onboarding(); window.scrollTo(0, y); return;
  }
  if (ds.ob === 'create') { createAccount(); return; }
  if (ds.ob === 'restore') { $('#importFile').click(); return; }
  if (ds.ob === 'paste' || ds.ob === 'pasteGo') {
    (async () => {
      let text = ds.ob === 'pasteGo' ? $('#obPaste')?.value : null;
      if (text == null) { try { text = await navigator.clipboard.readText(); } catch { OB.pasteBox = true; onboarding(); return; } }
      const f = readTransfer(text);
      if (!f) { OB.pasteBox = true; onboarding(); toast(text ? 'That isn\'t an account code. Copy it again in Safari.' : 'Nothing copied yet'); return; }
      OB.restore = { file: f, err: '', transfer: true }; OB.pasteBox = false; render(); window.scrollTo(0, 0);
    })(); return;
  }
  if (ds.ob === 'restoreCancel') { OB.restore = null; render(); return; }
  if (ds.ob === 'restoreGo') { restoreNewPhone(el); return; }
  if (ds.ob === 'invite') {
    const link = inviteLink();
    shareOrCopy(link, 'Your list', getAcct()?.discreet ? 'Here\'s something for you to fill in:' : 'I\'d love to explore this with you. This sets up your own private Lead Well, with your list ready to fill in:').then(r => {
      if (r !== 'cancelled') { D.partnerList = { ...(D.partnerList || {}), sentAt: today() }; D.profile.partner = 'onboard'; save(); }
      OB.invite = { r, link }; onboarding();
    }); return;
  }
  if (ds.ob === 'toInstall') { if (isStandalone()) { D.installAck = true; save(); finishSetup(); } else { OB.step = 4; render(); window.scrollTo(0, 0); } return; }
  if (ds.ob === 'installed') { if (needsTransfer() && !D.transferAt) { toast('Tap "Copy my account" first'); return; } D.installAck = true; save(); finishSetup(); return; }
  if (ds.ob === 'laterInstall') { finishSetup(); return; }   // the Today banner keeps reminding until it's done
  if (ds.ob === 'next') { OB.err = validateProfile(); if (OB.err) { onboarding(); return; } OB.step = 2; setGender(OB.gender, OB.pgender); render(); window.scrollTo(0, 0); return; }
  if (ds.ob === 'back') { if (OB.step === 2) OB.step = 1; else { OB = null; go('me'); return; } render(); return; }
  if (ds.ob === 'finish') {
    const wasEdit = OB.mode === 'edit', changed = wasEdit && JSON.stringify(D.profile.dyns) !== JSON.stringify(OB.dyns);
    if (!wasEdit) { OB.step = 3; render(); window.scrollTo(0, 0); return; }
    D.profile = profileFromOB(); save();
    OB = null; toast(changed ? 'Plan rebuilt for your dynamics' : 'Profile saved');
    go('me');
  }
});
$('#app').addEventListener('input', e => {
  if (!OB) return;
  const ds = e.target.dataset;
  if (ds.obIn) OB[ds.obIn] = ds.obIn === 'name' ? e.target.value.trim() : e.target.value;
  if (ds.obChk) OB[ds.obChk] = e.target.checked;
  if (ds.gtext) (ds.gtext === 'me' ? OB.gender : OB.pgender).text = e.target.value.trim();
});

/* The password screen */
function loginScreen(err = '') {
  $('#topbar').style.display = 'none'; $('#tabbar').style.display = 'none';
  $('#app').innerHTML = `
  <div class="onboard fade">
    <img src="${getAcct()?.discreet ? 'notes.svg' : 'icon.svg'}" class="logo" alt="">
    <div class="big-title" style="font-size:30px">${getAcct()?.discreet ? 'Notes' : 'Welcome back'}</div>
    <p class="subtle">Enter your password to open ${appName()}.</p>
    <form id="loginForm" autocomplete="off">
      <input type="password" id="loginPw" placeholder="Password" autocomplete="current-password" autofocus>
      ${getAcct()?.discreet ? '' : `<label class="check" style="border:0;margin-top:8px"><input type="checkbox" id="loginRem" checked><span>Stay signed in on this phone</span></label>`}
      ${err ? `<div class="callout danger" style="margin:4px 0 0">${esc(err)}</div>` : ''}
      <button class="btn" id="loginBtn">Unlock</button>
    </form>
    <button class="back-link" id="forgot" style="align-self:center;margin-top:18px;color:var(--muted)">Forgot your password?</button>
  </div>`;
  $('#loginForm').onsubmit = async e => {
    e.preventDefault();
    const btn = $('#loginBtn'); btn.disabled = true; btn.textContent = 'Unlocking…';
    try { const a = getAcct(); await unlock(await deriveRaw($('#loginPw').value, unb64(a.salt), a.iter || ITER), !a.discreet && $('#loginRem')?.checked); }
    catch { loginScreen('That password didn\'t work.'); }
  };
  $('#forgot').onclick = () => {
    if (confirm(appName() + ' has no server, so your password can\'t be recovered or reset.\n\nYou can erase it from this phone and start fresh, then restore a backup if you have one. This permanently deletes all your progress, notes, and lists. Erase and start over?')) { wipeDevice(); startCreate(); }
  };
}
async function unlock(raw, remember) {
  const key = await importRaw(raw), data = await openData(key);   // throws on a wrong password
  CRYPTO_KEY = key; D = Object.assign(EMPTY(), data); migrate();
  if (remember) localStorage.setItem(REMEMBER, b64(raw)); else localStorage.removeItem(REMEMBER);
  S = { tab: 'today', sub: null, from: null }; render(); processHeld(); processJoin();
  if (D.sceneTimer) { ensureTicker(); requestWake(); }
}
async function boot() {
  if (!getAcct()) return startCreate();
  const rk = localStorage.getItem(REMEMBER);
  if (rk) { try { await unlock(unb64(rk), true); return; } catch { localStorage.removeItem(REMEMBER); } }
  loginScreen();
}

/* ---------- Task card (personal or partner) ---------- */
function taskCard(t, { day, kind, mode }) {
  const rec = day === 'ongoing' ? D.extra[today()]?.[kind] : D.days[day]?.[kind];
  const readOnly = mode === 'preview';
  const mod = t.module && mods().find(x => x.id === t.module);
  const id = `${day}-${kind}`;
  const dy = t.dyn && dynById(t.dyn);
  const typeTag = kind === 'q' ? '' : `<span class="tag ${t.type}">${TYPE_LABEL[t.type]}</span>`;
  if (mode === 'today' && rec && rec.mode !== 'skipped') return `
  <div class="card compact fade" ${day === 'ongoing' ? '' : `data-day="${day}" data-locked="0"`}>
    <div class="ck">✓</div>
    <div class="tx"><div class="eyebrow ${kind === 'q' ? 'eq' : ''}">${KIND_LABEL[kind]}</div><b>${esc(t.title)}</b></div>
    ${day === 'ongoing' ? '' : '<div class="chev">›</div>'}
  </div>`;
  return `
  <div class="card ${kind === 'q' ? 'hero-q' : 'hero'} fade ${rec ? 'is-done' : ''}">
    <div class="eyebrow ${kind === 'q' ? 'eq' : ''}">${KIND_LABEL[kind]}${rec ? ' · ✓' : ''}</div>
    <h2>${esc(t.title)}</h2>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      ${typeTag}<span class="tag time">⏱ ${t.min} min</span>
      ${dy ? `<span class="tag mine">${dy.emoji} ${dy.name}</span>` : t.partnerTailored ? '<span class="tag mine">✦ Tailored for you</span>' : ''}
    </div>
    <p style="margin:14px 0 4px;color:var(--muted);font-size:15px">${esc(t.why)}</p>
    <ol class="steps">${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    ${kind === 'q' && typeof day === 'number' ? `<div class="pair">↔ <span>${isSub() ? `Your ${esc(g('{dom}'))}'s side today` : 'Your partner\'s side today'}: <b>${esc(dayTasks(day, otherRole(myRole())).q.title)}</b><small>If they use Lead Well too and are on Day ${day}.</small></span></div>` : ''}
    ${kind === 'q' && !rec && !readOnly ? `<div class="callout good"><strong>Only with their consent</strong>Ask first. If your partner isn't up for it today, that's a complete answer. Tap "Not today", and your day still counts.</div>` : ''}
    ${mod || t.tool ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px">
      ${mod ? `<button class="btn ghost sm" data-open-module="${mod.id}">📖 ${esc(mod.title)}</button>` : ''}
      ${t.tool ? `<button class="btn ghost sm" data-open-tool="${t.tool}">🧰 Open tool</button>` : ''}</div>` : ''}
    ${readOnly ? '' : `
      ${t.prompt || day === 'ongoing' ? `<label class="f">${esc(t.prompt || 'Notes (optional)')}</label>
      <textarea id="note-${id}" placeholder="Just for you, saved on this device">${esc(rec?.note)}</textarea>` : ''}
      ${rec ? (rec.mode === 'skipped'
          ? `<div class="callout" style="margin-bottom:0"><strong>Not today (${prettyDate(rec.date)})</strong>That's okay. Come back to it whenever you're both up for it.</div>
             <button class="btn green" data-complete="${id}" data-mode="done">We did it</button>`
          : `<div class="callout good" style="margin-bottom:0"><strong>✓ Completed ${prettyDate(rec.doneOn || rec.date)}</strong>You can update your notes any time.</div>`)
          + (t.prompt || day === 'ongoing' ? `<button class="btn ghost" data-save-note="${id}">Save notes</button>` : '') :
        kind === 'q' ? `<div class="row" style="gap:8px"><button class="btn green" data-complete="${id}" data-mode="done">Done together</button><button class="btn ghost" data-complete="${id}" data-mode="skipped">Not today</button></div>`
          : `<button class="btn" data-complete="${id}" data-mode="done">Mark complete</button>`}
    `}
  </div>`;
}

/* ---------- Today ---------- */
V.today = () => {
  const nd = nextDay(), fin = finishedToday(), m = D.mood[today()];
  const hour = new Date().getHours();
  const hi = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const curWeek = nd ? DAYS[nd - 1].week : 5;
  const weekDays = DAYS.filter(b => b.week === curWeek);

  let main;
  if (fin) {
    const up = nd ? dayTasks(nd) : null;
    main = `<div class="card hero done-card fade">
      <div class="big">✓</div>
      <h2 style="margin-top:12px">Today's practice is done</h2>
      <p class="subtle" style="margin:0">Small steps, done consistently, are how confidence grows. See you tomorrow.</p>
      ${up ? `<p style="margin:16px 0 0;font-size:14px;color:var(--muted);text-align:left">Tomorrow · Day ${up.day}<br>◐ <b style="color:var(--text)">${esc(up.p.title)}</b><br>♡ <b style="color:var(--text)">${esc(up.q.title)}</b></p>` : ''}
    </div>`;
  } else if (nd) {
    const t = dayTasks(nd), r = dayRec(nd), n = (r.p ? 1 : 0) + (r.q ? 1 : 0);
    main = `<div class="day-head"><b>Day ${nd} of 30</b><span>${n}/2 done</span></div>`
      + taskCard(t.p, { day: nd, kind: 'p', mode: 'today' }) + taskCard(t.q, { day: nd, kind: 'q', mode: 'today' });
  } else {
    const e = D.extra[today()] || {}, n = (e.p ? 1 : 0) + (e.q ? 1 : 0);
    main = `<div class="card" style="text-align:center"><div class="eyebrow">Path complete 🎉</div><p class="subtle" style="margin:6px 0 0">You finished all 30 days. Here are today's rotating practices to keep your skills sharp.</p></div>
      <div class="day-head"><b>Daily practice</b><span>${n}/2 done</span></div>`
      + taskCard(ongoingTask('p'), { day: 'ongoing', kind: 'p', mode: 'today' }) + taskCard(ongoingTask('q'), { day: 'ongoing', kind: 'q', mode: 'today' });
  }

  return `
  <div class="big-title">${hi}${D.profile?.name ? ', ' + esc(D.profile.name) : ''}</div>
  <p class="subtle"><span class="dyn-chip" data-action="editProfile">${dynLabel()}</span><br>${prettyDate(today())}${nd ? ` · Week ${curWeek}: ${RC().weeks[curWeek - 1].title}` : ''}</p>
  ${nd ? `<div class="week-dots">${weekDays.map(b => `<i class="${isComplete(b.day) ? 'done' : b.day === nd ? 'now' : ''}"></i>`).join('')}</div>` : ''}
  ${linkBanner()}${todayBanners()}

  <div class="card">
    <b>How confident do you feel ${isSub() ? 'in your submission' : 'as a leader'} today?</b>
    <div class="scale">${[['😟', 'Shaky'], ['😕', 'Unsure'], ['😐', 'Okay'], ['🙂', 'Good'], ['😎', 'Strong']].map(([e, l], i) =>
      `<button data-mood="${i + 1}" class="${m === i + 1 ? 'on' : ''}">${e}<span>${l}</span></button>`).join('')}</div>
  </div>

  ${main}

  <div class="section-label">Your progress</div>
  <div class="stats">
    <div class="stat"><b>${practicedDates().size}</b><span>days practiced</span></div>
    <div class="stat"><b>${streak()}</b><span>day streak</span></div>
    <div class="stat"><b>${completeCount()}/30</b><span>days complete</span></div>
  </div>
  <p style="font-size:13px;color:var(--muted);text-align:center;margin-top:14px">Missed a day? That's fine. Pick up where you left off. Consistency matters, perfection doesn't.</p>`;
};

/* ---------- Path ---------- */
V.path = () => {
  const nd = nextDay(), fin = finishedToday();
  if (S.sub) {
    const day = +S.sub, t = dayTasks(day);
    const open = isComplete(day) || (day === nd && !fin);
    return `
    <div class="eyebrow" style="margin-top:4px">Week ${t.week} · ${RC().weeks[t.week - 1].title}</div>
    <div class="big-title" style="font-size:28px">Day ${day}</div>
    ${open ? '' : `<div class="callout"><strong>Unlocks tomorrow</strong>One day at a time gives each practice time to sink in. Here's a preview.</div>`}
    ${taskCard(t.p, { day, kind: 'p', mode: open ? 'path' : 'preview' })}
    ${taskCard(t.q, { day, kind: 'q', mode: open ? 'path' : 'preview' })}`;
  }
  const names = selDyns().map(d => `${d.emoji} ${d.name}`).join(', ');
  return `
  <div class="big-title">Your Path</div>
  <p class="subtle">30 days, two tasks a day, tailored for ${names}${isSub() ? ', from the submissive\'s side' : ''}. Each day's partner task matches your partner's for the same day, if they use Lead Well too.</p>
  <div class="progress"><div style="width:${completeCount() / 30 * 100}%"></div></div>
  ${RC().weeks.map(w => `
    <div class="section-label">Week ${w.n} · ${w.title}</div>
    <p style="font-size:14px;color:var(--muted);margin:0 4px 6px">${w.blurb}</p>
    <div class="list">${DAYS.filter(b => b.week === w.n).map(b => {
      const t = dayTasks(b.day), r = dayRec(b.day), done = isComplete(b.day);
      const isNow = b.day === nd && !fin, isNext = b.day === nd && fin, locked = !done && !isNow && !isNext;
      const line = k => { const x = t[k], rk = r[k]; const mark = rk ? (rk.mode === 'skipped' ? '–' : '✓') : (k === 'p' ? '◐' : '♡');
        const tag = !rk && x.dyn ? ' ' + dynById(x.dyn).emoji : !rk && x.partnerTailored ? ' ✦' : '';
        return `<small class="ln">${mark} ${esc(rk?.title || x.title)}${tag}</small>`; };
      const status = isNow ? ` · <span style="color:var(--accent)">Today${r.p || r.q ? ' (1/2)' : ''}</span>` : isNext ? ' · Tomorrow' : '';
      return `<div class="item ${locked ? 'locked' : ''}" data-day="${b.day}" data-locked="${locked ? 1 : 0}">
        <div class="ic ${done ? 'done' : isNow ? 'now' : ''}">${done ? '✓' : b.day}</div>
        <div class="tx"><b style="font-size:14px;color:var(--muted)">Day ${b.day}${status}</b>${line('p')}${line('q')}</div>
        <div class="chev">${locked ? '🔒' : '›'}</div></div>`;
    }).join('')}</div>`).join('')}`;
};

/* ---------- Learn ---------- */
V.learn = () => {
  if (S.sub) {
    const M = mods(), m = M.find(x => x.id === S.sub), i = M.indexOf(m), nx = M[i + 1];
    return `
    <div class="eyebrow" style="margin-top:4px">${m.mine ? `${m.mine.emoji} Your dynamic · ` : ''}Module ${i + 1} of ${M.length}</div>
    <div class="big-title" style="font-size:28px">${m.title}</div>
    <div class="card">${m.body}</div>
    ${RESOURCES[m.id]?.length ? `<div class="card"><b>Online resources</b>
      ${RESOURCES[m.id].map(r => `<a class="res" href="${esc(r.u)}" target="_blank" rel="noopener noreferrer"><span>${esc(r.n)} ↗</span><small>${esc(r.d)}</small><em>${esc(new URL(r.u).hostname.replace(/^www\./, ''))}</em></a>`).join('')}
      <p style="margin:10px 0 0;font-size:12.5px;color:var(--muted)">These open outside Lead Well. We don't control their content, and nothing from your account is shared with them.</p></div>` : ''}
    ${COMMUNITIES[m.id]?.length ? `<div class="card"><b>Online communities</b>
      ${COMMUNITIES[m.id].map(r => `<a class="res" href="${esc(r.u)}" target="_blank" rel="noopener noreferrer"><span>${esc(r.n)} ↗</span><small>${esc(r.d)}</small><em>${esc(new URL(r.u).hostname.replace(/^www\./, ''))}</em></a>`).join('')}
      <div class="callout warn" style="margin-bottom:0"><strong>Staying safe in online communities</strong><ul>${COMMUNITY_TIPS.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></div>` : ''}
    ${m.quiz ? `<div class="card"><b>Check your understanding</b><p>${m.quiz.q}</p>
      ${m.quiz.opts.map((o, k) => `<button class="quiz-opt" data-q="${k}">${esc(o)}</button>`).join('')}
      <div id="qfb" style="margin-top:8px;font-size:15px"></div></div>` : ''}
    <button class="btn ${D.read[m.id] ? 'ghost' : ''}" data-mark-read="${m.id}">${D.read[m.id] ? '✓ Completed' : 'Mark as complete'}</button>
    ${nx && !S.from ? `<button class="btn ghost" data-open-module="${nx.id}" data-replace="1">Next: ${nx.title} →</button>` : ''}`;
  }
  const M = mods(), n = M.filter(m => D.read[m.id]).length;
  return `
  <div class="big-title">Learn</div>
  <p class="subtle">${n} of ${M.length} modules complete</p>
  <div class="progress"><div style="width:${n / M.length * 100}%"></div></div>
  <div class="list" style="margin-top:16px">${M.map((m, i) => `
    <div class="item" data-open-module="${m.id}" data-replace="1">
      <div class="ic ${D.read[m.id] ? 'done' : ''}">${D.read[m.id] ? '✓' : i + 1}</div>
      <div class="tx"><b>${m.title}</b><small>${m.mine ? `<span style="color:var(--accent)">${m.mine.emoji} Picked for your dynamic</span> · ` : ''}${m.blurb}</small></div><div class="chev">›</div></div>`).join('')}</div>`;
};

/* ---------- Ideas: hands-on activities to try, with a log of how each went ---------- */
let IF = { cat: 'all', mine: true, status: 'all' };   // list filters
let ILOG = { me: 0, them: 0 };                          // in-progress log ratings
const FEEL = [['😟', 'Not good'], ['😕', 'Meh'], ['😐', 'Okay'], ['🙂', 'Good'], ['🤩', 'Amazing']];
const AGAIN = { yes: 'Yes, definitely', changes: 'Maybe, with changes', no: 'Not for us' };
const ideaSet = () => isSub() ? SUB_IDEAS : IDEAS;
const ideaRec = id => D.ideas[id] || { fav: false, tries: [] };
const fmtMin = m => m >= 20160 ? `${Math.round(m / 10080)} weeks` : m >= 10080 ? 'a week' : m >= 2880 ? `${Math.round(m / 1440)} days` : m >= 480 ? 'all day' : m >= 60 ? `~${+(m / 60).toFixed(1)} hr` : `~${m} min`;
const ideaTime = it => fmtMin(it.min) + (it.daily ? ' a day' : '');   // daily rituals show their per-day time
const lvlDots = l => `<span class="lvl l${l}">${'●'.repeat(l)}${'○'.repeat(3 - l)}</span> ${LEVELS[l]}`;
function ideaDetail(it) {
  const r = ideaRec(it.id), c = IDEA_CATS[it.cat], mod = it.module && mods().find(x => x.id === it.module);
  const mine = new Set(selDyns().map(d => d.id));
  const scale = who => `<div class="scale">${FEEL.map(([e, l], i) => `<button data-ilog="${who}" data-v="${i + 1}" class="${ILOG[who] === i + 1 ? 'on' : ''}">${e}<span>${l}</span></button>`).join('')}</div>`;
  return `
  <div class="eyebrow" style="margin-top:4px">${c.emoji} ${c.name}</div>
  <div class="row" style="align-items:flex-start"><div class="big-title" style="font-size:28px">${esc(it.title)}</div>
    <button class="fav-btn ${r.fav ? 'on' : ''}" data-fav="${it.id}" aria-label="Favorite">${r.fav ? '★' : '☆'}</button></div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 4px">
    <span class="tag time">${lvlDots(it.level)}</span><span class="tag time">⏱ ${ideaTime(it)}</span>
    ${it.dyns.filter(d => mine.has(d)).map(d => `<span class="tag mine">${dynById(d).emoji} ${dynById(d).name}</span>`).join('')}
    ${r.tries.length ? `<span class="tag partner">✓ Tried ${r.tries.length}×</span>` : ''}
  </div>
  <div class="card">
    <p style="margin-top:0">${esc(it.desc)}</p>
    ${it.ex ? `<div class="idea-ex"><span>For example</span><p>${esc(it.ex)}</p></div>` : ''}
    <b>How to do it</b>
    <ol class="steps">${it.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    ${it.safety?.length ? `<div class="callout warn"><strong>Safety</strong><ul>${it.safety.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}
    <div class="callout good"><strong>Before you try it</strong>Make sure it's a "Both yes", agreed when you're both clear-headed. Say your signals out loud, and plan a little aftercare.</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      ${mod ? `<button class="btn ghost sm" data-open-module="${mod.id}">📖 ${esc(mod.title)}</button>` : ''}
      <button class="btn ghost sm" data-open-tool="negotiate">🤝 Negotiate</button>
      ${isSub() ? `<button class="btn ghost sm" data-pair="sceneFromIdea" data-id="${it.id}">💭 Add to my ideal scenes</button>` : `<button class="btn ghost sm" data-open-tool="plan">🗒️ Plan it</button>`}
    </div>
  </div>
  <div class="section-label">${r.tries.length ? 'Log another time' : 'Tried it? Log how it went'}</div>
  <div class="card">
    <label class="f">Date</label><input type="date" id="ilDate" value="${today()}">
    <label class="f">How did it feel for you?</label>${scale('me')}
    <label class="f">How did your partner say it felt?</label>${scale('them')}
    <label class="f">What went well?</label><textarea id="ilWell" placeholder="e.g. the slow start, the check-ins, how they responded to praise"></textarea>
    <label class="f">What went poorly, or what would you change?</label><textarea id="ilPoor" placeholder="e.g. knees got sore, I rushed the ending, felt awkward at first"></textarea>
    <label class="f">Try it again?</label>
    <select id="ilAgain"><option value="">Choose…</option>${Object.entries(AGAIN).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
    <button class="btn" data-action="saveIdeaLog" data-id="${it.id}">✓ ${r.tries.length ? 'Save this time' : 'Mark as tried'}</button>
  </div>
  ${r.tries.length ? `<div class="section-label">Your history</div>
  ${r.tries.map((t, i) => ({ t, i })).reverse().map(({ t, i }) => `
    <div class="card">
      <div class="row"><div><b>${prettyDate(t.date)}</b></div><div style="flex:0"><button class="btn ghost sm" data-idel="${it.id}" data-i="${i}">Delete</button></div></div>
      <p style="margin:8px 0 0;font-size:15px">${t.me ? `You: ${FEEL[t.me - 1][0]} ${FEEL[t.me - 1][1]}` : ''}${t.me && t.them ? ' · ' : ''}${t.them ? `Partner: ${FEEL[t.them - 1][0]} ${FEEL[t.them - 1][1]}` : ''}</p>
      ${t.well ? `<p style="margin:8px 0 0;font-size:15px"><span style="color:var(--green)">Went well:</span> ${esc(t.well).replace(/\n/g, '<br>')}</p>` : ''}
      ${t.poor ? `<p style="margin:8px 0 0;font-size:15px"><span style="color:var(--yellow)">To change:</span> ${esc(t.poor).replace(/\n/g, '<br>')}</p>` : ''}
      ${t.again ? `<p style="margin:8px 0 0;font-size:14px;color:var(--muted)">Again? ${AGAIN[t.again]}</p>` : ''}
    </div>`).join('')}` : ''}`;
}
V.ideas = () => {
  if (S.sub) return ideaDetail(gIdea(ideaSet().find(i => i.id === S.sub)));
  const mine = new Set(selDyns().map(d => d.id).filter(id => id !== 'explore'));
  const useMine = IF.mine && mine.size;
  const list = ideaSet().filter(i => (IF.cat === 'all' || i.cat === IF.cat) && (!useMine || i.dyns.some(d => mine.has(d))))
    .filter(i => { const r = ideaRec(i.id); return IF.status === 'all' || (IF.status === 'todo' && !r.tries.length) || (IF.status === 'tried' && r.tries.length) || (IF.status === 'fav' && r.fav); })
    .sort((a, b) => a.level - b.level || Object.keys(IDEA_CATS).indexOf(a.cat) - Object.keys(IDEA_CATS).indexOf(b.cat));
  const triedN = ideaSet().filter(i => ideaRec(i.id).tries.length).length;
  return `
  <div class="big-title">Ideas</div>
  <p class="subtle">Hands-on things to try together, from gentle to intense. Only ever what you've both said yes to.</p>
  <div class="progress"><div style="width:${triedN / ideaSet().length * 100}%"></div></div>
  <p style="margin:0 0 12px;font-size:13px;color:var(--muted)">${triedN} of ${ideaSet().length} tried</p>
  <div class="chips">
    <button class="chip ${IF.cat === 'all' ? 'on' : ''}" data-ifcat="all">All</button>
    ${Object.entries(IDEA_CATS).map(([k, c]) => `<button class="chip ${IF.cat === k ? 'on' : ''}" data-ifcat="${k}">${c.emoji} ${c.name}</button>`).join('')}
  </div>
  <div class="seg seg4">${[['all', 'All'], ['todo', 'To try'], ['tried', 'Tried'], ['fav', '★ Faves']].map(([k, l]) => `<button class="${IF.status === k ? 'on' : ''}" data-ifstat="${k}">${l}</button>`).join('')}</div>
  ${mine.size ? `<label class="check" style="border:0;padding:12px 2px 2px"><input type="checkbox" data-ifmine ${IF.mine ? 'checked' : ''}><span>Only ideas for my dynamics (${selDyns().map(d => d.emoji).join('')})</span></label>` : ''}
  ${list.length ? `<div class="list">${list.map(i => { const r = ideaRec(i.id), c = IDEA_CATS[i.cat]; return `
    <div class="item" data-idea="${i.id}">
      <div class="ic emoji ${r.tries.length ? 'done' : ''}">${r.tries.length ? '✓' : c.emoji}</div>
      <div class="tx"><b>${esc(g(i.title))}${r.fav ? ' <span style="color:var(--yellow)">★</span>' : ''}</b><small>${lvlDots(i.level)} · ${ideaTime(i)}${r.tries.length ? ` · tried ${r.tries.length}×` : ''}</small></div>
      <div class="chev">›</div></div>`; }).join('')}</div>`
    : `<p class="subtle" style="text-align:center;margin-top:24px">Nothing here with these filters.</p>`}
  <div class="callout warn"><strong>Not included on purpose</strong>Breath play, anything on the neck, and suspension. See "High-Risk Activities to Avoid for Beginners" in Learn.</div>`;
};

/* ---------- Signals at a glance: a traffic-light infographic ---------- */
function signalsGraphic() {
  const sub = isSub();
  const rows = [
    ['g', 'Green', 'Keep going', sub ? 'Say it when you\'re loving it. It tells them you\'re all in.' : 'All good. Carry on, and keep watching.', '▶'],
    ['y', 'Yellow', 'Ease off & check in', sub ? 'Say it the moment anything feels off. It slows things down without ending them.' : 'Slow down or lighten up, then ask: "What do you need?"', '❚❚'],
    ['r', 'Red', 'Stop everything', sub ? 'Say it and everything stops. No explaining, no apologizing, ever.' : 'Stop at once. Release, cover, check in. Never question it.', '■']
  ];
  return `<div class="sig">
    <div class="sig-head"><span>Signals at a glance</span><small>Say them out loud before every scene</small></div>
    <div class="sig-body">
      <div class="sig-light" aria-hidden="true">${rows.map(([c]) => `<i class="${c}"></i>`).join('')}</div>
      <div class="sig-rows">${rows.map(([c, w, h, d, ic]) => `
        <div class="sig-row ${c}"><div class="sig-ic">${ic}</div><div><b>${w}</b><strong>${h}</strong><p>${d}</p></div></div>`).join('')}</div>
    </div>
    <div class="sig-rule"><div class="sig-q">?</div><div><b>No clear answer = Red</b><p>Silence, a mumble, or a blank stare is never a yes.</p></div></div>
    <div class="sig-nv">✋ <span><b>Can't speak?</b> Drop the ball, or tap twice. It means Red.</span></div>
  </div>`;
}

/* ---------- Tools (screens live in tools.js) ---------- */
V.tools = () => {
  if (S.sub) return TOOL_VIEWS[S.sub]();
  return `
  <div class="big-title">Tools</div>
  <p class="subtle">Use these together with your partner.</p>
  <div class="list">${toolsFor().map(([id, e, t, d]) => `
    <div class="item" data-open-tool="${id}" data-replace="1"><div class="ic emoji">${e}</div>
    <div class="tx"><b>${t}</b><small>${d}</small></div><div class="chev">›</div></div>`).join('')}</div>
  ${signalsGraphic()}`;
};

/* ---------- Me ---------- */
let CHPW = false;
const genderLabel = gd => !gd?.id ? 'not set' : gd.id === 'self' ? (gd.text || 'Self-described') : GENDERS.find(x => x[0] === gd.id)[1];
V.me = () => {
  if (S.sub === 'install') return `<div class="big-title" style="font-size:28px;margin-top:4px">Add to your Home Screen</div>${installGuide()}${isStandalone() || needsTransfer() ? '' : `<button class="btn green" data-x="installAck">I've added it to my Home Screen</button>`}`;
  const days = Array.from({ length: 14 }, (_, i) => addDays(today(), i - 13));
  const vals = days.map(d => D.mood[d] || 0);
  const logged = Object.values(D.mood);
  const avg = logged.length ? (logged.reduce((a, b) => a + b, 0) / logged.length).toFixed(1) : '—';
  const W = 320, H = 130, bw = W / 14;
  const bars = vals.map((v, i) => v
    ? `<rect x="${i * bw + 3}" y="${H - 18 - v * 20}" width="${bw - 6}" height="${v * 20}" rx="4" fill="${i === 13 ? '#c9a2ff' : '#7b5db8'}"/>`
    : `<rect x="${i * bw + 3}" y="${H - 22}" width="${bw - 6}" height="4" rx="2" fill="#363041"/>`).join('');
  const labels = days.map((d, i) => i % 2 === 1 ? '' : `<text x="${i * bw + bw / 2}" y="${H - 2}" fill="#a39cb1" font-size="9" text-anchor="middle">${+d.slice(8)}</text>`).join('');
  const notes = Object.entries(D.days).flatMap(([d, r]) => ['p', 'q'].filter(k => r[k]?.note).map(k => ({ day: d, kind: k, ...r[k] })))
    .sort((a, b) => (b.doneOn || b.date).localeCompare(a.doneOn || a.date) || b.day - a.day).slice(0, 6);
  const sel = selDyns(), focus = [...new Set(sel.flatMap(d => d.focus))];
  return `
  <div class="big-title">${D.profile?.name ? esc(D.profile.name) : 'Me'}</div>
  <p class="subtle">Your growth, privately tracked on this device.</p>
  <div class="card">
    <div class="eyebrow">Your dynamics</div>
    ${sel.map(d => `<div class="row" style="align-items:flex-start;margin-top:10px"><div style="flex:0;font-size:28px;line-height:1.1">${d.emoji}</div>
      <div><b>${d.name}</b><p style="margin:2px 0 0;font-size:13.5px;color:var(--muted)">${dynShort(d)}</p></div></div>`).join('')}
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px">${focus.map(f => `<span class="tag solo">${f}</span>`).join('')}</div>
    <p style="margin:12px 0 0;font-size:14px;color:var(--muted)">You: ${esc(genderLabel(D.profile?.gender))} · Partner: ${esc(genderLabel(D.profile?.partnerGender))}</p>
    <label class="f">Where are you with your partner?</label>
    <select data-setting="partner"><option value="notyet" ${D.profile?.partner !== 'onboard' ? 'selected' : ''}>I haven't brought it up yet</option><option value="onboard" ${D.profile?.partner === 'onboard' ? 'selected' : ''}>We've talked, and they're interested</option></select>
    <button class="btn ghost" data-action="editProfile">Edit name, gender, or dynamics</button>
    <p style="margin:8px 0 0;font-size:12px;color:var(--muted)">Changing dynamics re-tailors the tasks you haven't done yet. Completed tasks and notes are kept.</p>
  </div>
  <div class="card">
    <div class="row"><b>Confidence, last 14 days</b><span style="flex:0;white-space:nowrap;color:var(--muted);font-size:14px">avg ${avg}/5</span></div>
    <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Confidence check-ins for the last 14 days">${bars}${labels}</svg>
    <p style="margin:0;font-size:13px;color:var(--muted)">Check in on the Today screen. 1 = shaky, 5 = strong.</p>
  </div>
  <div class="stats">
    <div class="stat"><b>${practicedDates().size}</b><span>days practiced</span></div>
    <div class="stat"><b>${streak()}</b><span>day streak</span></div>
    <div class="stat"><b>${mods().filter(m => D.read[m.id]).length}</b><span>modules read</span></div>
  </div>

  <div class="section-label">Your reflections</div>
  ${notes.length ? `<div class="list">${notes.map(n => `
    <div class="item" data-day="${n.day}" data-locked="0"><div class="ic done">${n.day}</div>
    <div class="tx"><b>${n.kind === 'p' ? '◐' : '♡'} ${esc(n.title)}</b><small>${esc(n.note.slice(0, 80))}</small></div><div class="chev">›</div></div>`).join('')}</div>`
    : '<p class="subtle">Notes you write on daily tasks show up here.</p>'}

  <div class="section-label">Account & privacy</div>
  <div class="card">
    <p style="margin-top:0;font-size:15px">🔒 Everything stays on this phone, encrypted with your password. Nothing is sent anywhere, except lists you choose to send your partner.</p>
    ${CHPW ? `<div class="card" style="background:var(--panel3);margin:8px 0">
      <b>Change password</b>
      <input type="password" id="cpOld" placeholder="Current password" autocomplete="current-password" style="margin-top:10px">
      <input type="password" id="cpNew" placeholder="New password (at least 6 characters)" autocomplete="new-password" style="margin-top:8px">
      <input type="password" id="cpNew2" placeholder="Type the new password again" autocomplete="new-password" style="margin-top:8px">
      <div class="row" style="gap:8px"><button class="btn" data-action="savePassword">Save</button><button class="btn ghost" data-action="changePassword">Cancel</button></div>
    </div>` : `<button class="btn ghost" data-action="changePassword">Change password</button>`}
    <button class="btn ghost" data-action="signOut">Sign out</button>
    ${restoreCard()}
    <button class="btn ghost" data-action="export">Back up (locked with your password)</button>
    <p style="margin:6px 2px 0;font-size:12.5px;color:var(--muted)">${D.lastBackup ? `Last backup: ${prettyDate(D.lastBackup)}.` : 'No backup yet.'} Save the file somewhere private, like iCloud Drive or Google Drive. It can only be opened with your password.</p>
    <button class="btn ghost" data-action="import">Restore a backup</button>
    ${isStandalone() ? '' : `<button class="btn ghost" data-x="showInstall">Add to Home Screen (protects your data)</button>`}
  </div>
  <div class="section-label">Discreet mode</div>
  ${discreetCard()}
  <div class="card">
    <button class="btn danger" data-action="resetPath">Restart the 30-day path</button>
    <button class="btn danger" data-action="wipe">Erase all data</button>
  </div>
  <div class="card" style="font-size:14px;color:var(--muted)">
    Lead Well is educational, for consenting adults. It isn't medical or legal advice and doesn't replace in-person instruction.
    If you're ever afraid of a partner or feel you can't say no, that isn't D/s. US National Domestic Violence Hotline: <a href="tel:18007997233" style="color:var(--accent)">1-800-799-7233</a>.
  </div>`;
};

/* ================= Render ================= */
const TITLES = { today: 'Today', path: 'Path', ideas: 'Ideas', learn: 'Learn', tools: 'Tools', me: 'Me' };
function render() {
  if (OB) return onboarding();
  if (!D) return loginScreen();
  setGender(D.profile?.gender, D.profile?.partnerGender);
  $('#topbar').style.display = ''; $('#tabbar').style.display = '';
  let small = '';
  if (S.sub) {
    if (S.tab === 'path') small = `Day ${S.sub}`;
    else if (S.tab === 'learn') small = 'Learn';
    else if (S.tab === 'ideas') small = 'Idea';
    else if (S.tab === 'tools') small = TOOLS.find(t => t[0] === S.sub)?.[2] || (S.sub === 'afterScene' ? 'Scene Timer' : '');
    else if (S.tab === 'me') small = 'Keep your data safe';
  }
  const backLabel = S.from ? TITLES[S.from.tab] : TITLES[S.tab];
  $('#topbar').innerHTML = S.sub
    ? `<button class="back" data-back>‹ ${backLabel}</button><div class="small-title">${small}</div>`
    : (getAcct()?.discreet ? `<button class="brand-lock" data-x="quickLock" aria-label="Lock now">Notes 🔒</button>` : `<div style="font-weight:800;color:var(--accent);letter-spacing:.3px">Lead Well</div>`);
  if (D.sceneTimer && !(S.tab === 'tools' && S.sub === 'timer')) $('#topbar').insertAdjacentHTML('beforeend', `<button class="tchip" data-x="openTimer">⏱ <span id="tmChip">${fmtClock(Date.now() - D.sceneTimer.start)}</span></button>`);
  document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === S.tab));
  $('#app').innerHTML = `<div class="fade">${V[S.tab]()}</div>`;
}

/* ================= Events ================= */
$('#tabbar').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); });
$('#topbar').addEventListener('click', e => { if (e.target.closest('[data-back]')) back(); });
window.addEventListener('scroll', () => $('#topbar').classList.toggle('scrolled', scrollY > 4), { passive: true });

$('#app').addEventListener('click', e => {
  if (OB) return;
  if (negListClick(e)) return;
  const el = e.target.closest('[data-mood],[data-complete],[data-save-note],[data-day],[data-open-module],[data-open-tool],[data-q],[data-mark-read],[data-del],[data-action],[data-negtab],[data-ans],[data-idea],[data-ifcat],[data-ifstat],[data-fav],[data-ilog],[data-idel]');
  if (!el) return;
  const ds = el.dataset;

  if (ds.mood) { D.mood[today()] = +ds.mood; save(); document.querySelectorAll('[data-mood]').forEach(b => b.classList.toggle('on', b === el)); toast('Checked in'); return; }

  if (ds.complete) {
    const [day, kind] = ds.complete.split('-');
    const note = $(`#note-${ds.complete}`)?.value.trim() || '';
    const t = day === 'ongoing' ? ongoingTask(kind) : dayTasks(+day)[kind];
    const box = day === 'ongoing' ? (D.extra[today()] ??= {}) : (D.days[day] ??= {});
    const prev = box[kind];
    // Doing a skipped partner task later keeps the original date, so it doesn't change which day unlocks.
    box[kind] = prev?.mode === 'skipped' ? { ...prev, mode: 'done', note: note || prev.note, doneOn: today() } : { date: today(), mode: ds.mode, note, title: t.title };
    save();
    const both = box.p && box.q;
    toast(both ? (day === 'ongoing' ? 'Today\'s practice done ✓' : `Day ${day} complete ✓`) : ds.mode === 'skipped' ? 'No problem. Maybe another day.' : 'Nice. One more to go.');
    const y = scrollY; render(); window.scrollTo(0, both ? 0 : y); return;
  }
  if (ds.saveNote) {
    const [day, kind] = ds.saveNote.split('-'), note = $(`#note-${ds.saveNote}`)?.value.trim() || '';
    const rec = day === 'ongoing' ? D.extra[today()]?.[kind] : D.days[day]?.[kind];
    if (rec) { rec.note = note; save(); toast('Notes saved'); }
    return;
  }
  if (ds.day) {
    if (ds.locked === '1') { toast('Complete the earlier days first'); return; }
    go('path', ds.day, S.tab === 'path' ? null : { tab: S.tab, sub: S.sub }); return;
  }
  if (ds.openModule) { go('learn', ds.openModule, ds.replace ? null : { tab: S.tab, sub: S.sub }); return; }
  if (ds.openTool) { go('tools', ds.openTool, ds.replace ? null : { tab: S.tab, sub: S.sub }); return; }
  if (ds.q !== undefined) {
    const m = mods().find(x => x.id === S.sub), k = +ds.q, ok = k === m.quiz.a;
    document.querySelectorAll('.quiz-opt').forEach((b, i) => { b.classList.remove('correct', 'wrong'); if (i === m.quiz.a) b.classList.add('correct'); });
    if (!ok) el.classList.add('wrong');
    $('#qfb').innerHTML = `<b style="color:${ok ? 'var(--green)' : 'var(--yellow)'}">${ok ? 'Correct.' : 'Not quite.'}</b> ${m.quiz.why}`;
    return;
  }
  if (ds.negtab) { NEGTAB = ds.negtab; render(); return; }
  if (ds.ans) {
    const r = (D.neg[ds.ans] ??= {}); r[ds.who] = r[ds.who] === ds.v ? '' : ds.v; save();
    el.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === r[ds.who])); return;
  }
  if (ds.idea) { ILOG = { me: 0, them: 0 }; const y = scrollY; go('ideas', ds.idea); IDEA_RETURN = { id: ds.idea, y }; return; }
  if (ds.ifcat) { IF.cat = ds.ifcat; render(); return; }
  if (ds.ifstat) { IF.status = ds.ifstat; render(); return; }
  if (ds.fav) { const r = (D.ideas[ds.fav] ??= { fav: false, tries: [] }); r.fav = !r.fav; save(); const y = scrollY; render(); window.scrollTo(0, y); toast(r.fav ? 'Added to favorites' : 'Removed from favorites'); return; }
  if (ds.ilog) { ILOG[ds.ilog] = ILOG[ds.ilog] === +ds.v ? 0 : +ds.v; document.querySelectorAll(`[data-ilog="${ds.ilog}"]`).forEach(b => b.classList.toggle('on', +b.dataset.v === ILOG[ds.ilog])); return; }
  if (ds.idel) { if (confirm('Delete this entry? This can\'t be undone.')) { D.ideas[ds.idel].tries.splice(+ds.i, 1); save(); const y = scrollY; render(); window.scrollTo(0, y); } return; }
  if (ds.markRead) { D.read[ds.markRead] = !D.read[ds.markRead]; save(); render(); return; }
  if (ds.del) { if (confirm('Delete this debrief? This can\'t be undone.')) { D.journal = D.journal.filter(x => x.id !== ds.del); save(); render(); } return; }

  switch (ds.action) {
    case 'editProfile': startProfileEdit(); break;
    case 'saveIdeaLog': {
      const v = id => $('#' + id).value.trim();
      const entry = { date: v('ilDate') || today(), me: ILOG.me, them: ILOG.them, well: v('ilWell'), poor: v('ilPoor'), again: v('ilAgain') };
      (D.ideas[ds.id] ??= { fav: false, tries: [] }).tries.push(entry);
      ILOG = { me: 0, them: 0 }; save(); toast('Logged ✓'); render(); window.scrollTo(0, 0); break;
    }
    case 'clearNeg': if (confirm('Clear both lists, including your partner\'s answers? This can\'t be undone.')) { D.neg = {}; D.negNote = {}; D.negText = {}; D.partnerList = null; save(); render(); } break;
    case 'sendPartner': {
      LAST_LINK = inviteLink();
      shareOrCopy(LAST_LINK, 'Your list', 'I\'d love to explore this with you. This sets up your own private Lead Well, with your list ready to fill in:').then(r => {
        D.partnerList = { ...(D.partnerList || {}), sentAt: today() }; save();
        toast(r === 'copied' ? 'Link copied. Paste it in a private chat.' : r === 'shared' ? 'Link shared' : r === 'cancelled' ? 'Not sent' : 'Copy the link below');
        render();
      }); break;
    }
    case 'togetherToggle': NEG_TOGETHER = !NEG_TOGETHER; render(); break;
    case 'dismissImport': PENDING = null; render(); break;
    case 'importPartner': {
      const TH = otherRole(myRole());
      for (const k in D.neg) delete D.neg[k][TH];
      for (const k in D.negNote) delete D.negNote[k][TH];
      for (const [k, v] of Object.entries(PENDING.n || {})) if (typeof v === 'string' && v) (D.negNote[k] ??= {})[TH] = v.slice(0, 1000);
      for (const [k, v] of Object.entries(PENDING.a || {})) if (['yes', 'curious', 'maybe', 'no'].includes(v)) (D.neg[k] ??= {})[TH] = v;
      for (const f of NEG_TEXT) D.negText[TH + '_' + f.id] = String(PENDING.t?.[f.id] || '').slice(0, 4000);
      D.partnerList = { ...(D.partnerList || {}), receivedAt: today(), answeredAt: PENDING.at || null };
      if (PENDING.from) D.partnerName = String(PENDING.from).slice(0, 30);
      PENDING = null; NEGTAB = 'compare'; save(); toast('Their answers were added ✓'); render(); break;
    }
    case 'clearPlan': if (confirm('Clear this plan and start fresh?')) { D.plan = {}; save(); render(); } break;
    case 'saveJournal': {
      const v = id => $('#' + id).value.trim();
      const en = { id: Date.now().toString(36), date: v('jDate'), feel: v('jFeel'), good: v('jGood'), bad: v('jBad'), signals: v('jSignals'), after: v('jAfter'), next: v('jNext') };
      if (![en.good, en.bad, en.signals, en.after, en.next].some(Boolean)) { toast('Write a little first'); return; }
      D.journal.push(en); save(); toast('Debrief saved'); render(); break;
    }
    case 'export': exportBackup().then(render); break;
    case 'import': $('#importFile').click(); break;
    case 'resetPath': if (confirm('Restart the 30-day path? Your completed tasks and notes will be cleared. Other data stays.')) { D.days = {}; D.extra = {}; save(); toast('Path restarted'); render(); } break;
    case 'wipe': if (confirm('Erase your account and everything in Lead Well on this phone? This can\'t be undone.')) { wipeDevice(); startCreate(); } break;
    case 'signOut': localStorage.removeItem(REMEMBER); lockNow(); break;
    case 'changePassword': CHPW = !CHPW; render(); break;
    case 'savePassword': {
      const oldPw = $('#cpOld').value, n1 = $('#cpNew').value, n2 = $('#cpNew2').value;
      if (n1.length < 6) { toast('New password needs at least 6 characters'); break; }
      if (n1 !== n2) { toast('New passwords don\'t match'); break; }
      el.disabled = true; el.textContent = 'Saving…';
      (async () => {
        try { const a = getAcct(); await openData(await importRaw(await deriveRaw(oldPw, unb64(a.salt), a.iter || ITER))); }
        catch { toast('Current password is wrong'); el.disabled = false; el.textContent = 'Save'; return; }
        const salt = crypto.getRandomValues(new Uint8Array(16)), raw = await deriveRaw(n1, salt);
        CRYPTO_KEY = await importRaw(raw);
        localStorage.setItem(DATA, await sealData(CRYPTO_KEY, D));
        localStorage.setItem(ACCT, JSON.stringify({ ...getAcct(), salt: b64(salt), iter: ITER }));
        if (localStorage.getItem(REMEMBER)) localStorage.setItem(REMEMBER, b64(raw));
        CHPW = false; toast('Password changed ✓'); render();
      })(); break;
    }
  }
});

$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  let data; try { data = JSON.parse(await f.text()); if (!data || typeof data !== 'object') throw 0; } catch { toast('That file isn\'t a backup'); return; }
  if (OB?.mode === 'create') {
    if (data.app === 'leadwell-backup') { OB.restore = { file: data, err: '' }; render(); window.scrollTo(0, 0); }
    else { try { OB.legacy = (await openBackup(data)).data; const p = OB.legacy.profile || {}; OB.name ||= p.name || ''; if (!OB.dyns.length) OB.dyns = p.dyns || (p.dyn ? [p.dyn] : []); render(); } catch { toast('That file isn\'t a backup'); } }
    return;
  }
  RESTORE = { file: data, err: '' }; render();
});

/* autosave text fields and selects in tools */
let saveTimer;
const softSave = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => { save(); toast('Saved'); }, 700); };
$('#app').addEventListener('input', e => {
  const el = e.target, ds = el.dataset;
  if (ds.neg) {
    const k = ds.neg; (D.neg[k] ??= {})[ds.who] = el.value;
    const cell = [...document.querySelectorAll('[data-result]')].find(c => c.dataset.result === k);
    if (cell) cell.innerHTML = negStatus(D.neg[k].d, D.neg[k].s);
    save(); return;
  }
  if (ds.ifmine !== undefined) { IF.mine = el.checked; render(); return; }
  if (ds.nnote !== undefined) { (D.negNote[ds.nnote] ??= {})[ds.who] = el.value; softSave(); return; }
  if (ds.setting === 'partner') { D.profile.partner = el.value; save(); toast('Saved'); return; }
  if (ds.negtext) { D.negText[ds.negtext] = el.value; softSave(); }
  else if (ds.plan) { D.plan[ds.plan] = el.value; softSave(); }
  else if (ds.after) { D.after[ds.after] = el.value; softSave(); }
  else if (ds.kit !== undefined) {
    (D.plan.kit ??= {})[ds.kit] = el.checked; save();
    $('#readyBox').innerHTML = readyBox(KIT.every((_, i) => D.plan.kit[i]));
  }
});

/* A reply link from the partner page lands here as #r=<encrypted answers> */
let HELD = null;   // a reply that arrived before the app was unlocked
function checkIncoming() {
  if (location.hash.startsWith('#join')) { readJoin(); if (D) processJoin(); return; }
  const m = location.hash.match(/^#r=([A-Za-z0-9_-]+)$/); if (!m) return;
  HELD = m[1]; history.replaceState(null, '', location.pathname + location.search);
  if (D) processHeld();
}
async function processHeld() {
  if (!HELD || !D) return;
  const s = HELD; HELD = null;
  try {
    const p = await openFromPartner(s);
    if (p.type === 'scene') { receiveScene(p); toast(`New scene from ${theirName()} ♡`); go('tools', 'partnerScenes'); return; }
    PENDING = p; NEGTAB = 'partner'; go('tools', 'negotiate');
  }
  catch { toast('That link couldn\'t be opened. It may be for a different account. Ask your partner to send it again.'); }
}
checkIncoming();
window.addEventListener('hashchange', checkIncoming);   // reply link opened while the app is already showing

/* offline + install support (only works when served over http/https, not file://) */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    // Look for a new version whenever the app is brought back to the front (Home Screen apps stay open for days)
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
  // A new version took over: offer to load it (never reload on its own, so nothing being typed is lost)
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || $('#updateBar')) return;
    const b = document.createElement('button'); b.id = 'updateBar'; b.className = 'update-bar';
    b.innerHTML = '✨ A new version of the app is ready. <b>Tap to update</b>';
    b.onclick = () => { save(); setTimeout(() => location.reload(), 300); };
    document.body.appendChild(b);
  });
}

initExtras();
boot();
