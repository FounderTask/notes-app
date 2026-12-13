/* ================= Lead Well: the submissive's side =================
   Same app, same structure, written for the person who follows.
   Every partner task (q) on day N is the other half of the dominant's partner task on day N,
   so a couple on the same day number are doing the same thing from both sides.
   Dynamic-specific tasks land on the same flexible days as the dominant's (P_SLOTS / Q_SLOTS). */

const SUB_WEEKS = [
  { n: 1, title: `Know Yourself`, blurb: `Why you're drawn to submission, what you need, and where your limits are.` },
  { n: 2, title: `Find Your Voice`, blurb: `Say what you want, say no clearly, and build a shared language together.` },
  { n: 3, title: `Trust & Letting Go`, blurb: `Notice your body, receive attention, and practice following, while staying in charge of your consent.` },
  { n: 4, title: `Small Scenes`, blurb: `Short, planned scenes where your voice still counts, followed by reflection.` },
  { n: 5, title: `Look Back`, blurb: `See how far you've both come and choose what's next.` }
];

const SUB_DAYS = [
  // ---------- Week 1 ----------
  { day: 1, week: 1,
    p: { type: 'reflect', min: 10, title: `Why am I drawn to submission?`, module: 'sub-mindset',
      why: `Knowing your "why" helps you ask for what you actually want, instead of what you think you're supposed to want.`,
      steps: [`Write 3 reasons you're drawn to submitting.`, `Write what you hope to feel when your partner leads: safe, cherished, free, small, owned, quiet?`, `Write anything that makes you nervous. Nerves are useful information.`],
      prompt: `My reasons, and what I hope to feel:` },
    q: { type: 'partner', min: 10, title: `Let yourself be heard`,
      why: `Being truly listened to is the first taste of being held. Your partner is practicing listening today, so give them something real.`,
      steps: [`When your partner asks about your day, answer honestly. Skip "fine".`, `Share one thing that was hard and one thing that was good.`, `Notice what it feels like to have their full attention.`],
      prompt: `What did it feel like to be really listened to?` } },
  { day: 2, week: 1,
    p: { type: 'solo', min: 10, title: `Your consent is your power`, module: 'consent',
      why: `In D/s the submissive's consent is what makes everything possible. Knowing that in your bones is where confidence starts.`,
      steps: [`Read the "Consent & Frameworks" module.`, `Answer the quiz question.`, `Finish this sentence: "I can say no, even when…"`],
      prompt: `I can say no, even when…` },
    q: { type: 'partner', min: 5, title: `Give a clear answer`,
      why: `Your partner is practicing asking before touching. A clear yes or no makes asking feel good for both of you.`,
      steps: [`When they ask "Can I…?" today, answer clearly: "Yes, please" or "Not right now."`, `If you mean no, say no once, kindly, without over-explaining.`, `Notice how it feels to be asked.`],
      prompt: `What was it like to answer out loud?` } },
  { day: 3, week: 1,
    p: { type: 'reflect', min: 5, title: `Pick your three words`, module: 'sub-mindset',
      why: `Submission comes in many styles. Choosing yours stops you measuring yourself against porn or a stereotype.`,
      steps: [`Choose 3 words for the submissive you want to be. Examples: devoted, playful, bratty, soft, brave, eager, quiet.`, `For each word, write one small thing that person would do.`],
      prompt: `My three words, and what each looks like:` },
    q: { type: 'partner', min: 5, title: `Notice what makes you melt`,
      why: `Your partner is watching for what lights you up today. Knowing it yourself means you can tell them.`,
      steps: [`Today, notice 3 moments your partner makes you feel good: a tone of voice, a touch, a kind of attention.`, `Write them down tonight.`, `Optional: tell them one of them.`],
      prompt: `Three things that made me melt:` } },
  { day: 4, week: 1,
    p: { type: 'solo', min: 5, title: `Find your voice`, module: 'sub-voice',
      why: `Many submissives freeze when they need to speak. Saying the words out loud now makes them easy to reach later.`,
      steps: [`Somewhere private, say clearly: "Red." "Yellow." "I need a minute." "Yes, please." "Can we slow down?"`, `Say each one 3 times in a normal, steady voice.`, `Notice which one is hardest to say. That's the one to practice most.`],
      prompt: `Which was hardest to say, and why?` },
    q: { type: 'partner', min: 10, title: `Receive their attention`,
      why: `Your partner is practicing slow, steady presence. Letting yourself receive it, instead of deflecting, is a submissive skill.`,
      steps: [`During a conversation today, if they slow down and hold eye contact, stay with it.`, `Resist the urge to fill silences or look away.`, `Notice what changes in your body.`],
      prompt: `What did receiving their attention feel like?` } },
  { day: 5, week: 1,
    p: { type: 'reflect', min: 10, title: `Your own limits`, module: 'sub-voice',
      why: `Knowing your limits before you're in the moment is what lets you relax inside it.`,
      steps: [`List hard limits: things that are always a no.`, `List soft limits: "maybe later" or "only if…".`, `List things you're curious about but nervous to say out loud.`],
      prompt: `My hard limits, soft limits, and secret curiosities:` },
    q: { type: 'partner', min: 15, title: `Let them plan`,
      why: `Your partner is practicing taking care of the details. Letting go of the planning is a gentle first taste of handing over control.`,
      steps: [`If your partner offers to plan something, let them. Don't fix or suggest unless it's truly important.`, `Notice any urge to take over.`, `Afterward, tell them what you enjoyed most.`],
      prompt: `What was it like to let go of the plan?` } },
  { day: 6, week: 1,
    p: { type: 'solo', min: 10, title: `Rehearse the stop`, module: 'safewords',
      why: `Using a safeword isn't failing. It's the system working. Rehearsing now makes it easy to say when it matters.`,
      steps: [`Read "Safewords & Signals".`, `Out loud: "Red." Then: "I need to stop. I'm okay, I just need a minute."`, `Picture yourself saying it mid-scene, calmly. Run it twice.`],
      prompt: `What makes it hard to imagine saying "red"?` },
    q: { type: 'partner', min: 5, title: `Accept praise`,
      why: `Your partner is practicing specific praise today. Receiving it without deflecting is part of letting them lead.`,
      steps: [`When they compliment you, say "Thank you." Don't deflect, joke, or argue.`, `Let it land for a breath.`, `Give them one specific compliment back about how they treat you.`],
      prompt: `How did it feel to just say thank you?` } },
  { day: 7, week: 1,
    p: { type: 'reflect', min: 5, title: `Week 1 look back`,
      why: `Noticing progress is how confidence builds.`,
      steps: [`Reread what you wrote on Day 1.`, `What feels clearer now?`, `What's one thing you're proud of this week?`],
      prompt: `This week I learned… I'm proud that…` },
    q: { type: 'partner', min: 10, title: `Tell them what makes you feel cared for`,
      why: `Your partner is asking what makes you feel cared for. A specific answer shapes how they lead and how they do aftercare.`,
      steps: [`Think of 2 specific things they do that make you feel really cared for.`, `When they ask (or tonight, if they don't), tell them.`, `Ask them the same question back.`],
      prompt: `What I told them, and what they told me:` } },

  // ---------- Week 2 ----------
  { day: 8, week: 2,
    p: { type: 'reflect', min: 10, title: `Prepare your words`, module: 'sub-voice',
      why: `Knowing what you want to say makes it far less scary to say it, whoever brings it up first.`,
      steps: [`Write 3 sentences: what you're curious about, why, and what you hope to feel.`, `Read them out loud twice.`, `Cut anything that sounds like an apology. Your desires don't need one.`],
      prompt: `What I want to say:` },
    q: { type: 'partner', min: 15, title: `The conversation`,
      why: `Talking openly is the doorway to everything else. Low pressure and curiosity work best.`,
      steps: [`If your partner brings up power dynamics, answer honestly, including any "not yet".`, `If you're the one starting it, try: "I've been curious about letting you take charge sometimes. Would you be open to talking about it?"`, `Share one thing from your prepared words.`],
      prompt: `How did it go?` } },
  { day: 9, week: 2,
    p: { type: 'solo', min: 5, title: `Answering check-ins`, module: 'checkins',
      why: `Check-ins only work if you answer them honestly, even in the moment. Practicing the answers makes that easier.`,
      steps: [`Read "Reading Your Partner & Checking In".`, `Say out loud: "Green." "Yellow, can you slow down?" "Red." "I'm okay, I just need a second."`, `Pick a nonverbal signal you could use if words get hard.`],
      prompt: `My check-in answers and my nonverbal signal:` },
    q: { type: 'partner', min: 15, title: `Share your three words`,
      why: `Telling your partner the kind of submissive you want to be lets them lead the real you.`,
      steps: [`Share your three words from Day 3.`, `Listen to theirs. Ask what each one looks like to them.`, `Tell them one thing you'd want from them if they took the lead.`],
      prompt: `What we each want:` } },
  { day: 10, week: 2,
    p: { type: 'solo', min: 15, title: `Fill in your side`, tool: 'negotiate', module: 'negotiation',
      why: `Answering privately first means your answers are really yours, not shaped by what you think they want.`,
      steps: [`Open Tools → Negotiate → My list.`, `Answer every item honestly. They're phrased for your side.`, `Fill in your hard limits, soft limits, health notes, and what you hope to feel.`],
      prompt: `Anything I was surprised to say yes or no to:` },
    q: { type: 'partner', min: 20, title: `Your first negotiation`, tool: 'negotiate', module: 'negotiation',
      why: `Negotiation is where your limits become shared agreements. Starting with one category keeps it light.`,
      steps: [`Send your partner their list from Tools → Negotiate → Partner's list, or answer the list they send you.`, `Once both lists are in, look at Compare together.`, `Any "No" is final, yours included. You never have to justify one.`],
      prompt: `Anything that surprised you?` } },
  { day: 11, week: 2,
    p: { type: 'reflect', min: 10, title: `What makes me feel safe?`,
      why: `Your partner is about to ask what makes you feel safe. A thought-through answer helps them get it right.`,
      steps: [`Write 5 things that help you feel safe enough to let go: words, actions, rituals, settings.`, `Write 2 things that would make you feel unsafe, even in play.`],
      prompt: `Safe for me looks like:` },
    q: { type: 'partner', min: 10, title: `Tell them what safe looks like`,
      why: `Your partner is practicing asking and listening. Your honest answer is the most useful thing they'll hear this week.`,
      steps: [`When they ask "What would make you feel really safe with me?", answer from your list.`, `Take your time. It's fine to say "I'm not sure yet."`, `Ask them back: "What helps you feel confident leading?"`],
      prompt: `What I shared, and what I heard:` } },
  { day: 12, week: 2,
    p: { type: 'reflect', min: 10, title: `Know the red flags`, module: 'redflags',
      why: `Submissives are more exposed to harm. Knowing what unhealthy looks like protects you and your relationship.`,
      steps: [`Read "Red Flags: D/s vs. Abuse".`, `Write what you'd do if you noticed a red flag, and one person you could talk to.`],
      prompt: `If I notice a red flag, I will…` },
    q: { type: 'partner', min: 10, title: `Set your signals`, module: 'safewords',
      why: `A safeword only works if it's one you'll actually say. Choose it with that in mind.`,
      steps: [`Agree on a safeword (Red), a slow-down word (Yellow), and a nonverbal signal for when you can't speak.`, `Say them out loud together.`, `Practice once: you say "yellow" and let them slow down and check in.`],
      prompt: `Our signals are…` } },
  { day: 13, week: 2,
    p: { type: 'solo', min: 10, title: `What to avoid`, module: 'highrisk',
      why: `Some activities carry risks that even careful partners can't remove. Knowing them helps you say no with confidence.`,
      steps: [`Read "High-Risk Activities to Avoid for Beginners".`, `Note anything you'd seen online that surprised you.`],
      prompt: `What surprised me:` },
    q: { type: 'partner', min: 15, title: `What do you hope to feel?`, tool: 'negotiate',
      why: `Activities are just tools. The feelings behind them are what your partner is leading you toward.`,
      steps: [`Each answer: "When you imagine our dynamic, what do you hope to feel?"`, `Write your answer in Tools → Negotiate under "What you hope to feel".`],
      prompt: `What we each hope to feel:` } },
  { day: 14, week: 2,
    p: { type: 'reflect', min: 5, title: `Week 2 look back`,
      why: `Saying what you want takes courage. Notice that you're doing it.`,
      steps: [`What did you say this week that you'd never said before?`, `What still feels hard to say, and what would make it easier?`],
      prompt: `This week…` },
    q: { type: 'partner', min: 10, title: `Weekly check-in`,
      why: `A regular check-in keeps small worries from growing, on both sides.`,
      steps: [`Share: "What's felt good this week? What's felt awkward?"`, `Listen to their answers too.`, `Pick one thing to adjust.`],
      prompt: `What we'll adjust:` } },

  // ---------- Week 3 ----------
  { day: 15, week: 3,
    p: { type: 'solo', min: 10, title: `Body check`,
      why: `Knowing where you hold tension lets you notice, and say, when something's not okay.`,
      steps: [`Lie down. Slowly scan from your feet to your head.`, `Notice where you're tight: jaw, shoulders, stomach, hands.`, `Breathe into each spot. Notice what "relaxed" feels like for you.`],
      prompt: `Where I hold tension, and what relaxed feels like:` },
    q: { type: 'partner', min: 5, title: `Hold their gaze`,
      why: `Holding a steady gaze, and being held by one, is intimate and a little exposing. Both are part of D/s.`,
      steps: [`Sit facing each other. Hold eye contact quietly for 60 seconds. Laughing is allowed!`, `Notice the urge to look away, and stay.`, `Afterward, share how it felt.`],
      prompt: `How did it feel?` } },
  { day: 16, week: 3,
    p: { type: 'solo', min: 10, title: `Know your own signals`, module: 'checkins',
      why: `Your partner is learning to read your body. Knowing your own cues means you can confirm or correct what they see.`,
      steps: [`Think of a time you were anxious, and a time you were blissfully relaxed.`, `Write the cues for each: breath, voice, hands, face.`, `Write what you'd want your partner to do when they see the anxious ones.`],
      prompt: `My cues, and what I'd want them to do:` },
    q: { type: 'partner', min: 15, title: `Let them decide`,
      why: `Your partner is practicing owning a decision. Handing it over, and enjoying it, is the other half.`,
      steps: [`If they ask to plan the evening, say yes if you want to.`, `Let them make the choices. Notice any urge to steer.`, `Afterward, tell them how it felt to let them decide.`],
      prompt: `How did letting go feel?` } },
  { day: 17, week: 3,
    p: { type: 'solo', min: 5, title: `Breathe and ground`,
      why: `A calm body makes it easier to let go, and easier to speak up if you need to.`,
      steps: [`Take 10 slow breaths: in for 4, out for 6.`, `Notice your feet on the floor and your shoulders dropping.`, `Use this before any scene or big conversation.`],
      prompt: `How did you feel afterward?` },
    q: { type: 'partner', min: 10, title: `Follow the instructions`,
      why: `Your partner is practicing clear instructions. Following them playfully shows you both how it feels to be led.`,
      steps: [`Let them guide you through a simple task using only their words, like making tea or drawing a shape with your eyes closed.`, `Follow exactly what they say, even when it goes funny.`, `Tell them which instructions were easy to follow and which weren't.`],
      prompt: `What was it like to follow?` } },
  { day: 18, week: 3,
    p: { type: 'solo', min: 15, title: `Learn one safety skill`, module: 'restraint',
      why: `You're the only one who can feel numbness, tingling, or pain. Knowing the warning signs means you can say so in time.`,
      steps: [`Read "Restraint Safety" or "Impact Play Safety", whichever fits what you might try.`, `Answer the quiz.`, `Write the 3 warning signs you'd always speak up about.`],
      prompt: `I'll always speak up about:` },
    q: { type: 'partner', min: 5, title: `Breathe with them`,
      why: `Letting your partner guide your breath is a gentle, safe way to feel what it's like to be led.`,
      steps: [`If you'd like it, let them guide your breathing in a calm voice for about 2 minutes.`, `Follow their count. Let your body soften.`, `Tell them how it felt.`],
      prompt: `How did it feel to be guided?` } },
  { day: 19, week: 3,
    p: { type: 'reflect', min: 5, title: `Pride note`,
      why: `Confidence grows when you notice your wins.`,
      steps: [`Write 3 moments from the past two weeks where you spoke up, let go, or asked for something.`],
      prompt: `Moments I'm proud of:` },
    q: { type: 'partner', min: 15, title: `Read a module together`, module: 'aftercare',
      why: `Learning side by side gives you shared knowledge and a lot to talk about.`,
      steps: [`Read "Aftercare, Sub Drop & Dom Drop" together.`, `Each share one thing you'd want after a scene.`],
      prompt: `What we each want after a scene:` } },
  { day: 20, week: 3,
    p: { type: 'reflect', min: 10, title: `Know your sub drop`, module: 'aftercare',
      why: `Sub drop can arrive hours or days after a scene. Knowing your signs and your needs makes it much easier to get through.`,
      steps: [`Reread the sub drop section of "Aftercare".`, `Write what sub drop might look like for you: tearful, flat, anxious, needy?`, `Write what helps: a text, a call, a snack, being held, alone time.`],
      prompt: `My signs, and what helps:` },
    q: { type: 'partner', min: 15, title: `Plan your aftercare`, tool: 'aftercare',
      why: `Aftercare planned ahead means nobody has to guess when you're vulnerable.`,
      steps: [`Open Tools → Aftercare together.`, `Each fill in what you need physically and emotionally.`, `Agree on a next-day check-in.`],
      prompt: `One thing I learned about what we each need:` } },
  { day: 21, week: 3,
    p: { type: 'reflect', min: 5, title: `Week 3 look back`,
      why: `Letting go is subtle, so it's easy to miss how much you've grown.`,
      steps: [`Which felt most natural: receiving attention, following, being guided, or letting them decide?`, `Which still feels hard?`],
      prompt: `This week…` },
    q: { type: 'partner', min: 10, title: `Weekly check-in`,
      why: `Regular check-ins keep the dynamic something you're building together.`,
      steps: [`Share how you're feeling about where this is going.`, `Listen to their answer.`, `Agree on whether you're both ready to try a short planned scene next week. "Not yet" is a fine answer.`],
      prompt: `What we decided:` } },

  // ---------- Week 4 ----------
  { day: 22, week: 4,
    p: { type: 'reflect', min: 10, title: `What I'd love in a first scene`, tool: 'scenes',
      why: `Your partner is planning a tiny scene. Telling them what you'd love means the plan is built around you, not guesses.`,
      steps: [`Look at your "Both yes" items in Tools → Negotiate → Compare.`, `Open Tools → My Ideal Scenes and write a 10–15 minute first scene using 3 of them.`, `Add one thing you don't want this first time, even if it's a yes for later, then send it to your partner.`],
      prompt: `Things I'd love, and one thing not yet:` },
    q: { type: 'partner', min: 15, title: `Review the plan together`, tool: 'scenes',
      why: `Going over the plan together means no surprises, and your input shapes it.`,
      steps: [`If you wrote an ideal scene, send it from Tools → My Ideal Scenes first.`, `Let your partner walk you through their plan.`, `Ask questions. Change, add, or remove anything.`, `Run the safety checklist together and say your signals out loud.`],
      prompt: `What changed?` } },
  { day: 23, week: 4,
    p: { type: 'solo', min: 10, title: `Rehearse your yellow`, module: 'sub-voice',
      why: `In a scene it can be hard to speak. Rehearsing a "yellow" makes it automatic.`,
      steps: [`Walk through the planned scene in your head, start to finish.`, `Picture a moment where something feels off. Say "Yellow" out loud, then what you need.`, `Picture the ending and what you'll want in aftercare.`],
      prompt: `What I'd need if I said yellow:` },
    q: { type: 'partner', min: 10, title: `A five-minute follow`,
      why: `A tiny, low-stakes moment of following builds trust without pressure.`,
      steps: [`Let your partner give you a few simple instructions for about 5 minutes: sit, look at them, breathe.`, `Follow them. Notice how your body responds.`, `When they end it, tell them how it felt.`],
      prompt: `How did it feel to follow?` } },
  { day: 24, week: 4,
    p: { type: 'solo', min: 10, title: `Prepare yourself`,
      why: `Being fed, hydrated, and settled lets you be present, and makes your "yes" a real one.`,
      steps: [`Eat something, drink water, and use the bathroom beforehand.`, `Wear something comfortable. Take off anything that could catch or pinch.`, `Check in with yourself honestly: do I still want this today? Do "Breathe and ground" before you start.`] },
    q: { type: 'partner', min: 20, title: `Your planned scene`,
      why: `You've prepared for this together. Your job inside the scene is to be honest.`,
      steps: [`You can still say no today. Saying yes again on the day is part of consent.`, `Say your signals out loud before you start.`, `Answer every check-in honestly. Use yellow or red the moment you need to. Then go into aftercare.`],
      prompt: `A first reaction (save the full reflection for the debrief):` } },
  { day: 25, week: 4,
    p: { type: 'reflect', min: 10, title: `How did letting go feel?`,
      why: `Your experience is the most important information your partner can get, and reflecting helps with sub drop.`,
      steps: [`Write how you felt before, during, and after the scene.`, `What did you love? What would you change?`, `Check in with yourself today and tomorrow for drop.`],
      prompt: `Before, during, after:` },
    q: { type: 'partner', min: 20, title: `Debrief together`, tool: 'debrief',
      why: `Debriefing is how you improve without a mentor. Your honest feedback is a gift to your partner.`,
      steps: [`Open Tools → Debrief.`, `Go through the prompts together, without blame.`, `Pick one thing to keep and one to change.`],
      prompt: `Keep: … Change: …` } },
  { day: 26, week: 4,
    p: { type: 'reflect', min: 10, title: `If something goes wrong`, module: 'mistakes',
      why: `Knowing what you'd need after a scene that goes wrong makes it easier to ask for it.`,
      steps: [`Read "When Things Go Wrong".`, `Write what you'd need from your partner to feel okay again.`, `Write how you'd tell them, even if it's hard.`],
      prompt: `What I'd need for repair:` },
    q: { type: 'partner', min: 10, title: `Safeword drill`, module: 'safewords',
      why: `Saying "red" when nothing is wrong makes it easy to say when something is.`,
      steps: [`At a random moment in the next hour of ordinary time together, say "red".`, `Notice how they stop and check on you.`, `Laugh about it afterward. It should feel easy.`],
      prompt: `How did it feel to say it?` } },
  { day: 27, week: 4,
    p: { type: 'reflect', min: 5, title: `Revisit your list`, tool: 'negotiate',
      why: `Limits and interests shift as you gain experience.`,
      steps: [`Review your answers in Tools → Negotiate → My list.`, `Is anything different now? Note it to raise with your partner.`],
      prompt: `What's changed for me:` },
    q: { type: 'partner', min: 15, title: `Revisit a "maybe"`, tool: 'negotiate',
      why: `Growth happens slowly, at the edges, and only when you both want it.`,
      steps: [`Talk about one "Maybe" or "Curious" item from your list.`, `Say what would make it feel safe to try.`, `No decisions needed today.`],
      prompt: `What we talked about:` } },
  { day: 28, week: 4,
    p: { type: 'reflect', min: 10, title: `Shape scene two`,
      why: `Your partner is planning a second scene. Your feedback is what makes it better than the first.`,
      steps: [`Reread your debrief.`, `Write one thing to keep and one thing to change.`, `Tell your partner before they finish planning.`],
      prompt: `Keep and change:` },
    q: { type: 'partner', min: 20, title: `Scene two`,
      why: `Repetition is how trust and letting go become natural.`,
      steps: [`Check you both still want to.`, `Do your second scene as planned, answering every check-in honestly.`, `Aftercare, then a short debrief tomorrow.`],
      prompt: `How was it different from the first?` } },

  // ---------- Week 5 ----------
  { day: 29, week: 5,
    p: { type: 'reflect', min: 10, title: `Then vs. now`,
      why: `Thirty days ago this was a private curiosity. Look at what you've built.`,
      steps: [`Reread your Day 1 and Day 3 answers (Path → tap any completed day).`, `Look at your chart under Me.`, `Write what's changed.`],
      prompt: `Then vs. now:` },
    q: { type: 'partner', min: 15, title: `Appreciation exchange`,
      why: `Celebrating together cements what you've built.`,
      steps: [`Each share 3 things that went well this month.`, `Share one thing you appreciate about how the other showed up.`],
      prompt: `What we appreciated:` } },
  { day: 30, week: 5,
    p: { type: 'reflect', min: 10, title: `Your next intention`,
      why: `Confidence keeps growing when you keep choosing a direction.`,
      steps: [`Write one intention for the next month as a submissive.`, `Write one thing you want to ask for that you haven't yet.`],
      prompt: `My intention:` },
    q: { type: 'partner', min: 15, title: `Plan next month together`,
      why: `Your dynamic is something you shape together, again and again.`,
      steps: [`Share: "What I'd love more of next month is…"`, `Agree on one thing to explore and a regular check-in day.`],
      prompt: `Next month we'll…` } }
];

