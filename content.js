/* ---------------- Learning content ---------------- */
const MODULES = [
{
  id: 'mindset', title: 'The Dominant Mindset', blurb: 'What being Dominant actually means, and the responsibility that comes with it.',
  body: `
  <p>Dominance in a D/s dynamic isn't about being harsh, cold, or "taking" anything. Your partner <em>gives</em> you control over specific, agreed-upon things for a specific stretch of time. You hold that trust, and holding it well is the whole job.</p>
  <h3>Leading means paying attention</h3>
  <p>The best Dominants watch their partner more closely than anyone else in the room. You're steering the scene, and you're also the person responsible for noticing when something is off. A sub can only let go as far as they trust you to catch them.</p>
  <h3>Core principles</h3>
  <ul>
    <li><strong>Your authority comes from consent.</strong> It covers only what was agreed, and only for as long as your partner keeps agreeing.</li>
    <li><strong>Calm beats intense.</strong> Steady, deliberate, and confident lands far better than loud or aggressive. Slow down.</li>
    <li><strong>You don't have to know everything.</strong> Saying "I haven't done this before, let's learn it together" is honest, and honesty builds trust.</li>
    <li><strong>You have limits too.</strong> You can say no to things, stop a scene, and use a safeword yourself.</li>
    <li><strong>Never play angry, drunk, or high.</strong> Impaired judgment and real anger don't belong in a dynamic built on control.</li>
  </ul>
  <div class="callout good"><strong>Reframe</strong>A Dominant who stops when something feels off is showing more control, not less.</div>
  <h3>Persona vs. person</h3>
  <p>You can take on a stern or commanding persona during a scene. Outside the agreed time and areas, you're equal partners. D/s that slides into controlling money, friends, clothing, or decisions without explicit, ongoing agreement isn't D/s anymore. That's a warning sign (see <em>Red Flags</em>).</p>`,
  quiz: { q: 'Where does a Dominant\'s authority in a scene come from?', opts: ['Being naturally assertive', 'The partner\'s ongoing, informed consent', 'Experience and skill', 'Their role in the relationship'], a: 1,
    why: 'Authority in D/s is granted. It only covers what was agreed, and it can be withdrawn at any time.' }
},
{
  id: 'consent', title: 'Consent & Frameworks', blurb: 'SSC, RACK, and why consent has to be ongoing and revocable.',
  body: `
  <p>Communities use a few frameworks to talk about consent and risk. Learning them gives you and your partner a shared vocabulary.</p>
  <h3>SSC: Safe, Sane, Consensual</h3>
  <p>The older framework. Activities should be reasonably safe, done with a clear head, and agreed to by everyone involved.</p>
  <h3>RACK: Risk-Aware Consensual Kink</h3>
  <p>This one admits that nothing is perfectly safe. It asks that everyone <em>understands the risks</em> of what they're doing and consents with that knowledge.</p>
  <h3>The 4 Cs: Caring, Communication, Consent, Caution</h3>
  <p>A newer framework that puts care and communication at the center.</p>
  <h3>What real consent looks like</h3>
  <ul>
    <li><strong>Informed:</strong> both of you know what the activity involves and what can go wrong.</li>
    <li><strong>Specific:</strong> a yes to spanking isn't a yes to a belt. A yes to light restraint isn't a yes to being left alone tied up.</li>
    <li><strong>Freely given:</strong> no guilt, pressure, sulking, or "if you loved me…"</li>
    <li><strong>Revocable:</strong> anyone can stop at any time, including in the middle of something they asked for.</li>
    <li><strong>Sober:</strong> alcohol and drugs undermine consent and slow your reactions.</li>
  </ul>
  <div class="callout warn"><strong>No "consensual non-consent" for beginners</strong>Scenes that act out a sub resisting or saying no involve advanced negotiation and a lot of trust. Build experience together first. Real-world safewords always override any scripted "no."</div>`,
  quiz: { q: 'Your partner agreed to spanking with your hand. Mid-scene you want to try a hairbrush. What should you do?', opts: ['Go ahead, it\'s basically the same', 'Try it lightly and see how they react', 'Stop and ask, or save it for the next negotiation', 'Only use it if they say green'], a: 2,
    why: 'Consent is specific. A new implement is a new activity. Ask out of role, or better, add it at your next negotiation.' }
},
{
  id: 'negotiation', title: 'Negotiation', blurb: 'How to talk through desires, limits, and boundaries before you play.',
  body: `
  <p>Negotiation is the conversation you have <em>before</em> a scene, outside of any sexual or role context, when you're both clear-headed and dressed. It isn't a formality. It's where most of the safety work happens.</p>
  <h3>What to cover</h3>
  <ul>
    <li><strong>Desires:</strong> what each of you wants to feel. (For example, "I want to feel taken care of," or "I want to stop having to make decisions.")</li>
    <li><strong>Activities:</strong> use a Yes / Maybe / No list. Tools → Negotiate has one.</li>
    <li><strong>Hard limits:</strong> absolute no's. Never pushed, never "tested."</li>
    <li><strong>Soft limits:</strong> things that are maybe-later, or only under certain conditions.</li>
    <li><strong>Health:</strong> injuries, joint or back problems, asthma, heart conditions, medications, blood thinners, fainting history, mental health triggers.</li>
    <li><strong>Words:</strong> names, titles, and any language that's off-limits, especially for degradation.</li>
    <li><strong>Signals:</strong> safeword, slow word, nonverbal signal.</li>
    <li><strong>Aftercare:</strong> what each of you needs afterward.</li>
  </ul>
  <h3>Tips</h3>
  <ul>
    <li>Ask open questions: "What draws you to that?" or "What would make that feel good versus bad?"</li>
    <li>"Maybe" means no for now, unless you negotiate it specifically later.</li>
    <li>Start smaller than you both think you want. You can always do more next time.</li>
    <li>Revisit regularly. Limits change, and that's normal.</li>
  </ul>
  <div class="callout"><strong>Golden rule</strong>Never add something new during a scene that wasn't negotiated beforehand. Your partner's headspace mid-scene isn't the place to agree to new things.</div>`,
  quiz: { q: 'When is the best time to negotiate a scene?', opts: ['During foreplay, when you\'re both in the mood', 'Mid-scene, when you can see how they\'re feeling', 'Beforehand, clear-headed and outside any role', 'Afterward, to plan the next one'], a: 2,
    why: 'Arousal and subspace both affect judgment. Negotiate when you\'re both clear-headed and out of role. Debriefing afterward also helps with planning the next scene.' }
},
{
  id: 'safewords', title: 'Safewords & Signals', blurb: 'Traffic lights, nonverbal signals, and how to respond when one is used.',
  body: `
  <h3>The traffic light system</h3>
  <p>This is the most common system and the easiest to use:</p>
  <div class="lights">
    <div class="light g">GREEN<small>All good, keep going</small></div>
    <div class="light y">YELLOW<small>Slow down, ease off, check in</small></div>
    <div class="light r">RED<small>Stop everything now</small></div>
  </div>
  <h3>Nonverbal signals</h3>
  <p>If your partner might not be able to speak (gagged, overwhelmed, or deep in headspace), agree on a nonverbal signal:</p>
  <ul>
    <li>Dropping an object they hold, like a ball, keys, or a bell. If it drops, you stop.</li>
    <li>Tapping you or a surface firmly three times.</li>
    <li>A specific hum pattern.</li>
  </ul>
  <h3>When a safeword is used</h3>
  <ol>
    <li><strong>Stop immediately.</strong> Don't finish the stroke or the sentence.</li>
    <li>Drop the Dominant persona and use your normal voice.</li>
    <li>Release any restraints. Remove any blindfold or gag.</li>
    <li>Ask simply: "What do you need?" Don't ask "why?" yet.</li>
    <li>Give comfort and aftercare as they want it.</li>
    <li>Talk about it later, during the debrief, with curiosity and no blame.</li>
  </ol>
  <div class="callout good"><strong>A safeword is a success</strong>When your partner uses a safeword, the system worked. Thank them. Never punish, sulk, guilt them, or treat it as failure. That's how you teach someone not to use it, which makes everything less safe.</div>
  <div class="callout warn"><strong>Don't rely only on safewords</strong>People in heavy headspace sometimes can't say them. Watch body language, breathing, and responsiveness, and check in proactively.</div>`,
  quiz: { q: 'Your partner says "red." What do you do first?', opts: ['Ask what\'s wrong so you can fix it', 'Finish what you\'re doing gently, then stop', 'Stop everything immediately', 'Switch to a lighter activity'], a: 2,
    why: 'Red means stop everything immediately. Comfort and questions come after, and "why" can wait until the debrief.' }
},
{
  id: 'checkins', title: 'Reading Your Partner & Checking In', blurb: 'Body language, check-in phrases that keep the mood, and warning signs.',
  body: `
  <p>Check-ins don't have to break the mood. Done well, they become part of it.</p>
  <h3>In-role check-in phrases</h3>
  <ul>
    <li>"Color?" (They answer green, yellow, or red.)</li>
    <li>"Tell me how you're doing."</li>
    <li>"Squeeze my hand twice if you want more."</li>
    <li>"Look at me." (Eye contact tells you a lot.)</li>
    <li>"Good? Use your words."</li>
  </ul>
  <h3>Positive signs</h3>
  <ul><li>Relaxed or rhythmic breathing, leaning in, answering readily, a flushed and engaged look, saying green.</li></ul>
  <h3>Warning signs: slow down or check in</h3>
  <ul>
    <li>Holding their breath, or fast, shallow breathing.</li>
    <li>Going very still or "spacing out" when they weren't before.</li>
    <li>Pulling away, flinching differently than before, tensing up.</li>
    <li>Crying (sometimes cathartic and wanted, sometimes not, so check).</li>
    <li>Answering in monosyllables or not answering at all.</li>
    <li>Pale, clammy, or cold skin, or dizziness. Stop and take care of them.</li>
  </ul>
  <div class="callout"><strong>Rule of thumb</strong>When in doubt, check in. Then check in a little more often than feels necessary. You'll learn your partner's patterns over time.</div>`,
  quiz: { q: 'Your partner suddenly goes very quiet and still and stops responding to your voice. What\'s the best move?', opts: ['They\'re in subspace, so keep going', 'Pause and check in directly; stop if you get no clear answer', 'Speed up to get a reaction', 'Wait until the end of the scene to ask'], a: 1,
    why: 'Unresponsiveness is a stop-and-check signal. If you can\'t get a clear "green," treat it as red.' }
},
{
  id: 'starting', title: 'Starting Small: Beginner-Friendly Ideas', blurb: 'Low-risk ways to explore power exchange together.',
  body: `
  <p>Power exchange is mostly mental. You don't need gear to start, and many dynamics never need much.</p>
  <h3>Psychological and protocol play (lowest physical risk)</h3>
  <ul>
    <li><strong>Giving instructions:</strong> "Kneel." "Look at me." "Don't move until I say." Use a calm, slow voice.</li>
    <li><strong>Choices taken away:</strong> you decide what happens and in what order.</li>
    <li><strong>Praise:</strong> "Good," and naming what they did well. Praise is powerful and underrated.</li>
    <li><strong>Waiting and anticipation:</strong> making them wait, slowing everything down.</li>
    <li><strong>Simple tasks or rules:</strong> agreed small rituals such as a greeting, a position, or asking permission.</li>
    <li><strong>Titles:</strong> Sir, Ma'am, Miss, or whatever feels right to both of you.</li>
  </ul>
  <h3>Sensation play (low risk)</h3>
  <ul>
    <li>Blindfolds, which heighten other senses. Keep checking in more often, since they can't see you.</li>
    <li>Feathers, soft fabrics, ice cubes, warm (not hot) hands.</li>
    <li>Light scratching, controlled teasing.</li>
  </ul>
  <h3>Light restraint (some risk, so read the Restraint module first)</h3>
  <ul><li>Holding their wrists with your hands, or using padded cuffs or soft Velcro cuffs.</li></ul>
  <h3>Light impact (some risk, so read the Impact module first)</h3>
  <ul><li>Open-hand spanking on the buttocks, built up slowly.</li></ul>
  <div class="callout"><strong>Try this first scene</strong>15–20 minutes. A blindfold, simple commands, teasing with sensation, praise. Check in every few minutes. Then aftercare and a short debrief the next day.</div>`,
  quiz: { q: 'Which is generally the lowest-risk way to begin exploring D/s?', opts: ['Rope bondage', 'Psychological and protocol play (instructions, praise, rules)', 'Impact with implements', 'Breath play'], a: 1,
    why: 'Psychological dynamics carry very little physical risk and teach you both a lot about how power exchange feels.' }
},
{
  id: 'restraint', title: 'Restraint Safety', blurb: 'Circulation, nerves, and the rules that prevent injuries.',
  body: `
  <div class="callout danger"><strong>Non-negotiable rules</strong>
    <ul style="margin:6px 0 0">
      <li>Never leave a restrained person alone, not even for a minute.</li>
      <li>Never put anything around the neck.</li>
      <li>Keep safety shears (EMT-style, blunt tip) within arm's reach whenever you use rope or anything that can't be undone instantly.</li>
      <li>Restraints must come off fast, in seconds.</li>
    </ul>
  </div>
  <h3>Choosing restraints</h3>
  <ul>
    <li><strong>Good for beginners:</strong> padded leather or Velcro cuffs, wide soft straps.</li>
    <li><strong>Avoid:</strong> metal handcuffs (they tighten and can damage the nerves in the wrist), zip ties, thin cord, duct tape on skin, anything that can't be cut quickly.</li>
    <li>Silk scarves and ties look gentle but tighten into hard knots under tension. Use them with care and keep shears nearby.</li>
  </ul>
  <h3>Checking circulation and nerves</h3>
  <ul>
    <li><strong>Two-finger rule:</strong> you should be able to slide two fingers under any restraint.</li>
    <li><strong>Capillary refill:</strong> press a fingernail until it goes white. Color should return within about 2 seconds.</li>
    <li>Check that hands and feet stay warm and normally colored.</li>
    <li>Ask regularly: "Any numbness, tingling, or pins and needles?" <strong>Nerve symptoms mean release immediately.</strong> They're different from a limb "falling asleep" and can cause lasting damage.</li>
    <li>Avoid pressure on the inner wrist, the upper arm (where the radial nerve runs), the armpit, and the back of the knee.</li>
  </ul>
  <h3>Positioning</h3>
  <ul>
    <li>Arms over the head or behind the back get uncomfortable and lose circulation faster. Keep it short.</li>
    <li>Never restrain someone in a position where they could fall, or where their weight hangs from a restraint.</li>
    <li><strong>Suspension</strong> (any weight off the ground) needs hands-on training. Don't learn it from videos.</li>
  </ul>
  <div class="callout"><strong>Rope</strong>Rope bondage is a skill, and it's best learned in person or from a reputable structured course. Start with simple single-column ties on wrists and ankles, and learn nerve safety first.</div>`,
  quiz: { q: 'Your partner\'s hand starts tingling while their wrists are tied. What do you do?', opts: ['Loosen slightly and keep going', 'Ask them to wiggle their fingers', 'Release the restraint right away', 'Wait a minute to see if it passes'], a: 2,
    why: 'Tingling or numbness can mean nerve compression, which can cause injuries that last weeks or months. Release right away.' }
},
{
  id: 'impact', title: 'Impact Play Safety', blurb: 'Where it\'s safer to strike, where never to, and how to build up.',
  body: `
  <h3>Safer zones (fleshy, well-padded)</h3>
  <ul><li>Buttocks (the lower, fleshy part, the "sit spot", is a classic)</li><li>Upper back of the thighs</li><li>Upper back, on the muscle beside the shoulder blades, <em>never</em> on the spine. Only with light implements, and after you have some experience.</li></ul>
  <h3>Avoid</h3>
  <ul>
    <li><strong>Lower back / kidneys:</strong> organs sit close to the surface here.</li>
    <li><strong>Spine, tailbone, neck, head, face</strong></li>
    <li><strong>Joints:</strong> knees, elbows, wrists, ankles</li>
    <li><strong>Stomach, chest/ribs</strong> (breasts and genitals only with specific negotiation and much lighter force)</li>
    <li>Back of the knees, inner thighs near the groin (blood vessels)</li>
  </ul>
  <h3>How to do it well</h3>
  <ul>
    <li><strong>Warm up.</strong> Start with light, rhythmic, open-hand pats and build gradually. Warmed skin handles sensation much better.</li>
    <li>Go <strong>slower and lighter</strong> than you think. Intensity is easy to add and hard to take back.</li>
    <li>Try implements on <strong>your own thigh</strong> first so you know how they feel.</li>
    <li>Your hand is the best beginner tool. You feel how hard you're hitting.</li>
    <li>Rub or rest your hand on the area between strikes. It connects you and lets you feel heat and swelling.</li>
    <li>Stop if you see broken skin, unexpected welts, or bruising you didn't agree to.</li>
  </ul>
  <div class="callout warn"><strong>Check health first</strong>Blood thinners, some medications, and conditions that cause easy bruising change the risk. Ask about these in negotiation.</div>`,
  quiz: { q: 'Which area should you avoid striking?', opts: ['Buttocks', 'Upper back of the thighs', 'Lower back, over the kidneys', 'Sit spot'], a: 2,
    why: 'The kidneys sit close to the surface of the lower back and can be injured by impact.' }
},
{
  id: 'highrisk', title: 'High-Risk Activities to Avoid for Beginners', blurb: 'Breath play, choking, and other things that aren\'t beginner territory.',
  body: `
  <div class="callout danger"><strong>Breath play and choking</strong>There's no reliably safe way to restrict someone's breathing or press on their neck. Pressure on the neck can cause loss of consciousness in seconds, damage to the carotid arteries, stroke, and death, sometimes hours later. Experienced educators widely consider it among the most dangerous activities in kink. This app won't teach techniques for it. If it comes up, talk about the desire behind it (being overpowered, vulnerability, intensity) and find other ways to create that feeling, like a hand resting on the collarbone or firmly holding their wrists.</div>
  <h3>Also not for beginners</h3>
  <ul>
    <li><strong>Suspension</strong> of any kind</li>
    <li><strong>Gags with nothing to fall back on.</strong> If you use a gag, use a nonverbal signal, and never combine it with anything that blocks the nose.</li>
    <li><strong>Hoods or full head coverings</strong></li>
    <li><strong>Fire, wax not made for skin, needles, knives, electricity</strong></li>
    <li><strong>Heavy implements</strong> (canes, whips) without hands-on instruction</li>
    <li><strong>Consensual non-consent and heavy degradation</strong>, until you have lots of trust and practice with debriefing</li>
    <li><strong>Long or "lifestyle" control</strong> over finances, health decisions, or social life</li>
  </ul>
  <div class="callout"><strong>Why this matters</strong>Without a community, you lose the experienced people who'd normally say "whoa, not like that." Being conservative stands in for that missing safety net.</div>`,
  quiz: { q: 'Your partner asks you to choke them. What\'s the safest response?', opts: ['Do it lightly with one hand', 'Do it only for a few seconds', 'Explain the risks, explore the desire behind it, and find safer alternatives', 'Look up a video tutorial first'], a: 2,
    why: 'Neck pressure carries serious risk, including stroke and death, that technique can\'t remove. Talk about what they\'re hoping to feel and find another way to get there.' }
},
{
  id: 'aftercare', title: 'Aftercare, Sub Drop & Dom Drop', blurb: 'Taking care of each other after a scene, and in the days that follow.',
  body: `
  <p>Aftercare is the time after a scene when you reconnect and come back down together. Intense scenes release adrenaline and endorphins, and what goes up comes down.</p>
  <h3>Common aftercare</h3>
  <ul>
    <li>Physical closeness: holding, cuddling, a blanket</li>
    <li>Water and a snack (something sugary helps)</li>
    <li>Checking marks and skin; applying lotion or arnica if you've agreed to it</li>
    <li>Words of affirmation: "You did so well." "I'm proud of you." "I've got you."</li>
    <li>Quiet time, or for some people, space</li>
    <li>A shower, a show, something comforting and normal</li>
  </ul>
  <h3>Sub drop</h3>
  <p>A crash in mood, energy, or self-worth, anywhere from a few hours to a few days after a scene. It might show up as sadness, irritability, feeling clingy, fatigue, or guilt. It's normal and it isn't anyone's fault. A check-in the next day helps a lot.</p>
  <h3>Dom drop</h3>
  <p>Dominants get it too. You might feel guilt ("did I hurt them?"), emptiness, anxiety, or doubt after playing, especially after something intense or something that went sideways. Plan your own aftercare. You can ask your partner for reassurance too.</p>
  <div class="callout good"><strong>Build a plan</strong>Use Tools → Aftercare to write down what each of you needs, so you're not figuring it out when someone's vulnerable.</div>`,
  quiz: { q: 'Two days after a scene, your partner feels down and weepy for no clear reason. What\'s this likely to be?', opts: ['A sign the scene was abusive', 'Sub drop; offer comfort and check in', 'Nothing to do with the scene', 'A reason to stop D/s entirely'], a: 1,
    why: 'Sub drop can appear days later. Comfort, reassurance, and a gentle check-in help. Talk it through in a debrief too.' }
},
{
  id: 'mistakes', title: 'When Things Go Wrong', blurb: 'How to repair trust after a mistake or a scene that didn\'t land.',
  body: `
  <p>Even careful people make mistakes. You might hit harder than intended, use a word that hurt, or miss a signal. What builds trust is how you handle it.</p>
  <h3>Immediately</h3>
  <ul><li>Stop. Drop the role. Take care of physical needs first (injury, warmth, water).</li><li>Acknowledge it simply: "That went wrong. I'm sorry. I'm here."</li></ul>
  <h3>Later: the repair conversation</h3>
  <ul>
    <li>Listen first. Let them tell you how it felt without defending yourself.</li>
    <li>Take responsibility without collapsing into guilt. They shouldn't end up comforting you.</li>
    <li>Get curious together: what happened, what signals were there, and what you'd change.</li>
    <li>Adjust: add a limit, slow down, add check-ins, or take a break from that activity.</li>
  </ul>
  <h3>Get medical help when</h3>
  <ul>
    <li>Numbness or weakness that doesn't resolve shortly after releasing a restraint</li>
    <li>Any loss of consciousness, or any neck trauma (even if they seem fine)</li>
    <li>Blood in the urine after impact</li>
    <li>Deep cuts, burns, or a possible broken bone</li>
  </ul>
  <p>Medical professionals see this regularly. Be honest about what happened so they can help.</p>`,
  quiz: null
},
{
  id: 'redflags', title: 'Red Flags: D/s vs. Abuse', blurb: 'How to tell a healthy dynamic from an unhealthy one, including in yourself.',
  body: `
  <p>From the outside, D/s and abuse can look alike. On the inside they're opposites. D/s is negotiated, consensual, limited, and can be stopped. Abuse isn't.</p>
  <h3>Healthy dynamics</h3>
  <ul>
    <li>Limits are respected every time, without argument</li>
    <li>Either person can stop or renegotiate without punishment</li>
    <li>Both people feel better (more connected, more themselves) over time</li>
    <li>The dynamic is contained to agreed areas and times</li>
    <li>Outside the dynamic, both are equals and can disagree</li>
  </ul>
  <h3>Red flags: in a partner, or in yourself</h3>
  <ul>
    <li>Pushing past limits or "testing" hard limits</li>
    <li>Punishing, sulking, or guilt-tripping after a safeword</li>
    <li>"A real sub/dom would…" or "you're not really submissive if…"</li>
    <li>Using the dynamic to win real arguments or settle real anger</li>
    <li>Control creeping into money, friends, work, or health without clear agreement</li>
    <li>Isolating a partner from support or outside perspectives</li>
    <li>Someone feels afraid of the other outside of play</li>
  </ul>
  <div class="callout danger"><strong>If this sounds familiar</strong>If you're afraid of your partner, or feel you can't say no, that's not D/s. In the US, the National Domestic Violence Hotline is 1-800-799-7233. Outside the US, look up your local domestic violence helpline.</div>
  <div class="callout"><strong>If you notice it in yourself</strong>Noticing is the first step. Pause the dynamic, talk honestly with your partner, and consider a kink-aware therapist.</div>`,
  quiz: { q: 'Which of these is a healthy sign?', opts: ['Your partner feels guilty after using their safeword', 'Hard limits get "tested" occasionally to build trust', 'Either of you can stop or renegotiate without consequences', 'The Dominant makes all decisions in the relationship by default'], a: 2,
    why: 'Being able to stop or renegotiate freely is what separates D/s from coercion.' }
},
{
  id: 'learning', title: 'Keep Learning Without a Community', blurb: 'Ways to grow your skills safely on your own.',
  body: `
  <h3>Books often recommended to new Dominants</h3>
  <ul>
    <li><em>The New Topping Book</em> by Dossie Easton &amp; Janet W. Hardy</li>
    <li><em>SM 101</em> by Jay Wiseman</li>
    <li><em>The New Bottoming Book</em> by Easton &amp; Hardy (worth reading to understand your partner's side)</li>
  </ul>
  <h3>Other options</h3>
  <ul>
    <li><strong>Online classes:</strong> many educators run live or recorded workshops. Look for people who talk a lot about safety and consent, not just technique.</li>
    <li><strong>Kink-aware professionals:</strong> some therapists and doctors are kink-knowledgeable. The National Coalition for Sexual Freedom (NCSF) has kept a directory of kink-aware professionals.</li>
    <li><strong>Munches:</strong> casual, non-sexual meetups at cafés or restaurants. If you ever get access to one, they're low-pressure.</li>
    <li><strong>Practice with each other:</strong> regular debriefs are your best teacher. Use Tools → Debrief.</li>
  </ul>
  <div class="callout warn"><strong>Be skeptical of porn as education</strong>Porn is performance by professionals, often with off-camera negotiation, retakes, and safety measures you don't see. It's fantasy, not a manual.</div>`,
  quiz: null
}
];



