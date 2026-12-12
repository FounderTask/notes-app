/* ================= Lead Well: Tools screens (negotiate, plan, aftercare, debrief, reference) ================= */
const TOOLS = [
  ['negotiate', '🤝', 'Negotiate', 'Your list, their list, and where you overlap'],
  ['plan', '🗒️', 'Plan a Scene', 'Agreements, signals, safety checklist'],
  ['aftercare', '🫶', 'Aftercare Plan', 'What you each need afterward'],
  ['debrief', '💬', 'Debrief', 'Reflect together after a scene'],
  ['reference', '🛟', 'Quick Reference', 'Safewords, safety checks, emergencies']
];

const KIT = ['Safety shears within reach (if using restraints)', 'Water nearby', 'Blanket for aftercare', 'Phone charged and reachable', 'Both of us are sober', 'Neither of us is angry or upset', 'We reviewed hard limits today', 'We said the safeword and nonverbal signal out loud', 'Room is warm and clear of hazards', 'Any restraints come off in seconds'];

function negStatus(a, b) {
  if (a === 'no' || b === 'no') return '<span class="pill r">Off limits</span>';   // one "No" is enough
  if (!a || !b) return '<span class="pill n">—</span>';
  if (a === 'yes' && b === 'yes') return '<span class="pill g">Both yes</span>';
  if (['yes', 'curious'].includes(a) && ['yes', 'curious'].includes(b)) return '<span class="pill y">Go slowly</span>';
  return '<span class="pill y">Talk first</span>';
}
const ta = (attr, k, val, label, ph) => `<label class="f">${label}</label><textarea data-${attr}="${k}" placeholder="${esc(ph)}">${esc(val)}</textarea>`;
const inp = (attr, k, val, label, ph, type = 'text') => `<label class="f">${label}</label><input type="${type}" data-${attr}="${k}" placeholder="${esc(ph)}" value="${esc(val)}">`;

