/* ---------------- Negotiation: role phrasing + partner links ----------------
   Shared by the app and the partner page (partner.html).
   Item keys are the neutral names in CORE_NEG below and in dynamics.js (neg), so saved answers keep working.
   ROLE[key] = [how the dominant reads it, how the submissive reads it] */
/* The full limits list, so you can talk about everything, whatever your dynamics.
   Each item: [key, how the dominant reads it, how the submissive reads it, example (shown under "?")].
   Keys from earlier versions are kept so saved answers still line up. */
const CORE_NEG = {
  'Power & protocol': [
    ['Giving / following commands', `Giving you commands`, `Following your partner's commands`, `"Kneel." "Come here." "Don't move."`],
    ['Titles (Sir, Ma\'am, etc.)', `Being called a title like {titles}`, `Calling your partner a title like {titles}`, `"Yes, {title}." In scenes only, or all the time.`],
    ['Kneeling / positions', `Having you kneel or hold positions`, `Kneeling or holding positions`, `Kneeling at their feet, hands behind your back, waiting on all fours.`],
    ['Asking permission', `Making you ask permission`, `Asking permission`, `Asking before sitting, eating, touching, or coming.`],
    ['Speaking permission', `Deciding when you're allowed to speak`, `Speaking only when allowed`, `Silent unless spoken to, answering only "Yes, {title}."`],
    ['Eye contact rules', `Deciding when you may look at me`, `Being told when you may look at your partner`, `Eyes down until told otherwise. "Look at me."`],
    ['Rules or tasks between scenes', `Setting you rules and tasks between scenes`, `Following rules and tasks between scenes`, `A morning check-in text, no underwear on Fridays, a chore done a set way.`],
    ['Orders outside the bedroom', `Giving you orders in everyday life`, `Taking orders in everyday life`, `What to order at dinner, when to go to bed, what to wear out.`],
    ['Lifestyle control (24/7)', `Controlling big parts of your daily life`, `Having big parts of your daily life controlled`, `Your schedule, food, spending, or sleep, as an ongoing arrangement.`],
    ['Choosing outfits', `Choosing what you wear`, `Wearing what your partner chooses`, `Picking the outfit for the day, or what's worn (or not) at home.`],
    ['Praise', `Praising you`, `Being praised`, `"Good." "That's perfect." "I'm proud of you."`],
    ['Teasing / denial', `Teasing you and making you wait for what you want`, `Being teased and made to wait`, `Getting close, then stopping. Touching everywhere except where they want it.`],
    ['Being made to wait', `Making you wait`, `Being made to wait`, `Kneeling quietly while the other finishes something, waiting for permission.`],
    ['Body worship', `Having you worship my body`, `Worshipping your partner's body`, `Slow kissing, massaging, and admiring every part of them.`],
    ['Foot worship', `Having you worship my feet`, `Worshipping your partner's feet`, `Kissing, massaging, or licking feet.`],
    ['Objectification', `Using you as an object`, `Being used as an object`, `Being a footrest, a table for a drink, a pretty ornament.`],
    ['Pet play', `Treating you as a pet`, `Being treated as a pet`, `Crawling, being petted, eating from a bowl, sitting at their feet.`],
    ['Negotiated punishment scenes', `Punishing you`, `Being punished`, `Spankings, lines, or standing in the corner for "misbehaving".`],
    ['Strict protocol', `Strict protocol with real consequences`, `Strict protocol with real consequences`, `Rules enforced every single time, with consequences you can't talk your way out of.`]
  ],
  'Verbal': [
    ['Dirty talk', `Talking dirty to you`, `Being talked dirty to`, `Telling them exactly what you're about to do to them.`],
    ['Commanding tone', `Using a commanding tone`, `Being spoken to in a commanding tone`, `Low, firm, no-nonsense instructions.`],
    ['Being called "good"', `Calling you "good"`, `Being called "good"`, `"Good girl." "Good boy." "Good pet."`],
    ['Pet names', `Calling you pet names`, `Being called pet names`, `Baby, pet, kitten, princess, pup.`],
    ['Narrating', `Telling you in detail what I'm going to do`, `Being told in detail what's going to happen`, `"First I'm going to tie your hands, then…"`],
    ['Being told what to say', `Telling you exactly what to say`, `Being told exactly what to say`, `Making them say "I'm yours", or thank you for every spank.`],
    ['Begging', `Making you beg`, `Begging`, `"Please, may I…" until you decide they've begged enough.`],
    ['Being shushed', `Telling you to be quiet`, `Being told to be quiet`, `"Not a sound." A hand over the mouth.`],
    ['Swearing', `Swearing during play`, `Swearing during play`, `Crude, filthy language.`],
    ['Playful threats', `Teasing threats`, `Teasing threats`, `"Move again and I'll start all over."`],
    ['Mild degradation (specific words agreed)', `Mild degradation`, `Mild degradation`, `Being called naughty, needy, or a little tease.`],
    ['Heavy degradation', `Heavy degradation`, `Heavy degradation`, `Harsh names like slut or whore; being told they're only good for one thing.`],
    ['Humiliation', `Mild humiliation`, `Mild humiliation`, `Making them describe how needy they are, or say something embarrassing out loud.`],
    ['Intense humiliation', `Intense humiliation`, `Intense humiliation`, `Being laughed at, mocked, or made to do degrading tasks.`]
  ],
  'Sensation': [
    ['Blindfold', `Blindfolding you`, `Being blindfolded`, `A sleep mask or scarf so you can't see what's coming.`],
    ['Feathers / soft textures', `Using feathers and soft textures on you`, `Feathers and soft textures on your skin`, `Feathers, silk, fur, a soft brush.`],
    ['Kissing & licking', `Kissing and licking you all over`, `Being kissed and licked all over`, `Slow kisses down the body; ears, neck, inner thighs.`],
    ['Massage oils', `Massaging you with oils`, `Being massaged with oils`, `A slow oil massage that may or may not turn sexual.`],
    ['Ice / temperature', `Ice and temperature play`, `Ice and temperature play`, `Ice cubes, cold metal, warm breath, warmed stones.`],
    ['Wax (massage candles)', `Dripping wax on you`, `Having wax dripped on you`, `Low-temperature massage-candle wax on the back, chest, or thighs.`],
    ['Tickling', `Tickling you`, `Being tickled`, `Light teasing tickles, or tickled while tied up until begging.`],
    ['Scratching', `Scratching you`, `Being scratched`, `Nails dragged slowly down the back or thighs.`],
    ['Hard scratching', `Scratching you hard enough to leave marks`, `Being scratched hard enough to leave marks`, `Raised red lines down the back.`],
    ['Biting (light)', `Light biting`, `Light biting`, `Nibbles on the ear, shoulder, or inner thigh.`],
    ['Hard biting', `Biting you hard`, `Being bitten hard`, `Bites that leave marks or bruises.`],
    ['Hair pulling (gentle, at the base)', `Gentle hair pulling`, `Gentle hair pulling`, `A hand in the hair at the base of the head, tilting it back.`],
    ['Hair pulling (firm)', `Rough hair pulling`, `Rough hair pulling`, `Pulling hard to move or position them.`],
    ['Nipple play', `Playing with your nipples`, `Nipple play`, `Pinching, sucking, twisting.`],
    ['Clamps', `Putting clamps on you`, `Wearing clamps`, `Nipple clamps, clothespins on the skin.`],
    ['Vibrators on the body', `Using a vibrator on you`, `Having a vibrator used on you`, `A wand held in place, teased on and off.`]
  ],
  'Restraint & deprivation': [
    ['Hands holding wrists', `Pinning your wrists with my hands`, `Having your wrists pinned`, `Both wrists held above the head.`],
    ['Held down by body weight', `Holding you down with my body`, `Being held down`, `Lying on top of them so they can't get up.`],
    ['Padded / Velcro cuffs', `Cuffing you`, `Being cuffed`, `Padded or leather cuffs, clipped together or to the bed.`],
    ['Being tied to furniture', `Tying you to the bed or furniture`, `Being tied to the bed or furniture`, `Spread-eagle on the bed, or tied to a chair.`],
    ['Rope (simple ties)', `Simple rope ties`, `Simple rope ties`, `Wrists or ankles tied together.`],
    ['Rope (full body)', `Full-body rope bondage`, `Full-body rope bondage`, `Chest harnesses, hogties, being wrapped up and immobile.`],
    ['Hands behind back', `Tying your hands behind your back`, `Having your hands tied behind your back`, `Wrists cuffed or tied behind the back.`],
    ['Spreader bar', `Using a spreader bar on you`, `Being in a spreader bar`, `A bar holding ankles or wrists apart.`],
    ['Restraint during sex', `Restraining you during sex`, `Being restrained during sex`, `Tied to the bed while having sex.`],
    ['Long restraint (20+ min)', `Keeping you tied up for a long time`, `Being tied up for a long time`, `Bound for an hour, with the other right there.`],
    ['Earplugs / headphones', `Taking away your hearing`, `Having your hearing taken away`, `Earplugs or noise-cancelling headphones.`],
    ['Gag (with nonverbal signal)', `Gagging you`, `Being gagged`, `A ball gag, cloth gag, or something stuffed in the mouth.`],
    ['Full sensory deprivation', `Full sensory deprivation`, `Full sensory deprivation`, `Blindfold, gag, and earplugs all at once.`]
  ],
  'Impact': [
    ['Spanking (hand)', `Spanking you`, `Being spanked`, `Over the knee or bent over, bare hand on the bottom.`],
    ['Spanking during sex', `Spanking you during sex`, `Being spanked during sex`, `A sharp slap on the ass mid-sex.`],
    ['Slapping thighs', `Slapping your thighs`, `Having your thighs slapped`, `Stinging slaps on the inner or outer thighs.`],
    ['Face slapping (light)', `Light face slaps`, `Light face slaps`, `A light tap on the cheek to get attention.`],
    ['Face slapping (hard)', `Hard face slaps`, `Hard face slaps`, `A full, stinging slap across the cheek.`],
    ['Paddle', `Paddling you`, `Being paddled`, `Wooden or leather paddle on the bottom.`],
    ['Flogger', `Flogging you`, `Being flogged`, `Suede or leather falls on the back and bottom.`],
    ['Riding crop', `Using a crop on you`, `Being cropped`, `Sharp, precise taps with a riding crop.`],
    ['Belt', `Using a belt on you`, `Being belted`, `A folded belt across the bottom or thighs.`],
    ['Cane', `Caning you`, `Being caned`, `A thin rattan cane: intense, stingy, leaves welts.`],
    ['Heavy impact', `Heavy impact until you cry`, `Heavy impact until you cry`, `Going hard until they break down. Real, intense pain.`],
    ['Marks that last a day', `Leaving marks that fade within a day`, `Marks that fade within a day`, `Redness and light welts.`],
    ['Marks that last longer', `Leaving bruises and lasting marks`, `Bruises and lasting marks`, `Bruises that last days, deep welts.`]
  ],
  'Body areas': [
    ['Face touching', `Touching or holding your face`, `Having your face held`, `Holding the jaw to make them look up at you.`],
    ['Neck kissing (no pressure)', `Kissing and biting your neck`, `Having your neck kissed and bitten`, `Kisses, nibbles, and hickeys on the neck.`],
    ['Chest / breasts', `Attention to your {chest}`, `Attention to your {chest}`, `Squeezing, sucking, slapping, or clamping.`],
    ['Feet', `Attention to your feet`, `Attention to your feet`, `Massage, kissing, tickling, worship.`],
    ['Genitals: sensation or light impact', `Teasing and light slaps on your genitals`, `Teasing and light slaps on your genitals`, `Light slaps, ice, a vibrator.`],
    ['Genitals: hard impact', `Harder impact on your genitals`, `Harder impact on your genitals`, `Firm slaps, crop taps, real pain play.`]
  ],
  'Sexual': [
    ['Sex as part of scenes', `Sex as part of our scenes`, `Sex as part of scenes`, `Scenes that build to, or include, sex.`],
    ['Kissing during scenes', `Kissing during scenes`, `Kissing during scenes`, `Deep, possessive kissing while you're in charge.`],
    ['Oral: submissive giving', `You giving me oral sex`, `Giving your partner oral sex`, `On your knees, at their pace.`],
    ['Rough oral', `Controlling the pace while you give me oral`, `Your partner controlling the pace while you give oral`, `A hand on the back of the head setting the rhythm.`],
    ['Oral: dominant giving', `Giving you oral sex`, `Receiving oral sex`, `Going down on them, maybe while they're tied up.`],
    ['Penetrative sex', `Penetrative sex`, `Penetrative sex`, `Fingers, toys, or bodies.`],
    ['Rough sex', `Rough sex`, `Rough sex`, `Hard and fast, pinned down, hair pulled.`],
    ['Toys', `Using toys on you`, `Having toys used on you`, `Vibrators, dildos, plugs.`],
    ['Anal play', `Anal play`, `Anal play`, `Fingers, plugs, toys, or anal sex.`],
    ['Directed self-touch', `Telling you how to touch yourself`, `Touching yourself on command`, `"Slower. Stop. Now again."`],
    ['Watching each other', `Watching you`, `Being watched`, `Watching them touch themselves or pose for you.`],
    ['Edging', `Edging you`, `Being edged`, `Brought right to the edge and stopped, again and again.`],
    ['Orgasm control', `Controlling when you can come`, `Having your orgasms controlled`, `They have to ask; you decide yes, not yet, or no.`],
    ['Orgasm denial (long)', `Denying your orgasms for days or longer`, `Being denied orgasms for days or longer`, `No coming until you say so, even for a week.`],
    ['Multiple orgasms', `Forcing multiple orgasms`, `Forced multiple orgasms`, `Making them come again and again, past the point of comfort.`],
    ['Chastity device', `You wearing a chastity device`, `Wearing a chastity device`, `A locked cage or belt, with the other holding the key.`]
  ],
  'Roleplay & mind': [
    ['Roleplay', `Roleplay`, `Roleplay`, `Playing characters or a scenario together.`],
    ['Authority roleplay', `Authority roleplay`, `Authority roleplay`, `Teacher and student, boss and employee, officer and suspect.`],
    ['Strangers roleplay', `Roleplaying as strangers`, `Roleplaying as strangers`, `Meeting at a bar as if for the first time.`],
    ['Uncertainty', `Keeping you guessing`, `Not knowing what comes next`, `Blindfolded, with no idea what's coming.`],
    ['Light fear play', `Light fear play`, `Light fear play`, `A "threat" that turns out to be a feather.`],
    ['Intense fear play', `Intense fear play`, `Intense fear play`, `Real fear: being chased, cornered, convincingly threatened.`],
    ['Mind games', `Mind games`, `Mind games`, `Making them believe something that isn't true, for effect.`],
    ['Cathartic tears', `Pushing you to tears`, `Being pushed to tears`, `Intensity until they cry it all out.`]
  ],
  'Exposure & privacy': [
    ['Naked while partner clothed', `You naked while I stay dressed`, `Being naked while your partner stays dressed`, `Kneeling naked while they sit fully dressed.`],
    ['Mirrors', `Making you watch yourself`, `Watching yourself in a mirror`, `Positioned in front of a mirror and made to watch.`],
    ['Lingerie / outfits', `You dressing up for me`, `Dressing up for your partner`, `Lingerie, a uniform, heels, a costume.`],
    ['Leather / latex', `Leather or latex`, `Leather or latex`, `Wearing, or being dressed in, leather, latex, or PVC.`],
    ['Collar / symbolic item', `Collaring you`, `Wearing your partner's collar`, `A collar, day-collar necklace, or ring as a symbol.`],
    ['Discreet tokens in public', `You wearing something for me in public`, `Wearing something for your partner in public`, `A collar-style necklace, no underwear, a remote vibrator.`],
    ['Public play', `Play in public`, `Play in public`, `A remote vibe at dinner, a whispered order in a store.`],
    ['Teasing texts', `Sending you orders and teasing texts`, `Getting orders and teasing texts`, `"Go to the bathroom and send me a photo."`],
    ['Photos / video (never shared)', `Taking photos or video of you`, `Being photographed or filmed`, `Kept private, between the two of you.`],
    ['Sharing photos', `Sharing photos of you with others`, `Your photos being shared with others`, `Showing a trusted friend, or posting anonymously.`],
    ['Might be overheard', `Playing where we might be overheard`, `Playing where you might be overheard`, `Thin walls, a hotel, a parked car.`],
    ['Friends knowing', `Close friends knowing about us`, `Close friends knowing`, `A friend who knows what the collar means.`],
    ['Others watching', `Someone else watching us`, `Someone else watching`, `A trusted third person, or play at a club.`]
  ],
  '⚠️ High-risk': [
    ['Choking / neck pressure', `Choking or pressure on your neck`, `Choking or pressure on your neck`, `A hand or arm pressing on the throat or sides of the neck.`],
    ['Breath play', `Restricting your breathing`, `Having your breathing restricted`, `Covering the mouth and nose, holding the breath.`],
    ['Knives / blades', `Knives or blades`, `Knives or blades`, `Running a blade over the skin.`],
    ['Needles / blood', `Needles or drawing blood`, `Needles or drawing blood`, `Play piercing, cutting.`],
    ['Fire play', `Fire play`, `Fire play`, `Flash fire on the skin.`],
    ['Suspension', `Suspension`, `Suspension`, `Any of the body's weight hanging from rope or restraints.`],
    ['Consensual non-consent', `Consensual non-consent`, `Consensual non-consent`, `Scenes where "no" is part of the script, with a real safeword that still stops everything.`],
    ['Alcohol or drugs during play', `Playing after alcohol or drugs`, `Playing after alcohol or drugs`, `Drinks or substances before or during a scene.`]
  ]
};
const NEG_CORE = Object.fromEntries(Object.entries(CORE_NEG).map(([c, items]) => [c, items.map(i => i[0])]));