/* ---------------- Online resources for each Learn module ----------------
   Established sources only (nonprofits, universities, recognised educators). Checked Dec 2026. */
const R = {
  kap: { n: `Kink & Poly Aware Professionals directory`, u: `https://kapprofessionals.org/`, d: `NCSF's directory of therapists, doctors and lawyers who understand kink. Listings aren't vetted, so check them out yourself.` },
  ncsf: { n: `National Coalition for Sexual Freedom`, u: `https://ncsfreedom.org/`, d: `Education and advocacy for consenting adults in kink.` },
  ncsfAftercare: { n: `Your guide to BDSM aftercare, according to a sex therapist`, u: `https://ncsfreedom.org/your-guide-to-bdsm-aftercare-according-to-a-sex-therapist/`, d: `NCSF article on aftercare, sub drop and dom drop.` },
  ncsfPros: { n: `What professionals need to know about kink (PDF)`, u: `https://ncsfreedom.org/wp-content/uploads/2024/04/What-Professionals-Need-to-Know-about-Kink-2024.pdf`, d: `NCSF overview of kink, consent, and what healthy BDSM looks like.` },
  northwestern: { n: `Kink & BDSM`, u: `https://northwestern.edu/care/get-info/sexual-health/pleasure/kink-bdsm.html`, d: `Northwestern University's guide to kink, consent, and safewords.` },
  goAskAlice: { n: `How can S and M be safe and follow consent?`, u: `https://goaskalice.columbia.edu/answered-questions/how-can-s-and-m-be-safe-and-follow-consent`, d: `Columbia University's Go Ask Alice! on getting started safely.` },
  safewordWiki: { n: `Safeword`, u: `https://en.wikipedia.org/wiki/Safeword`, d: `Overview of safewords, the traffic light system, and nonverbal signals.` },
  ynmScarleteen: { n: `Yes, No, Maybe So: a sexual inventory`, u: `https://www.scarleteen.com/article/advice/yes_no_maybe_so_a_sexual_inventory_stocklist`, d: `Scarleteen's printable list for talking through what you each want.` },
  ynmSfu: { n: `Yes / No / Maybe checklist`, u: `https://www.sfu.ca/sexual-violence/education-prevention/new-blog-/consent/yes-no-maybe-checklist.html`, d: `Simon Fraser University's consent checklist and how to use it.` },
  breathScarleteen: { n: `Breathe: risks, realities, and choking`, u: `https://www.scarleteen.com/read/sex-sexuality/breathe-risks-realities-safer-choking-breath-play`, d: `Scarleteen on why choking and breath play are so risky.` },
  chokingAlliance: { n: `What you need to know about sexual choking`, u: `https://www.allianceforhope.org/resources/what-you-need-to-know-about-sexual-choking`, d: `Alliance for HOPE International on the hidden and delayed harms of strangulation.` },
  ropeBasic: { n: `Basic rope safety`, u: `https://crash-restraint.com/ties/1`, d: `Crash Restraint's free safety lesson: nerves, circulation, and what to watch for.` },
  ropeNerve: { n: `Advanced nerve safety`, u: `https://crash-restraint.com/ties/116`, d: `Crash Restraint on how nerve injuries happen and how to avoid them.` },
  impactWiki: { n: `Impact play`, u: `https://en.wikipedia.org/wiki/Impact_play`, d: `Overview of impact play, implements, and safer target areas.` },
  impactHealthline: { n: `Impact play: a beginner's guide`, u: `https://www.healthline.com/health/healthy-sex/impact-play`, d: `Healthline on getting started, safer zones, and aftercare.` },
  playWiki: { n: `Play (BDSM)`, u: `https://en.wikipedia.org/wiki/Play_(BDSM)`, d: `Overview of common kinds of BDSM play and the RACK approach to risk.` },
  lovingBdsm: { n: `Loving BDSM podcast`, u: `https://podcasts.apple.com/us/podcast/id1034601476`, d: `Kayla Lords and John Brownstone on D/s in a loving relationship: rules, rituals, punishments, real life.` },
  subguide: { n: `Creating a personal submissive protocol`, u: `https://subguide.substack.com/p/creating-a-personal-submissive-protocol`, d: `Submissive Guide on protocol from the submissive's side. Good to read together.` },
  acaBrief: { n: `Kink culture: what counselors need to know (PDF)`, u: `https://www.counseling.org/docs/default-source/practice-briefs/acapb-kink-culture-2020.pdf`, d: `American Counseling Association practice brief, a clear grounded overview.` },
  hotline: { n: `National Domestic Violence Hotline`, u: `https://www.thehotline.org/`, d: `24/7, free and confidential (US). Call 800-799-7233, text START to 88788, or chat online.` }
};
const RESOURCES = {
  mindset: [R.lovingBdsm, R.northwestern],
  consent: [R.northwestern, R.ncsfPros, R.acaBrief],
  negotiation: [R.ynmScarleteen, R.ynmSfu],
  safewords: [R.safewordWiki, R.northwestern],
  checkins: [R.goAskAlice, R.northwestern],
  starting: [R.goAskAlice, R.playWiki, R.lovingBdsm],
  restraint: [R.ropeBasic, R.ropeNerve],
  impact: [R.impactWiki, R.impactHealthline],
  highrisk: [R.breathScarleteen, R.chokingAlliance],
  aftercare: [R.ncsfAftercare],
  mistakes: [R.kap, R.hotline],
  redflags: [R.hotline, R.kap],
  learning: [R.kap, R.ncsf, R.lovingBdsm, R.acaBrief],
  'dyn-scene': [R.northwestern, R.playWiki],
  'dyn-protocol': [R.lovingBdsm, R.subguide],
  'dyn-service': [R.lovingBdsm],
  'dyn-caregiver': [R.lovingBdsm, R.ncsfPros],
  'dyn-sensation': [R.impactWiki, R.impactHealthline],
  'dyn-primal': [R.playWiki, R.northwestern],
  'dyn-explore': [R.playWiki, R.goAskAlice, R.lovingBdsm]
};

