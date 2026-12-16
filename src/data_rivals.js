/* Minamo Heartbeat - rivalry scenes: two girls the player is close to collide. */
window.GAME_DATA = window.GAME_DATA || { girls: {} };
window.GAME_DATA.rivals = [

  // ===================== NAGI x KAEDE
  { id: 'rv_nagi_kaede_1', pair: ['nagi', 'kaede'], minAff: 30, where: 'market', script: [
    { n: "At the takoyaki boat, Nagi and Kaede are arguing over the last outboard motor on the scrap raft. Both have a hand on it." },
    { c: 'nagi', e: 'angry', t: "Parcel! Tell her. I saw it first. I saw it from the water. Water-seeing counts double." },
    { c: 'kaede', e: 'neutral', t: "Kid. She wants it to push the Sazae-maru two knots faster. I want it because it's a '61 Tohatsu and nobody's touched one in twenty years." },
    { c: 'nagi', e: 'angry', t: "The Sazae-maru deserves two knots! She's earned them!" },
    { c: 'kaede', e: 'neutral', t: "Your boat would shake itself apart at two extra knots. I've heard that hull. It's held together by your dad's stubbornness and barnacles." },
    { c: 'nagi', e: 'sad', t: "...Don't talk about my dad's hull." },
    { choice: [
      { t: "\"Kaede's right about the hull, Nagi. Let her have it.\"", affs: { kaede: 4, nagi: -3 }, then: [
        { c: 'kaede', e: 'happy', t: "Thank you. Somebody in this city listens to engines." },
        { c: 'nagi', e: 'sad', t: "Fine. Fine! Enjoy your old motor. I'll be underwater. Where things are honest." } ] },
      { t: "\"It's Nagi's. She found it, and that boat matters to her.\"", affs: { nagi: 4, kaede: -3 }, then: [
        { c: 'nagi', e: 'happy', t: "HA! See? Parcel gets it! Sorry, Kaede. Finders keepers, divers weepers. No wait, that's not how it goes." },
        { c: 'kaede', e: 'neutral', t: "Bring it to the garage before you bolt it on. I'm not fishing you out of the canal because you skipped a gasket." } ] },
      { t: "\"Kaede rebuilds it, Nagi uses it, you both owe me takoyaki.\"", affs: { nagi: 1, kaede: 1 }, then: [
        { c: 'kaede', e: 'neutral', t: "...That's annoyingly reasonable, kid." },
        { c: 'nagi', e: 'happy', t: "Eight balls. Each. That's the toll for being right, Parcel." } ] }
    ] }
  ] },
  { id: 'rv_nagi_kaede_2', pair: ['nagi', 'kaede'], minAff: 55, where: 'dock', script: [
    { n: "Evening at the pier. Kaede is tuning the Otter Express boat. Nagi drops onto the planks beside you, dripping." },
    { c: 'nagi', e: 'neutral', t: "So. You and the mechanic, huh. You're at the garage a lot. Like, a LOT a lot." },
    { c: 'kaede', e: 'neutral', t: "I can hear you, Kaizuka. Sound carries over water. You of all people should know that." },
    { c: 'nagi', e: 'blush', t: "I wasn't whispering! I was... speaking at a normal diver volume." },
    { c: 'kaede', e: 'neutral', t: "Relax. Nobody's stealing your Parcel. Kid just has good hands for holding a torch." },
    { c: 'nagi', e: 'angry', t: "MY Parcel? I didn't say MY. Who said my?" },
    { n: "They both look at you. Then they both pretend very hard not to be looking at you." },
    { choice: [
      { t: "Sit down next to Nagi and let your shoulder touch hers.", affs: { nagi: 5, kaede: -3 }, then: [
        { c: 'nagi', e: 'blush', t: "...Oh. Okay. Okay okay okay. This is fine. This is a normal pier situation." },
        { c: 'kaede', e: 'sad', t: "Right. I'll finish this tomorrow. Light's going anyway." } ] },
      { t: "Pick up the spare torch and go hold it for Kaede.", affs: { kaede: 5, nagi: -3 }, then: [
        { c: 'kaede', e: 'blush', t: "Lower. There. ...Thanks, kid." },
        { c: 'nagi', e: 'sad', t: "Ha. Yeah. Good hands. I'll... go check my traps. Bye." } ] },
      { t: "\"I like being at the garage AND the pier. Is that allowed?\"", affs: { nagi: 1, kaede: 1 }, then: [
        { c: 'kaede', e: 'neutral', t: "Allowed. Not forever, maybe. But allowed." },
        { c: 'nagi', e: 'neutral', t: "...Yeah. For now." } ] }
    ] }
  ] },

  // ===================== NAGI x MIO
  { id: 'rv_nagi_mio_1', pair: ['nagi', 'mio'], minAff: 30, where: 'cafe', script: [
    { n: "Nagi bursts into Cafe Kurage still in her wetsuit and orders nine melon breads. Mio's eyes go very wide." },
    { c: 'mio', e: 'surprised', t: "N-nine? Um. That's the whole tray. That's the whole morning. Sorry, I mean, of course, it's just... I was saving two." },
    { c: 'nagi', e: 'happy', t: "Saving them for who? Hey Parcel! Want one? I'm buying the whole tray, so they're mine to share!" },
    { c: 'mio', e: 'sad', t: "...For {name}. I was saving them for {name}. Sorry. That's a weird thing to save." },
    { c: 'nagi', e: 'surprised', t: "Oh. OH. Huh." },
    { choice: [
      { t: "\"Mio already saved me two. I'll take those, thanks, Mio.\"", affs: { mio: 4, nagi: -2 }, then: [
        { c: 'mio', e: 'blush', t: "Okay! Okay. They have extra tentacles. I... added extra tentacles." },
        { c: 'nagi', e: 'neutral', t: "Seven, then. Seven's a fine number. I can do seven. Bubbles up." } ] },
      { t: "\"Nagi dove all morning. Let her have the tray.\"", affs: { nagi: 4, mio: -3 }, then: [
        { c: 'nagi', e: 'happy', t: "Parcel! A true friend of the diving community!" },
        { c: 'mio', e: 'sad', t: "Of course. Sorry. I'll... make more tomorrow. They're better tomorrow anyway." } ] },
      { t: "\"Three each, and Mio sits with us for once.\"", affs: { nagi: 1, mio: 2 }, then: [
        { c: 'mio', e: 'surprised', t: "Sit? With... customers? I'm allowed to... um. Okay. Just for a minute." },
        { c: 'nagi', e: 'happy', t: "Your bread's the best thing in this whole city, by the way. Second best. The sea's first." } ] }
    ] }
  ] },
  { id: 'rv_nagi_mio_2', pair: ['nagi', 'mio'], minAff: 55, where: 'dock', script: [
    { n: "Mio is at the pier with a paper bag, clearly waiting for you. Nagi surfaces right beside her and both of them shriek." },
    { c: 'mio', e: 'surprised', t: "Sorry! Sorry, I didn't see you, you were underwater, that's not your fault, that's where you live." },
    { c: 'nagi', e: 'neutral', t: "Is that for Parcel? You came all the way to the pier with bread. For Parcel." },
    { c: 'mio', e: 'blush', t: "It's... a delivery. To the delivery person. That's normal. That's ironic. Sorry." },
    { c: 'nagi', e: 'sad', t: "Huh. I was gonna ask {him} out on the boat at sunset. Guess there's a queue." },
    { c: 'mio', e: 'sad', t: "I don't want to be a queue. I just wanted to give {him} bread." },
    { choice: [
      { t: "Take the bread from Mio and walk her back to the cafe.", affs: { mio: 5, nagi: -3 }, then: [
        { c: 'mio', e: 'love', t: "You're walking me back? I'll forget the way on purpose." },
        { c: 'nagi', e: 'sad', t: "Sunset's still gonna happen without me. I'll watch it anyway." } ] },
      { t: "\"Sunset on the Sazae-maru sounds good, Nagi.\"", affs: { nagi: 5, mio: -3 }, then: [
        { c: 'nagi', e: 'happy', t: "Yeah? YEAH. Okay. Wear shoes you don't love." },
        { c: 'mio', e: 'sad', t: "That sounds really nice. Have... have a nice time. The bread keeps." } ] },
      { t: "\"Bread on the boat at sunset. All three of us.\"", affs: { nagi: 1, mio: 1 }, then: [
        { c: 'nagi', e: 'neutral', t: "...Fine. But I'm steering. And I'm getting the face end." },
        { c: 'mio', e: 'happy', t: "I've never been on a boat that moves. Mine's tied to a bridge." } ] }
    ] }
  ] },

  // ===================== SHIORI x MIZUHA
  { id: 'rv_shiori_mizuha_1', pair: ['shiori', 'mizuha'], minAff: 30, where: 'library', script: [
    { n: "Mizuha is standing at the old ticket booth. Shiori is holding a library card as if it were evidence." },
    { c: 'shiori', e: 'neutral', t: "Eleven months. Eleven months, Shiranami. 'Tide Tables of the Eastern Wards, 2049.' Volume two." },
    { c: 'mizuha', e: 'neutral', t: "It is a very useful volume. I have been using it. That is what books are for, I was told. By you." },
    { c: 'shiori', e: 'angry', t: "The fine is a fact about the city that I do not already know. Per month. You owe me eleven facts." },
    { c: 'mizuha', e: 'happy', t: "{name}. You know many facts. You carry parcels everywhere. Lend me some." },
    { c: 'shiori', e: 'neutral', t: "The courier may not pay your fines. That is not how the economy of facts works." },
    { choice: [
      { t: "\"Shiori's right. Rules are rules.\"", affs: { shiori: 4, mizuha: -2 }, then: [
        { c: 'shiori', e: 'happy', t: "Thank you. Someone in this city respects the catalogue." },
        { c: 'mizuha', e: 'sad', t: "Very well. Fact one: the Minister dislikes you both now. He told me." } ] },
      { t: "Tell Shiori a fact on Mizuha's behalf.", affs: { mizuha: 4, shiori: -2 }, then: [
        { n: "You tell her the Shibuya tunnel bats still fly the old Yamanote timetable." },
        { c: 'mizuha', e: 'happy', t: "Paid in full. Partially. I will return the book in another eleven months." },
        { c: 'shiori', e: 'neutral', t: "...I did not know that. That is extremely annoying." } ] },
      { t: "\"Mizuha, give her the tide for tonight. That's a fact.\"", affs: { shiori: 1, mizuha: 1 }, then: [
        { c: 'mizuha', e: 'neutral', t: "Fourth step at twenty-one twelve. Write it down." },
        { c: 'shiori', e: 'neutral', t: "One fact received. Ten outstanding. I will send a postcard." } ] }
    ] }
  ] },
  { id: 'rv_shiori_mizuha_2', pair: ['shiori', 'mizuha'], minAff: 55, where: 'rooftop', script: [
    { n: "Night on the rooftop gardens. Shiori has a star chart. Mizuha has a thermos. Both of them were, it turns out, waiting for you." },
    { c: 'shiori', e: 'neutral', t: "I asked {him} to identify Vega. It is a scheduled appointment. It is in my notes." },
    { c: 'mizuha', e: 'neutral', t: "I brought tea for two. I counted carefully. I always count carefully." },
    { c: 'shiori', e: 'blush', t: "Two. Not three." },
    { c: 'mizuha', e: 'sad', t: "I did not know you would be here. I do not know everything. Only the tide." },
    { c: 'shiori', e: 'neutral', t: "Then I will be precise. I would like {him} to stay and look at Vega with me. Specifically me." },
    { c: 'mizuha', e: 'surprised', t: "...Oh. That was very direct for a librarian." },
    { choice: [
      { t: "Sit beside Shiori and find Vega for her.", affs: { shiori: 5, mizuha: -3 }, then: [
        { c: 'shiori', e: 'love', t: "That is Vega. You found it on the first try. I will note that." },
        { c: 'mizuha', e: 'sad', t: "I will drink both teas, then. It is fine. The Minister will be proud of my restraint." } ] },
      { t: "Take the tea from Mizuha and stay by the thermos.", affs: { mizuha: 5, shiori: -3 }, then: [
        { c: 'mizuha', e: 'love', t: "Three sugars. I remembered." },
        { c: 'shiori', e: 'sad', t: "Vega will still be there tomorrow. It has been there for a very long time. It can wait." } ] },
      { t: "\"Vega is easier to find with tea. Shall we all look?\"", affs: { shiori: 1, mizuha: 1 }, then: [
        { c: 'mizuha', e: 'neutral', t: "I will pour three, then. Small ones." },
        { c: 'shiori', e: 'neutral', t: "Acceptable. Vega is in the upper left. Do not point. It is rude to stars." } ] }
    ] }
  ] },

  // ===================== SHIORI x REIKA
  { id: 'rv_shiori_reika_1', pair: ['shiori', 'reika'], minAff: 30, where: 'library', script: [
    { n: "A Kurogane Corporation envelope sits on the library counter. Reika stands beside it in full Upper Ginza armour. Shiori has not opened it." },
    { c: 'reika', e: 'neutral', t: "It is a donation. A generous one. The ferry needs a new hull plate. I have read the survey." },
    { c: 'shiori', e: 'neutral', t: "The library does not accept money. It accepts facts. And, once, an eel." },
    { c: 'reika', e: 'angry', t: "That is absurd. Your floor is held together by paperbacks. Courier, tell her." },
    { c: 'shiori', e: 'neutral', t: "Courier, tell her the library has floated for thirty-nine years without the Kurogane name on it." },
    { choice: [
      { t: "\"Take it, Shiori. The ferry matters more than pride.\"", affs: { reika: 4, shiori: -3 }, then: [
        { c: 'reika', e: 'happy', t: "Thank you. Someone in the lower wards has sense." },
        { c: 'shiori', e: 'sad', t: "My grandmother rowed here with a box of picture books. She did not need a hull plate." } ] },
      { t: "\"The library belongs to the people who use it. Keep it that way.\"", affs: { shiori: 4, reika: -3 }, then: [
        { c: 'shiori', e: 'happy', t: "Precisely. I will note your support in the margin." },
        { c: 'reika', e: 'sad', t: "Fine. Sink with dignity. I will send a lifebuoy. Anonymously." } ] },
      { t: "\"Reika, pay in facts. Tell her something only a Kurogane knows.\"", affs: { shiori: 1, reika: 2 }, then: [
        { c: 'reika', e: 'surprised', t: "...The seawall has a flaw at gate nine. My father does not know I know." },
        { c: 'shiori', e: 'surprised', t: "That is the best late fee I have ever received. The hull plate is accepted." } ] }
    ] }
  ] },
  { id: 'rv_shiori_reika_2', pair: ['shiori', 'reika'], minAff: 55, where: 'market', script: [
    { n: "At the floating market, Reika is pretending to inspect radishes. Shiori is pretending to read. Both are watching you." },
    { c: 'reika', e: 'neutral', t: "Courier. I require an escort to the Lantern Float. You are available. I have checked." },
    { c: 'shiori', e: 'neutral', t: "{He} is not available. {He} is helping me archive the lantern routes. It is a two-person task." },
    { c: 'reika', e: 'angry', t: "Archive lanterns? They float away. That is the entire point of a lantern." },
    { c: 'shiori', e: 'blush', t: "Then someone should write down where they went. That is the entire point of me." },
    { c: 'reika', e: 'sad', t: "...You want {him} there for the same reason I do. Do not pretend it is about lanterns." },
    { c: 'shiori', e: 'surprised', t: "I was not pretending. I was being imprecise on purpose. It is new for me." },
    { choice: [
      { t: "\"I'll escort you, Reika.\"", affs: { reika: 5, shiori: -3 }, then: [
        { c: 'reika', e: 'love', t: "Wear something that is not that jacket. No. Wear the jacket. I have grown used to it." },
        { c: 'shiori', e: 'sad', t: "I will archive them alone, then. It is still a fine task." } ] },
      { t: "\"I'd like to help you write the lanterns down, Shiori.\"", affs: { shiori: 5, reika: -3 }, then: [
        { c: 'shiori', e: 'love', t: "Bring a pencil. Two. I will lend you mine if you forget." },
        { c: 'reika', e: 'sad', t: "Hmph. Enjoy your stationery. I shall be escorted by the wind." } ] },
      { t: "\"Reika, come archive with us. You'll know every boat's owner.\"", affs: { shiori: 1, reika: 1 }, then: [
        { c: 'reika', e: 'surprised', t: "...I do know every boat's owner. My family leases half of them." },
        { c: 'shiori', e: 'neutral', t: "Then you are useful. That is high praise. Bring your own pencil." } ] }
    ] }
  ] },

  // ===================== REIKA x KAEDE
  { id: 'rv_reika_kaede_1', pair: ['reika', 'kaede'], minAff: 30, where: 'market', script: [
    { n: "Reika's private launch is tied up crookedly at the market. Its engine is smoking. Kaede is standing over it, chewing gum, not helping." },
    { c: 'reika', e: 'angry', t: "It is a Kurogane Seawright. It does not break. It was built by the best engineers in the city." },
    { c: 'kaede', e: 'neutral', t: "It was built by people who've never been on a canal. Your intake's clogged with kelp. It's always kelp." },
    { c: 'reika', e: 'neutral', t: "Then fix it. I will pay any price." },
    { c: 'kaede', e: 'angry', t: "Your family's yard offered to buy my garage last spring. Any price. I said no then too." },
    { choice: [
      { t: "\"Kaede, fix it. She's stranded, not her father.\"", affs: { reika: 4, kaede: -2 }, then: [
        { c: 'kaede', e: 'neutral', t: "...Fine. For the boat. Boats didn't do anything wrong." },
        { c: 'reika', e: 'happy', t: "Thank you. I will tell no one you were kind. Your reputation is safe." } ] },
      { t: "\"Kaede doesn't owe the Kuroganes anything.\"", affs: { kaede: 4, reika: -3 }, then: [
        { c: 'kaede', e: 'happy', t: "Thank you, kid. See? Some people get it." },
        { c: 'reika', e: 'sad', t: "I did not ask for my family. I asked for an engine." } ] },
      { t: "Pull the kelp out yourself while they argue.", affs: { reika: 1, kaede: 1 }, then: [
        { n: "It comes out in one slimy rope. The engine coughs and catches." },
        { c: 'kaede', e: 'surprised', t: "Huh. Look at that. The kid can do intakes." },
        { c: 'reika', e: 'happy', t: "You are covered in seaweed. It is... somehow not unbecoming." } ] }
    ] }
  ] },
  { id: 'rv_reika_kaede_2', pair: ['reika', 'kaede'], minAff: 55, where: 'arcade', script: [
    { n: "The Drowned Arcade. Reika, in a borrowed hoodie, is losing at the racing cabinet. Kaede is leaning on the next one, watching you, not the game." },
    { c: 'kaede', e: 'neutral', t: "So the princess comes slumming now. For the arcade, or for the kid?" },
    { c: 'reika', e: 'blush', t: "For the arcade. Obviously. The arcade is a cultural landmark." },
    { c: 'kaede', e: 'neutral', t: "Uh huh. You've lost eleven credits and looked at {him} twelve times." },
    { c: 'reika', e: 'angry', t: "You are counting? That is deranged. ...You are also looking at {him}. Constantly." },
    { c: 'kaede', e: 'blush', t: "I'm a mechanic. I look at things that need looking at." },
    { choice: [
      { t: "Take the controls with Reika and win the race together.", affs: { reika: 5, kaede: -3 }, then: [
        { c: 'reika', e: 'love', t: "First place. We did that. We. A small, accurate word." },
        { c: 'kaede', e: 'sad', t: "Not bad, kid. Hold the corners tighter next time. ...Night." } ] },
      { t: "Challenge Kaede to the next race instead.", affs: { kaede: 5, reika: -3 }, then: [
        { c: 'kaede', e: 'happy', t: "Oh, you're on. Loser buys the gum. You're buying the gum." },
        { c: 'reika', e: 'sad', t: "I shall watch. Watching is a refined activity." } ] },
      { t: "\"Three-player race. Loser carries everyone's bags.\"", affs: { reika: 1, kaede: 1 }, then: [
        { c: 'kaede', e: 'neutral', t: "Rich girl's carrying the bags, then." },
        { c: 'reika', e: 'angry', t: "We will see about that. I have watched eleven credits of your technique." } ] }
    ] }
  ] },

  // ===================== REIKA x MIO
  { id: 'rv_reika_mio_1', pair: ['reika', 'mio'], minAff: 30, where: 'cafe', script: [
    { n: "Reika has walked into Cafe Kurage. Mio has stopped breathing behind the counter." },
    { c: 'reika', e: 'neutral', t: "I am told this is where the courier eats. I would like what {he} eats." },
    { c: 'mio', e: 'surprised', t: "The m-melon bread? It's... it's not very Upper Ginza. The tentacles fall off. Sorry." },
    { c: 'reika', e: 'neutral', t: "Then I will have one with its tentacles intact. Ten thousand yen. Keep the change." },
    { c: 'mio', e: 'sad', t: "It's three hundred. I can't... I can't take ten thousand. That's not what bread costs." },
    { choice: [
      { t: "\"Reika, she means it. Pay the three hundred.\"", affs: { mio: 4, reika: -2 }, then: [
        { c: 'mio', e: 'happy', t: "Thank you. I picked the best one. It only lost one leg." },
        { c: 'reika', e: 'neutral', t: "Three hundred. Absurd. ...It is very good. That is also absurd." } ] },
      { t: "\"Keep it, Mio. Fix the oven door finally.\"", affs: { reika: 3, mio: -2 }, then: [
        { c: 'reika', e: 'happy', t: "Precisely. Investment in the lower wards. Someone understands." },
        { c: 'mio', e: 'sad', t: "...Okay. Thank you. I feel like I sold something. I don't know what." } ] },
      { t: "\"Pay three hundred, and leave the rest in the cat-food tin.\"", affs: { reika: 1, mio: 2 }, then: [
        { c: 'mio', e: 'surprised', t: "Takadanobaba will be able to retire." },
        { c: 'reika', e: 'happy', t: "A charitable trust for canal cats. My father would faint. Excellent." } ] }
    ] }
  ] },
  { id: 'rv_reika_mio_2', pair: ['reika', 'mio'], minAff: 55, where: 'market', script: [
    { n: "Mio is hiding behind the takoyaki boat. Reika is hiding behind a parasol. They spot each other at the same moment." },
    { c: 'reika', e: 'neutral', t: "You are following the courier." },
    { c: 'mio', e: 'blush', t: "I'm not following! I'm... nearby. Repeatedly. You're following {him} too. With a parasol." },
    { c: 'reika', e: 'blush', t: "The parasol is for the sun." },
    { c: 'mio', e: 'neutral', t: "It's cloudy." },
    { c: 'reika', e: 'sad', t: "...You are braver than you look, baker." },
    { c: 'mio', e: 'sad', t: "I'm not. I just really like {him}. Sorry. That came out. It does that." },
    { choice: [
      { t: "Walk over and offer Mio your arm.", affs: { mio: 5, reika: -3 }, then: [
        { c: 'mio', e: 'love', t: "Oh. Oh no. I said it out loud and it worked." },
        { c: 'reika', e: 'sad', t: "Hmph. The sun is rather strong after all." } ] },
      { t: "Duck under Reika's parasol.", affs: { reika: 5, mio: -3 }, then: [
        { c: 'reika', e: 'love', t: "...It is a large parasol. There is room. Do not read into the room." },
        { c: 'mio', e: 'sad', t: "That's okay. I'll... go check on the cats." } ] },
      { t: "\"Takoyaki. My treat. Both of you, out from behind things.\"", affs: { reika: 1, mio: 1 }, then: [
        { c: 'reika', e: 'neutral', t: "I will eat it. With a fork. Do not argue." },
        { c: 'mio', e: 'happy', t: "She can't use a fork on takoyaki. Can she? Sorry. I'll watch." } ] }
    ] }
  ] },

  // ===================== MIO x SHIORI
  { id: 'rv_mio_shiori_1', pair: ['mio', 'shiori'], minAff: 30, where: 'cafe', script: [
    { n: "Shiori is reading at the corner table of Cafe Kurage. She has been there four hours. Mio keeps bringing her free refills and apologising for them." },
    { c: 'shiori', e: 'neutral', t: "Courier. Sit. I am conducting an experiment. How many refills before the baker admits she wants something." },
    { c: 'mio', e: 'surprised', t: "I don't want anything! I want you to be... comfortable. Sorry. It's the seventh refill. I'll stop." },
    { c: 'shiori', e: 'neutral', t: "She wants me to recommend a book. She has wanted this for eleven weeks." },
    { c: 'mio', e: 'blush', t: "...A romance. Something where the shy one says it first. Sorry. Don't look at me." },
    { choice: [
      { t: "\"Shiori, give her the best one you've got.\"", affs: { mio: 3, shiori: 1 }, then: [
        { c: 'shiori', e: 'happy', t: "'The Lighthouse Keeper's Second Letter.' She says it on page ninety. It is worth the wait." },
        { c: 'mio', e: 'love', t: "Ninety pages. I can do ninety pages. I've redone bread forty-one times." } ] },
      { t: "\"Mio, just ask her. You're braver than seven refills.\"", affs: { mio: 2, shiori: 2 }, then: [
        { c: 'mio', e: 'surprised', t: "Shiori-san, please lend me a romance. ...I did it. I asked." },
        { c: 'shiori', e: 'happy', t: "Experiment concluded. Hypothesis confirmed. Your refills were excellent." } ] },
      { t: "\"Romance? I'll recommend one, Mio.\"", affs: { mio: 4, shiori: -3 }, then: [
        { c: 'mio', e: 'blush', t: "You read romances? Oh. That's... that's information." },
        { c: 'shiori', e: 'angry', t: "That book has a factual error on page twelve. I will say no more. I will think it, loudly." } ] }
    ] }
  ] },
  { id: 'rv_mio_shiori_2', pair: ['mio', 'shiori'], minAff: 55, where: 'rooftop', script: [
    { n: "On the rooftop, Shiori and Mio are both holding a folded note. Both notes have your name on the front." },
    { c: 'shiori', e: 'blush', t: "This is a coincidence. A statistically unlikely one. I am noting it." },
    { c: 'mio', e: 'blush', t: "Mine's just... a recipe. For {him}. Sorry. It's not a recipe." },
    { c: 'shiori', e: 'neutral', t: "Mine is a library card. Number four thousand one hundred and thirteen. It is not a library card either." },
    { c: 'mio', e: 'sad', t: "We both wrote {him} a letter. That's... that's a problem, isn't it." },
    { c: 'shiori', e: 'sad', t: "It is not a problem. It is a choice. Choices are not problems. They only feel like them." },
    { choice: [
      { t: "Open Mio's note first.", affs: { mio: 5, shiori: -3 }, then: [
        { c: 'mio', e: 'love', t: "Don't read it out loud. Please. Just... nod if it's okay. ...You nodded." },
        { c: 'shiori', e: 'sad', t: "I will keep mine. In the archive. Under 'unsent'. It is a large drawer." } ] },
      { t: "Open Shiori's note first.", affs: { shiori: 5, mio: -3 }, then: [
        { c: 'shiori', e: 'love', t: "You are holding it the right way up. Good. The ending is on the back." },
        { c: 'mio', e: 'sad', t: "That's okay. I'll keep mine in the oven. It's warm there." } ] },
      { t: "Put both notes in your jacket. \"Later. Alone. Both of them.\"", affs: { mio: 1, shiori: 1 }, then: [
        { c: 'shiori', e: 'neutral', t: "Deferred. Acceptable. Not indefinitely." },
        { c: 'mio', e: 'neutral', t: "Okay. But not too much later. Sorry. I mean it." } ] }
    ] }
  ] },

  // ===================== KAEDE x MIZUHA
  { id: 'rv_kaede_mizuha_1', pair: ['kaede', 'mizuha'], minAff: 30, where: 'divepoint', script: [
    { n: "At the Sunken Street, Kaede is testing a hydrofoil prototype. Mizuha is sitting on a submerged traffic light, watching the water." },
    { c: 'mizuha', e: 'neutral', t: "You should not run it now. The current turns at fourteen twenty. Eleven minutes." },
    { c: 'kaede', e: 'neutral', t: "Lady, I've run this channel a thousand times. Current's fine." },
    { c: 'mizuha', e: 'neutral', t: "It was fine a thousand times. It will not be fine at fourteen twenty. {name}, please tell her. She does not believe in tables." },
    { c: 'kaede', e: 'angry', t: "I believe in engines. Engines don't need a shrine lady's horoscope." },
    { choice: [
      { t: "\"Mizuha's never been wrong about the tide. Wait eleven minutes.\"", affs: { mizuha: 4, kaede: -2 }, then: [
        { n: "At fourteen twenty, the canal twists and slams a drifting crate into the wall where the hydrofoil would have been." },
        { c: 'kaede', e: 'surprised', t: "...Okay. Okay. That's spooky. Thanks, shrine lady." },
        { c: 'mizuha', e: 'happy', t: "You are welcome. The Minister will be insufferable." } ] },
      { t: "\"Kaede knows this channel. Let her run it.\"", affs: { kaede: 4, mizuha: -3 }, then: [
        { n: "Kaede launches. At fourteen twenty the hull bucks hard, but she fights it straight and comes back laughing." },
        { c: 'kaede', e: 'happy', t: "Felt it! Felt it turn! Didn't need a table!" },
        { c: 'mizuha', e: 'sad', t: "She needed luck. Luck is not a table. Please do not tell her that." } ] },
      { t: "\"Run it at fourteen thirty. You both get to be right.\"", affs: { kaede: 1, mizuha: 1 }, then: [
        { c: 'kaede', e: 'neutral', t: "Fine. Ten minutes. Kid's a diplomat." },
        { c: 'mizuha', e: 'neutral', t: "Fourteen thirty is acceptable. I will time it." } ] }
    ] }
  ] },
  { id: 'rv_kaede_mizuha_2', pair: ['kaede', 'mizuha'], minAff: 55, where: 'shrine', script: [
    { n: "Kaede has come up the shrine hill with a toolbox, to fix the bell rope. Mizuha did not ask her to. Both of them look at you as you arrive." },
    { c: 'mizuha', e: 'neutral', t: "The rope has been broken for three years. She fixed it in four minutes. I timed it." },
    { c: 'kaede', e: 'blush', t: "It was a frayed splice. Kid mentioned it. That's all." },
    { c: 'mizuha', e: 'sad', t: "{He} mentioned it to you. {He} has not mentioned you to me. I notice these things. It is my job." },
    { c: 'kaede', e: 'neutral', t: "...You like {him}." },
    { c: 'mizuha', e: 'neutral', t: "I like the tide. I write it down. I have started writing {him} down too. Draw your own conclusions, mechanic." },
    { choice: [
      { t: "Ring the bell with Mizuha.", affs: { mizuha: 5, kaede: -3 }, then: [
        { c: 'mizuha', e: 'love', t: "It has not sounded like that since my mother. Thank you. Both of you. Mostly you." },
        { c: 'kaede', e: 'sad', t: "Good splice. I'll head down. Tide's coming, I hear." } ] },
      { t: "Walk Kaede back down the hill.", affs: { kaede: 5, mizuha: -3 }, then: [
        { c: 'kaede', e: 'love', t: "You didn't have to walk me. ...I'm glad you did." },
        { c: 'mizuha', e: 'sad', t: "The water reaches the fifth step at twenty forty. I will be here. I am always here." } ] },
      { t: "\"Kaede fixed it, Mizuha keeps it. It's both of yours.\"", affs: { kaede: 1, mizuha: 1 }, then: [
        { c: 'kaede', e: 'neutral', t: "Fair. I'll come check the splice in spring." },
        { c: 'mizuha', e: 'neutral', t: "Spring tide, then. I will write it down." } ] }
    ] }
  ] },

  // ===================== NAGI x REIKA
  { id: 'rv_nagi_reika_1', pair: ['nagi', 'reika'], minAff: 30, where: 'market', script: [
    { n: "Reika has bought the entire stock of a salvage stall. Nagi, who sold it to the stall that morning, is furious." },
    { c: 'nagi', e: 'angry', t: "Those are MY finds! I dove for those! You can't just buy a whole morning of somebody's life!" },
    { c: 'reika', e: 'neutral', t: "I can. I did. I paid triple. That is generally considered polite." },
    { c: 'nagi', e: 'angry', t: "Polite? You're gonna put them in a glass case in Ginza where nobody touches them! They're meant to be used!" },
    { c: 'reika', e: 'sad', t: "...I was going to give them to the courier. One a week. Courier, I was going to... never mind." },
    { choice: [
      { t: "\"That's sweet, Reika. I'd like them.\"", affs: { reika: 4, nagi: -3 }, then: [
        { c: 'reika', e: 'blush', t: "One a week. Do not open them early. I will know." },
        { c: 'nagi', e: 'sad', t: "Fine. Great. My bottle caps, gift-wrapped. Bubbles up, I guess." } ] },
      { t: "\"They're Nagi's finds. She should choose who gets them.\"", affs: { nagi: 4, reika: -3 }, then: [
        { c: 'nagi', e: 'happy', t: "Thank you! See? Finders choose!" },
        { c: 'reika', e: 'sad', t: "I paid triple. I will be graceful about it. Briefly." } ] },
      { t: "\"Reika, come diving with Nagi. Find your own.\"", affs: { nagi: 1, reika: 1 }, then: [
        { c: 'reika', e: 'surprised', t: "In the water? With the fish? In public?" },
        { c: 'nagi', e: 'happy', t: "I'll lend you goggles! The pink ones! They make everyone look stupid, it's very fair!" } ] }
    ] }
  ] },
  { id: 'rv_nagi_reika_2', pair: ['nagi', 'reika'], minAff: 55, where: 'dock', script: [
    { n: "At the pier, Reika's launch and Nagi's Sazae-maru are tied side by side. One is gleaming. One is held together by rust and love." },
    { c: 'reika', e: 'neutral', t: "Courier. My boat. Upper Ginza. Dinner at eight. I have already reserved the table, so refusing would be wasteful." },
    { c: 'nagi', e: 'neutral', t: "Parcel. My boat. Night dive. The plankton glows. You've never seen it. You HAVE to see it." },
    { c: 'reika', e: 'angry', t: "It is plankton. It is literally the smallest thing in the sea." },
    { c: 'nagi', e: 'angry', t: "And it's the most beautiful thing in the sea! Unlike a restaurant! Where nothing glows except the bill!" },
    { c: 'reika', e: 'sad', t: "...I would like {him} to choose. Not be pulled. I am tired of pulling." },
    { c: 'nagi', e: 'sad', t: "Yeah. Me too. Choose, Parcel." },
    { choice: [
      { t: "Step onto Reika's launch.", affs: { reika: 5, nagi: -3 }, then: [
        { c: 'reika', e: 'love', t: "Eight o'clock. The window table. I will try not to talk about the seawall." },
        { c: 'nagi', e: 'sad', t: "Have fun. The plankton'll still glow. It doesn't need anybody." } ] },
      { t: "Step onto the Sazae-maru.", affs: { nagi: 5, reika: -3 }, then: [
        { c: 'nagi', e: 'love', t: "Yes! Okay! Hold the rail, she bucks. I've got you." },
        { c: 'reika', e: 'sad', t: "I will cancel the table. It is fine. Upper Ginza is used to disappointment. Mine." } ] },
      { t: "\"Dinner at eight, plankton at ten. Reika, bring a towel.\"", affs: { reika: 1, nagi: 1 }, then: [
        { c: 'reika', e: 'surprised', t: "A towel. To a restaurant. ...I will bring two." },
        { c: 'nagi', e: 'happy', t: "She's coming in the water? Oh, this I gotta see." } ] }
    ] }
  ] },
];