/* Each dynamic's own items (dynamics.js): [dominant, submissive, example] */
const ROLE = {
  ...Object.fromEntries(Object.values(CORE_NEG).flat().map(([k, d, s, ex]) => [k, [d, s, ex]])),
  // Scene-based
  'Opening ritual (phrase, gesture)': [`Starting scenes with a ritual`, `Scenes starting with a ritual`, `A phrase like "Kneel for me", dimming the lights, putting on the blindfold.`],
  'Closing ritual into aftercare': [`Ending scenes with a closing ritual`, `Scenes ending with a closing ritual`, `"We're done. Come here." then straight into cuddles.`],
  'Scenes planned ahead vs. spontaneous (with a check-in)': [`Starting scenes spontaneously`, `Scenes starting spontaneously`, `Grabbing them in the kitchen with no warning.`],
  'Scene length: short (under 20 min)': [`Short scenes (under 20 minutes)`, `Short scenes (under 20 minutes)`, `A quick, intense 15 minutes.`],
  'Long scenes': [`Long scenes (an hour or more)`, `Long scenes (an hour or more)`, `A whole evening that builds slowly.`],
  'Lights dimmed / music': [`Setting the mood with lights and music`, `Lights and music during scenes`, `Candles, a playlist, a dark room.`],
  // Protocol
  'Titles at home (e.g. Sir / Ma\'am)': [`Being called by a title at home`, `Using a title for your partner at home`, `"Morning, {title}." Every day, not just in scenes.`],
  'Daily ritual (greeting, good-night)': [`A daily ritual from you`, `A daily ritual for your partner`, `Kneeling to greet them at the door, a good-night kiss on the hand.`],
  'Written rules': [`Writing down rules for you`, `Following written rules`, `A short list on the fridge or in a shared note.`],
  'Playful consequences ("funishments")': [`Playful consequences for broken rules`, `Playful consequences for broken rules`, `Ten spanks, writing lines, no dessert.`],
  'Discreet public protocol': [`Protocol in public that no one notices`, `Protocol in public that no one notices`, `Walking a step behind, waiting to be told to sit.`],
  // Service
  'Domestic service (drinks, meals, tidying)': [`You serving me drinks, meals, or tidying`, `Serving your partner drinks, meals, or tidying`, `Bringing their coffee exactly how they like it.`],
  'Personal care (baths, massage, grooming)': [`You caring for me: baths, massage, grooming`, `Caring for your partner: baths, massage, grooming`, `Running their bath, brushing their hair.`],
  'Standing tasks with standards': [`Giving you standing tasks with standards`, `Having standing tasks with standards`, `The bed made a certain way, every morning.`],
  'Service while in a position (kneeling)': [`You serving me while kneeling`, `Serving while kneeling`, `Kneeling to offer a drink.`],
  'Areas of life NOT covered by service': [`Keeping some areas of life outside service`, `Keeping some areas of life outside service`, `Work, money, or family stay off-limits.`],
  // Caregiver
  'Caregiver titles / pet names': [`Being called {cg}`, `Calling your partner {cg}`, `"Night, {cg}."`],
  'Gentle daily rules (bedtime, water)': [`Setting you gentle daily rules`, `Following gentle daily rules`, `Bedtime by 11, drinking water, texting when home.`],
  'Strict rules and discipline': [`Strict rules and discipline`, `Strict rules and discipline`, `Consequences for breaking bedtime, being sent to the corner.`],
  'Rewards (stickers, treats, activities)': [`Giving you rewards`, `Earning rewards`, `Stickers, treats, a favorite show.`],
  'Comfort items (stuffed animals, blankets)': [`You having comfort items`, `Comfort items`, `A stuffed animal, a special blanket.`],
  'Playful activities (coloring, cartoons)': [`Playful activities together`, `Playful activities together`, `Coloring, cartoons, blanket forts.`],
  'Signals usable in little space': [`Simple signals for little space`, `Simple signals for little space`, `Holding up a stuffed animal to mean "stop".`],
  // Sensation & Impact
  'Spanking warm-up (hand)': [`Always warming up by hand first`, `Always warming up by hand first`, `A few minutes of lighter hand spanks before anything harder.`],
  'Visible marks (and where)': [`Leaving visible marks`, `Visible marks`, `Marks that show above a collar or below sleeves.`],
  'Wartenberg wheel / textured tools': [`Using a pinwheel or textured tools on you`, `A pinwheel or textured tools on your skin`, `A spiked pinwheel rolled slowly across the skin.`],
  // Primal
  'Chasing / being caught': [`Chasing and catching you`, `Being chased and caught`, `Running through the house until caught.`],
  'Playful wrestling': [`Playful wrestling`, `Playful wrestling`, `Laughing, half-hearted tussling.`],
  'Rough wrestling': [`Rough wrestling`, `Rough wrestling`, `Real effort, real resistance, until someone's pinned.`],
  'Pinning (wrists, body weight)': [`Pinning you down`, `Being pinned down`, `Wrists held, full body weight on top.`],
  'Growling / non-verbal sounds': [`Growling and primal sounds`, `Growling and primal sounds`, `Growls in the ear, snarls, no words at all.`],
  'Playful struggle (negotiated)': [`You struggling against me`, `Struggling against your partner`, `Squirming and pushing back while held.`],
  'Fighting back for real': [`You fighting back for real`, `Fighting back for real`, `Full resistance, trying hard to get free.`]
};