/* ---------------- Online communities ----------------
   Places to ask questions, learn, and find people. Checked Dec 2026. Most are adult-only and NSFW. */
const C = {
  fetlife: { n: `FetLife`, u: `https://fetlife.com/`, d: `The largest kink social network. Find local munches (casual meetups in public), virtual munches, classes, and discussion groups. Free.` },
  bdsmAdvice: { n: `r/BDSMAdvice`, u: `https://www.reddit.com/r/BDSMAdvice/`, d: `Large, beginner-friendly Reddit Q&A with a helpful wiki. Ask specific questions and you'll get good answers.` },
  bdsmCommunity: { n: `r/BDSMcommunity`, u: `https://www.reddit.com/r/BDSMcommunity/`, d: `Reddit discussion for people already practicing. Beginner questions go in the weekly thread.` },
  littlespace: { n: `r/littlespace`, u: `https://www.reddit.com/r/littlespace/`, d: `Reddit community for caregiver/little dynamics.` },
  shibari: { n: `r/shibari`, u: `https://www.reddit.com/r/shibari/`, d: `Reddit community for learning and sharing rope bondage. Mostly photos (NSFW).` },
  sevenDays: { n: `7 Days of Domination`, u: `https://7dod.learnworlds.com/`, d: `Paid, on-demand classes on dominance and D/s with a member community. 90+ classes.` },
  sade: { n: `SADE (School of Advanced Dynamic Education)`, u: `https://www.eventbrite.com/o/sade-32875201725`, d: `Online, consent-focused classes on kink and power-exchange dynamics.` }
};
const COMMUNITIES = {
  learning: [C.fetlife, C.bdsmAdvice, C.bdsmCommunity, C.sevenDays, C.sade],
  mindset: [C.bdsmAdvice, C.sevenDays],
  starting: [C.bdsmAdvice, C.fetlife],
  negotiation: [C.bdsmAdvice],
  restraint: [C.shibari, C.fetlife],
  'dyn-scene': [C.bdsmAdvice, C.fetlife],
  'dyn-protocol': [C.bdsmAdvice, C.sevenDays, C.fetlife],
  'dyn-service': [C.bdsmAdvice, C.fetlife],
  'dyn-caregiver': [C.littlespace, C.bdsmAdvice],
  'dyn-sensation': [C.bdsmAdvice, C.fetlife],
  'dyn-primal': [C.fetlife, C.bdsmAdvice],
  'dyn-explore': [C.bdsmAdvice, C.fetlife, C.sade]
};
const COMMUNITY_TIPS = [
  `Use a scene name, not your real name, and skip face or identifying photos.`,
  `Meet people at a munch (a casual meetup in a café or bar) before anything private.`,
  `Be wary of anyone who rushes you, won't negotiate, or says "real subs/doms don't need limits."`,
  `Advice online varies wildly. Check anything risky against the safety modules here.`
];
