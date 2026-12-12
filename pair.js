/* ================= Lead Well: partners who both use the app =================
   - Joining: an invite link opens the app, the partner creates their own account (already set up with
     the right side, dynamics and wording), and Today asks them to complete their list.
   - Linking: the inviter's partner key is shared with the invitee (D.link.key). Lists and ideal scenes
     travel in either direction as encrypted links sealed with that key. Nothing goes through a server.
   - My Ideal Scenes (submissive): dream scenes saved privately on the phone, sent only when the sub chooses. */

/* ---------- keys and links ---------- */
const sendKey = () => D.link?.key || D.partnerKey;
const partnerName = () => D.link?.name || D.partnerName || '';
const theirName = () => partnerName() || 'your partner';
const isLinked = () => !!(D.link || D.partnerList?.sentAt || D.partnerList?.receivedAt);
const linkName = () => getAcct()?.discreet ? '' : (D.profile?.name || '');
async function openFromPartner(s) {
  for (const k of [D.partnerKey, D.link?.key].filter(Boolean)) { try { return await openPayload(s, k); } catch {} }
  throw new Error('no matching key');
}
async function replyUrl(payload) {
  const u = new URL('index.html', location.href); u.search = '';
  u.hash = 'r=' + await sealPayload(payload, sendKey());
  return u.href;
}
const sentToast = r => toast(r === 'copied' ? 'Link copied. Paste it to your partner in a private chat.' : r === 'shared' ? 'Sent ♡' : r === 'cancelled' ? 'Not sent' : 'Copy the link below');

/* ---------- joining from an invite ---------- */
let JOIN = null;   // { key, as, dyns, gd, gs, name } while a partner is joining from an invite link
const okFormJ = f => ['f', 'm', 'n'].includes(f) ? f : 'n';
function readJoin() {
  const h = location.hash.slice(1);
  if (h.startsWith('join')) {
    const p = new URLSearchParams(h.replace(/^join&?/, ''));
    if (p.get('k')) {
      JOIN = { key: p.get('k'), as: p.get('as') === 'd' ? 'd' : 's',
        dyns: (p.get('d') || '').split(',').filter(id => DYNAMICS.some(d => d.id === id)),
        gd: okFormJ(p.get('gd')), gs: okFormJ(p.get('gs')), name: (p.get('n') || '').slice(0, 30) };
      sessionStorage.setItem('leadwell.join', JSON.stringify(JOIN));
    }
    history.replaceState(null, '', location.pathname + location.search);
  } else { try { JOIN = JSON.parse(sessionStorage.getItem('leadwell.join')); } catch { JOIN = null; } }
}
const formToId = f => f === 'f' ? 'woman' : f === 'm' ? 'man' : 'na';
function joinOB(ob) {   // pre-fill the create-account page for an invited partner
  if (!JOIN) return ob;
  const theirForm = JOIN.as === 'd' ? JOIN.gs : JOIN.gd;
  return Object.assign(ob, { join: JOIN, role: JOIN.as, dyns: JOIN.dyns.length ? JOIN.dyns : ['explore'],
    pgender: { id: formToId(theirForm), text: '', form: theirForm } });
}
function joinSummary() {
  const j = OB.join, nm = j.name ? esc(j.name) : 'Your partner';
  const ds = (OB.dyns || []).map(dynById).filter(Boolean);
  return `<div class="card hero-q" style="margin-top:8px">
    <div class="eyebrow eq">💌 ${nm} invited you</div>
    <p style="margin:8px 0 0;font-size:15px">You're joining as the <b>${j.as === 'd' ? 'dominant' : 'submissive'}</b>${ds.length ? `, exploring ${ds.map(d => `<b>${d.emoji} ${d.name}</b>`).join(' + ')}` : ''}. Create a password so everything you write stays private on this phone.</p>
    <p style="margin:8px 0 0;font-size:14px;color:var(--muted)">Next, you'll fill in your own list of yes, maybe and no, and send it to ${nm} when you're ready. You'll also get your own 30-day path.</p>
  </div>`;
}
/* After the account is made: link it, bring over any answers started on the old partner page, open the app */
function finishJoin() {
  const j = OB.join;
  D.link = { key: j.key, name: j.name, at: today() };
  D.profile.partner = 'onboard';
  try {   // answers typed on the older stand-alone partner page, on this phone
    const old = JSON.parse(localStorage.getItem('leadwell.partner.v1') || 'null'), me = myRole();
    if (old) {
      for (const [k, v] of Object.entries(old.a || {})) if (v) (D.neg[k] ??= {})[me] = v;
      for (const [k, v] of Object.entries(old.n || {})) if (v) (D.negNote[k] ??= {})[me] = v;
      for (const [k, v] of Object.entries(old.t || {})) if (v) D.negText[me + '_' + k] = v;
      localStorage.removeItem('leadwell.partner.v1');
    }
  } catch {}
  sessionStorage.removeItem('leadwell.join'); JOIN = null;
  save(); OB = null; toast('Welcome ♡'); go('today');
}
/* An invite opened on a phone that already has an account */
function processJoin() {
  if (!JOIN || !D) return;
  const j = JOIN; JOIN = null; sessionStorage.removeItem('leadwell.join');
  if (j.key === D.partnerKey) { toast('That\'s your own invite link. Send it to your partner.'); return; }
  if (D.link && D.link.key !== j.key && !confirm(`Link with ${j.name || 'this partner'} instead of ${D.link.name || 'your current partner'}?`)) return;
  D.link = { key: j.key, name: j.name, at: today() }; save();
  toast(`Linked with ${j.name || 'your partner'} ♡`); render();
}