const roleText = (key, who) => g((ROLE[key] || [key, key])[who === 'd' ? 0 : 1]);
const exampleOf = key => g(ROLE[key]?.[2] || '');

/* ---------- Gender-aware wording ----------
   Each person picks a gender identity; anyone who isn't a woman or a man chooses which wording fits
   (feminine, masculine, or neutral). Tokens in content are filled in from the dominant's wording
   (titles, Dom/Domme) and the submissive's (body words). Partners are "they/them" in sentences. */
const GENDERS = [['woman', 'Woman', 'f'], ['man', 'Man', 'm'], ['nonbinary', 'Non-binary', null], ['genderfluid', 'Genderfluid', null], ['self', 'Self-describe', null], ['na', 'Prefer not to say', 'n']];
const FORMS = [['f', 'Feminine', `Ma'am, Domme`], ['m', 'Masculine', 'Sir, Dom'], ['n', 'Neutral', 'Mx, Dominant']];
let GENDER = { d: 'n', s: 'n' };
const G_WORDS = {
  titles: { f: `Ma'am, Miss, or Mistress`, m: `Sir or Master`, n: `Sir, Ma'am, Mx, or a title of your own` },
  title: { f: `Ma'am`, m: `Sir`, n: `Mx` },
  cg: { f: `Mommy`, m: `Daddy`, n: `a caregiver name you both like` },
  dom: { f: `Domme`, m: `Dom`, n: `Dominant` },
  chest: { f: `breasts`, m: `chest`, n: `chest` }
};
const TOKEN_WHO = { titles: 'd', title: 'd', cg: 'd', dom: 'd', chest: 's' };
const g = str => String(str ?? '').replace(/\{(titles|title|cg|dom|chest)\}/g, (_, t) => G_WORDS[t][GENDER[TOKEN_WHO[t]]] || G_WORDS[t].n);
const formOf = gd => gd?.form || (GENDERS.find(x => x[0] === gd?.id)?.[2]) || 'n';