/* If the partner already knows and is interested, Day 8's partner task changes */
const SUB_PARTNER_ONBOARD = {
  8: { q: { title: `Make it a shared project`,
    why: `Your partner is already interested. Bringing them into the plan makes it something you build together.`,
    steps: [`Tell your partner you've started this 30-day path, and why.`, `If they're using Lead Well too, compare where you each are. Your partner tasks are designed to match theirs day by day.`, `Agree on a weekly 10-minute check-in about how it's going for each of you.`],
    prompt: `What we agreed:` } }
};

/* After Day 30: one personal and one partner practice per day, rotating */
const SUB_ONGOING_P = [
  { type: 'solo', min: 5, title: `Signal reps`, why: `Keep your words easy to reach.`, steps: [`Say "Red", "Yellow", and "I need a minute" out loud, steadily.`] },
  { type: 'reflect', min: 5, title: `Limits check`, why: `Limits change over time.`, steps: [`Has anything on your list changed? Note it for your next negotiation.`] },
  { type: 'solo', min: 10, title: `Learn something new`, why: `Knowledge keeps you safe.`, steps: [`Reread a module you haven't looked at in a while and retake its quiz.`] },
  { type: 'solo', min: 5, title: `Body check`, why: `Your body tells you what you need.`, steps: [`Scan from feet to head. Breathe into anywhere tight.`] },
  { type: 'reflect', min: 5, title: `Pride note`, why: `Notice your wins.`, steps: [`Write one recent moment where you spoke up or let go.`] },
  { type: 'reflect', min: 5, title: `Write a wish`, why: `Desires you name are desires you can share.`, steps: [`Write one thing you'd love to ask your partner for, and when you might ask.`] }
];
const SUB_ONGOING_Q = [
  { type: 'partner', min: 5, title: `Thank them, specifically`, why: `Leading takes effort too.`, steps: [`Tell your partner one specific thing they did that made you feel cared for.`] },
  { type: 'partner', min: 10, title: `Temperature check`, why: `D/s should make your relationship better, not just more exciting.`, steps: [`Share how you're feeling about your dynamic lately, and ask how they are.`] },
  { type: 'partner', min: 5, title: `Signals refresh`, why: `Signals only work if they're fresh in both your minds.`, steps: [`Say your safeword, slow word, and nonverbal signal out loud together.`] },
  { type: 'partner', min: 15, title: `Revisit a "maybe"`, why: `Growth happens slowly, at the edges.`, steps: [`Talk about one "Maybe" or "Curious" item. No decisions needed.`] },
  { type: 'partner', min: 5, title: `Be guided`, why: `Connection before intensity.`, steps: [`Let them guide you through 2 minutes of slow breathing.`] },
  { type: 'partner', min: 10, title: `Five-minute follow`, why: `Small reps keep trust strong.`, steps: [`With consent, follow 5 minutes of simple instructions. Tell them how it felt.`] }
];

