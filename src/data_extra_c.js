/* Extra talk scenes for Kaede and Mizuha (writer C). Six more per affection tier. */
(function () {
  const G = window.GAME_DATA.girls;

  // ===================================================== KAEDE
  // ---- tier 0: Acquaintance
  G.kaede.talk[0].push(
    [
      { n: "Kaede is lying on a creeper board under a water taxi, only her boots showing." },
      { c: 'kaede', e: 'neutral', t: "Whoever that is, you're blocking my light. Unless you brought coffee. Then you're blocking it nicely." },
      { choice: [
        { t: "No coffee. I can move.", aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: "Honest. Rare. Move left. No, your other left. There. Perfect. You're a lamp now." } ] },
        { t: "I'll go get you one.", aff: 2, then: [
          { c: 'kaede', e: 'happy', t: "Black. From the cart by the bridge, not the Kurogane kiosk. Their coffee tastes like a press release." } ] },
        { t: "Shouldn't someone be watching you work under there?", aff: -1, then: [
          { c: 'kaede', e: 'angry', t: "Kid, I've been under hulls since I was nine. The hull should be worried, not me." } ] }
      ] }
    ],
    [
      { n: "A brass bell hangs over the garage door. Kaede rings it twice as you walk in." },
      { c: 'kaede', e: 'neutral', t: "Grandpa's rule. Two rings for a customer, one ring for a friend, three for the tax man." },
      { c: 'me', t: "So I'm a customer?" },
      { c: 'kaede', e: 'happy', t: "You're a guy with an Otter Express jacket and no boat. You're a customer until proven otherwise." },
      { c: 'kaede', e: 'neutral', t: "...Fine. Courier rates. Ume's people get the family discount. It's a discount of nothing, but it's family." }
    ],
    [
      { n: "Kaede is sorting a coffee tin of bolts by size, by ear. She shakes, listens, drops each one into a different jar." },
      { c: 'kaede', e: 'neutral', t: "Don't look at me like that. M6 rings higher than M8. Everybody knows that." },
      { choice: [
        { t: "Teach me. Shake one.", aff: 2, then: [
          { c: 'kaede', e: 'happy', t: "Ha. Okay. This one? ...M5. Wrong! M6. You've got a tin ear, kid. We'll fix that. Ears are just engines." } ] },
        { t: "You could just read the sizes.", aff: 0, then: [
          { c: 'kaede', e: 'neutral', t: "Could. Half the stamps rusted off in the '72 surge. The sound stayed. Sound's harder to drown." } ] },
        { t: "That's weird.", aff: -1, then: [
          { c: 'kaede', e: 'angry', t: "Yeah? Your face is weird and I'm not making a whole thing of it." } ] }
      ] }
    ],
    [
      { n: "A boy in a school blazer is arguing with Kaede over a tiny electric dinghy." },
      { c: 'kaede', e: 'angry', t: "It's not broken. You put sea water in the cooling loop. It's not a goldfish, it doesn't want a holiday." },
      { n: "The boy pays in coins and paddles off, mortified." },
      { c: 'kaede', e: 'neutral', t: "Upper Ginza kid. Daddy's boat. Every week. I keep fixing it because one day he's gonna learn and it'll be beautiful." },
      { choice: [
        { t: "You're a teacher and you won't admit it.", aff: 2, then: [
          { c: 'kaede', e: 'blush', t: "I'm a mechanic. Teachers get summers off. ...Don't spread that around." } ] },
        { t: "You should charge him double.", aff: 0, then: [
          { c: 'kaede', e: 'neutral', t: "Thought about it. Then I remembered being his age, standing in Grandpa's doorway with a dead outboard and no money." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "You still owe me for the oil change. On the delivery skiff. Ume says it's coming out of your wages." },
      { c: 'me', t: "I never asked for an oil change." },
      { c: 'kaede', e: 'happy', t: "Your skiff asked. Loudly. On the Shinjuku Channel. At six in the morning. Half the canal filed a complaint." },
      { choice: [
        { t: "Fair. I'll pay. Thanks for looking after it.", aff: 2, then: [
          { c: 'kaede', e: 'blush', t: "...It's a good little skiff. Treat her nice. She talks, if you listen." } ] },
        { t: "Can I pay you in melon bread?", aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: "Mio's or the corner shop's? ...Mio's. Three. And one for the skiff. She likes the crumbs in her bilge, apparently." } ] }
      ] }
    ],
    [
      { n: "The radio on Kaede's bench is tuned to the race band. Static, then a voice calling heats on the Gutter Run." },
      { c: 'kaede', e: 'neutral', t: "Don't touch the dial. I'm not listening. It's on for the... ambiance." },
      { choice: [
        { t: "Who's racing tonight?", aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: "Nobody worth listening to. ...The Kurogane team. Shiny hulls. No feel. They corner like a filing cabinet." } ] },
        { t: "Ambiance. Sure.", aff: 2, then: [
          { c: 'kaede', e: 'happy', t: "Watch it, kid. I've got a torque wrench and nothing to lose." } ] },
        { t: "Want me to turn it off?", aff: -1, then: [
          { c: 'kaede', e: 'sad', t: "...No. Leave it." } ] }
      ] }
    ]
  );

  // ---- tier 1: Friend
  G.kaede.talk[1].push(
    [
      { n: "Kaede hands you a thermos lid of something hot without looking up." },
      { c: 'kaede', e: 'neutral', t: "Ginger tea. Ume's recipe. Don't make a face. If you make a face she can sense it from the pier." },
      { choice: [
        { t: "Drink it without complaining.", aff: 2, then: [
          { c: 'kaede', e: 'happy', t: "Look at you. Tough as a rivet. Most people cry a little on the first sip. I did." } ] },
        { t: "This tastes like a battery.", aff: 1, then: [
          { c: 'kaede', e: 'happy', t: "HA. Right? It does! I've been saying that for ten years and nobody backs me up!" } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "Got a question for you, kid, and I want the real answer. What's the scariest delivery you've ever done?" },
      { choice: [
        { t: "A wedding cake across the Ochanomizu rapids.", aff: 2, then: [
          { c: 'kaede', e: 'surprised', t: "The RAPIDS? With a CAKE? Respect. Total respect. Was it intact?" },
          { c: 'me', t: "Mostly. The bride said the lean made it 'artistic'." },
          { c: 'kaede', e: 'happy', t: "That's the spirit of this city right there. Everything's leaning. Call it art." } ] },
        { t: "Honestly? None of them. I'm careful.", aff: 0, then: [
          { c: 'kaede', e: 'neutral', t: "Careful's good. Careful's how you get old. ...Boring though. Get a little less careful before you're thirty." } ] }
      ] }
    ],
    [
      { n: "A strip of photo-booth pictures is tucked into the frame of Kaede's mirror. Two girls in racing jackets, laughing too hard to look at the lens." },
      { c: 'kaede', e: 'neutral', t: "Don't." },
      { choice: [
        { t: "Okay. I won't.", aff: 3, then: [
          { c: 'kaede', e: 'sad', t: "..." },
          { c: 'kaede', e: 'neutral', t: "Thanks. That's Juri. Some other time. Not today. ...Thanks." } ] },
        { t: "Is that Juri?", aff: -1, then: [
          { c: 'kaede', e: 'angry', t: "I said don't, kid. Hand me the fifteen and look at the engine like a normal person." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'happy', t: "Kid! Come here, quick. Put your hand on this." },
      { n: "She presses your palm flat against the hull of a racing boat on the lift. It's humming faintly." },
      { c: 'kaede', e: 'happy', t: "Feel that? Engine's idling at the other end and you can feel it from here. That's a balanced hull. That's poetry." },
      { choice: [
        { t: "I feel it. It's like a heartbeat.", aff: 2, then: [
          { c: 'kaede', e: 'blush', t: "...Yeah. Yeah, exactly. Huh. Most people just say 'cool'. You said the actual thing." } ] },
        { t: "Cool.", aff: 0, then: [
          { c: 'kaede', e: 'neutral', t: "'Cool.' Kid. That's a poem and you gave it a thumbs up." } ] }
      ] }
    ],
    [
      { n: "Kaede is eating cold yakisoba straight from the pan, standing up, at four in the afternoon." },
      { c: 'kaede', e: 'neutral', t: "Breakfast. Don't judge. The Kurogane ferry threw a bearing at six and I've been inside it ever since." },
      { c: 'me', t: "You fixed the Kurogane ferry? I thought you hated them." },
      { c: 'kaede', e: 'neutral', t: "I hate the company. The ferry's got four hundred commuters on it. Bearings don't care whose name is on the side." },
      { c: 'kaede', e: 'happy', t: "Also I charged them triple. Hate's expensive, kid. Somebody's gotta pay for it." }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "Granny Ume says you've been doing the Sumida run on your own now. The bit past the old Skytree pylons." },
      { choice: [
        { t: "Yeah. The currents there are wild.", aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: "Hug the east pylon, not the west. West one's got rebar sticking up at low water. Ate two of my props in one summer." } ] },
        { t: "Were you worried about me?", aff: 2, then: [
          { c: 'kaede', e: 'blush', t: "Worried about the skiff. I just rebuilt her carburettor. You're... incidental." },
          { c: 'kaede', e: 'neutral', t: "...Hug the east pylon. Incidentally." } ] }
      ] }
    ]
  );

  // ---- tier 2: Close
  G.kaede.talk[2].push(
    [
      { n: "Kaede is sitting on the garage roof with her legs over the edge, watching the night ferries." },
      { c: 'kaede', e: 'neutral', t: "Get up here. Ladder's around back. Third rung's a liar, skip it." },
      { n: "From up here, the canals are a wiring diagram of lights." },
      { c: 'kaede', e: 'neutral', t: "When I was a kid I thought the city was a giant engine and the boats were the fuel going round. Still kind of do." },
      { choice: [
        { t: "Then what are you?", aff: 2, then: [
          { c: 'kaede', e: 'neutral', t: "The mechanic, obviously. Somebody's gotta keep it running." },
          { c: 'kaede', e: 'sad', t: "...Or the spare part on the shelf. Depends on the night." } ] },
        { t: "And the courier?", aff: 2, then: [
          { c: 'kaede', e: 'happy', t: "Spark plug. Small. Annoying. Nothing goes without you." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "Kid. Hypothetical. Somebody offers you a lot of money to do a thing you're good at, for people you hate. Yes or no?" },
      { choice: [
        { t: "Depends what the money buys you.", aff: 3, then: [
          { c: 'kaede', e: 'neutral', t: "...Yeah. That's the actual question, isn't it. Not 'is it bad'. 'What does it buy'." },
          { c: 'kaede', e: 'sad', t: "Kurogane wants me to tune their race team. It'd buy the garage a new roof. And it'd buy me never driving again." } ] },
        { t: "No. Never sell out.", aff: 0, then: [
          { c: 'kaede', e: 'neutral', t: "Easy to say when your roof doesn't leak onto a lathe." } ] },
        { t: "Yes. Money's money.", aff: -1, then: [
          { c: 'kaede', e: 'angry', t: "Huh. Didn't think you were that kind of {guy}." } ] }
      ] }
    ],
    [
      { n: "Kaede's hands are wrapped in electrical tape. She's flexing them and wincing." },
      { c: 'kaede', e: 'neutral', t: "Burned 'em on an exhaust manifold. It's nothing. Stop looking at them." },
      { choice: [
        { t: "Let me rewrap them properly.", aff: 3, then: [
          { n: "She holds her hands out without a word. You unwind the tape, clean the burns, wrap them in proper gauze from Ume's kit." },
          { c: 'kaede', e: 'blush', t: "...You're good at that. Gentle. Where'd you learn gentle, kid? Not in this city." } ] },
        { t: "Go see a doctor.", aff: 0, then: [
          { c: 'kaede', e: 'neutral', t: "The clinic boat's in Ikebukuro till Thursday. I'll live. I've been living for twenty-five years, I'm pretty good at it." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'happy', t: "Kid. Big news. The M is back." },
      { n: "She drags you outside. Above the door the sign reads FUJIMURA OTORS, same as always." },
      { c: 'kaede', e: 'happy', t: "Not up THERE. In here." },
      { n: "She opens a crate. Inside, wrapped in a rag, is a rusted metal letter M, barnacles and all." },
      { c: 'kaede', e: 'happy', t: "A diver pulled it out of the canal. Nine years down there. Nagi traded it to me for a carburettor." },
      { choice: [
        { t: "Let's put it back up. Tonight.", aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: "...Nah. Not yet. I'll put it back when I've earned the whole word again." } ] },
        { t: "You're keeping it in a box, aren't you.", aff: 3, then: [
          { c: 'kaede', e: 'blush', t: "How do you DO that? Yeah. Till I've earned it. Don't laugh." } ] }
      ] }
    ],
    [
      { n: "Kaede is reading a crumpled flyer. NEON TIDE: REUNION RUN? in hand-drawn letters." },
      { c: 'kaede', e: 'neutral', t: "Somebody's been sticking these on every pole from here to Ueno. Nobody'll say who." },
      { choice: [
        { t: "Do you want it to be Juri?", aff: 3, then: [
          { c: 'kaede', e: 'sad', t: "..." },
          { c: 'kaede', e: 'neutral', t: "I want it to be anyone except me finding out it's nobody." } ] },
        { t: "Probably just a prank.", aff: -1, then: [
          { c: 'kaede', e: 'neutral', t: "Yeah. Probably. ...Thanks. Really helpful." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "You know what I miss? Driving fast with nowhere to be. Just the hull slapping and the city going past like a film." },
      { c: 'kaede', e: 'neutral', t: "Come on. Get in the jet sled. I'm not racing. I'm... testing a bearing. For a long time. At speed." },
      { n: "Twenty minutes later you're both soaked, breathless, idling under the old Rainbow Bridge pylons." },
      { c: 'kaede', e: 'happy', t: "Bearing's fine. Turns out." },
      { c: 'kaede', e: 'blush', t: "...Thanks for coming, kid. It's better with a passenger. Somebody to scream." }
    ]
  );

  // ---- tier 3: Crush
  G.kaede.talk[3].push(
    [
      { c: 'kaede', e: 'neutral', t: "Hold still. You've got grease on your face. Here. Right... here." },
      { n: "Her thumb lingers on your cheek a second longer than grease requires." },
      { c: 'kaede', e: 'blush', t: "...Got it. All gone. Stop smiling, you'll get it dirty again." },
      { choice: [
        { t: "You've got some on yours too.", aff: 3, then: [
          { n: "You wipe the smudge from her jaw. She goes completely still, like an engine between strokes." },
          { c: 'kaede', e: 'blush', t: "...Okay. Okay. We're even. Nobody tell Ume. She'll start planning things." } ] },
        { t: "Thanks.", aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: "Yeah. ...Yeah. Don't mention it. Seriously, don't." } ] }
      ] }
    ],
    [
      { n: "Kaede is staring at her phone. She has typed and deleted the same message three times." },
      { c: 'kaede', e: 'neutral', t: "Hypothetically. If someone wanted to ask someone to the Canal Cup. As a passenger. Professional. How would they say it?" },
      { choice: [
        { t: "They'd just say it. The someone would say yes.", aff: 3, then: [
          { c: 'kaede', e: 'blush', t: "...Would they?" },
          { c: 'kaede', e: 'blush', t: "Kid. Canal Cup. Passenger seat. ...You're saying yes. I heard it. Too late to take it back." } ] },
        { t: "Bring a nice gift first.", aff: 0, then: [
          { c: 'kaede', e: 'neutral', t: "A gift. Right. Like a spark plug with a bow on it. ...Forget I asked." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "You keep showing up here with no boat to fix. People are noticing. Old Tetsu asked if you were my apprentice." },
      { c: 'me', t: "What did you tell him?" },
      { c: 'kaede', e: 'blush', t: "Told him you're my... you're a... regular. Customer. Regular customer of... me. The garage. Me, the garage." },
      { c: 'kaede', e: 'blush', t: "I'm going under the boat now. For a long time. Don't follow me." }
    ],
    [
      { n: "Rain hammers the garage roof. The power's out. Kaede lights a hurricane lamp and sets it between you on the workbench." },
      { c: 'kaede', e: 'neutral', t: "Grandpa used to say a storm's just the city taking a breath. Makes everyone stop at once." },
      { choice: [
        { t: "What would you do if everything stopped? No boats, no deadlines.", aff: 3, then: [
          { c: 'kaede', e: 'neutral', t: "Honestly? Sleep for a week. Then build something stupid. A boat with a bathtub on it. Take it out on the bay with... someone." },
          { c: 'kaede', e: 'blush', t: "...Somebody who'd ride in a bathtub boat. Short list. One name long." } ] },
        { t: "Tell me about your grandpa.", aff: 2, then: [
          { c: 'kaede', e: 'happy', t: "He'd have liked you. He liked anyone who showed up twice. Said once is luck and twice is a decision." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "Okay, kid. Lesson time. You're driving." },
      { n: "She puts you at the helm of the jet sled and sits behind you, reaching around to set your hands on the wheel." },
      { c: 'kaede', e: 'neutral', t: "Loose grip. Feel the water through the wheel. It'll tell you what it wants. ...You're tense." },
      { choice: [
        { t: "That's because you're very close.", aff: 3, then: [
          { c: 'kaede', e: 'blush', t: "...Yeah. I know. I'm not moving. Keep driving." } ] },
        { t: "It's my first time driving one of these.", aff: 1, then: [
          { c: 'kaede', e: 'happy', t: "Everyone's tense their first time. That's how you know it matters. Throttle up. Gently. There you go." } ] }
      ] }
    ],
    [
      { n: "Kaede is spraying a new jacket with racing numbers. 07. She holds it up." },
      { c: 'kaede', e: 'neutral', t: "Old number. I'm not racing again. I just... wanted it to exist. On a jacket. Not in a box." },
      { choice: [
        { t: "Put it on. Let me see.", aff: 3, then: [
          { n: "She shrugs it on. It fits like it was waiting." },
          { c: 'kaede', e: 'blush', t: "...Well? Don't just stare. Say a thing. A normal thing." },
          { c: 'me', t: "You look like you're about to win something." },
          { c: 'kaede', e: 'love', t: "...Kid. That's the opposite of a normal thing." } ] },
        { t: "You're definitely racing again.", aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: "Shut up. ...Maybe. Shut up." } ] }
      ] }
    ]
  );

  // ---- tier 4: In Love
  G.kaede.talk[4].push(
    [
      { c: 'kaede', e: 'happy', t: "{name}! Over here! I fixed the bell." },
      { n: "She rings the brass bell over the door. Once." },
      { c: 'kaede', e: 'love', t: "One ring. You know what that means. I'm not saying it twice. That's three rings and you're not the tax man." }
    ],
    [
      { n: "Kaede is asleep on the garage couch with a manual open on her chest. You put a blanket over her. One eye opens." },
      { c: 'kaede', e: 'blush', t: "...I wasn't asleep. I was reading with my eyes closed. It's a technique." },
      { choice: [
        { t: "Move over.", aff: 3, then: [
          { n: "She shuffles to the edge without a word. The couch is too small. Neither of you mentions it." },
          { c: 'kaede', e: 'love', t: "...You smell like canal and melon bread. Best smell in the city. Don't tell Mio I said that." } ] },
        { t: "Go back to sleep. I'll close up.", aff: 2, then: [
          { c: 'kaede', e: 'love', t: "You know how to close up? Lights, bolt, kick the generator twice. ...Since when do you know how to close up my garage?" },
          { c: 'kaede', e: 'blush', t: "...Since always, apparently. Okay. Good. Night." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'neutral', t: "I called the Neon Tide number. The flyer one. Juri picked up." },
      { c: 'kaede', e: 'neutral', t: "We talked for an hour. She's in Yokohama. Racing junk boats. She asked if I was happy." },
      { choice: [
        { t: "What did you tell her?", aff: 3, then: [
          { c: 'kaede', e: 'love', t: "Told her I'm getting there. Told her there's a {guy} who holds the flashlight wrong and keeps showing up anyway." },
          { c: 'kaede', e: 'blush', t: "She laughed so loud I had to hold the phone away. Said 'finally'. Same as Ume. Everybody's in on it." } ] },
        { t: "Are you okay?", aff: 2, then: [
          { c: 'kaede', e: 'neutral', t: "Yeah. Weirdly. It wasn't her all along. It was both of us. Feels lighter, knowing that." } ] }
      ] }
    ],
    [
      { n: "Kaede presses a small cold thing into your hand. A key on a spearmint-green ribbon." },
      { c: 'kaede', e: 'blush', t: "Spare key to the garage. For emergencies. Like if your skiff breaks. Or if you... want to come by. Which is not an emergency. Mostly." },
      { choice: [
        { t: "I'll use it every day.", aff: 3, then: [
          { c: 'kaede', e: 'love', t: "...Good. Bring coffee. Black. From the bridge cart." } ] },
        { t: "Kaede. Is this you asking me something?", aff: 3, then: [
          { c: 'kaede', e: 'blush', t: "It's me handing you a key, kid. Keys are a whole sentence in my family. ...Yeah. It's me asking." } ] }
      ] }
    ],
    [
      { c: 'kaede', e: 'happy', t: "Guess what I did. I signed up for the Canal Cup. Solo. Number 07." },
      { c: 'kaede', e: 'blush', t: "And I need a pit crew. One person. Hands like a lamp, holds tools wrong, gentle with tape. Know anyone?" },
      { c: 'me', t: "I might." },
      { c: 'kaede', e: 'love', t: "Good. Because if I win, I want somebody at the finish line I actually want to see. And if I lose... same." }
    ],
    [
      { n: "On the garage roof again. The night ferries crawl past, strung with lanterns." },
      { c: 'kaede', e: 'neutral', t: "Remember when I said the city's an engine? I worked out what you are. You're not the spark plug." },
      { choice: [
        { t: "Then what am I?", aff: 3, then: [
          { c: 'kaede', e: 'love', t: "You're the reason I bother turning the key in the morning, {name}. That's not a part. That's... the whole point of a machine." },
          { n: "She leans her head on your shoulder. The ferries go round. The city keeps running." } ] },
        { t: "Don't make me cry on a roof.", aff: 2, then: [
          { c: 'kaede', e: 'happy', t: "Ha! Too late. I saw it. Your eyes went all bilge-water. I'm telling Ume." } ] }
      ] }
    ]
  );

  // ===================================================== MIZUHA
  // ---- tier 0: Acquaintance
  G.mizuha.talk[0].push(
    [
      { n: "Mizuha is sweeping the shrine steps. Each sweep sends a small wave of water back down into the canal." },
      { c: 'mizuha', e: 'neutral', t: "I sweep the steps the sea is about to cover. It is entirely pointless. It is also the best part of my morning." },
      { choice: [
        { t: "Can I help?", aff: 2, then: [
          { c: 'mizuha', e: 'happy', t: "Take the lower steps. The sea gets those first. You will lose. That is the point." } ] },
        { t: "Then why do it?", aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: "Because for six minutes, the steps are clean. Six minutes is a long time if you are paying attention." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "The Minister has caught a fish larger than his head. He is now trying to decide whether to be proud or concerned." },
      { n: "On the torii, a grey heron is wrestling with an indignant carp." },
      { choice: [
        { t: "Proud. Definitely proud.", aff: 1, then: [
          { c: 'mizuha', e: 'happy', t: "He agrees with you. Look at his neck. That is a proud neck. Insufferable." } ] },
        { t: "He looks like he's losing.", aff: 2, then: [
          { c: 'mizuha', e: 'happy', t: "He is. Please do not say so within earshot. He keeps a list. I have been on it since 2081." } ] }
      ] }
    ],
    [
      { n: "A small wooden box by the offering hall reads WISHES - 10 YEN. It is full of notes, not coins." },
      { c: 'mizuha', e: 'neutral', t: "People pay in wishes instead. I have stopped arguing. I read them on Sundays." },
      { c: 'mizuha', e: 'neutral', t: "Most are about the water. 'Let it go down.' 'Let my grandmother's street come back.' One is about a cat." },
      { choice: [
        { t: "What do you do with them?", aff: 2, then: [
          { c: 'mizuha', e: 'neutral', t: "I fold them into boats and let them go on the out-tide. It is not official. I do not think the gods mind." } ] },
        { t: "Can I write one?", aff: 1, then: [
          { c: 'mizuha', e: 'happy', t: "Ten yen. Or a wish. Or both, if you are feeling fiscally irresponsible." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "High water at sixteen forty-one today. You arrived at sixteen thirty. You are learning." },
      { c: 'me', t: "I wasn't checking the tide." },
      { c: 'mizuha', e: 'happy', t: "Then the tide was checking you. It does that. It is nosier than people think." }
    ],
    [
      { n: "Mizuha is sitting on the top step with a library book held very close to her face." },
      { c: 'mizuha', e: 'neutral', t: "Shiori of the Floating Library sent another postcard. It says, in full: 'Chapter nine. Please.'" },
      { c: 'mizuha', e: 'neutral', t: "I have had this book for eleven months. I am on chapter eight. I do not want it to end. Is that a crime?" },
      { choice: [
        { t: "It's a library book. It's a little bit of a crime.", aff: 1, then: [
          { c: 'mizuha', e: 'sad', t: "...Yes. I know. You are very honest. It is irritating. Thank you." } ] },
        { t: "Read it slowly then. She'll wait.", aff: 2, then: [
          { c: 'mizuha', e: 'happy', t: "She will not. She will send another postcard. I collect them. Please do not tell her that." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "Do you know why the torii is red, courier?" },
      { choice: [
        { t: "To keep evil spirits away?", aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: "That is the brochure answer. The real answer is that red is the last colour you lose underwater. Divers know. So did my grandmother." } ] },
        { t: "No. Tell me.", aff: 2, then: [
          { c: 'mizuha', e: 'neutral', t: "Red is the last colour the sea takes. Blue goes first, then green, then yellow. Red holds on longest." },
          { c: 'mizuha', e: 'neutral', t: "When the water came, the torii stayed red the longest. People rowed toward it. It was the last thing still saying 'here'." } ] }
      ] }
    ]
  );

  // ---- tier 1: Friend
  G.mizuha.talk[1].push(
    [
      { n: "Mizuha hands you a taiyaki, tail first. Then she stares at the head end, deeply suspicious." },
      { c: 'mizuha', e: 'neutral', t: "I have been told I eat these wrong. The stall man has opinions. What end do you start with?" },
      { choice: [
        { t: "The head. Like a normal person.", aff: 0, then: [
          { c: 'mizuha', e: 'neutral', t: "'Normal.' Fine. You may keep your normality. I will keep the tail. The tail is crispier. This is science." } ] },
        { t: "The tail. Obviously.", aff: 2, then: [
          { c: 'mizuha', e: 'happy', t: "Finally. An ally. We are a movement now. Two members. The stall man will tremble." } ] },
        { t: "The middle. I just bite it in half.", aff: 1, then: [
          { c: 'mizuha', e: 'surprised', t: "...That is the most violent thing anyone has said on this hill. I respect it. I am also afraid of you." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "I did something unusual today. I went down to the floating market. On purpose. Not for tide business." },
      { c: 'mizuha', e: 'neutral', t: "A woman sold me a comb shaped like a fish. I did not need a comb. I have hair, so I suppose I needed a comb." },
      { choice: [
        { t: "Did you enjoy it?", aff: 2, then: [
          { c: 'mizuha', e: 'blush', t: "...Yes. It was loud. Nobody needed me to know anything. I just bought a fish comb like a person." } ] },
        { t: "Let me see the comb.", aff: 1, then: [
          { c: 'mizuha', e: 'happy', t: "It is a mackerel. It is very ugly. I love it. Do not tell it I said ugly." } ] }
      ] }
    ],
    [
      { n: "The tide is high. Only the top four steps of the shrine are dry. Mizuha has her feet in the water." },
      { c: 'mizuha', e: 'neutral', t: "There is a bicycle down there, chained to a railing. Same place since I was six. Someone thought they were coming back for it." },
      { choice: [
        { t: "Maybe they did, and just couldn't reach it.", aff: 3, then: [
          { c: 'mizuha', e: 'sad', t: "...That is kinder than what I usually think. I will think yours from now on. Thank you." } ] },
        { t: "Want me to ask a diver to bring it up?", aff: 0, then: [
          { c: 'mizuha', e: 'neutral', t: "No. It is still waiting. It would be rude to interrupt." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "I am going to ask you a strange question. When you deliver a parcel, do you ever wonder what is inside?" },
      { choice: [
        { t: "Constantly. One rattled. I still think about it.", aff: 2, then: [
          { c: 'mizuha', e: 'happy', t: "A rattle! That is excellent. That is the best kind of mystery. Never find out. Promise me." } ] },
        { t: "No. It's not my business.", aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: "Hm. You are a good courier. You would be a terrible shrine keeper. I wonder about everyone's wishes." } ] }
      ] }
    ],
    [
      { n: "Mizuha is on her knees, scrubbing barnacles off the base of a stone lantern with a toothbrush." },
      { c: 'mizuha', e: 'neutral', t: "They come back every month. I scrub, they return. We have an understanding. It is the longest relationship I have." },
      { c: 'me', t: "That's a little sad." },
      { c: 'mizuha', e: 'neutral', t: "Is it? They are very loyal. ...Yes. It is a little sad. Hand me the other toothbrush. The barnacles respect two people more." }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "The Minister let you stand within three metres of him today. That has never happened." },
      { choice: [
        { t: "Maybe he likes me.", aff: 1, then: [
          { c: 'mizuha', e: 'happy', t: "He does not like anyone. But he tolerates you at three metres. That is very nearly a wedding, in heron." } ] },
        { t: "Maybe he can tell I like you.", aff: 2, then: [
          { c: 'mizuha', e: 'blush', t: "...Herons are very perceptive birds. I would not know. I am not a heron." },
          { c: 'mizuha', e: 'blush', t: "Please change the subject before the Minister makes it worse." } ] }
      ] }
    ]
  );

  // ---- tier 2: Close
  G.mizuha.talk[2].push(
    [
      { n: "Mizuha has spread old tide tables across the offering hall floor. Pages and pages in three different hands." },
      { c: 'mizuha', e: 'neutral', t: "My grandmother's. My mother's. Mine. Sixty years of the sea coming and going. You can see where each of us got tired." },
      { choice: [
        { t: "Where did you get tired?", aff: 3, then: [
          { c: 'mizuha', e: 'sad', t: "Here. Spring, three years ago. Look how my handwriting shrinks. I stopped writing the little notes. Weather. Birds." },
          { c: 'mizuha', e: 'neutral', t: "...I started again this month. You can see. The birds came back on Tuesday." } ] },
        { t: "Your handwriting is the neatest.", aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: "My mother's was messier and more alive. I copy her numbers. I could never copy her." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "Do people talk about me? Down there. In the city. You can be honest. The Minister is the only one listening." },
      { choice: [
        { t: "They call you 'the woman on the hill'. Like a ghost story.", aff: 3, then: [
          { c: 'mizuha', e: 'sad', t: "...Yes. I thought so." },
          { c: 'mizuha', e: 'neutral', t: "Thank you for telling me the true one. Everyone else says 'they think you're wonderful'. I can tell when the tide is lying." } ] },
        { t: "They think you're wonderful.", aff: -1, then: [
          { c: 'mizuha', e: 'neutral', t: "That is very kind. It is also untrue. I would rather have one true thing from you than ten kind ones." } ] }
      ] }
    ],
    [
      { n: "A paper boat is sitting on the shrine steps, unfolded and smoothed flat. Mizuha is looking at it." },
      { c: 'mizuha', e: 'neutral', t: "A wish came back. The tide brought it in, instead of out. It happens once a year or so." },
      { c: 'mizuha', e: 'neutral', t: "It says 'I hope the shrine lady is less lonely.' In a child's handwriting. I do not know what to do with that." },
      { choice: [
        { t: "Keep it. Somebody's thinking of you.", aff: 3, then: [
          { c: 'mizuha', e: 'blush', t: "...I will put it in my mother's tide table. Between April and May. That is where good things go." } ] },
        { t: "Send it back out.", aff: 0, then: [
          { c: 'mizuha', e: 'neutral', t: "...Perhaps. Perhaps it came back because the wish is not finished." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "I have been trying to remember my mother's laugh. I can remember the shape of it. Not the sound." },
      { c: 'mizuha', e: 'sad', t: "It is like the bicycle under the water. I know exactly where it is. I cannot reach it." },
      { choice: [
        { t: "Say nothing. Sit beside her.", aff: 3, then: [
          { n: "You sit on the step beside her. The water comes up to the fifth step, the fourth. Neither of you moves." },
          { c: 'mizuha', e: 'neutral', t: "...Thank you for not trying to fix it." } ] },
        { t: "Maybe someone in the city remembers it.", aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: "Granny Ume, perhaps. She knew her. ...I have never asked. I think I was afraid she would remember it better than me." } ] }
      ] }
    ],
    [
      { n: "Mizuha is attempting to whistle. It is not going well." },
      { c: 'mizuha', e: 'blush', t: "Do not laugh. The Minister has started whistling back and I refuse to be outdone by a bird." },
      { choice: [
        { t: "Purse your lips more. Like this.", aff: 2, then: [
          { n: "After four attempts, a thin, wavering note. The Minister turns his head, offended." },
          { c: 'mizuha', e: 'happy', t: "I did it! Look at his face! He is furious! This is the greatest day of my adult life." } ] },
        { t: "Laugh anyway.", aff: 1, then: [
          { c: 'mizuha', e: 'angry', t: "You are on the list now. Next to the Minister. I hope you are both very happy together." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "The lowest tide of the year is in forty-four days. Did you know? The old crossing in Shibuya may come up." },
      { c: 'mizuha', e: 'neutral', t: "Everyone will go down and walk on it. I have never gone. Keepers stay on the hill. That is the rule." },
      { choice: [
        { t: "Whose rule?", aff: 3, then: [
          { c: 'mizuha', e: 'neutral', t: "...My mother's. Her mother's. I have never seen it written down." },
          { c: 'mizuha', e: 'blush', t: "That is a dangerous question, courier. I am going to think about it all week." } ] },
        { t: "Then I'll tell you what it's like.", aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: "Please do. Describe the stripes. I want to know if they are as white as the photographs." } ] }
      ] }
    ]
  );

  // ---- tier 3: Crush
  G.mizuha.talk[3].push(
    [
      { c: 'mizuha', e: 'neutral', t: "I have a confession. I have started noting the time you arrive. In the margin. Next to the tide." },
      { c: 'mizuha', e: 'blush', t: "You arrive, on average, nine minutes before high water. I do not know what this means. I would like to." },
      { choice: [
        { t: "It means I'm in a hurry to see you.", aff: 3, then: [
          { c: 'mizuha', e: 'blush', t: "...Oh." },
          { c: 'mizuha', e: 'blush', t: "I am going to write that down too. In the margin. In very small letters." } ] },
        { t: "It means the skiff is faster at high water.", aff: 0, then: [
          { c: 'mizuha', e: 'neutral', t: "...Yes. Of course. Hydrodynamics. I will cross out my theory." } ] }
      ] }
    ],
    [
      { n: "Mizuha is wearing a plain grey yukata instead of her shrine robes. She keeps smoothing it down." },
      { c: 'mizuha', e: 'blush', t: "Do not stare. I own other clothes. I simply have never had a reason to wear them." },
      { choice: [
        { t: "You look lovely.", aff: 3, then: [
          { c: 'mizuha', e: 'blush', t: "...Lovely. I have been called 'reliable' and 'punctual' and once, by the Minister, a fish thief. Never 'lovely'." },
          { c: 'mizuha', e: 'love', t: "Say it once more. For the record. I keep records." } ] },
        { t: "So what's the reason today?", aff: 2, then: [
          { c: 'mizuha', e: 'blush', t: "You know perfectly well what the reason is. You are standing in it." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "I want to go somewhere. Tonight. Off the hill. Not far. Somewhere with lights." },
      { c: 'mizuha', e: 'blush', t: "Would you row me? I would row myself, but I have never been good at leaving." },
      { n: "You row her to the edge of the floating market. She doesn't get out. She just watches the lanterns from the boat for an hour." },
      { c: 'mizuha', e: 'love', t: "That was enough. That was exactly enough. Next time I will put one foot on the pier. Do not rush me." }
    ],
    [
      { n: "Mizuha hands you two taiyaki. Both of them. Tails intact." },
      { c: 'mizuha', e: 'blush', t: "I bought three. The stall man asked if I was entertaining. I said 'yes' and he dropped a fish." },
      { choice: [
        { t: "Give one tail back to her.", aff: 3, then: [
          { c: 'mizuha', e: 'love', t: "...You are giving me the tail. You understand what you are doing. That is a very serious gesture on this hill." },
          { c: 'mizuha', e: 'blush', t: "I accept. Formally. The Minister is a witness." } ] },
        { t: "Eat both happily.", aff: 1, then: [
          { c: 'mizuha', e: 'happy', t: "Good. A healthy appetite. The Minister approves of anyone who eats like a heron." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "I asked Granny Ume about my mother's laugh. She did it for me. Badly. Then she cried. Then I cried." },
      { c: 'mizuha', e: 'neutral', t: "It was terrible and loud and I remembered all of it. It sounded like a boat horn with hiccups." },
      { choice: [
        { t: "I'm glad you asked her.", aff: 3, then: [
          { c: 'mizuha', e: 'love', t: "I would not have, before you. You keep asking me dangerous questions. I have started asking them too." } ] },
        { t: "Do you laugh like that?", aff: 2, then: [
          { c: 'mizuha', e: 'happy', t: "Apparently yes. Ume says I do it when I forget myself. I have been forgetting myself rather often lately. With you." } ] }
      ] }
    ],
    [
      { n: "The tide is out. The shrine steps run all the way down, green with weed, to a strip of old pavement." },
      { c: 'mizuha', e: 'neutral', t: "That is the bottom step. I have only stood on it six times in my life." },
      { choice: [
        { t: "Want to stand on it now? With me?", aff: 3, then: [
          { n: "You go down together. At the last step she takes your hand without looking at you." },
          { c: 'mizuha', e: 'blush', t: "Seven times. ...Your hand is warm. I am not letting go until the water says so." } ] },
        { t: "It's slippery. Be careful.", aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: "I know every slippery stone on this hill by name. That one is called Hubris." } ] }
      ] }
    ]
  );

  // ---- tier 4: In Love
  G.mizuha.talk[4].push(
    [
      { c: 'mizuha', e: 'love', t: "{name}. I have something for you. It took me nine days." },
      { n: "She hands you a small hand-drawn table. Columns of times, in her neat writing. Headed: 'YOU'." },
      { c: 'mizuha', e: 'blush', t: "Your arrivals. Predicted for the next month. To the minute. If you are late, I will know. If you are early, I will also know. I will be glad either way." }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "The Minister landed on your shoulder yesterday. While you were asleep on the step." },
      { c: 'mizuha', e: 'love', t: "He has never done that to anyone but my mother. I did not wake you. I wanted to look at it a little longer." },
      { choice: [
        { t: "So I'm family now?", aff: 3, then: [
          { c: 'mizuha', e: 'love', t: "In heron, yes. Legally binding. I checked the scrolls. ...There are no scrolls. But yes." } ] },
        { t: "Did he try to eat my ear?", aff: 2, then: [
          { c: 'mizuha', e: 'happy', t: "Only a little. That is affection, for him. I would not take it personally. I would take it romantically." } ] }
      ] }
    ],
    [
      { n: "Mizuha has written two names on the inside of the offering box lid, in pencil. Hers. And yours." },
      { c: 'mizuha', e: 'blush', t: "Do not look. It is a wish. If you look, it is a fact, and I am not ready for it to be a fact yet." },
      { choice: [
        { t: "Cover your eyes and kiss her forehead.", aff: 3, then: [
          { c: 'mizuha', e: 'love', t: "...That is cheating. You did not look. And yet." },
          { c: 'mizuha', e: 'love', t: "Very well. It is a fact. I will need to update the tide tables." } ] },
        { t: "I already know what it says.", aff: 2, then: [
          { c: 'mizuha', e: 'blush', t: "Then it is the worst-kept secret on this hill, and the Minister has been gossiping." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "I bought a second cup. For the shrine kitchen. A blue one. It is yours." },
      { c: 'mizuha', e: 'love', t: "There have been two cups on that shelf since I was sixteen. Mine, and my mother's, which no one uses. Now there are three." },
      { c: 'mizuha', e: 'love', t: "...It is good to have a cup that someone uses. Come and use it. Every day, if you can." }
    ],
    [
      { n: "Late evening. Mizuha is sitting with her head on your shoulder, counting the boats going under the bridge." },
      { c: 'mizuha', e: 'neutral', t: "Forty-one. Forty-two. ...{name}. Are you afraid of the sea?" },
      { choice: [
        { t: "A little. It took a whole city.", aff: 3, then: [
          { c: 'mizuha', e: 'love', t: "Me too. I have never said that out loud. Keepers are not supposed to be afraid of what they keep." },
          { c: 'mizuha', e: 'love', t: "It is easier to be afraid next to you. It is smaller, somehow. Like the tide has someone to answer to." } ] },
        { t: "Not when I'm with you.", aff: 2, then: [
          { c: 'mizuha', e: 'blush', t: "That is a very good line. I suspect you practised it on a ferry. It worked anyway. Forty-three." } ] }
      ] }
    ],
    [
      { c: 'mizuha', e: 'neutral', t: "I have decided something. At the Great Low Tide, I am going down the hill. All the way. Onto the crossing." },
      { c: 'mizuha', e: 'blush', t: "Nobody wrote the rule down. I checked every page. Three generations of tide tables and not one line about staying." },
      { choice: [
        { t: "I'll be at the bottom step.", aff: 3, then: [
          { c: 'mizuha', e: 'love', t: "I know. I have already written it in. Nine minutes before low water. You are very predictable, {name}. It is my favourite thing about you." } ] },
        { t: "What made you decide?", aff: 2, then: [
          { c: 'mizuha', e: 'love', t: "A courier kept asking dangerous questions. Eventually the only answer left was 'yes'." } ] }
      ] }
    ]
  );
})();