/* Written questions, phrased for each side. Stored in D.negText as d_<id> / s_<id>. */
const NEG_TEXT = [
  { id: 'hard', d: [`My hard limits`, `Things I won't do as a {dom}, even if asked`], s: [`Your hard limits`, `Things that are an absolute no for you`] },
  { id: 'soft', d: [`My soft limits`, `Maybe later, or only under certain conditions`], s: [`Your soft limits`, `Things you might try later, or only under certain conditions`] },
  { id: 'health', d: [`Health notes`, `Injuries, conditions, or anything that affects how I can lead`], s: [`Health things your partner should know`, `Injuries, conditions, medications, triggers, things that bruise easily`] },
  { id: 'words', d: [`Words`, `What I'd like to be called, and words I won't use`], s: [`Words`, `Names you'd love to hear, and words never to use`] },
  { id: 'desires', d: [`What I hope to feel`, `e.g. trusted, protective, in control`], s: [`What you hope to feel`, `e.g. safe, cared for, able to let go`] }
];

const ANSWERS = [['yes', 'Yes'], ['curious', 'Curious'], ['maybe', 'Maybe'], ['no', 'No']];
const ANSWER_HELP = {
  d: `<b>Yes</b>: I'd like to · <b>Curious</b>: interested, go slow · <b>Maybe</b>: not now · <b>No</b>: hard limit`,
  s: `<b>Yes</b>: I'd like this · <b>Curious</b>: interested, go slow · <b>Maybe</b>: not now · <b>No</b>: hard limit`
};

