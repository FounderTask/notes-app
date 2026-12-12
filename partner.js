/* ================= Lead Well: the partner's own list =================
   Opened from a link the dominant sends. Shows only the submissive's list, phrased for their side.
   Answers are saved as a draft on this device, then sent back as an encrypted reply link. */
const PKEY = 'leadwell.partner.v1';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1900); }

const params = new URLSearchParams(location.hash.slice(1));
const LINK_KEY = params.get('k');
const INVITER = (params.get('n') || '').slice(0, 30);
const AS = params.get('as') === 'd' ? 'd' : 's';   // which side this partner answers for (sent by a submissive: 'd')
const okForm = f => ['f', 'm', 'n'].includes(f) ? f : 'n';
const dyns = (params.get('d') || '').split(',').filter(id => DYNAMICS.some(d => d.id === id));
const cats = negCats(dyns), keys = Object.values(cats).flat();
let P; try { P = JSON.parse(localStorage.getItem(PKEY)) || {}; } catch { P = {}; }
P.a ??= {}; P.t ??= {}; P.n ??= {};
GENDER = { d: okForm(params.get('gd')), s: okForm(params.get('gs')) };
if (P.form) GENDER[AS] = okForm(P.form);
const save = () => localStorage.setItem(PKEY, JSON.stringify(P));
let REPLY = '';

