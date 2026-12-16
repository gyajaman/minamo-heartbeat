/* MINAMO HEARTBEAT - common route data (writer C).
   Defines GAME_DATA.common: prologue, tutorial, Daigo intel/chat, weekday events, radio,
   solo festivals, the Great Low Tide, solo ending, stress events, dives, NG+ and flavor text. */
(function () {
  'use strict';
  window.GAME_DATA = window.GAME_DATA || { girls: {} };
  if (!window.GAME_DATA.girls) window.GAME_DATA.girls = {};
  var C = {};

  // ------------------------------------------------------------------ PROLOGUE (W1)
  C.prologue = [
    { bg: 'divepoint', time: 'evening' },
    { bgm: 'tender' },
    { n: `April, 2089. The night ferry from Takasaki had been running on one engine since Saitama, and nobody aboard seemed to mind.` },
    { n: `{name} woke on a deck bench with a duffel bag for a pillow and salt in {his} hair. Ahead of the bow, the sky was going from ink to peach.` },
    { n: `Then the mist thinned, and there it was. Tokyo. Or the top third of it.` },
    { n: `Towers stood out of the water like people wading into a cold bath. Laundry flapped from fortieth-floor balconies. Every roof was green.` },
    { n: `Below the hull, through water as clear as green glass, a traffic light slid past. Still on its pole. Still, for some reason, on red.` },
    { c: 'me', t: `...Shouldn't we stop?` },
    { n: `An old man at the rail laughed so hard he had to sit down on a coil of rope.` },
    { sfx: 'splash' },
    { n: `Something broke the surface beside the ferry: dive goggles, a shock of tangerine hair, a fist held high around a rusted bicycle bell.` },
    { n: `"FOUND IT! Ha! Pay up, Old Man Seki!" she yelled at someone {name} couldn't see. She was gone again before the wake reached her.` },

    { bg: 'dock', time: 'day' },
    { bgm: 'town' },
    { n: `The ferry docked at the thirtieth floor of what had once been a department store. A pier of orange motorboats bobbed below a hand-painted sign.` },
    { n: `OTTER EXPRESS. KAWAUSO KYUBIN. WE DELIVER IN ANY WEATHER. Someone had added, in smaller letters: ANY.` },
    { c: 'ume', t: `You. The tall one holding {his} bag like it owes {him} money. You're the {boy} from inland who answered my advertisement.` },
    { c: 'me', t: `Yes, ma'am. I'm {name}. I sent you a letter about my experience, and--` },
    { c: 'ume', t: `I used it to light the stove. Can you swim?` },
    { choice: [
      { t: `Like a fish.`, stat: { fitness: 2 }, then: [
        { c: 'ume', t: `Fish get eaten. Try to be something bigger.` } ] },
      { t: `Well enough not to drown.`, stat: { charm: 2 }, then: [
        { c: 'ume', t: `That's the only kind of swimming that counts in this city.` } ] },
      { t: `Not yet. But I learn fast.`, stat: { smarts: 2 }, then: [
        { c: 'ume', t: `Then learn faster than the tide. It doesn't wait for anybody.` } ] }
    ] },
    { n: `Granny Ume was about as tall as a postbox and roughly the same shape. She wore a yellow raincoat under a cloudless sky.` },
    { n: `She looked at {name} the way a heron looks at a puddle it suspects of containing breakfast.` },
    { c: 'ume', t: `Fifty years I've run this company. I've delivered in every typhoon since the water came. I took a grand piano across Koto in the big one of '61.` },
    { c: 'ume', t: `Nine thousand a week, more if you're quick. Break a boat, you buy a boat. Lose a parcel, you go into the water and you find it.` },
    { c: 'ume', t: `And eat something. You're too thin. The sea takes the thin ones first.` },
    { n: `She shoved a paper bag of rice crackers into {his} hands, turned, and stumped off down the pier. That, apparently, had been the interview.` },

    { sfx: 'splash' },
    { n: `A motorboat came in far too fast, swerved, kissed the pier hard enough to rattle every piling, and stopped precisely where it was supposed to.` },
    { show: 'daigo', e: 'happy' },
    { c: 'daigo', e: 'happy', t: `Perfect landing! You saw that, right? Tell me you saw that. Chikuwa, {he} saw that.` },
    { n: `On the bow sat an otter in a tiny orange life vest, eating something with great concentration. It gave no sign of having seen anything.` },
    { c: 'daigo', t: `You're the new {guy}! I'm Daigo Kawauso, senior courier. Well, only courier. Now I'm the most senior of two. Big day for me.` },
    { c: 'me', t: `{name}. Kawauso... like the company?` },
    { c: 'daigo', e: 'neutral', t: `Total coincidence. Granny hired me for the name and kept me for the talent. That's what I tell people. Chikuwa says it's the other way round.` },
    { c: 'me', t: `The otter says that.` },
    { c: 'daigo', e: 'surprised', t: `Not out loud! Don't be weird about it. ...He says it with his eyes.` },
    { n: `Chikuwa finished his meal, studied {name} for a long moment, and held out the empty clam shell to {him} with both paws.` },
    { c: 'daigo', e: 'surprised', t: `Whoa. He never shares. He bit the last guy on the ear. Okay! You're in. Get in the boat, I'll show you your palace.` },

    { bg: 'market', time: 'day' },
    { n: `Daigo drove the way some people sing in the shower: loudly, with total confidence, and not quite in key.` },
    { c: 'daigo', e: 'happy', t: `Floating market! Best takoyaki in Tokyo, third boat on the left. Never buy from the fourth boat. We don't talk about the fourth boat.` },
    { n: `A hydrofoil came howling down the canal and passed close enough to drench them both. Purple hair, black leather, one hand lazily off the throttle.` },
    { n: `"Slow down, Kawauso! You'll scare the fish!" a woman's voice called back, laughing. Then she was a white seam on the water, and gone.` },
    { c: 'daigo', e: 'surprised', t: `She says that every single time! She's the one doing ninety! ...Chikuwa, don't wave at her. We have dignity.` },
    { n: `They puttered past an old car ferry moored between two towers. Along its hull: FLOATING LIBRARY. QUIET, PLEASE. THIS MEANS YOU.` },
    { n: `On its upper deck, a woman with very long black hair sat reading in the shade. She turned a page as they passed, and did not look up.` },
    { n: `High above everything, on the glass terraces of Upper Ginza, a figure with golden curls leaned on a rail and watched the boats go by below.` },
    { c: 'daigo', e: 'neutral', t: `Upper Ginza. Kurogane money. They built the seawall, so they figure they own the view. Don't stare too long, they charge for that too.` },

    { bg: 'room', time: 'evening' },
    { n: `The palace was a tin-roofed cabin on top of a twelve-storey building: one room, one futon, one hot plate, and one window with the whole city in it.` },
    { c: 'daigo', e: 'happy', t: `It only leaks when it rains, and it only rains sometimes. And the sunsets are free. Granny still hasn't worked out how to charge for them.` },
    { c: 'daigo', e: 'neutral', t: `Shift starts at seven. Granny says six forty-five. Granny means six-thirty. Welcome to the city, {name}. You're gonna love it here.` },
    { hide: true },

    { bg: 'room', time: 'night' },
    { n: `On the windowsill sat a battered radio with a note taped to it in fierce handwriting: FOR THE QUIET. DO NOT TOUCH THE DIAL. -UME` },
    { n: `{He} turned it on without touching the dial.` },
    { bgm: 'radio' },
    { c: 'kurage', t: `Gooood evening, drowned and beautiful Tokyo! This is Radio Minamo, coming to you from somewhere very high and only slightly illegal. I'm DJ Kurage.` },
    { c: 'kurage', t: `Tide report! High water at nine, low water at three, and the canal under Shinjuku Bridge still smells like a gym sock. Rowers, breathe through your mouths.` },
    { c: 'kurage', t: `And to every new face who came in on the dawn ferry: welcome. Yes, the traffic lights are still on red. No, you can't stop. Nobody has stopped since 2049.` },
    { c: 'kurage', t: `It's April, so somebody always writes in to ask about the Great Low Tide. For the new folks, then. Get comfortable.` },
    { c: 'kurage', t: `One night every spring, the sea gets tired and lets out a long breath. The water drops and drops, and the old Shibuya crossing comes up into the moonlight.` },
    { c: 'kurage', t: `Only for a few hours. Zebra stripes, puddles, a manhole cover or two. The whole city goes out in boats to watch it come up.` },
    { c: 'kurage', t: `And they say anything you say out loud on that crossing, the sea carries away and keeps. Forever. It never forgets a single word.` },
    { c: 'kurage', t: `So people save things up all year. Apologies. Proposals. "Sorry I ate your pudding in 2081." The one thing they want the sea to remember.` },
    { c: 'kurage', t: `Me? Oh, I'd never have the nerve to say anything that mattered. I'm all talk! That's the job. ...Okay! Here's a song older than the seawall.` },
    { n: `Music came through the old speaker, thin and warm. Outside, the city doubled itself in the black water, every tower standing on its own reflection.` },
    { n: `Eleven months to the Great Low Tide. {name} lay back on the futon and wondered what a person had to become in one year to have something worth saying out there.` },
    { n: `And who would be standing on those stripes with {him} when {he} said it.` }
  ];

  // ------------------------------------------------------------------ TUTORIAL
  C.tutorial = [
    { bg: 'dock', time: 'day' },
    { show: 'daigo', e: 'happy' },
    { c: 'daigo', e: 'happy', t: `Okay, rookie! Daigo's Rules of the City. Pay attention, there's a quiz. There's no quiz. Chikuwa might quiz you.` },
    { c: 'daigo', e: 'neutral', t: `Weekdays, you pick one thing and do it all week. Deliveries pay the rent. The library makes you smart. Swimming, busking, Ginza, the night market... you get it.` },
    { c: 'daigo', t: `Weekends are yours. Go anywhere: the market, the library, the garages, the shrine. You never know who you'll run into. I mean, I know. I always know.` },
    { c: 'daigo', t: `Want to know what someone thinks of you? Call me. Everybody here has a flip phone, and everybody tells Daigo everything. It's a gift.` },
    { c: 'daigo', e: 'happy', t: `Call people yourself too. Ask them out! Worst case they say no and you cry into Chikuwa's fur. He's very absorbent.` },
    { c: 'daigo', e: 'neutral', t: `On weekends you can dive at the Sunken Street. Old-world stuff down there: coins, toys, sometimes real treasure. Every relic goes in the museum book. Forever.` },
    { c: 'daigo', t: `Relics make great presents. So does stuff from the floating market. Match the gift to the person. Never give a diver perfume. I learned that one personally.` },
    { c: 'daigo', e: 'sad', t: `Now the serious one. Once you're friends with somebody, don't just vanish on them. Five weeks of nothing and they start to feel it. Like a ripple.` },
    { c: 'daigo', t: `Leave it longer and the ripple breaks. Then they talk, and everybody's a little colder to you. This city's small. Sound carries over water.` },
    { c: 'daigo', e: 'neutral', t: `Last thing. Watch your stress. Push too hard and you'll get sick, and Granny will make you drink her ginger thing. Nobody survives the ginger thing twice.` },
    { c: 'daigo', e: 'happy', t: `That's it, you're ready! Probably. Chikuwa gives you six out of ten, which from him is basically a medal.` }
  ];

  // ------------------------------------------------------------------ DAIGO: INTEL (phone), by tier 0-4
  C.daigoIntel = {
    nagi: [
      `Nagi? She knows your face. She called you "the new delivery {guy}," so that's a start. She respects anyone who can keep up with her in the water.`,
      `Nagi says you're "all right." From her that's a parade. But she says it about half the docks, so get fitter. She notices who can hold their breath.`,
      `Nagi asked me if you were diving this weekend. Then she asked again ten minutes later. Then she acted like she'd never asked. Classic Nagi.`,
      `Bro. Nagi only ate TWO bowls at lunch. Two! Then she asked me if guys ever think of her as, like, a girl. I said ask {name}. She threw a crab at me.`,
      `I'm not supposed to tell you this. But your boat went past the dive point and Nagi went quiet. Nagi. Quiet. Chikuwa looked at me like the world was ending.`
    ],
    shiori: [
      `Shiori, the library lady? She's polite to you the way she's polite to the weather. Bring a brain. She likes people who've actually read the book.`,
      `Shiori mentioned you. By full name! Says you return books on time. From her that's basically a love poem. Not a love poem. Calm down.`,
      `Shiori asked me what kind of stars you like. I said "the shiny ones." She sighed at me for a full minute. She wanted YOUR answer, genius.`,
      `I dropped off returns and Shiori had your name written in the margin of a notebook. She shut it so fast she nearly took my finger with it.`,
      `Shiori smiled today. Teeth and everything. Somebody said your name and she smiled at a bookshelf. I've known her six years. I'm shaken. Chikuwa's shaken.`
    ],
    reika: [
      `Reika Kurogane? She called you "that boat person." Don't take it personally, she calls everyone that. Dress sharper and she might learn your name.`,
      `Reika says you're "tolerable." Then she asked if you'd noticed her new jacket. Did you notice? Notice next time. Style is her whole language.`,
      `Reika's water-limo has been taking the long way past our pier. Every day. "The traffic," she says. There's no traffic. It's a canal.`,
      `Reika asked me, super casually, what boat people eat on a date. I said takoyaki. She wrote it down. In a leather notebook. With a gold pen.`,
      `Reika made her driver wait twenty minutes so she could watch you load a boat. Then she said "Ohoho, how dull" and still didn't leave. Dude.`
    ],
    mio: [
      `Mio from the jellyfish cafe? She hid behind the counter when you came in. That's normal for her, don't sweat it. She likes artsy types, I think.`,
      `Mio said good morning to you without dropping a tray! That's huge. That's growth. Keep sketching on the rooftops, she peeks at your drawings.`,
      `Mio asked if you liked the melon bread. Then she asked if you REALLY liked it. Then she went red and gave me a cold coffee by mistake.`,
      `Mio drew something on a napkin and hid it in her apron. I saw a little boat. And a {guy} who looks a lot like you, if you were better-looking.`,
      `Mio talked to me for five whole minutes without stammering, and the whole time it was about you. I think she forgot to be shy. That's love, man.`
    ],
    kaede: [
      `Kaede? She calls you "Kawauso's kid." She calls me "Kawauso." Neither of us is cool to her yet. Charm her. Talk easy. She can smell a try-hard.`,
      `Kaede says you're "a decent kid." She let you hold one of her wrenches, right? She doesn't let anyone touch her wrenches. I'm still banned.`,
      `Kaede asked if you'd be by the garage. Said she needed "an extra pair of hands." She has four apprentices. Four. Just saying.`,
      `Kaede called you {name} today instead of "kid." Then she caught herself and laughed. Weird laugh. The kind people do when they've been found out.`,
      `Kaede named her new hydrofoil. Won't tell me the name. Painted it herself, at night, alone. Chikuwa saw the letters. He won't tell me either. Traitor.`
    ],
    mizuha: [
      `The shrine keeper, Mizuha? Funny thing, nobody remembers her moving in. She said to tell you: be good at everything. Not one thing. Everything.`,
      `Mizuha asked after you. She said your name like she'd been saying it for years. Gave me goosebumps. Nice goosebumps. Mostly.`,
      `Mizuha says the tide has been "listening to you." I don't know what that means. She said it like a compliment, so I'm going with that.`,
      `I took the shrine its rice offering and Mizuha asked if you were well. Twice. The bell on her wrist rang both times, and there wasn't any wind.`,
      `Mizuha told me to tell you something. Then she laughed and said, "No. {He} should hear it from me, on the stripes." What stripes? ...Oh. OH.`
    ],
    unmet: [
      `{girl}? You haven't even met her yet, champ. Go where she goes. Chikuwa has met more people than you, and he's an otter.`,
      `Can't tell you what {girl} thinks of you. She doesn't know you exist yet. Fix that first, then call me back.`
    ],
    ripple: [
      `Hey. Real talk. {girl} asked me if you were okay. Then she said "never mind." Never-minds are bad, man. Go see her.`,
      `So, {girl} has been quiet about you lately. Not the good quiet. The waiting-by-the-phone quiet. Call her. Visit. Do something.`
    ]
  };

  // ------------------------------------------------------------------ DAIGO: FILLER CHAT
  C.daigoChat = [
    `Chikuwa learned to open the fridge. I'm not mad. I'm impressed and also I have no food.`,
    `Granny made me redo a delivery because I "smiled wrong" at the customer. What does that MEAN. Chikuwa gets it. He won't explain.`,
    `Hot tip: the fourth boat at the market is selling takoyaki again. Do not. I repeat, do not. I'm still recovering.`,
    `I tried to teach Chikuwa to fetch. He brought back a sandal. Not mine. Somebody out there is walking around with one sandal because of me.`,
    `You ever think about how there's a whole city under us? Like, my granddad's barber shop is down there. Fish are getting haircuts. ...Probably not.`,
    `Granny says she'll retire when the sea gives back Shibuya for good. So, never. She'll outlive the seawall. She'll outlive the sea.`,
    `Chikuwa says hi. Well, he made a noise. I'm choosing to interpret it as hi. It might have been about the clams.`,
    `Did you hear Radio Minamo last night? DJ Kurage did a whole bit about otters. I called in to correct her and she hung up on me. On air. Iconic.`,
    `Bro, I'm on a delivery. I'm holding a live octopus and a wedding cake. Different customers. Talk fast.`,
    `Nothing new! It's quiet. Too quiet. Chikuwa's been looking at the canal like he knows something. He always knows something.`,
    `I've been thinking of getting a second otter. For Chikuwa. For company. He heard me say that and hasn't spoken to me since.`,
    `Hey, thanks for calling. Really. Most people only call me when they want gossip. ...Wait, do you want gossip? I have so much gossip.`
  ];

  // ------------------------------------------------------------------ WEEKDAY EVENTS
  C.weekdayEvents = [
    { id: 'wd_typhoon', title: 'Typhoon Night', cond: { minWeek: 13, maxWeek: 32 }, script: [
      { bg: 'room', time: 'night' },
      { fx: 'rain' },
      { bgm: 'tension' },
      { fx: 'shake' },
      { n: `The cabin rattled like a tin can in a dog's mouth. Rain came sideways through the gap in the window frame {name} had been meaning to fix since May.` },
      { sfx: 'phone' },
      { c: 'ume', t: `Wake up. There's a baby with a fever on the twenty-second floor of Koto Tower, and the water ambulance is stuck behind a capsized ferry.` },
      { c: 'ume', t: `The pharmacy on the Monzen roof will open for an Otter Express jacket and nobody else. Daigo's boat is in bits. Can you go?` },
      { choice: [
        { t: `I'm already putting my boots on.`, stat: { fitness: 4, charm: 3 }, then: [
          { n: `The canals were black and heaving. {He} found the pharmacy by the smell of camphor, and Koto Tower by its single lit window.` },
          { n: `A young father opened the door with the baby on his shoulder, saw the soaked orange jacket, and started crying before he could say thank you.` },
          { c: 'ume', t: `...Hm. You came back. Good. Go and get dry. And {name}? That's the job. That's the whole job.` },
          { money: 5000 }, { stress: 12 } ] },
        { t: `Shouldn't we wait for the eye of the storm?`, stat: { smarts: 4 }, then: [
          { c: 'ume', t: `Clever. The eye passes over at two. Be on my pier at one fifty-nine.` },
          { n: `In the eye, the wind stopped like someone had flipped a switch. Stars came out over water flat as a mirror. {He} crossed the city in that strange quiet.` },
          { n: `{He} was back on the pier with four minutes to spare when the far wall of the storm arrived, roaring, right on schedule.` },
          { money: 5000 }, { stress: 6 } ] },
        { t: `I can't. I'm sorry.`, then: [
          { c: 'ume', t: `Fine.` },
          { n: `Ten minutes later, a small yellow raincoat passed beneath {his} building at the wheel of a boat, heading into the dark. She was going herself.` },
          { n: `{He} didn't sleep. In the morning there was a note pinned to the pier: BABY FINE. YOU OWE ME A THERMOS OF TEA. -UME` },
          { stress: 10 } ] }
      ] },
      { fx: 'norain' }
    ] },

    { id: 'wd_wedding', title: 'The Stand-in', cond: { minWeek: 6, maxWeek: 30 }, script: [
      { bg: 'rooftop', time: 'day' },
      { bgm: 'festival' },
      { n: `Granny Ume sent {name} up thirty floors with a three-tier cake and firm instructions not to breathe on it.` },
      { n: `The rooftop was strung with paper lanterns between the laundry lines. The bride wore white silk. The groom wore a hired suit two sizes too big.` },
      { n: `Bad news, though: the shamisen player was down on the dock, green in the face, seasick from the water-taxi ride. No music for the first dance.` },
      { n: `The bride's grandmother looked at the cake, then at {name}, then at the shamisen lying on a folding chair. "You. Delivery {boy}. You have a musician's hands."` },
      { choice: [
        { t: `Pick up the shamisen.`, req: { art: 40 }, stat: { art: 5, charm: 3 }, then: [
          { n: `{He}'d never held one. But a string is a string. What came out was half folk song, half city pop, and entirely danceable.` },
          { n: `The couple danced. Then the aunts danced. Then the grandmother pressed a thick envelope into {his} hand and told {him} to come back for the first grandchild.` },
          { money: 8000 } ] },
        { t: `Sing something instead.`, stat: { charm: 5 }, then: [
          { n: `{He} sang the only song {he} knew all the way through: an old jingle for Captain Noodle instant ramen.` },
          { n: `By the second chorus the whole wedding was singing along. The groom wept. Everyone agreed afterwards that it was very on-brand for them.` },
          { stress: -10 } ] },
        { t: `Sorry, I'm only the delivery {guy}.`, then: [
          { n: `The grandmother sighed, picked up the shamisen herself, and played beautifully for an hour while glaring at {him} the entire time.` },
          { n: `{He} left with a slice of cake and the distinct feeling {he}'d failed some kind of test.` },
          { money: 2000 } ] }
      ] }
    ] },

    { id: 'wd_otter_crime', title: 'Otter Crime', cond: { minWeek: 2 }, script: [
      { bg: 'market', time: 'day' },
      { n: `Mrs. Okabe on the fortieth floor of Hinode Tower had ordered a sea bream for her husband's birthday. One whole, glossy, very expensive sea bream.` },
      { n: `Somewhere between the fish boat and her lift, it vanished. So did Chikuwa.` },
      { show: 'daigo', e: 'surprised' },
      { c: 'daigo', e: 'surprised', t: `He wouldn't! He's a professional! He has a vest! ...Chikuwa? Buddy? Where are you? Daddy's not mad.` },
      { n: `They found him on a tyre in the middle of the canal, holding the bream like a teddy bear and gazing back at them with total innocence.` },
      { choice: [
        { t: `Dive in after him.`, stat: { fitness: 3 }, then: [
          { sfx: 'splash' },
          { n: `{name} went in. Chikuwa, delighted, decided this was a game and led {him} three full laps of the canal before handing over the fish.` },
          { n: `It had one small bite out of it. Mrs. Okabe called it "rustic" and tipped them anyway.` },
          { money: 1000 }, { stress: 4 } ] },
        { t: `Just buy a new fish.`, stat: { charm: 2 }, money: -3000, then: [
          { n: `The fishmonger sold them a second bream at "otter price," which turned out to mean double. Mrs. Okabe never knew.` },
          { c: 'daigo', e: 'sad', t: `I'll pay you back, man. In gossip. Top-quality gossip. ...Chikuwa, do NOT eat that in front of {him}. Have some decency.` } ] },
        { t: `Negotiate with the otter.`, stat: { charm: 4 }, then: [
          { n: `{name} sat on the edge of the pier and offered Chikuwa a deal: half a salmon rice ball for the fish. Chikuwa thought about it for a long time.` },
          { n: `Then he paddled over and made the trade, paw to hand, like a businessman.` },
          { c: 'daigo', e: 'surprised', t: `He's never done that for ME! What did you say to him? What have you got that I haven't?` },
          { c: 'me', t: `Rice balls.` } ] }
      ] },
      { hide: true }
    ] },

    { id: 'wd_blackout', title: 'Lights Out', cond: { minWeek: 4 }, script: [
      { bg: 'market', time: 'night' },
      { bgm: 'night' },
      { n: `At nine on a Wednesday night, every light in the lower canals went out at once. Windows, signs, the big neon crab over the fish market. Gone.` },
      { n: `For a moment the city was only black water and blacker towers. Then, one by one, people came out onto their balconies holding candles.` },
      { c: 'ume', t: `Substation flooded again. It'll be dark till morning. There are two hundred glow-sticks in the shed from the Lantern Float. Make yourself useful.` },
      { choice: [
        { t: `Hand out glow-sticks along the canals.`, stat: { charm: 5 }, then: [
          { n: `{He} puttered from tower to tower, passing glow-sticks up to hands and baskets on ropes. By midnight every balcony was glowing green and pink.` },
          { n: `From above, Daigo said later, it looked like the whole city had put its jewellery on.` },
          { stress: 5 } ] },
        { t: `Climb onto the roof and look up.`, stat: { art: 4 }, then: [
          { n: `Without its own glow, the sky over Tokyo did something it hadn't done in years. It filled up.` },
          { n: `The Milky Way hung over the drowned towers like spilled sugar. {name} drew it by candlelight until {his} pencil was a stub.` },
          { stress: -15 } ] },
        { t: `Check on the old folks in Building 9.`, stat: { charm: 3, smarts: 2 }, then: [
          { n: `Building 9 had no working lift and a great many grandmothers. {He} climbed all fourteen floors with a torch, and was fed on every one of them.` },
          { n: `{He} came down at two in the morning, unable to bend in the middle, carrying a bag of mandarins nobody would let {him} refuse.` } ] }
      ] }
    ] },

    { id: 'wd_drowned_house', title: 'The House with the Blue Gate', cond: { minWeek: 6 }, script: [
      { bg: 'dock', time: 'day' },
      { bgm: 'tender' },
      { n: `An old man in a pressed grey suit was waiting at the pier with a hand-drawn map. He didn't want a parcel delivered. He wanted to be taken to a house.` },
      { n: `"Sumida, Block 6. The house with the blue gate. I lived there until I was nine. Then the water came and we left in a hurry. I left a lot behind."` },
      { n: `The map had been drawn from a child's memory: a bakery, a crooked lamppost, a persimmon tree. All of it now eleven metres under the canal.` },
      { choice: [
        { t: `Dive down and look for it.`, stat: { fitness: 4 }, then: [
          { bg: 'divepoint', time: 'day' },
          { sfx: 'splash' },
          { n: `Under the surface the street was green and gold and very quiet. {He} found the crooked lamppost. {He} found a gate, still faintly blue.` },
          { n: `{He} couldn't bring a house up. {He} brought up a roof tile instead and put it in the old man's hands. The old man held it for a long time without a word.` },
          { stress: 6 } ] },
        { t: `Find an old street plan at the library first.`, stat: { smarts: 4 }, then: [
          { bg: 'library', time: 'day' },
          { n: `The archive had a 2040 ward map in a plastic sleeve. Block 6 was two canals east of where the old man had been searching for thirty years.` },
          { bg: 'divepoint', time: 'evening' },
          { n: `{name} cut the engine over the exact spot. The old man leaned over the side and spoke to the water: "I'm home. Sorry I took so long."` } ] }
      ] },
      { n: `He paid in old coins and a jar of homemade pickled plums, and tipped his hat to the canal on the way back.` },
      { money: 2000 }, { stat: { charm: 2 } }, { stress: -5 }
    ] },

    { id: 'wd_exam', title: 'The Library Certificate', cond: { minWeek: 10, maxWeek: 40 }, script: [
      { bg: 'library', time: 'day' },
      { n: `A poster went up on every pier: FLOATING LIBRARY PRE-FLOOD HISTORY CERTIFICATE. FREE. OPEN TO ALL. NO TALKING DURING THE EXAM. THIS MEANS YOU.` },
      { n: `Daigo signed them both up "for fun," then remembered that he hates exams and went to hide behind the crab traps.` },
      { choice: [
        { t: `Cram all week.`, stat: { smarts: 7 }, then: [
          { n: `{He} read until the words swam: the 2049 evacuation, the Seawall Act, the year the Yamanote Line officially became a reef.` },
          { n: `{He} passed with a score that made the invigilator raise one eyebrow. From her, that was a standing ovation.` },
          { stress: 12 } ] },
        { t: `Walk in and wing it.`, req: { smarts: 70 }, stat: { smarts: 4, charm: 2 }, then: [
          { n: `{He} walked in with one pencil and walked out an hour later with the top mark in the ward.` },
          { n: `Somebody pinned {his} name to the library noticeboard. Somebody else drew a moustache on it. {He} has chosen to take both as compliments.` } ] },
        { t: `Skip it and cover Daigo's shift.`, money: 6000, then: [
          { show: 'daigo', e: 'happy' },
          { c: 'daigo', e: 'happy', t: `You skipped an EXAM to help ME? Chikuwa, write this down. ...He can't write. I'll remember it for him. Forever, man.` },
          { hide: true } ] }
      ] }
    ] },

    { id: 'wd_tourist', title: 'Lost Inlander', cond: { minWeek: 2, maxWeek: 46 }, script: [
      { bg: 'dock', time: 'evening' },
      { n: `A man in a beige raincoat stood at the end of the pier with a wheeled suitcase, staring at the canal as if it had personally insulted the wheels.` },
      { n: `Mr. Hoshino from Maebashi, sixty-one, sales rep for an umbrella company, had missed the last ferry home. He had also never seen the sea.` },
      { n: `"Where are the streets?" he asked {name}, quite calmly. "Where does a person put his suitcase down?"` },
      { choice: [
        { t: `Give him the grand tour.`, stat: { charm: 4 }, money: -1000, then: [
          { n: `They took the long way: the market, the lantern boats, the Ferris wheel turning with its bottom cars in the water.` },
          { n: `By the end Mr. Hoshino was photographing everything, including a bucket. "I'll tell my wife," he said, "and she'll think I made it all up."` } ] },
        { t: `Get him onto the night freight boat.`, stat: { smarts: 3 }, then: [
          { n: `{name} knew a freight captain who'd take a passenger for the price of a can of coffee and someone to listen to his opinions about baseball.` },
          { n: `Mr. Hoshino shook {his} hand for a very long time, and left {him} three umbrellas as a tip. Three. He insisted.` },
          { money: 2000 } ] },
        { t: `Let him sleep on your floor.`, stat: { charm: 2 }, then: [
          { bg: 'room', time: 'night' },
          { n: `Mr. Hoshino slept on the cabin floor in his raincoat and snored like a diesel engine.` },
          { n: `In the morning he folded the futon with military precision and left three thousand yen and a box of rice crackers from Maebashi.` },
          { money: 3000 }, { stress: 5 } ] }
      ] }
    ] },

    { id: 'wd_heatwave', title: 'Heatwave', cond: { season: 'summer', minWeek: 13, maxWeek: 20 }, script: [
      { bg: 'market', time: 'day' },
      { n: `The heat moved in like a landlord. Thirty-nine degrees. The canals went warm as bathwater and the tar on the rooftops went soft underfoot.` },
      { c: 'ume', t: `The ice works in Kiba is running double shifts. Every block that leaves that building melts faster than you'd like. Move.` },
      { choice: [
        { t: `Deliver ice all week.`, stat: { fitness: 3 }, money: 9000, then: [
          { n: `{He} hauled ice to sushi boats, to a clinic, to a sumo stable on the eighteenth floor that wanted sixty blocks and got sixty blocks.` },
          { n: `Each evening {he} finished {his} round by falling into the canal fully dressed. It became something of a local attraction.` },
          { stress: 12 } ] },
        { t: `Join the rope swing at the old lamppost.`, stat: { fitness: 2 }, then: [
          { sfx: 'splash' },
          { n: `Someone had tied a rope swing to a drowned lamppost, and half the ward was queueing for it. {name} did a cannonball that drenched a passing water-bus.` },
          { n: `The water-bus driver honked twice, which everyone agreed meant ten out of ten.` },
          { stress: -20 } ] },
        { t: `Back Daigo's shaved-ice boat scheme.`, stat: { charm: 3 }, then: [
          { show: 'daigo', e: 'happy' },
          { c: 'daigo', e: 'happy', t: `Shaved ice! On a boat! Chikuwa's the mascot! We'll be rich by Thursday!` },
          { n: `They were rich for two hours. Then the generator ate the ice machine and Chikuwa ate the strawberry syrup. They broke exactly even.` },
          { c: 'daigo', e: 'neutral', t: `Look at it this way. We didn't lose money. We gained an experience. And Chikuwa gained about a kilo.` },
          { hide: true },
          { stress: -5 } ] }
      ] }
    ] },

    { id: 'wd_admiral', title: 'The Admiral', cond: { minWeek: 3 }, script: [
      { bg: 'dock', time: 'day' },
      { n: `A notice on the pier: LOST. LARGE ORANGE CAT. ANSWERS TO "ADMIRAL." DOES NOT ANSWER. REWARD.` },
      { n: `That afternoon {name} spotted him: an enormous ginger cat on a drifting plank mid-canal, like a captain determined to go down with his ship.` },
      { choice: [
        { t: `Swim out and get him.`, stat: { fitness: 4 }, then: [
          { sfx: 'splash' },
          { n: `The Admiral did not wish to be rescued. The Admiral wished to be in command. {name} got him ashore at the cost of two scratches and all of {his} dignity.` },
          { stress: 4 } ] },
        { t: `Lure him in with treats.`, stat: { smarts: 3 }, money: -700, then: [
          { n: `One pouch of gourmet cat treats, rattled gently. The Admiral weighed his options, then paddled the plank to shore with one paw.` },
          { n: `Three people saw it happen. Not one of them was believed afterwards.` } ] }
      ] },
      { n: `His owner, a tiny lady of ninety, pressed an envelope on {name} and kissed the Admiral between the ears. He glared at {name} as if this were all {his} fault.` },
      { money: 4000 }, { stat: { charm: 2 } }
    ] },

    { id: 'wd_lottery', title: 'Year-End Bonus', cond: { season: 'winter', minWeek: 33, maxWeek: 40 }, script: [
      { bg: 'dock', time: 'day' },
      { n: `Granny Ume handed out the year-end bonus: one envelope each, sealed with her stamp. Inside {name}'s was a single Seawall Charity Lottery ticket.` },
      { c: 'ume', t: `Cash is for people who don't believe in luck. I believe in luck. I've watched too many strange things float.` },
      { show: 'daigo', e: 'sad' },
      { n: `Daigo scratched his: nothing. Chikuwa ate his. {name} scratched {his} and found three silver fish in a row. Thirty thousand yen.` },
      { c: 'daigo', e: 'surprised', t: `NO WAY. No WAY! Granny! {He} won! Granny, you never said they could actually WIN!` },
      { c: 'ume', t: `...Hm.` },
      { choice: [
        { t: `Split it with Daigo.`, stat: { charm: 4 }, money: 15000, then: [
          { c: 'daigo', e: 'happy', t: `Splitting it? With me? Chikuwa, we're rich! We're medium rich! Tonight we eat the good tuna!` } ] },
        { t: `Put it toward a new engine for Daigo's boat.`, stat: { charm: 6 }, then: [
          { c: 'ume', t: `Hm. That boy's engine coughs worse than I do. ...Fine. I'll match it.` },
          { n: `She said nothing else all day. But the next morning there were steamed buns on every desk, and Granny Ume has never once bought steamed buns.` } ] },
        { t: `Keep it. Rent's due.`, money: 30000, then: [
          { c: 'daigo', e: 'neutral', t: `Fair. Totally fair. Rent is real. ...Chikuwa, stop looking at {him} like that.` } ] }
      ] },
      { hide: true }
    ] },

    { id: 'wd_package', title: 'For Whoever Is Reading This', cond: { minWeek: 8 }, script: [
      { bg: 'dock', time: 'day' },
      { n: `Among the week's parcels was a small box wrapped in oilcloth. The address said only: TO WHOEVER IS READING THIS.` },
      { c: 'ume', t: `It came up in a salvage net off the old Shiba post office. Postmarked 2049. The post office is closed. We are not. Open it.` },
      { n: `Inside, wrapped in three plastic bags, was a letter. The ink had run, but the words still held.` },
      { n: `"If you're reading this, the water came and you're still here. Good. I knew someone would be."` },
      { n: `"Eat breakfast. Be kind to whoever delivers things. Go and look at the sea at night, even if you're angry with it. Love, Somebody."` },
      { choice: [
        { t: `Keep it in your cabin.`, then: [
          { n: `{He} pinned it above the hot plate where {he}'d see it every morning. Forty years ago, a stranger had been right about {him}.` },
          { stress: -15 } ] },
        { t: `Take it to the Floating Library.`, stat: { smarts: 4 }, then: [
          { n: `The archivist logged it, sleeved it and filed it under LETTERS, UNCLAIMED, KIND. There was already a whole drawer of them.` } ] },
        { t: `Write a reply and throw it in the sea.`, stat: { art: 5 }, then: [
          { n: `{He} wrote back: "Got it. Ate breakfast. The sea is very pretty at night. You'd like it here." {He} corked it in a soda bottle and threw it as far as {he} could.` } ] }
      ] }
    ] },

    { id: 'wd_ume_cold', title: 'Granny Ume Has a Cold', cond: { season: 'winter', minWeek: 34, maxWeek: 46 }, script: [
      { bg: 'dock', time: 'day' },
      { n: `Granny Ume came to work with a fever of thirty-nine, a scarf over her mouth, and the face of someone who would rather die than go home.` },
      { c: 'ume', t: `I'm fine. I have never missed a day. I didn't miss a day in '61, and I had a broken arm and a piano.` },
      { show: 'daigo', e: 'sad' },
      { c: 'daigo', e: 'sad', t: `She's swaying, man. Like a buoy. Do something. I can't, she scares me. She scares Chikuwa, and Chikuwa fought a seagull once.` },
      { choice: [
        { t: `Send her home and run dispatch yourself.`, stat: { smarts: 4, charm: 3 }, then: [
          { n: `It took two hours of negotiation and a promise in writing. Then {he} ran the dispatch board for three days and got every parcel out.` },
          { n: `{He} only cried once, briefly, in the shed.` },
          { c: 'ume', t: `...Not bad. Don't let it go to your head. Your handwriting is a crime against the post.` },
          { stress: 10 } ] },
        { t: `Make her some of her own ginger thing.`, stat: { charm: 4 }, then: [
          { n: `{He} found the recipe taped inside a cupboard: mostly ginger, partly lemon, and, alarmingly, a little of something brown. {He} followed it exactly.` },
          { c: 'ume', t: `...Who told you about that.` },
          { n: `She drank every drop and went home. On Monday she was back and shouting, which is how everyone knew she was well again.` },
          { stress: -5 } ] },
        { t: `Do as she says and keep working.`, money: 4000, then: [
          { n: `By Thursday she'd fallen asleep at the dispatch desk with her pen still in her hand.` },
          { n: `{name} put a blanket over her shoulders and quietly took her deliveries as well as {his} own. Neither of them ever mentioned it.` },
          { stress: 8 } ] }
      ] },
      { hide: true }
    ] },

    { id: 'wd_daigo_letter', title: "Daigo's Letter", cond: { minWeek: 12, maxWeek: 42 }, script: [
      { bg: 'room', time: 'evening' },
      { show: 'daigo', e: 'sad' },
      { c: 'daigo', e: 'sad', t: `So. Uh. There's a girl at the fish auction. Hana. She can fillet a tuna faster than anyone alive. It's beautiful, man. Like ballet with knives.` },
      { c: 'daigo', e: 'neutral', t: `I wrote her a letter. Can you look at it? Chikuwa already read it, but he only cares about the part where I mention fish.` },
      { n: `The letter was four pages long. Page one was about the weather. Page two was about Chikuwa. Page three was about the weather again. Page four said "anyway."` },
      { choice: [
        { t: `Help him rewrite it.`, stat: { art: 4, smarts: 2 }, then: [
          { n: `They cut it to one page. Then one paragraph. Then three lines: "I like how you work. I like how you laugh at the seagulls. Takoyaki? Not the fourth boat."` },
          { c: 'daigo', e: 'happy', t: `That's... that's what I meant! That's exactly what I meant the whole time!` } ] },
        { t: `Tell him to go and say it to her face.`, stat: { charm: 5 }, then: [
          { c: 'daigo', e: 'surprised', t: `With my MOUTH? With the words coming out live, in real time?` },
          { c: 'me', t: `You talk to an otter all day long. You'll be fine.` },
          { c: 'daigo', e: 'neutral', t: `...That's true. And he's a much tougher crowd.` } ] }
      ] },
      { n: `Hana said yes. Daigo told the whole ward, twice. Then he told Chikuwa, who for once looked genuinely happy for him.` },
      { hide: true },
      { stress: -8 }
    ] },

    { id: 'wd_hanami', title: 'Cherry Blossom Gridlock', cond: { season: 'spring', minWeek: 2, maxWeek: 6 }, script: [
      { bg: 'market', time: 'day' },
      { n: `The cherry trees on the old Chidorigafuchi bank were in bloom, and every boat in the city had come. The canal was a solid floor of hulls and picnic sheets.` },
      { n: `{name} had forty kilos of mochi rice for a sumo stable on the far side. In every direction, there was no water to be seen.` },
      { choice: [
        { t: `Walk across the boats.`, stat: { fitness: 4, charm: 2 }, then: [
          { n: `{He} crossed the jam on foot, boat to boat, a sack on each shoulder, bowing at every picnic.` },
          { n: `By the far side {he}'d been handed three rice balls and a paper cup of tea, and got a round of applause from a houseboat full of grandfathers.` } ] },
        { t: `Find a back canal.`, stat: { smarts: 4 }, then: [
          { n: `{He} remembered a flooded underpass from Granny's old map and slid in under the city: dripping concrete, glowing moss, {his} engine echoing.` },
          { n: `{He} came out right beside the sumo stable with nine minutes to spare. The wrestlers were deeply impressed. One of them wanted the route.` } ] },
        { t: `Give up and watch the blossoms.`, stat: { art: 3 }, then: [
          { n: `{He} cut the engine and lay back on the rice sacks. Petals drifted down onto the water and kept on coming, like confetti that didn't know how to stop.` },
          { n: `When {he} arrived two hours late, Granny Ume said nothing at all. There was a petal in her hair too.` },
          { stress: -15 } ] }
      ] }
    ] },

    { id: 'wd_leak', title: 'Rainy Season Leak', cond: { minWeek: 9, maxWeek: 12 }, script: [
      { bg: 'room', time: 'night' },
      { fx: 'rain' },
      { n: `The rainy season arrived on schedule, and so did the leak in the cabin roof. Then a second leak. By Thursday there were seven, and {name} had run out of pots.` },
      { choice: [
        { t: `Get up on the roof and fix it.`, stat: { fitness: 3, smarts: 2 }, then: [
          { n: `An hour on slick tin in the rain with a tube of sealant and a short prayer. When {he} climbed back inside, it was dry. It was also, finally, quiet.` },
          { stress: 5 } ] },
        { t: `Tune the drips into a song.`, stat: { art: 6 }, then: [
          { n: `{He} moved the pots around until the drips played something close to a melody: plink, plonk, plink-plonk. {He} taped it on a cassette and labelled it JUNE.` },
          { n: `It was, honestly, not bad.` },
          { stress: -5 } ] },
        { t: `Call Daigo.`, stat: { charm: 2 }, then: [
          { show: 'daigo', e: 'happy' },
          { c: 'daigo', e: 'happy', t: `On my way! Bringing a tarp! And Chikuwa! He's not useful, but he hates being left out of things.` },
          { n: `They roped the tarp down in the dark, soaked to the bone, and ate instant noodles under it afterwards while Chikuwa slept in the dry pot.` },
          { hide: true },
          { stress: -10 } ] }
      ] },
      { fx: 'norain' }
    ] },

    { id: 'wd_snow', title: 'First Snow on the Water', cond: { season: 'winter', minWeek: 34, maxWeek: 44 }, script: [
      { bg: 'dock', time: 'day' },
      { bgm: 'tender' },
      { n: `It snowed in the night, the first time in four years. By morning the canals were black glass and every rooftop garden wore a white cap.` },
      { n: `{name} got to the pier early and found Granny Ume already there, sitting on an upturned crate, watching the snow fall into the water and vanish.` },
      { c: 'ume', t: `My husband used to say snow on the sea was the sky practising. Learning to fall without making a sound.` },
      { c: 'ume', t: `He was a courier too. Before the water. Bicycle. Fastest in Shinagawa. ...Well, sit down. You're blocking the view.` },
      { choice: [
        { t: `Sit down beside her.`, stat: { charm: 3 }, then: [
          { n: `They sat without talking until the snow stopped. Then she slapped her knees, stood up, and shouted at {him} for being late, though {he}'d been early.` },
          { n: `Somehow, it felt like a present.` },
          { stress: -10 } ] },
        { t: `Ask what happened to him.`, stat: { charm: 2, smarts: 2 }, then: [
          { c: 'ume', t: `Nothing happened to him. He got old and died in bed with a cup of tea, complaining. Best thing that can happen to anybody.` },
          { c: 'ume', t: `...He'd have liked you. He liked people who asked.` } ] },
        { t: `Fetch her a hot can of coffee.`, stat: { charm: 4 }, money: -200, then: [
          { c: 'ume', t: `...It's the wrong kind.` },
          { n: `She drank all of it, and held the empty can in both hands long after it had gone cold.` } ] }
      ] }
    ] },

    { id: 'wd_moon', title: 'Three Hundred Dumplings', cond: { season: 'autumn', minWeek: 21, maxWeek: 28 }, script: [
      { bg: 'rooftop', time: 'evening' },
      { n: `The retirement home on top of Kiyosumi Tower ordered three hundred moon-viewing dumplings for their autumn party, stacked in pyramids the traditional way.` },
      { n: `The lift was broken. It was thirty-one floors. The dumplings were very, very soft.` },
      { choice: [
        { t: `Carry them up, slowly and perfectly.`, stat: { fitness: 5 }, then: [
          { n: `Thirty-one floors, one step at a time, the tray held level as a spirit gauge. Not a single dumpling rolled.` },
          { n: `The residents applauded. One old gentleman called it "the finest piece of carrying since the Edo period," and he seemed old enough to know.` },
          { stress: 6 } ] },
        { t: `Stay for the party and write a haiku.`, stat: { art: 4, charm: 2 }, then: [
          { bg: 'rooftop', time: 'night' },
          { n: `They made {him} stay. A woman of ninety-four handed {him} a brush. The moon came up huge and orange over the drowned city.` },
          { n: `{He} wrote: "Moon on the water / the street I never walked down / shines up at me too." Nobody said anything. Then a man in a wheelchair quietly started to clap.` },
          { stress: -10 } ] }
      ] },
      { money: 3000 }
    ] }
  ];

  // ------------------------------------------------------------------ RADIO MINAMO
  C.radio = [
    [
      { c: 'kurage', t: `Good evening, Tokyo! Radio Minamo, the only station that's technically a crime. DJ Kurage on the mic. Let's start with the tide report.` },
      { c: 'kurage', t: `High water at eight-forty. Low water at three. Moderate swell off Odaiba, and a strong chance of somebody's laundry blowing into the Sumida again.` },
      { c: 'kurage', t: `Letter from a listener in Kachidoki. His wife believes the big carp under their balcony is their late dog, Pochi, reborn. She feeds it rice crackers.` },
      { c: 'kurage', t: `He wants to know how to tell her it's just a fish. Sir... the carp comes when she calls "Pochi." I'm not getting involved. I'm on Pochi's side.` },
      { c: 'kurage', t: `Here's one for all the Pochis, wherever they are, in whatever shape. Lights low, everybody.` }
    ],
    [
      { c: 'kurage', t: `City news! A floating fruit boat lost its mooring last night. Forty watermelons are now drifting towards Chiba at a steady two knots.` },
      { c: 'kurage', t: `If you see them, they belong to Mr. Ota of the floating market. If you eat them, he says, he will find you. He has a very good memory for melons.` },
      { c: 'kurage', t: `Dedication time. "To the crepe girl on the Nihonbashi boat. From the guy who buys three a day. I don't even like crepes. Please notice me."` },
      { c: 'kurage', t: `Crepe Guy, she's noticed. Everyone's noticed. Your dentist has noticed. Say hello like a person. Here's some courage on four-four time.` }
    ],
    [
      { c: 'kurage', t: `Okay, letter from Shy Shrimp. "I work somewhere with lots of customers, and there's one regular I can't say good morning to first. I just freeze."` },
      { c: 'kurage', t: `"By the time I've thought of what to say, he's already left, and I'm holding a tray and feeling like a lamp that forgot how to turn on."` },
      { c: 'kurage', t: `Shrimp. Listen to me. You don't have to be brave. Just say it like it's the weather. "Good morning." Flat, factual. Nobody's scared of the weather.` },
      { c: 'kurage', t: `I'm told this works. ...I'm told. By reliable sources. Anyway! Here's a song for everyone who rehearses hellos in the mirror.` }
    ],
    [
      { c: 'kurage', t: `Summer's coming, Tokyo, and you know what that means. Lantern Float! Lanterns on the canals, fireworks over the water, lost sandals everywhere.` },
      { c: 'kurage', t: `Buy your lantern paper early. Last year the shops ran out and a man in Tsukishima floated a lit-up takoyaki box. It was beautiful. It also sank.` },
      { c: 'kurage', t: `Tide report: calm seas, warm nights, and the jellyfish are back in the Shiodome basin. Don't touch them. They're my cousins. We're close.` },
      { c: 'kurage', t: `And if there's someone you'd like to walk the canals with on Lantern night... ask them now. Lanterns don't wait. Neither do people, honestly.` }
    ],
    [
      { c: 'kurage', t: `Canal Cup odds are in, sports fans! Favourite this year is the Koto Ward Rowing Club. They've been training at dawn. Loudly. Their neighbours have written in.` },
      { c: 'kurage', t: `Strong outsider: a certain grandmother from a certain courier company, in a certain yellow raincoat. Third place, every year, for thirty years.` },
      { c: 'kurage', t: `She once overtook a hydrofoil with an outboard motor older than my parents. Nobody knows how. Nobody has dared to ask her.` },
      { c: 'kurage', t: `Whoever you're cheering for, bring a towel, bring snacks, and stay out of the splash zone. Unless you like the splash zone. No judgement on this station.` }
    ],
    [
      { c: 'kurage', t: `Gooood evening! Personal news, since you never ask. I burned my fingers today. On a hot tray. Don't ask why a radio DJ was near a hot tray.` },
      { c: 'kurage', t: `A DJ has many secret lives, okay? Maybe I'm a spy. Maybe I'm a baker. Maybe I'm a very small octopus with seven microphones.` },
      { c: 'kurage', t: `Also, there's a stray cat who sits outside my window every morning and stares until I give him half my breakfast. I've named him The Manager.` },
      { c: 'kurage', t: `He doesn't purr. He just nods, like I've passed an inspection. Best review I've had all year. This one's for The Manager.` }
    ],
    [
      { c: 'kurage', t: `Listener letter, Shibaura. "For six years I've been teaching a seagull to say my name. Yesterday it finally spoke. It said my neighbour's name."` },
      { c: 'kurage', t: `"My neighbour has never even fed it. I need to know what I did wrong." Sir, I've read this nine times, and I think the seagull just likes him better.` },
      { c: 'kurage', t: `That's love, though, isn't it? You can't choose who the seagull picks. You just keep putting the bread out and hoping.` },
      { c: 'kurage', t: `Tide report: big spring tides this week. Tie your boats twice. Tie your seagulls never. Here's something to sway to.` }
    ],
    [
      { c: 'kurage', t: `Christmas Eve is coming, and Upper Ginza's put up the big Kurogane tree again. Forty metres of lights. You can see it from every roof in the city.` },
      { c: 'kurage', t: `From down here it looks like somebody left a lamp on in heaven and forgot to pay the bill. Which, to be fair, is extremely Upper Ginza.` },
      { c: 'kurage', t: `Dedication: "To everyone working on Christmas Eve. The ferry crews, the night nurses, the noodle stands. From a delivery company that never closes."` },
      { c: 'kurage', t: `I'm told that letter came on paper that smelled of ginger, written in very aggressive handwriting. Thank you, ma'am. We see you. Merry Christmas, Tokyo.` }
    ],
    [
      { c: 'kurage', t: `Late one tonight. Quiet one. A listener wrote in about the Great Low Tide. She has something she wants to say out there, and she's scared she won't say it.` },
      { c: 'kurage', t: `"What if I get there," she says, "and the water goes down, and everyone's watching, and I just... stand there with my mouth shut. Again."` },
      { c: 'kurage', t: `...Honestly? Same. I talk all night to the whole city, and there's one thing I've never said to one person. My voice only works in here.` },
      { c: 'kurage', t: `But the tide goes out whether we're ready or not. So maybe we practise. Maybe tonight, you say it once to your pillow. I'll be doing the same.` },
      { c: 'kurage', t: `Okay. That's enough honesty for one broadcast! Here's a song with a saxophone in it. Saxophones fix everything.` }
    ],
    [
      { c: 'kurage', t: `Fog advisory! It's so thick out there tonight the fish are using headlights. Water-taxis, please use your horns. Not to be rude. For survival.` },
      { c: 'kurage', t: `Special warning to the gentleman who keeps honking "La Cucaracha" off Tsukiji. We know it's you. We've always known.` },
      { c: 'kurage', t: `A listener asks if fog is just clouds that got tired and came down to rest. I checked with a scientist. She said no. I've decided she's wrong.` },
      { c: 'kurage', t: `So tonight, the clouds are resting on our canals. Be gentle with them. Here's a lullaby for anyone stuck out on the water till morning.` }
    ],
    [
      { c: 'kurage', t: `City news. Survey boats with red flags have been measuring the lower canals this week. Kurogane Corporation says it's routine maintenance.` },
      { c: 'kurage', t: `Maybe it is! But your old DJ has one piece of advice. When men with clipboards measure your home, write down what they measured. And when.` },
      { c: 'kurage', t: `Now, something lighter. The Hamacho bathhouse has reopened, and the owner promises the water will be "mostly not canal." Mostly! A brave word.` },
      { c: 'kurage', t: `This next one goes out to every rooftop, houseboat and half-flooded ninth floor. You live here. That counts for something. Never let them say it doesn't.` }
    ],
    [
      { c: 'kurage', t: `Brrr. Cold snap, Tokyo! The edges of the Sumida froze last night, and someone tried to skate on it. Please do not skate on the canals.` },
      { c: 'kurage', t: `To the skater: we're glad you're okay. We're even gladder there's video. It's going to keep this city warm for weeks.` },
      { c: 'kurage', t: `I spilled cocoa all down my sleeves today. Long sleeves are a commitment. You pick them for warmth and then they betray you at every single meal.` },
      { c: 'kurage', t: `Tide report: calm, cold, very clear. Good night to look at the stars from your roof. Bring a blanket. Bring someone, if you've got someone.` }
    ],
    [
      { c: 'kurage', t: `It's March, Tokyo. The tide tables are out, and you know what that means. The lists have gone up in the bathhouses again.` },
      { c: 'kurage', t: `Every year people write down what they plan to say on the crossing. "I'm sorry, Dad." "Marry me, Kenji." "I did take the last umeboshi, Mother."` },
      { c: 'kurage', t: `I read them all. Every single one. Don't tell anyone. They're the best thing written in this city all year.` },
      { c: 'kurage', t: `So if you've got something saved up, keep it warm a few more weeks. The sea is listening. It's been listening the whole time.` }
    ]
  ];

  // ------------------------------------------------------------------ FESTIVALS ALONE (or with Daigo)
  C.festAlone = {
    lantern: [
      { bg: 'lantern', time: 'night' },
      { bgm: 'festival' },
      { n: `The Lantern Float. Ten thousand paper lanterns on the canals, drifting slowly out towards the sea, each one carrying a wish in marker pen.` },
      { show: 'daigo', e: 'happy' },
      { c: 'daigo', e: 'happy', t: `Nobody to go with? Me neither! I've got Chikuwa, but he eats the lanterns, so he's more of a liability than a date.` },
      { n: `Daigo's lantern said PLEASE LET CHIKUWA STOP STEALING. Chikuwa's lantern, which Daigo had written on his behalf, said MORE FISH.` },
      { c: 'daigo', e: 'neutral', t: `Your turn. What are you writing? I won't look. I'm looking.` },
      { choice: [
        { t: `"A good year."`, stat: { charm: 2 }, then: [
          { c: 'daigo', e: 'neutral', t: `Short and sweet. Granny says the sea likes short ones. Less to carry.` } ] },
        { t: `Draw a picture instead.`, stat: { art: 3 }, then: [
          { n: `{He} drew the city as {he}'d first seen it from the ferry: towers in the water, a traffic light still on red. Daigo went unusually quiet.` },
          { c: 'daigo', e: 'happy', t: `...That's really good, man. That's it exactly. That's the city.` } ] },
        { t: `"Someone to walk the crossing with."`, then: [
          { c: 'daigo', e: 'surprised', t: `Ooooh. Oh! Big wish! Okay, I'm officially invested. Chikuwa's invested. We're a whole committee now.` } ] }
      ] },
      { n: `They set the lanterns on the water and watched them turn slowly in the current, then join the long, glowing river heading for the bay.` },
      { fx: 'flash' },
      { n: `The first firework went up over Tsukishima with a sound like a door slamming in the sky, and opened gold above the water, twice: once up there, once below.` },
      { fx: 'sparkle' },
      { c: 'daigo', e: 'happy', t: `Next year you'll be here with somebody. I can feel it. Chikuwa can feel it. ...Or he's cold. It's one of those.` },
      { hide: true },
      { stress: -15 }
    ],
    race: [
      { bg: 'dock', time: 'day' },
      { bgm: 'festival' },
      { n: `Canal Cup day. Every bridge was packed. Boats of every shape crowded the old Tsukishima start line, revving and splashing and insulting each other.` },
      { n: `Granny Ume had entered, as she had for thirty years: yellow raincoat, the oldest Otter Express workboat, and a face like a closed door.` },
      { show: 'daigo', e: 'happy' },
      { c: 'daigo', e: 'happy', t: `Thirty years! Third place, every single year! This is her year, man. I put five hundred yen on her. That's my entire savings.` },
      { choice: [
        { t: `Cheer louder than anyone.`, stat: { charm: 3 }, then: [
          { n: `{name} yelled until {his} voice cracked. On the last bend, Granny Ume glanced up at the bridge, straight at {him}, and somehow went faster.` } ] },
        { t: `Help tune her engine before the start.`, stat: { smarts: 3 }, then: [
          { c: 'ume', t: `Touch that carburettor and you're fired. ...Hm. Fine. Tighten that. Not that one. THAT one. Good. Now get off my boat.` } ] }
      ] },
      { sfx: 'fanfare' },
      { n: `She came in third. Of course she did. The crowd roared anyway, the way you'd roar for a sunrise that turned up on time.` },
      { c: 'ume', t: `Third. A good number. Second makes you greedy and first makes you lonely.` },
      { c: 'daigo', e: 'surprised', t: `I bet on her to come THIRD, man! I'm rich! I'm five hundred yen richer! Chikuwa, we're eating out tonight!` },
      { hide: true },
      { stress: -10 }
    ],
    christmas: [
      { bg: 'ginza', time: 'night' },
      { bgm: 'night' },
      { n: `Christmas Eve in Upper Ginza. The sky terraces glittered, and the great Kurogane tree burned forty metres high, gold against the dark.` },
      { n: `Couples drifted arm in arm under the lights, talking in the low voices people use in museums. {name} bought a cup of hot cider that cost a week of noodles.` },
      { n: `{He} found a bench by the glass rail. Far below, the lower canals glittered too: mismatched bulbs, noodle steam, a houseboat with a tree made of fishing floats.` },
      { sfx: 'phone' },
      { show: 'daigo', e: 'surprised' },
      { c: 'daigo', e: 'surprised', t: `Where ARE you? Granny's doing oden on the pier. She says she isn't, but there's a pot and it's huge and she's yelling at it. Get down here!` },
      { choice: [
        { t: `On my way.`, stat: { charm: 2 }, then: [
          { bg: 'dock', time: 'night' },
          { n: `The pier smelled of dashi and diesel. Chikuwa wore a tiny red hat and the expression of an otter who had not agreed to wear it.` },
          { c: 'ume', t: `You're late. Sit. Eat. ...Merry Christmas, or whatever it is you young people say.` },
          { stress: -15 } ] },
        { t: `Stay up here a little longer.`, stat: { art: 3 }, then: [
          { n: `{He} stayed until the cider went cold, watching both cities shine, the rich one and the real one. Then {he} went down anyway.` },
          { n: `The oden was still warm. Somebody had saved {him} a bowl, with an extra egg in it.` },
          { stress: -10 } ] }
      ] },
      { hide: true }
    ],
    newyear: [
      { bg: 'shrine', time: 'day' },
      { bgm: 'tender' },
      { n: `New Year's morning. Half the ward came by boat to the Sunken Shrine, where the torii stood knee-deep in the sea and the old steps climbed out of the water.` },
      { show: 'daigo', e: 'happy' },
      { c: 'daigo', e: 'happy', t: `First sunrise of 2090, man! Make a wish, draw a fortune. Chikuwa drew one already. Then he ate it. So the fortune's inside him now.` },
      { n: `Two bows, two claps, one wish. Then the fortune box, rattling with folded paper.` },
      { choice: [
        { t: `Draw from the left.`, stat: { charm: 2 }, then: [
          { n: `GREAT BLESSING. "Your waiting will be rewarded. What you are looking for is closer than the far shore."` },
          { c: 'daigo', e: 'surprised', t: `Great blessing! On your first try! I've drawn seven this year and they all say "be careful with fish."` } ] },
        { t: `Draw from the right.`, stat: { smarts: 2 }, then: [
          { n: `SMALL BLESSING. "Study. Persist. Do not lend money to friends with otters."` },
          { c: 'daigo', e: 'surprised', t: `It does NOT say that.` },
          { c: 'me', t: `It says it right here.` } ] },
        { t: `Draw from the middle.`, then: [
          { n: `CURSE. Daigo snatched it and tied it to the branch with the others, very seriously.` },
          { c: 'daigo', e: 'neutral', t: `That's the rule. Bad luck stays at the shrine. You walk away clean. Granny taught me that. She's tied, like, four hundred.` },
          { stress: -5 } ] }
      ] },
      { n: `The sun came up out of the sea, round and red, and laid a road of light across the water straight through the torii.` },
      { sfx: 'chime' },
      { n: `Somewhere behind them, a small bell rang once. When {name} turned, the steps were empty.` },
      { hide: true },
      { stress: -10 }
    ],
    valentine: [
      { bg: 'room', time: 'evening' },
      { bgm: 'town' },
      { n: `February the fourteenth. {name} told {himself} {he} wasn't waiting for a knock at the door. {He} had also tidied the cabin twice for no particular reason.` },
      { sfx: 'door' },
      { n: `It was Granny Ume. She handed {him} a box wrapped in Otter Express delivery paper, turned around, and left without a word.` },
      { n: `Inside: rice crackers, and a note. OBLIGATION. DON'T GET IDEAS. -UME. Underneath, smaller: EAT SOMETHING.` },
      { sfx: 'door' },
      { show: 'daigo', e: 'happy' },
      { c: 'daigo', e: 'happy', t: `Happy Valentine's! I got a box from my mom, and Chikuwa got a whole mackerel from the fish lady. Even Chikuwa! He's a heartbreaker.` },
      { c: 'daigo', e: 'neutral', t: `Here. Half of my mom's. The ones with almonds. Don't tell her I shared, she'll think I'm sick.` },
      { choice: [
        { t: `Share Granny's rice crackers back.`, stat: { charm: 2 }, then: [
          { n: `They sat on the roof, eating chocolate and rice crackers in turns and watching the boat lights come on along the canal.` },
          { c: 'daigo', e: 'happy', t: `Best Valentine's I've ever had. Which is really sad for both of us. Cheers.` } ] },
        { t: `"Thanks, Daigo. Really."`, then: [
          { c: 'daigo', e: 'sad', t: `Don't get soppy on me. ...Okay. A little soppy. One second of soppy. ...Done. Eat your almonds.` } ] }
      ] },
      { hide: true },
      { stress: -10 }
    ]
  };

  // ------------------------------------------------------------------ THE GREAT LOW TIDE (W48 opening)
  C.lowTide = [
    { bg: 'dock', time: 'evening' },
    { bgm: 'tender' },
    { n: `The last week of March. For the first time all year, Granny Ume closed Otter Express and hung a sign on the pier: GONE TO SEE THE STREET.` },
    { n: `By sunset every boat in Tokyo was heading the same way: water-taxis, houseboats, a bathtub with an outboard, the Floating Library under tow, portholes lit.` },
    { n: `They came to rest in a great slow ring of hulls among the old Shibuya towers, and waited. Every rooftop nearby was lined with legs dangling over the edge.` },
    { bg: 'crossing', time: 'night' },
    { n: `Nobody shouted. Somewhere among the boats a radio played Radio Minamo, very low, and for once DJ Kurage wasn't saying anything at all.` },
    { n: `Around ten the moon cleared the seawall. And the sea began, very gently, to leave.` },
    { n: `It went the way a crowd leaves a station: a little at a time, and then all at once. Water ran off the shoulders of the towers in long silver threads.` },
    { n: `A street sign came up into the air, dripping. Then the top of a traffic light. Then the whole light, still on red after forty years, full of tiny crabs.` },
    { n: `And then the stripes. White on black, streaked with weed, shining. The old crossing came up out of the sea one line at a time, and the whole city breathed in.` },
    { n: `The air filled with the smell of wet stone and old tarmac: a street smell. Nobody under forty had ever smelled it anywhere else.` },
    { fx: 'sparkle' },
    { n: `On a roof nearby, an old woman began to cry, very quietly. Her husband put his jacket round her and pointed.` },
    { n: `"There," he said. "That's the corner where I waited for you."` },
    { n: `Someone started to clap, then stopped, embarrassed. Then everyone was clapping, and the sound came back off the wet towers like rain.` },
    { sfx: 'chime' },
    { n: `People began to step down from their boats. Shoes splashed into puddles full of moon. Children ran the stripes with their arms out. Couples stood very still.` },
    { n: `Granny Ume walked to the corner by the old station steps, took off her yellow raincoat, and stood with her eyes shut, saying something only the sea could hear.` },
    { show: 'daigo', e: 'neutral' },
    { c: 'daigo', e: 'neutral', t: `Forty years she's done that. Every Low Tide since the water came. I asked her once what she says. She told me to mind my own business. Which, fair.` },
    { c: 'daigo', e: 'happy', t: `Go on, {name}. You didn't come all this way to watch from a boat. Chikuwa and I will hold the rope. Well. Mostly Chikuwa.` },
    { hide: true },
    { n: `A year ago {he} had come in on the dawn ferry, looked down at a traffic light under the water, and asked if they should stop.` },
    { n: `Now {he} stepped off the boat onto the first white stripe. It was cold and solid under {his} feet: a real street, in the middle of the sea, holding its breath.` },
    { n: `Somewhere out on the crossing, someone was waiting for {him}.` }
  ];

  // ------------------------------------------------------------------ SOLO ENDING
  C.soloEnd = [
    { bg: 'crossing', time: 'night' },
    { bgm: 'tender' },
    { n: `{He} walked the stripes alone for a while. Here and there people stood in pairs, close and quiet, saying their one thing. {He} didn't mind. Not much.` },
    { show: 'daigo', e: 'happy' },
    { c: 'daigo', e: 'happy', t: `Hey! Mind if we join you? Chikuwa wants to walk on a road. He's never walked on a road in his life. He's very excited. Look at him.` },
    { n: `Chikuwa, out of his vest for once, was trotting from puddle to puddle and sitting down in each one, as if he'd personally invented water.` },
    { c: 'daigo', e: 'neutral', t: `So. Nobody this year, huh?` },
    { c: 'me', t: `Nobody this year.` },
    { c: 'daigo', e: 'neutral', t: `Can I say something? You spent the whole year showing up. For Granny. For strangers with old maps. For me and my terrible ideas. That counts, man.` },
    { c: 'daigo', t: `Most people come out here to say one big thing to one person. You've been saying small things to everybody, all year. I bet the sea heard those too.` },
    { c: 'me', t: `When did you get wise?` },
    { c: 'daigo', e: 'happy', t: `I've always been wise! Chikuwa just takes the credit.` },
    { bgm: 'ending' },
    { n: `At the centre of the crossing they stopped. Daigo cupped his hands round his mouth and faced the dark water.` },
    { c: 'daigo', e: 'happy', t: `CHIKUWA IS A GOOD OTTER! AND THE FOURTH BOAT'S TAKOYAKI IS A CRIME AGAINST THE SEA!` },
    { c: 'daigo', e: 'neutral', t: `Your turn. Make it count. Or don't. The sea's not picky.` },
    { c: 'me', t: `I'M STAYING ANOTHER YEAR!` },
    { n: `The words went out over the water. The wet towers gave them back, softer, and then the sea took them and kept them.` },
    { c: 'ume', t: `GOOD. SHIFT STARTS AT SIX-THIRTY.` },
    { n: `Granny Ume, it turned out, had excellent hearing. Daigo laughed so hard he sat down in a puddle. Chikuwa sat down in it with him, to be supportive.` },
    { n: `Slowly, the sea began to come home, filling the stripes one by one. {name} watched it and found {he} wasn't sad at all. There would be another spring.` },
    { hide: true }
  ];

  // ------------------------------------------------------------------ RIPPLE TEMPLATES ({girl})
  C.ripple = {
    warn: [
      `{girl} hasn't heard from you in weeks. Somewhere across the canals, a small hurt is starting to build.`,
      `A ripple has appeared beside {girl}'s name. She's beginning to wonder if you've forgotten her.`,
      `{girl} keeps opening her flip phone, then closing it again. It's been a long time since you called.`
    ],
    break: [
      `{girl}'s ripple has broken. She's been telling people you can't be counted on, and in a city this small, people listen.`,
      `{girl} has stopped waiting for you. The hurt has spread along the canals, and everyone seems a little cooler towards you now.`
    ]
  };

  // ------------------------------------------------------------------ STRESS EVENTS
  C.sick = [
    { bg: 'room', time: 'day' },
    { bgm: 'sad' },
    { n: `{name} woke with a head full of wet sand and a throat like a rusty hinge. When {he} tried to stand, the cabin tilted like a deck in a swell.` },
    { n: `Too many shifts, too little sleep. The city had been quietly running a tab, and today it came to collect.` },
    { sfx: 'door' },
    { c: 'ume', t: `You look like a boiled squid. Lie down. No, don't talk. Drink this.` },
    { n: `It was the ginger thing. It tasted of fire and lemons and something brown, and went down like a lit match. {He} felt it in {his} ears.` },
    { c: 'ume', t: `Daigo's covering your shifts. He'll complain. Let him. It's good for his lungs.` },
    { c: 'ume', t: `You young ones think tired is something you can outrun. It isn't. It's a tide. It always comes in. Rest, or it'll drown you.` },
    { show: 'daigo', e: 'sad' },
    { c: 'daigo', e: 'sad', t: `Brought you soup. And Chikuwa. He's a medical otter now. He lies on your feet. That's the whole treatment.` },
    { hide: true },
    { n: `{He} slept through most of the week. On Saturday the fever had gone, Chikuwa was snoring on {his} feet, and a note on the hot plate said: EAT. -U` },
    { stress: -40 }
  ];

  C.exhausted = [
    { bg: 'dock', time: 'evening' },
    { bgm: 'sad' },
    { n: `Somewhere between the eleventh delivery and the twelfth, {name} sat down on a crate of oranges to rest {his} eyes for one second.` },
    { n: `{He} woke four hours later, adrift. The boat had slipped its rope, and {he} was floating gently past the Haneda breakwater, still holding {his} clipboard.` },
    { sfx: 'phone' },
    { show: 'daigo', e: 'surprised' },
    { c: 'daigo', e: 'surprised', t: `Where ARE you? Granny's got the harbour patrol out! ...The breakwater? Dude. Stay there. Don't move. Don't do anything. I'm coming.` },
    { n: `Daigo towed {him} home in the dark, telling Chikuwa the whole way about people who don't know when to stop.` },
    { c: 'daigo', e: 'sad', t: `Seriously, man. You're running on fumes. Take it easy this week. The city's not going anywhere. It literally can't. It's sunk.` },
    { hide: true },
    { n: `The fuel and the lost crate of oranges came out of {his} pay. Granny Ume said nothing, which was worse.` },
    { money: -3000 },
    { stress: -20 }
  ];

  // ------------------------------------------------------------------ SALVAGE DIVES ({item})
  C.dive = {
    find: {
      c: [
        `Your glove closes on something hard in the silt. You kick for the light and open your hand on deck: {item}. Not much, but it's yours now.`,
        `Wedged in a drowned vending machine, half-hidden by weed: {item}. You pocket it before a curious sea bream can claim it.`,
        `Under a fallen shop sign, among the sea snails, something glints. {item}. The city keeps a lot of small things in its pockets.`
      ],
      r: [
        `Behind a counter crusted with coral, a tin box has held its shape for forty years. Inside: {item}. Your heart thumps in your ears.`,
        `A school of silver fish parts like a curtain, and there it is on the old pavement, as if someone just set it down. {item}. A rare find.`,
        `You almost swim past the drowned post box. Then you check, on a whim. Tucked inside, dry in a plastic bag: {item}.`
      ],
      l: [
        `At the very bottom, where the light goes green and old, a shape lies in the mud that makes your breath catch. {item}. A legend, in your hands.`,
        `The sun breaks through overhead and a single beam goes straight down to it like a pointing finger: {item}. The sea gave this up on purpose.`,
        `Inside a drowned apartment, on a table still laid for dinner, sits {item}. You bow once to whoever lived here before you take it.`
      ]
    },
    nothing: [
      `You search until your air runs low. Mud, weed, a curious crab. Nothing worth bringing up today.`,
      `A whole hour of sifting silt, and all you find is a deeply offended octopus. You leave it in peace.`,
      `The current's strong and the water's cloudy. You surface empty-handed, but the sun on your face feels good.`,
      `Nothing. The Sunken Street keeps its secrets this time. There's always next weekend.`
    ],
    flavor: [
      `Below the boat, the old street runs off into the blue: lampposts, a bus stop, a vending machine wearing a coat of barnacles.`,
      `A traffic light sways gently in the current, still on red. A pair of clownfish have moved into the amber one.`,
      `You swim past a shop window. Mannequins in forty-year-old fashion stand inside, wearing green weed like scarves.`,
      `Light comes down in long wavering bars. A shoal of sardines turns all at once, like a single silver thought.`,
      `A drowned bicycle leans on a lamppost exactly where someone parked it, the morning the water came.`,
      `A street sign points the way to a station nobody has caught a train from in forty years. You follow it anyway, for a while.`,
      `Your bubbles rise past the third-floor windows of an office. Inside, a crab watches you from a swivel chair.`
    ]
  };

  // ------------------------------------------------------------------ NEW GAME PLUS (second run onward)
  C.newGamePlus = [
    { bg: 'divepoint', time: 'evening' },
    { bgm: 'tender' },
    { n: `April, 2089. The night ferry from Takasaki. One engine, salt in {his} hair, the sky going from ink to peach.` },
    { n: `{name} woke on the deck bench with the strangest feeling that {he} had done all this before. That {he} already knew what came next.` },
    { n: `The towers wading out of the water. The laundry. The green roofs. And below the hull, through the clear water, the traffic light.` },
    { n: `It was on green.` },
    { c: 'me', t: `...Wasn't it red?` },
    { sfx: 'chime' },
    { n: `A small bell rang behind {him}. At the stern rail stood a woman in white with long silver hair and a red ribbon, watching the city rise out of the mist.` },
    { n: `She looked at {him} the way you'd look at an old friend off a long trip, and smiled. "Welcome back," she said. "The tide remembers you."` },
    { n: `A gull crossed between them. When it had passed, so had she. The old man by the rail swore that nobody had been standing there at all.` },
    { n: `Far off, on a hill above the water, the red torii of a shrine caught the first light of the sun.` }
  ];

  // ------------------------------------------------------------------ MIZUHA HINT (first run, shrine at night)
  C.mizuhaHint = [
    { bg: 'shrine', time: 'night' },
    { bgm: 'night' },
    { n: `The Sunken Shrine at night was perfectly still. The torii stood in black water with the moon caught between its posts like a coin in a slot.` },
    { sfx: 'chime' },
    { n: `A bell. Small and clear, like the bell on a cat's collar. Or on a wrist.` },
    { n: `Someone was standing beneath the torii: a woman in white, hair the colour of moonlight down to her waist, a red ribbon tied in it.` },
    { n: `She stood where the water should have come up to her waist. It barely touched her ankles.` },
    { n: `She turned her head, and {name} had the dizzy certainty that she had been waiting for {him}, specifically, for a very long time.` },
    { n: `"Not yet," she said, so softly it might have been the waves. "Not this time. But I'll remember you."` },
    { n: `A gust swept up the steps, full of wet leaves. {He} blinked. The torii stood alone, and slow rings were spreading across the water from where she had been.` },
    { flag: 'saw_mizuha_hint' }
  ];

  // ------------------------------------------------------------------ WEEKLY SUMMARY FLAVOR (by weekday activity)
  C.weekdayFlavor = {
    deliver: [
      `Hauled forty kilos of rice up thirty floors to a rooftop wedding. The bride's father tipped in persimmons.`,
      `Ferried a grand piano across Koto while Granny Ume shouted directions from a second boat.`,
      `Delivered a live lobster, a set of dentures and a love letter. Not to the same address. Probably.`,
      `Chikuwa rode your bow all week like a figurehead. Tips went up thirty percent.`,
      `Fog rolled in on Thursday. You made your rounds by the sound of the temple bells alone.`,
      `Took a crate of seedlings to a rooftop farm in Shinagawa. The farmer named a tomato plant after you.`
    ],
    study: [
      `Read three histories of the flood at the Floating Library and dreamed about seawalls all week.`,
      `Spent the week in the library's star room, copying constellations onto graph paper.`,
      `Learned to read a 2040 tide table. It's mostly numbers, plus some very angry notes in the margins.`,
      `A library volunteer taught you to mend book spines with rice glue. Your fingers are still sticky.`,
      `Read a pre-flood guidebook to Tokyo. Half the places it recommends are now reefs.`,
      `Fell asleep on an encyclopaedia on Tuesday. Woke up with BAROMETER printed backwards on your cheek.`
    ],
    swim: [
      `Swam laps around the drowned Ginza clock tower until you could do it on one breath.`,
      `Practised free-diving at the Sunken Street. Held your breath for two minutes. A fish looked impressed.`,
      `Trained against the current in the Sumida channel. Your legs have filed a formal complaint.`,
      `Raced a water-bus from Kachidoki to Tsukishima. You lost, but the passengers cheered.`,
      `Learned the old divers' hand signals: okay, up, look, and one that means "this fish is staring at me."`,
      `Swam under the half-sunk Ferris wheel and back. Your lungs burned. You felt fantastic.`
    ],
    ginza: [
      `Tried on a jacket in Upper Ginza that cost more than your boat. The shop assistant watched you like a hawk.`,
      `Got a haircut from a barber who once cut a minister's hair. He said yours has "potential."`,
      `Window-shopped all week and learned the difference between navy and midnight blue. It matters, apparently.`,
      `Got lost on the sky terraces and wandered into a perfume shop that smelled like a rich person's dream.`,
      `Watched the rich drink coffee for an hour and quietly studied how they hold their cups.`,
      `Bought one good shirt instead of three cheap ones. Granny Ume said you looked "less like a wet dog."`
    ],
    create: [
      `Sketched the canals from a rooftop all week. A pigeon sat on your page twice and called it art.`,
      `Busked on the Eitai Bridge with a borrowed guitar. Earned 340 yen and one very sincere compliment.`,
      `Painted an otter on the side of the Otter Express shed. Chikuwa sat in front of it all day, admiring himself.`,
      `Drew portraits of passengers on the water-bus. One grandmother bought hers and framed it in a shell.`,
      `Wrote a song about the traffic light under the water. The chorus is just the word "red." It works.`,
      `Spent the week trying to catch the colour of the canal at dusk. Ran out of purple.`
    ],
    market: [
      `Helped a takoyaki boat at the night market turn a thousand balls. Your wrist is a local legend now.`,
      `Hung around the garages learning engine noises. You can now tell a happy motor from a sad one.`,
      `Haggled a whole evening over a second-hand lantern. Lost. Bought it anyway. Made a friend.`,
      `Played cards on a houseboat with three fishermen and a retired racer. Lost 200 yen, won four stories.`,
      `Learned to say "how much?" in four regional accents. Prices dropped in three of them.`,
      `Watched a hydrofoil race from the market roofs and shouted as if you knew who anyone was.`
    ],
    rest: [
      `Slept until noon every day and listened to the rain on the tin roof. Bliss.`,
      `Spent the week on the roof with a fishing line and caught nothing. It was perfect.`,
      `Cooked one very ambitious curry and ate it for five days. Day three was the best.`,
      `Did nothing at all. The city did enough for both of you.`,
      `Read old manga in the sun, napped, read more manga. Chikuwa visited once and stole a page.`,
      `Watched clouds drift over the towers. One looked like Granny Ume. It looked annoyed.`
    ]
  };

  // ------------------------------------------------------------------ EMPTY LOCATION FLAVOR (weekend, nobody there)
  C.locationFlavor = {
    dock: [
      `The Otter Express pier creaks in the swell. Granny Ume's spare raincoat hangs on its hook, as if it's on duty.`,
      `Boats knock gently against the tyres. Someone left half a rice ball on a bollard, and a gull has noticed.`,
      `Daigo's boat is tied up with a knot he invented. Nobody can untie it, including Daigo.`,
      `The pier is quiet. A water-bus goes by full of people reading newspapers.`
    ],
    market: [
      `Boats packed hull to hull, steam rising from noodle pots, everyone shouting prices. No familiar faces, though.`,
      `You eat takoyaki from the third boat on the left. You do not look at the fourth boat.`,
      `A fruit seller tosses you a mandarin for no reason at all. The market is like that sometimes.`,
      `Lanterns swing over the stalls. A grandmother sells goldfish in plastic bags that glow in the light.`
    ],
    library: [
      `The Floating Library creaks softly at its moorings. Somewhere between the shelves, a page turns.`,
      `Dust drifts in the porthole light. A sign on the desk says BACK IN FIVE MINUTES. It has said so for an hour.`,
      `You browse a shelf of pre-flood travel guides. Every one recommends a street that's now underwater.`,
      `The reading room is empty except for a cat asleep on the dictionaries. You don't disturb it.`
    ],
    divepoint: [
      `The dive boat rocks over clear water. Below, the old street runs off into the blue, empty and patient.`,
      `A traffic light glows faintly under the surface. A small fish swims in and out of the amber.`,
      `No other divers today. Just you, the gulls, and forty years of city underneath.`,
      `Sunlight lies in long bars across the drowned street signs. It's very quiet out here.`
    ],
    garage: [
      `The garage smells of oil and seawater. Half the floor is canal. A radio in the corner plays to nobody.`,
      `Engines hang from chains like sleeping bats. A hydrofoil on a stand drips steadily into the water.`,
      `Someone has painted RACE DAY IS EVERY DAY on the wall in grease. Someone else has crossed out DAY.`,
      `Tools are laid out on the bench with surgical care. You decide not to touch anything.`
    ],
    ginza: [
      `The sky terrace glitters. People up here walk as if they've never once been splashed.`,
      `You lean close to a shop window, and a security guard clears his throat. You lean away.`,
      `From the glass rail, the lower canals look like a map someone spilled tea on. You can see your roof.`,
      `A string quartet plays in an empty plaza. Upper Ginza can afford background music for nobody.`
    ],
    cafe: [
      `The houseboat cafe rocks gently. The smell of fresh melon bread could pull a man off a passing ferry.`,
      `A jellyfish lamp glows in the window. The cafe is quiet, cups drying on the rack.`,
      `A cat sleeps on the warm hatch above the oven, as though it pays rent.`,
      `You order a coffee and sit by the porthole, watching the canal go by at walking pace.`
    ],
    radio: [
      `The tower roof is all aerials and pigeons. The booth door is locked. Of course it is.`,
      `Cables snake across the roof like vines. From up here the city's lights look like a radio dial.`,
      `A hand-painted sign on the booth says ON AIR - DO NOT KNOCK - REALLY. Nobody's inside right now.`,
      `Wind hums in the aerials. You could swear it's humming last night's closing song.`
    ],
    rooftop: [
      `Laundry snaps on the lines. Tomato plants lean towards the sun. A scarecrow wears an Otter Express cap.`,
      `The rooftop farm smells of earth and salt. Bees work the cucumber flowers without looking up.`,
      `You pull a few weeds out of sheer good manners. Nobody notices. That's fine.`,
      `From the edge you can see three other roof gardens, and on every one somebody is hanging out washing.`
    ],
    shrine: [
      `The torii stands in the water, red against blue. Small waves lap at its posts as if they're praying too.`,
      `You ring the bell and clap twice. The sound goes out over the sea and doesn't come back.`,
      `Fortune papers flutter on the branches like small white birds. Nobody else is here.`,
      `Moss on the steps, salt in the air. A stone fox watches you with mild amusement.`
    ],
    arcade: [
      `Cabinets glow over an inch of water. Every step you take sends neon rippling across the floor.`,
      `The high score on the old shoot-'em-up has stood since 2048. The initials are UME. Surely not.`,
      `The crane game is full of plush fish. You lose three hundred yen to a pufferfish and regret nothing.`,
      `A rhythm game plays its demo to an empty room, dancing perfectly for no one.`
    ]
  };

  window.GAME_DATA.common = C;
})();
