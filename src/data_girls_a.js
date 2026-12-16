// MINAMO HEARTBEAT - character data, writer A: Nagi Kaizuka and Shiori Tsukishiro.
// Plain IIFE. Creates/extends window.GAME_DATA.girls.nagi and window.GAME_DATA.girls.shiori.
(function () {
  window.GAME_DATA = window.GAME_DATA || { girls: {} };
  var GAME_DATA = window.GAME_DATA;
  GAME_DATA.girls = GAME_DATA.girls || {};

  // ===================================================================================
  // NAGI KAIZUKA - salvage diver
  // Flags used (set in events, read in the confession):
  //   nagi_rival    - ate against her for real at the takoyaki contest (event 1)
  //   nagi_signal   - she taught him her invented 'I'm hungry' hand signal (event 2)
  //   nagi_knows_dad- she told him about her father (event 3)
  //   nagi_noticed  - told her Kenta had no taste / he would have noticed her (event 4)
  //   nagi_storm    - held on to her after the storm rescue (event 5)
  //   nagi_promise  - promised to be her buddy on the search for her father (event 6)
  //   nagi_dress    - answered the sundress well (event 7)
  //   nagi_helmet   - brought up her father's helmet and slate together (event 8)
  //   nagi_two      - she ordered two of everything for him (event 9)
  // ===================================================================================
  GAME_DATA.girls.nagi = {
    id: 'nagi', name: 'Nagi', full: 'Nagi Kaizuka', age: 21, birthday: [7, 21],
    color: '#ff8a3d',
    role: 'Salvage Diver',
    blurb: 'Loud, hungry, fearless salvage diver who treats the drowned city like her own backyard.',
    profile: [
      "Dives off the Sazae-maru, her father's old boat. Refuses to repaint it.",
      "Holds the unofficial ferry-market record: forty-one takoyaki in ten minutes.",
      "Fearless at thirty metres. Cannot sit through a slow film without vibrating.",
      "Her father, 'Iron' Kaizuka, vanished on a dive near old Shibuya six years ago."
    ],
    stat: 'fitness',
    weekday: 'swim',
    haunts: { divepoint: 0.7, dock: 0.35, market: 0.4 },

    meet: [
      { n: "A net bag of dripping junk sails past your ear and lands at your feet with a clank. Your shoes are suddenly full of canal." },
      { c: 'nagi', e: 'surprised', t: "Whoa! Sorry, sorry! Did I get you? I got you. Oh no, your shoes are crying." },
      { n: "A girl with tangerine hair and goggles shoved up on her forehead hauls herself up the ladder, wetsuit streaming, grinning like she just won something." },
      { c: 'nagi', e: 'happy', t: "Wait, you're the new Otter Express {guy}! Daigo said you'd look like a lost parcel. He was right! Ha!" },
      { c: 'me', t: "Is that a compliment?" },
      { c: 'nagi', e: 'neutral', t: "It's a description! I'm Nagi. Nagi Kaizuka. I dive. Salvage, mostly. Bottle caps, coins, the occasional toaster." },
      { n: "She sticks out a wet hand. Her grip is like a boat winch." },
      { c: 'nagi', e: 'happy', t: "And you're... {name}? Nah. You look like a Parcel. Fragile, this way up, handle with care. Parcel it is!" },
      { c: 'me', t: "Do I get a say in this?" },
      { c: 'nagi', e: 'happy', t: "Nope! Nicknames are like barnacles. Once they're on, they're on." },
      { n: "Her stomach growls loud enough that a man on a passing water-bus turns to look." },
      { c: 'nagi', e: 'blush', t: "...That was the bag. The bag's hungry. Okay! Gotta go eat, um, the bag's lunch. Bubbles up, Parcel!" },
      { n: "She jogs off with the net bag clanking, leaving a trail of wet footprints that the sun has dried before you reach the corner." }
    ],

    talk: [
      // ---- tier 0: Acquaintance
      [
        [
          { n: "Nagi is sitting on a mooring post, finishing a melon bread in three bites." },
          { c: 'nagi', e: 'happy', t: "Parcel! Perfect timing. Settle a bet. Is a jellyfish a fish?" },
          { choice: [
            { t: "No. It's mostly water and opinions.", aff: 2, then: [
              { c: 'nagi', e: 'happy', t: "HA! Mostly water and opinions! I'm stealing that. Daigo owes me a skewer!" } ] },
            { t: "Obviously. It's in the name.", aff: -1, then: [
              { c: 'nagi', e: 'angry', t: "Then is a starfish a star? Is a seahorse a horse? Use your head, Parcel! It's right there on your neck!" } ] },
            { t: "Who's betting on this?", aff: 1, then: [
              { c: 'nagi', e: 'neutral', t: "Me and Daigo. Loser buys lunch. I've lost lots of bets. I have never once lost a lunch bet." } ] }
          ] }
        ],
        [
          { n: "Nagi is hosing salt off her regulator and humming the Radio Minamo jingle, badly, in the wrong key." },
          { c: 'nagi', e: 'happy', t: "You listen to DJ Kurage? Last night she read out a letter from a guy who's in love with a lighthouse. A whole lighthouse!" },
          { c: 'nagi', e: 'neutral', t: "Honestly? I respect it. Big commitment. Lighthouse isn't going anywhere. Can't swim off and leave you." },
          { c: 'nagi', e: 'happy', t: "Anyway, DJ Kurage told him to buy it flowers. Best radio of my life." }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Hey Parcel, how long can you hold your breath? Don't lie. I can tell when people lie. Their ears go pink." },
          { choice: [
            { t: "About thirty seconds?", aff: 1, then: [
              { c: 'nagi', e: 'happy', t: "Thirty! That's cute! Like a kitten! We'll get you to a minute by summer, don't worry." } ] },
            { t: "Never tried, honestly.", aff: 0, then: [
              { c: 'nagi', e: 'surprised', t: "Never TRIED? You live in a city that's sixty percent canal! What do you do when you fall in, just hope?" } ] },
            { t: "Longer than you.", aff: 3, then: [
              { c: 'nagi', e: 'surprised', t: "Ohhh? OHHH? Is that so?" },
              { c: 'nagi', e: 'happy', t: "Training canal. Thursday. Loser buys takoyaki. Wear something you don't mind losing in, Parcel!" } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'happy', t: "There's a vending machine down on Sunken Street totally covered in coral. Pink, orange, purple, the works. Looks like a birthday cake." },
          { c: 'nagi', e: 'neutral', t: "A parrotfish lives in the coin slot. I call him Hundred Yen. He bites." },
          { c: 'nagi', e: 'happy', t: "He bit me on my first day of salvage and I've respected him ever since." }
        ],
        [
          { n: "Nagi is staring into the canal with the face of someone attending a funeral." },
          { c: 'nagi', e: 'sad', t: "My onigiri. My tuna-mayo onigiri. It went in. It just... rolled. Like it wanted to go." },
          { choice: [
            { t: "Want half of mine?", aff: 3, then: [
              { c: 'nagi', e: 'surprised', t: "You'd share? With me? A near stranger with a known appetite?" },
              { c: 'nagi', e: 'happy', t: "Parcel. PARCEL. I will remember this when I'm rich and famous." } ] },
            { t: "So dive for it.", aff: 1, then: [
              { c: 'nagi', e: 'neutral', t: "...Don't tempt me. The tide's going out, I could totally-- No. No! Respect the canal. The canal has taken it." } ] },
            { t: "It's just a rice ball.", aff: -2, then: [
              { c: 'nagi', e: 'angry', t: "JUST a rice ball. Just. A. Rice ball. Get out of my sight, Parcel. Go on. Think about what you said." } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Tide turns at 3:40 today. Low water at 4:15. If you see me sprinting, it's because the good stuff only shows for twenty minutes." },
          { c: 'nagi', e: 'happy', t: "Rule one of salvage: the sea gives you a window, not a door. Rule two: always pack a snack. Rule two is more important." }
        ]
      ],
      // ---- tier 1: Friend
      [
        [
          { c: 'nagi', e: 'neutral', t: "Parcel. Honest opinion. Daigo says I'm 'a lot'. Am I a lot?" },
          { choice: [
            { t: "You're exactly the right amount of a lot.", aff: 3, then: [
              { c: 'nagi', e: 'blush', t: "...Huh. Okay. Okay! I'll take that! I'm putting it on a T-shirt. Front AND back." } ] },
            { t: "Yeah. You're a lot.", aff: 1, then: [
              { c: 'nagi', e: 'happy', t: "Ha! Honest! I like honest. Still gonna push Daigo in the canal, though. For balance." } ] },
            { t: "No way. You're so calm and quiet.", aff: -2, then: [
              { c: 'nagi', e: 'angry', t: "Okay, now I KNOW you're lying. I was screaming at a seagull five minutes ago. You watched me do it." } ] }
          ] }
        ],
        [
          { n: "Nagi slaps the hull of a battered dive boat. Its paint is three shades of faded blue and the name on the bow says SAZAE-MARU." },
          { c: 'nagi', e: 'happy', t: "This old girl's the Sazae-maru. Engine's older than me. Coughs like Granny Ume first thing in the morning." },
          { c: 'nagi', e: 'neutral', t: "Everybody keeps saying I should repaint her. Nah. The paint's the only part of her that remembers..." },
          { c: 'nagi', e: 'happy', t: "Anyway! Hold this rope. No, the other end. The OTHER other end." }
        ],
        [
          { n: "Nagi is at the front of a takoyaki boat's queue, counting on her fingers." },
          { c: 'nagi', e: 'happy', t: "Five takoyaki, two yakisoba, one squid on a stick... What're you having, Parcel? That was all mine, by the way." },
          { choice: [
            { t: "Same as you.", aff: 3, then: [
              { c: 'nagi', e: 'surprised', t: "Same as ME? Parcel, you'll die." },
              { c: 'nagi', e: 'happy', t: "...I'm so proud of you. I'll tell them what you were like. Brave. Stupid. Full." } ] },
            { t: "Just a melon bread.", aff: 1, then: [
              { c: 'nagi', e: 'neutral', t: "A light eater. Weird. But I respect a {man} who knows {his} limits. I don't know mine. Never found them." } ] },
            { t: "You're going to eat all that?", aff: -1, then: [
              { c: 'nagi', e: 'sad', t: "Don't you start. The dock guys already do a whole bit about it. 'Kaizuka, the human bilge pump.' Real funny." } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'angry', t: "Chikuwa stole my fish sausage again. Out of my HAND. That otter is a criminal." },
          { c: 'nagi', e: 'neutral', t: "...A beautiful criminal. He looked me right in the eye while he ate it." },
          { c: 'nagi', e: 'happy', t: "Honestly? If I were an otter I'd do the exact same thing. Life goals." }
        ],
        [
          { n: "Nagi plants her elbow on an upturned crate and wiggles her fingers at you." },
          { c: 'nagi', e: 'happy', t: "Arm wrestle. Right now. Loser carries the air tanks to the boat." },
          { choice: [
            { t: "You're on.", aff: 2, then: [
              { n: "It lasts four seconds. Your knuckles hit the crate. She does a victory lap around a lamppost." },
              { c: 'nagi', e: 'happy', t: "Again! Again! You almost had me! You didn't. But you looked like you might!" } ] },
            { t: "Let me warm up first.", aff: 1, then: [
              { c: 'nagi', e: 'neutral', t: "Warm up? Parcel, it's thirty degrees. You're pre-warmed. You're a pork bun. Sit." } ] },
            { t: "I don't arm wrestle girls.", aff: -3, then: [
              { c: 'nagi', e: 'angry', t: "Oh, you don't arm wrestle 'girls'. Wow. Okay. Didn't know you were that scared of losing, Parcel." },
              { n: "She carries the tanks herself, two at a time, very loudly." } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'happy', t: "Ever been to the Sea Window? The glass tunnel? You can see a whole drowned bookshop from it." },
          { c: 'nagi', e: 'neutral', t: "The fish all live in the manga section. Very cultured fish. A grouper's been reading the same volume for ten years." }
        ]
      ],
      // ---- tier 2: Close
      [
        [
          { n: "Nagi is flat on her back on the warm planks of the pier, wetsuit peeled to the waist, hoodie over her face. She is snoring." },
          { n: "You step on a creaky board. She sits bolt upright." },
          { c: 'nagi', e: 'surprised', t: "Wha-- I wasn't asleep! I was doing a decompression stop. On land. It's very advanced." },
          { c: 'nagi', e: 'blush', t: "...Was I snoring? Don't answer that. Was I cute-snoring or walrus-snoring? Don't answer that either." }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Hey, Parcel... You ever think about why you came here? To the city? Like, really why." },
          { choice: [
            { t: "To start over somewhere.", aff: 2, then: [
              { c: 'nagi', e: 'sad', t: "Yeah. ...Yeah, the water's good for that. It covers stuff up. Doesn't mean the stuff goes away, though." },
              { c: 'nagi', e: 'neutral', t: "Sorry. That got heavy. I'm hungry. I get philosophical when I'm hungry." } ] },
            { t: "For the job, honestly.", aff: 0, then: [
              { c: 'nagi', e: 'neutral', t: "Boring answer. Real answer, though. I respect a real answer. Like plain rice. Nobody brags about it but you need it." } ] },
            { t: "To meet you, obviously.", aff: -1, then: [
              { c: 'nagi', e: 'happy', t: "Smooth! Too smooth! You slipped on it and fell in the canal. Try again in about ten years." } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "The old guy on the oden boat always gives me extra daikon. He says I remind him of somebody." },
          { c: 'nagi', e: 'sad', t: "He won't say who. He doesn't have to. Everybody on this canal knew my dad." },
          { c: 'nagi', e: 'happy', t: "Free daikon though! The sea gives with one hand, Parcel." }
        ],
        [
          { n: "Nagi holds up her hand. A pale scar runs across the palm." },
          { c: 'nagi', e: 'happy', t: "This one's from a shopping cart. At twelve metres! Came out of nowhere. Shopping carts are the sharks of Sunken Street." },
          { choice: [
            { t: "Does anybody worry about you?", aff: 2, then: [
              { c: 'nagi', e: 'sad', t: "...Used to be somebody who'd worry. He'd yell at me for an hour, then buy me ramen. Extra egg." },
              { c: 'nagi', e: 'neutral', t: "Anyway! Ha. Granny Ume worries. She worries with a newspaper. Rolled up. Ow." } ] },
            { t: "That's a cool scar.", aff: 1, then: [
              { c: 'nagi', e: 'happy', t: "Right?! I've got eleven. Collect 'em all. Twelve and I get a free coffee." } ] },
            { t: "You should be more careful.", aff: -2, then: [
              { c: 'nagi', e: 'angry', t: "Yeah, yeah. Everyone says that. You sound like the dock guys. 'Careful, Kaizuka. Remember your old man.'" },
              { c: 'nagi', e: 'sad', t: "I remember him fine." } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Storms are the best for salvage, you know. They churn up the bottom. Stuff nobody's seen in forty years just rolls out into the street." },
          { c: 'nagi', e: 'sad', t: "Worst for people, though. The current turns early and doesn't tell anyone." },
          { c: 'nagi', e: 'happy', t: "So! Never dive in a storm, Parcel. Unless I'm there. Then also don't." }
        ],
        [
          { c: 'nagi', e: 'blush', t: "Hey. Hypothetically. If a person wanted to look, um. Nice. For a thing. Where would that person get a... skirt." },
          { choice: [
            { t: "Granny Ume has a whole closet of old clothes.", aff: 2, then: [
              { c: 'nagi', e: 'surprised', t: "Granny UME?" },
              { c: 'nagi', e: 'blush', t: "...Actually. Actually, she has amazing taste. Under the raincoat. Don't tell anyone I asked. Not even Chikuwa." } ] },
            { t: "Upper Ginza, I guess.", aff: 0, then: [
              { c: 'nagi', e: 'neutral', t: "Ginza? With MY wallet? I'd have to sell a kidney. Or the boat. I'm not selling the boat. Kidney's negotiable." } ] },
            { t: "Why bother? You're fine as you are.", aff: -1, then: [
              { c: 'nagi', e: 'sad', t: "...Yeah. Sure. 'Fine.' Thanks, Parcel." },
              { n: "She smiles. It doesn't go all the way up." } ] }
          ] }
        ]
      ],
      // ---- tier 3: Crush
      [
        [
          { c: 'nagi', e: 'blush', t: "Parc-- {name}. Hi. Hey. I said your name. Whatever. It's a normal name. People say it all the time." },
          { c: 'nagi', e: 'blush', t: "I'm going to go stand in the canal for a bit." }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Parcel. What kind of girls do you like? It's for research. For a friend. A diver friend. You don't know her." },
          { choice: [
            { t: "Loud ones who eat a lot.", aff: 3, then: [
              { c: 'nagi', e: 'blush', t: "That's-- you can't just-- that's very specific, Parcel!" },
              { c: 'nagi', e: 'love', t: "...I'll tell my friend. She'll be. Fine about it. Really fine." } ] },
            { t: "Tell your friend to ask me herself.", aff: 2, then: [
              { c: 'nagi', e: 'blush', t: "...She'll think about it. She's thinking. She's thinking really hard right now. Her ears are hot." } ] },
            { t: "Quiet, elegant types.", aff: -3, then: [
              { c: 'nagi', e: 'sad', t: "Oh. Right. Yeah. That makes sense. Elegant. Totally." },
              { c: 'nagi', e: 'happy', t: "Cool! I'll tell her! She'll laugh. She's a laugher. Ha ha. Okay, bye!" } ] }
          ] }
        ],
        [
          { n: "Without a word Nagi tears her melon bread in half and holds out the bigger piece." },
          { c: 'nagi', e: 'blush', t: "Here. Half. Don't make it weird." },
          { c: 'nagi', e: 'blush', t: "...I've never given anybody half before. Huh. It IS weird. You made it weird, Parcel. Just by standing there." }
        ],
        [
          { c: 'nagi', e: 'sad', t: "I had the dream again. Where I'm on the bottom and somebody switches the sun off like a light. Just, click." },
          { choice: [
            { t: "Tell me about it.", aff: 3, then: [
              { c: 'nagi', e: 'sad', t: "It's dark, and I'm not scared, that's the weird part. I'm just waiting. Like somebody's late picking me up." },
              { c: 'nagi', e: 'neutral', t: "...Thanks. For asking. Most people say 'it's just a dream' and change the subject to food. Which. I also like." } ] },
            { t: "Want to go eat something?", aff: 1, then: [
              { c: 'nagi', e: 'happy', t: "Ha! You know me too well! It's terrifying! ...Yeah. Yeah, let's go eat." } ] },
            { t: "Dreams don't mean anything.", aff: -1, then: [
              { c: 'nagi', e: 'neutral', t: "Yeah. Probably. ...Probably." } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'happy', t: "The dock guys asked me to be their wingman again tonight. And I said NO. First time ever!" },
          { c: 'nagi', e: 'happy', t: "Felt like dropping a weight belt. Whoosh. Straight up." },
          { c: 'nagi', e: 'blush', t: "...I had better plans anyway. Maybe. If somebody asks me to have plans." }
        ],
        [
          { c: 'nagi', e: 'blush', t: "Quick question, answer fast, no thinking: if I wore lipstick, would you laugh?" },
          { choice: [
            { t: "No.", aff: 2, then: [
              { c: 'nagi', e: 'blush', t: "...Good. Good answer. Fast answer. Okay. Nothing. No reason. Forget I asked. Don't forget." } ] },
            { t: "Maybe, but in a nice way.", aff: 1, then: [
              { c: 'nagi', e: 'angry', t: "There's no nice way to laugh at lipstick, Parcel!" },
              { c: 'nagi', e: 'happy', t: "...Okay, there's a little bit of a nice way. You've got a nice laugh. Shut up." } ] },
            { t: "Why would you want to?", aff: -2, then: [
              { c: 'nagi', e: 'sad', t: "Right. Yeah. Why would I. Ha." } ] }
          ] }
        ]
      ],
      // ---- tier 4: In Love
      [
        [
          { c: 'nagi', e: 'happy', t: "I told Granny Ume about you. She said 'finally' and hit me with a newspaper." },
          { c: 'nagi', e: 'love', t: "Very supportive woman. Then she gave me a pickled plum. I think that's Ume for 'congratulations'." }
        ],
        [
          { c: 'nagi', e: 'happy', t: "What are you doing Sunday? Don't answer. You're with me." },
          { choice: [
            { t: "Am I?", aff: 2, then: [
              { c: 'nagi', e: 'love', t: "You are! Low tide's at six. Bring snacks. Bring double snacks. Bring yourself, mostly." } ] },
            { t: "Whatever you want.", aff: 1, then: [
              { c: 'nagi', e: 'blush', t: "Dangerous thing to say to me, Parcel. I want everything. Always. Ask the takoyaki man." } ] },
            { t: "I kind of had plans.", aff: -1, then: [
              { c: 'nagi', e: 'surprised', t: "Cancel them! ...Unless they're important. Are they important?" },
              { c: 'nagi', e: 'sad', t: "...Okay. Next Sunday. I'm writing it on my arm in marker so you can't escape." } ] }
          ] }
        ],
        [
          { n: "Nagi has stolen your Otter Express jacket again. The sleeves cover her hands." },
          { c: 'nagi', e: 'love', t: "Your jacket smells like two-stroke fuel and that awful vending machine coffee. I love it." },
          { c: 'nagi', e: 'blush', t: "I mean. It's warm. It's a warm jacket. Objectively. I'm talking about the jacket." }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Hey. When you think of me. The first word that pops into your head. What is it?" },
          { choice: [
            { t: "Mine.", aff: 3, then: [
              { c: 'nagi', e: 'surprised', t: "Wh-- Parcel! You can't just-- in PUBLIC--" },
              { c: 'nagi', e: 'love', t: "...Say it again. Quieter. No, louder. No-- just say it again." } ] },
            { t: "Brave.", aff: 2, then: [
              { c: 'nagi', e: 'blush', t: "...Brave. Huh. I'll keep that one. In the dry box. With the important stuff." } ] },
            { t: "Hungry.", aff: 1, then: [
              { c: 'nagi', e: 'happy', t: "Fair! Unfair, but fair! I'm hungry right now, actually. You're a genius." } ] }
          ] }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Dad used to say the sea keeps everything. I used to think that was the saddest thing in the world." },
          { c: 'nagi', e: 'love', t: "Now I think it means it keeps the good stuff too. Like today. Today's going in the sea. The deep part. Where it's safe." }
        ],
        [
          { c: 'nagi', e: 'neutral', t: "Teach me something. Delivery stuff. Anything. I want to know what your days are like when I'm underwater." },
          { choice: [
            { t: "The shortcut through the old subway vent.", aff: 2, then: [
              { c: 'nagi', e: 'surprised', t: "There's a SHORTCUT through-- Parcel, you've been holding out on me! Show me. Right now. I'm getting in your boat." } ] },
            { t: "How to make Granny Ume smile.", aff: 2, then: [
              { c: 'nagi', e: 'happy', t: "That's impossible. Nobody can-- wait, you can? What's the trick? Is it eels? It's eels, isn't it." } ] },
            { t: "Nah, it's boring stuff.", aff: -1, then: [
              { c: 'nagi', e: 'angry', t: "Boring to YOU! I want the boring stuff, Parcel. That's the whole point. Your boring stuff is my favourite stuff." } ] }
          ] }
        ]
      ]
    ],

    weekdayTalk: [
      [
        { c: 'nagi', e: 'happy', t: "Parcel! Lane three's mine, lane four's yours, lane five's for my snacks. Don't splash lane five." }
      ],
      [
        { n: "Nagi clicks a stopwatch as you surface, gasping." },
        { c: 'nagi', e: 'surprised', t: "One minute four! ...Okay. Okay, that's actually good." },
        { c: 'nagi', e: 'happy', t: "Don't let it go to your head. Your head's big enough already. Aerodynamically, I mean." }
      ],
      [
        { c: 'nagi', e: 'angry', t: "Kick from the hips, not the knees! You swim like a folding chair!" },
        { c: 'nagi', e: 'happy', t: "A cute folding chair. But still." }
      ],
      [
        { c: 'nagi', e: 'neutral', t: "I ate right before swimming. Everybody says wait thirty minutes. I waited eleven." },
        { c: 'nagi', e: 'happy', t: "I live dangerously, Parcel. On the edge. Of a cramp." }
      ],
      [
        { c: 'nagi', e: 'happy', t: "Race you to the orange buoy! Loser carries the tanks!" },
        { n: "She wins by four body lengths. Then she carries the tanks anyway, because you are holding them wrong." }
      ],
      [
        { c: 'nagi', e: 'neutral', t: "Did you know this training canal used to be a road? Bus route 88. Sometimes I swim the whole route." },
        { c: 'nagi', e: 'happy', t: "No stop button though. I just yell 'NEXT STOP' at the fish." }
      ]
    ],

    gifts: {
      love: ['takoyaki', 'goggles', 'r_helmet', 'r_compass'],
      like: ['melonpan', 'cake', 'wrench', 'omamori', 'plush', 'r_coin', 'r_bottlecap', 'r_sign', 'r_toy'],
      dislike: ['perfume', 'tea', 'book', 'starchart'],
      lines: {
        love: [
          "WHAT. For me? Parcel. Parcel, this is-- I'm gonna cry. I'm not gonna cry. I'm crying a medium amount.",
          "You actually get me. Nobody gets me! Thanks. Seriously. Bubbles up, Parcel.",
          "I'm keeping this forever. In the boat. In the dry box. With the important stuff."
        ],
        like: [
          "Ooh! Nice! You know what's good, Parcel!",
          "Ha! For me? Cheers! I'm not sharing it, though. Okay, maybe a bit."
        ],
        neutral: [
          "Oh! A thing! Thanks! I'll... find a use for it. Probably. Eventually.",
          "Huh. Okay! Thanks, Parcel. Weird choice. I like weird."
        ],
        dislike: [
          "Uh... thanks? Is this for me, or did you mix up a delivery?",
          "Oh. Wow. That's. Hm. ...Can I trade this for food? No offence. Some offence."
        ],
        birthday: [
          "You remembered my birthday?! Nobody remembers! Half the time I don't remember! Parcel!",
          "A birthday present! For me! Okay, today's officially the best day. I'm eating three cakes. As a statement."
        ]
      }
    },

    dates: {
      spots: { market: 2, observatory: 1, wheel: 0, cinema: -1, arcade: 2, rooftop: 0, shrine: -1, ginza: -2, divepoint: 2 },
      arrive: {
        2: ["Oh, here?! This is MY kind of place! Good call, Parcel! Best call!", "Yesss! Perfect! I'm already having the best day and we just got here!"],
        1: ["Ooh, nice! I haven't been here in forever!", "Good pick! Is there food? There's always food somewhere. I'll find it."],
        0: ["Okay! Sure! What do people do here? Show me. I'll copy you.", "Huh. Never thought of coming here. Let's see what it's got!"],
        '-1': ["Oh... this place. Okay. I'll try not to fidget. I'm fidgeting. Sorry.", "Mm. Lot of sitting still, huh. That's fine. Totally fine. Is there a snack bar?"],
        '-2': ["Uh. Are you sure? I feel like I'm gonna break something expensive just by breathing.", "Parcel... everybody here is looking at my hoodie. Let's be quick, yeah?"]
      },
      questions: [
        { q: "Quick! If you could only eat one thing forever, takoyaki or yakisoba?", e: 'neutral', a: [
          { t: "Both. Alternating days.", v: 2, r: "Big brain! Rule-breaker! That's what I'd do! That's what I DO!", re: 'happy' },
          { t: "Takoyaki.", v: 1, r: "Solid. Respectable. You'd survive. Barely.", re: 'neutral' },
          { t: "I'm not that into food.", v: -2, r: "Not... into... food. I don't know how to talk to you right now.", re: 'surprised' } ] },
        { q: "Could you beat me in a race to the end of this pier?", e: 'happy', a: [
          { t: "Let's find out. Now.", v: 2, r: "YES! Go! No, wait, I wasn't ready! Go NOW!", re: 'happy' },
          { t: "Easily.", v: 1, r: "Oho! Big talk! I like big talk. I like flattening big talk even more.", re: 'happy' },
          { t: "No way, you'd crush me.", v: -1, r: "Booo. At least pretend you'd fight back. Where's the fun in a sure thing?", re: 'neutral' } ] },
        { q: "What do you think about when you're out on the water at night?", e: 'neutral', a: [
          { t: "What's down there under the boat.", v: 2, r: "Right?! Whole streets. Whole lives. Just sitting there in the dark, waiting. I think about that all the time.", re: 'happy' },
          { t: "Nothing. That's the nice part.", v: 1, r: "Huh. Yeah. The quiet's nice. I'm bad at quiet. I'm getting better.", re: 'neutral' },
          { t: "Fuel costs, mostly.", v: 0, r: "Ha! Spoken like an Otter Express lifer. Granny Ume's got you already.", re: 'happy' } ] },
        { q: "Be honest. Do I eat too much?", e: 'neutral', a: [
          { t: "It's terrifying. I respect it.", v: 2, r: "Ha! Terrifying! That's going on the T-shirt too. It's a long T-shirt.", re: 'happy' },
          { t: "I never really noticed.", v: -1, r: "You never... I had nine skewers in front of me, Parcel. Nine. You were there.", re: 'surprised' },
          { t: "No! You eat like a little bird!", v: -2, r: "A bird? A PELICAN, maybe. Don't lie to make me feel good. It makes me feel weird.", re: 'angry' } ] },
        { q: "If you found a pre-flood treasure, would you sell it or keep it?", e: 'neutral', a: [
          { t: "Find out who it belonged to.", v: 2, r: "...Yeah. Me too. Every coin was in somebody's pocket once. I try to remember that.", re: 'blush' },
          { t: "Keep it. It's a story.", v: 1, r: "A story! Nice. My boat's full of stories. Also rust.", re: 'happy' },
          { t: "Sell it and buy a faster boat.", v: 0, r: "Practical! Kind of a pirate thing to say, though. I'm into it. A bit.", re: 'neutral' } ] },
        { q: "What's scarier: deep water, or a quiet room full of people looking at you?", e: 'neutral', a: [
          { t: "The quiet room. Every time.", v: 2, r: "RIGHT?! Water's easy! Water doesn't care what you're wearing!", re: 'happy' },
          { t: "Deep water.", v: 0, r: "Ha! Dry-lander. That's okay. I'll hold your hand. Down there. Professionally.", re: 'neutral' },
          { t: "Neither. I'm fearless.", v: -1, r: "Liar. Your ears just went pink. I told you I can tell.", re: 'neutral' } ] },
        { q: "If you had a boat, what would you name it?", e: 'happy', a: [
          { t: "Something to eat. The Gyoza.", v: 2, r: "The GYOZA! Perfect! Every boat should be named after food. Boats are just floating lunchboxes.", re: 'happy' },
          { t: "After somebody important to me.", v: 1, r: "...Yeah. That's a good reason. A boat with a person's name keeps them around a bit.", re: 'sad' },
          { t: "Something cool. Leviathan.", v: 0, r: "Leviathan! Ooh, scary. It'll be the most frightening water-taxi in Koto.", re: 'happy' } ] },
        { q: "Do you think I'd look weird in a skirt?", e: 'blush', a: [
          { t: "You'd look like Nagi in a skirt. So, good.", v: 2, r: "...Like me. In a skirt. Huh. Okay. Good. That's... the answer I wanted and didn't know it.", re: 'blush' },
          { t: "You'd look great, of course!", v: 0, r: "You answered that really fast. Like you'd say it to anybody. ...Thanks, though.", re: 'neutral' },
          { t: "Kind of, yeah.", v: -2, r: "...Right. Ha. Yeah. Me too. That's what I figured.", re: 'sad' } ] },
        { q: "What's your best skill, Parcel? And don't say 'delivering'.", e: 'neutral', a: [
          { t: "Cooking.", v: 2, r: "Cooking?! Marry me! Kidding! Kidding. ...Cook for me. That one's not a joke.", re: 'love' },
          { t: "Delivering.", v: 1, r: "You absolute menace. I said don't say it! ...Okay, that was a little funny.", re: 'happy' },
          { t: "Listening, I think.", v: 0, r: "Huh. Good one to have. Lucky for you, I talk enough for both of us.", re: 'neutral' } ] },
        { q: "Morning person or night person?", e: 'neutral', a: [
          { t: "Morning. Sunrise on the canals.", v: 2, r: "Yes! First light on the water, nobody else around, everything pink. Best time to dive. Best time for anything.", re: 'happy' },
          { t: "Night. Radio Minamo and a cold drink.", v: 1, r: "Ooh, DJ Kurage gang! I fall asleep to her every night. Don't tell her. She'd be weird about it.", re: 'happy' },
          { t: "Whichever one gets more sleep.", v: 0, r: "Ha! Fair. You do look tired. Like a parcel that's been sat on.", re: 'neutral' } ] },
        { q: "If I disappeared for a week... would you notice?", e: 'sad', a: [
          { t: "I'd come looking. Every day.", v: 2, r: "...Yeah? Okay. Okay. Good. Don't make a big thing of it. I'm not making a big thing of it.", re: 'blush' },
          { t: "Daigo would tell me.", v: -1, r: "Daigo. Right. Good old Daigo. ...Bet he would.", re: 'sad' },
          { t: "Probably not right away.", v: -2, r: "Ha. Yeah. Nobody does, right away. That's kind of the problem.", re: 'sad' } ] },
        { q: "Arm wrestle. Right now. Loser buys melon bread.", e: 'happy', a: [
          { t: "You're on.", v: 2, r: "That's what I like to hear! Elbow down! ...Ha! Melon bread! Two of them!", re: 'happy' },
          { t: "Can I use both arms?", v: 1, r: "...Yes, actually. Go on. Use both. I'm curious. ...HA! Still won!", re: 'happy' },
          { t: "I don't fight girls.", v: -2, r: "Oh, you don't fight 'girls'. Wow. Didn't know I was so breakable.", re: 'angry' } ] },
        { q: "What do you think people see when they look at me?", e: 'neutral', a: [
          { t: "Somebody they want to keep up with.", v: 2, r: "...Huh. Keep up with. I like that. Better than 'oh, that's just Kaizuka.'", re: 'blush' },
          { t: "A great dive buddy.", v: -1, r: "Ha. Yeah. Everybody's great dive buddy. ...Yeah.", re: 'sad' },
          { t: "Mostly the hair. It's very orange.", v: 1, r: "HA! It IS very orange! You can see it from the seawall. It's a safety feature!", re: 'happy' } ] }
      ],
      end: {
        great: ["Today was SO good. Top three days. Top two! Don't tell the other days!", "Hey, Parcel... thanks. For real. Let's do it again. Soon. Like, tomorrow-soon."],
        good: ["That was fun! I'm starving, but fun! Bubbles up, Parcel!", "Good day! Call me. Or yell across the canal, I'll hear you. Everyone will."],
        bad: ["Huh. Kinda flat today, huh? Like soda left open overnight. ...See ya.", "I'm gonna go dive for a bit. Clear my head. Bye, Parcel."]
      }
    },

    phone: {
      hello: ["Kaizuka here! Make it quick, I'm eating!", "Parcel! What's up? Do you need rescuing? I'm good at rescuing."],
      accept: [
        "Yes! Totally! I'll be early! I'm always early! Except when I'm late!",
        "Heck yeah! It's a date! I mean-- it's a plan. Same thing. Different thing. See you!",
        "You bet! I'll bring snacks. You bring more snacks. Then we combine them."
      ],
      decline: [
        "Aw, no can do, Parcel. Tide's weird that day and I've got a salvage job.",
        "Sorry! I promised the dock crew I'd help haul up a fridge. Long story. Big fridge.",
        "Can't this time! But ask again, okay? Don't stop asking. That's an order."
      ],
      chat: [
        "Did you hear? Someone found a whole grand piano on Sunken Street. No way to lift it. A school of mackerel lives in it now. Very musical mackerel.",
        "I tried to cook last night. The smoke alarm said something to me. I didn't know they could be rude.",
        "Radio Minamo's on. DJ Kurage just said 'stay dry, stay weird.' That's my life motto now. Tattoo it on me."
      ]
    },

    invite: {
      accept: ["A festival? With you? Obviously yes! I'm gonna eat one of everything!", "Yeah! I'm in! Pick me up at the dock. I'll be the loud one!"],
      decline: ["Ah... I already promised the dive crew. Sorry, Parcel. Next one, yeah?", "Can't, sorry. Got a thing. A family thing. Sort of. Next time!"]
    },

    events: [
      // ---------------------------------------------------------------- 1
      { id: 'nagi_1', title: 'The Tako Trial', where: 'market', minAff: 8, after: null,
        script: [
          { bg: 'market', time: 'day' },
          { bgm: 'festival' },
          { n: "A crowd has packed itself onto the rooftops around a takoyaki boat. A bedsheet banner flaps over it: TEN-MINUTE TAKO TRIAL. WINNERS EAT FREE FOR A MONTH." },
          { c: 'nagi', e: 'happy', t: "Parcel! There you are! You're my partner. Teams of two, ten minutes, most takoyaki wins. Don't argue." },
          { c: 'me', t: "Where's your actual partner?" },
          { c: 'nagi', e: 'angry', t: "Daigo bailed! He says Chikuwa has a cough. Otters don't cough! That otter is FINE! I saw him eat a crab an hour ago!" },
          { n: "Across the folding table, two broad salvage men in matching headbands are cracking their knuckles. The bigger one grins at Nagi." },
          { n: "'Oi, Kaizuka,' he calls. 'Brought a delivery {boy} to carry you home after? Smart. Last year you couldn't stand up.'" },
          { c: 'nagi', e: 'neutral', t: "That's Kenta. Hamada Salvage. Big mouth, bigger stomach. The only guy on the canals who's ever come close to my record." },
          { c: 'nagi', e: 'happy', t: "Last year he beat me by ONE BALL. I've been thinking about that one ball for twelve months, Parcel. I dream about it." },
          { n: "The takoyaki man, who has no teeth and does not need any, rings a bicycle bell." },
          { sfx: 'chime' },
          { fx: 'flash' },
          { c: 'nagi', e: 'angry', t: "GO GO GO!" },
          { choice: [
            { t: "Eat like your life depends on it.", aff: 6, flag: 'nagi_rival', stat: { fitness: 1 }, then: [
              { n: "You eat. You eat past comfort, past dignity, into a strange calm place beyond flavour. The octopus is everywhere. You are the octopus." },
              { n: "Nagi glances sideways, sees you keeping pace, and lights up like a harbour beacon." },
              { c: 'nagi', e: 'happy', t: "Look at you GO! You're a monster! You're a beautiful monster! Don't stop!" },
              { sfx: 'fanfare' },
              { n: "When the bell rings, the count is Nagi thirty-four, you eleven. Kenta's team: forty-four. You won by a single ball." },
              { c: 'nagi', e: 'happy', t: "ONE BALL! ONE BALL, KENTA! HOW DOES IT FEEL! HOW DOES IT TASTE!" },
              { n: "You excuse yourself, very calmly, and go and have a quiet moment with a rooftop tomato planter." },
              { c: 'nagi', e: 'happy', t: "Parcel. You didn't hold back. Not even a little. Nobody ever goes all-out against me. They all go easy 'cause I'm-- 'cause." },
              { c: 'nagi', e: 'blush', t: "...That was the most fun I've had all year. Even the planter part. Especially the planter part." } ] },
            { t: "Pace yourself and let her carry the team.", aff: 2, then: [
              { n: "You eat at a sensible, human speed. Nagi eats like a dropped anchor. It is not quite enough." },
              { n: "When the bell rings, Kenta's team wins by two balls. He does a dance that should be illegal." },
              { c: 'nagi', e: 'angry', t: "Two! Two balls, Parcel! I could see you being sensible! Nobody wins anything by being sensible!" },
              { c: 'nagi', e: 'happy', t: "...Next year. Next year we train. I'm putting you on a programme. It's mostly dumplings." } ] },
            { t: "Be her cheering section instead.", aff: -2, then: [
              { n: "You stand behind her and cheer. Nagi eats for two. It is heroic. It is not allowed." },
              { n: "The takoyaki man disqualifies her team at minute four for 'having a spectator in the eating position'." },
              { c: 'nagi', e: 'angry', t: "Moral support isn't a SCORE, Parcel! You can't eat cheering!" },
              { c: 'nagi', e: 'neutral', t: "...You've got a good cheering voice, though. Very loud. I'll give you that." } ] }
          ] },
          { bgm: 'town' },
          { n: "Later. Nagi is lying on a bench with her hoodie unzipped and her hands folded on her stomach like a satisfied walrus." },
          { c: 'nagi', e: 'neutral', t: "My dad held the record before me, you know. Fifty-two. Nobody's touched it. Not even Kenta." },
          { c: 'nagi', e: 'happy', t: "One day. One day I'll eat fifty-three and then I'll never eat again. Until dinner." },
          { c: 'nagi', e: 'happy', t: "Bubbles up, Parcel. Thanks for coming. Seriously." }
        ] },

      // ---------------------------------------------------------------- 2
      { id: 'nagi_2', title: 'Hundred Yen', where: 'divepoint', minAff: 18, stats: { fitness: 25 }, after: 'nagi_1',
        script: [
          { bg: 'divepoint', time: 'day' },
          { bgm: 'town' },
          { n: "The Sazae-maru rocks over the clear green water of Sunken Street. Ten metres below, a traffic light blinks red, green, red." },
          { n: "Somebody wired it to a solar buoy years ago as a joke, and nobody has had the heart to switch it off." },
          { c: 'nagi', e: 'happy', t: "Okay, Parcel! Your first proper salvage dive! Mask, fins, regulator, snack for after. The snack is the most important." },
          { c: 'nagi', e: 'neutral', t: "Rules. Stay where I can see you. Don't touch anything orange and spiky. Don't put your hand in the vending machine. Hundred Yen lives there." },
          { c: 'nagi', e: 'neutral', t: "We can't talk down there, so: signals. Finger and thumb in a circle is OK. Thumb up is going up. Flat hand wobbling is problem." },
          { n: "Then, very seriously, she rubs her stomach in slow circles." },
          { c: 'nagi', e: 'happy', t: "And this means 'I'm hungry.' I invented it. Nobody else uses it. Cowards, all of them." },
          { c: 'me', t: "When would you ever need to say that underwater?" },
          { c: 'nagi', e: 'happy', t: "Constantly, Parcel. Constantly." },
          { flag: 'nagi_signal' },
          { sfx: 'splash' },
          { hide: true },
          { n: "The water closes over your head and the whole noisy city switches off like a radio." },
          { n: "Below you is a street. Shop signs furred with weed. A bicycle wearing a coat of mussels. A crossing sign with the little green man still walking, forever." },
          { n: "And there's the vending machine: pink and orange and purple with coral, like a birthday cake somebody forgot at the bottom of the sea." },
          { n: "Nagi swims like she's walking home from school. She points at everything. Look. Look. Look at this. Look." },
          { n: "She digs in the silt by a drowned bus stop and comes up holding a coin. A 500-yen piece, gold-brown with age. She holds it out to you." },
          { choice: [
            { t: "Rub your stomach in slow circles.", aff: 5, then: [
              { n: "Nagi stares at you through her mask. Then she laughs so hard a whole silver chandelier of bubbles pours out of her regulator." },
              { sfx: 'splash' },
              { show: 'nagi', e: 'happy' },
              { c: 'nagi', e: 'happy', t: "You used my SIGN! Nobody's ever used my sign! Not once! In six years!" },
              { c: 'nagi', e: 'blush', t: "You're the first. Ha. Okay. Okay, I'm buying lunch. Two lunches. You earned two lunches." } ] },
            { t: "Make the OK sign.", aff: 2, then: [
              { n: "Nagi makes the OK sign back, twice, very emphatically, and presses the coin into your glove." },
              { sfx: 'splash' },
              { show: 'nagi', e: 'happy' },
              { c: 'nagi', e: 'happy', t: "Not bad for a dry-lander! You didn't panic once! Well, once. When the eel. But the eel was rude." } ] },
            { t: "Reach into the vending machine.", aff: -2, then: [
              { n: "Something with a beak and an attitude bites your finger. Nagi grabs you by the tank strap and hauls you away like a sack of rice." },
              { sfx: 'splash' },
              { show: 'nagi', e: 'angry' },
              { c: 'nagi', e: 'angry', t: "What did I SAY! One rule! Hundred Yen has a family to feed, Parcel!" },
              { c: 'nagi', e: 'happy', t: "...Okay, your face was really funny though." } ] }
          ] },
          { c: 'nagi', e: 'neutral', t: "First find's yours. Dive rule. Keep it in your pocket and the sea owes you one." },
          { item: 'r_coin' },
          { n: "She sits on the gunwale, wringing out her hair, looking at the water the way other people look at a house they used to live in." },
          { c: 'nagi', e: 'neutral', t: "The old guys at the dock say I dive just like my dad. I can never tell if that's a compliment or a warning." },
          { c: 'me', t: "Your dad was a diver?" },
          { c: 'nagi', e: 'sad', t: "...Yeah. Yeah, he was." },
          { c: 'nagi', e: 'happy', t: "Hey, look at the tide! Time to go! Hold on to something, the engine kicks like a mule!" }
        ] },

      // ---------------------------------------------------------------- 3
      { id: 'nagi_3', title: 'Iron Kaizuka', where: 'dock', minAff: 30, after: 'nagi_2',
        script: [
          { bg: 'dock', time: 'evening' },
          { bgm: 'town' },
          { n: "Evening at the Otter Express pier. Nagi is hosing down her tanks while Granny Ume argues with an old man in a fisherman's cap about a mooring fee." },
          { n: "The old man spots Nagi and his face goes soft in a way that is somehow worse than shouting." },
          { n: "'Tetsu's girl,' he says, loud enough to carry. 'Still diving the Shibuya side? Your old man would skin you alive.'" },
          { c: 'nagi', e: 'happy', t: "Evening, Hamada-san! Nice cap! Is it new? It looks new." },
          { c: 'ume', t: "Hamada. Your boat is leaking on my pier. Go and leak somewhere else." },
          { n: "The old man goes. Granny Ume watches him leave, then turns to you and taps your chest with one finger, hard." },
          { c: 'ume', t: "You. Make sure she eats something tonight. Not the usual amount. A normal amount. That's how you'll know." },
          { bgm: 'sad' },
          { n: "Nagi turns the hose off. She sits down on the edge of the pier with her feet over the water and doesn't say anything at all." },
          { n: "You have never heard Nagi not say anything at all." },
          { choice: [
            { t: "Sit down next to her. Say nothing.", aff: 6, then: [
              { n: "You sit. A water-bus goes by, lit up like a lantern. Somewhere a radio is playing Radio Minamo's evening request hour." },
              { n: "Two songs go by. Then three." },
              { c: 'nagi', e: 'sad', t: "...You're really good at that. The quiet thing. I hate it. Don't stop." } ] },
            { t: "Ask who Tetsu is.", aff: 2, then: [
              { c: 'nagi', e: 'neutral', t: "Straight in, huh. No warm-up. Okay. Okay, fine. Fair." } ] },
            { t: "Try to cheer her up with a joke.", aff: -1, then: [
              { c: 'nagi', e: 'happy', t: "Ha. Yeah. Good one, Parcel." },
              { n: "She laughs at exactly the right moment. It is the loneliest sound you have heard all week." },
              { c: 'nagi', e: 'sad', t: "...Sorry. I'll tell you. Just. Don't make it funny yet. It's not funny yet." } ] }
          ] },
          { c: 'nagi', e: 'neutral', t: "Tetsuo Kaizuka. Iron Kaizuka. Best salvage diver on the canals. Everybody says so. They're right. It's annoying." },
          { c: 'nagi', e: 'happy', t: "He dove in an antique copper helmet. The old kind with the round windows. He rigged a modern regulator into it. Tourists went nuts." },
          { c: 'nagi', e: 'neutral', t: "Everybody else thought he was crazy. He said a helmet that old had seen more of the sea than he had, so it could show him around." },
          { c: 'nagi', e: 'sad', t: "Six years ago he went down on the Shibuya side. By the old station. Clear day, flat water. The current turned forty minutes early." },
          { c: 'nagi', e: 'sad', t: "He didn't come up." },
          { c: 'nagi', e: 'sad', t: "They found the Sazae-maru with the anchor down and his lunchbox on the seat. Two onigiri. He always packed two. One salmon one, for me, for after." },
          { c: 'nagi', e: 'neutral', t: "They never found the helmet. Or him. Everybody says the sea keeps everything. So I keep looking. Every weekend. Shibuya side." },
          { c: 'nagi', e: 'neutral', t: "The dock guys think I'm diving for coins. Let them." },
          { flag: 'nagi_knows_dad' },
          { n: "She stands up suddenly and slaps her own cheeks, hard, twice. The little plaster on her cheek comes half unstuck." },
          { c: 'nagi', e: 'happy', t: "Okay! That's enough heavy for one night. I'm starving. You're buying, since you made me talk." },
          { c: 'me', t: "A normal amount?" },
          { c: 'nagi', e: 'surprised', t: "...Did Granny tell you to say that?" },
          { c: 'nagi', e: 'happy', t: "Fine! A NORMAL amount! One bowl! One! ...With a side. Sides don't count." }
        ] },

      // ---------------------------------------------------------------- 4
      { id: 'nagi_4', title: 'One of the Guys', where: 'market', minAff: 42, after: 'nagi_3',
        script: [
          { bg: 'market', time: 'night' },
          { bgm: 'night' },
          { n: "The ferry-market at night: paper lanterns strung between rooftops, ramen boats steaming, a rewired neon sign that used to say PHARMACY and now says PHA MAC." },
          { n: "You find Nagi at the end of a ramen-boat counter. Three empty bowls are stacked in front of her. A fourth is on its way." },
          { c: 'nagi', e: 'happy', t: "Oh! Parcel! Hey! Sit, sit. Want a bowl? I'm buying. I'm celebrating!" },
          { c: 'me', t: "What are we celebrating?" },
          { c: 'nagi', e: 'happy', t: "Kenta's got a date! With Saki, from the flower boat! She's so pretty, Parcel. Actually pretty. Her hair does a thing. A swishy thing." },
          { c: 'nagi', e: 'happy', t: "He asked me how to ask her out. Me! I told him to bring sea-glass and not to talk about bilge pumps. It worked! I'm a genius!" },
          { n: "She laughs. It goes on one beat too long, like a boat engine that won't quite cut out." },
          { c: 'nagi', e: 'neutral', t: "He's been asking me for advice about girls since we were sixteen. You know why he asks me? Because I'm not one. Not to them." },
          { c: 'nagi', e: 'sad', t: "I'm Kaizuka. I'm the one who can lift the compressor on her own. I'm everybody's buddy. I'm nobody's... whatever the other word is." },
          { c: 'nagi', e: 'sad', t: "Dad raised me on the boat with five salvage guys. I learned to swear before I learned to swim. Nobody ever told me how to be the other thing." },
          { c: 'nagi', e: 'happy', t: "It's fine! Buddies are great! Buddies get invited to stuff! Buddies get ramen!" },
          { n: "The fourth bowl arrives. She doesn't touch it." },
          { choice: [
            { t: "\"Kenta has no taste. I'd have noticed.\"", aff: 7, flag: 'nagi_noticed', then: [
              { c: 'nagi', e: 'surprised', t: "You'd... what? You'd have noticed what?" },
              { c: 'me', t: "You. Not the compressor. You." },
              { n: "Nagi stares at you. Then she pulls her hood up and yanks the drawstrings until only her nose is showing." },
              { c: 'nagi', e: 'blush', t: "Shut up. Eat your ramen. Don't look at me." },
              { c: 'nagi', e: 'blush', t: "...Okay, you can look a little bit. From the side. Through the steam." } ] },
            { t: "Split the fourth bowl with her.", aff: 4, then: [
              { n: "You take a second pair of chopsticks and pull the bowl into the middle of the counter. She watches you do it." },
              { c: 'nagi', e: 'neutral', t: "...Yeah. Okay. Half each." },
              { c: 'nagi', e: 'happy', t: "Thanks for not saying something stupid. Everybody always says something stupid." } ] },
            { t: "\"Being one of the guys is a compliment!\"", aff: -5, then: [
              { c: 'nagi', e: 'sad', t: "...Yeah. Thanks, Parcel. That's exactly what they all say." },
              { n: "She puts money on the counter, enough for both of you, and goes. She leaves the fourth bowl full." },
              { n: "The ramen man looks at the bowl, then at you, and shakes his head very slowly." },
              { n: "In all the years he has served Nagi Kaizuka, he tells you, she has never once left noodles in a bowl." } ] }
          ] }
        ] },

      // ---------------------------------------------------------------- 5
      { id: 'nagi_5', title: 'Squall Line', where: 'dock', minAff: 52, after: 'nagi_4',
        script: [
          { bg: 'dock', time: 'evening' },
          { bgm: 'tension' },
          { fx: 'rain' },
          { n: "The squall comes in sideways off the bay without asking anybody. Otter Express boats slam against the pier like dogs on short leashes." },
          { c: 'daigo', e: 'surprised', t: "CHIKUWA! He went after a fish crate! He's out past the breakwater! CHIKUWA, COME BACK, IT'S NOT EVEN GOOD FISH!" },
          { n: "Out in the grey chop, a small brown head clings to a drifting crate. The current is dragging it toward the spillway under the old expressway pylons." },
          { fx: 'shake' },
          { c: 'nagi', e: 'angry', t: "Hold my hoodie!" },
          { sfx: 'splash' },
          { n: "She is in the water before Daigo finishes screaming. No fins. No mask. Just a streak of orange going straight out into the storm." },
          { choice: [
            { t: "Grab a coil of rope and run along the breakwater.", aff: 5, then: [
              { n: "You run. The concrete is slick with spray. At the end of the breakwater you plant your feet and throw the rope as far as you have ever thrown anything." },
              { n: "A hand comes up out of the chop and grabs it. You pull. Daigo grabs your waist and pulls too." },
              { c: 'nagi', e: 'happy', t: "LINE TENDER! You were my line tender! That's the most important job! Dad always said that!" } ] },
            { t: "Dive in after her.", aff: 1, then: [
              { sfx: 'splash' },
              { n: "The water is a fist. You make it ten metres before the current spins you around. A hand grabs your collar. It's Nagi, with an otter on her chest." },
              { c: 'nagi', e: 'angry', t: "Two people in the water is TWICE the problem, Parcel! Somebody stays on the pier! That's rule one of rescue!" } ] },
            { t: "Yell at her to come back.", aff: -2, then: [
              { n: "You yell until your throat hurts. If she hears you, she gives no sign. The wind tears the words into strips." },
              { n: "Somehow, minutes later, she is crawling back up the ladder with an otter on her chest. Your voice is gone." } ] }
          ] },
          { sfx: 'heart' },
          { n: "Chikuwa, soaked and furious, climbs off Nagi and presents her with a single wet pebble. Then he bites Daigo." },
          { c: 'daigo', e: 'sad', t: "Nagi. Nagi, I owe you... everything. My boat. My firstborn. Half my lunch for a year. A third. Okay, a quarter." },
          { bgm: 'tender' },
          { n: "Later, under the Otter Express awning, she sits wrapped in a grey blanket that smells of engine oil. The rain drums on the corrugated roof." },
          { n: "Her hands are shaking. She sees you see it, and tucks them under her arms." },
          { c: 'nagi', e: 'happy', t: "It's the cold. Totally the cold. Brr. Look at me. Freezing. Ha." },
          { c: 'nagi', e: 'sad', t: "...It's not the cold." },
          { c: 'nagi', e: 'sad', t: "The current back there turned early. It grabbed my legs, and for one second I thought, oh. Oh, so this is what it was like. For him." },
          { c: 'nagi', e: 'sad', t: "I wasn't scared of dying. I was scared it'd be quick and boring and nobody would ever know what I was thinking at the end." },
          { choice: [
            { t: "Put your arm around her.", aff: 6, flag: 'nagi_storm', then: [
              { n: "She goes stiff as a mooring post. Then, slowly, all at once, she leans into you." },
              { c: 'nagi', e: 'blush', t: "...You're warm. You're like one of those heated toilet seats in Upper Ginza." },
              { c: 'nagi', e: 'blush', t: "That's a compliment! They're luxury items! ...Don't move. Just for a bit. Until my hands stop." },
              { n: "It takes a long time for her hands to stop. You don't move." } ] },
            { t: "\"What you did out there was amazing.\"", aff: 2, then: [
              { c: 'nagi', e: 'neutral', t: "Yeah. Everybody'll say that tomorrow. 'Kaizuka, crazy as her old man.' They'll buy me drinks." },
              { c: 'nagi', e: 'sad', t: "...Thanks, though. You said it like you meant me. Not him." } ] },
            { t: "\"Promise me you'll never do that again.\"", aff: -2, then: [
              { c: 'nagi', e: 'angry', t: "You don't get to ask me that. Nobody gets to ask me that." },
              { c: 'nagi', e: 'sad', t: "...Sorry. I know you meant it nice. It's just the exact thing nobody could make him promise either." } ] }
          ] },
          { fx: 'norain' },
          { n: "Granny Ume appears with a thermos of miso soup and sets it down beside Nagi without a word. Then she says one word." },
          { c: 'ume', t: "Rope." },
          { c: 'nagi', e: 'happy', t: "...Yes, Granny. Next time, rope." }
        ] },

      // ---------------------------------------------------------------- 6
      { id: 'nagi_6', title: 'The Last Page', where: 'divepoint', minAff: 60, after: 'nagi_5',
        script: [
          { bg: 'divepoint', time: 'evening' },
          { bgm: 'tender' },
          { n: "The Sazae-maru rides at anchor over the Shibuya side. The sun is going down behind a drowned office tower, setting its windows on fire one floor at a time." },
          { n: "Nagi is in the little cabin with a fat, warped notebook in a ziplock bag. She takes it out like it might bite." },
          { c: 'nagi', e: 'neutral', t: "This is Dad's dive log. Every dive he ever did. Depth, time, vis, what he found, and what he ate after." },
          { c: 'nagi', e: 'happy', t: "Every single one. 'Fried horse mackerel. Excellent.' 'Curry. Too sweet. Ate it anyway.' 'Nagi stole my egg. Proud of her.'" },
          { c: 'nagi', e: 'neutral', t: "This is the last page." },
          { n: "The handwriting is blocky and cheerful. SHIBUYA. STATION, EAST CONCOURSE. FOR N's BIRTHDAY. BRING TWO." },
          { c: 'nagi', e: 'sad', t: "My birthday was four days later. I turned fifteen. I still don't know what he was going down there to get me." },
          { c: 'nagi', e: 'neutral', t: "The east concourse roof came down in the storm of '84. There's a gap now. I'm almost sure there's a way in. I've found the edge of it." },
          { c: 'nagi', e: 'neutral', t: "But it's a two-person dive. A real one. Line, buddy, everything. You don't go into a place like that alone. That's how--" },
          { c: 'nagi', e: 'sad', t: "...That's how it happens." },
          { c: 'nagi', e: 'sad', t: "The dock guys would come. They'd come in a heartbeat. For Iron Kaizuka. I don't want them down there for him." },
          { c: 'nagi', e: 'blush', t: "I want somebody down there for me." },
          { choice: [
            { t: "\"I'll be your buddy. Whenever you're ready.\"", aff: 7, flag: 'nagi_promise', then: [
              { n: "She grabs your hand. Her grip is still a winch, but it's shaking a little, like a winch in a storm." },
              { c: 'nagi', e: 'happy', t: "Buddy! Ha! Yeah! Dive buddy!" },
              { c: 'nagi', e: 'blush', t: "...No. Not buddy. Something else. I don't know the word yet. I'll find it. I'm good at finding things." } ] },
            { t: "\"Are you sure you want to know what's down there?\"", aff: 3, flag: 'nagi_promise', then: [
              { c: 'nagi', e: 'neutral', t: "No. Not even a little. But I'm sure I want to stop wondering. Six years is a long time to hold your breath." },
              { c: 'nagi', e: 'blush', t: "...So. Will you come?" },
              { n: "You nod. She lets out a breath like she's been holding it since spring." } ] },
            { t: "\"Maybe it's time to let him go.\"", aff: -4, then: [
              { c: 'nagi', e: 'angry', t: "Let him GO? He's not a balloon, Parcel!" },
              { c: 'nagi', e: 'sad', t: "...Maybe you're right. Everybody's always right about this. Doesn't change the fact that I'm going down there." },
              { c: 'nagi', e: 'neutral', t: "With or without a buddy. Think about it. Please." } ] }
          ] },
          { c: 'nagi', e: 'neutral', t: "Okay. Then we train. The concourse is deep, and the way in is tight, and the swim back's a long one. I need you strong." },
          { c: 'nagi', e: 'happy', t: "Training canal. Every week. I'll time you. I'll yell at you. It'll be great. You'll hate it." },
          { n: "She tucks the logbook back into its bag, carefully, like putting a sleeping cat in a basket." }
        ] },

      // ---------------------------------------------------------------- 7
      { id: 'nagi_7', title: 'The Sundress', where: 'date', minAff: 68, after: 'nagi_6',
        script: [
          { n: "As the date winds down, Nagi grabs your sleeve." },
          { c: 'nagi', e: 'blush', t: "Wait. Don't go home yet. Come to the pier. Wait outside Granny's houseboat. Five minutes. Don't move. Don't peek." },
          { bg: 'dock', time: 'evening' },
          { bgm: 'tender' },
          { n: "It is closer to twenty minutes. From inside the houseboat comes thumping, a clatter, and Granny Ume saying 'arms UP, girl' several times." },
          { sfx: 'door' },
          { show: 'nagi', e: 'blush' },
          { n: "Nagi steps out in a sea-green sundress printed with tiny white sailboats. Her shoulders are up around her ears. Her goggles are still on her head." },
          { c: 'nagi', e: 'angry', t: "Don't. Laugh." },
          { c: 'ume', t: "It was mine. Before the water. I wore it to a dance on the eighth floor of a department store. If she spills soy sauce on it, I'll drown you both." },
          { sfx: 'door' },
          { c: 'nagi', e: 'blush', t: "Well? Say something. No. Don't. Yes. Say something." },
          { choice: [
            { t: "\"You look beautiful, Nagi.\"", aff: 6, flag: 'nagi_dress', then: [
              { c: 'nagi', e: 'surprised', t: "You said Nagi. Not Kaizuka. Not 'hey, you.' Nagi." },
              { c: 'nagi', e: 'love', t: "...Okay. Okay. I need to sit down. I need to sit down in a dignified way so I don't wreck Granny's dress." } ] },
            { t: "\"You forgot to take your goggles off.\"", aff: 4, flag: 'nagi_dress', then: [
              { n: "Her hand flies up to her head. She stares at the goggles like they betrayed her personally." },
              { c: 'nagi', e: 'surprised', t: "I FORGOT! Oh no. Oh no, I've been wearing them the whole-- Is it better? Off?" },
              { c: 'me', t: "It was great either way." },
              { c: 'nagi', e: 'love', t: "...Either way. Huh. Okay. Then I'm keeping them on. Half of me's diver. The other half's... trying something." } ] },
            { t: "\"Who are you and what have you done with Nagi?\"", aff: -3, then: [
              { c: 'nagi', e: 'happy', t: "Ha! Yeah. Right? I know. It's weird. It's so weird. I look like a lamp." },
              { c: 'nagi', e: 'sad', t: "I'll go change. Two minutes." },
              { n: "From the porthole of the houseboat, a rolled-up newspaper emerges, travels at speed, and hits you on the back of the head." } ] }
          ] },
          { bg: 'market', time: 'night' },
          { n: "You walk her the long way home along the canal walk. She is wearing borrowed sandals and walks like someone crossing a deck in a heavy swell." },
          { n: "On the third footbridge she wobbles. You catch her elbow." },
          { c: 'nagi', e: 'blush', t: "I can go thirty metres down a collapsed stairwell in the dark. I cannot walk ten metres in these. They're sabotage." },
          { c: 'nagi', e: 'neutral', t: "Is this what it's like? People looking at you like... like that. Like you're the thing they came to see." },
          { c: 'nagi', e: 'love', t: "It's scary. Like the first time you go below twenty metres. Everything goes a different colour and you can't tell if it's the light or you." },
          { c: 'nagi', e: 'happy', t: "...Don't tell the dock guys. Actually. Tell them. No. Don't. I'll decide by Thursday." }
        ] },

      // ---------------------------------------------------------------- 8
      { id: 'nagi_8', title: 'What the Sea Kept', where: 'divepoint', minAff: 76, stats: { fitness: 80 }, after: 'nagi_7',
        script: [
          { bg: 'divepoint', time: 'day' },
          { bgm: 'tension' },
          { n: "Flat calm. No wind. Nagi has checked the tide tables four times and the weather twice, and has eaten only one breakfast. She is serious." },
          { c: 'nagi', e: 'neutral', t: "Buddy check. Air. Weights. Light. Knife. Line." },
          { n: "She checks every buckle on your gear herself, twice, without a single joke. Somehow that is scarier than the dive." },
          { if: 'nagi_promise', then: [
            { c: 'nagi', e: 'neutral', t: "You promised. On the boat. I'm holding you to it. Literally. Here. Clip this to your belt. Now we're tied together." }
          ], else: [
            { c: 'nagi', e: 'neutral', t: "Thanks for coming. I didn't ask you properly before. I'm asking now. Clip this line to your belt. Now we're tied together." }
          ] },
          { c: 'nagi', e: 'happy', t: "If anything goes weird, we go up. No heroics. Heroics are for idiots and my dad." },
          { sfx: 'splash' },
          { hide: true },
          { n: "Down past Hundred Yen's vending machine. Past the traffic light, still blinking for no one. Into the deep cut where the street tips toward the dark." },
          { n: "The old station opens around you like the mouth of a whale. Ticket gates furred with anemones. A departures board still promising a train to Yokohama." },
          { n: "Nagi finds the gap in the fallen roof of the east concourse and slides through it sideways. You follow. Your tank scrapes concrete." },
          { n: "Your torch beams cross and wander. A row of tiny shops. Cracked glass. Price tags still in the windows, the ink long gone." },
          { n: "And there, on top of a collapsed kiosk, set down carefully the way you'd set down a hat at a friend's house:" },
          { fx: 'flash' },
          { bgm: 'sad' },
          { n: "A copper diving helmet, green with age, its three round windows looking straight at you." },
          { n: "Nagi stops. Her bubbles stop too, for one long, long second." },
          { n: "A dive slate is wired to the helmet's chin strap. Beside it sits a small sealed plastic box with something paper-wrapped inside." },
          { n: "Nagi lifts the helmet into her arms like a person. Then you feel it: a tug at your ankles. Gentle. Then not gentle." },
          { fx: 'shake' },
          { n: "The current. Turning early." },
          { n: "Nagi feels it too. She looks at the dark doorway deeper in the concourse, where nobody has looked. Her fins twitch toward it." },
          { if: 'nagi_signal', then: [
            { choice: [
              { t: "Rub your stomach in slow circles. Let's go home.", aff: 8, then: [
                { n: "For one second she just stares at you through her mask." },
                { n: "Then she laughs. A burst of silver bubbles fills the concourse like confetti. She nods, hugs the helmet tighter, and follows you out." } ] },
              { t: "Thumb up. Point at the surface.", aff: 4, then: [
                { n: "She hesitates. You tug the line between you, once. Twice. She nods, and follows you out." } ] },
              { t: "Let her decide. It's her search.", aff: -3, then: [
                { n: "She kicks two metres deeper and the current slams her into a pillar. You haul her back by the line, hand over hand." },
                { n: "On the way up she won't look at you. Later she will say it was the right call, and her voice will shake when she says it." } ] }
            ] }
          ], else: [
            { choice: [
              { t: "Thumb up. Point at the surface.", aff: 4, then: [
                { n: "She hesitates. You tug the line between you, once. Twice. She nods, and follows you out." } ] },
              { t: "Take her hand and pull, gently.", aff: 5, then: [
                { n: "Her glove closes around yours. For a moment neither of you moves. Then she turns her back on the dark doorway and kicks for the light." } ] },
              { t: "Let her decide. It's her search.", aff: -3, then: [
                { n: "She kicks two metres deeper and the current slams her into a pillar. You haul her back by the line, hand over hand." },
                { n: "On the way up she won't look at you. Later she will say it was the right call, and her voice will shake when she says it." } ] }
            ] }
          ] },
          { bg: 'divepoint', time: 'evening' },
          { sfx: 'splash' },
          { show: 'nagi', e: 'neutral' },
          { n: "On the deck of the Sazae-maru, the helmet sits between you, dripping. Nagi unwinds the wire from the slate with careful fingers." },
          { n: "It's written in grease pencil, in the blocky cheerful hand from the logbook." },
          { n: "'14:05. East concourse. Found the accessory shop. Found it! N will pretend she hates it.'" },
          { n: "'14:20. Current turned early. Way out's blocked. Waiting it out. Air OK. Helmet says hello.'" },
          { n: "Then, smaller, cramped at the bottom: 'N. In case. I raised you like a deckhand because a deckhand was all I knew how to raise.'" },
          { n: "'You are not my crew. You were never my crew. You are my girl. Somebody is going to see that. Let them.'" },
          { n: "'Order two of everything. Dad.'" },
          { c: 'nagi', e: 'sad', t: "He took the helmet off. To squeeze through somewhere, maybe. And he left it right where I'd look. Course he did. He knew I'd come." },
          { n: "Nagi reads it twice. Then she opens the plastic box. Inside, on its original shop card, is a hair clip shaped like a little silver goldfish. 800 yen." },
          { c: 'nagi', e: 'happy', t: "'N will pretend she hates it.' Ha. Ha! I do. I hate it. It's so ugly. It's the ugliest thing I've ever..." },
          { c: 'nagi', e: 'sad', t: "...It's so ugly, Dad." },
          { bgm: 'tender' },
          { n: "She cries the way she eats: completely, loudly, with nothing held back. The Sazae-maru rocks gently under you both." },
          { choice: [
            { t: "\"He was right. Somebody does see it.\"", aff: 6, then: [
              { c: 'nagi', e: 'sad', t: "...Yeah?" },
              { c: 'me', t: "Yeah." },
              { c: 'nagi', e: 'love', t: "...Yeah. Okay. Okay. Took him six years to get the message through. Typical. He was always late for dinner too." } ] },
            { t: "Say nothing. Just stay close.", aff: 5, then: [
              { n: "You stay. The sun goes down. At some point her head ends up on your shoulder and neither of you mentions it." },
              { c: 'nagi', e: 'love', t: "...You're doing the quiet thing again. Good. Keep doing it. Forever, maybe. We'll see." } ] },
            { t: "\"We should tell the dock crew.\"", aff: -2, then: [
              { c: 'nagi', e: 'neutral', t: "Not yet. Not tonight. They'll make it a funeral. They'll make it about Iron Kaizuka." },
              { c: 'nagi', e: 'sad', t: "Tonight's just... me and him. And you. Okay?" } ] }
          ] },
          { n: "She clips the goldfish into her hair. It sits crooked. She leaves it crooked." },
          { c: 'nagi', e: 'neutral', t: "The helmet. Dad would hate it in a cupboard. He liked being looked at. Put it in your museum thing, where people can see it." },
          { c: 'nagi', e: 'blush', t: "Put both our names on the card. Kaizuka and {name}. In that order. No, your name first. No. Mine. Ugh. Both at the same time." },
          { item: 'r_helmet' },
          { flag: 'nagi_helmet' },
          { sfx: 'chime' },
          { c: 'nagi', e: 'love', t: "Order two of everything. Okay, Dad. Okay." }
        ] },

      // ---------------------------------------------------------------- 9
      { id: 'nagi_9', title: 'Two of Everything', where: 'market', minAff: 84, stats: { fitness: 90 }, after: 'nagi_8',
        script: [
          { bg: 'market', time: 'evening' },
          { bgm: 'date' },
          { n: "The ferry-market at dusk. Nagi is waiting at the takoyaki boat in her yellow hoodie, with a little silver goldfish clipped crooked in her hair." },
          { c: 'nagi', e: 'happy', t: "Parcel! You're late! I'm kidding, I was early. I was SO early. I've been here an hour. I've already eaten. Don't tell anyone." },
          { n: "She turns to the toothless takoyaki man and holds up two fingers." },
          { c: 'nagi', e: 'happy', t: "Two of everything, please. Two takoyaki. Two squid. Two corn. Two of those weird jelly things. Two." },
          { n: "The takoyaki man looks at the goldfish clip for a long moment. Then he quietly adds a third boat of takoyaki on the house and won't take money for it." },
          { c: 'nagi', e: 'neutral', t: "He used to cook for Dad. Every Thursday. Dad always ordered two, one for after." },
          { c: 'nagi', e: 'love', t: "I always thought 'after' meant after the dive. Turns out it meant me. Took me six years. I'm a slow eater. Emotionally." },
          { flag: 'nagi_two' },
          { n: "You eat on the edge of a rooftop with your feet over the canal. Boats go by under you, carrying lanterns and cabbages and a very sleepy dog." },
          { c: 'nagi', e: 'neutral', t: "Hey. The Great Low Tide's coming. The night the crossing comes up out of the water." },
          { c: 'nagi', e: 'neutral', t: "Dad's station is right under it. I've been under that crossing a hundred times. I've never once stood on top of it." },
          { c: 'nagi', e: 'blush', t: "I want to stand on it. With you. And not as your buddy, okay? I'm done being everybody's buddy. I want to be... I want to be..." },
          { c: 'nagi', e: 'angry', t: "Ugh! I had the word! I had it right here! It was in my mouth with the takoyaki!" },
          { choice: [
            { t: "\"I'll be there.\"", aff: 5, then: [
              { c: 'nagi', e: 'love', t: "...Yeah? Good. Great. Excellent. Don't be late. Be early. Be as early as me. That's impossible. Try anyway." } ] },
            { t: "\"Is this a date?\"", aff: 3, then: [
              { c: 'nagi', e: 'angry', t: "YES it's a date! Obviously it's a date! I'm wearing a CLIP, Parcel!" },
              { c: 'nagi', e: 'love', t: "...It's a date. Ha. I said it. It's out. It's in the sea now. Can't take it back." } ] },
            { t: "\"If not my buddy, then what?\"", aff: 4, then: [
              { c: 'nagi', e: 'blush', t: "Ask me there. On the crossing. I'll know the word by then. I'm gonna practise. In the mirror. Granny Ume's got a mirror." } ] }
          ] },
          { n: "She reaches over and, without asking, steals the last takoyaki off your boat. Then she breaks it in half and gives you the bigger piece." }
        ] }
    ],

    fest: {
      lantern: [
        { bg: 'lantern', time: 'night' },
        { bgm: 'festival' },
        { n: "The canals are full of light. Thousands of paper lanterns drift on the black water, bumping gently against the hulls of the food boats." },
        { show: 'nagi', e: 'blush' },
        { n: "Nagi is wearing a dark blue yukata patterned with goldfish. Over the top of it, zipped to the chin, is her yellow hoodie." },
        { c: 'nagi', e: 'angry', t: "Granny Ume made me wear the yukata. So I put the hoodie on over it. It's called a compromise. Look it up." },
        { c: 'nagi', e: 'happy', t: "Okay! Plan! Squid, corn, shaved ice, squid again, lanterns, fireworks, squid. In that order. Keep up, Parcel!" },
        { n: "Forty minutes and a frankly alarming amount of squid later, she buys two paper lanterns and a brush pen from a lady in a rowboat." },
        { c: 'nagi', e: 'neutral', t: "Dad used to write 'MORE FISH' on his. Every year. Same thing. Said the sea had a bad memory and needed reminding." },
        { n: "She writes something on hers and covers it with her sleeve before you can see. Then she looks at your blank lantern." },
        { c: 'nagi', e: 'happy', t: "Your turn! What're you writing? No pressure. The sea reads all of these. It's very judgemental." },
        { choice: [
          { t: "Write 'MORE FISH'.", aff: 4, then: [
            { n: "She sees it and goes very still. Then she bumps her shoulder into yours, hard enough to rock you." },
            { c: 'nagi', e: 'love', t: "...Yeah. He'd have liked you. He'd have made fun of your swimming. Then he'd have liked you." } ] },
          { t: "Write 'Safe dives for Nagi'.", aff: 3, then: [
            { c: 'nagi', e: 'blush', t: "Hey! You can't put my name on it! Now the whole sea knows! The fish are gonna talk!" },
            { c: 'nagi', e: 'love', t: "...Thanks. Nobody ever writes one for the diver. They always write them for the people on the boat." } ] },
          { t: "Write 'Win the lottery'.", aff: 0, then: [
            { c: 'nagi', e: 'happy', t: "Ha! Honest! The sea respects a {man} with clear goals. If you win, you're buying me a boat. A big one. Called the Gyoza." } ] }
        ] },
        { n: "You set the lanterns on the water together. Hers spins once and drifts off toward Shibuya as if it knows the way." },
        { fx: 'flash' },
        { sfx: 'fanfare' },
        { n: "The first firework blooms over the drowned towers, and a second one blooms upside down in the canal beneath it." },
        { c: 'nagi', e: 'happy', t: "TAMAYAAA! ...Come on, Parcel, you have to yell it too! It's the rules! TAMAYAAA!" },
        { c: 'nagi', e: 'blush', t: "...Hey. Thanks for coming with me. It's better yelling at fireworks with somebody. Way better." }
      ],
      race: [
        { bg: 'dock', time: 'day' },
        { bgm: 'festival' },
        { n: "The Canal Cup. Bunting over every bridge, a commentator shouting through a traffic cone, and forty boats jostling at the start line." },
        { n: "The Sazae-maru is entered in the Old Hulls class, which is the class for boats too stubborn to sink. Nagi is at the wheel." },
        { c: 'nagi', e: 'happy', t: "You're my ballast! And my navigator! And my snack holder! Most important job on the boat! Don't eat the snacks!" },
        { n: "Next to you, the Hamada Salvage boat revs its engine. Kenta waves. Nagi shows him a hand signal that does not exist in any diving manual." },
        { sfx: 'chime' },
        { fx: 'shake' },
        { n: "The horn goes. Forty engines scream. The Sazae-maru coughs twice, thinks about it, and then leaps forward like a dog who has seen a cat." },
        { n: "On the final bend, Kenta's boat is half a length ahead. On your left, the roof of a drowned bus shelter sits just under the surface. There's a gap." },
        { c: 'nagi', e: 'angry', t: "Parcel! Call it! Quick!" },
        { choice: [
          { t: "\"Through the bus shelter gap! Go!\"", aff: 4, then: [
            { n: "She doesn't hesitate for a heartbeat. The Sazae-maru threads the gap with a hand's width either side and comes out ahead of Kenta in a spray of foam." },
            { sfx: 'fanfare' },
            { c: 'nagi', e: 'happy', t: "WE WON! WE WON THE OLD HULLS! YOU'RE A GENIUS! YOU'RE A MANIAC! I LOVE-- I love boats! Boats are great!" } ] },
          { t: "\"Full throttle! Outrun him!\"", aff: 2, then: [
            { n: "The Sazae-maru gives everything it has, which is a lot of smoke. You cross the line a nose behind Kenta. Second place." },
            { c: 'nagi', e: 'happy', t: "Second! In THIS boat! Ha! Dad came eleventh once and threw a party! We're throwing two parties!" } ] },
          { t: "\"Play it safe. Just finish.\"", aff: -1, then: [
            { n: "You finish fifth. Respectable. Nagi stares at the finish line like it insulted her family." },
            { c: 'nagi', e: 'neutral', t: "Safe. Yeah. Safe's good. Safe's... sensible." },
            { c: 'nagi', e: 'happy', t: "Next year, you're not allowed to say 'safe' on my boat. It's banned. Like bananas." } ] }
        ] },
        { n: "Afterward the whole Old Hulls class eats grilled squid on the pier. Nagi gives you her medal ribbon to hold while she eats with both hands." },
        { c: 'nagi', e: 'love', t: "Hey. Good crew, Parcel. Best I ever had. Don't tell Daigo. Do tell Kenta." }
      ],
      christmas: [
        { bg: 'ginza', time: 'night' },
        { bgm: 'date' },
        { n: "Upper Ginza on Christmas Eve. The sky terrace glitters with real snow made by a machine. Every shop window costs more than your boat." },
        { c: 'nagi', e: 'surprised', t: "A slice of cake is three thousand yen here. A SLICE. Parcel. I can get a whole octopus for three thousand yen. A big one. With opinions." },
        { n: "At the door of a glass-walled restaurant, a doorman in white gloves looks at her yellow hoodie and does not open the door." },
        { c: 'nagi', e: 'sad', t: "...Ha. Yeah. Fair. I didn't really think I'd fit up here anyway." },
        { choice: [
          { t: "\"Let's go down to the canals and get oden.\"", aff: 4, then: [
            { c: 'nagi', e: 'surprised', t: "Really? You don't want the fancy-- You're sure?" },
            { c: 'nagi', e: 'happy', t: "Oden! Christmas oden! I know a boat! The guy plays carols on a saw! It's horrible! You'll love it!" } ] },
          { t: "Tell the doorman she's with you, and walk in.", aff: 2, then: [
            { n: "The doorman considers you, considers the hoodie, and opens the door with the face of a man filing a complaint later." },
            { c: 'nagi', e: 'blush', t: "Parcel! That was so cool! That was like a movie! ...They have tiny forks. Why are the forks so tiny." },
            { n: "She orders the cheapest thing on the menu. Afterwards you both go and get oden anyway." } ] },
          { t: "\"You could have dressed up a bit.\"", aff: -3, then: [
            { c: 'nagi', e: 'sad', t: "...Yeah. I know. I should've. I don't really have anything that's... up here." },
            { n: "You end up at an oden boat on the canal. She's quiet until the third skewer, which for Nagi is a very long time." } ] }
        ] },
        { bg: 'market', time: 'night' },
        { bgm: 'tender' },
        { n: "Down on the water, the oden man plays 'Silent Night' on a carpenter's saw. It is exactly as bad as promised. Steam rises off the pots." },
        { c: 'nagi', e: 'blush', t: "Oh! Present! I got you a present! It's wrapped in newspaper because I'm a professional." },
        { n: "Inside is a small tin robot, flaking red paint, one arm raised in a wave. She clearly polished it for hours." },
        { c: 'nagi', e: 'happy', t: "Found it on Sunken Street. In a toy shop window. Looked just like you. Same face. A bit lost. Waving at everybody anyway." },
        { item: 'r_toy' },
        { c: 'nagi', e: 'love', t: "Merry Christmas, Parcel. This is way better than Ginza. Don't argue. The saw guy agrees." }
      ],
      newyear: [
        { bg: 'shrine', time: 'day' },
        { bgm: 'festival' },
        { n: "New Year at the Sunken Shrine. The torii stands in the water at the foot of the hill, and the line of visitors snakes up the steps between food stalls." },
        { c: 'nagi', e: 'happy', t: "Happy New Year, Parcel! I've already had three bowls of amazake. I'm warm all the way to my toes. My toes are toasty!" },
        { n: "At the top she grabs the bell rope and rings it so hard the whole shrine wobbles. An old lady drops her coin." },
        { c: 'nagi', e: 'blush', t: "Sorry! Sorry! The gods are old, you gotta make sure they hear!" },
        { n: "She claps twice, bows, and prays in a whisper that is louder than most people's speaking voice." },
        { c: 'nagi', e: 'neutral', t: "...please let me eat a lot this year, and find good stuff, and let Granny Ume's knee get better, and let..." },
        { n: "The rest goes too quiet to hear. Her ears go pink." },
        { c: 'nagi', e: 'happy', t: "Your turn! What'd you wish for? You have to tell me. That's a rule. I just made it, but it's a rule." },
        { choice: [
          { t: "\"To keep up with you this year.\"", aff: 3, then: [
            { c: 'nagi', e: 'happy', t: "Ha! Good luck! The gods can't help you there, Parcel. Only training can help you. And dumplings." },
            { c: 'nagi', e: 'blush', t: "...I'll slow down a bit. Sometimes. Not a lot. A bit." } ] },
          { t: "\"It's a secret.\"", aff: 1, then: [
            { c: 'nagi', e: 'angry', t: "A SECRET! Unfair! Was it about me? It was about me. It wasn't about me. Was it?" },
            { n: "She asks four more times on the way down the steps." } ] },
          { t: "\"Good business for Otter Express.\"", aff: 0, then: [
            { c: 'nagi', e: 'neutral', t: "Wow. Granny Ume's really got you, huh. Your blood's turning into diesel." } ] }
        ] },
        { n: "You draw fortunes. Hers says SMALL BLESSING. Yours says GREAT BLESSING. She looks at them both for a long time." },
        { c: 'nagi', e: 'happy', t: "Trade you! No? Okay. Then I'll just stand really close to you all year. Your luck'll leak onto me. That's science." }
      ],
      valentine: [
        { bg: 'room', time: 'evening' },
        { bgm: 'tender' },
        { sfx: 'door' },
        { n: "Someone knocks on your cabin door like they're trying to break it down, then stops and knocks again very, very politely." },
        { show: 'nagi', e: 'blush' },
        { n: "Nagi is on your rooftop holding a lumpy package wrapped in a dive-shop bag. Her hair has been brushed. Somebody, possibly Granny Ume, has been involved." },
        { c: 'nagi', e: 'blush', t: "Here. Happy Valentine's. I made it. Myself. In a pan. Granny's pan. Granny's kitchen is fine now. Mostly." },
        { n: "Inside is a large, heavy slab of chocolate in a shape that is very difficult to identify." },
        { c: 'nagi', e: 'angry', t: "It's a fish. It's obviously a fish. Look, that's the fin. That's the face. Don't look at it like that." },
        { c: 'nagi', e: 'blush', t: "And it's, um. Friendship chocolate. Buddy chocolate. For a buddy. Totally normal buddy thing." },
        { choice: [
          { t: "\"Is it really friendship chocolate?\"", aff: 4, then: [
            { c: 'nagi', e: 'blush', t: "...Yes." },
            { c: 'nagi', e: 'blush', t: "...No." },
            { c: 'nagi', e: 'love', t: "No! It's not! Okay?! It's the other kind! Eat it before I jump in the canal!" } ] },
          { t: "Break off the fin and eat it right there.", aff: 3, then: [
            { n: "It is very sweet and a little bit burnt and has a faint, unmistakable taste of Granny Ume's miso pan." },
            { c: 'nagi', e: 'happy', t: "You're eating it! You're actually eating it! Is it good? Don't lie. Your ears!" },
            { c: 'nagi', e: 'love', t: "...They're not pink. Ha. Ha! It's good! I'm a chocolatier! I'm gonna quit diving! I'm not gonna quit diving." } ] },
          { t: "\"Thanks, buddy.\"", aff: -3, then: [
            { c: 'nagi', e: 'sad', t: "...Yeah. Ha. Right. Buddy. That's what I said." },
            { n: "She laughs and punches your arm and leaves a little too quickly, and you are left holding a chocolate fish that suddenly feels very heavy." } ] }
        ] }
      ]
    },

    ripple: [
      { bgm: 'sad' },
      { c: 'nagi', e: 'neutral', t: "Oh. Parcel. Hey. Long time no see. Like, a really long time. I was starting to think you got delivered somewhere." },
      { c: 'nagi', e: 'sad', t: "I went to the training canal three Thursdays in a row. Lane four was empty every time. I kept looking at it. Stupid, right?" },
      { c: 'nagi', e: 'sad', t: "It's fine. Everybody gets busy. People drift. That's what the sea does. It's just... you didn't even wave." },
      { choice: [
        { t: "\"I'm sorry. I missed you. Lane four's mine again.\"", aff: 3, then: [
          { c: 'nagi', e: 'happy', t: "...Yeah? Okay. Okay! Thursday, then. Don't be late. I'll bring snacks. Apology snacks. You're paying for them." } ] },
        { t: "\"Work's been crazy.\"", aff: 0, then: [
          { c: 'nagi', e: 'neutral', t: "Yeah. Sure. Granny Ume works everybody hard. ...Just wave sometimes, okay? Waving's free." } ] }
      ] }
    ],
    rumor: "Nagi's been telling the dive crews that {name} is the kind of buddy who leaves you on the bottom without checking your air.",

    confess: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'tender' },
      { n: "The water is gone. Where the canal ran an hour ago, the old Shibuya crossing lies glistening under the moon, its white stripes furred with green weed." },
      { n: "People stand on the stripes in ones and twos, whispering, as if the street might hear them. Puddles hold whole pieces of the sky." },
      { n: "In the very middle, barefoot, sandals in one hand, stands Nagi." },
      { if: 'nagi_helmet', then: [
        { n: "A little silver goldfish is clipped crooked in her hair. It catches the moonlight every time she turns her head." }
      ], else: [
        { n: "Her goggles are pushed up on her head, like always, as if she might have to dive at any moment." }
      ] },
      { show: 'nagi', e: 'happy' },
      { c: 'nagi', e: 'happy', t: "Parcel! You came! I mean, obviously you came, I told you to. Hi! Look! LOOK! I'm standing on it!" },
      { c: 'nagi', e: 'happy', t: "I've been under this crossing a hundred times. It's so small from on top. Like a bathroom floor. A really famous bathroom floor." },
      { c: 'nagi', e: 'neutral', t: "Dad's station is right there. Under that corner. Thirty-eight metres. I measured. I'm a nerd about it now." },
      { if: '!nagi_knows_dad', then: [
        { c: 'nagi', e: 'sad', t: "He went down there six years ago and didn't come up. I never told you properly. I'm telling you now. Here. Where it counts." }
      ] },
      { if: 'nagi_two', then: [
        { n: "She crouches and sets two takoyaki on a paper tray in the middle of a white stripe." },
        { c: 'nagi', e: 'neutral', t: "Two. One for after. He was always late for dinner. The sea can bring it down to him when it comes back." }
      ], else: [
        { n: "She crouches and sets a salmon onigiri on a white stripe, still in its wrapper." },
        { c: 'nagi', e: 'neutral', t: "Salmon. His favourite thing to bring me. Figured I'd bring him one for a change." }
      ] },
      { n: "She stands up, wipes her hands on her hoodie, and breathes in like she's about to go down to thirty metres." },
      { c: 'nagi', e: 'blush', t: "Okay. Okay. I practised this. In Granny Ume's mirror. She heard me through the wall and threw a shoe at it." },
      { c: 'nagi', e: 'blush', t: "So. Um. I've been keeping a list. In my head. Of stuff you did. Because I'm a salvage diver and I keep the good stuff." },
      { if: 'nagi_rival', then: [
        { c: 'nagi', e: 'happy', t: "At the Tako Trial you ate like the takoyaki owed you money. You didn't let me win. Nobody ever doesn't let me win." }
      ] },
      { if: 'nagi_signal', then: [
        { c: 'nagi', e: 'happy', t: "You used my hungry sign. My dumb made-up sign. Six years nobody used it. You did it on your first dive." }
      ] },
      { if: 'nagi_noticed', then: [
        { c: 'nagi', e: 'blush', t: "At the ramen boat you said Kenta had no taste. I went home and stood in the shower for an hour. In my clothes. Thinking." }
      ] },
      { if: 'nagi_storm', then: [
        { c: 'nagi', e: 'love', t: "In the storm you held on till my hands stopped shaking. You didn't say anything clever. You just stayed. Nobody ever just stays." }
      ] },
      { if: 'nagi_dress', then: [
        { c: 'nagi', e: 'blush', t: "You saw me in Granny's sailboat dress, and you didn't laugh. Well. The goggles were fair game. I'll allow it." }
      ] },
      { if: 'nagi_helmet', then: [
        { c: 'nagi', e: 'sad', t: "And you came down with me. Into the concourse. You tied yourself to me with a rope and brought me and Dad's helmet home." },
        { c: 'nagi', e: 'love', t: "He wrote that somebody would see it. That I'm not just crew. He was right. He's never right. He was right." }
      ], else: [
        { c: 'nagi', e: 'neutral', t: "I never found what Dad went down there for. Maybe I never will. That's okay. I'm done holding my breath for it." }
      ] },
      { c: 'nagi', e: 'neutral', t: "So I figured out the word. The one I couldn't find at the takoyaki boat. It took me ages. I had to go really deep for it." },
      { n: "She lifts her hand. Taps her chest twice, over her heart. Then points at you." },
      { c: 'nagi', e: 'blush', t: "That's a new signal. I made it up. Last week. In the bath." },
      { c: 'nagi', e: 'neutral', t: "Underwater, the worst thing is running out of air. When it happens, your buddy gives you their spare. You breathe off them until you're safe." },
      { c: 'nagi', e: 'love', t: "You don't do that with just anybody. You do it with the one person you'd swim to in the dark without even thinking." },
      { c: 'nagi', e: 'love', t: "So that sign means 'you.' It means you're who I'd swim to." },
      { c: 'nagi', e: 'blush', t: "And I don't want to be your buddy, {name}. I want to be your girl. Your actual girl. Girlfriend. The whole thing. The two-of-everything thing." },
      { c: 'nagi', e: 'surprised', t: "...I said your name. Did you hear? On purpose this time. Not Parcel. {name}." },
      { choice: [
        { t: "Tap your chest twice, and point back at her.", aff: 5, then: [
          { n: "Nagi makes a sound that is half a laugh and half a sob and entirely Nagi." },
          { c: 'nagi', e: 'love', t: "You-- you used it! First try! Again! You always get my signs first try! How do you DO that?" } ] },
        { t: "\"Nagi Kaizuka. Will you go out with me?\"", aff: 5, then: [
          { c: 'nagi', e: 'surprised', t: "Full name! You did the full name! Like a ceremony!" },
          { c: 'nagi', e: 'love', t: "Yes! Yes, obviously yes, I asked first, it doesn't count if you ask second-- it counts. It totally counts. Yes." } ] },
        { t: "\"You've been my girl since the takoyaki boat.\"", aff: 5, then: [
          { c: 'nagi', e: 'angry', t: "Since the TAKOYAKI? Then why didn't you SAY anything? I've been practising in a MIRROR!" },
          { c: 'nagi', e: 'love', t: "...Say it again, though. The 'my girl' part. Just that part." } ] }
      ] },
      { fx: 'pinkflash' },
      { sfx: 'heart' },
      { n: "She grabs both your hands. Hers are cold and salty and absolutely, completely steady." },
      { c: 'nagi', e: 'love', t: "Say my name. Not Kaizuka. Not 'hey.' Just say it. I want the sea to hear it. It's supposed to remember. Let's make it remember." },
      { c: 'me', t: "Nagi." },
      { c: 'nagi', e: 'love', t: "...Yeah. That's me. That's your girl." },
      { bgm: 'ending' },
      { n: "Around you, the first thin sheet of water is creeping back over the stripes, silver in the moonlight, covering the white lines one by one." },
      { c: 'nagi', e: 'happy', t: "Tide's turning. Right on time, for once. Dad, look. It's on time." },
      { n: "You stand there until the water reaches your ankles, and then your shins, and she laughs and doesn't let go of your hands." },
      { c: 'nagi', e: 'happy', t: "Hey. {name}." },
      { c: 'nagi', e: 'love', t: "...I'm hungry." },
      { c: 'me', t: "Two of everything?" },
      { c: 'nagi', e: 'love', t: "Two of everything. Forever. Starting now." }
    ],

    friendEnd: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'sad' },
      { n: "Nagi is on the surfaced crossing with the dive crews, shouting and splashing in the puddles like a kid. She spots you and waves with both arms." },
      { show: 'nagi', e: 'happy' },
      { c: 'nagi', e: 'happy', t: "PARCEL! Over here! Look! The famous bathroom floor! Kenta fell over already! Best night ever!" },
      { n: "She drags you into the middle of the crossing and slings an arm around your neck, the way she does with Daigo, the way she does with everybody." },
      { c: 'nagi', e: 'neutral', t: "Hey. Thanks. For this year. You were the best buddy I ever had. In the water and out of it. I mean that." },
      { c: 'nagi', e: 'sad', t: "...Buddy's not nothing. Right? It's not nothing." },
      { c: 'nagi', e: 'neutral', t: "Dad used to say somebody would see me one day. Like, really see me. Maybe it's not you. That's okay. I'm not mad." },
      { c: 'nagi', e: 'happy', t: "I'm a good diver. I'll find them. I find everything eventually." },
      { n: "The tide starts coming back. Nagi runs ahead to tackle Kenta into a puddle, laughing, and doesn't look back. You think she almost does." },
      { c: 'nagi', e: 'happy', t: "Bubbles up, Parcel! Always!" }
    ],
    endingTitle: 'Coming Up for Air'
  };

  // ===================================================================================
  // SHIORI TSUKISHIRO - archivist of the Floating Library
  // Flags used (set in events, read in the confession):
  //   shiori_deduce  - deduced something about her in return at their first real talk (event 1)
  //   shiori_card    - donated a memory card of his own, card 4,112 (event 2)
  //   shiori_stars   - she taught him Vega and Altair on the roof (event 3)
  //   shiori_margin  - wrote a correction in the margin of her character notes (event 4)
  //   shiori_novel   - she told him about her novel 'Ground Floor' (event 4)
  //   shiori_room    - she let him into the memory room (event 5)
  //   shiori_glow    - he took her out of the memory room to see the glowing canal (event 5)
  //   shiori_ms      - he saved her manuscript in the storm (event 6)
  //   shiori_first   - he pulled her out of the flooding room before the archive (event 6)
  //   shiori_present - she threw her pre-written outline in the canal (event 7)
  //   shiori_stay    - 'a library nobody visits is just a very nice box' (event 8)
  //   shiori_find    - promised to find her wherever she chose (event 8)
  //   shiori_donor   - she donated her own first memory, card 4,113 (event 9)
  // ===================================================================================
  GAME_DATA.girls.shiori = {
    id: 'shiori', name: 'Shiori', full: 'Shiori Tsukishiro', age: 23, birthday: [10, 27],
    color: '#5b7fc4',
    role: 'Archivist',
    blurb: 'Deadpan keeper of the Floating Library, quietly collecting a city she was born too late to see.',
    profile: [
      "Archivist of the Floating Library, a converted car ferry. Her desk is the old ticket booth.",
      "Late fees are payable in facts about the city. She has never accepted money. She has accepted an eel.",
      "Solves every mystery by page forty. Finishes the book anyway, out of courtesy to the author.",
      "Cannot swim. Lives on a boat. Calls this 'a calculated position'."
    ],
    stat: 'smarts',
    weekday: 'study',
    haunts: { library: 0.75, rooftop: 0.35, cafe: 0.3 },

    meet: [
      { n: "A woman in a navy cardigan is reading a paperback with such focus that the rest of the world seems to have been politely asked to wait." },
      { n: "The parcel in your Otter Express satchel is addressed in fierce, tiny handwriting: S. TSUKISHIRO. FLOATING LIBRARY. FRAGILE: MEMORIES." },
      { c: 'me', t: "Excuse me. Tsukishiro? I've got a delivery for you." },
      { c: 'shiori', e: 'neutral', t: "One moment. The butler is about to lie." },
      { n: "She turns a page. Reads it. Closes the book with a small, satisfied click." },
      { c: 'shiori', e: 'neutral', t: "He lied. As expected. Yes. I am Tsukishiro." },
      { n: "She looks at the parcel, then at you, the way a jeweller looks at a stone." },
      { c: 'shiori', e: 'neutral', t: "You carried it upright, with both hands. You are new. The last courier used it as a seat." },
      { c: 'me', t: "It says 'memories' on it. What's inside?" },
      { c: 'shiori', e: 'neutral', t: "Photographs. One cassette. Somebody's grandmother's recipe for sea-bream rice, which I am told is wrong, but beloved." },
      { c: 'shiori', e: 'neutral', t: "People give me the past so it stops taking up room in their houses. Shiori Tsukishiro. I keep the Floating Library." },
      { c: 'shiori', e: 'neutral', t: "Thank you, Courier. You may go. That was not rude. That was efficient." },
      { n: "She is already reading again. Then, without looking up:" },
      { c: 'shiori', e: 'happy', t: "The butler did not do it, by the way. In case you were wondering. Nobody ever wonders about the butler." }
    ],

    talk: [
      // ---- tier 0: Acquaintance
      [
        [
          { n: "Shiori is reshelving from a rolling ladder that runs along the old car-deck rails, gliding past the shelves like a tram." },
          { c: 'shiori', e: 'neutral', t: "This was a car ferry, in 2041. Fiction is where the lorries parked. Children's books are in the old snack bar." },
          { c: 'shiori', e: 'neutral', t: "Poetry is in the lifeboat. Please do not ask why. People who ask why are not ready for the answer." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Your book is four days late. We do not charge money. Late fees are paid in facts. One true thing about the city that I do not already know." },
          { choice: [
            { t: "\"There's a parrotfish living in a vending machine on Sunken Street.\"", aff: 2, then: [
              { c: 'shiori', e: 'surprised', t: "...I did not know that." },
              { c: 'shiori', e: 'neutral', t: "Fine paid. In full. Does it have a name? It should have a name. Write it down for me." } ] },
            { t: "\"Granny Ume took a grand piano across Koto in a typhoon.\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "Everyone knows that. Granny Ume tells everyone. She told me twice in one delivery. You still owe me a fact." } ] },
            { t: "\"The sea is wet.\"", aff: -1, then: [
              { c: 'shiori', e: 'neutral', t: "Correct. Known since antiquity. Interest is now accruing. In facts." } ] }
          ] }
        ],
        [
          { n: "A large grey cat is asleep on a shelf labelled MARITIME LAW, with one paw over his face." },
          { c: 'shiori', e: 'neutral', t: "That is Dewey. The ship's cat. I have catalogued him under 636.8. He disputes it." },
          { c: 'shiori', e: 'neutral', t: "He only sleeps on Maritime Law. Nobody else will touch it, so I suppose it is a fair arrangement." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Do you read, Courier?" },
          { choice: [
            { t: "\"Not much. Recommend something?\"", aff: 2, then: [
              { c: 'shiori', e: 'neutral', t: "'Seventeen Clocks Underwater.' A flooded town. Every clock stopped at a different time. A detective with a bad knee." },
              { c: 'shiori', e: 'happy', t: "Bring it back with a theory. A wrong theory is acceptable. No theory is not." } ] },
            { t: "\"Mostly delivery manifests.\"", aff: 1, then: [
              { c: 'shiori', e: 'neutral', t: "An honest answer. Manifests are underrated. They are the only literature in which everything arrives." } ] },
            { t: "\"Of course. All the classics.\"", aff: -2, then: [
              { c: 'shiori', e: 'neutral', t: "Name one." },
              { c: 'shiori', e: 'neutral', t: "...That is a film. Take your time. I have all afternoon. I have, in fact, all of them." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "I have been told I should smile more." },
          { c: 'shiori', e: 'neutral', t: "I smiled in 2086. It went fine. I see no reason to repeat it." },
          { c: 'shiori', e: 'happy', t: "...That was a joke. It was 2087." }
        ],
        [
          { n: "Rain drums on the steel roof of the car deck. Three people with wet umbrellas have come in to wait it out, and all three are now reading." },
          { c: 'shiori', e: 'neutral', t: "Rain is the library's best employee. People come in to stay dry and leave having read something. Do you like the rain?" },
          { choice: [
            { t: "\"I like how it sounds on the roof in here.\"", aff: 3, then: [
              { c: 'shiori', e: 'surprised', t: "...Yes." },
              { c: 'shiori', e: 'neutral', t: "It sounds like someone turning pages very quickly. I have never said that to anyone. I am not sure why I said it to you." } ] },
            { t: "\"Love it.\"", aff: 1, then: [
              { c: 'shiori', e: 'neutral', t: "Good. You live in the wrong city to dislike it. Although, technically, the city is the rain. It just stopped leaving." } ] },
            { t: "\"It's terrible for deliveries.\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "You have my sympathy. Also, the parcel you just brought me is damp. You have my sympathy and an invoice." } ] }
          ] }
        ]
      ],
      // ---- tier 1: Friend
      [
        [
          { c: 'shiori', e: 'neutral', t: "I am cataloguing the donation box. Someone has donated a single sock. Blue. Pre-flood. Where would you file it?" },
          { choice: [
            { t: "\"Under mysteries.\"", aff: 3, then: [
              { c: 'shiori', e: 'surprised', t: "...Yes. Where is the other one. Who wore it. Why give us only one." },
              { c: 'shiori', e: 'happy', t: "Mysteries. You have a librarian's instincts, Courier. I am sorry. It is incurable." } ] },
            { t: "\"Lost property.\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "Too obvious. Lost property implies somebody is still looking for it. Nobody has looked for this sock in forty years." } ] },
            { t: "\"Just throw it out.\"", aff: -2, then: [
              { c: 'shiori', e: 'angry', t: "We do not throw things out. That is the entire premise of the building. You are standing in the premise." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "My grandmother started this library. In 2050 she rowed out to an abandoned ferry with a box of picture books." },
          { c: 'shiori', e: 'neutral', t: "A man on the next boat asked if it was a library. She said yes. Then she went home and made it true." },
          { c: 'shiori', e: 'happy', t: "That is the only way anything has ever become a library. Somebody says yes first." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "You have engine grease on your cheek. Left side. No, my left. ...Your other left. You have two, I promise." },
          { choice: [
            { t: "\"Can you get it?\"", aff: 2, then: [
              { n: "She takes out a pressed handkerchief, hesitates for exactly one second, and wipes your cheek with three precise strokes." },
              { c: 'shiori', e: 'blush', t: "That was an unusually forward request. I have complied. Do not make it a habit." },
              { c: 'shiori', e: 'neutral', t: "...Or do. I have not decided." } ] },
            { t: "\"Leave it. It's a look.\"", aff: 1, then: [
              { c: 'shiori', e: 'neutral', t: "It is a look. The look is 'fell into an outboard motor and was pleased about it.'" } ] },
            { t: "\"I'll get it later.\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "Very well. I will try not to look at it. I will fail. It is very central." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Before the water, the city was too bright to see the stars. My grandmother saw the Milky Way for the first time the summer the power failed." },
          { c: 'shiori', e: 'sad', t: "She was thirty-one. She said she sat on a rooftop and cried, and could not tell anyone if it was for the city or for the sky." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "The most borrowed book on board is 'The Cartographer's Second Wife.' I despise it." },
          { choice: [
            { t: "\"Have you read it?\"", aff: 3, then: [
              { c: 'shiori', e: 'neutral', t: "Four times. In order to despise it accurately." },
              { c: 'shiori', e: 'blush', t: "...The fourth time was purely for research. I did not cry at page three hundred and forty. That was the humidity." } ] },
            { t: "\"Why do you despise it?\"", aff: 2, then: [
              { c: 'shiori', e: 'angry', t: "On page two hundred and twelve the hero says 'you are my true north.' Compasses do not work like that. Nothing works like that." } ] },
            { t: "\"Then I'll borrow it.\"", aff: 1, then: [
              { c: 'shiori', e: 'neutral', t: "Your funeral. It is due back in eleven days. Nobody returns it in eleven days. They return it in a different state of mind." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "People tell me I am difficult to talk to. I disagree." },
          { c: 'shiori', e: 'neutral', t: "I am very easy to talk to. I am difficult to talk to about nothing. There is a distinction. You seem to have found it." }
        ]
      ],
      // ---- tier 2: Close
      [
        [
          { c: 'shiori', e: 'neutral', t: "Inspector Hagi has three suspects. The gardener, the twin, and the cello. Who did it?" },
          { choice: [
            { t: "\"The cello.\"", aff: 3, then: [
              { c: 'shiori', e: 'neutral', t: "The cello is an object." },
              { c: 'me', t: "Yes. And?" },
              { c: 'shiori', e: 'surprised', t: "...And it is hollow. And it was in the room the entire time. You are irritatingly correct. I need a moment." } ] },
            { t: "\"The twin. It's always the twin.\"", aff: 1, then: [
              { c: 'shiori', e: 'neutral', t: "It is never the twin. Authors put twins in mysteries the way cooks put parsley on plates. Decoration." } ] },
            { t: "\"The gardener.\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "The gardener is the butler's cousin, structurally. No. But I appreciate the loyalty to tradition." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "I went to the floating market yesterday. It was loud. A man tried to sell me an eel. I declined." },
          { c: 'shiori', e: 'neutral', t: "He told me the eel's name. I bought the eel." },
          { c: 'shiori', e: 'neutral', t: "The eel lives in the lifeboat now. With the poetry. Her name is Mrs. Oshima. She seems content." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Last night DJ Kurage read a letter from a man who is in love with a lighthouse. I have been thinking about it for nine days." },
          { c: 'shiori', e: 'happy', t: "I believe he should propose. Lighthouses are excellent listeners and very easy to find." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "If you could read one book that was lost in the flood, any book at all, what would it be?" },
          { choice: [
            { t: "\"A phone book from the year before.\"", aff: 3, then: [
              { c: 'shiori', e: 'surprised', t: "..." },
              { c: 'shiori', e: 'blush', t: "That is the most romantic answer I have ever heard. Every name. Every address. Every single person, exactly where they were." } ] },
            { t: "\"My own baby photos, I guess.\"", aff: 1, then: [
              { c: 'shiori', e: 'neutral', t: "Sentimental. Acceptable. I would like to see them, if they still existed. For archival reasons." } ] },
            { t: "\"Some famous lost masterpiece.\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "Everyone says that. Masterpieces get copied. It is the small books that drown. The diaries. The menus." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "I grow tomatoes on the library roof. They have opinions. One of them is shaped exactly like Dewey." },
          { c: 'shiori', e: 'neutral', t: "I cannot bring myself to eat it. I have given it a shelf mark." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "A question. What would you want to be remembered for?" },
          { choice: [
            { t: "\"I'd rather be happy than remembered.\"", aff: 3, then: [
              { n: "Shiori goes perfectly still, the way people do when they hear a noise in an empty house." },
              { c: 'shiori', e: 'sad', t: "...That is a very unsettling thing to say in a library." },
              { c: 'shiori', e: 'neutral', t: "I will think about it. Possibly for a long time. Possibly with a pencil." } ] },
            { t: "\"Being on time.\"", aff: 2, then: [
              { c: 'shiori', e: 'happy', t: "A noble ambition. I have never met anyone who achieved it. Granny Ume claims to. Granny Ume is lying." } ] },
            { t: "\"Something big. A statue.\"", aff: -1, then: [
              { c: 'shiori', e: 'neutral', t: "Statues are where seagulls go to express themselves. There are eleven in the drowned park. They are all white now." } ] }
          ] }
        ]
      ],
      // ---- tier 3: Crush
      [
        [
          { c: 'shiori', e: 'neutral', t: "You are late." },
          { c: 'me', t: "Late for what?" },
          { c: 'shiori', e: 'blush', t: "Not for anything. You are simply later than I expected you. I find I have been expecting you. I am investigating why." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "In chapter twelve, a courier answers a question. Would {he} say 'I suppose' or 'I guess'?" },
          { choice: [
            { t: "\"Why don't you ask {him} yourself?\"", aff: 3, then: [
              { c: 'shiori', e: 'blush', t: "...I am asking {him}." },
              { c: 'shiori', e: 'blush', t: "Please answer before I take the question back." } ] },
            { t: "\"I guess.\"", aff: 2, then: [
              { c: 'shiori', e: 'neutral', t: "Correct. 'I suppose' is for men who own umbrellas. Thank you. That was a nine-day problem." } ] },
            { t: "\"Why is there a courier in chapter twelve?\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "Plot reasons. Strictly plot reasons. Please stop looking at me like that. It is not a plot reason." } ] }
          ] }
        ],
        [
          { n: "Shiori slides a library card across the counter. Your name is typed on it. In the corner, where an expiry date should be, there is a neat dash." },
          { c: 'shiori', e: 'neutral', t: "It never expires. That is not standard policy." },
          { c: 'shiori', e: 'blush', t: "I changed the policy. This morning. I am the only member of the policy committee. The vote was very close." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Hold still." },
          { n: "She takes your wrist, two fingers on the inside, and looks at the clock above the old ticket window." },
          { c: 'shiori', e: 'neutral', t: "Research. I need to know what a character's pulse does when someone takes {his} wrist. ...It is fast. Is that typical?" },
          { choice: [
            { t: "\"Is yours?\"", aff: 3, then: [
              { n: "She checks her own wrist. Her face does not change. Her ears do." },
              { c: 'shiori', e: 'blush', t: "That is not relevant to the research. The research is concluded. Thank you for your participation." } ] },
            { t: "\"Only around you.\"", aff: 2, then: [
              { c: 'shiori', e: 'blush', t: "Noted. Underlined. Twice. I will need a new pencil." } ] },
            { t: "\"I ran here.\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "You walked. I watched you from the window for the last forty metres. You lie poorly. I find that reassuring." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Last night I read until two. Then I noticed I had not turned a page for an hour." },
          { c: 'shiori', e: 'blush', t: "I was thinking about something you said about the rain. This is very inconvenient. I had a reading schedule." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Do you think a person can live in two times at once? One foot in the past, one in the present?" },
          { choice: [
            { t: "\"Sure. But pick the one with me in it.\"", aff: 3, then: [
              { c: 'shiori', e: 'blush', t: "That is presumptuous." },
              { c: 'shiori', e: 'blush', t: "It is also, annoyingly, an argument." } ] },
            { t: "\"Everybody does, a bit.\"", aff: 2, then: [
              { c: 'shiori', e: 'neutral', t: "Yes. This city most of all. We live on the top floor and the ground floor is still down there, keeping time." } ] },
            { t: "\"Sounds exhausting.\"", aff: 1, then: [
              { c: 'shiori', e: 'neutral', t: "It is. You have no idea. ...Or perhaps you do. You look tired on Mondays." } ] }
          ] }
        ]
      ],
      // ---- tier 4: In Love
      [
        [
          { c: 'shiori', e: 'neutral', t: "I have stopped calling you 'the courier' in my notes. You are now '{him}.'" },
          { c: 'shiori', e: 'love', t: "It is much less precise. I have accepted the loss." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Walk me back to the ferry. It is thirty metres away. Walk slowly." },
          { choice: [
            { t: "\"Very slowly.\"", aff: 3, then: [
              { c: 'shiori', e: 'love', t: "Good. I estimate we can make thirty metres last twenty minutes, if we are disciplined." } ] },
            { t: "\"Can I hold your hand on the way?\"", aff: 3, then: [
              { c: 'shiori', e: 'blush', t: "...That is acceptable." },
              { c: 'shiori', e: 'love', t: "That is more than acceptable. I am trying to be measured. It is not going well." } ] },
            { t: "\"Thirty metres, got it.\"", aff: -1, then: [
              { c: 'shiori', e: 'neutral', t: "...You were meant to understand that the distance was not the point." },
              { c: 'shiori', e: 'happy', t: "Never mind. I will draw you a diagram. You will understand it on the way." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "I wrote a sentence today that I did not need to revise. That has never happened before." },
          { c: 'shiori', e: 'love', t: "I believe it is because it was true. I will not tell you what it was. It was about you. Obviously. Stop smiling." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Name the brightest star you can see right now." },
          { choice: [
            { t: "\"That one. I don't know its name.\"", aff: 3, then: [
              { c: 'shiori', e: 'love', t: "Neither do I." },
              { c: 'shiori', e: 'love', t: "...Let's not look it up. I would like to have one thing that isn't catalogued." } ] },
            { t: "\"Sirius.\"", aff: 2, then: [
              { c: 'shiori', e: 'happy', t: "Correct. The dog star. Bright, loyal, follows people home. ...That was not a comparison. It was a little bit a comparison." } ] },
            { t: "\"You.\"", aff: 1, then: [
              { c: 'shiori', e: 'angry', t: "Shameless. That line is on page two hundred and twelve of 'The Cartographer's Second Wife.'" },
              { c: 'shiori', e: 'blush', t: "...I am not unaffected. That is all I will say on the matter." } ] }
          ] }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "Grandmother used to say an archive is a promise that somebody will come back." },
          { c: 'shiori', e: 'love', t: "I always thought she meant come back to the archive. I think now she meant come back to each other." }
        ],
        [
          { c: 'shiori', e: 'neutral', t: "If I wrote you a letter, an actual letter, on paper, would you keep it?" },
          { choice: [
            { t: "\"I'd write back.\"", aff: 3, then: [
              { c: 'shiori', e: 'love', t: "Good. A correspondence. That is how all the best ones begin. Also the worst ones. But mostly the best." } ] },
            { t: "\"Forever.\"", aff: 2, then: [
              { c: 'shiori', e: 'blush', t: "Forever is a long time to keep paper dry in this city. ...I will use the good envelopes." } ] },
            { t: "\"Why not just tell me?\"", aff: 0, then: [
              { c: 'shiori', e: 'neutral', t: "Because speech is a first draft. A letter is the version I am willing to have quoted back to me." } ] }
          ] }
        ]
      ]
    ],

    weekdayTalk: [
      [
        { c: 'shiori', e: 'neutral', t: "You are in seat fourteen. Seat fourteen wobbles. I put you there to see whether you would complain." },
        { c: 'shiori', e: 'happy', t: "You did not. Promising." }
      ],
      [
        { c: 'shiori', e: 'neutral', t: "Quiet, please." },
        { c: 'shiori', e: 'neutral', t: "Not you. The cat." }
      ],
      [
        { c: 'shiori', e: 'neutral', t: "That tide-mathematics book is wrong about the spring equinox. I have corrected it in pencil. Twice. The second time, more firmly." }
      ],
      [
        { n: "Without a word, Shiori sets a cup of green tea by your elbow and is gone between the shelves before you can thank her." },
        { n: "The cup has a saucer. Nobody else in the library has a saucer." }
      ],
      [
        { c: 'shiori', e: 'neutral', t: "Your notes are very neat. Suspiciously neat. Are you bribing someone at the library?" },
        { c: 'shiori', e: 'happy', t: "I ask because I am the library, and I would like to know what I am being paid." }
      ],
      [
        { c: 'shiori', e: 'neutral', t: "Closing time is six. At five fifty-nine I will look at you." },
        { c: 'shiori', e: 'neutral', t: "That is the only warning you will receive. People have wept." }
      ]
    ],

    gifts: {
      love: ['book', 'starchart', 'r_letter', 'r_photo', 'r_cassette'],
      like: ['tea', 'cassette', 'scarf', 'catfood', 'r_camera', 'r_musicbox', 'r_compass'],
      dislike: ['takoyaki', 'goggles', 'wrench', 'perfume'],
      lines: {
        love: [
          "...Oh. I have no precise response to this. Give me a moment to find one. ...Thank you. That is the most precise I can manage.",
          "You chose this for me. Not for 'a girl.' For me. I can tell. I am putting it somewhere only I can reach.",
          "I will file this under 'irreplaceable.' It is a very short shelf. You are on it more than once."
        ],
        like: [
          "Thank you. This is thoughtful. I will use it until it falls apart, which is the highest compliment I give.",
          "Acceptable. More than acceptable. I am trying to be measured about it."
        ],
        neutral: [
          "Thank you. I will find it a home. Everything has a home somewhere on this boat.",
          "A gift. How kind. I will note it in the ledger, with the date."
        ],
        dislike: [
          "...This will leave a mark on something. Thank you. I will keep it far away from the books.",
          "I appreciate the intent. The intent is being filed. The object is going elsewhere."
        ],
        birthday: [
          "You knew my birthday. It is the first day of Reading Week. Somebody told you, or you looked it up. Either way, I am moved. Quietly.",
          "A birthday gift. I have no counter-measure prepared for this. ...Thank you, {name}. Truly."
        ]
      }
    },

    dates: {
      spots: { market: -1, observatory: 2, wheel: 1, cinema: 2, arcade: -2, rooftop: 2, shrine: 1, ginza: -1, divepoint: -2 },
      arrive: {
        2: ["Good choice. I approve. I rarely approve. Note the date.", "Oh. Here. ...You remembered I like it here. Or you deduced it. Either is a point in your favour."],
        1: ["A sensible choice. I can work with sensible.", "I have been here once. I would not mind a second reading."],
        0: ["I have no strong feelings about this place yet. Impress me. Or let it impress me. I am open to either.", "Mm. Let us see what it has to say for itself."],
        '-1': ["It is very loud. I will cope. This is my coping face. It looks like my other face.", "I will stay close to you. For navigational reasons."],
        '-2': ["Somewhere I would never go on my own. That was presumably the point. I am suspicious of the point.", "I will try to be gracious. Please lower your expectations to approximately sea level."]
      },
      questions: [
        { q: "A mystery you solve on page forty, or one that fools you until the very last page?", e: 'neutral', a: [
          { t: "Fool me until the end.", v: 2, r: "Good. Being fooled well is a privilege. Being fooled badly is called the news.", re: 'happy' },
          { t: "Page forty. I like being right.", v: 0, r: "Then you read the remaining three hundred pages smug. I do that. It is unattractive. In me, I mean.", re: 'neutral' },
          { t: "I read the last page first.", v: -2, r: "...I am going to need you to stand somewhere else for a moment.", re: 'angry' } ] },
        { q: "The library is on fire. You can save one thing. What do you save?", e: 'neutral', a: [
          { t: "The card catalogue.", v: 2, r: "Correct. Without the catalogue, the books are just paper in the wrong order.", re: 'happy' },
          { t: "The rarest book.", v: 0, r: "Reasonable. Wrong, but reasonable. The rarest book usually survives. People are sentimental about rare things.", re: 'neutral' },
          { t: "The librarian, obviously.", v: -1, r: "Page eighty-eight of 'The Cartographer's Second Wife.' Word for word. I am disappointed in you and in page eighty-eight.", re: 'angry' } ] },
        { q: "What was the last thing you read?", e: 'neutral', a: [
          { t: "The mystery you lent me.", v: 2, r: "...You did? And? No. Do not tell me here. Tell me somewhere with tea and enough time.", re: 'blush' },
          { t: "A delivery manifest.", v: 1, r: "Honest. What was on it? I want the whole list. Leave nothing out.", re: 'neutral' },
          { t: "I don't really read.", v: -1, r: "Then what do you do in the evenings? ...No. Do not answer. I suspect it involves Daigo and an otter.", re: 'neutral' } ] },
        { q: "Do you keep a diary?", e: 'neutral', a: [
          { t: "My delivery log counts.", v: 2, r: "It does. 'Tuesday: three crates of eels, one existential crisis.' I would read that. I would read all of it.", re: 'happy' },
          { t: "Yes. Every night.", v: 1, r: "Then you are an archivist. Welcome. There are no benefits, and the hours are unreasonable.", re: 'neutral' },
          { t: "No. Why would I?", v: -1, r: "So that something remembers you were here. ...Sorry. Occupational hazard.", re: 'sad' } ] },
        { q: "What do you think the city was like before the water?", e: 'neutral', a: [
          { t: "Louder.", v: 2, r: "Yes. Grandmother said the trains never stopped. When they finally did, she could not sleep for a year. Too quiet.", re: 'happy' },
          { t: "Same people. Drier socks.", v: 1, r: "...That is annoyingly accurate. I may use it. You will not be credited.", re: 'happy' },
          { t: "Better, probably.", v: -1, r: "Everybody says that. They are usually describing their own youth, not the city.", re: 'neutral' } ] },
        { q: "I am told I am intimidating. Is that accurate?", e: 'neutral', a: [
          { t: "Very. It's great.", v: 2, r: "...Thank you. That is the nicest thing anyone has said to me this month.", re: 'blush' },
          { t: "Only when you're right. So, always.", v: 1, r: "Flattery. But structurally sound flattery. I accept it.", re: 'neutral' },
          { t: "No! You're sweet.", v: -2, r: "I am not sweet. Retract that. I am a closed stack with restricted access.", re: 'angry' } ] },
        { q: "Footnotes. For or against?", e: 'neutral', a: [
          { t: "Depends what they're hiding.", v: 2, r: "Yes. The truth is always in the footnotes. Never in the chapter heading.", re: 'happy' },
          { t: "For.", v: 1, r: "Good. Footnotes are where authors are honest because they think nobody is reading.", re: 'neutral' },
          { t: "Against. Who reads those?", v: -1, r: "Me. I read those. All of them. Some twice.", re: 'neutral' } ] },
        { q: "If you were a book, where would I shelve you?", e: 'neutral', a: [
          { t: "Unclassified.", v: 2, r: "...I would have to make a new number for you. I have never done that. I find I would quite like to.", re: 'blush' },
          { t: "Maritime law.", v: 1, r: "Accurate. Dense. Occasionally vital in an emergency. Dewey would sleep on you.", re: 'happy' },
          { t: "Romance.", v: -1, r: "Presumptuous. Also, that is the shelf the leak drips on.", re: 'neutral' } ] },
        { q: "Would you live forever, if you had to stay in one room to do it?", e: 'neutral', a: [
          { t: "No. The point is going outside.", v: 2, r: "...You said that very quickly. As if it were obvious. I have been thinking about it for years.", re: 'surprised' },
          { t: "Depends who's in the room.", v: 1, r: "That is an evasion. A charming one. Evasion noted.", re: 'blush' },
          { t: "Yes, if it had books.", v: -1, r: "That is my nightmare dressed up as my dream. Please do not encourage it.", re: 'sad' } ] },
        { q: "Do you believe the legend of the Great Low Tide?", e: 'neutral', a: [
          { t: "I believe people believe it. That's enough.", v: 2, r: "Yes. Belief is a kind of archive. A thing stays true as long as someone keeps it.", re: 'happy' },
          { t: "Completely.", v: 1, r: "A romantic. I will try very hard to hold it against you.", re: 'neutral' },
          { t: "No. It's for tourists.", v: -1, r: "Possibly. But tourists do not invent legends. Lonely people do.", re: 'sad' } ] },
        { q: "What sound do you think the old city made at night?", e: 'neutral', a: [
          { t: "Vending machines, humming.", v: 2, r: "...Yes. Grandmother said that. Ten thousand vending machines, humming. Like a choir that only knew one note.", re: 'surprised' },
          { t: "Trains.", v: 1, r: "The last one left at forty minutes past midnight. People ran for it. I would have liked to run for something.", re: 'neutral' },
          { t: "Silence.", v: -1, r: "No. It was never silent. That is the one thing everybody agrees on.", re: 'neutral' } ] },
        { q: "I cannot swim. Is that funny?", e: 'neutral', a: [
          { t: "A little, yes.", v: 2, r: "Good. It is. I am an archivist on a boat. I am aware. It keeps me humble.", re: 'happy' },
          { t: "I'll teach you.", v: 0, r: "Ambitious. Perhaps. In a bath. With a supervisor and a waiver.", re: 'neutral' },
          { t: "That's terrible! You live on a boat!", v: -1, r: "It is not terrible. It is a lifestyle. Please lower your voice. The fish are listening.", re: 'angry' } ] },
        { q: "What are you looking at?", e: 'blush', a: [
          { t: "You. Trying to work you out.", v: 2, r: "Good. Keep trying. I will not make it easy. You will enjoy that.", re: 'blush' },
          { t: "The stars behind you.", v: 1, r: "...Fair. They are very good tonight. Carry on.", re: 'neutral' },
          { t: "Your beautiful eyes.", v: -2, r: "That is the third-worst line in 'The Cartographer's Second Wife.' The worst involves a compass.", re: 'angry' } ] }
      ],
      end: {
        great: ["That was a good day. I will write it down tonight. All of it. Even the part where you dropped the tea.", "Thank you, {name}. I find I do not want to go back to the ferry yet. That is new. I will study it."],
        good: ["Pleasant. Genuinely. I am not being polite. I am rarely polite.", "A satisfactory outing. Same time again? I am asking. I do not usually ask."],
        bad: ["I think I will go back to the library now. The books are easier. That is not a compliment to the books.", "Hm. Some chapters do not work. We can revise. Good night."]
      }
    },

    phone: {
      hello: ["Floating Library. Tsukishiro speaking. ...Oh. It is you. Hello.", "Tsukishiro. You have reached me between chapters. Be brief, or be interesting."],
      accept: [
        "Yes. I will be there four minutes early. Do not be later than six.",
        "Agreed. I will bring a book in case you are dull. I suspect I will not open it.",
        "Very well. I have written it in my diary. In ink. That is a significant commitment."
      ],
      decline: [
        "I am sorry. That is donation intake day. I cannot leave the memories unattended.",
        "No. Not because of you. Because of a leak on B-deck and three hundred wet atlases.",
        "I cannot. Ask me again. I want that on record. Ask again."
      ],
      chat: [
        "Dewey knocked an entire shelf of poetry into the bilge today. I spent the afternoon drying haiku with a hairdryer. It felt very on-theme.",
        "I am reading a mystery in which the detective is a lighthouse keeper. I have identified the murderer. It is the lighthouse. That was a joke. I hope.",
        "Someone donated a recording of rain on a pre-flood train window. I have listened to it eleven times. It is the best thing I have heard this year."
      ]
    },

    invite: {
      accept: ["Yes. I will come. Steer me away from crowds and toward anything with a narrative.", "A festival. With you. ...Yes. I find that I want to. Noted."],
      decline: ["I am afraid I have promised the evening to the archive. It is not a better offer. Only an older one.", "No. I am sorry. Ask me next time. I do not say that to people."]
    },

    events: [
      // ---------------------------------------------------------------- 1
      { id: 'shiori_1', title: 'Elementary', where: 'library', minAff: 8, after: null,
        script: [
          { bg: 'library', time: 'day' },
          { bgm: 'town' },
          { n: "The Floating Library smells of paper, diesel and rain. Light off the canal wobbles across the ceiling of the old car deck like it is underwater too." },
          { n: "You set a crate of donated books on the counter of the old ticket booth. Shiori looks at you over her glasses for a long, unhurried moment." },
          { c: 'shiori', e: 'neutral', t: "You had melon bread for breakfast. You were splashed by a water-bus on the Nishi canal at roughly twenty past eleven." },
          { c: 'shiori', e: 'neutral', t: "And you are avoiding Granny Ume. Because you dented a boat." },
          { c: 'me', t: "How could you possibly--" },
          { c: 'shiori', e: 'neutral', t: "Sugar crust on your left cuff. The Nishi water-bus leaves a salt line exactly at knee height, still damp. It is now eleven forty." },
          { c: 'shiori', e: 'neutral', t: "The dent is a guess. You walked in like a {man} who had dented something and hoped nobody had noticed. Was I right?" },
          { choice: [
            { t: "Deduce something about her in return.", aff: 6, flag: 'shiori_deduce', then: [
              { c: 'me', t: "You haven't left this ferry in days. Your shoes have no salt on them at all, and there's shelf dust on both knees." },
              { n: "Shiori looks down at her own shoes. Then at her knees. Then at you, as if you have just walked out of the wall." },
              { c: 'shiori', e: 'surprised', t: "...Five days. You were close." },
              { c: 'shiori', e: 'neutral', t: "Nobody has done that to me before. I did not enjoy it." },
              { c: 'shiori', e: 'blush', t: "I would like you to do it again at some point. For comparison." } ] },
            { t: "Admit she's right about the dent.", aff: 3, then: [
              { c: 'me', t: "It was a very small dent." },
              { c: 'shiori', e: 'happy', t: "They always are, at first. Honesty. Rare in couriers. Your late fee is waived. You did not have a late fee. It is waived anyway." } ] },
            { t: "\"That's a little creepy.\"", aff: -2, then: [
              { c: 'shiori', e: 'neutral', t: "Yes. I am told. Detectives are creepy right up until they are useful. Then they are 'perceptive'." } ] }
          ] },
          { c: 'shiori', e: 'neutral', t: "Inspector Hagi says a detective does not look at what is there. She looks at what is missing. A clean cup. A dry shoe. A gap on a shelf." },
          { c: 'shiori', e: 'neutral', t: "I have read all forty-one Hagi novels. Twice. That is what you get, living on a ferry that does not go anywhere." },
          { c: 'shiori', e: 'happy', t: "Thank you for the books. Come back when you have a fact. Or a dent. I am beginning to like dents." }
        ] },

      // ---------------------------------------------------------------- 2
      { id: 'shiori_2', title: 'Donation Day', where: 'library', minAff: 18, stats: { smarts: 25 }, after: 'shiori_1',
        script: [
          { bg: 'library', time: 'day' },
          { bgm: 'tender' },
          { n: "The first Sunday of the month is donation day. A line stretches down the ferry ramp: people with shoeboxes, carrier bags and, in one case, a traffic cone." },
          { n: "Shiori sits at a heavy black typewriter. Each person tells her one memory of the city before the water. She types it onto an index card." },
          { n: "An old man in a pressed shirt sits down, takes his cap off, and holds it in both hands." },
          { n: "'There was a vending machine on the corner in Udagawa-cho,' he says. 'In winter it sold hot corn soup in a can.'" },
          { n: "'You could never get the last kernels out. So you tapped the bottom of the can. Everyone did it. The whole city, tapping, all winter.'" },
          { sfx: 'blip' },
          { n: "Shiori types it word for word. She reads it back to him. He nods. She files the card in a long wooden drawer and thanks him as if he had given her a kidney." },
          { c: 'shiori', e: 'neutral', t: "Mr. Oda. He comes every year. It is always the corn soup. He thinks it is a different memory each time." },
          { c: 'shiori', e: 'neutral', t: "I have never told him. It is a better memory every year. I keep all of them." },
          { n: "When the line is gone, she rolls a fresh card into the typewriter and looks at you." },
          { c: 'shiori', e: 'neutral', t: "Your turn. You are from inland. Your memories count as 'before' too. Before here. Donate one." },
          { choice: [
            { t: "\"The first time I saw this city from the ferry.\"", aff: 5, flag: 'shiori_card', then: [
              { c: 'me', t: "The rooftops came up out of the mist like islands. The neon was still on from the night. Somebody was hanging laundry on a drowned billboard." },
              { c: 'shiori', e: 'neutral', t: "That was this year. That is not a 'before' memory." },
              { c: 'me', t: "It will be." },
              { n: "Her fingers stop above the keys. For a moment she looks at you like a sentence she hasn't finished reading." },
              { c: 'shiori', e: 'blush', t: "...Yes. It will be. Nobody has ever donated a memory from the present. I will need a new rule. I will make one." } ] },
            { t: "\"The bell at the level crossing back home.\"", aff: 4, flag: 'shiori_card', then: [
              { c: 'me', t: "Every evening at six the last freight train went through and the bell rang for exactly two minutes. You could set your watch by it." },
              { c: 'shiori', e: 'happy', t: "Exactly two minutes. You timed it. Of course you did. You are going to be a very good donor." } ] },
            { t: "\"I don't really have any worth keeping.\"", aff: -1, then: [
              { c: 'shiori', e: 'neutral', t: "That is what everyone says. Right before they say the best one." },
              { c: 'shiori', e: 'neutral', t: "The card will wait. Cards are patient. That is their only virtue, and they have it in abundance." } ] }
          ] },
          { if: 'shiori_card', then: [
            { sfx: 'blip' },
            { n: "She types it, pulls the card free, and writes a number in the corner in pencil: 4,112. Then she files it in the long wooden drawer, very gently." },
            { c: 'shiori', e: 'neutral', t: "Card four thousand one hundred and twelve. You are in the archive now, {name}. Permanently. There is no unsubscribing." }
          ] }
        ] },

      // ---------------------------------------------------------------- 3
      { id: 'shiori_3', title: 'Second Magnitude', where: 'rooftop', minAff: 30, after: 'shiori_2',
        script: [
          { bg: 'rooftop', time: 'night' },
          { bgm: 'night' },
          { n: "The rooftop garden at night. Laundry lines sway between tomato frames. Down below, the canals are black glass with lanterns sliding across them." },
          { n: "Shiori has set up an old brass telescope between two rows of cabbages. She adjusts it with tiny, exact movements." },
          { c: 'shiori', e: 'neutral', t: "This was my grandmother's. She bought it the year after the water. When the lights went out, she said, the sky came back." },
          { c: 'shiori', e: 'neutral', t: "The flood took the ground floor of the whole city. In exchange it gave back the stars. She thought that was a poor trade. She used the telescope anyway." },
          { c: 'shiori', e: 'sad', t: "I was born seventeen years after the water. I have never seen a dry street. I have never heard a train. I have only ever seen this sky." },
          { c: 'shiori', e: 'neutral', t: "Go on. Look. Tell me what you see." },
          { choice: [
            { t: "\"Show me your favourite.\"", aff: 4, flag: 'shiori_stars', then: [
              { n: "She leans past you to move the telescope. Her hair smells faintly of old paper and green tea." },
              { c: 'shiori', e: 'neutral', t: "Vega. And across the Milky Way from her, Altair. The weaver and the herdsman. They are allowed to meet once a year." },
              { c: 'shiori', e: 'neutral', t: "I always thought the story was a tragedy. Grandmother said it was simply efficient. One meeting a year. No chance to get bored." },
              { c: 'shiori', e: 'blush', t: "...I have since revised my opinion. It is a tragedy. Do not tell her. She is dead, but do not tell her." } ] },
            { t: "\"Honestly? I can't tell any of them apart.\"", aff: 2, flag: 'shiori_stars', then: [
              { c: 'shiori', e: 'happy', t: "Good. Honesty. Then I will teach you one. Only one. One is how it starts." },
              { c: 'shiori', e: 'neutral', t: "That bright one is Vega. Look again tomorrow, and you will find it without me. That is the whole trick of the sky." } ] },
            { t: "Point at a random star and name it after her.", aff: -1, then: [
              { c: 'shiori', e: 'neutral', t: "Please do not name stars after me. There is a man in Upper Ginza who sells that service. It is a fraud. The stars have not consented." },
              { c: 'shiori', e: 'blush', t: "...Which one was it, though. For reference." } ] }
          ] },
          { n: "She sits back on an upturned bucket. Her hand goes to the small brass key on the cord around her neck. She turns it over, the way some people bite a nail." },
          { c: 'me', t: "What does the key open?" },
          { c: 'shiori', e: 'neutral', t: "A room on the ferry. I will not tell you which one." },
          { c: 'shiori', e: 'happy', t: "Do not deduce it. I know you are going to try. I can see you trying. Your eyebrows are doing it." }
        ] },

      // ---------------------------------------------------------------- 4
      { id: 'shiori_4', title: 'Character Notes', where: 'cafe', minAff: 42, after: 'shiori_3',
        script: [
          { bg: 'cafe', time: 'day' },
          { bgm: 'town' },
          { n: "The houseboat cafe Kurage rocks gently at its mooring. Shiori sits in the corner booth, which is the only booth without a porthole, writing very fast." },
          { c: 'shiori', e: 'neutral', t: "Hold my place. Do not touch anything. I am going to complain about the tea. It is steeped for four minutes. It should be three." },
          { n: "She goes to the counter. Her notebook lies open on the table. You were not going to read it. Then you see your own name." },
          { n: "THE COURIER. 21. Laughs before the punchline, as if to reassure the joke. Carries parcels as though they are asleep." },
          { n: "Says 'thank you' to boats. Does not know {he} does this. Possibly the only person in the city who is exactly what {he} appears to be. (Check.)" },
          { choice: [
            { t: "Write a correction in the margin.", aff: 5, flag: 'shiori_margin', then: [
              { n: "You borrow her pencil and write, small and neat, under the last line: '{He} says thank you to boats because they are listening.'" },
              { n: "Shiori comes back. Sees the open notebook. Sees the pencil in your hand. Reads the margin." },
              { n: "Then something happens that you have never seen happen. Shiori Tsukishiro laughs. Out loud. One short, startled bark, like a seal." },
              { c: 'shiori', e: 'happy', t: "That-- No. I am sorry. That was undignified." },
              { c: 'shiori', e: 'blush', t: "Nobody has ever edited me before. It is a terrible feeling. Do it again sometime." } ] },
            { t: "Close the notebook and say nothing.", aff: 2, then: [
              { n: "You close it. Shiori comes back with a fresh pot of tea and stops, looking at the closed notebook." },
              { c: 'shiori', e: 'neutral', t: "It was open at page thirty-one. It is now closed. You are an honest {man} and a very poor liar. It is a good combination." } ] },
            { t: "Keep reading.", aff: -2, then: [
              { n: "You turn the page. A hand lands flat on the notebook. Shiori is standing over you with a teapot and no expression whatsoever." },
              { c: 'shiori', e: 'angry', t: "Reading somebody's draft is the one crime I cannot forgive." },
              { c: 'shiori', e: 'neutral', t: "...I will try. It will take some time. Possibly a whole pot of tea." } ] }
          ] },
          { n: "She sits. Pours. Turns her cup around three times, which you have learned means she is deciding whether to tell you something." },
          { c: 'shiori', e: 'neutral', t: "I am writing a novel. About the city before the water. It is called 'Ground Floor'. Because that is the part of the city we lost." },
          { c: 'shiori', e: 'neutral', t: "Every scene is built from the donated memories. The corn soup. The trains. The vending machines. Four thousand strangers' Tokyo." },
          { c: 'shiori', e: 'sad', t: "Four thousand memories. And none of them are mine." },
          { c: 'shiori', e: 'blush', t: "You were supposed to be a minor character. A courier who delivers one letter in chapter nine. You keep walking into other chapters." },
          { c: 'shiori', e: 'neutral', t: "I have asked you politely to leave them several times. On paper. You do not listen. That is very irritating in a character." },
          { flag: 'shiori_novel' }
        ] },

      // ---------------------------------------------------------------- 5
      { id: 'shiori_5', title: 'The Memory Room', where: 'library', minAff: 52, after: 'shiori_4',
        script: [
          { bg: 'library', time: 'night' },
          { bgm: 'tender' },
          { n: "After closing. The car deck is dark except for the green reading lamps. Dewey watches you both from Maritime Law with one eye." },
          { n: "Shiori leads you up a narrow stairway to a door marked FIRST CLASS LOUNGE in faded gold. She takes the brass key from around her neck." },
          { c: 'shiori', e: 'neutral', t: "This was Grandmother's room. She called it the memory room. It has been sealed since she died, three years ago. Only I come in." },
          { sfx: 'door' },
          { n: "Inside: a long room with round portholes. Card drawers from floor to ceiling. Shoeboxes of photographs. Cassettes in neat towers, labelled in two hands." },
          { n: "A worn green armchair. A typewriter. And on the desk, a stack of manuscript paper as thick as a brick, held down by a beach stone." },
          { flag: 'shiori_room' },
          { c: 'shiori', e: 'neutral', t: "Every memory anyone ever gave us is in here. Grandmother's first. Then mine. Four thousand, one hundred and some." },
          { c: 'shiori', e: 'neutral', t: "I come here every night after closing. I read the cards. I write. I listen to the cassettes. Rain on a train window. A school bell. A woman laughing." },
          { c: 'shiori', e: 'sad', t: "I am homesick for a place I have never been. Is that ridiculous?" },
          { c: 'shiori', e: 'sad', t: "Everything I love is finished. That is why I love it. The past has the decency to stay where you put it." },
          { c: 'shiori', e: 'sad', t: "The present keeps moving. People in the present leave. My parents went inland when I was twelve. Grandmother left too, in her way." },
          { c: 'shiori', e: 'neutral', t: "In here, nobody leaves. They are all exactly where I filed them." },
          { choice: [
            { t: "\"Then come outside with me. Right now.\"", aff: 6, flag: 'shiori_glow', then: [
              { c: 'shiori', e: 'surprised', t: "Now? It is eleven at night. There is nothing outside but canal." },
              { c: 'me', t: "Exactly. Something's happening out there you'll never get back." },
              { bg: 'dock', time: 'night' },
              { bgm: 'night' },
              { n: "You lead her down the ramp to the water's edge. And the canal is glowing." },
              { fx: 'sparkle' },
              { n: "Sea sparkle. Every ripple, every passing oar, every fish flicks a trail of cold blue light through the black water, then fades." },
              { c: 'shiori', e: 'surprised', t: "Noctiluca. Plankton. It happens a few nights a year. I have read about it. I have never..." },
              { c: 'shiori', e: 'blush', t: "This is not in any of the cards." },
              { n: "She crouches and trails one hand in the water. It lights up around her fingers. She watches it fade, and does not try to write it down." } ] },
            { t: "\"It isn't ridiculous.\"", aff: 3, then: [
              { c: 'shiori', e: 'sad', t: "Thank you. You are being kind. It is a little ridiculous." },
              { c: 'shiori', e: 'neutral', t: "But I would rather be ridiculous in here with you than sensible in here on my own. I did not plan to say that." } ] },
            { t: "\"Why not write about yourself instead?\"", aff: 2, then: [
              { c: 'shiori', e: 'neutral', t: "There is nothing to write. A girl reads in a room. Chapter two: she continues." },
              { c: 'shiori', e: 'sad', t: "That is precisely the problem. Thank you for noticing it. I wish you had not." } ] }
          ] },
          { n: "When you leave, she locks the memory room behind you. Then she stands with her hand on the door for a moment longer than she needs to." },
          { c: 'shiori', e: 'neutral', t: "You are the first person I have let in. I am filing that. I do not know where yet." }
        ] },

      // ---------------------------------------------------------------- 6
      { id: 'shiori_6', title: 'Dragging Anchor', where: 'library', minAff: 60, after: 'shiori_5',
        script: [
          { bg: 'library', time: 'night' },
          { bgm: 'tension' },
          { fx: 'rain' },
          { n: "The storm arrives at nine and does not knock. By ten, the Floating Library is groaning against its moorings like an animal pulling at a rope." },
          { fx: 'shake' },
          { n: "One mooring line snaps with a sound like a gunshot. The whole ferry swings. Somewhere below, water is coming in." },
          { c: 'shiori', e: 'surprised', t: "The memory room. The forward porthole was cracked. I meant to have it fixed. I had it on a list." },
          { n: "You follow her up the stairs at a run. In the memory room, sea water is sheeting through a crack in the glass and pooling across the floor." },
          { n: "It is ankle deep and rising. The lowest card drawers are already dark with water. On the desk, the manuscript of 'Ground Floor' sits in the spray." },
          { c: 'shiori', e: 'angry', t: "The drawers. The bottom drawers first. Those are the oldest cards. Grandmother's. Help me." },
          { n: "She is already on her knees in the cold water, hauling out a drawer. She cannot swim. The ferry lurches again." },
          { choice: [
            { t: "Grab the manuscript off the desk.", aff: 5, flag: 'shiori_ms', then: [
              { n: "You snatch the stack of paper, stuff it inside your jacket, and zip it to the chin. Then you drop to your knees and drag drawers beside her." },
              { c: 'shiori', e: 'surprised', t: "You saved the wrong thing. That is a first draft. These are four thousand people." },
              { c: 'shiori', e: 'sad', t: "...You saved my thing. Nobody saves my thing. Including me." } ] },
            { t: "Help her with the card drawers.", aff: 3, then: [
              { n: "You work side by side, drawer after drawer, stacking them on the armchair, on the shelves, on top of the typewriter. Your hands go numb." },
              { n: "Behind you, a gust of spray soaks the manuscript on the desk through. The ink runs. She sees it. She keeps working." },
              { c: 'shiori', e: 'neutral', t: "It was a first draft. Everything is a first draft. These are not. Keep going." } ] },
            { t: "Pull her out of the flooding room first.", aff: 4, flag: 'shiori_first', then: [
              { n: "You take her by both shoulders and haul her up and out onto the dry stairway. She fights you for exactly one second." },
              { c: 'shiori', e: 'angry', t: "Let go. I am not the thing that needs saving tonight. The cards are--" },
              { c: 'me', t: "You can't swim. The cards can't drown." },
              { n: "She stares at you, soaked to the knee, hair plastered to her face." },
              { c: 'shiori', e: 'sad', t: "...You put me before the archive. Nobody has ever ranked me above the cards. Including me." },
              { n: "Then she goes back in. But this time she lets you hold on to her belt while she does it." } ] }
          ] },
          { fx: 'flash' },
          { n: "Engines outside. Torch beams through the rain. Three Otter Express boats come alongside, and a small figure in a yellow raincoat stands in the bow of the first." },
          { c: 'ume', t: "Fumi Tsukishiro's boat does not sink on my watch! Daigo, the bow line! Chikuwa, out of the way!" },
          { n: "The couriers lash the ferry to two drowned lampposts and a very surprised houseboat. By midnight the library is steady, and the rain is only rain." },
          { fx: 'norain' },
          { bgm: 'tender' },
          { n: "Later, Shiori sits on the stairs in a borrowed Otter Express jacket, holding a mug of Granny Ume's terrifying ginger tea." },
          { c: 'shiori', e: 'neutral', t: "We lost twelve cards. I know which twelve. I will go and find the people and ask them again. Some of them will still remember." },
          { c: 'shiori', e: 'sad', t: "Some of them will not. That is the thing about the present. It keeps happening to the past." },
          { c: 'shiori', e: 'love', t: "...Thank you for coming. You did not have to come. You came at a run. I heard you on the ramp. You run very loudly." }
        ] },

      // ---------------------------------------------------------------- 7
      { id: 'shiori_7', title: 'Off the Outline', where: 'date', minAff: 68, after: 'shiori_6',
        script: [
          { bg: 'rooftop', time: 'evening' },
          { bgm: 'tender' },
          { n: "You walk her home along the rooftop gardens. The sun is going down orange over the drowned towers and the laundry lines are full of it." },
          { n: "Halfway across a footbridge, Shiori stops and takes four folded sheets of paper from her cardigan pocket." },
          { c: 'shiori', e: 'blush', t: "I have a confession. I wrote today. In advance. As a chapter. Last night." },
          { c: 'shiori', e: 'neutral', t: "In my version, you said something about the weather, and I said something clever, and at the end you walked me home in respectful silence." },
          { c: 'shiori', e: 'neutral', t: "In the real version you did none of that. You talked about eels for eleven minutes. I laughed twice. I do not laugh in my own book." },
          { c: 'shiori', e: 'blush', t: "You have ruined my outline. Completely. I would like it noted that I am not as upset as I should be." },
          { choice: [
            { t: "\"Throw the outline away.\"", aff: 5, flag: 'shiori_present', then: [
              { n: "She looks at the pages for a long moment. Then she folds them, crease by exact crease, into a paper boat." },
              { n: "She leans over the rail and sets it on the canal. It turns once in the current and sails off under the bridge, toward the sea." },
              { c: 'shiori', e: 'surprised', t: "That is the first thing I have written that I have not kept. My hands are shaking. That is absurd. It was four pages." },
              { c: 'shiori', e: 'love', t: "...It felt wonderful. Do not tell anyone at the library. They will think I have been replaced." } ] },
            { t: "\"Did I do better or worse than in the book?\"", aff: 3, then: [
              { c: 'shiori', e: 'neutral', t: "Worse. You were wittier in the book. You had better timing. Your shirt was ironed." },
              { c: 'shiori', e: 'love', t: "But you were not there, in the book. You were here, tonight. That turns out to matter more than wit. I did not expect that." } ] },
            { t: "\"Read me what you wrote.\"", aff: 2, then: [
              { n: "She reads it aloud, deadpan. In it, you are very tall and say 'indeed' twice. By the second 'indeed' you are both laughing too hard to go on." },
              { c: 'shiori', e: 'happy', t: "This is terrible. I am an excellent archivist and a terrible prophet. Please never say 'indeed' to me." } ] }
          ] },
          { c: 'shiori', e: 'neutral', t: "I think I have been writing the present in advance so that it could not surprise me. So nothing could happen that I had not filed." },
          { c: 'shiori', e: 'blush', t: "You keep happening anyway. It is very unprofessional of you. Please continue." }
        ] },

      // ---------------------------------------------------------------- 8
      { id: 'shiori_8', title: 'The Vault Offer', where: 'library', minAff: 76, stats: { smarts: 80 }, after: 'shiori_7',
        script: [
          { bg: 'library', time: 'evening' },
          { bgm: 'sad' },
          { n: "There is a letter on the counter of the ticket booth. Heavy cream paper, gold edges. The Kurogane Corporation seal: a wave breaking against a wall." },
          { c: 'shiori', e: 'neutral', t: "They want me to be head archivist of the new Kurogane Memorial Archive. In Upper Ginza. Inside the seawall." },
          { c: 'shiori', e: 'neutral', t: "Climate-controlled. Fireproof. Flood-proof. Thirty metres of concrete. They would take the whole collection. Every card. Every cassette." },
          { c: 'shiori', e: 'neutral', t: "The ferry would be scrapped. 'Retired with honour,' the letter says. I have checked. Honour is not a recognised maritime status." },
          { c: 'shiori', e: 'sad', t: "Visiting is by appointment only. They estimate twelve appointments a year. Mostly researchers." },
          { c: 'shiori', e: 'sad', t: "After the storm I keep thinking: one more bad night, and everything Grandmother saved is gone. They are offering forever. Nobody offers forever." },
          { c: 'shiori', e: 'neutral', t: "I would like your opinion. I do not usually want opinions. I find I want yours specifically." },
          { choice: [
            { t: "\"A library nobody visits is just a very nice box.\"", aff: 6, flag: 'shiori_stay', then: [
              { n: "Shiori goes very still. Then she gets up, goes to a drawer in the ticket booth, and pulls out a card without having to search for it." },
              { c: 'shiori', e: 'surprised', t: "'A library nobody visits is just a box with good manners.' Fumi Tsukishiro, 2061. Card nineteen." },
              { c: 'shiori', e: 'love', t: "You said nearly the same thing. You never met her. That is either a coincidence or a very good sign. I am an archivist. I do not believe in coincidences." } ] },
            { t: "\"Wherever you choose, I'll come and find you.\"", aff: 4, flag: 'shiori_find', then: [
              { c: 'shiori', e: 'neutral', t: "Even by appointment?" },
              { c: 'me', t: "Even by appointment." },
              { c: 'shiori', e: 'love', t: "You would hate the appointment system. It has forms. ...You would fill them in anyway. I know you would. That is the problem." } ] },
            { t: "\"Take it. You'd finally be safe.\"", aff: -3, then: [
              { c: 'shiori', e: 'sad', t: "Safe. Yes. That is the word they used as well. Three times. Once in bold." },
              { c: 'shiori', e: 'neutral', t: "...You mean it kindly. I know that. It is just that I have been safe for twenty-three years, and I am not sure I have been anything else." } ] }
          ] },
          { c: 'shiori', e: 'neutral', t: "I will give them my answer after the Great Low Tide." },
          { c: 'shiori', e: 'neutral', t: "Grandmother crossed that intersection every day on her way to work. I would like to stand on it once before I decide anything." },
          { c: 'shiori', e: 'blush', t: "Where the past and the present are the same street, for three hours. It seems like the right place to choose between them." }
        ] },

      // ---------------------------------------------------------------- 9
      { id: 'shiori_9', title: 'Card 4,113', where: 'library', minAff: 84, stats: { smarts: 90 }, after: 'shiori_8',
        script: [
          { bg: 'library', time: 'night' },
          { bgm: 'tender' },
          { n: "The memory room. The porthole has been fixed with new glass and a great deal of Granny Ume's opinion. A fresh card sits in the typewriter." },
          { c: 'shiori', e: 'neutral', t: "Sit. Please. I would like a witness. This is a formal occasion." },
          { c: 'shiori', e: 'neutral', t: "In twenty-three years I have catalogued four thousand memories. Tonight I am donating one. My own. The first." },
          { c: 'shiori', e: 'blush', t: "I have rewritten it eleven times. Then I stopped rewriting it, because I noticed that was the old habit. So it is going in as it is." },
          { sfx: 'blip' },
          { if: 'shiori_glow', then: [
            { n: "She types slowly. You read it over her shoulder: 'The night the canal glowed. {He} took me outside. I put my hand in the water and did not write anything down.'" }
          ], else: [
            { if: 'shiori_stars', then: [
              { n: "She types slowly. You read it over her shoulder: 'Vega and Altair, from the library roof. I showed {him} one star. {He} found it again the next night, without me.'" }
            ], else: [
              { n: "She types slowly. You read it over her shoulder: 'Rain on the car-deck roof. {He} said {he} liked the sound. So do I. I had never told anyone.'" }
            ] }
          ] },
          { n: "At the bottom she types: Donor: S. Tsukishiro. Date: today. Category: present tense." },
          { flag: 'shiori_donor' },
          { if: 'shiori_card', then: [
            { n: "She writes 4,113 in the corner and opens the long wooden drawer. The card goes in directly behind yours. 4,112." },
            { c: 'shiori', e: 'love', t: "I have been holding this number since donation day. Nobody else was allowed to have it. I was very rude to a man with a traffic cone." }
          ], else: [
            { n: "She writes 4,113 in the corner and files it. Then she rolls a fresh blank card into the typewriter and pushes it toward you." },
            { c: 'shiori', e: 'love', t: "The next number is free. In case you ever think of something worth keeping. I suspect you will." }
          ] },
          { c: 'shiori', e: 'neutral', t: "Now. A matter of business. The Great Low Tide." },
          { c: 'shiori', e: 'blush', t: "I am inviting you to come with me. This is not a request for information. It is a request." },
          { choice: [
            { t: "\"Yes.\"", aff: 4, then: [
              { c: 'shiori', e: 'love', t: "Good. Short answer. I approve of short answers. That is the best one-word answer I have received in my career." } ] },
            { t: "\"Is that a date, Tsukishiro?\"", aff: 3, then: [
              { c: 'shiori', e: 'blush', t: "It is a date in the calendar sense and in the other sense. Both. Please do not make me file it twice." } ] },
            { t: "\"Only if you let me pick the snacks.\"", aff: 2, then: [
              { c: 'shiori', e: 'neutral', t: "Denied. You would bring takoyaki and get sauce on my manuscript. ...Fine. One takoyaki. Held at arm's length." } ] }
          ] },
          { n: "Dewey wanders in through the open door, sits on the new card drawer, and goes to sleep on top of both of you." }
        ] }
    ],

    fest: {
      lantern: [
        { bg: 'lantern', time: 'night' },
        { bgm: 'festival' },
        { n: "The canals are rivers of paper light. Food boats steam at every bridge. Children run along the rooftops with sparklers, shrieking." },
        { show: 'shiori', e: 'neutral' },
        { n: "Shiori wears an indigo yukata patterned with falling rain. There is a paperback tucked into her sleeve. 'For emergencies,' she says, when she sees you looking." },
        { c: 'shiori', e: 'neutral', t: "I have estimated nine thousand lanterns. Possibly ten. I lost count near the third bridge when a child set fire to a man's hat." },
        { c: 'shiori', e: 'neutral', t: "He was fine. The hat is now a lantern. It seemed in the spirit of things." },
        { n: "At a lantern boat she buys two and writes on hers in tiny, precise characters: FUMI TSUKISHIRO. OVERDUE." },
        { c: 'shiori', e: 'happy', t: "She was always late returning things. She would find it funny. She would be the only one." },
        { c: 'shiori', e: 'neutral', t: "Your turn. The lanterns are meant to carry messages to people who are gone. Or to the sea. The sea is not fussy." },
        { choice: [
          { t: "Write the name of someone you miss.", aff: 3, then: [
            { n: "You write your grandfather's name. She reads it, and nods once, seriously, as if being introduced." },
            { c: 'shiori', e: 'love', t: "Then they can find each other out there. Grandmother was very good with directions. She will show him around." } ] },
          { t: "Write 'Please return Shiori by midnight.'", aff: 2, then: [
            { c: 'shiori', e: 'neutral', t: "That is not how lanterns work." },
            { c: 'shiori', e: 'blush', t: "...It is, however, exactly how libraries work. I will allow it. Midnight. Not one minute after." } ] },
          { t: "Leave it blank.", aff: 0, then: [
            { c: 'shiori', e: 'neutral', t: "A blank lantern. Either very literary or very lazy. I will decide which once I know you better." } ] }
        ] },
        { n: "You set them on the water side by side. They bump together once, then drift apart toward the bay, then bump together again." },
        { fx: 'flash' },
        { sfx: 'fanfare' },
        { n: "The fireworks begin. Each one opens twice: once in the sky, and once, upside down, in the black canal." },
        { c: 'shiori', e: 'neutral', t: "Thirty-one. Thirty-two. Thirty-three. ...Do not look at me. I am counting." },
        { c: 'shiori', e: 'blush', t: "Now I have lost count. That was your fault. You were looking at me." },
        { c: 'shiori', e: 'love', t: "...I find that I do not mind. Note that down. I will not be saying it twice." }
      ],
      race: [
        { bg: 'dock', time: 'day' },
        { bgm: 'festival' },
        { n: "The Canal Cup. Bunting, brass bands on barges, a commentator shouting through a traffic cone. Shiori has brought a notebook full of numbers." },
        { c: 'shiori', e: 'neutral', t: "I have analysed the Courier Class. Daigo's boat has a four percent chance of winning. With Chikuwa aboard, six. The otter is aerodynamic." },
        { c: 'shiori', e: 'neutral', t: "The betting boat is taking hundred-yen stakes. I never bet. I would like to see what you do. For research." },
        { choice: [
          { t: "Bet on Daigo. He's family.", aff: 3, then: [
            { c: 'shiori', e: 'surprised', t: "Loyalty over statistics. Completely irrational." },
            { c: 'shiori', e: 'happy', t: "I will match your bet. Do not tell anyone. I have a reputation for arithmetic." } ] },
          { t: "Bet on the slowest, oldest boat in the race.", aff: 2, then: [
            { c: 'shiori', e: 'neutral', t: "The 'Kotobuki Maru Two.' Seventy years old. Held together by paint and spite." },
            { c: 'shiori', e: 'happy', t: "...I approve. Old things deserve to be backed occasionally. Not only preserved." } ] },
          { t: "Bet on the favourite.", aff: 0, then: [
            { c: 'shiori', e: 'neutral', t: "Sensible. Ninety-yen profit, at those odds. You may buy me one very small biscuit." } ] }
        ] },
        { sfx: 'chime' },
        { fx: 'shake' },
        { n: "The horn. Engines roar. Daigo's boat leaps off the line, perfectly, beautifully, with Chikuwa standing in the bow like a tiny admiral." },
        { n: "At the second bend, a mackerel jumps. Chikuwa goes in after it. Daigo goes in after Chikuwa. The boat finishes the course alone, in third place." },
        { c: 'shiori', e: 'surprised', t: "The boat came third without anybody in it. I did not model that. That was not in any of my columns." },
        { n: "Then, as the next heat roars past, Shiori stands up on the bench and cups her hands around her mouth." },
        { c: 'shiori', e: 'happy', t: "Go. Faster. Go faster." },
        { c: 'shiori', e: 'blush', t: "...That is all I have. I am out of words. That has never happened to me. It is very exhilarating. Sit down. No. Stay." }
      ],
      christmas: [
        { bg: 'ginza', time: 'night' },
        { bgm: 'date' },
        { n: "Upper Ginza on Christmas Eve. Machine-made snow drifts down onto the sky terrace and melts on contact with anything real." },
        { c: 'shiori', e: 'neutral', t: "The snow is made of potato starch and water. I looked it up. It is very convincing. I find that more depressing than if it were bad." },
        { n: "She stops at the Kurogane Books flagship. In the window, under spotlights, a first edition of 'The Tidewater Murders' sits behind glass. Two million yen." },
        { c: 'shiori', e: 'sad', t: "Nobody will ever read that copy. It will sit there being worth things. Books behind glass are taxidermy." },
        { choice: [
          { t: "\"Want to go back to a library where the books get touched?\"", aff: 3, then: [
            { c: 'shiori', e: 'surprised', t: "...Yes. Very much. Is that allowed? On Christmas Eve? In Ginza?" },
            { c: 'shiori', e: 'happy', t: "We will take the long way. Past the oden boat. I am told a man plays carols on a saw. I have been warned. I am curious." } ] },
          { t: "\"Let's find the worst bookshop in the city instead.\"", aff: 2, then: [
            { c: 'shiori', e: 'happy', t: "There is one in a drowned laundromat in Koto. All the books are slightly damp and nothing is in order. I adore it." } ] },
          { t: "\"I'll buy it for you someday.\"", aff: -1, then: [
            { c: 'shiori', e: 'neutral', t: "Please do not. I would never read it. I would be too afraid. It would be the most loved book I never opened." } ] }
        ] },
        { bg: 'market', time: 'night' },
        { bgm: 'tender' },
        { n: "Down on the canals it is colder and darker and much better. Real frost on the railings. Steam off the oden pots. Somewhere, unmistakably, a saw." },
        { n: "Shiori gives you a flat package wrapped in brown paper and tied with library string." },
        { n: "Inside is a notebook, hand-bound in old sailcloth. Your name is stitched on the cover in blue thread. Every page is blank." },
        { c: 'shiori', e: 'blush', t: "For your delivery log. So that something remembers this year. I bound it myself. The stitching on the 'a' is wrong. I left it." },
        { c: 'shiori', e: 'love', t: "Merry Christmas, {name}. Write in it badly. Write in it every day. That is the only way anything becomes an archive." }
      ],
      newyear: [
        { bg: 'shrine', time: 'day' },
        { bgm: 'festival' },
        { n: "New Year at the Sunken Shrine. The torii stands in the water at the foot of the hill. The stone steps are crowded and smell of grilled mochi." },
        { c: 'shiori', e: 'neutral', t: "Happy New Year. I have read that the steps number one hundred and eight. I have counted three times. They number one hundred and seven." },
        { c: 'shiori', e: 'neutral', t: "Someone is lying. Possibly the shrine. I find that I respect it." },
        { n: "At the top she throws her coin with great precision, claps twice, and prays in complete silence for a full minute. Then she bows again." },
        { c: 'shiori', e: 'neutral', t: "What did you wish for?" },
        { choice: [
          { t: "\"A year worth writing down.\"", aff: 3, then: [
            { c: 'shiori', e: 'surprised', t: "...That is almost exactly what I asked for." },
            { c: 'shiori', e: 'blush', t: "I asked for something worth donating. A memory of my own. If we asked for the same thing, the gods will assume it is urgent." } ] },
          { t: "\"It's a secret.\"", aff: 1, then: [
            { c: 'shiori', e: 'neutral', t: "Good. Wishes should be sealed. I will not deduce it. I am deducing it. Stop smiling, it is making it too easy." } ] },
          { t: "\"Nothing. I don't really believe in it.\"", aff: -1, then: [
            { c: 'shiori', e: 'neutral', t: "Neither do I. I wished anyway. Belief is optional. Paperwork is not." } ] }
        ] },
        { n: "You draw fortunes. Hers says GREAT BLESSING. She reads it four times and frowns at it." },
        { c: 'shiori', e: 'neutral', t: "Great blessing. Statistically suspicious. I have drawn 'small blessing' for nine consecutive years." },
        { c: 'shiori', e: 'blush', t: "Something must have changed. I will investigate. I have a suspect. {He} is standing next to me eating mochi." }
      ],
      valentine: [
        { bg: 'room', time: 'evening' },
        { bgm: 'tender' },
        { sfx: 'door' },
        { n: "Three knocks on your cabin door. Exactly three, evenly spaced, like someone reading out a call number." },
        { show: 'shiori', e: 'neutral' },
        { n: "Shiori stands on your rooftop holding a small box wrapped in brown paper. On the side is a white library label: 641.6. CHOCOLATE." },
        { c: 'shiori', e: 'neutral', t: "Good evening. I have catalogued this. It is chocolate. I made it. It is very nearly the shape I intended." },
        { n: "Inside, eight dark chocolates sit in a neat grid. Tucked under the lid is an index card, typed:" },
        { n: "'NOT OBLIGATION CHOCOLATE. See also: the other kind.'" },
        { choice: [
          { t: "Turn the card over.", aff: 4, then: [
            { n: "On the back, in pencil, so small you have to hold it up to the light: 'The author regrets nothing.'" },
            { c: 'shiori', e: 'blush', t: "You were not supposed to find that. Everyone forgets the back of the card." },
            { c: 'shiori', e: 'love', t: "...That is a lie. I knew you would find it. That is why I wrote it." } ] },
          { t: "\"What's 'the other kind'?\"", aff: 2, then: [
            { c: 'shiori', e: 'blush', t: "There are two kinds. You are holding the second. I will not elaborate. I have already elaborated, in writing, on the card." } ] },
          { t: "\"Thanks for the obligation chocolate!\"", aff: -3, then: [
            { c: 'shiori', e: 'angry', t: "...You did not read the card." },
            { c: 'shiori', e: 'neutral', t: "Read the card. I am going to stand here, on your roof, in the cold, while you read the card." },
            { n: "You read the card. She watches you read it with an expression like a closed book being slowly, slowly opened." } ] }
        ] },
        { c: 'shiori', e: 'neutral', t: "Eat one now. I need to know whether the salt was a mistake. I added it on purpose. I need to know if it was a mistake on purpose." }
      ]
    },

    ripple: [
      { bgm: 'sad' },
      { c: 'shiori', e: 'neutral', t: "You have not been to the library in five weeks. I know because Dewey has started sleeping in seat fourteen." },
      { c: 'shiori', e: 'neutral', t: "I am not hurt. I am observant. From the outside, I am told, they look similar." },
      { c: 'shiori', e: 'sad', t: "I kept a book aside for you. It is still on the counter. People keep asking about it. I keep saying it is reserved." },
      { choice: [
        { t: "\"I'm sorry. I'll come and get it this week.\"", aff: 3, then: [
          { c: 'shiori', e: 'neutral', t: "Good. It is due back in fourteen days. I will be counting. Not the days. I will be counting something." } ] },
        { t: "\"It's been busy with deliveries.\"", aff: 0, then: [
          { c: 'shiori', e: 'neutral', t: "Of course. Everything arrives somewhere. ...It would be pleasant if, occasionally, you arrived here." } ] }
      ] }
    ],
    rumor: "Shiori has been quietly telling the library regulars that {name} is 'a short story pretending to be a novel.'",

    confess: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'tender' },
      { n: "The water has gone. The Shibuya crossing lies bare under the moon, its stripes slick and green, puddles everywhere holding pieces of the sky." },
      { n: "Shiori stands on the corner by the old station, holding a faded photograph at arm's length, moving it a little left, a little right." },
      { show: 'shiori', e: 'neutral' },
      { c: 'shiori', e: 'neutral', t: "Card two thousand two hundred and eight. A photograph, taken in June 2047. Look. Hold it up. Line it up with the buildings." },
      { n: "In the photograph, the crossing is full of umbrellas, hundreds of them, all moving at once. In front of you, the same lines, empty and shining." },
      { c: 'shiori', e: 'neutral', t: "The buildings are about five floors shorter now, and covered in mussels. Otherwise, it is the same. It is exactly the same." },
      { c: 'shiori', e: 'sad', t: "Grandmother crossed here every morning for eleven years. On this stripe. I have checked the angle. I have wanted to stand here all my life." },
      { c: 'shiori', e: 'neutral', t: "Now I am standing here. And I find I am not looking at the photograph." },
      { if: 'shiori_stay', then: [
        { c: 'shiori', e: 'neutral', t: "I wrote to Kurogane this morning. I declined. A library nobody visits is just a very nice box. You said that. Grandmother said it first." },
        { c: 'shiori', e: 'happy', t: "You will both get a footnote. Hers is longer. She has seniority." }
      ], else: [
        { if: 'shiori_find', then: [
          { c: 'shiori', e: 'neutral', t: "I declined the Kurogane offer. You said you would come and find me anywhere. I realised I did not want to be anywhere that needed finding." }
        ], else: [
          { c: 'shiori', e: 'neutral', t: "I declined the Kurogane offer. I decided on the way here. On the walk. Unplanned. I appear to be becoming that sort of person." }
        ] }
      ] },
      { c: 'shiori', e: 'neutral', t: "I have prepared some remarks. They are in no particular order. That was very difficult for me. Please do not interrupt." },
      { if: 'shiori_deduce', then: [
        { c: 'shiori', e: 'neutral', t: "The first time we spoke properly, you deduced I had not left the ferry in five days. I have been out every week since. That is your fault." }
      ] },
      { if: 'shiori_card', then: [
        { c: 'shiori', e: 'blush', t: "Your memory is card four thousand one hundred and twelve. It is the most-read card in the drawer. All the readings are mine." }
      ] },
      { if: 'shiori_stars', then: [
        { n: "She points up, without looking, straight at Vega." },
        { c: 'shiori', e: 'neutral', t: "Once a year. I used to think that was efficient. Then tragic. I have revised again. It is simply not enough." }
      ] },
      { if: 'shiori_margin', then: [
        { c: 'shiori', e: 'happy', t: "You edited my notes. I left your correction in. It is the only line in 'Ground Floor' I did not write. It is the best one. That is annoying." }
      ] },
      { if: 'shiori_glow', then: [
        { c: 'shiori', e: 'love', t: "You took me out of the memory room to watch the canal glow. I still have not written it down properly. I am keeping it somewhere else." }
      ] },
      { if: 'shiori_ms', then: [
        { c: 'shiori', e: 'blush', t: "In the storm, you saved my manuscript inside your jacket. It smelled of two-stroke fuel for a month. I did not air it out. Deliberately." }
      ] },
      { if: 'shiori_first', then: [
        { c: 'shiori', e: 'sad', t: "In the storm, you pulled me out before the cards. I have thought about that more than about any book I have ever read." }
      ] },
      { if: 'shiori_present', then: [
        { c: 'shiori', e: 'happy', t: "And you made me throw an outline into a canal. I have not written anything in advance since. Including tonight. Especially tonight." }
      ] },
      { n: "She folds the remarks, carefully, and puts them away. Then she takes a single sheet of manuscript paper from her cardigan. It is blank." },
      { c: 'shiori', e: 'neutral', t: "The last chapter of 'Ground Floor.' I always meant it to be the old city. One final memory, perfectly preserved. A street that does not change." },
      { c: 'shiori', e: 'neutral', t: "I have changed my mind. The last chapter is tonight. Present tense. I cannot write it from a card. I have to be in it." },
      { if: 'shiori_donor', then: [
        { if: 'shiori_card', then: [
          { c: 'shiori', e: 'blush', t: "My first memory is card four thousand one hundred and thirteen. It sits right behind yours. In the drawer, they touch. I have checked." }
        ] },
        { c: 'shiori', e: 'love', t: "This will be my second memory. It will not need a card." }
      ] },
      { c: 'shiori', e: 'blush', t: "For three weeks I have been trying to find the right sentence for this moment. I wrote two hundred and six versions. I rejected every one." },
      { c: 'shiori', e: 'blush', t: "The two hundred and seventh is:" },
      { c: 'shiori', e: 'love', t: "I love you." },
      { c: 'shiori', e: 'neutral', t: "It is not a good sentence. It is very short, and nearly everyone has used it before. It has no footnotes." },
      { c: 'shiori', e: 'love', t: "It is, however, accurate. And I have never once handed in anything that was not accurate." },
      { c: 'shiori', e: 'neutral', t: "They say words spoken on this crossing are carried by the sea and never forgotten. As an archivist, I find that professionally threatening." },
      { c: 'shiori', e: 'love', t: "...And very convenient. I would like that one kept, please. Sea. If you are listening. File it somewhere safe." },
      { choice: [
        { t: "\"I love you too, Shiori.\"", aff: 5, then: [
          { c: 'shiori', e: 'surprised', t: "Present tense." },
          { c: 'shiori', e: 'love', t: "Good. That is the correct tense. I was worried you would use the conditional. People panic and use the conditional." } ] },
        { t: "\"Two hundred and six drafts?\"", aff: 5, then: [
          { c: 'shiori', e: 'angry', t: "Two hundred and five were bad. One was a limerick. I am not proud of the limerick." },
          { c: 'shiori', e: 'love', t: "...It rhymed 'courier' with 'furrier.' Do not ask me to recite it. Do not ask me to recite it now. I love you. Answer the question." },
          { c: 'me', t: "I love you too." } ] },
        { t: "Take her hand and say nothing at all.", aff: 5, then: [
          { n: "Her hand is cold and ink-stained and holds on to yours very precisely, the way she does everything." },
          { c: 'shiori', e: 'love', t: "You are doing the thing where you say nothing. It is better than everything I wrote. All two hundred and seven. That is very unfair." } ] }
      ] },
      { fx: 'pinkflash' },
      { sfx: 'heart' },
      { n: "She lifts the cord from around her neck. The small brass key turns once in the moonlight. Then she puts it over your head." },
      { c: 'shiori', e: 'love', t: "The memory room is not sealed any more. Somebody else should be able to get in. Without knocking." },
      { if: 'shiori_room', then: [
        { c: 'shiori', e: 'neutral', t: "You have already been inside. You know there is nothing in there but other people's weather. I would like you to have it anyway." }
      ] },
      { c: 'shiori', e: 'blush', t: "That was a metaphor. It is also an actual key. Please do not lose it. There is no spare. I am the spare." },
      { bgm: 'ending' },
      { n: "Far off, the sea turns over in its sleep. A thin sheet of silver water slides back across the crossing, over the stripes, around your shoes." },
      { c: 'shiori', e: 'neutral', t: "Here it comes. I cannot swim, you know." },
      { c: 'me', t: "I know." },
      { c: 'shiori', e: 'love', t: "I know you know. I am telling you so that you hold on. That is the subtext. I am explaining the subtext. That is how nervous I am." },
      { n: "You hold on. The water reaches your ankles, and she laughs, out loud, her real laugh, and does not write a single word down." },
      { c: 'shiori', e: 'love', t: "Last chapter. Present tense. ...I will write it tomorrow, {name}. Tonight I am busy being in it." }
    ],

    friendEnd: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'sad' },
      { n: "Shiori is on the corner of the surfaced crossing, holding a faded photograph up against the moonlit street, lining up the old buildings with the new." },
      { show: 'shiori', e: 'neutral' },
      { c: 'shiori', e: 'neutral', t: "Good evening. Card two thousand two hundred and eight. The crossing, 2047. It is the same street. Only drier, and busier, and gone." },
      { c: 'shiori', e: 'neutral', t: "I have not decided about Kurogane yet. I will decide tomorrow. I have been deciding tomorrow for some time. It is a very comfortable day." },
      { if: 'shiori_novel', then: [
        { c: 'shiori', e: 'happy', t: "You are in the novel, you know. From chapter nine. A very good minor character. The kind readers ask about afterward." }
      ], else: [
        { c: 'shiori', e: 'happy', t: "I am writing a novel. I never told you. You are in it, from chapter nine. A very good minor character. The kind readers ask about." }
      ] },
      { c: 'shiori', e: 'sad', t: "Not the last chapter. I am not sure yet who is in the last chapter. Possibly nobody. Possibly just a girl, reading in a room." },
      { c: 'shiori', e: 'neutral', t: "That is not your fault. Some stories are about the city. Not about the people walking across it." },
      { n: "The tide begins to come back. She lowers the photograph and looks at the real street for a long time, as if trying to memorise it." },
      { c: 'shiori', e: 'happy', t: "Thank you for this year, {name}. I will remember it. Professionally, and otherwise." },
      { n: "She walks back toward the library ferry. Halfway there she stops, takes out her notebook, and writes something down. She does not look back." }
    ],
    endingTitle: 'Present Tense'
  };
})();