/* Dynamic-specific tasks, mirroring the dominant's (same order, so they land on the same days) */
const SUB_DYN_TASKS = {
  scene: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn the scene arc`, module: 'dyn-scene', why: `Knowing the shape of a scene helps you ask for what you need at each stage.`,
        steps: [`Read "Your Dynamic: Scene-Based D/s", including the part for you.`, `For each phase (opening, warm-up, build, cool-down, closing), write what you'd love to happen.`], prompt: `My ideal scene arc:` },
      { type: 'solo', min: 10, title: `What helps you drop in`, module: 'dyn-scene', why: `Rituals work best when they're built around what actually shifts your headspace.`,
        steps: [`Write 3 things that help you drop into a submissive headspace: a phrase, a touch, a position, the lights.`, `Write what helps you come back out gently.`, `Pick one of each to suggest.`], prompt: `What helps me drop in and come back:` },
      { type: 'reflect', min: 10, title: `Shape a full-arc scene`, why: `Your partner is planning a scene with a full arc. Your wishes for each phase make it yours too.`,
        steps: [`Write what you'd love in the warm-up, the peak, and the cool-down.`, `Write what you'll want in aftercare.`, `Save it in Tools → My Ideal Scenes and send it before they finish planning.`], tool: 'scenes', prompt: `My wishes for each phase:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Talk about scenes`, why: `Your partner wants to know how you like scenes to start and end. Your answers become your rituals.`,
        steps: [`Share what helps you shift into the mood, and what helps you come back out.`, `Agree together on one opening and one closing ritual.`], prompt: `Our rituals:` },
      { type: 'partner', min: 10, title: `Practice the container`, why: `Feeling a clear start and end, without intensity, builds trust in the structure.`,
        steps: [`Let them open with your ritual, then follow 3 minutes of simple instructions.`, `Let them close with your ritual.`, `Tell them: did it feel like a clear start and end?`], prompt: `How did the rituals feel?` },
      { type: 'partner', min: 15, title: `A slow build`, why: `Pacing is what makes a scene feel safe and good. Your honest check-ins guide it.`,
        steps: [`Let them lead a 10-minute scene focused on pacing.`, `When they ask "Color?" halfway, answer honestly.`, `Settle into the closing ritual and aftercare.`], prompt: `What did slow pacing feel like?` }
    ]
  },
  protocol: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn protocol`, module: 'dyn-protocol', why: `Good protocol feels grounding, not like a job. Knowing why it works helps you shape it.`,
        steps: [`Read "Your Dynamic: Protocol & Ritual", including the part for you.`, `Write 3 rituals or rules that would feel meaningful to you, not like chores.`], prompt: `Ideas that feel meaningful:` },
      { type: 'solo', min: 5, title: `Find your protocol voice`, why: `Protocol phrases feel awkward at first. A little practice makes them feel like yours.`,
        steps: [`Say out loud: "Yes, {title}." "Thank you, {title}." "May I…?" "Yellow, {title}."`, `Say each 3 times. Notice how each one feels.`, `Note any that feel wrong. You can ask for different words.`], prompt: `Which felt good, and which didn't?` },
      { type: 'reflect', min: 10, title: `Imagine a protocol scene`, why: `Your partner is drafting a protocol scene. Telling them which parts appeal to you shapes it.`,
        steps: [`Write which you'd enjoy: a greeting ritual, a position, titles, asking permission, praise.`, `Write which position would be comfortable for 5 minutes.`, `Save it in Tools → My Ideal Scenes and send it before they finish planning.`], tool: 'scenes', prompt: `What I'd enjoy:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Design one ritual`, module: 'dyn-protocol', why: `One meaningful ritual teaches you more than a long list of rules.`,
        steps: [`Together, choose ONE small ritual: a greeting, a good-night routine, or a title you'd use at home (like {titles}).`, `Agree when it applies and what happens if it's forgotten. "Nothing, we just laugh" is a great start.`], prompt: `Our ritual:` },
      { type: 'partner', min: 5, title: `Live the ritual`, why: `Rituals come alive through consistency.`,
        steps: [`Practice your ritual for the next few days.`, `Notice how it feels when they acknowledge it.`, `Tell them honestly how the ritual is feeling for you.`], prompt: `How is it going?` },
      { type: 'partner', min: 10, title: `Titles and a position`, why: `Trying protocol for a few minutes shows you how it feels from the inside.`,
        steps: [`Use their title ("{title}", or whatever you agreed) and hold one comfortable position, like kneeling on a cushion, for 5 minutes.`, `If anything hurts or goes numb, say so. That's not failing.`, `When they release you, tell them how it felt.`], prompt: `How did it feel?` }
    ]
  },
  service: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn about service`, module: 'dyn-service', why: `Service feels best when it fulfills you rather than drains you.`,
        steps: [`Read "Your Dynamic: Service", including the part for you.`, `Write what "fair" means to you, and where service should stop.`], prompt: `What fair service means to me:` },
      { type: 'reflect', min: 10, title: `What fulfills you`, why: `Knowing which acts of service light you up helps your partner ask for the right ones.`,
        steps: [`List 5 acts of service that would feel fulfilling to you.`, `List 3 that would feel like chores, or that you'd resent.`], prompt: `Fulfilling vs. draining:` },
      { type: 'reflect', min: 10, title: `How you love to be thanked`, why: `Your partner is planning a service scene. Knowing how you like appreciation makes it land.`,
        steps: [`Write how you'd love to be acknowledged: a word, a touch, a title, a look.`, `Write one service you'd love to do in a 10–15 minute scene.`, `Save it in Tools → My Ideal Scenes and send it before they finish planning.`], tool: 'scenes', prompt: `What I'd love:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `What does serving mean to you?`, why: `Your partner wants to know which service fulfills you. Your honest answer protects you from burnout.`,
        steps: [`Share which kinds of service feel fulfilling and which feel draining.`, `Agree which areas service covers, and which it doesn't.`], prompt: `What we agreed:` },
      { type: 'partner', min: 10, title: `One clear request`, module: 'dyn-service', why: `A clear request lets you serve with confidence instead of guessing.`,
        steps: [`When your partner asks for a specific act of service, do it as they asked.`, `If anything is unclear, ask. That's good service, not failure.`, `Notice how their thanks lands.`], prompt: `What I did, and how it felt:` },
      { type: 'partner', min: 10, title: `Serve with presence`, why: `Service feels like devotion when you're fully present for it.`,
        steps: [`Do the small service they ask for (a drink, a foot rub) slowly and with care.`, `Stay present. Let them watch you do it.`, `Tell them how it felt to serve.`], prompt: `How did it feel?` }
    ]
  },
  caregiver: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn about little space`, module: 'dyn-caregiver', why: `Understanding little space helps you enjoy it while keeping your adult consent intact.`,
        steps: [`Read "Your Dynamic: Caregiver / Little", including the part for you.`, `Write what little space feels like for you, or what you imagine it would.`], prompt: `Little space, for me:` },
      { type: 'reflect', min: 10, title: `Your signal in headspace`, why: `In little space it can be hard to use adult words. A simple signal keeps you safe.`,
        steps: [`Choose a signal you could use even in headspace: a word, a stuffed toy held up, a color card.`, `Write what helps you go into little space, and what helps you come back.`], prompt: `My signal, and what helps:` },
      { type: 'reflect', min: 10, title: `Plan your cozy time`, why: `Your partner is planning a cozy scene. Your comfort list makes it feel like home.`,
        steps: [`Write 5 things that comfort you: a story, a blanket, a show, a snack, coloring.`, `Write a gentle rule you'd like, and a reward.`, `Save it in Tools → My Ideal Scenes and send it before they finish planning.`], tool: 'scenes', prompt: `My comfort list:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Talk as two adults`, module: 'dyn-caregiver', why: `Negotiating out of headspace protects your ability to consent.`,
        steps: [`Out of headspace, share what little space feels like and what helps.`, `Teach them your signal.`, `Note any limits in Tools → Negotiate.`], prompt: `What I shared, and our signal:` },
      { type: 'partner', min: 10, title: `One gentle rule`, why: `A caring rule is a way of being looked after.`,
        steps: [`Agree on ONE gentle rule, like a bedtime, drinking water, or texting when you get home.`, `Agree on a small reward. Keep any consequence very light.`], prompt: `Our rule and reward:` },
      { type: 'partner', min: 10, title: `A cozy ten minutes`, why: `Comfort and gentle structure are the heart of this dynamic.`,
        steps: [`Let them offer a comforting activity: a story, a cuddle, coloring together.`, `Let yourself be looked after.`, `Afterward, come back out and check in as adults.`], prompt: `How was it?` }
    ]
  },
  sensation: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn sensation pacing`, module: 'dyn-sensation', why: `Knowing how sensation builds helps you tell your partner what you want more and less of.`,
        steps: [`Read "Your Dynamic: Sensation & Impact" and "Impact Play Safety".`, `Write the safer zones and avoid zones from memory.`], prompt: `Safer zones / avoid zones:` },
      { type: 'solo', min: 10, title: `Map your own body`, why: `Knowing what you like before a scene makes it easy to say "more" or "less".`,
        steps: [`Try sensations on your own forearm and thigh: fingertips, nails, an ice cube, light pats.`, `Note which you love, which are fine, and which you dislike.`], prompt: `My map:` },
      { type: 'reflect', min: 10, title: `Words for more and less`, why: `Your partner is planning a sensation wave. Simple words for "more" and "less" let you steer it.`,
        steps: [`Choose a word for "more", a word for "less", and remember yellow and red.`, `Write which sensations you'd love in a 10-minute scene.`, `Save them in Tools → My Ideal Scenes and send them before they finish planning.`], tool: 'scenes', prompt: `My words and wishes:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Map what feels good`, tool: 'negotiate', why: `Every body is different. Your map matters more than any guide.`,
        steps: [`Go through the Sensation and Impact sections of the list together.`, `Describe sensations you love and ones you dislike.`], prompt: `What I shared:` },
      { type: 'partner', min: 10, title: `Soft sensation, five minutes`, why: `Soft sensation lets you practice saying what you like while it's happening.`,
        steps: [`Let them use fingertips, light scratching, or a feather for 5 minutes.`, `Use your "more" and "less" words. Answer "Color?" honestly.`, `Tell them what felt best.`], prompt: `What felt best?` },
      { type: 'partner', min: 15, title: `A gentle warm-up`, module: 'impact', why: `A proper warm-up is the foundation of any impact play.`,
        steps: [`If you both said yes to spanking: let them do 5–10 minutes of open-hand warm-up on safer zones, light to moderate.`, `Say "less" or "yellow" the moment you need to.`, `Aftercare. Check your skin over the next day and tell them how you feel.`], prompt: `How did it go?` }
    ]
  },
  primal: {
    personal: [
      { type: 'reflect', min: 10, title: `Learn primal safety`, module: 'dyn-primal', why: `Wild play needs solid safety, and your tap-out is the most important part.`,
        steps: [`Read "Your Dynamic: Primal Play", including the part for you.`, `Write your safety rules: tap-out, no neck, no joint locks, low strength.`], prompt: `My rules:` },
      { type: 'solo', min: 10, title: `Prepare your body`, why: `A ready body plays freely and gets hurt less.`,
        steps: [`Trim your nails and take off jewelry before play.`, `Stretch your shoulders, wrists, and hips.`, `Note any injuries or sore spots your partner should avoid.`], prompt: `Spots to avoid:` },
      { type: 'reflect', min: 10, title: `Imagine the chase`, why: `Your partner is planning a primal scene. Telling them what thrills you makes it yours too.`,
        steps: [`Write what you'd love: being stalked, running, wriggling, being caught, growling back?`, `Write what's too much for now.`, `Save it in Tools → My Ideal Scenes and send it before they finish planning.`], tool: 'scenes', prompt: `What thrills me, and what's too much:` }
    ],
    partner: [
      { type: 'partner', min: 10, title: `Practice the tap-out`, module: 'dyn-primal', why: `A tap-out only works if it's automatic for both of you.`,
        steps: [`Sitting calmly, tap twice. They let go instantly.`, `Repeat 5 times at random moments.`, `Swap once so you both feel it.`], prompt: `How automatic does it feel?` },
      { type: 'partner', min: 10, title: `Slow-motion play`, why: `Slow motion teaches control before speed or strength.`,
        steps: [`In your safe space, 5 minutes of slow-motion playful wrestling at very low strength.`, `Wriggle free, get pinned, use the tap-out at least once.`, `Check for aches afterward.`], prompt: `What did you learn?` },
      { type: 'partner', min: 10, title: `A playful chase`, why: `Instinctive play feels freeing when the safety is solid.`,
        steps: [`In your safe space, let them stalk or chase you, ending in a gentle pin.`, `Tap out the moment you need to.`, `Check for injuries and debrief.`], prompt: `How was it?` }
    ]
  },
  explore: {
    personal: [
      { type: 'reflect', min: 10, title: `Finding your dynamic`, module: 'dyn-explore', why: `Seeing the options helps you notice what genuinely draws you.`,
        steps: [`Read "Finding Your Dynamic".`, `Privately pick your top 2 styles and write why.`], prompt: `My top 2, and why:` },
      { type: 'reflect', min: 10, title: `Notice what draws you`, why: `Feelings point to the dynamic that fits better than labels do.`,
        steps: [`Write the feelings you hope for as a submissive: safe, owned, useful, small, playful, free.`, `Which styles match those feelings?`], prompt: `The feelings I'm after:` },
      { type: 'reflect', min: 10, title: `Choose a taste to try`, why: `Your partner is planning a sampler scene. Your pick shapes it.`,
        steps: [`Choose one style you'd love to taste for 10 minutes.`, `Write what would make it feel good, and what would make it feel off.`, `Save it in Tools → My Ideal Scenes and send it before they finish planning.`], tool: 'scenes', prompt: `My pick:` }
    ],
    partner: [
      { type: 'partner', min: 15, title: `Pick your top two together`, module: 'dyn-explore', why: `Exploring styles together helps you find what fits you both.`,
        steps: [`Read "Finding Your Dynamic" together.`, `Each pick your top 2 privately, then share.`, `Talk about what draws you to each.`], prompt: `Our top picks:` },
      { type: 'partner', min: 10, title: `Try a taste`, why: `A five-minute taste tells you more than any amount of reading.`,
        steps: [`Try a 5-minute, low-risk taste of a style you both picked.`, `Tell them how it felt from your side.`], prompt: `How did it feel?` },
      { type: 'partner', min: 10, title: `Try another taste`, why: `Comparing helps you find your fit.`,
        steps: [`Try a taste of a second style.`, `Compare: which felt more like you?`, `You can update your dynamics any time under Me.`], prompt: `Which felt more like us?` }
    ]
  }
};

