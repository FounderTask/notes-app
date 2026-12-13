/* ---------------- D/s dynamics ----------------
   Each dynamic tailors the 30-day path with:
   - personal / partner: 3 tasks each (learn → practice → fuller session), placed into the flexible
     days of the plan (P_SLOTS / Q_SLOTS in tasks.js). With several dynamics, they're interleaved.
   - module: a dynamic-specific Learn module (shown in Learn and linked from tailored days)
   - neg: an extra negotiation category shown first in Tools → Negotiate
   - ongoing: extra daily practices added to the post-Day-30 rotation */
const DYNAMICS = [
{
  id: 'scene', emoji: '🌙', name: 'Bedroom / Scene-Based',
  short: 'Power exchange during intimate time only. Equals the rest of the time.',
  focus: ['Scene craft', 'Negotiation', 'Aftercare'],
  module: {
    id: 'dyn-scene', title: 'Your Dynamic: Scene-Based D/s', blurb: 'Building scenes with a clear start, middle, and end.',
    body: `
    <p>In a scene-based dynamic, D/s lives inside a "container": a stretch of time with a clear beginning and end. Outside it you're equal partners. For many couples this is the healthiest and most sustainable way to explore.</p>
    <h3>The shape of a good scene</h3>
    <ul>
      <li><strong>Opening ritual:</strong> a clear signal that the scene has started, like a phrase ("Kneel for me"), dimming the lights, or putting on a blindfold. It helps both of you shift headspace.</li>
      <li><strong>Warm-up:</strong> start gentle. Build trust and arousal before intensity.</li>
      <li><strong>Build:</strong> increase intensity slowly, checking in as you go.</li>
      <li><strong>Peak:</strong> the most intense part. Keep it shorter than you think.</li>
      <li><strong>Cool-down:</strong> ease off gradually rather than stopping abruptly.</li>
      <li><strong>Closing ritual:</strong> a clear end ("We're done. Come here.") that moves straight into aftercare.</li>
    </ul>
    <div class="callout"><strong>Why rituals matter</strong>Clear openings and closings stop the dynamic from leaking into daily life without both of you agreeing to it.</div>
    <h3>Common pitfalls</h3>
    <ul><li>Escalating too fast because it's going well</li><li>Skipping aftercare because the scene was "light"</li><li>Bringing scene behavior into a real disagreement later</li></ul>`,
    quiz: { q: 'Why use an opening and closing ritual?', opts: ['It looks more professional', 'It clearly marks when the dynamic is on and off', 'It replaces the need for safewords', 'It makes scenes longer'], a: 1,
      why: 'Rituals help both partners shift headspace, and keep the dynamic inside the time you agreed on.' }
  },
  neg: ['Opening ritual (phrase, gesture)', 'Closing ritual into aftercare', 'Scenes planned ahead vs. spontaneous (with a check-in)', 'Scene length: short (under 20 min)', 'Long scenes', 'Lights dimmed / music'],
  ongoing: [{ type: 'reflect', min: 5, title: 'Scene arc check', why: 'Pacing is the difference between good and great scenes.', steps: ['Think about your last scene. Did it have a clear warm-up, build, and cool-down? Which part would you lengthen next time?'] }]
},
{
  id: 'protocol', emoji: '🎩', name: 'Protocol & Ritual',
  short: 'Titles, rules, positions, and rituals that create structure.',
  focus: ['Clear rules', 'Consistency', 'Fair follow-through'],
  module: {
    id: 'dyn-protocol', title: 'Your Dynamic: Protocol & Ritual', blurb: 'Rules that feel good, and how to handle it when they\'re broken.',
    body: `
    <p>Protocol dynamics use structure (titles, rituals, rules, positions) to create a felt sense of the power exchange. Done well, structure feels grounding and intimate. Done badly, it feels like a job.</p>
    <h3>Writing good rules</h3>
    <ul>
      <li><strong>Few and meaningful:</strong> start with 1–3 rules. Each should mean something to both of you.</li>
      <li><strong>Specific:</strong> "Greet me with a kiss when I get home" beats "be respectful."</li>
      <li><strong>Doable:</strong> rules that collide with work, health, or real life breed guilt, not connection.</li>
      <li><strong>Agreed:</strong> negotiated out of role, written down, and reviewed regularly.</li>
      <li><strong>Discreet in public</strong> unless you've both agreed otherwise. Don't involve people who haven't consented.</li>
    </ul>
    <h3>When a rule gets broken</h3>
    <ul>
      <li>First, get curious. Was the rule unclear, unrealistic, or was something going on?</li>
      <li>Any "consequence" must be negotiated in advance, light, and something your partner actually consented to. Many couples use playful "funishments."</li>
      <li><strong>Never</strong> issue consequences when you're genuinely angry, and never for using a safeword or setting a limit.</li>
      <li>Sometimes the right response is to change the rule.</li>
    </ul>
    <div class="callout warn"><strong>Watch for creep</strong>Protocol can slowly expand into control over money, friends, or health. Any expansion should be an explicit, revisable agreement.</div>`,
    quiz: { q: 'Your partner forgot a rule because work was overwhelming. The best first response?', opts: ['Issue the agreed consequence right away', 'Get curious about what happened, and adjust the rule if needed', 'Add a stricter rule', 'Ignore it'], a: 1,
      why: 'Rules serve the relationship. Curiosity first. Unrealistic rules should change.' }
  },
  neg: ['Titles at home (e.g. Sir / Ma\'am)', 'Daily ritual (greeting, good-night)', 'Written rules', 'Playful consequences ("funishments")', 'Discreet public protocol'],
  ongoing: [{ type: 'partner', min: 10, title: 'Rule review', why: 'Rules should evolve with you.', steps: ['Review your rules together. Keep, change, or drop each one.'], solo: 'Note which rules feel alive and which feel stale.' }]
},
{
  id: 'service', emoji: '☕', name: 'Service-Oriented',
  short: 'Your partner finds fulfillment in serving you: tasks, care, acts of devotion.',
  focus: ['Clear requests', 'Appreciation', 'Fairness'],
  module: {
    id: 'dyn-service', title: 'Your Dynamic: Service', blurb: 'Receiving service well, without exploiting it.',
    body: `
    <p>For a service-oriented submissive, doing things for you (making your coffee, running your bath, preparing your clothes) is an expression of devotion and a source of real fulfillment. Your job is to <em>receive</em> it well.</p>
    <h3>The Dominant's skills in service</h3>
    <ul>
      <li><strong>Clear requests:</strong> specific, with standards. "Coffee, oat milk, in the blue mug, by 8" is easier to serve than "make me coffee."</li>
      <li><strong>Noticing:</strong> acknowledge every act of service. Unnoticed service feels like chores.</li>
      <li><strong>Specific appreciation:</strong> "You remembered the blue mug. That made my morning."</li>
      <li><strong>Teaching:</strong> if you want something done a certain way, show them kindly.</li>
    </ul>
    <h3>Keep it fair</h3>
    <ul>
      <li>Service isn't a way to offload a fair share of household work your partner hasn't chosen.</li>
      <li>Agree which areas of life service covers, and revisit it, especially during stressful times.</li>
      <li>Make sure your partner's needs (rest, money, friendships, health) are protected.</li>
    </ul>
    <div class="callout good"><strong>The test</strong>Does your partner feel fulfilled and appreciated, or tired and taken for granted? Ask regularly.</div>`,
    quiz: { q: 'What turns service into chores?', opts: ['Specific requests', 'Not noticing or appreciating it', 'Having standards', 'Asking for service often'], a: 1,
      why: 'Acknowledgment is what makes service feel like devotion instead of labor.' }
  },
  neg: ['Domestic service (drinks, meals, tidying)', 'Personal care (baths, massage, grooming)', 'Standing tasks with standards', 'Service while in a position (kneeling)', 'Areas of life NOT covered by service'],
  ongoing: [{ type: 'partner', min: 5, title: 'Fulfilled or tired?', why: 'Service should energize, not drain.', steps: ['Ask: "Is serving me feeling fulfilling lately, or tiring?" Adjust together.'], solo: 'Reflect: are you appreciating service enough?' }]
},
{
  id: 'caregiver', emoji: '🧸', name: 'Caregiver / Little',
  short: 'A nurturing, structured dynamic: you guide and care; they get to feel small and safe.',
  focus: ['Nurturing structure', 'Gentle rules', 'Emotional attunement'],
  module: {
    id: 'dyn-caregiver', title: 'Your Dynamic: Caregiver / Little', blurb: 'Nurturing authority, gentle rules, and protecting consent in headspace.',
    body: `
    <p>In a Caregiver/little (CG/l) dynamic between consenting adults, the Dominant takes a protective, guiding role, and the submissive gets to let go into a younger, playful, cared-for headspace ("little space"). It's mostly about comfort, structure, and nurture.</p>
    <h3>The caregiver's skills</h3>
    <ul>
      <li><strong>Warm firmness:</strong> gentle but consistent. "It's bedtime now" said kindly and meant.</li>
      <li><strong>Gentle rules:</strong> drink water, go to bed on time, check in when you get home. Rules that actually support their wellbeing.</li>
      <li><strong>Praise and rewards:</strong> stickers, a favorite activity, words of pride.</li>
      <li><strong>Emotional attunement:</strong> little space can bring up big feelings. Comfort comes first.</li>
    </ul>
    <h3>Protect consent in headspace</h3>
    <ul>
      <li>Deep little space can make it harder to negotiate or say no clearly. <strong>Negotiate everything when you're both fully adult and out of headspace.</strong></li>
      <li>Never introduce something new while your partner is in little space.</li>
      <li>Agree on simple signals they can use even when in headspace (a color, a stuffed animal held up).</li>
    </ul>
    <h3>Keep it adult and private</h3>
    <ul><li>This is roleplay between consenting adults. Keep it private, and never involve anyone who hasn't consented.</li><li>Remember your partner is a capable adult outside the dynamic.</li></ul>`,
    quiz: { q: 'When should you negotiate new activities in a CG/l dynamic?', opts: ['While they\'re in little space, so they feel safe', 'When you\'re both fully out of headspace', 'Anytime it comes up', 'Only after a scene'], a: 1,
      why: 'Headspace can affect someone\'s ability to negotiate or refuse clearly. Negotiate as two adults.' }
  },
  neg: ['Caregiver titles / pet names', 'Gentle daily rules (bedtime, water)', 'Strict rules and discipline', 'Rewards (stickers, treats, activities)', 'Comfort items (stuffed animals, blankets)', 'Playful activities (coloring, cartoons)', 'Signals usable in little space'],
  ongoing: [{ type: 'partner', min: 5, title: 'Caring check-in', why: 'Caregiving is ongoing attention.', steps: ['Ask how they\'re really doing today, and offer one small act of care.'], solo: 'Send a caring message or plan a small comfort.' }]
},
{
  id: 'sensation', emoji: '🪶', name: 'Sensation & Impact',
  short: 'Focused on physical sensation: teasing, temperature, spanking, building intensity.',
  focus: ['Physical safety', 'Reading the body', 'Pacing intensity'],
  module: {
    id: 'dyn-sensation', title: 'Your Dynamic: Sensation & Impact', blurb: 'Pacing sensation, warming up, and reading the body.',
    body: `
    <p>Sensation-focused dynamics center physical experience: soft to sharp, warm to cold, light to intense. As the Dominant, you're the conductor, controlling pace, contrast, and intensity.</p>
    <h3>Principles of good sensation play</h3>
    <ul>
      <li><strong>Contrast:</strong> alternating soft and sharp, or warm and cool, makes each sensation stronger.</li>
      <li><strong>Warm up:</strong> start light and slow. Skin and nervous systems need time.</li>
      <li><strong>The wave:</strong> build, ease, build a little higher. Avoid steady escalation without breaks.</li>
      <li><strong>Touch in between:</strong> resting your hand on the area connects you and lets you feel heat and tension.</li>
      <li><strong>Test on yourself:</strong> try every implement on your own thigh first.</li>
    </ul>
    <h3>Reading the body</h3>
    <ul><li>Leaning into sensation, steady breathing: good.</li><li>Pulling away, holding breath, sudden stillness: ease off and check in.</li><li>Adrenaline masks pain. Marks may appear later than you expect.</li></ul>
    <div class="callout warn"><strong>Read Impact Play Safety too</strong>Know the safer zones and the zones to avoid before any impact.</div>`,
    quiz: { q: 'What makes sensations feel stronger without more force?', opts: ['Going faster', 'Contrast: alternating soft and sharp, warm and cool', 'Using heavier implements', 'Skipping warm-up'], a: 1,
      why: 'Contrast heightens perception, so you get more intensity with less risk.' }
  },
  neg: ['Spanking warm-up (hand)', 'Visible marks (and where)', 'Wartenberg wheel / textured tools'],
  ongoing: [{ type: 'solo', min: 5, title: 'Self-test a new sensation', why: 'Know what you give.', steps: ['Test one sensation or tool on yourself at 3 strengths, and note how each feels.'] }]
},
{
  id: 'primal', emoji: '🐺', name: 'Primal / Playful',
  short: 'Physical, instinctive play: chasing, playful wrestling, growling, being "caught."',
  focus: ['Physical safety', 'Clear tap-out', 'Controlled strength'],
  module: {
    id: 'dyn-primal', title: 'Your Dynamic: Primal Play', blurb: 'Instinctive, physical play, and keeping it safe.',
    body: `
    <p>Primal play taps into instinct: chasing, pouncing, playful wrestling, growling, pinning. It can feel wild and freeing, and it carries real physical risk, so the safety structure matters even more.</p>
    <h3>Non-negotiable safety</h3>
    <ul>
      <li><strong>Tap-out = red.</strong> Two or more taps on you or the floor means stop instantly, just like in wrestling. Practice it.</li>
      <li><strong>Nothing on the neck</strong>: no headlocks, chokes, or forearm across the throat.</li>
      <li><strong>No joint locks</strong> or twisting limbs.</li>
      <li><strong>Use about 50% of your strength.</strong> Control is the point, not domination by force.</li>
      <li><strong>Clear the space:</strong> soft surfaces, no sharp corners, no glass. Mats or a mattress on the floor are ideal.</li>
      <li>Trimmed nails, no jewelry, and warm up first.</li>
    </ul>
    <h3>Watch for</h3>
    <ul>
      <li>Adrenaline masks pain, so check for injuries afterward.</li>
      <li>Real panic (versus playful struggle). It looks and sounds different. If you're unsure, stop and check.</li>
      <li>Size and strength differences. Adjust accordingly.</li>
    </ul>
    <div class="callout warn"><strong>Struggle and consent</strong>Playful resistance must be negotiated in advance, with signals that cut through the play. Tap-out and safewords always win.</div>`,
    quiz: { q: 'Your partner taps the floor twice during playful wrestling. What do you do?', opts: ['Keep going, it\'s part of the play', 'Loosen your grip a little', 'Stop and release immediately', 'Ask if they\'re sure'], a: 2,
      why: 'A tap-out is a safeword. Stop and release instantly.' }
  },
  neg: ['Chasing / being caught', 'Playful wrestling', 'Rough wrestling', 'Pinning (wrists, body weight)', 'Growling / non-verbal sounds', 'Playful struggle (negotiated)', 'Fighting back for real'],
  ongoing: [{ type: 'partner', min: 5, title: 'Tap-out refresh', why: 'Muscle memory keeps play safe.', steps: ['Practice the tap-out 3 times together.'], solo: 'Review your primal safety rules.' }]
},
{
  id: 'explore', emoji: '🧭', name: 'Not Sure Yet',
  short: 'Explore a little of everything and find what fits you both.',
  focus: ['Curiosity', 'Communication', 'Discovery'],
  module: {
    id: 'dyn-explore', title: 'Finding Your Dynamic', blurb: 'An overview of common D/s styles to explore together.',
    body: `
    <p>There's no single "right" way to do D/s. Many couples blend styles, or find their dynamic changes over time. Here are some common ones:</p>
    <ul>
      <li><strong>🌙 Scene-based:</strong> D/s only during intimate time, with clear starts and ends.</li>
      <li><strong>🎩 Protocol & ritual:</strong> titles, rules, and rituals that create structure.</li>
      <li><strong>☕ Service:</strong> the submissive finds fulfillment in acts of service.</li>
      <li><strong>🧸 Caregiver / little:</strong> nurturing guidance and a playful, younger headspace.</li>
      <li><strong>🪶 Sensation & impact:</strong> physical sensation as the focus.</li>
      <li><strong>🐺 Primal:</strong> instinctive, physical play like chasing and wrestling.</li>
    </ul>
    <h3>How to explore</h3>
    <ul><li>Each read this list and pick your top 2.</li><li>Talk about what draws you to them, and what feelings you hope for.</li><li>Try small, low-risk versions of overlapping interests.</li><li>You can change your dynamic in the app any time under Me.</li></ul>`,
    quiz: null
  },
  neg: [],
  ongoing: []
}
];