const TOOL_VIEWS = {
  negotiate: () => {
    const n = D.neg, t = D.negText, cats = negList(), ME = myRole(), TH = otherRole(ME);
    const seg = `<div class="seg seg3" style="margin-top:4px">${[['mine', 'My list'], ['partner', 'Partner\'s list'], ['compare', 'Compare']].map(([k, l]) =>
      `<button class="${NEGTAB === k ? 'on' : ''}" data-negtab="${k}">${l}</button>`).join('')}</div>`;
    const list = who => Object.entries(cats).map(([cat, items]) => catBlock(cat, items, who, k => n[k]?.[who], k => D.negNote?.[k]?.[who])).join('');
    const fields = who => `<div class="section-label">${who === ME ? 'In my own words' : 'In their own words'}</div><div class="card">${NEG_TEXT.map(f =>
      ta('negtext', `${who}_${f.id}`, t[`${who}_${f.id}`], f[who][0], f[who][1])).join('')}</div>`;
    const answered = who => Object.values(cats).flat().filter(k => n[k]?.[who]).length, total = Object.values(cats).flat().length;

    if (NEGTAB === 'mine') return `${seg}
      <p class="subtle" style="margin-top:14px">Your side, as the ${ME === 'd' ? g('{dom}') : 'submissive'}. Every limit is here, not just your dynamics', so you can talk about all of it. ${ME === 'd' ? 'Your limits matter as much as theirs.' : 'Any "No" is final and never needs explaining.'} ${answered(ME)} of ${total} answered. Tap a heading to fold it away.</p>
      <div class="callout">${ANSWER_HELP[ME]}</div>
      ${list(ME)}${fields(ME)}${sendMineCard()}`;

    if (NEGTAB === 'partner') {
      const got = D.partnerList?.receivedAt;
      return `${seg}
      ${PENDING ? `<div class="card hero-q" style="margin-top:14px">
        <div class="eyebrow eq">♡ New answers arrived</div>
        <h2>Your partner sent their list</h2>
        <p style="color:var(--muted);font-size:15px;margin:0">${Object.keys(PENDING.a || {}).length} answers${PENDING.at ? `, completed ${prettyDate(PENDING.at)}` : ''}. Adding them replaces any answers already in their column.</p>
        <button class="btn green" data-action="importPartner">Add to our list</button>
        <button class="btn ghost" data-action="dismissImport">Not now</button></div>` : ''}
      ${D.link ? `<div class="card" style="margin-top:14px"><div class="eyebrow">Linked ♡</div>
        <p style="margin:8px 0 0;font-size:15px">You joined from ${esc(theirName())}'s invite. When they send their answers from their app, open the link on this phone and they appear here.</p></div>` : `
      <div class="card" style="margin-top:14px">
        <div class="eyebrow">Invite your partner</div>
        <p style="margin:8px 0 0;font-size:15px">The link sets up your partner's own Lead Well on their phone: they choose a password, and their list opens ready to fill in, worded for their side, with your dynamics already chosen. When they send it, open their link on this phone and their answers appear here.</p>
        <ul style="font-size:14px;color:var(--muted);margin:10px 0 0">
          <li>Their account is completely separate. They never see your answers or your password, and you only see what they send.</li>
          <li>Once linked, you can send each other your lists${isSub() ? ', and you can send ideal scenes' : ''}. Every link is encrypted. Send them in a private chat.</li>
        </ul>
        <button class="btn" data-action="sendPartner">${got ? 'Send a fresh link' : 'Send link to my partner'}</button>
        ${LAST_LINK ? `<label class="f">Or copy this link</label><input type="text" readonly value="${esc(LAST_LINK)}" onclick="this.select()">` : ''}
      </div>`}
      <div class="card">
        ${got ? `<b>✓ Answers received ${prettyDate(got)}</b><p style="margin:4px 0 0;font-size:14px;color:var(--muted)">${answered(TH)} of ${total} answered. See them side by side in Compare.</p>`
              : `<b>Waiting for their answers</b><p style="margin:4px 0 0;font-size:14px;color:var(--muted)">${answered(TH) ? `${answered(TH)} of ${total} filled in so far.` : 'Nothing yet.'}</p>`}
        <button class="btn ghost" data-action="togetherToggle">${NEG_TOGETHER ? 'Hide their list' : 'Or fill in their list together on this phone'}</button>
      </div>
      ${NEG_TOGETHER ? `<div class="callout">Hand them the phone. These are phrased for them. ${ANSWER_HELP[TH]}</div>${list(TH)}${fields(TH)}` : ''}`;
    }

    const lbl = v => v ? ANSWERS.find(a => a[0] === v)[1] : '—';
    const legacy = ['hard', 'soft', 'health', 'words', 'desires'].filter(k => t[k]);
    return `${seg}
      <p class="subtle" style="margin-top:14px">Where you overlap. Anything either of you marks "No" is off limits, and that never needs explaining. Notes show under each item.</p>
      ${Object.entries(cats).map(([cat, items]) => `
        <details class="ncat" open><summary><span>${cat}</span><small>${items.filter(it => n[it]?.d === 'no' || n[it]?.s === 'no').length} off limits</small></summary>
        <div class="card" style="padding:4px 16px;margin-top:8px">${items.map(it => `
          <div class="neg-item"><div class="nm"><span>${esc(roleText(it, ME))}</span>${negStatus(n[it]?.[ME], n[it]?.[TH])}</div>
          <div class="cmp"><span>You: <b>${lbl(n[it]?.[ME])}</b></span><span>Partner: <b>${lbl(n[it]?.[TH])}</b></span></div>${[ME, TH].filter(w => D.negNote?.[it]?.[w]).map(w => `<div class="cmp-note"><span style="color:${w === ME ? 'var(--accent)' : 'var(--green)'}">${w === ME ? 'Your note' : 'Their note'}:</span> ${esc(D.negNote[it][w])}</div>`).join('')}</div>`).join('')}
        </div></details>`).join('')}
      <div class="section-label">In your own words</div>
      ${NEG_TEXT.map(f => (t[ME + '_' + f.id] || t[TH + '_' + f.id]) ? `<div class="card"><b>${f.s[0].replace('Your ', '').replace(/^./, c => c.toUpperCase())}</b>
        ${t[ME + '_' + f.id] ? `<p style="margin:8px 0 0;font-size:15px"><span style="color:var(--accent)">You:</span> ${esc(t[ME + '_' + f.id]).replace(/\n/g, '<br>')}</p>` : ''}
        ${t[TH + '_' + f.id] ? `<p style="margin:8px 0 0;font-size:15px"><span style="color:var(--green)">Partner:</span> ${esc(t[TH + '_' + f.id]).replace(/\n/g, '<br>')}</p>` : ''}</div>` : '').join('') || '<p class="subtle">Nothing written yet.</p>'}
      ${legacy.length ? `<div class="section-label">Notes from before</div><div class="card">${legacy.map(k => `<p style="margin:0 0 8px;font-size:15px"><span style="color:var(--muted)">${k}:</span> ${esc(t[k])}</p>`).join('')}</div>` : ''}
      <button class="btn danger" data-action="clearNeg">Clear both lists</button>`;
  },
  plan: () => {
    const p = D.plan, kit = p.kit || {}, ready = KIT.every((_, i) => kit[i]);
    return `
    <p class="subtle" style="margin-top:4px">A plan keeps you both clear on what's agreed, so nothing new gets added mid-scene.</p>
    <div class="card">
      <div class="row">${inp('plan', 'date', p.date, 'Date', '', 'date')}<div>${inp('plan', 'length', p.length, 'Length', 'e.g. 15 min')}</div></div>
      ${ta('plan', 'goal', p.goal, 'What we want it to feel like', 'e.g. slow, playful, taken care of')}
      ${ta('plan', 'activities', p.activities, 'Agreed activities (only these)', 'e.g. blindfold, commands, praise')}
      ${ta('plan', 'notincluded', p.notincluded, 'Specifically NOT included', 'e.g. no cuffs this time')}
      ${inp('plan', 'safeword', p.safeword, 'Safeword', 'e.g. Red')}
      ${inp('plan', 'slowword', p.slowword, 'Slow-down word', 'e.g. Yellow')}
      ${inp('plan', 'nonverbal', p.nonverbal, 'Nonverbal signal', 'e.g. drop the ball')}
      ${inp('plan', 'checkins', p.checkins, 'How often I\'ll check in', 'e.g. "Color?" every few minutes')}
      ${inp('plan', 'ending', p.ending, 'How it ends', 'e.g. "We\'re done," blindfold off, hold them')}
    </div>
    <div class="section-label">Pre-scene checklist</div>
    <div class="card" style="padding:6px 16px">${KIT.map((k, i) => `<label class="check"><input type="checkbox" data-kit="${i}" ${kit[i] ? 'checked' : ''}><span>${k}</span></label>`).join('')}</div>
    <div id="readyBox">${readyBox(ready)}</div>
    <button class="btn green" data-x="startScene">${D.sceneTimer ? 'Open the running scene timer' : 'Start scene timer'}</button>
    <p style="margin:6px 2px 0;font-size:12.5px;color:var(--muted)">Quiet check-in nudges and restraint reminders while you play. See Tools → Scene Timer.</p>
    <button class="btn danger" data-action="clearPlan">Start a new plan</button>`;
  },
  aftercare: () => {
    const a = D.after;
    return `
    <p class="subtle" style="margin-top:4px">Decide this ahead of time. Right after a scene, people often can't say what they need.</p>
    <div class="section-label">Submissive${isSub() ? ' (you)' : ''}</div>
    <div class="card">${ta('after', 's_phys', a.s_phys, 'Physical', 'e.g. hold me, blanket, juice')}${ta('after', 's_emo', a.s_emo, 'Emotional', 'e.g. tell me I did well')}${ta('after', 's_avoid', a.s_avoid, 'Avoid afterward', 'e.g. jumping straight to phones')}</div>
    <div class="section-label">Dominant${isSub() ? '' : ' (you)'}</div>
    <div class="card">${ta('after', 'd_phys', a.d_phys, 'Physical', 'e.g. cuddling, a shower together')}${ta('after', 'd_emo', a.d_emo, 'Emotional', 'e.g. hearing they enjoyed it')}${ta('after', 'd_avoid', a.d_avoid, 'Avoid afterward', 'e.g. being left alone right away')}</div>
    <div class="section-label">Next day</div>
    <div class="card">${ta('after', 'nextday', a.nextday, 'Our check-in plan', 'e.g. text in the morning, talk that evening')}${ta('after', 'drop', a.drop, 'What helps if one of us is in drop', 'e.g. comfort food, a movie, extra texts')}</div>`;
  },
  debrief: () => {
    const j = D.journal;
    return `
    <p class="subtle" style="margin-top:4px">Talk this through together a day or so after a scene, once you've both come down.</p>
    <div class="card">
      <label class="f">Date</label><input type="date" id="jDate" value="${today()}">
      <label class="f">Overall</label><select id="jFeel"><option value="g">Great: want more like this</option><option value="y">Mixed: some things to adjust</option><option value="r">Not good: needs a real talk</option></select>
      <label class="f">What worked? What felt best?</label><textarea id="jGood"></textarea>
      <label class="f">Anything uncomfortable or unexpected?</label><textarea id="jBad"></textarea>
      <label class="f">Were check-ins and signals enough?</label><textarea id="jSignals"></textarea>
      <label class="f">Aftercare, and any drop?</label><textarea id="jAfter"></textarea>
      <label class="f">What we'll change or try next time</label><textarea id="jNext"></textarea>
      <button class="btn" data-action="saveJournal">Save debrief</button>
    </div>
    <div class="section-label">Past debriefs (${j.length})</div>
    ${j.length ? j.slice().reverse().map(e => `
      <div class="card">
        <div class="row"><div><b>${prettyDate(e.date)}</b> <span class="pill ${e.feel}">${{ g: 'Great', y: 'Mixed', r: 'Needs a talk' }[e.feel]}</span></div>
        <div style="flex:0"><button class="btn ghost sm" data-del="${e.id}">Delete</button></div></div>
        ${[['Worked', e.good], ['Uncomfortable', e.bad], ['Signals', e.signals], ['Aftercare', e.after], ['Next time', e.next]].filter(x => x[1]).map(([l, v]) => `<p style="margin:8px 0 0;font-size:15px"><span style="color:var(--muted)">${l}:</span> ${esc(v).replace(/\n/g, '<br>')}</p>`).join('')}
      </div>`).join('') : '<p class="subtle">No debriefs yet.</p>'}`;
  },
  reference: () => `
    <div class="card"><b>Signals</b>
      <div class="lights" style="margin-top:10px"><div class="light g">GREEN<small>Keep going</small></div><div class="light y">YELLOW<small>Ease off</small></div><div class="light r">RED<small>Stop all</small></div></div>
      <p style="margin:10px 0 0;font-size:15px">Dropped object or 3 taps = <b>RED</b>. No clear answer = <b>RED</b>.</p></div>
    <div class="card"><b>If they safeword</b><ol class="steps" style="margin-bottom:0">
      <li>Stop immediately</li><li>Drop the role; use your normal voice</li><li>Release restraints; remove blindfold or gag</li><li>"What do you need?"</li><li>Comfort, water, warmth</li><li>Thank them. Talk later, no blame.</li></ol></div>
    <div class="card"><b>Restraint checks</b><ul style="margin-bottom:0">
      <li>Two fingers fit underneath</li><li>Nail color returns within ~2 seconds</li><li>Hands and feet warm and normal color</li><li>Tingling or numbness: <b>release now</b></li><li>Never leave them alone · shears in reach</li><li>Nothing on the neck, ever</li></ul></div>
    <div class="card"><b>Impact zones</b><p style="margin:8px 0 0;font-size:15px"><span class="pill g">Safer</span> Buttocks, upper back of thighs</p>
      <p style="margin:8px 0 0;font-size:15px"><span class="pill r">Avoid</span> Lower back/kidneys, spine, tailbone, neck, head, face, joints, stomach, back of knees</p></div>
    <div class="card"><b>Get medical help for</b><ul>
      <li>Numbness or weakness that doesn't resolve</li><li>Any loss of consciousness or neck injury</li><li>Blood in urine after impact</li><li>Deep cuts, burns, possible broken bones</li><li>Chest pain or trouble breathing</li></ul>
      <a href="tel:911" class="btn danger" style="text-align:center;text-decoration:none">Emergency: call 911 (US)</a></div>
    <div class="card"><b>Never</b><ul style="margin-bottom:0">
      <li>Play drunk, high, or angry</li><li>Add unnegotiated things mid-scene</li><li>Punish or sulk over a safeword</li><li>Restrict breathing or press on the neck</li><li>Leave a restrained person alone</li></ul></div>`
};
const readyBox = r => `<div class="callout ${r ? 'good' : 'warn'}">${r ? '<strong>Ready</strong>Everything\'s checked. Go slow and have fun.' : '<strong>Not ready yet</strong>Finish the checklist before you begin.'}</div>`;