/* Every category, so you can talk about all limits: your chosen dynamics first, then the core list,
   then the other dynamics' sections. */
function negCats(dynIds) {
  const sec = d => [`${d.emoji} ${d.name}${dynIds.includes(d.id) ? ' · your dynamic' : ''}`, d.neg];
  const withNeg = DYNAMICS.filter(d => d.neg.length);
  return { ...Object.fromEntries(withNeg.filter(d => dynIds.includes(d.id)).map(sec)), ...NEG_CORE,
           ...Object.fromEntries(withNeg.filter(d => !dynIds.includes(d.id)).map(sec)) };
}
const HIGH_RISK_NOTE = `<div class="callout danger" style="margin:8px 0 0"><strong>Serious risk</strong>These carry risks that technique can't remove. Read "High-Risk Activities to Avoid for Beginners" in Learn before saying yes.</div>`;

/* One collapsible category of answer rows. getAns(key) / getNote(key) read from whichever list is shown. */
const negRow = (it, who, ans, note) => `
  <div class="neg-item">
    <div class="nm"><span>${esc(roleText(it, who))}</span>${exampleOf(it) ? `<button class="qmark" data-ex aria-label="Show an example">?</button>` : ''}</div>
    <div class="ex hidden">${esc(exampleOf(it))}</div>
    ${ansRow(it, who, ans)}
    ${note ? '' : `<button class="note-add" data-addnote>＋ Add a note</button>`}
    <textarea class="nnote ${note ? '' : 'hidden'}" data-nnote="${esc(it)}" data-who="${who}" rows="2" placeholder="Your boundaries or details, e.g. only on the bottom, not too hard, ask first">${esc(note)}</textarea>
  </div>`;