function render() {
  if (!LINK_KEY) { $('#p').innerHTML = `<div class="onboard"><p class="subtle">This link is incomplete. Ask your partner to send it again.</p></div>`; return; }
  const n = keys.filter(k => P.a[k]).length;
  $('#p').innerHTML = `
  <div class="fade">
    <img src="icon.svg" alt="" style="width:56px;height:56px;border-radius:16px">
    <div class="big-title" style="font-size:30px;margin-top:12px">Your list</div>
    <p class="subtle" style="font-size:16px">${INVITER ? `<b style="color:var(--text)">${esc(INVITER)}</b> is` : 'Your partner is'} ${AS === 'd' ? 'exploring submission with you, and wants to know what <em>you</em> want as the one who leads' : 'learning to lead with care, and wants to know what <em>you</em> want'}: your yes, your maybe, and your no.</p>
    ${dyns.length ? `<div class="card" style="padding:14px 16px"><div class="eyebrow">Set up for you</div><p style="margin:6px 0 0;font-size:15px">You're exploring ${dyns.map(id => { const d = DYNAMICS.find(x => x.id === id); return `<b>${d.emoji} ${d.name}</b>`; }).join(' + ')} together. Those questions come first, then everything else, so you can talk about all of it.</p></div>` : ''}
    <div class="card">
      <ul style="margin:0;padding-left:18px;font-size:15px">
        <li><b>There are no wrong answers.</b> Answer for yourself, not for them.</li>
        <li><b>Any "No" is final</b> and never needs explaining.</li>
        <li>Tap <b>?</b> for an example, and <b>＋ Add a note</b> to spell out your own boundaries on anything.</li>
        <li>Take your time. Your answers are saved on this phone until you send them.</li>
        <li>Your partner only sees what you send. You can change your answers and send again any time.</li>
      </ul>
    </div>
    <label class="f" style="margin-top:0">Word your list for me as</label>
    <div class="chip-wrap">${FORMS.map(([f, l]) => `<button class="chip ${GENDER[AS] === f ? 'on' : ''}" data-form="${f}">${l}</button>`).join('')}</div>
    <div class="callout">${ANSWER_HELP[AS]}</div>
    <div class="progress"><div style="width:${n / keys.length * 100}%"></div></div>
    <p style="margin:0;font-size:13px;color:var(--muted)">${n} of ${keys.length} answered</p>

    <p style="font-size:14px;color:var(--muted)">It's a long list on purpose, so you can cover everything. Tap a heading to fold it away. Skip anything you're not ready to answer.</p>
    ${Object.entries(cats).map(([cat, items]) => catBlock(cat.replace(' · your dynamic', ''), items, AS, k => P.a[k], k => P.n[k])).join('')}

    <div class="section-label">In your own words</div>
    <div class="card">${NEG_TEXT.map(f => `<label class="f">${g(f[AS][0])}</label><textarea data-t="${f.id}" placeholder="${esc(g(f[AS][1]))}">${esc(P.t[f.id])}</textarea>`).join('')}</div>

    <div class="card hero-q">
      <div class="eyebrow eq">♡ When you're ready</div>
      <p style="margin:6px 0 0;font-size:15px">This makes a private, encrypted link with your answers. Send it to your partner in a private chat. When they open it, your answers appear in their app.</p>
      <button class="btn green" id="send" ${n ? '' : 'disabled'}>Send my answers</button>
      ${REPLY ? `<label class="f">Or copy this link and send it yourself</label><input type="text" readonly value="${esc(REPLY)}" onclick="this.select()">` : ''}
      ${P.sentAt ? `<p style="margin:10px 0 0;font-size:13px;color:var(--muted)">Last sent ${new Date(P.sentAt + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}. Change anything and send again whenever you like.</p>` : ''}
    </div>
    <button class="btn ghost" id="wipe" style="margin-bottom:40px">Clear my answers from this phone</button>
  </div>`;
}

document.addEventListener('click', async e => {
  if (negListClick(e)) return;
  const fb = e.target.closest('[data-form]');
  if (fb) { P.form = fb.dataset.form; GENDER[AS] = P.form; save(); const y = scrollY; render(); window.scrollTo(0, y); return; }
  const b = e.target.closest('[data-ans]');
  if (b) {
    const k = b.dataset.ans; P.a[k] = P.a[k] === b.dataset.v ? '' : b.dataset.v; save();
    b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.v === P.a[k]));
    const n = keys.filter(k => P.a[k]).length;
    $('.progress div').style.width = n / keys.length * 100 + '%'; $('.progress').nextElementSibling.textContent = `${n} of ${keys.length} answered`;
    $('#send').disabled = !n; return;
  }
  if (e.target.id === 'send') {
    e.target.disabled = true; e.target.textContent = 'Preparing…';
    try {
      const a = {}, nt = {}; for (const k of keys) { if (P.a[k]) a[k] = P.a[k]; if (P.n[k]) nt[k] = P.n[k]; }
      const today = new Date().toLocaleDateString('en-CA');
      const u = new URL('index.html', location.href); u.hash = 'r=' + await sealPayload({ v: 1, at: today, a, n: nt, t: P.t }, LINK_KEY);
      REPLY = u.href;
      const r = await shareOrCopy(REPLY, 'My list', 'Here are my answers. Open this on your phone:');
      if (r !== 'cancelled') { P.sentAt = today; save(); }
      toast(r === 'copied' ? 'Link copied. Paste it to your partner.' : r === 'shared' ? 'Sent ♡' : r === 'cancelled' ? 'Not sent' : 'Copy the link below');
    } catch { toast('Something went wrong. Please try again.'); }
    render(); return;
  }
  if (e.target.id === 'wipe' && confirm('Clear all your answers from this phone? Anything you already sent stays with your partner.')) {
    localStorage.removeItem(PKEY); P = { a: {}, t: {}, n: {} }; REPLY = ''; render(); window.scrollTo(0, 0);
  }
});
let timer;
document.addEventListener('input', e => {
  if (e.target.dataset.nnote !== undefined) { P.n[e.target.dataset.nnote] = e.target.value; clearTimeout(timer); timer = setTimeout(() => { save(); toast('Saved on this phone'); }, 700); return; }
  const id = e.target.dataset.t; if (!id) return;
  P.t[id] = e.target.value; clearTimeout(timer); timer = setTimeout(() => { save(); toast('Saved on this phone'); }, 700);
});

render();