/* Tailored tasks per dynamic: personal = on your own, partner = only with consent */
const DYN_TASKS = {
  scene: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn the scene arc`, module: 'dyn-scene', why: `Scenes with a clear shape feel safer and more satisfying for both of you.`,
        steps: [`Read "Your Dynamic: Scene-Based D/s".`, `For each phase (opening, warm-up, build, cool-down, closing), write one thing you'd want to happen.`], prompt: `My ideal scene arc:` },
      { type: 'solo', min: 10, title: `Design your rituals`, module: 'dyn-scene', why: `A clear way to begin and end a scene gives you a confident first and last move.`,
        steps: [`Brainstorm 3 opening rituals: a phrase, a gesture, a change to the room.`, `Pick a closing ritual that leads straight into aftercare.`, `Say both out loud a few times.`], prompt: `My opening and closing rituals:` },
      { type: 'solo', min: 15, title: `Plan a full-arc scene`, tool: 'plan', why: `Planning each phase helps you pace intensity instead of rushing.`,
        steps: [`Open Tools → Plan a Scene.`, `Plan 15 minutes: opening ritual, slow warm-up, gentle build, cool-down, closing ritual into aftercare.`, `Use only "Both yes" activities.`], prompt: `My scene arc:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Talk about scenes`, why: `Knowing how your partner likes scenes to start and end makes your rituals land.`,
        steps: [`Ask: "What helps you shift into the mood? What helps you come back out?"`, `Share your ritual ideas and agree on one opening and one closing.`], prompt: `Our rituals:` },
      { type: 'partner', min: 10, title: `Practice the container`, why: `Practicing the start and end, without intensity, builds trust in the structure.`,
        steps: [`Do your opening ritual, then 3 minutes of simple instructions and praise.`, `Do your closing ritual.`, `Ask: "Did that feel like a clear start and end?"`], prompt: `How did the rituals feel?` },
      { type: 'partner', min: 15, title: `A slow build`, why: `Pacing is the difference between good and great scenes.`,
        steps: [`Lead a 10-minute scene focused only on pacing: slow warm-up, gentle build, deliberate cool-down.`, `Check in with "Color?" halfway.`, `Close with your ritual and aftercare.`], prompt: `What did slow pacing feel like?` }
    ]
  },
  protocol: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn protocol`, module: 'dyn-protocol', why: `Good protocol feels grounding, not like a job. It starts with understanding why.`,
        steps: [`Read "Your Dynamic: Protocol & Ritual".`, `Write 3 rituals or rules that would feel meaningful to you both, not like chores.`], prompt: `Ideas that feel meaningful:` },
      { type: 'solo', min: 5, title: `Find your protocol voice`, why: `Protocol lands best in a voice that's calm, clear, and warm.`,
        steps: [`Say out loud, slowly: "Position." "Ask properly." "Thank you, that was perfect." "You may." "Not yet."`, `Say each 3 times. Put real warmth into the praise.`, `Picture them answering "Yes, {title}." Notice how it feels to hear it.`], prompt: `Which felt most like you?` },
      { type: 'solo', min: 15, title: `Draft a protocol scene`, tool: 'plan', why: `A short, structured scene shows you how protocol feels in practice.`,
        steps: [`Open Tools → Plan a Scene.`, `Plan 10 minutes: a greeting ritual, a position, titles, asking permission, and praise.`, `Write how you'll release them from protocol at the end.`], prompt: `My protocol scene:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Design one ritual`, module: 'dyn-protocol', why: `One meaningful ritual teaches you more than a long list of rules.`,
        steps: [`Together, choose ONE small ritual: a greeting, a good-night routine, or a title used at home (like {titles}).`, `Agree when it applies, and what happens if it's forgotten. "Nothing, we just laugh" is a great start.`], prompt: `Our ritual:` },
      { type: 'partner', min: 5, title: `Run the ritual`, why: `Rituals come alive through consistency and acknowledgment.`,
        steps: [`Practice your ritual for the next few days.`, `Acknowledge it every time with a word, a touch, or praise.`, `Ask: "How is the ritual feeling for you?"`], prompt: `How is it going?` },
      { type: 'partner', min: 10, title: `Titles and a position`, why: `Trying protocol for a few minutes shows you both how it feels.`,
        steps: [`Have them use your title ("{title}", or whatever you agreed) and hold one comfortable position, like kneeling on a cushion, for 5 minutes.`, `Give lots of praise.`, `Release them clearly and ask how it felt.`], prompt: `How did it feel for each of you?` }
    ]
  },
  service: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn about service`, module: 'dyn-service', why: `Receiving service well, and fairly, is a skill.`,
        steps: [`Read "Your Dynamic: Service".`, `Write how you'd like to receive service, and what "fair" means for you two.`], prompt: `How I want to receive service:` },
      { type: 'solo', min: 10, title: `Write clear requests`, why: `Clear requests with standards are easier and more satisfying to serve.`,
        steps: [`Write 5 specific service requests your partner might enjoy.`, `For each, add what, how, and when.`], prompt: `My requests:` },
      { type: 'solo', min: 15, title: `Plan a service scene`, tool: 'plan', why: `A planned service scene lets you practice clear direction and appreciation.`,
        steps: [`Open Tools → Plan a Scene.`, `Plan 10–15 minutes where your partner serves you (a drink, a foot rub, setting the table), with clear instructions.`, `Plan how you'll show appreciation throughout.`], prompt: `My service scene:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `What does serving mean to you?`, why: `Service only works if it fulfills your partner rather than draining them.`,
        steps: [`Ask which kinds of service feel fulfilling and which feel draining.`, `Agree which areas service covers, and which it doesn't.`], prompt: `What we agreed:` },
      { type: 'partner', min: 10, title: `One clear request`, module: 'dyn-service', why: `Asking clearly, then appreciating specifically, is the core of receiving service.`,
        steps: [`Ask for one specific act of service with clear details.`, `When it's done, give specific, sincere appreciation.`], prompt: `What I asked for, and how I thanked them:` },
      { type: 'partner', min: 10, title: `Receive fully`, why: `Being fully present while being served is what makes it feel like devotion.`,
        steps: [`Ask for a small service, like a drink or a foot rub.`, `Stay present: no phone, eye contact, soak it in.`, `Thank them specifically, then ask how it felt to serve.`], prompt: `How did it feel for each of you?` }
    ]
  },
  caregiver: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn caregiving`, module: 'dyn-caregiver', why: `Nurturing authority means being warm and firm, and protecting consent in headspace.`,
        steps: [`Read "Your Dynamic: Caregiver / Little".`, `Write what nurturing authority looks like for you, and what you want your partner to feel.`], prompt: `The caregiver I want to be:` },
      { type: 'solo', min: 5, title: `Find your caregiver voice`, why: `Caregiving lives in a voice that's both loving and firm.`,
        steps: [`Say out loud: "Time for bed now." "I'm so proud of you." "Use your words, please." "Come here, I've got you." "That's the rule."`, `Say each 3 times, loving and steady.`, `Notice how it feels to imagine them calling you {cg}.`], prompt: `Which felt most natural?` },
      { type: 'solo', min: 15, title: `Plan a cozy scene`, tool: 'plan', why: `Planning ahead keeps little space safe and comforting.`,
        steps: [`Open Tools → Plan a Scene.`, `Plan 15 minutes: a gentle start, a comforting activity, a simple rule, lots of praise.`, `Plan how you'll help them come out of headspace, and check in adult to adult.`], prompt: `My cozy scene:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Talk as two adults`, module: 'dyn-caregiver', why: `Negotiating out of headspace protects your partner's ability to consent.`,
        steps: [`Out of headspace, ask what little space feels like for them, and what helps.`, `Agree on a simple signal they can use even in headspace.`, `Note any limits in Tools → Negotiate.`], prompt: `What I learned, and our signal:` },
      { type: 'partner', min: 10, title: `One gentle rule`, why: `A caring rule shows you're paying attention to their wellbeing.`,
        steps: [`Agree on ONE gentle rule that supports them, like a bedtime, drinking water, or texting when they get home.`, `Agree on a small reward. Keep any consequence very light.`], prompt: `Our rule and reward:` },
      { type: 'partner', min: 10, title: `A cozy ten minutes`, why: `Gentle structure and comfort are the heart of caregiving.`,
        steps: [`Offer a comforting activity: a story, a blanket cuddle, coloring together.`, `Give gentle structure and lots of praise.`, `End clearly and check in as adults.`], prompt: `How was it for each of you?` }
    ]
  },
  sensation: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn sensation pacing`, module: 'dyn-sensation', why: `Contrast and pacing give you intensity with less risk.`,
        steps: [`Read "Your Dynamic: Sensation & Impact" and "Impact Play Safety".`, `Write the safer zones and avoid zones from memory.`], prompt: `Safer zones / avoid zones:` },
      { type: 'solo', min: 10, title: `Test on yourself`, why: `Knowing exactly what you're giving builds confidence and safety.`,
        steps: [`Try sensations on your own forearm and thigh: fingertips, nails, an ice cube, open-hand pats at three strengths.`, `Note how each feels at light, medium, and firm.`], prompt: `What surprised me:` },
      { type: 'solo', min: 15, title: `Plan a sensation wave`, tool: 'plan', why: `A wave (build, ease, build higher) feels better and safer than steady escalation.`,
        steps: [`Open Tools → Plan a Scene.`, `Plan 10 minutes: soft warm-up, a gentle build with contrast (soft/sharp, warm/cool), slow cool-down.`, `Choose only "Both yes" sensations, and test each on yourself first.`], prompt: `My sensation wave:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Map what feels good`, tool: 'negotiate', why: `Every body is different. Your partner's map matters more than any guide.`,
        steps: [`Go through the Sensation and Impact sections of the negotiation list together.`, `Ask them to describe sensations they love and ones they dislike.`], prompt: `Their map:` },
      { type: 'partner', min: 10, title: `Soft sensation, five minutes`, why: `Soft sensation teaches you to read their body before adding intensity.`,
        steps: [`Use fingertips, light scratching, or a feather for 5 minutes.`, `Play with contrast and slow pacing. Check in with "Color?"`, `End clearly and ask what felt best.`], prompt: `What felt best?` },
      { type: 'partner', min: 15, title: `A gentle warm-up`, module: 'impact', why: `A proper warm-up is the foundation of any impact play.`,
        steps: [`If you both said yes to spanking: 5–10 minutes of open-hand warm-up on safer zones only, light to moderate, with constant check-ins.`, `If not: extend soft sensation with temperature contrast instead.`, `Aftercare, and check the skin.`], prompt: `How did it go?` }
    ]
  },
  primal: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn primal safety`, module: 'dyn-primal', why: `Physical play needs more safety structure, not less.`,
        steps: [`Read "Your Dynamic: Primal Play".`, `Write your safety rules: tap-out, no neck, no joint locks, 50% strength.`], prompt: `My rules:` },
      { type: 'solo', min: 15, title: `Prepare the arena`, why: `A safe space lets you both play freely without injuries.`,
        steps: [`Make a safe play area: a mattress on the floor or mats.`, `Move hard edges and corners away. Nothing breakable nearby.`, `Trim your nails and take off jewelry before play.`], prompt: `My space:` },
      { type: 'solo', min: 15, title: `Plan a primal scene`, tool: 'plan', why: `A plan keeps wild play contained and safe.`,
        steps: [`Open Tools → Plan a Scene.`, `Plan 10 minutes: a slow stalk or chase, gentle pins at low strength, a clear ending.`, `Write your tap-out and safety rules into the plan.`], prompt: `My primal scene:` }
    ],
    partner: [
      { type: 'partner', min: 10, title: `Practice the tap-out`, module: 'dyn-primal', why: `A tap-out only works if it's automatic for both of you.`,
        steps: [`Sitting calmly, practice: they tap twice, you instantly let go and lift your hands.`, `Repeat 5 times at random moments.`, `Swap roles once so you both feel it.`], prompt: `How automatic does it feel?` },
      { type: 'partner', min: 10, title: `Slow-motion play`, why: `Slow motion teaches control before speed or strength.`,
        steps: [`In your safe space, 5 minutes of slow-motion playful wrestling at very low strength.`, `Practice gentle pins and letting them wriggle free. Use the tap-out at least once.`, `Check for aches afterward.`], prompt: `What did you learn about control?` },
      { type: 'partner', min: 10, title: `A playful chase`, why: `Instinctive play feels freeing when the safety is solid.`,
        steps: [`In your safe space, a slow, playful stalk or chase ending in a gentle pin at low strength.`, `Keep it short. End clearly.`, `Check for injuries and debrief.`], prompt: `How was it?` }
    ]
  },
  explore: {
    personal: [
      { type: 'reflect', min: 10, title: `Finding your dynamic`, module: 'dyn-explore', why: `Seeing the options helps you notice what genuinely draws you.`,
        steps: [`Read "Finding Your Dynamic".`, `Privately pick your top 2 styles and write why.`], prompt: `My top 2, and why:` },
      { type: 'reflect', min: 10, title: `Notice what draws you`, why: `Feelings point to the dynamic that fits better than labels do.`,
        steps: [`Write the feelings you hope for as a Dominant: in control, protective, admired, playful, nurturing.`, `Which styles match those feelings?`], prompt: `The feelings I'm after:` },
      { type: 'solo', min: 15, title: `Plan a sampler scene`, tool: 'plan', why: `A small sample of a style is the best way to learn whether it fits.`,
        steps: [`Open Tools → Plan a Scene.`, `Plan 10 minutes sampling one style you're both curious about, using only "Both yes" activities.`], prompt: `My sampler scene:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Pick your top two together`, module: 'dyn-explore', why: `Exploring styles together helps you find what fits you both.`,
        steps: [`Read "Finding Your Dynamic" together.`, `Each pick your top 2 privately, then share.`, `Talk about what draws you to each.`], prompt: `Our top picks:` },
      { type: 'partner', min: 10, title: `Try a taste`, why: `A five-minute taste tells you more than any amount of reading.`,
        steps: [`Try a 5-minute, low-risk taste of a style you both picked: a ritual, a service request, or soft sensation.`, `Ask how it felt.`], prompt: `How did it feel?` },
      { type: 'partner', min: 10, title: `Try another taste`, why: `Comparing helps you find your fit.`,
        steps: [`Try a taste of a second style.`, `Compare: which felt more like you both?`, `You can update your dynamics any time under Me.`], prompt: `Which felt more like us?` }
    ]
  }
};
for (const d of DYNAMICS) Object.assign(d, DYN_TASKS[d.id]);