const catBlock = (cat, items, who, getAns, getNote) => {
  const done = items.filter(k => getAns(k)).length;
  return `<details class="ncat" open><summary><span>${cat}</span><small>${done}/${items.length}</small></summary>
    ${cat.startsWith('⚠️') ? HIGH_RISK_NOTE : ''}
    <div class="card" style="padding:4px 16px;margin-top:8px">${items.map(it => negRow(it, who, getAns(it), getNote(it))).join('')}</div></details>`;
};
/* Shared handling for the "?" and "Add a note" buttons */
function negListClick(e) {
  const q = e.target.closest('[data-ex]'); if (q) { q.closest('.neg-item').querySelector('.ex').classList.toggle('hidden'); return true; }
  const a = e.target.closest('[data-addnote]'); if (a) { const t = a.parentElement.querySelector('.nnote'); t.classList.remove('hidden'); a.remove(); t.focus(); return true; }
  return false;
}

/* Answer buttons shared by both lists */
const ansRow = (key, who, val) => `<div class="ans">${ANSWERS.map(([v, l]) =>
  `<button class="a-${v} ${val === v ? 'on' : ''}" data-ans="${esc(key)}" data-who="${who}" data-v="${v}">${l}</button>`).join('')}</div>`;

/* ---------- Partner links: AES-GCM with a key that travels in the link's #fragment ----------
   Each account has its own random partner key (stored in its encrypted data). The invite link
   carries it in the #fragment, which browsers never send to the web server; the reply is
   encrypted with it, so only that account can open the reply. */
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function aesKey(k) { return crypto.subtle.importKey('raw', unb64u(k).slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']); }
async function pipe(bytes, Stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new Stream('deflate-raw'))).arrayBuffer()); }
async function sealPayload(obj, k) {
  let bytes = new TextEncoder().encode(JSON.stringify(obj)), flag = 0;
  if (window.CompressionStream) { bytes = await pipe(bytes, CompressionStream); flag = 1; }
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aesKey(k), bytes));
  const out = new Uint8Array(1 + 12 + ct.length); out[0] = flag; out.set(iv, 1); out.set(ct, 13);
  return b64u(out);
}
async function openPayload(str, k) {
  const all = unb64u(str), flag = all[0], iv = all.slice(1, 13), ct = all.slice(13);
  let bytes = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await aesKey(k), ct));
  if (flag === 1) bytes = await pipe(bytes, DecompressionStream);
  return JSON.parse(new TextDecoder().decode(bytes));
}
async function shareOrCopy(url, title, text) {
  if (navigator.share) { try { await navigator.share({ title, text, url }); return 'shared'; } catch (e) { if (e.name === 'AbortError') return 'cancelled'; } }
  try { await navigator.clipboard.writeText(url); return 'copied'; } catch { return 'manual'; }
}