/* ---------- Today: the list prompt ---------- */
function linkBanner() {
  if (!D.link || D.mySentAt) return '';
  const cats = negList(), keys = Object.values(cats).flat(), me = myRole(), n = keys.filter(k => D.neg[k]?.[me]).length;
  return `<div class="card hero-q" style="margin-top:10px">
    <div class="eyebrow eq">♡ ${D.link.name ? esc(D.link.name) + ' is' : 'Your partner is'} waiting for your list</div>
    <p style="margin:6px 0 0;font-size:15px">Your yes, maybe and no, worded for your side. Take your time: it saves as you go, and nothing is shared until you send it.</p>
    <div class="progress" style="margin-top:10px"><div style="width:${n / keys.length * 100}%"></div></div>
    <p style="margin:0;font-size:13px;color:var(--muted)">${n} of ${keys.length} answered</p>
    <button class="btn green" data-pair="openList">${n ? 'Continue my list' : 'Start my list'}</button>
  </div>`;
}

/* ---------- Negotiate: send my own list to a linked partner ---------- */
let LAST_SEND = '';
function sendMineCard() {
  if (!isLinked()) return '';
  return `<div class="card hero-q">
    <div class="eyebrow eq">♡ When you're ready</div>
    <p style="margin:6px 0 0;font-size:15px">Send your answers to ${esc(theirName())}. They appear in their app, next to theirs. You can change anything and send again whenever you like.</p>
    <button class="btn green" data-pair="sendList">${D.mySentAt ? 'Send my updated answers' : `Send my answers to ${esc(theirName())}`}</button>
    ${LAST_SEND ? `<label class="f">Or copy this link and send it yourself</label><input type="text" readonly value="${esc(LAST_SEND)}" onclick="this.select()">` : ''}
    ${D.mySentAt ? `<p style="margin:10px 0 0;font-size:13px;color:var(--muted)">Last sent ${prettyDate(D.mySentAt)}.</p>` : ''}
  </div>`;
}
async function sendMyList() {
  const me = myRole(), a = {}, n = {}, t = {};
  for (const k of Object.values(negList()).flat()) { if (D.neg[k]?.[me]) a[k] = D.neg[k][me]; if (D.negNote?.[k]?.[me]) n[k] = D.negNote[k][me]; }
  for (const f of NEG_TEXT) if (D.negText[me + '_' + f.id]) t[f.id] = D.negText[me + '_' + f.id];
  LAST_SEND = await replyUrl({ v: 1, type: 'list', at: today(), as: me, from: linkName(), a, n, t });
  const r = await shareOrCopy(LAST_SEND, 'My list', 'Here are my answers. Open this on your phone:');
  if (r !== 'cancelled') { D.mySentAt = today(); save(); }
  sentToast(r); render();
}