/* Dynamic descriptions from the submissive's side (where they differ) */
const SUB_DYN_SHORT = {
  service: 'You find fulfillment in serving your partner: tasks, care, acts of devotion.',
  caregiver: 'A nurturing, structured dynamic: they guide and care; you get to feel small and safe.'
};

/* A short section for the submissive, shown at the end of each dynamic's Learn module */
const SUB_DYN_NOTES = {
  scene: `<p>Rituals are for you as much as for your partner. Tell them what actually helps you drop in, and what helps you come back out. Your check-in answers are what pace the scene, so answer them honestly, even when you're enjoying it.</p>`,
  protocol: `<p>Protocol should feel grounding, not like being graded. If a rule is unrealistic, saying so is part of the dynamic, not a failure of it. You can always step out of protocol to say yellow or red, and no title is required to do it.</p>`,
  service: `<p>Service is a gift, and gifts can't be demanded without limit. Notice when service starts to feel like resentment or exhaustion, and say so early. Asking for clearer instructions is good service. Being thanked is part of the deal.</p>`,
  caregiver: `<p>Little space is real, and so is your adult self underneath it. Negotiate as an adult, choose a signal you can use even in headspace, and make sure there's always a gentle way back out. Sexual activity in little space should only ever happen if it was agreed beforehand, adult to adult.</p>`,
  sensation: `<p>You're the only one who can feel what's happening. Simple words for "more" and "less" let you steer without breaking the mood. Sharp, burning, or numb sensations, or anything that feels wrong, are always worth a yellow.</p>`,
  primal: `<p>Your tap-out is sacred. Use it as often as you need, and expect your partner to let go instantly every time. Tell them about any old injuries or joints that need care before you play.</p>`,
  explore: `<p>There's no right kind of submissive. Notice what genuinely excites you, not what you think you're supposed to want, and say "not for me" to anything that doesn't fit.</p>`
};