/* ---------- My Ideal Scenes (submissive) ---------- */
const SCENE_FIELDS = [
  ['mood', 'The setting and mood', 'Where are you? Lighting, music, what you\'re wearing, how the room feels.'],
  ['start', 'How it begins', 'The first words, the first touch, the moment you know it has started.'],
  ['middle', 'What happens', 'The heart of the scene. What they do, what you do, what you feel.'],
  ['end', 'How it ends', 'How it winds down, and the last thing they say or do.'],
  ['after', 'Aftercare I\'d want', 'Being held, a snack, a shower, quiet, words you\'d love to hear.'],
  ['avoid', 'Not in this scene', 'Anything to leave out, even if it\'s a yes another time.']
];
let SCENE_EDIT = null;   // scene id being edited
const sceneById = id => (D.scenes || []).find(s => s.id === id);
function newScene(title = '') {
  D.scenes ??= [];
  const s = { id: b64u(crypto.getRandomValues(new Uint8Array(6))), title, created: today(), updated: today(), sentAt: null };
  D.scenes.unshift(s); save(); SCENE_EDIT = s.id; return s;
}
function sceneBody(s, readOnly) {
  return SCENE_FIELDS.filter(([k]) => s[k]).map(([k, l]) => `<p style="margin:10px 0 0;font-size:15px"><b style="font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.4px">${l}</b><br>${esc(s[k]).replace(/\n/g, '<br>')}</p>`).join('')
    || `<p class="subtle" style="margin:8px 0 0">${readOnly ? 'Nothing written.' : 'Nothing written yet.'}</p>`;
}
TOOL_VIEWS.scenes = () => {
  const s = SCENE_EDIT && sceneById(SCENE_EDIT);
  if (s) return `
    <p class="subtle" style="margin-top:4px">Write it the way you'd dream it. It saves as you type, stays private on this phone, and is only shared if you send it.</p>
    <label class="f">Name your scene</label><input type="text" data-scene="title" maxlength="80" placeholder="e.g. Slow Sunday morning" value="${esc(s.title)}">
    ${SCENE_FIELDS.map(([k, l, ph]) => `<label class="f">${l}</label><textarea data-scene="${k}" placeholder="${esc(ph)}">${esc(s[k])}</textarea>`).join('')}
    <div class="callout">A dream scene is a wish, not a plan. Anything in it still needs to be a "Both yes", agreed when you're both clear-headed.</div>
    <button class="btn" data-pair="sceneDone">Done</button>`;
  const list = D.scenes || [];
  return `
    <p class="subtle" style="margin-top:4px">Write the scenes you dream about. Each one stays <b>private on this phone</b> until you choose to send it to ${esc(theirName())}. Sending one shares only that scene.</p>
    <button class="btn" data-pair="sceneNew">＋ Write a new scene</button>
    ${isLinked() ? '' : `<div class="callout">To send a scene, first invite your partner from Tools → Negotiate → Partner's list, so they have Lead Well to open it.</div>`}
    ${list.map(x => `<div class="card">
      <div class="row" style="align-items:flex-start"><div><b style="font-size:17px">${esc(x.title || 'Untitled scene')}</b>
        <p style="margin:4px 0 0;font-size:13px;color:var(--muted)">${x.sentAt ? `Sent ${prettyDate(x.sentAt)}${x.updated > x.sentAt ? ' · changed since' : ''}` : '🔒 Private'} · edited ${prettyDate(x.updated)}</p></div></div>
      ${sceneBody(x)}
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">
        <button class="btn ghost sm" data-pair="sceneEdit" data-id="${x.id}">Edit</button>
        ${isLinked() ? `<button class="btn green sm" data-pair="sceneSend" data-id="${x.id}">${x.sentAt ? 'Send again' : `Send to ${esc(theirName())}`}</button>` : ''}
        <button class="btn ghost sm" data-pair="sceneDel" data-id="${x.id}">Delete</button>
      </div>
      ${LAST_SCENE_LINK[x.id] ? `<label class="f">Or copy this link and send it yourself</label><input type="text" readonly value="${esc(LAST_SCENE_LINK[x.id])}" onclick="this.select()">` : ''}
    </div>`).join('') || `<p class="subtle" style="text-align:center;margin-top:20px">No scenes yet. Your first one can be as short or as detailed as you like.</p>`}`;
};
const LAST_SCENE_LINK = {};
async function sendScene(id) {
  const s = sceneById(id); if (!s) return;
  const scene = { id: s.id, title: s.title }; for (const [k] of SCENE_FIELDS) if (s[k]) scene[k] = s[k];
  const url = LAST_SCENE_LINK[id] = await replyUrl({ v: 1, type: 'scene', at: today(), from: linkName(), scene });
  const r = await shareOrCopy(url, 'A scene for you', 'I wrote a scene I\'d love. Open this on your phone:');
  if (r !== 'cancelled') { s.sentAt = today(); save(); }
  sentToast(r); render();
}

/* ---------- Their Ideal Scenes (dominant) ---------- */
function receiveScene(p) {
  const sc = p.scene; if (!sc || typeof sc !== 'object') throw new Error('bad scene');
  const clean = { id: String(sc.id || '').slice(0, 20), title: String(sc.title || '').slice(0, 80), receivedAt: today() };
  for (const [k] of SCENE_FIELDS) if (typeof sc[k] === 'string') clean[k] = sc[k].slice(0, 4000);
  D.partnerScenes = [clean, ...(D.partnerScenes || []).filter(x => x.id !== clean.id)];
  if (p.from) D.partnerName = String(p.from).slice(0, 30);
  save();
}
TOOL_VIEWS.partnerScenes = () => {
  const list = D.partnerScenes || [];
  return `
    <p class="subtle" style="margin-top:4px">Dream scenes ${esc(theirName())} has written and chosen to send you. Treat them as wishes, not instructions: talk them through, check everything is a "Both yes", then plan.</p>
    ${list.map(x => `<div class="card">
      <b style="font-size:17px">${esc(x.title || 'Untitled scene')}</b>
      <p style="margin:4px 0 0;font-size:13px;color:var(--muted)">Received ${prettyDate(x.receivedAt)}</p>
      ${sceneBody(x, true)}
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">
        <button class="btn ghost sm" data-open-tool="plan">🗒️ Plan it</button>
        <button class="btn ghost sm" data-pair="pSceneDel" data-id="${x.id}">Delete</button>
      </div></div>`).join('') || `<div class="card"><p style="margin:0;font-size:15px">Nothing yet. When ${esc(theirName())} writes an ideal scene in their Lead Well and sends it, it appears here.</p></div>`}`;
};

/* ---------- which tools each side sees ---------- */
TOOLS.push(['scenes', '💭', 'My Ideal Scenes', 'Write your dream scenes. Private until you send one.'],
           ['partnerScenes', '💭', 'Their Ideal Scenes', 'Dream scenes your partner has sent you']);
const toolsFor = () => TOOLS.filter(([id]) => isSub() ? !['plan', 'timer', 'partnerScenes'].includes(id) : id !== 'scenes');

/* ---------- wiring ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-pair]'); if (!el) return;
  const id = el.dataset.id;
  switch (el.dataset.pair) {
    case 'openList': NEGTAB = 'mine'; go('tools', 'negotiate'); break;
    case 'sendList': el.disabled = true; sendMyList().catch(() => { toast('Something went wrong. Please try again.'); render(); }); break;
    case 'sceneNew': newScene(); render(); window.scrollTo(0, 0); break;
    case 'sceneEdit': SCENE_EDIT = id; render(); window.scrollTo(0, 0); break;
    case 'sceneDone': { const s = sceneById(SCENE_EDIT); if (s && !s.title && !SCENE_FIELDS.some(([k]) => s[k])) D.scenes = D.scenes.filter(x => x !== s); SCENE_EDIT = null; save(); render(); window.scrollTo(0, 0); break; }
    case 'sceneDel': if (confirm('Delete this scene from your phone? If you already sent it, your partner keeps their copy.')) { D.scenes = D.scenes.filter(x => x.id !== id); save(); render(); } break;
    case 'sceneSend': el.disabled = true; sendScene(id).catch(() => { toast('Something went wrong. Please try again.'); render(); }); break;
    case 'pSceneDel': if (confirm('Delete this scene from your phone?')) { D.partnerScenes = D.partnerScenes.filter(x => x.id !== id); save(); render(); } break;
    case 'sceneFromIdea': { const it = ideaSet().find(i => i.id === id); newScene(it ? g(it.title) : ''); go('tools', 'scenes'); break; }
  }
});
let sceneTimer;
document.addEventListener('input', e => {
  const k = e.target.dataset.scene; if (!k) return;
  const s = sceneById(SCENE_EDIT); if (!s) return;
  s[k] = e.target.value; s.updated = today();
  clearTimeout(sceneTimer); sceneTimer = setTimeout(() => { save(); toast('Saved on this phone'); }, 700);
});
readJoin();