/* Learn modules written for the submissive. Shown instead of "The Dominant Mindset". */
const SUB_MODULES = [
{
  id: 'sub-mindset', title: 'The Submissive Mindset', blurb: 'What healthy submission is, and the power you keep when you give it.',
  body: `
  <p>Submission is a choice you make, over and over, because it gives you something. It isn't weakness, and it isn't the absence of a voice. The most confident submissives are often the clearest communicators in the relationship.</p>
  <h3>The power you keep</h3>
  <ul>
    <li><strong>Your consent makes it possible.</strong> Nothing in a healthy dynamic happens without it, and you can withdraw it at any moment.</li>
    <li><strong>Your limits are not negotiable downward by pressure.</strong> A good partner never makes you feel you have to "earn" a no.</li>
    <li><strong>Your feedback shapes the dynamic.</strong> Your partner can't read your mind. What you tell them is how they learn to lead you well.</li>
  </ul>
  <h3>What you deserve from a Dominant</h3>
  <ul><li>Patience while you learn, and while they do</li><li>Check-ins, aftercare, and respect for your signals every single time</li><li>A relationship that is equal outside the dynamic you've agreed on</li><li>Never being punished for using a safeword or setting a limit</li></ul>
  <h3>Common traps</h3>
  <ul>
    <li><strong>Performing:</strong> saying yes to please them, or to be a "good sub." A real yes is the only useful one.</li>
    <li><strong>Going quiet:</strong> enduring something that feels wrong to avoid ruining the moment. Saying yellow protects the moment.</li>
    <li><strong>Comparing:</strong> measuring yourself against porn or other people's dynamics. Yours only has to fit the two of you.</li>
  </ul>
  <div class="callout"><strong>Remember</strong>Letting go is a skill you build, and so is speaking up. You'll practice both on this path.</div>`,
  quiz: { q: 'Your partner is enjoying a scene, but something starts to feel wrong for you. What\'s the best move?', opts: ['Stay quiet so you don\'t ruin it', 'Say yellow or red, then say what you need', 'Wait until afterward to mention it', 'Hint at it with body language only'], a: 1,
    why: 'Speaking up is what keeps the scene safe and good for both of you. Any decent partner wants to know right away.' }
},
{
  id: 'sub-voice', title: 'Speaking Up as a Submissive', blurb: 'Why it can be hard to say no in the moment, and how to make it easier.',
  body: `
  <p>Many submissives find that their voice gets quieter the deeper they go. That's normal: arousal, trust, and the wish to please can all make speaking up feel harder. The answer isn't to never go deep. It's to make your words easy to reach.</p>
  <h3>Why it's hard</h3>
  <ul>
    <li><strong>Subspace</strong> can make thinking and talking slow and floaty.</li>
    <li><strong>Freeze responses</strong> can kick in when something feels wrong, even with someone you trust.</li>
    <li><strong>People-pleasing</strong> can make a no feel like a betrayal. It isn't.</li>
  </ul>
  <h3>How to make it easier</h3>
  <ul>
    <li><strong>Practice the words out loud</strong> when nothing is happening: "Red." "Yellow." "I need a minute."</li>
    <li><strong>Have a nonverbal signal</strong> for when words are hard: dropping a ball, tapping twice, a hand squeeze pattern.</li>
    <li><strong>Agree on check-ins</strong> that need an answer, like "Color?", so silence is never mistaken for a yes.</li>
    <li><strong>Negotiate out of headspace.</strong> Decide limits as your everyday self, never mid-scene.</li>
  </ul>
  <h3>Telling your partner what you want</h3>
  <p>Desires are allowed. Try: "I'd love it if…", "Could we try…", or "Something I've been curious about is…". You don't have to justify wanting something, or not wanting it.</p>
  <div class="callout good"><strong>Your safeword is not failure</strong>Using it means the system is working. A good partner will thank you for it.</div>`,
  quiz: { q: 'Why agree on a nonverbal signal as well as a safeword?', opts: ['It\'s more dramatic', 'Words can be hard to reach in headspace, or with something in your mouth', 'So you never need to talk about limits', 'It replaces check-ins'], a: 1,
    why: 'A nonverbal signal keeps you safe when speaking is hard. It works alongside check-ins and safewords, not instead of them.' }
}
];

/* The two content sets, so either role can see the other side's matching task */
const ROLE_CONTENT = {
  d: { weeks: WEEKS, days: DAYS, onboard: PARTNER_ONBOARD, ongP: ONGOING_P, ongQ: ONGOING_Q, dyn: id => DYNAMICS.find(d => d.id === id) },
  s: { weeks: SUB_WEEKS, days: SUB_DAYS, onboard: SUB_PARTNER_ONBOARD, ongP: SUB_ONGOING_P, ongQ: SUB_ONGOING_Q, dyn: id => SUB_DYN_TASKS[id] }
};
