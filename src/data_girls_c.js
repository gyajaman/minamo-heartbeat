// data_girls_c.js — Kaede Fujimura and Mizuha Shiranami (secret girl)
// Plain-JS IIFE. Creates/extends window.GAME_DATA.girls only.
(function () {
  window.GAME_DATA = window.GAME_DATA || { girls: {} };
  var GAME_DATA = window.GAME_DATA;
  GAME_DATA.girls = GAME_DATA.girls || {};

  // ===================================================================
  //  KAEDE FUJIMURA
  // ===================================================================
  GAME_DATA.girls.kaede = {
    id: 'kaede', name: 'Kaede', full: 'Kaede Fujimura', age: 25, birthday: [11, 14],
    color: '#9a5cf0',
    role: 'Boat Mechanic',
    blurb: 'Runs a half-flooded garage on the Meguro canal. Races hydrofoils at night. Calls you "kid".',
    profile: [
      'Runs Fujimura Motors, her late grandfather\'s garage. The sign has said FUJIMURA OTORS since the M fell in the canal.',
      'Chews mint gum constantly. Smells of two-stroke oil and spearmint. Gets paid by Granny Ume in umeboshi.',
      'Used to drive for the night-racing team Neon Tide. The team split last year and she does not talk about it.',
      'Can tell what is wrong with an engine by ear from across a canal. Is much worse at telling what is wrong with herself.'
    ],
    stat: 'charm',
    weekday: 'market',
    haunts: { garage: 0.75, arcade: 0.35, market: 0.3, dock: 0.25 },

    // ---------------------------------------------------------------
    meet: [
      { n: 'The garage door is rolled halfway up. The floor slopes into black canal water, and a water taxi sits in the slipway with its engine cover off.' },
      { n: 'A pair of legs in work boots sticks out from under the hull. The rest of the person is somewhere underwater, or close to it.' },
      { c: 'kaede', e: 'neutral', t: 'If you\'re the parts guy, you\'re late. If you\'re not the parts guy, you\'re standing on my impeller.' },
      { n: 'I step off something that clanks.' },
      { c: 'me', t: 'Sorry! Sorry. ...Sorry, impeller.' },
      { n: 'She slides out on a plank trolley, wet to the shoulders, a flashlight clamped in her teeth, and looks at me for a long second.' },
      { c: 'kaede', e: 'surprised', t: 'Huh. Otter Express jacket. Ume finally hired a new one.' },
      { c: 'kaede', e: 'happy', t: 'Let me guess, you\'re the kid she was bragging about. "Has a boat licence AND all {his} fingers." High praise, from her.' },
      { c: 'me', t: 'I\'m {name}. And I\'m twenty-one.' },
      { c: 'kaede', e: 'happy', t: 'Sure you are, kid. Kaede Fujimura. This is my garage. That\'s my canal. The fish in the service pit are also mine, don\'t ask.' },
      { n: 'She digs a packet of mint gum out of her jacket, takes a piece, and offers me one without looking.' },
      { choice: [
        { t: 'Take the gum.', aff: 2, then: [
          { c: 'kaede', e: 'happy', t: 'Good. Now we smell the same. Engine oil and mint. Very exclusive fragrance. Upper Ginza can\'t afford it.' }
        ] },
        { t: '"What\'s wrong with the taxi?"', aff: 1, then: [
          { c: 'kaede', e: 'neutral', t: 'Kelp in the intake, and somebody\'s been running it on cheap fuel. Which means somebody at Otter Express. Which means you, soon.' },
          { c: 'kaede', e: 'happy', t: 'Don\'t look guilty. It\'s a good question. Most couriers just ask how long.' }
        ] },
        { t: '"Please don\'t call me kid."', aff: -1, then: [
          { c: 'kaede', e: 'happy', t: 'Ha! Okay. Noted. Filed. ...Ignored. You\'ll live, kid.' }
        ] }
      ] },
      { c: 'kaede', e: 'neutral', t: 'Anything on your boat sounds funny, bring it here before it gets expensive. I take cash, takoyaki, and interesting gossip.' },
      { n: 'She rolls back under the hull. A bubble of mint-scented swearing rises from the water.' }
    ],

    // ---------------------------------------------------------------
    talk: [
      // ---- tier 0: Acquaintance ----
      [
        [
          { n: 'Kaede is up to her elbows in an outboard motor.' },
          { c: 'kaede', e: 'neutral', t: 'Kid. Perfect timing. Hand me the ten.' },
          { choice: [
            { t: 'Hand her a wrench at random, confidently.', aff: -1, then: [
              { c: 'kaede', e: 'neutral', t: 'That\'s a twelve. Confidence is great, kid. It\'s just not a size.' }
            ] },
            { t: '"Which one is the ten?"', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'The one that says ten on it. No, I\'m serious. Look, there. Now you know something most of this canal doesn\'t.' }
            ] },
            { t: 'Read the sizes, find the ten, hand it over.', aff: 2, stat: { smarts: 1 }, then: [
              { c: 'kaede', e: 'happy', t: 'Look at that. Hired.' }
            ] }
          ] }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'You ever notice nobody in this city smells like anything? Everyone\'s soap is the same Kurogane soap.' },
          { c: 'kaede', e: 'happy', t: 'Me, I\'m two-stroke oil and spearmint. You always know where I\'ve been. Mostly under things.' },
          { n: 'She offers the gum packet. There is exactly one piece left, and she gives it to me anyway.' }
        ],
        [
          { n: 'An old vending machine leans against the garage wall, crusted in pink and white coral up to the coin slot.' },
          { c: 'kaede', e: 'neutral', t: 'Watch. Lower left corner, heel of the boot, like you mean it.' },
          { sfx: 'coin' },
          { n: 'She kicks it. Somewhere inside, something forty years old wakes up and drops a can of coffee.' },
          { choice: [
            { t: 'Drink it.', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'Brave! It\'s fine. The cans are restocked. By me. The machine just thinks it\'s 2049.' }
            ] },
            { t: '"Is that... safe?"', aff: 0, then: [
              { c: 'kaede', e: 'neutral', t: 'Safer than the canal water you swallow every time you fall off a pier. Which, Ume says, is weekly.' }
            ] }
          ] }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'Your boss owes me for three water pumps. She pays in umeboshi.' },
          { c: 'kaede', e: 'neutral', t: 'I have four jars. I don\'t even like umeboshi. I\'ve started using them as wheel chocks.' },
          { c: 'kaede', e: 'happy', t: 'Don\'t tell her. She\'d be so happy I found a use for them.' }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'So what does Ume have you driving? Let me guess. Otter Seven. The yellow one that pulls left.' },
          { choice: [
            { t: '"It\'s held together by tape and prayer."', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'Ha! The tape\'s mine. The prayer\'s Ume\'s. Neither is load-bearing, so drive gentle.' }
            ] },
            { t: '"It\'s a great boat."', aff: 0, then: [
              { c: 'kaede', e: 'neutral', t: 'It is not a great boat, kid. It\'s a loyal boat. That\'s different, and also kind of sadder.' }
            ] },
            { t: '"Can you make it faster?"', aff: 1, then: [
              { c: 'kaede', e: 'happy', t: 'I could. Then Ume would make me slower, permanently. That woman has a harpoon behind the counter.' }
            ] }
          ] }
        ],
        [
          { n: 'Kaede is hunched over an old racing cabinet, the water around its base glowing red and blue.' },
          { c: 'kaede', e: 'neutral', t: 'Steering on this one was three degrees off. Took me a month to notice. Took me a minute to fix.' },
          { c: 'kaede', e: 'happy', t: 'Now I hold the top score and nobody can say it\'s the machine. Go on. Try and beat KAE.' }
        ]
      ],

      // ---- tier 1: Friend ----
      [
        [
          { c: 'kaede', e: 'neutral', t: 'Have you eaten? Don\'t answer. You have the face of someone who had a melon bread for dinner standing up.' },
          { choice: [
            { t: '"...It was two melon breads."', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'Ha! Honest. Come on, the takoyaki boat docks at the corner in ten. My treat, your legs.' }
            ] },
            { t: '"I eat fine, thanks."', aff: -1, then: [
              { c: 'kaede', e: 'neutral', t: 'Sure, kid. Your stomach just made a noise like a bilge pump, but sure.' }
            ] }
          ] }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'You did not see me down by the Gutter Run at two in the morning last night. Because I wasn\'t there.' },
          { c: 'kaede', e: 'happy', t: 'And if I was, I didn\'t clip the harbour patrol\'s buoy. And if I did, it was asking for it.' },
          { n: 'She smiles around her gum like a cat that has been on someone else\'s roof.' }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'You know how a hydrofoil works? Little wings under the hull. Go fast enough and they lift the whole boat out of the water.' },
          { c: 'kaede', e: 'neutral', t: 'Below lift-off speed, though, those wings are just drag. You\'re a boat dragging its belly, wondering why it\'s so tired.' },
          { choice: [
            { t: '"So the trick is committing to the speed."', aff: 3, then: [
              { c: 'kaede', e: 'surprised', t: '...Yeah. Yeah, that\'s exactly the trick. Huh. You listen weird, kid. I mean that nice.' }
            ] },
            { t: '"Sounds dangerous."', aff: 0, then: [
              { c: 'kaede', e: 'happy', t: 'Everything good on the water is dangerous. Bathtubs are safe. Nobody writes songs about bathtubs.' }
            ] }
          ] }
        ],
        [
          { c: 'me', t: 'Why do you call me kid?' },
          { c: 'kaede', e: 'happy', t: 'Because you look both ways before crossing a canal. On foot. On a bridge.' },
          { choice: [
            { t: '"That\'s called being careful."', aff: 1, then: [
              { c: 'kaede', e: 'happy', t: 'That\'s called being a kid. Careful is when you look one way, because you already know the other one\'s clear.' }
            ] },
            { t: '"Fine. Then I\'m calling you Granny Kaede."', aff: 2, then: [
              { c: 'kaede', e: 'surprised', t: 'Wh... You little...! Ha! Okay. Okay, that landed. I\'m allowed to hit you with a rag now. That\'s the rule.' }
            ] }
          ] }
        ],
        [
          { n: 'Kaede is bending a glass tube over a blue gas flame. Half a neon sign lies across her workbench.' },
          { c: 'kaede', e: 'neutral', t: 'Ramen stall on the Sumida bend. Their sign used to say PHARMACY. Now it says RAMEN. Nobody could read PHARMACY anyway.' },
          { c: 'kaede', e: 'happy', t: 'Half the glowing words on this canal are mine, kid. I\'m the city\'s worst poet. One word at a time.' }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'Spring tide Thursday. If Ume parks the taxis on the low cleat again, you\'ll be swimming out to them.' },
          { c: 'kaede', e: 'neutral', t: 'Tell her I said so. Tell her it\'s from me, not you. She likes being bossed by me. She thinks it\'s character-building.' },
          { choice: [
            { t: '"Whose character?"', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'Ha! Mine, apparently. Fifteen years and still building.' }
            ] },
            { t: '"Thanks for the warning."', aff: 1, then: [
              { c: 'kaede', e: 'happy', t: 'S\'fine. Tide waits for nobody, except the people who read the table.' }
            ] }
          ] }
        ]
      ],

      // ---- tier 2: Close ----
      [
        [
          { n: 'A photo is tucked into the frame of Kaede\'s toolbox: two women in matching jackets on a racing hull, both laughing at something off-camera.' },
          { c: 'kaede', e: 'neutral', t: 'Old team. Neon Tide. That was a good night.' },
          { choice: [
            { t: '"Who\'s the other one?"', aff: 0, then: [
              { c: 'kaede', e: 'sad', t: 'My navigator. Was. ...Toolbox closes now, kid.' },
              { n: 'She shuts the lid on the photo, gently, like she does not want to wake it.' }
            ] },
            { t: 'Say nothing. Let her decide if she wants to talk.', aff: 2, then: [
              { c: 'kaede', e: 'neutral', t: '...Thanks. Some other night, maybe. Not on an empty stomach.' }
            ] }
          ] }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'What do you actually want, kid? Not this year. In general. Big picture. Engine and hull.' },
          { choice: [
            { t: '"Honestly? I don\'t know yet."', aff: 3, then: [
              { c: 'kaede', e: 'happy', t: 'Good answer. Everyone who says they know is lying or twelve. You\'re neither. Mostly.' }
            ] },
            { t: '"To be the best courier in Tokyo."', aff: 0, then: [
              { c: 'kaede', e: 'neutral', t: 'Ume would cry. Happy tears. Then she\'d cut your pay to keep you humble.' }
            ] },
            { t: '"To get rich and move to Upper Ginza."', aff: -2, then: [
              { c: 'kaede', e: 'neutral', t: 'Mm. Lot of people want that. ...You\'d look good up there. That\'s not a compliment, by the way.' }
            ] }
          ] }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'My grandpa built this place for cars. When the water came, he just... changed the sign. CARS crossed out, BOATS painted on.' },
          { c: 'kaede', e: 'happy', t: 'He used to say an engine doesn\'t care what it\'s pushing. Road or water. Just give it fuel and something to do.' },
          { c: 'kaede', e: 'sad', t: 'I think about that a lot. The something-to-do part.' }
        ],
        [
          { n: 'There is a long black streak of grease across Kaede\'s cheek. She has been talking to customers like this for an hour.' },
          { choice: [
            { t: 'Tell her.', aff: 2, then: [
              { c: 'kaede', e: 'surprised', t: 'What, now? I talked to Ume like this! She said I looked "healthy"! That old pirate.' },
              { c: 'kaede', e: 'happy', t: 'Thanks, kid. Somebody on this canal has manners.' }
            ] },
            { t: 'Wipe it off with your thumb.', aff: 1, then: [
              { c: 'kaede', e: 'blush', t: '...Bold. Okay. Hm. Warn a person next time. I almost bit you on reflex.' }
            ] },
            { t: 'Say nothing. It suits her.', aff: -1, then: [
              { n: 'Later she catches her reflection in a hubcap and looks back at me very slowly.' },
              { c: 'kaede', e: 'angry', t: 'An HOUR, kid.' }
            ] }
          ] }
        ],
        [
          { n: 'A battered transistor radio on the workbench is tuned to Radio Minamo. DJ Kurage is doing the weather as if it were a horoscope.' },
          { c: 'kaede', e: 'happy', t: 'She\'s the best thing on the air. If I ever meet her I\'m fixing her antenna for free. That signal drifts every time it rains.' },
          { c: 'kaede', e: 'neutral', t: 'Don\'t tell anyone I said free. I have a reputation. It\'s mostly "expensive" and "rude".' }
        ],
        [
          { c: 'kaede', e: 'angry', t: 'Your friend\'s otter stole a gasket off my bench. A brand-new gasket.' },
          { c: 'kaede', e: 'neutral', t: 'Daigo says Chikuwa "likes round things" and "has a collection". I want to see this collection. I want my gasket back.' },
          { choice: [
            { t: '"I\'ll get it back for you."', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'My hero. Bring a fish. He won\'t trade for anything less than a whole mackerel. I\'ve tried.' }
            ] },
            { t: '"Honestly, good for Chikuwa."', aff: 1, then: [
              { c: 'kaede', e: 'happy', t: 'Ha! Traitor. ...Yeah, okay. He did look very proud.' }
            ] }
          ] }
        ]
      ],

      // ---- tier 3: Crush ----
      [
        [
          { c: 'kaede', e: 'happy', t: 'Hey, {name}. ...Kid. I mean kid. Hey, kid.' },
          { choice: [
            { t: '"You just said my name."', aff: 2, then: [
              { c: 'kaede', e: 'blush', t: 'I didn\'t. That was a cough. A cough with consonants. Mechanics get those. It\'s the fumes.' }
            ] },
            { t: 'Let it go. Smile.', aff: 1, then: [
              { c: 'kaede', e: 'blush', t: '...Don\'t smile at me like you caught something. You didn\'t catch anything.' }
            ] }
          ] }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'Hold the flashlight. No, lower. Closer. There.' },
          { n: 'We are both crouched in the slipway. Her shoulder is against mine, and she is suddenly very interested in a bolt.' },
          { c: 'kaede', e: 'blush', t: '...When did you get tall? You weren\'t this tall in April. Stop growing, it\'s disrespectful.' }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'What do twenty-one-year-olds even do on a Friday? Do you all still sit on bridges and drink canned chu-hi?' },
          { choice: [
            { t: '"We sit on bridges with twenty-five-year-olds."', aff: 3, then: [
              { c: 'kaede', e: 'blush', t: '...Hah. Smooth. Rough idle, but smooth. Fine. Which bridge.' }
            ] },
            { t: '"You\'re not THAT old, you know."', aff: 0, then: [
              { c: 'kaede', e: 'neutral', t: 'Not THAT old. Wow. Put that on my headstone, kid. Here lies Kaede. Not THAT old.' }
            ] },
            { t: '"Nah, we\'re all at home studying."', aff: 1, then: [
              { c: 'kaede', e: 'happy', t: 'Liar. You studied once in April and you still talk about it.' }
            ] }
          ] }
        ],
        [
          { n: 'At the arcade, Kaede is sitting at a two-seat racing cabinet. The second seat has her jacket on it.' },
          { c: 'kaede', e: 'neutral', t: 'Oh, that? That\'s... saved. For whoever. Anyone. Some guy.' },
          { c: 'kaede', e: 'happy', t: 'Sit down before I change my mind, kid. Loser buys taiyaki.' }
        ],
        [
          { n: 'We sit on the edge of the slipway with our feet in the canal. Small fish nibble at our ankles.' },
          { c: 'kaede', e: 'neutral', t: 'This is the only quiet hour on the whole canal. Night boats aren\'t out yet. Day boats are home. Just the water breathing.' },
          { choice: [
            { t: 'Stay quiet with her.', aff: 3, then: [
              { n: 'Neither of us says anything for a long time. It is the most comfortable silence I have had in this city.' },
              { c: 'kaede', e: 'love', t: '...Good. You get it.' }
            ] },
            { t: '"It\'s beautiful. Like you."', aff: -2, then: [
              { c: 'kaede', e: 'neutral', t: 'Pfft. Kid. You just ran a red light in the only quiet hour. Try again tomorrow.' }
            ] }
          ] }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'Here. Spare key to the side door.' },
          { c: 'kaede', e: 'neutral', t: 'For emergencies. Not for snacks. ...Okay, for snacks. The fridge is the one with the fish sticker. The other one is batteries.' },
          { c: 'kaede', e: 'blush', t: 'Don\'t make a face. It\'s a key, not a ring. Engines have more feelings than you\'re having right now.' }
        ]
      ],

      // ---- tier 4: In Love ----
      [
        [
          { c: 'kaede', e: 'happy', t: '{name}! ...Oh. Huh. That just came out.' },
          { c: 'kaede', e: 'blush', t: 'Don\'t look at me like that. It\'s a name. People say names. I\'m allowed. I own a garage.' }
        ],
        [
          { n: 'The evening wind off the canal is cold. Kaede drapes her leather jacket over my shoulders without looking at me.' },
          { c: 'kaede', e: 'neutral', t: 'It\'s warmer on you. Don\'t get used to it.' },
          { c: 'kaede', e: 'blush', t: '...Actually, get used to it. I changed my mind. Mechanic\'s privilege.' }
        ],
        [
          { c: 'kaede', e: 'neutral', t: 'I\'m thinking of getting the sign fixed. FUJIMURA MOTORS. With the M. Maybe add something underneath.' },
          { choice: [
            { t: '"Add RACING."', aff: 3, then: [
              { c: 'kaede', e: 'love', t: '...Yeah. Yeah, I was hoping you\'d say that. I wanted to hear it in somebody else\'s voice first.' }
            ] },
            { t: '"Add AND {SON}."', aff: 1, then: [
              { c: 'kaede', e: 'surprised', t: 'And WHAT? Ha! Ha ha! You absolute... Okay. No. But I\'m keeping that joke forever.' }
            ] },
            { t: '"Leave it. OTORS has charm."', aff: 1, then: [
              { c: 'kaede', e: 'happy', t: 'It does, huh. Grandpa would\'ve said the same. Maybe I\'ll fix it next year.' }
            ] }
          ] }
        ],
        [
          { n: 'Kaede leans her head on my shoulder. Out on the canal, a ferry-market boat chugs past trailing the smell of grilled squid.' },
          { c: 'kaede', e: 'love', t: 'Listen to that diesel. Good, steady idle. Not going anywhere. Not in a hurry.' },
          { c: 'kaede', e: 'love', t: 'That\'s how I feel right now. Don\'t laugh. It\'s the nicest thing I know how to say.' }
        ],
        [
          { c: 'kaede', e: 'happy', t: 'Daigo bet Chikuwa a whole mackerel that you\'d ask me out properly before spring. The otter took the bet.' },
          { choice: [
            { t: '"Who did the otter bet on?"', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'Against you, kid. The otter thinks you\'re slow. The otter has a point.' }
            ] },
            { t: '"Then let\'s make Daigo pay up. Go out with me."', aff: 3, then: [
              { c: 'kaede', e: 'love', t: '...Ha. Okay. Yes. For Daigo. Purely to bankrupt Daigo.' }
            ] }
          ] }
        ],
        [
          { if: 'kaede_navigator', then: [
            { n: 'The Tonbo sits in the slipway under a work lamp. Under the cockpit, freshly lettered in white paint: NAV. {name}.' },
            { c: 'kaede', e: 'blush', t: 'Paint\'s still wet, so don\'t touch it. Or do. Then it\'s got your fingerprint in it. That\'s fine too.' }
          ], else: [
            { n: 'Kaede is painting a name onto the side of a dinghy in small careful letters. She hides it with her elbow.' },
            { c: 'kaede', e: 'blush', t: 'It\'s nobody\'s name. It\'s a word. A nautical word. Go away for ten minutes.' }
          ] }
        ]
      ]
    ],

    // ---------------------------------------------------------------
    weekdayTalk: [
      [
        { n: 'Walking the night market, I hear an engine misfire three boats away, then a familiar voice yelling at it.' },
        { c: 'kaede', e: 'angry', t: 'You\'re running rich! You\'ve been running rich since May! Lean it out or I\'m charging you for my ears!' },
        { c: 'kaede', e: 'happy', t: 'Oh, hey, kid. Don\'t mind me. Free consultations. Very loud ones.' }
      ],
      [
        { n: 'Kaede is crouched at a ferry-market stall, haggling for a box of second-hand spark plugs.' },
        { c: 'kaede', e: 'neutral', t: 'Kid. Stand behind me and look tall and disappointed. He drops the price when I bring muscle.' },
        { choice: [
          { t: 'Look tall and disappointed.', aff: 2, stat: { charm: 1 }, then: [
            { c: 'kaede', e: 'happy', t: 'Two hundred yen off. You\'re a natural. Your disappointment is very convincing.' }
          ] },
          { t: '"I\'m not muscle, I\'m a courier."', aff: 0, then: [
            { c: 'kaede', e: 'neutral', t: 'Sure. And I\'m a mechanic, and he\'s a crook, and we all have jobs. Look disappointed anyway.' }
          ] }
        ] }
      ],
      [
        { n: 'Under a bridge, someone is rewiring a karaoke boat\'s sign by the light of a headlamp. The headlamp turns. It is Kaede.' },
        { c: 'kaede', e: 'neutral', t: 'Don\'t distract me. If I cross these two, the whole boat sings at once. Last time it played enka for six hours.' }
      ],
      [
        { c: 'kaede', e: 'neutral', t: 'Kid. You hungry? Squid on a stick, two for five hundred. That\'s the most romantic sentence in this market.' },
        { c: 'kaede', e: 'happy', t: 'Kidding. Mostly. The squid\'s real, though. Grab two.' },
        { money: -500 },
        { aff: 1 }
      ],
      [
        { n: 'Kaede is sitting on an upturned crate outside a closed garage, staring at a racing hull for sale on the opposite pier.' },
        { c: 'kaede', e: 'sad', t: 'Nice foils on that one. Somebody\'s quitting. You can always tell, they wash it before they sell it.' },
        { c: 'kaede', e: 'neutral', t: '...Anyway. Night, kid. Don\'t fall in.' }
      ],
      [
        { n: 'A ferry-market boat\'s generator coughs and dies, and the whole row of food stalls goes dark. Somebody shouts for Kaede.' },
        { c: 'kaede', e: 'happy', t: 'Every time. Hold my gum, kid. ...No, hold the packet. Not the... okay, you\'re holding the gum. That\'s commitment.' },
        { sfx: 'chime' },
        { n: 'Thirty seconds later the lights come back on to applause. She takes a bow on a stack of fish crates.' }
      ]
    ],

    // ---------------------------------------------------------------
    gifts: {
      love: ['wrench', 'takoyaki', 'r_handheld', 'r_compass', 'r_helmet'],
      like: ['melonpan', 'cassette', 'vinyl', 'r_sign', 'r_toy', 'r_coin', 'goggles', 'scarf'],
      dislike: ['perfume', 'flowers', 'plush', 'ribbon'],
      lines: {
        love: [
          'Oh, you did NOT. Kid. Kid. This is... I\'m going to be weird about this for a week. Let me be weird.',
          'Where did you even... No, don\'t tell me. I want it to be magic for one more minute.',
          'Okay. Okay. This is going on the wall. Next to Grandpa\'s photo. That\'s the good wall.'
        ],
        like: [
          'Hey, nice. That\'s actually useful. You\'d be surprised how rare that is in a present.',
          'Ha! You pay attention, huh. Thanks, kid. Really.'
        ],
        neutral: [
          'Oh. Thanks! I\'ll... find a shelf. I have a lot of shelves. Some of them are underwater.',
          'Cute. Not my thing, but cute. You tried, and trying counts double in this garage.'
        ],
        dislike: [
          'Kid. Look around. Where would this even go. Next to the bilge pump? It\'d be dead in a day.',
          'Uh. Thanks. That\'s very... Upper Ginza. I\'ll give it to Ume. She\'ll pickle it.'
        ],
        birthday: [
          'You knew? Nobody knows. I don\'t even know half the time. I just notice I\'m older at the arcade.',
          'Twenty-six, huh. ...Thanks for making it a day, kid. Most years it\'s just a Tuesday with oil on it.'
        ]
      }
    },

    // ---------------------------------------------------------------
    dates: {
      spots: { arcade: 2, market: 2, divepoint: 1, wheel: 1, cinema: 1, observatory: 0, rooftop: 0, shrine: -1, ginza: -2 },
      arrive: {
        2: [
          'Oh, now you\'re talking. Kid, you might be smarter than you look. Low bar, but still.',
          'Good pick. I feel like myself here. Don\'t tell anyone I said something that sincere.'
        ],
        1: [
          'Nice. I can work with this.',
          'Okay! Not bad, kid. Points for not taking me somewhere with a dress code.'
        ],
        0: [
          'Huh. Not where I\'d go, but I\'m curious why you would.',
          'Sure. Let\'s see what you see in it.'
        ],
        '-1': [
          'Oh. Here. Okay. I\'ll... behave. Mostly.',
          'Hm. I\'m going to need a lot of snacks to get through this, kid.'
        ],
        '-2': [
          'Upper Ginza. In my work boots. You really wanted to see me get glared at, huh.',
          'Kid. Every single person here has been rude to me in a customer service capacity. Every one.'
        ]
      },
      questions: [
        { q: 'Your engine dies in the middle of a canal at night. Walk me through it.', e: 'neutral', a: [
          { t: 'Check the fuel, then the plugs, then call you.', v: 2, r: 'Right order. Calling me last is correct. I\'m expensive and I bite.', re: 'happy' },
          { t: 'Paddle home.', v: 1, r: 'Respect. Slow, but respect. Most people just sit there and cry.', re: 'happy' },
          { t: 'Fix it with my bare hands. Somehow.', v: -2, r: 'That\'s how people lose fingers, kid. Then Ume has to rewrite the job ad.', re: 'angry' }
        ] },
        { q: 'Be honest. Do I smell like a garage?', e: 'neutral', a: [
          { t: 'Yes. Oil and mint.', v: 2, r: 'Correct! And you didn\'t even flinch. Points.', re: 'happy' },
          { t: 'No, you smell like flowers.', v: -2, r: 'Liar. If I smelled like flowers I\'d be worried. Flowers die in my garage.', re: 'neutral' },
          { t: 'I kind of like it.', v: 1, r: '...Weirdo. Okay. That\'s allowed.', re: 'blush' }
        ] },
        { q: 'What\'s the most useless thing you own?', e: 'neutral', a: [
          { t: 'A Tokyo guidebook from 2040.', v: 2, r: 'Ha! Everything in it is underwater! That\'s not useless, kid, that\'s a treasure map.', re: 'happy' },
          { t: 'A tie.', v: 1, r: 'Burn it. No, wait. Keep it. Funerals. Everyone needs one tie and one good reason.', re: 'neutral' },
          { t: 'I don\'t own useless things.', v: -1, r: 'Everyone owns useless things. The ones who say they don\'t are hiding them in a drawer.', re: 'neutral' }
        ] },
        { q: 'Fast or careful?', e: 'neutral', a: [
          { t: 'Fast when it counts. Careful the rest of the time.', v: 2, r: 'That\'s racing in one sentence. Took me six years and a chin scar to learn that.', re: 'happy' },
          { t: 'Always fast.', v: -1, r: 'That\'s how I got this scar. Don\'t copy my homework, kid.', re: 'neutral' },
          { t: 'Always careful.', v: 0, r: 'Mm. Safe. Lot of nice people are safe. Lot of them never leave the dock either.', re: 'neutral' }
        ] },
        { q: 'If Ume fired you tomorrow, what would you do?', e: 'neutral', a: [
          { t: 'Figure it out. I\'d find something.', v: 2, r: 'Yeah. You would. That\'s my favourite thing about you, actually. Don\'t let it go to your head.', re: 'happy' },
          { t: 'Beg. On my knees. In the canal.', v: 1, r: 'Ha! She\'d love that. She\'d make you do it twice for the regulars.', re: 'happy' },
          { t: 'Come and work for you.', v: 0, r: 'I can\'t afford you, kid. I can barely afford me.', re: 'neutral' }
        ] },
        { q: 'Do you think it\'s sad? Fixing boats for people who actually go places?', e: 'sad', a: [
          { t: 'Is that how it feels to you?', v: 2, r: '...Sometimes. Wow. Okay. Next question. No, wait. Thanks for asking it like that.', re: 'sad' },
          { t: 'Without you, nobody goes anywhere.', v: 1, r: 'That\'s nice. That\'s what people say to the guy who sells the tickets, too.', re: 'neutral' },
          { t: 'Not if they pay well.', v: -1, r: 'Huh. Spoken like a courier. ...Sorry. That came out mean. You\'re not wrong, I guess.', re: 'neutral' }
        ] },
        { q: 'What\'s your favourite thing about this city?', e: 'happy', a: [
          { t: 'The neon. Somebody rewired all of it by hand.', v: 2, r: '...Somebody did, huh. Somebody\'s pretty great. Somebody\'s blushing, shut up.', re: 'blush' },
          { t: 'The food boats.', v: 1, r: 'Correct answer number two. Squid on a stick is the backbone of civilisation.', re: 'happy' },
          { t: 'The view from Upper Ginza.', v: -2, r: 'Mm. Sure. It\'s a great view of all of us down here, I bet.', re: 'angry' }
        ] },
        { q: 'What do you do when you\'re scared?', e: 'neutral', a: [
          { t: 'Tell someone.', v: 2, r: '...Huh. That\'s brave. That\'s braver than me, actually.', re: 'surprised' },
          { t: 'Pretend I\'m not.', v: 1, r: 'Me too. Works great. Right up until it doesn\'t.', re: 'sad' },
          { t: 'I don\'t really get scared.', v: -2, r: 'Then you\'re not paying attention, kid. The water\'s always paying attention.', re: 'neutral' }
        ] },
        { q: 'You ever raced anything?', e: 'happy', a: [
          { t: 'Daigo, to the takoyaki boat. I lost.', v: 2, r: 'Ha! To DAIGO? He runs like an otter on land! I love this. I\'m telling everyone.', re: 'happy' },
          { t: 'No. But I\'d like to watch you.', v: 1, r: 'Watching\'s good. Watching\'s where everyone starts.', re: 'happy' },
          { t: 'Give me a boat and I\'d beat you.', v: -1, r: 'Cute. You\'d beat my hull into a bridge pylon, and then you\'d pay for it.', re: 'neutral' }
        ] },
        { q: 'If I called you at three in the morning with a flooded bilge, would you come?', e: 'neutral', a: [
          { t: 'Yes. I\'d bring a bucket.', v: 2, r: 'A bucket. Not a pump, a bucket. ...That\'s sweet, actually. Useless and sweet.', re: 'love' },
          { t: 'Depends. Is it a real emergency?', v: 0, r: 'Fair. Usually it\'s not. Usually it\'s me being bored at three in the morning.', re: 'neutral' },
          { t: 'Only if you call me by my name.', v: 1, r: '...Low blow, kid. Ask me again in spring.', re: 'blush' }
        ] },
        { q: 'What do you think of the Kurogane seawall?', e: 'neutral', a: [
          { t: 'Great engineering. Terrible neighbour.', v: 2, r: 'Yes! Thank you! Gorgeous pour, beautiful drainage, and it looks down on everyone.', re: 'happy' },
          { t: 'It keeps a lot of people dry.', v: 0, r: 'It does. Mostly the same people, though. Funny how that works.', re: 'neutral' },
          { t: 'Never really thought about it.', v: -1, r: 'Must be nice. I think about it every time the tide comes in under my door.', re: 'neutral' }
        ] },
        { q: 'Do I seem old to you? Be honest. Kid.', e: 'neutral', a: [
          { t: 'You seem like someone who\'s been through more than me.', v: 2, r: '...That\'s a much better answer than the question deserved.', re: 'blush' },
          { t: 'A bit. Granny Kaede.', v: 1, r: 'Ha! Okay, I walked into that one. Rag. Face. Now.', re: 'happy' },
          { t: 'No! You look really young!', v: -1, r: 'Wow, fast. Too fast. That\'s the voice people use on Ume.', re: 'neutral' }
        ] },
        { q: 'What\'s your favourite sound?', e: 'happy', a: [
          { t: 'An engine catching on the first pull.', v: 2, r: 'Oh, kid. Kid. That\'s the best sound in the world and you know it.', re: 'love' },
          { t: 'Rain on a tin roof.', v: 1, r: 'Mm. Good one. My garage roof is a whole orchestra in June.', re: 'happy' },
          { t: 'Silence.', v: 0, r: 'Hm. Not much of that around me, I guess.', re: 'neutral' }
        ] },
        { q: 'Gum?', e: 'happy', a: [
          { t: 'Take the last piece. Split it with her.', v: 2, r: 'You... split a gum. Who does that. You\'re a weird kid. Keep doing it.', re: 'love' },
          { t: 'Take one.', v: 1, r: 'Good. Now we\'re synchronised.', re: 'happy' },
          { t: 'No thanks.', v: -1, r: 'Suit yourself. Spearmint\'s a lifestyle. You\'re missing out.', re: 'neutral' }
        ] }
      ],
      end: {
        great: [
          'That was... yeah. That was a really good night, kid. Don\'t you dare make me say it twice.',
          'Next time, I\'m picking. I already have three places. No, I wasn\'t planning. Shut up.'
        ],
        good: [
          'Not bad, kid. Not bad at all. Engine started first pull, I\'d say.',
          'Thanks for the night. I mean it. Get home safe, the canal\'s choppy.'
        ],
        bad: [
          'Well. That was a night. I\'m going to go hit something with a hammer. Not you. Probably.',
          'Let\'s call that a test run, kid. Lots of rattles. We\'ll tune it.'
        ]
      }
    },

    // ---------------------------------------------------------------
    phone: {
      hello: [
        'Fujimura Motors, we fix it or we sink it. ...Oh, kid. Hey.',
        'Mm? Hang on, I\'m under something. ...Okay. Talk.'
      ],
      accept: [
        'Sure. I\'ll be the one smelling like a garage.',
        'Yeah, okay. I\'ll wash my hands. Probably. Partially.',
        'You\'re on, kid. Don\'t be late, I bill by the minute.'
      ],
      decline: [
        'Can\'t. Got a ferry with a cracked manifold and a very sad captain.',
        'Not this week, kid. Engine rebuild. It\'s me or the fish, and the fish don\'t know torque specs.',
        'Pass. I\'m wiped. Ask me again when I\'m less of a bilge.'
      ],
      chat: [
        'You know what\'s funny? The harbour patrol guy who chases us at night brings his boat to me in the day. He tips well. Guilt, I think.',
        'Grandpa used to say: if it moves and shouldn\'t, tape. If it doesn\'t and should, oil. Ninety percent of my job. Ninety percent of life.',
        'DJ Kurage said tonight\'s tide would be "moody". I like that. I\'m going to start writing that on invoices. Cause of failure: moody.'
      ]
    },

    invite: {
      accept: [
        'A festival? With you? ...Sure, kid. Pick me up. On a boat. Mine\'s better, but pick me up anyway.',
        'Yeah. Okay. I\'d like that. Don\'t tell anyone I said "I\'d like that." Bad for the reputation.'
      ],
      decline: [
        'Sorry, kid. Booked. Festival nights are when every boat in the city breaks at once.',
        'Can\'t. Somebody already asked, and I\'m bad at saying no to people with engines.'
      ]
    },
    // ---------------------------------------------------------------
    events: [
      // 1 ------------------------------------------------------------
      { id: 'kaede_1', title: 'The Gutter Run', where: 'arcade', minAff: 10, stats: {}, after: null,
        script: [
          { bg: 'arcade', time: 'night' },
          { bgm: 'night' },
          { n: 'Past midnight, the game centre is almost empty. Kaede leans on a cabinet, checking a cracked wristwatch and chewing gum fast.' },
          { c: 'kaede', e: 'happy', t: 'Kid. Perfect. Are you busy at two a.m.? Wrong. You\'re not.' },
          { n: 'She takes me out the fire exit. Behind the arcade, the old road is a straight black canal between drowned billboards.' },
          { n: 'Six hydrofoils idle in the dark with their running lights off. Nobody is talking. Everybody is listening to engines.' },
          { c: 'kaede', e: 'neutral', t: 'The Gutter Run. Old Route 246, out to the Dogenzaka bend and back. No lights, no rules, no prize. Just bragging.' },
          { c: 'me', t: 'Which one\'s yours?' },
          { c: 'kaede', e: 'happy', t: 'The green one. Tonight. A customer left it for a foil alignment. I\'m testing the alignment. Thoroughly.' },
          { n: 'She tosses me her leather jacket. It is warm and smells of oil and mint.' },
          { c: 'kaede', e: 'neutral', t: 'Hold that. If the harbour patrol shows up, you\'ve never met me and you\'ve never seen a jacket.' },
          { bgm: 'tension' },
          { n: 'Someone drops a flare into the water. Red light blooms under the surface, and six engines scream at once.' },
          { sfx: 'splash' },
          { fx: 'shake' },
          { n: 'The boats rise out of the water on their foils, like they are standing up. Kaede\'s green hull is fourth. Then third.' },
          { n: 'At the far bend she cuts inside, over a drowned traffic light so close its green lamp shivers in her wake.' },
          { fx: 'flash' },
          { n: 'She comes back first by half a hull, laughing loud enough that I hear it over the engine.' },
          { bgm: 'night' },
          { c: 'kaede', e: 'happy', t: 'Did you SEE that bend? Tell me you saw that bend.' },
          { choice: [
            { t: '"You cut inside where the water was shallowest. Over the traffic light."', aff: 4, flag: 'kaede_saw_line', then: [
              { c: 'kaede', e: 'surprised', t: '...You watched the water? Most people watch the boat.' },
              { c: 'kaede', e: 'happy', t: 'The tide was a hand higher than it looks. I could feel it. Huh. You\'ve got eyes, kid. Don\'t waste them.' }
            ] },
            { t: '"You were incredible."', aff: 2, then: [
              { c: 'kaede', e: 'happy', t: 'I was, huh? ...Yeah. It felt good. It\'s been a while.' }
            ] },
            { t: '"Let me drive next time."', aff: -2, then: [
              { c: 'kaede', e: 'neutral', t: 'Kid. You look both ways on bridges. Learn to read water first, then we\'ll talk about throttles.' }
            ] }
          ] },
          { n: 'Somewhere down the canal a harbour patrol siren starts up, slow and bored, like it does this every week.' },
          { c: 'kaede', e: 'happy', t: 'And that\'s our cue. Jacket. Thanks. Act natural. Natural, kid, you look like a hostage.' },
          { n: 'Ten minutes later we are back inside, sharing a can of hot corn soup from the arcade machine while a patrol boat drifts past the window.' },
          { c: 'kaede', e: 'neutral', t: 'That was the first time I\'ve run since... a while. Felt like old times.' },
          { c: 'kaede', e: 'sad', t: '...Ugh. Don\'t let me get nostalgic. I get sticky. Like old grease.' },
          { c: 'kaede', e: 'happy', t: 'Same time next month. Bring snacks. And don\'t tell Ume. She\'d want a cut.' }
        ] },

      // 2 ------------------------------------------------------------
      { id: 'kaede_2', title: 'The Tonbo', where: 'garage', minAff: 22, stats: { charm: 25 }, after: 'kaede_1',
        script: [
          { bg: 'garage', time: 'evening' },
          { bgm: 'town' },
          { n: 'Granny Ume sends me to the garage with a box of parts and a jar of umeboshi "for the girl". The jar is the payment.' },
          { n: 'Kaede is not at her bench. She is at the back of the garage, standing in front of a long shape under a blue tarp.' },
          { c: 'kaede', e: 'surprised', t: 'Oh. Kid. You\'re early. You\'re never early.' },
          { c: 'me', t: 'What\'s under the tarp?' },
          { c: 'kaede', e: 'neutral', t: '...Nothing. A boat. Boats are nothing. I\'m surrounded by them.' },
          { n: 'She is quiet for a moment. Then she grabs a corner and pulls.' },
          { sfx: 'door' },
          { n: 'A narrow hydrofoil, long and low, hull painted the deep violet of a canal at dusk. On the bow in white brush letters: TONBO.' },
          { n: 'On the side someone has scraped away a sticker. The ghost of it is still there: a wave, and the words NEON TIDE.' },
          { c: 'kaede', e: 'neutral', t: 'Grandpa built the hull. I built the foils when I was nineteen. Took me a whole year and most of my fingerprints.' },
          { c: 'kaede', e: 'happy', t: 'Tonbo. Dragonfly. Because at speed it doesn\'t touch the water. It just... skims.' },
          { c: 'kaede', e: 'neutral', t: 'We won the Canal Cup in her. Twice. Two seats, driver and navigator. Rules say you can\'t enter the Cup solo.' },
          { c: 'kaede', e: 'sad', t: 'So. She sits. I keep her covered so she doesn\'t get dusty. That\'s the story.' },
          { n: 'There is no dust on the tarp at all. Someone has been taking it off.' },
          { choice: [
            { t: '"Let\'s fix her up."', aff: 4, flag: 'kaede_tonbo', then: [
              { c: 'kaede', e: 'neutral', t: 'She\'s not broken, kid. She\'s parked.' },
              { c: 'me', t: 'Then she needs a tune-up for being parked. I have evenings. You can pay me in umeboshi.' },
              { c: 'kaede', e: 'surprised', t: '...You don\'t know a foil from a fork.' },
              { c: 'me', t: 'So teach me.' },
              { n: 'She looks at me for a long time, chewing slowly.' },
              { c: 'kaede', e: 'happy', t: 'Ha. Okay. Okay! Lesson one. Grab the far end of the tarp, and if you scratch her I\'ll drown you in the service pit.' },
              { stat: { smarts: 2, fitness: 1 } }
            ] },
            { t: '"She\'s beautiful."', aff: 1, then: [
              { c: 'kaede', e: 'neutral', t: 'Yeah. Beautiful things are great at sitting still. Ask anyone in Upper Ginza.' }
            ] },
            { t: '"You should sell her. Bet she\'s worth a lot."', aff: -3, then: [
              { c: 'kaede', e: 'angry', t: '...Out, kid.' },
              { c: 'kaede', e: 'sad', t: 'No. Sorry. Not out. Just... don\'t say that one again. Okay?' }
            ] }
          ] },
          { n: 'Kaede runs her hand along the foil strut, the way some people touch the spine of a book.' },
          { c: 'kaede', e: 'neutral', t: 'Put the umeboshi on the shelf with the others. Ume\'s going to bury me in pickled plums, and I\'m going to let her.' }
        ] },

      // 3 ------------------------------------------------------------
      { id: 'kaede_3', title: 'Kurogane Blue', where: 'market', minAff: 35, stats: { charm: 40 }, after: 'kaede_2',
        script: [
          { bg: 'market', time: 'evening' },
          { bgm: 'town' },
          { n: 'The floating market at dusk. Kaede and I are waiting at the takoyaki boat, arguing about whether the bonito flakes are alive.' },
          { c: 'kaede', e: 'happy', t: 'They\'re dancing because of the heat, kid. It\'s physics. They don\'t have feelings. ...Look at that one, though. Look at him go.' },
          { n: 'Then the whole market turns its head. A hydrofoil glides up to the market pier, dead quiet, painted a hard glossy blue. KUROGANE AQUADYNAMICS.' },
          { n: 'The woman who steps off it is tall and tidy, in a team jacket with a sponsor logo on every flat surface.' },
          { n: 'She sees Kaede and stops, like she has stepped on a boat that might tip.' },
          { show: 'kaede', e: 'neutral' },
          { c: 'kaede', e: 'neutral', t: 'Juri.' },
          { n: '"Kae. You look good," the woman says. "...You look exactly the same."' },
          { c: 'kaede', e: 'neutral', t: 'Thanks. That\'s me. Exactly the same.' },
          { n: '"The Cup\'s coming up. Kurogane\'s putting in three boats. I\'m driving lead." She hesitates. "You should come watch."' },
          { c: 'kaede', e: 'neutral', t: 'I\'ll be busy. Lot of boats break on race day. Somebody has to be there for them.' },
          { n: 'Juri nods, buys nothing, and leaves. The blue boat slides away without a sound. Expensive engines do not cough.' },
          { hide: true },
          { n: 'Kaede sits on the edge of the market barge with our takoyaki going cold in her lap. I sit next to her.' },
          { show: 'kaede', e: 'sad' },
          { c: 'kaede', e: 'neutral', t: 'Juri Hasegawa. My navigator. Neon Tide was her and me, four years. Best four years of my life, probably.' },
          { c: 'kaede', e: 'neutral', t: 'Then Kurogane offered her a contract. Salary. Real boat. Dental. An apartment above the waterline.' },
          { c: 'kaede', e: 'sad', t: 'She asked me to come with her. As team mechanic. Fixing their boats. Same thing I do here, but with a logo on my back.' },
          { c: 'kaede', e: 'sad', t: 'I said no. She went. And I\'m still here fixing boats. So I honestly don\'t know who won that one.' },
          { choice: [
            { t: '"You don\'t sound angry at her. You sound angry at yourself."', aff: 4, flag: 'kaede_juri_talk', then: [
              { c: 'kaede', e: 'surprised', t: '...' },
              { c: 'kaede', e: 'sad', t: 'Low tide in your head tonight, huh, kid. Everything\'s showing.' },
              { c: 'kaede', e: 'neutral', t: 'Yeah. She did what anyone sane would do. I\'m the one who stayed put and called it loyalty.' }
            ] },
            { t: '"She betrayed you. Forget her."', aff: -2, then: [
              { c: 'kaede', e: 'neutral', t: 'She didn\'t betray me. She took a job. That\'s the worst part, kid. I can\'t even be properly mad.' }
            ] },
            { t: '"Want me to go scratch her boat?"', aff: 1, then: [
              { c: 'kaede', e: 'happy', t: 'Ha! With what, your Otter Express lanyard? ...Thanks. Don\'t. That paint costs more than you.' }
            ] }
          ] },
          { n: 'She peels open the takoyaki box and pushes it at me. Steam has stopped rising from it.' },
          { c: 'kaede', e: 'neutral', t: 'Eat. It\'s getting cold. Everything around here is always getting cold.' },
          { c: 'kaede', e: 'happy', t: '...The flakes stopped dancing. See? Physics. Told you.' }
        ] },

      // 4 ------------------------------------------------------------
      { id: 'kaede_4', title: 'Cavitation', where: 'garage', minAff: 45, stats: { charm: 50 }, after: 'kaede_3',
        script: [
          { bg: 'garage', time: 'night' },
          { fx: 'rain' },
          { bgm: 'tension' },
          { n: 'Storm surge. Radio Minamo said the canal would rise forty centimetres. It is closer to sixty, and still climbing.' },
          { n: 'I get Kaede\'s call at ten. No hello, just: "Kid. Sandbags. Now." Then a dial tone.' },
          { c: 'kaede', e: 'angry', t: 'Stack them on the door sill, two high! The water comes under like it owns the place!' },
          { sfx: 'splash' },
          { fx: 'shake' },
          { n: 'The bilge pump coughs and dies. Kaede is in the water to her waist with a torch in her teeth before I have even turned around.' },
          { c: 'kaede', e: 'neutral', t: 'Impeller\'s clogged. Kelp. It\'s always kelp. Hold the light. Higher. There.' },
          { n: 'She clears it by feel, half underwater, swearing softly and fluently in a way that sounds almost like a prayer.' },
          { sfx: 'chime' },
          { n: 'The pump catches. The water stops rising. We both sit down on the workbench, soaked to the bone, and nobody says anything for a while.' },
          { fx: 'norain' },
          { bgm: 'sad' },
          { n: 'The power is out. On the bench, the battery radio murmurs. DJ Kurage is reading flood updates street by street, gently, like a list of friends.' },
          { c: 'kaede', e: 'neutral', t: 'You know what cavitation is, kid?' },
          { c: 'kaede', e: 'neutral', t: 'When a prop spins too fast in the wrong water. It boils the water around it. Makes a hell of a noise. Grips nothing.' },
          { c: 'kaede', e: 'sad', t: 'That\'s me. Twenty-five. Lot of noise. Going nowhere. Spinning in the same garage Grandpa spun in.' },
          { c: 'kaede', e: 'sad', t: 'I\'m scared I\'ll be fifty in here. Fixing boats for people who actually go places. Waving them off. Every single day.' },
          { c: 'kaede', e: 'sad', t: 'There. Said it. In a storm, so the wind takes it.' },
          { choice: [
            { t: '"You lit up just now, fixing that pump. And at the Gutter Run. You don\'t hate fixing boats. You hate that you stopped racing."', aff: 5, flag: 'kaede_fear_heard', then: [
              { c: 'kaede', e: 'surprised', t: '...' },
              { c: 'kaede', e: 'sad', t: 'Oh. Oh, that\'s... rude. That\'s really rude, kid. How dare you be right in my own garage.' },
              { c: 'kaede', e: 'neutral', t: 'I didn\'t stop because I lost the team. I stopped because racing without Juri meant finding out if it was ever me.' },
              { c: 'kaede', e: 'sad', t: 'If I go out there alone and I\'m slow... then it was her all along. Easier to sit. Sitting can\'t lose.' }
            ] },
            { t: 'Say nothing. Take her hand.', aff: 3, then: [
              { n: 'Her hand is cold and rough, with a callus across the palm from years of wrenches. She doesn\'t pull it away.' },
              { c: 'kaede', e: 'blush', t: '...Okay. That works too. That works better than most things people say.' }
            ] },
            { t: '"You could do anything! You\'re amazing, Kaede!"', aff: -1, then: [
              { c: 'kaede', e: 'neutral', t: 'Kid. That\'s a poster in a dentist\'s office. Don\'t cheerlead me. Not tonight.' }
            ] },
            { t: '"Then take the Kurogane job. Get out."', aff: -3, then: [
              { c: 'kaede', e: 'angry', t: 'And fix THEIR boats instead? Wow. Thanks. Great advice. Same cage, better paint.' }
            ] }
          ] },
          { n: 'Outside the rain eases. Somewhere above us a fuse finds its way home and the lights blink back on.' },
          { n: 'Through the garage door I can see the sign buzzing awake, pink and crooked: FUJIMURA OTORS.' },
          { c: 'kaede', e: 'happy', t: 'Ha. Look at that. Still missing the M. Still on, though. Stubborn old thing.' },
          { c: 'kaede', e: 'neutral', t: 'Thanks for coming, kid. Not for the sandbags. Well. Also the sandbags.' }
        ] },

      // 5 ------------------------------------------------------------
      { id: 'kaede_5', title: 'Navigator', where: 'garage', minAff: 55, stats: { charm: 60 }, after: 'kaede_4',
        script: [
          { bg: 'garage', time: 'night' },
          { bgm: 'night' },
          { if: 'kaede_tonbo', then: [
            { n: 'Weeks of evenings, scraped knuckles and borrowed parts. Tonight the Tonbo sits in the slipway with her engine cover on and her foils polished.' },
            { c: 'kaede', e: 'happy', t: 'We did it, kid. Well. I did it. You held the light and asked questions. Both were weirdly important.' }
          ], else: [
            { n: 'The tarp is off. The Tonbo sits in the slipway with fresh paint on her foils and a new fuel line, gleaming under the work lamp.' },
            { c: 'kaede', e: 'neutral', t: 'Rebuilt the fuel system. Alone. At night. Like a ghost. I kept hearing you ask "what does that do" in my head. Very annoying.' }
          ] },
          { if: 'kaede_fear_heard', then: [
            { c: 'kaede', e: 'neutral', t: 'Been thinking since the storm. Sitting can\'t lose. Turns out it can\'t do anything else either.' },
            { c: 'kaede', e: 'neutral', t: 'So. Time to find out if it was ever me.' }
          ] },
          { c: 'kaede', e: 'neutral', t: 'Test run. Get in the back seat.' },
          { c: 'me', t: 'The navigator\'s seat?' },
          { c: 'kaede', e: 'neutral', t: 'It\'s a seat. Don\'t make it a whole thing. ...Put the helmet on.' },
          { bg: 'dock', time: 'night' },
          { sfx: 'splash' },
          { n: 'We idle out onto the canal. The city is all reflections: red lanterns, blue neon, someone\'s laundry lit by a television.' },
          { c: 'kaede', e: 'neutral', t: 'Here\'s the job. At speed, the driver can\'t see the water. She sees the line. Navigator sees what\'s under it.' },
          { c: 'kaede', e: 'neutral', t: 'Debris, sandbars, tide, chop off a ferry wake. You call it. I trust it. That\'s the whole sport.' },
          { bgm: 'tension' },
          { fx: 'shake' },
          { n: 'She opens the throttle. The hull lifts, and the noise of the water drops away under us. It feels like being held up by a hand.' },
          { n: 'Ahead the canal forks around the drowned Seibu building. Left: wide water, but a sunken bus lies somewhere below it. Right: narrow, under a footbridge.' },
          { c: 'kaede', e: 'neutral', t: 'Call it, kid!' },
          { choice: [
            { t: '"Right! Tide\'s coming in, there\'s clearance under the bridge!"', aff: 4, flag: 'kaede_good_call', then: [
              { fx: 'flash' },
              { n: 'We shoot under the footbridge with a hand\'s width to spare. Someone\'s wind chime rings above our heads.' },
              { c: 'kaede', e: 'happy', t: 'HA! Yes! That\'s a call! That\'s a real call!' }
            ] },
            { t: '"Left! It\'s wider!"', aff: 0, then: [
              { sfx: 'splash' },
              { fx: 'shake' },
              { n: 'The water over the sunken bus is all chop. The Tonbo slams down off her foils and Kaede wrestles her back up.' },
              { c: 'kaede', e: 'neutral', t: 'Wide isn\'t the same as clear, kid! Read the water, not the space!' }
            ] },
            { t: '"Just floor it, you\'ll make it!"', aff: -2, then: [
              { n: 'Kaede chops the throttle. We settle back into the water with a heavy, disappointed slap.' },
              { c: 'kaede', e: 'angry', t: 'That\'s not a call, that\'s a prayer. Navigators don\'t pray. They look.' }
            ] }
          ] },
          { bgm: 'tender' },
          { n: 'Later we drift with the engine off under the old expressway, listening to Radio Minamo leak from somebody\'s window.' },
          { c: 'kaede', e: 'neutral', t: 'Juri used to call the water like she was reading me a bedtime story. Calm. Totally sure. Even when she wasn\'t.' },
          { c: 'kaede', e: 'neutral', t: 'Kid. The Canal Cup. The next one. I want to run it. In her. And I need somebody in that back seat.' },
          { c: 'kaede', e: 'blush', t: 'I\'m asking you. That\'s what this is. Me, asking. Don\'t make me do it twice, my pride is a cheap gasket.' },
          { choice: [
            { t: '"Yes."', aff: 5, flag: 'kaede_navigator', then: [
              { c: 'kaede', e: 'surprised', t: 'Just "yes"? No questions? No "am I good enough"?' },
              { c: 'me', t: 'You asked. You trust the call. That\'s the whole sport.' },
              { c: 'kaede', e: 'love', t: '...Damn it, kid. Throwing my own words back at me. That\'s a foul. I\'ll allow it.' }
            ] },
            { t: '"I\'m not good enough for this."', aff: 1, then: [
              { c: 'kaede', e: 'neutral', t: 'I didn\'t ask if you were good enough. Nobody\'s good enough. Juri wasn\'t, her first year. I asked if you\'ll show up.' },
              { choice: [
                { t: '"...I\'ll show up."', aff: 3, flag: 'kaede_navigator', then: [
                  { c: 'kaede', e: 'happy', t: 'Then you\'re good enough. That\'s how it works. Welcome to the team, kid.' }
                ] },
                { t: '"Let me think about it."', aff: -1, then: [
                  { c: 'kaede', e: 'sad', t: '...Sure. Yeah. Think. Engines don\'t wait, but I guess I can.' }
                ] }
              ] }
            ] }
          ] },
          { if: 'kaede_navigator', then: [
            { c: 'kaede', e: 'neutral', t: 'Then, first rule. At the Dogenzaka bend, everybody takes the inside. It\'s shorter.' },
            { c: 'kaede', e: 'neutral', t: 'But in autumn, around eight at night, the ebb pulls the inside shallow. Twenty centimetres, maybe. Enough to kiss a foil.' },
            { c: 'kaede', e: 'happy', t: 'Outside line at Dogenzaka. Remember it. Tattoo it on Daigo if you have to.' },
            { flag: 'kaede_bend_tip' }
          ] }
        ] },

      // 6 ------------------------------------------------------------
      { id: 'kaede_6', title: 'Kid', where: 'dock', minAff: 64, stats: { charm: 70 }, after: 'kaede_5',
        script: [
          { bg: 'dock', time: 'night' },
          { bgm: 'night' },
          { n: 'End of a long shift. I am tying up Otter Seven when Kaede walks down the pier holding two cans of hot corn soup.' },
          { c: 'daigo', e: 'surprised', t: 'Oh! Oh, hey! Kaede! Wow! Chikuwa needs a walk! An otter walk! Very urgent! Bye!' },
          { n: 'Daigo leaves at a speed I have never seen him use for work. Chikuwa looks back over his shoulder like a disappointed parent.' },
          { c: 'kaede', e: 'happy', t: 'Subtle, your friend. Like a foghorn in a library.' },
          { n: 'We sit on the edge of the pier. The soup cans are too hot to hold and we keep passing them from hand to hand.' },
          { c: 'kaede', e: 'neutral', t: 'So. I keep calling you kid. You noticed.' },
          { c: 'me', t: 'Hard to miss. You\'ve said it four hundred times.' },
          { c: 'kaede', e: 'neutral', t: 'Four hundred and twelve. I\'ve been counting since the storm.' },
          { c: 'kaede', e: 'sad', t: 'It\'s a fence. If you\'re a kid, then all this is a joke. You hanging around, me liking it. And jokes don\'t hurt when they end.' },
          { c: 'kaede', e: 'sad', t: 'You\'re twenty-one. You\'re going to have five more lives before you\'re my age. I\'ve kind of been running the same one on repeat.' },
          { choice: [
            { t: '"I don\'t mind being called kid. I mind being kept on the other side of the fence."', aff: 5, flag: 'kaede_name', then: [
              { c: 'kaede', e: 'surprised', t: '...' },
              { n: 'She turns the soup can around in her hands three times. Then she says it, carefully, like she is testing a weld.' },
              { c: 'kaede', e: 'blush', t: '{name}.' },
              { c: 'kaede', e: 'blush', t: 'Huh. That\'s heavier than I thought. Like a good wrench. ...It fits, though.' }
            ] },
            { t: '"Four years isn\'t anything."', aff: 1, then: [
              { c: 'kaede', e: 'neutral', t: 'At your age it\'s a whole other engine. You\'ll see roads I\'ve already broken down on.' },
              { c: 'kaede', e: 'neutral', t: '...But okay. Maybe it\'s less than I make it. Maybe.' }
            ] },
            { t: '"I\'m more mature than I look."', aff: -2, then: [
              { c: 'kaede', e: 'happy', t: 'Kid. You have soup on your chin. Right now. As you said that.' },
              { c: 'kaede', e: 'neutral', t: '...Forget it. Drink your soup.' }
            ] }
          ] },
          { n: 'A water taxi chugs by with its radio on. DJ Kurage is dedicating a song "to everyone sitting on a pier pretending they\'re not on a date."' },
          { c: 'kaede', e: 'blush', t: 'She can\'t see us. She can\'t, right? That woman knows too much.' },
          { c: 'kaede', e: 'happy', t: 'Night, kid. ...Night. You know what I mean.' }
        ] },

      // 7 ------------------------------------------------------------
      { id: 'kaede_7', title: 'Somebody Else\'s Boat', where: 'garage', minAff: 72, stats: { charm: 78 }, after: 'kaede_6',
        script: [
          { bg: 'garage', time: 'night' },
          { bgm: 'tension' },
          { n: 'Eleven at night. A glossy blue hydrofoil is tied up in Kaede\'s slipway like a shark in a fishbowl. KUROGANE AQUADYNAMICS.' },
          { n: 'Juri stands next to it in her team jacket, soaked with spray, looking like she has not slept.' },
          { n: '"Starboard strut is resonating above sixty knots," she says. "Exhibition run at nine tomorrow, in front of the board."' },
          { n: '"We have eleven engineers. None of them can find it."' },
          { n: '"I wouldn\'t be here if there was anyone else, Kae."' },
          { c: 'kaede', e: 'angry', t: 'Wow. Great sales pitch. Very flattering. Love being the last place on the list.' },
          { n: 'Kaede turns her back on both of us and stares at the wall of tools. Her jaw is working on her gum like it owes her money.' },
          { if: 'kaede_juri_talk', then: [
            { c: 'kaede', e: 'sad', t: 'You were right, you know. At the market. I was never angry at her. Which makes this so much worse.' }
          ] },
          { c: 'kaede', e: 'neutral', t: 'Kid. ...What do I do.' },
          { choice: [
            { t: '"Fix it. Not for her. Because you\'re the only one in this city who can."', aff: 4, flag: 'kaede_fixed_juri', then: [
              { c: 'kaede', e: 'surprised', t: '...' },
              { c: 'kaede', e: 'neutral', t: 'Yeah. Yeah, okay. I\'d hate myself more if I let a good boat shake itself apart. Even a blue one.' }
            ] },
            { t: '"It\'s your call. Either way, I\'ll hand you the ten."', aff: 4, flag: 'kaede_fixed_juri', then: [
              { c: 'kaede', e: 'happy', t: '...Ha. The ten. Okay. Okay, kid. Then hand me the ten.' }
            ] },
            { t: '"Tell her to find someone else."', aff: -2, then: [
              { c: 'kaede', e: 'sad', t: 'That\'s what I wanted to hear. And I hate that I wanted to hear it.' },
              { c: 'kaede', e: 'neutral', t: '...No. I\'m doing it. Not because you said. Because the boat didn\'t do anything to me.' }
            ] }
          ] },
          { bgm: 'night' },
          { n: 'Kaede strips the fairing off the strut and puts her ear against the metal while Juri runs the engine. She listens like a doctor.' },
          { c: 'kaede', e: 'neutral', t: 'There. Hear it? No, you don\'t. Nobody does. It\'s a mounting bolt torqued to spec. The spec\'s wrong.' },
          { c: 'kaede', e: 'neutral', t: 'Eleven engineers read the manual. The manual was written for calm water in a lab. This city doesn\'t have calm water.' },
          { n: 'Forty minutes, one shim cut from an old coffee can, and a quarter-turn of a wrench. Juri runs the engine again. It sings clean.' },
          { n: 'Juri stares at the strut, then at Kaede. "I never found anyone who could do that," she says quietly. "Not one. Come back, Kae. Come race."' },
          { if: 'kaede_navigator', then: [
            { c: 'kaede', e: 'happy', t: 'I am racing. I\'ve got a boat and a navigator. See you on the water, Hasegawa.' },
            { n: 'Juri looks at me for the first time. Then, slowly, she smiles. "Good," she says. "Good. She needs someone who looks at the water."' }
          ], else: [
            { c: 'kaede', e: 'neutral', t: 'Maybe. Not for Kurogane. Maybe for me. Ask me next season.' },
            { n: 'Juri nods like that is more than she expected.' }
          ] },
          { n: 'The blue boat slips out into the dark. Kaede stands in the slipway with the coffee-can shears still in her hand.' },
          { bgm: 'tender' },
          { c: 'kaede', e: 'surprised', t: '...I\'m good at this.' },
          { c: 'kaede', e: 'happy', t: 'Like, really good. Eleven engineers good. Grandpa-would-buy-me-a-beer good. Huh. When did that happen?' },
          { c: 'me', t: 'It\'s been happening the whole time. You just never stopped to listen to it.' },
          { c: 'kaede', e: 'love', t: '...Kid. Come here. No, closer. I\'m not going to hit you. I\'m just going to stand next to you for a minute.' },
          { n: 'She leans her shoulder against mine. She smells of oil and mint and a little bit of coffee can.' }
        ] },

      // 8 ------------------------------------------------------------
      { id: 'kaede_8', title: 'Lift-Off Speed', where: 'date', minAff: 80, stats: { charm: 90 }, after: 'kaede_7',
        script: [
          { bg: 'dock', time: 'night' },
          { bgm: 'night' },
          { n: 'After the date, Kaede doesn\'t walk me home. She walks me to the slipway, where the Tonbo is already in the water with the engine warm.' },
          { c: 'kaede', e: 'neutral', t: 'Get in. Front seat this time. I\'m driving, you\'re just... sitting. In front. Where I can see you.' },
          { sfx: 'splash' },
          { n: 'We run east, under the bridges, past the night market, past the last rooftop farm, until the canals open into the bay.' },
          { n: 'The Kurogane seawall glitters on our right like a necklace on a giant. Ahead there is nothing but black water and stars.' },
          { bgm: 'tender' },
          { fx: 'shake' },
          { n: 'She opens the throttle all the way. The hull lifts. The sound of the water falls away beneath us, and for a long moment we are flying.' },
          { fx: 'sparkle' },
          { n: 'Then she eases off. The Tonbo settles onto the water like a bird folding its wings. The engine ticks. Everything is very quiet.' },
          { if: 'kaede_name', then: [
            { c: 'kaede', e: 'blush', t: 'I\'ve been practising your name. In the garage. To the fish. They think it\'s weird. They\'re right.' },
            { c: 'kaede', e: 'love', t: '{name}. See? Getting smoother.' }
          ], else: [
            { c: 'kaede', e: 'blush', t: 'You know I\'ve been calling you kid this whole time so I wouldn\'t have to say something else. Right?' }
          ] },
          { c: 'kaede', e: 'neutral', t: 'Back in spring I was idling. Plugs fouling, belly in the water, too slow to lift. Telling myself that was a choice.' },
          { c: 'kaede', e: 'love', t: 'Then some courier stood on my impeller. And now I\'m... up. Going fast enough to fly. I don\'t know when it happened. I know who.' },
          { c: 'kaede', e: 'blush', t: 'The Great Low Tide. Shibuya crossing. They say what you say there gets carried by the sea and never forgotten.' },
          { c: 'kaede', e: 'blush', t: 'I\'ve never said anything forever. Not even to a boat. ...Meet me there?' },
          { choice: [
            { t: '"I\'ll be there."', aff: 5, flag: 'kaede_lowtide_promise', then: [
              { c: 'kaede', e: 'love', t: 'Okay. Okay. Good. Don\'t be late. I\'ll have nothing to fix and I\'ll go insane.' }
            ] },
            { t: '"Why not say it now?"', aff: 3, flag: 'kaede_lowtide_promise', then: [
              { c: 'kaede', e: 'happy', t: 'Because I\'m a mechanic, {name}. I do things properly or not at all. Right tool, right torque, right place.' },
              { c: 'kaede', e: 'love', t: 'Crossing. Low Tide. Be there.' }
            ] }
          ] },
          { n: 'She leans across the seat and rests her forehead against mine. Her skin is cold from the spray. Neither of us moves for a while.' },
          { c: 'kaede', e: 'love', t: '...Okay. Home. Before I do something stupid and wonderful in an open boat with no lifejacket on.' }
        ] }
    ],
    // ---------------------------------------------------------------
    fest: {
      lantern: [
        { bg: 'lantern', time: 'night' },
        { bgm: 'festival' },
        { n: 'The canals are full of paper light. Kaede has borrowed a skiff from a customer, "with permission, this time", and rows us out with lazy strong strokes.' },
        { c: 'kaede', e: 'happy', t: 'Behold. My lantern. Frame\'s bent welding rod. Paper\'s from an old parts catalogue. Page forty, gaskets.' },
        { c: 'kaede', e: 'neutral', t: 'It\'s going to sink. That\'s fine. It\'s symbolic of something. I\'ll figure out what later.' },
        { n: 'She hands me a grease pencil. Everyone writes a wish on their lantern before they let it go.' },
        { choice: [
          { t: 'Show her yours first.', aff: 3, then: [
            { n: 'I wrote: "I hope Otter Seven stops pulling left."' },
            { c: 'kaede', e: 'happy', t: 'Ha! That one\'s on me. That\'s not a wish, that\'s a work order. ...Fine. Fair\'s fair.' },
            { n: 'She turns her lantern around. In blocky capital letters, one word: LIFT.' },
            { c: 'kaede', e: 'blush', t: 'Don\'t ask. It\'s a mechanic thing. It means a lot of things. Shut up.' }
          ] },
          { t: 'Try to peek at hers.', aff: -1, then: [
            { c: 'kaede', e: 'angry', t: 'Hey! Wish privacy! Law of the sea, kid. You look at a wish, it rusts.' }
          ] },
          { t: '"What did you wish for?"', aff: 1, then: [
            { c: 'kaede', e: 'neutral', t: 'If I tell you, it sinks faster. And it\'s already got a head start.' }
          ] }
        ] },
        { n: 'We set our lanterns on the water. Hers lists hard to one side, tilts, and then, impossibly, rights itself and drifts away with the rest.' },
        { sfx: 'chime' },
        { fx: 'sparkle' },
        { n: 'The first firework opens over the old Shinjuku towers. Every lantern on the canal turns briefly gold.' },
        { c: 'kaede', e: 'happy', t: 'Huh. Look at that. Still floating. Stubborn little thing.' },
        { c: 'kaede', e: 'neutral', t: '...Thanks for bringing me, kid. I usually spend this night fixing the boats that set themselves on fire. Every year. Every year.' }
      ],

      race: [
        { bg: 'market', time: 'evening' },
        { bgm: 'festival' },
        { n: 'Canal Cup day. Every rooftop along the course is crowded with people on beer crates, and the ferry-markets are selling grilled corn by the bucket.' },
        { if: 'kaede_navigator', then: [
          { n: 'On the Dogenzaka footbridge, Daigo and Chikuwa hold up a bedsheet painted in red: NEON TIDE (REVIVAL) (SPELLED RIGHT THIS TIME).' },
          { c: 'daigo', e: 'happy', t: 'GO NAVIGATOR! GO MECHANIC! Chikuwa bet a fish on you! A big fish!' },
          { n: 'In the Tonbo\'s cockpit, Kaede\'s hands on the wheel are trembling.' },
          { c: 'kaede', e: 'neutral', t: 'Look at that. Rough idle. Haven\'t had one of those since I was nineteen.' },
          { choice: [
            { t: '"Lift-off speed. Commit to it."', aff: 3, then: [
              { c: 'kaede', e: 'happy', t: '...Yeah. Yeah! Commit to the speed. Okay, kid. Let\'s fly.' }
            ] },
            { t: 'Put your hand over hers for a second.', aff: 2, then: [
              { c: 'kaede', e: 'blush', t: 'Okay. Steadier. Don\'t you dare tell anyone that worked.' }
            ] },
            { t: '"Relax. I\'ll win this one for us."', aff: -2, then: [
              { c: 'kaede', e: 'neutral', t: 'You\'ll call the water. I\'ll drive. Nobody wins anything for anybody out here. That\'s how people get hurt.' }
            ] }
          ] },
          { n: 'Juri\'s blue boat idles on the line beside us. She lifts two fingers off her wheel. After a second, Kaede lifts two back.' },
          { bgm: 'tension' },
          { sfx: 'splash' },
          { fx: 'shake' },
          { n: 'The flare drops. Twelve hulls rise onto their foils in one roar. By the first bridge we are fifth, then fourth, spray hanging behind us like smoke.' },
          { if: 'kaede_good_call', then: [
            { n: 'Ever since the footbridge on our test run, she has not second-guessed one of my calls. I feel that trust in my chest like a second engine.' }
          ] },
          { n: 'The Dogenzaka bend comes up fast. The whole pack dives for the inside line, Juri at the front.' },
          { if: 'kaede_bend_tip', then: [
            { n: 'Eight p.m. Autumn. The ebb. I can hear her voice in my head, chewing gum: outside line at Dogenzaka.' }
          ] },
          { c: 'kaede', e: 'angry', t: 'Call it!' },
          { choice: [
            { t: '"Outside! Swing wide!"', aff: 4, flag: 'kaede_won', then: [
              { fx: 'shake' },
              { n: 'On the inside, foils kiss the shallows. Three boats lurch and drop. We swing wide over deep water and come out of the bend flying.' },
              { n: 'The final straight. Only the blue boat is ahead. Kaede leans into the throttle like she is pushing the whole boat with her body.' },
              { fx: 'flash' },
              { sfx: 'fanfare' },
              { n: 'We cross the line first by the length of a dragonfly.' },
              { c: 'kaede', e: 'love', t: 'WE WON! KID! {name}! WE WON THE CUP!' }
            ] },
            { t: '"Inside! Follow the pack!"', aff: 0, then: [
              { sfx: 'splash' },
              { fx: 'shake' },
              { n: 'The foils scrape bottom. The Tonbo slams down, bounces, and claws back up. We come out of the bend sixth and chase all the way home.' },
              { fx: 'flash' },
              { n: 'We cross the line third.' },
              { c: 'kaede', e: 'happy', t: 'THIRD! We hit the BOTTOM and came THIRD! Ha ha! Inside line in autumn! I TOLD you, kid!' }
            ] }
          ] },
          { bgm: 'festival' },
          { flag: 'kaede_raced' },
          { n: 'Kaede pulls off her helmet. Her hair is soaked and wild and she is laughing like she cannot stop.' },
          { c: 'kaede', e: 'love', t: 'I forgot. I actually forgot what this felt like. Thank you. Thank you for sitting in that seat.' },
          { n: 'Across the water, Juri is standing in her cockpit, clapping slowly and grinning.' }
        ], else: [
          { n: 'Kaede and I watch from a rooftop over the Dogenzaka bend. She is not wearing her race jacket. She keeps touching the pocket where it would be.' },
          { if: 'kaede_tonbo', then: [
            { c: 'kaede', e: 'sad', t: 'Tonbo\'s not ready. Close. Not ready. And no navigator. That\'s two reasons, so it\'s not cowardice. It\'s maths.' }
          ] },
          { bgm: 'tension' },
          { sfx: 'splash' },
          { n: 'The flare drops. Twelve hulls rise out of the water in one roar.' },
          { c: 'kaede', e: 'neutral', t: 'Juri\'s going inside at the bend. In autumn. At eight. ...She\'s going to kiss the bottom.' },
          { fx: 'shake' },
          { n: 'The blue boat touches, lurches, and barely recovers. Kaede\'s hands are fists on the railing.' },
          { bgm: 'festival' },
          { choice: [
            { t: '"Next year, you\'re out there. And I\'m in the back seat."', aff: 3, then: [
              { c: 'kaede', e: 'surprised', t: '...You don\'t even know what the back seat does, kid.' },
              { c: 'kaede', e: 'blush', t: 'Okay. Okay. I\'ll teach you. Don\'t look at me, look at the race.' }
            ] },
            { t: '"You should have entered."', aff: -1, then: [
              { c: 'kaede', e: 'sad', t: 'Yeah. Thanks. I know. That\'s the whole problem, kid.' }
            ] }
          ] }
        ] }
      ],

      christmas: [
        { bg: 'ginza', time: 'night' },
        { bgm: 'festival' },
        { n: 'Upper Ginza\'s Christmas terrace: a forty-metre tree of glass and light, a string quartet, and a fountain show called Dancing Waters.' },
        { n: 'Kaede is in her leather jacket and work boots, surrounded by fur collars and handbags the size of lunchboxes.' },
        { c: 'kaede', e: 'neutral', t: 'Kid. That security guard has looked at my boots nine times. I\'m going to start charging him.' },
        { n: 'The fountain show begins. Jets leap to the music, stutter, sputter, and die. The quartet keeps playing over a sad dripping noise.' },
        { c: 'kaede', e: 'neutral', t: 'Pump\'s cavitating. Intake\'s sucking air. Somebody set the reservoir low because it looks prettier with less water in it.' },
        { c: 'kaede', e: 'neutral', t: 'This is the most Upper Ginza problem I have ever seen.' },
        { choice: [
          { t: '"Go fix it."', aff: 3, then: [
            { c: 'kaede', e: 'happy', t: 'Ha! Hold my gum.' },
            { n: 'She hops the velvet rope, opens a service hatch in the marble with her house key, and reaches in to the shoulder.' },
            { sfx: 'splash' },
            { fx: 'sparkle' },
            { n: 'The fountain roars back to life, higher than before. The crowd applauds.' },
            { n: 'The guard arrives to escort her out, and is overtaken at a run by a manager holding a business card.' },
            { c: 'kaede', e: 'happy', t: '"Kurogane Facilities would love to..." Nope. Booked. Merry Christmas, though!' }
          ] },
          { t: '"Not our problem. Let\'s get dessert."', aff: 0, then: [
            { c: 'kaede', e: 'neutral', t: 'Yeah. Sure. Not my problem. Not my... ugh. It\'s going to drip in my head all night, kid.' }
          ] }
        ] },
        { n: 'We take the long stairs down off the terrace and end up at an oden stall on a moored barge, where the canal smells of soy and diesel.' },
        { c: 'kaede', e: 'happy', t: 'Better. Up there everything\'s clean. Down here everything\'s ours.' },
        { n: 'She pushes a small paper bag across the counter. Inside is a keyring made from a polished spark plug.' },
        { c: 'kaede', e: 'blush', t: 'Merry Christmas, kid. It\'s from the Tonbo\'s first engine. Don\'t lose it. Don\'t make it weird. Eat your daikon.' }
      ],

      newyear: [
        { bg: 'shrine', time: 'night' },
        { bgm: 'festival' },
        { n: 'New Year at the Sunken Shrine. Boats crowd around the torii in the water, and the steps up the hill are lit with paper lanterns.' },
        { n: 'Kaede buys a white traffic-safety omamori and ties it carefully to her keys.' },
        { c: 'kaede', e: 'neutral', t: 'Traffic safety. Technically for cars. The gods are flexible. Grandpa had one on his boat forty years and never sank once.' },
        { n: 'We each draw a fortune. Kaede unrolls hers and goes still.' },
        { c: 'kaede', e: 'neutral', t: 'Small blessing. "Travel: favourable by water. Lost things: return, but late." And...' },
        { c: 'kaede', e: 'blush', t: '...And nothing. That\'s it. The rest is smudged. Waterlogged. Terrible paper.' },
        { choice: [
          { t: '"What did it say about love?"', aff: 2, then: [
            { c: 'kaede', e: 'blush', t: 'Nothing! It said nothing about anything. It said "the person is closer than you think", okay? Fortunes are generic.' }
          ] },
          { t: 'Show her yours.', aff: 1, then: [
            { n: 'Mine says: Middle blessing. "Patience. Your engine is good, but warm it up first."' },
            { c: 'kaede', e: 'happy', t: 'Ha! Even the gods think you rush. I like this shrine.' }
          ] },
          { t: '"Small blessing? That\'s bad luck."', aff: -1, then: [
            { c: 'kaede', e: 'neutral', t: 'Small\'s fine. Small is how engines start. Nobody turns over on a big spark.' }
          ] }
        ] },
        { n: 'Most people tie their fortunes to the rope by the hall. Kaede folds hers into a tiny square and puts it in her jacket pocket instead.' },
        { c: 'kaede', e: 'happy', t: 'Bad ones you tie up. Good ones you keep. Happy New Year, kid.' }
      ],

      valentine: [
        { bg: 'room', time: 'evening' },
        { bgm: 'tender' },
        { sfx: 'door' },
        { n: 'A knock on the cabin door. Kaede is standing on my rooftop holding a box wrapped in brown parts paper and tied with wire.' },
        { c: 'kaede', e: 'neutral', t: 'Delivery. Sign here. ...Kidding. Never sign anything a mechanic hands you.' },
        { n: 'Inside the box is a chocolate gear, perfectly cast, every tooth crisp.' },
        { c: 'kaede', e: 'neutral', t: 'I machined the mould. Took seven tries. The first six tasted a bit like cutting oil.' },
        { c: 'kaede', e: 'neutral', t: 'Ume gets obligation chocolate. Daigo gets obligation chocolate. Chikuwa gets a fish.' },
        { c: 'kaede', e: 'blush', t: 'This one isn\'t that.' },
        { choice: [
          { t: 'Eat a tooth of it right there.', aff: 3, then: [
            { c: 'kaede', e: 'surprised', t: 'Now? In front of me? You\'re... Okay. Is it good? Don\'t lie. I\'ll know. I can hear lies like a bad bearing.' },
            { c: 'kaede', e: 'love', t: '...Okay. Okay, good. Good.' }
          ] },
          { t: '"Then what kind is it?"', aff: 2, then: [
            { c: 'kaede', e: 'blush', t: 'The kind that took seven tries, kid. Do the maths.' }
          ] },
          { t: '"Is it... safe to eat?"', aff: -1, then: [
            { c: 'kaede', e: 'angry', t: 'Food-grade aluminium mould. I\'m not an animal. Wow. Wow, kid.' }
          ] }
        ] },
        { c: 'kaede', e: 'happy', t: 'White Day\'s in a month. I accept takoyaki. Just putting that out there. Into the universe. At you.' }
      ]
    },

    // ---------------------------------------------------------------
    ripple: [
      { c: 'kaede', e: 'sad', t: 'Kid. Long time.' },
      { c: 'kaede', e: 'neutral', t: 'Thought maybe your engine finally died. Or you found a better garage. There\'s a guy in Ikebukuro. Cheaper. Also terrible.' },
      { c: 'kaede', e: 'sad', t: 'It\'s fine. People go places. That\'s what I fix boats for, right? So they can go places.' },
      { choice: [
        { t: '"I\'m sorry. I should have come by."', aff: 2, then: [
          { c: 'kaede', e: 'neutral', t: '...Yeah. You should have. Okay. Apology accepted. Partially. Bring takoyaki and it goes to full.' }
        ] },
        { t: '"I\'ve just been busy."', aff: -1, then: [
          { c: 'kaede', e: 'neutral', t: 'Sure. Everyone\'s busy. Busy is the thing people say instead of "you weren\'t on the list".' }
        ] }
      ] },
      { c: 'kaede', e: 'sad', t: 'Don\'t make me come looking for you. I would, though. That\'s the embarrassing part.' }
    ],

    rumor: 'Kaede told half the night market that a certain courier only comes around when {his} engine needs fixing.',

    // ---------------------------------------------------------------
    confess: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'tender' },
      { n: 'The water has gone. Shibuya crossing lies open under the moon, wet and shining, barnacles crusting the white stripes like frost.' },
      { n: 'People stand in ones and twos on the old zebra lines, talking quietly. Somewhere a shop shutter that has not moved in forty years drips.' },
      { n: 'Kaede comes running across the crossing barefoot, boots tied together by the laces and slung around her neck.' },
      { c: 'kaede', e: 'surprised', t: 'Sorry! Sorry. Ferry had a snapped throttle cable halfway here. I fixed it. Obviously. Then I ran.' },
      { if: 'kaede_lowtide_promise', then: [
        { c: 'kaede', e: 'happy', t: 'You came. I mean, of course you came. You said you would. ...I still checked my watch nine times on that ferry.' }
      ], else: [
        { c: 'kaede', e: 'blush', t: 'You\'re here. I didn\'t ask you to be. I just... hoped I\'d find you. And here you are, standing on a pedestrian crossing like a pedestrian.' }
      ] },
      { show: 'kaede', e: 'neutral' },
      { n: 'She looks around at the crossing, at the dead traffic lights furred with weed, at the stripes under her bare feet.' },
      { c: 'kaede', e: 'neutral', t: 'Grandpa used to drive over this. Before the water. In a car. On wheels. There was a convenience store on that corner with terrible oden.' },
      { c: 'kaede', e: 'neutral', t: 'I never saw it. But he told it so often I remember him telling it. That\'s almost the same.' },
      { if: 'kaede_won', then: [
        { c: 'kaede', e: 'happy', t: 'We won the Canal Cup, you know. You and me. The trophy\'s on my bench. It\'s full of bolts. Best use it\'s ever had.' }
      ], else: [
        { if: 'kaede_raced', then: [
          { c: 'kaede', e: 'happy', t: 'Third place medal\'s hanging on the hook over my bench. I look at it more than I looked at either trophy. Weird, huh?' }
        ] }
      ] },
      { if: 'kaede_fixed_juri', then: [
        { c: 'kaede', e: 'neutral', t: 'Juri called last week. Kurogane wants me to consult. From my garage. On my terms. My day rate is obscene. I said yes.' },
        { c: 'kaede', e: 'happy', t: 'And Neon Tide\'s running the night circuit again in spring. Me driving. Juri says she\'ll sit in the back seat when you\'re busy.' }
      ] },
      { if: 'kaede_fear_heard', then: [
        { c: 'kaede', e: 'neutral', t: 'Remember the storm? Cavitation. I told you I was spinning. Lot of noise. Gripping nothing.' },
        { c: 'kaede', e: 'love', t: 'I\'m not, any more. I\'m gripping something. It\'s the same garage. The same canal. It just... goes somewhere now.' }
      ] },
      { c: 'kaede', e: 'happy', t: 'Oh, and I fixed the sign. FUJIMURA MOTORS. With the M. Found one in a junk bin at the night market, pink, slightly wrong font.' },
      { c: 'kaede', e: 'blush', t: 'And underneath, in small blue letters... AND RACING. It buzzes. I love it. I sat and looked at it for an hour like an idiot.' },
      { n: 'She goes quiet. She takes out her packet of mint gum. There is one piece left. She looks at it and doesn\'t take it.' },
      { c: 'kaede', e: 'neutral', t: 'They say what you say here gets carried by the sea and never forgotten. Forever.' },
      { c: 'kaede', e: 'sad', t: 'I\'ve never said anything forever. Not even to a boat. Forever is a long warranty. I don\'t give those. Nobody should.' },
      { c: 'kaede', e: 'sad', t: 'And you\'re twenty-one, and I\'m twenty-five and I smell like a garage, and I\'ve been telling myself that was a reason since April.' },
      { choice: [
        { t: 'Wait. Let her say it.', aff: 2, then: [
          { n: 'I don\'t say anything. I just stay where I am, on the white stripe, and let her find it.' },
          { c: 'kaede', e: 'blush', t: '...You\'re doing the quiet thing. The slipway thing. You know that\'s my weak spot. You absolute menace.' }
        ] },
        { t: '"Kaede. I love you."', aff: 2, then: [
          { c: 'kaede', e: 'surprised', t: '...' },
          { c: 'kaede', e: 'happy', t: 'You stole my line. I had a whole run-up. I practised on the ferry. You don\'t just jump the flare, kid!' },
          { c: 'kaede', e: 'blush', t: 'Fine. I\'m saying mine anyway. It\'s been tuned. It deserves to run.' }
        ] }
      ] },
      { bgm: 'ending' },
      { if: 'kaede_name', then: [
        { c: 'kaede', e: 'love', t: '{name}.' },
        { c: 'kaede', e: 'love', t: 'Not kid. Not any more. ...Okay, sometimes kid. When you\'re being one. But this part, this is {name}.' }
      ], else: [
        { c: 'kaede', e: 'love', t: 'Kid. ...No. That\'s the fence. Let me take it down.' },
        { c: 'kaede', e: 'love', t: '{name}. There. Took me all year to say it, and it was three seconds. Typical.' }
      ] },
      { if: 'kaede_saw_line', then: [
        { c: 'kaede', e: 'love', t: 'I love you. I\'m in love with you. I think it started the night you watched the water instead of the boat.' }
      ], else: [
        { c: 'kaede', e: 'love', t: 'I love you. I\'m in love with you. I think it started the day you stood on my impeller and apologised to it.' }
      ] },
      { c: 'kaede', e: 'love', t: 'You made me want to go fast again. Fast enough to lift. And I\'m scared and I\'m up here anyway. That\'s the whole sport.' },
      { c: 'kaede', e: 'blush', t: 'So that\'s my forever. Sea can carry it wherever it wants. It\'s built to spec. It\'ll hold.' },
      { sfx: 'heart' },
      { fx: 'pinkflash' },
      { n: 'She tears the last piece of gum in half and presses one half into my palm, very seriously, like a ring.' },
      { c: 'kaede', e: 'happy', t: 'Synchronised. Now we smell the same. That\'s binding, legally. On the crossing. I checked.' },
      { n: 'Then she kisses me, quick and a little clumsy, and she tastes of spearmint. Somebody on the next stripe over starts clapping.' },
      { c: 'kaede', e: 'blush', t: 'Oh no. Oh no, that\'s Daigo. And the otter. Of course it is. Wave, {name}. Wave and smile and never speak of this.' },
      { n: 'Far off, the sea starts to come back. A thin line of silver slides over the barnacled stripes toward our feet.' },
      { c: 'kaede', e: 'love', t: 'Tide\'s turning. Come on, navigator. I\'ll drive. You tell me what\'s under the water.' },
      { c: 'kaede', e: 'love', t: '...Let\'s go home.' }
    ],

    friendEnd: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'ending' },
      { n: 'I find Kaede on the far side of the crossing, sitting on a drowned bus shelter roof with her boots dangling over the puddles.' },
      { c: 'kaede', e: 'happy', t: 'Kid! Thought you\'d be here. Everybody\'s here. Half my customers are on this crossing, confessing. The other half are sinking somewhere.' },
      { if: 'kaede_fixed_juri', then: [
        { c: 'kaede', e: 'neutral', t: 'Juri and I are running the night circuit again in spring. Neon Tide. The real one. Turns out we just needed to stop being proud at each other.' }
      ], else: [
        { c: 'kaede', e: 'neutral', t: 'I\'m taking the Tonbo out on the spring circuit. Solo heats first. Find out if it was ever me. ...I think it was. I think.' }
      ] },
      { c: 'kaede', e: 'neutral', t: 'You did that, you know. Not all of it. But you stood on my impeller at the right time.' },
      { n: 'She drops down off the shelter, ruffles my hair hard enough to hurt, and holds out the gum packet. I take a piece.' },
      { c: 'kaede', e: 'sad', t: 'You\'re a good one, kid. Best friend I made all year. Don\'t... don\'t make that face. Friend is a big word. I don\'t hand it out.' },
      { c: 'kaede', e: 'happy', t: 'Go find somebody who looks at you like you look at the water. And bring your boat in for a tune-up. Every spring. That\'s an order.' },
      { n: 'She walks off across the stripes, boots in hand, already shouting at someone about their bilge.' }
    ],

    endingTitle: 'Lift-Off Speed'
  };

  // ===================================================================
  //  MIZUHA SHIRANAMI (secret girl, second playthrough)
  // ===================================================================
  GAME_DATA.girls.mizuha = {
    id: 'mizuha', name: 'Mizuha', full: 'Mizuha Shiranami', age: 26, birthday: [3, 21],
    color: '#d8444f',
    role: 'Shrine Keeper',
    blurb: 'Keeper of the Sunken Shrine. Knows the tides to the minute. Seems to remember you from somewhere.',
    profile: [
      'Keeper of the Sunken Shrine since she was sixteen. Lives alone on the hill with a heron she calls the Minister.',
      'Eats taiyaki tail first, in alarming quantities. The stall owner calls her "Shrine Lady, Again".',
      'Holds a Floating Library card with eleven months of fines on it. The archivist sends her postcards.',
      'Predicts the tide to the minute. When asked how, she says "a table". She does not own a table.'
    ],
    stat: 'all',
    weekday: 'rest',
    haunts: { shrine: 0.85, divepoint: 0.3, rooftop: 0.25 },

    // ---------------------------------------------------------------
    meet: [
      { bg: 'shrine', time: 'night' },
      { bgm: 'night' },
      { n: 'The shrine steps run straight down the hill into black water. Out in the sea, the torii stands up to its knees in the tide.' },
      { n: 'On the lowest dry step sits a woman in a white haori, hakama hitched up, bare feet in the sea, eating a taiyaki out of a paper bag.' },
      { sfx: 'chime' },
      { c: 'mizuha', e: 'neutral', t: 'Good evening. You are standing exactly where the water will be in four minutes.' },
      { n: 'I look down. Dry stone. The waterline is a full step below me.' },
      { c: 'mizuha', e: 'happy', t: 'Three minutes and forty seconds, now. I would move up a step. Or two, if those are your good shoes.' },
      { c: 'mizuha', e: 'neutral', t: 'Mizuha Shiranami. I keep this shrine. Mostly I keep it from floating away. And you are {name}, of Otter Express.' },
      { c: 'me', t: 'How do you know my name?' },
      { c: 'mizuha', e: 'happy', t: 'It is stitched on your jacket.' },
      { c: 'mizuha', e: 'neutral', t: '...Also, you told me. Last time.' },
      { choice: [
        { t: '"...Right. Last time."', aff: 2, then: [
          { c: 'mizuha', e: 'surprised', t: 'Oh. You play along. How nice.' },
          { c: 'mizuha', e: 'happy', t: 'Last time you were not nearly so obliging. You argued for twenty minutes and then sat in the sea.' }
        ] },
        { t: '"We\'ve never met."', aff: 1, then: [
          { c: 'mizuha', e: 'neutral', t: 'Haven\'t we? Then I must be thinking of someone else. Faces wash up here. It is that kind of hill.' }
        ] },
        { t: '"Can I have a taiyaki?"', aff: 2, then: [
          { c: 'mizuha', e: 'neutral', t: 'This is my fourth. They are all spoken for, I\'m afraid.' },
          { c: 'mizuha', e: 'happy', t: '...You may have the tail. The tail is the best part, which is why I usually eat it first. Tonight I shall be heroic.' }
        ] }
      ] },
      { sfx: 'splash' },
      { n: 'A small wave slides up the steps and settles exactly on the stone where I was standing. The bell on her wrist rings once.' },
      { c: 'mizuha', e: 'happy', t: 'Twenty-one fourteen. On the dot. The sea is very punctual. It is the only one in this city who is.' },
      { c: 'mizuha', e: 'neutral', t: 'Come back some night, courier. Bring something sweet. I\'ll tell you where to stand.' }
    ],

    // ---------------------------------------------------------------
    talk: [
      // ---- tier 0 ----
      [
        [
          { n: 'A grey heron stands on top of the torii out in the water, glaring at the shrine.' },
          { c: 'mizuha', e: 'neutral', t: 'That is the Minister. He disapproves of me. He has disapproved of me since 2081.' },
          { c: 'mizuha', e: 'happy', t: 'In fairness, he is usually right. I would like that on the record before he says it himself.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'The water will reach the fifth step at nineteen fifty-two.' },
          { choice: [
            { t: '"I bet you a taiyaki you\'re wrong."', aff: 2, then: [
              { n: 'At nineteen fifty-two, a ripple touches the fifth step and goes no further.' },
              { c: 'mizuha', e: 'happy', t: 'Red bean, please. I am not fussy, except about that.' }
            ] },
            { t: '"How can you possibly know that?"', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'I have watched these steps every evening since I was six. Also, there is a table.' },
              { c: 'mizuha', e: 'happy', t: 'Mostly the first thing. The table is mainly for show.' }
            ] },
            { t: '"Okay."', aff: 0, then: [
              { c: 'mizuha', e: 'neutral', t: 'Okay. Yes. That\'s also a thing one can say about the sea. It does not mind.' }
            ] }
          ] }
        ],
        [
          { n: 'Mizuha is reading on the shrine steps. The book has a Floating Library stamp and a pink OVERDUE slip sticking out like a tongue.' },
          { c: 'mizuha', e: 'neutral', t: 'Overdue since February. The archivist has sent me three postcards.' },
          { c: 'mizuha', e: 'happy', t: 'The third one had a small drawing of a skull on it. I admire her enormously. I shall still not be returning it.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'A riddle, courier. What has a mouth but never speaks, and a bed but never sleeps?' },
          { c: 'mizuha', e: 'neutral', t: 'Please don\'t say a river. Everyone says a river.' },
          { choice: [
            { t: '"Daigo."', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'No. Daigo has a mouth that never stops speaking. That is the opposite answer.' },
              { c: 'mizuha', e: 'happy', t: 'I shall give it to you anyway, because the Minister nearly laughed.' }
            ] },
            { t: '"...A river."', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'Everyone. Every single one.' }
            ] },
            { t: '"Upper Ginza at night."', aff: 1, then: [
              { c: 'mizuha', e: 'surprised', t: 'Oh, that\'s rather cruel. And rather good. I\'m keeping it.' }
            ] }
          ] }
        ],
        [
          { n: 'Mizuha is sweeping seawater off the bottom step with a straw broom. The tide comes back and covers it again.' },
          { c: 'mizuha', e: 'neutral', t: 'It isn\'t useless. The steps know someone is looking after them.' },
          { c: 'mizuha', e: 'happy', t: 'Steps are like that. So are couriers, I imagine. Do you feel looked after? You look a little damp.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'This is my sixth taiyaki. The man at the stall calls me "Shrine Lady, Again."' },
          { choice: [
            { t: '"Which end do you eat first?"', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'The tail. Always. Life is uncertain and the tail is crispy. That is my entire theology.' }
            ] },
            { t: '"Six is a lot."', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'You sound like the Minister. He also counts. He also judges.' }
            ] },
            { t: '"Could I have one?"', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'You may have half of the seventh. When it exists.' }
            ] }
          ] }
        ]
      ],

      // ---- tier 1 ----
      [
        [
          { c: 'mizuha', e: 'neutral', t: 'I made tea. Three sugars, for you.' },
          { c: 'me', t: 'How did you know I take three?' },
          { c: 'mizuha', e: 'happy', t: 'Lucky guess. You have a three-sugar sort of face. Very round about the eyes.' }
        ],
        [
          { n: 'Mizuha is sewing omamori at a low table, small silk pouches in red, white and blue.' },
          { c: 'mizuha', e: 'neutral', t: 'Choose one. On the house. The house is me. I am in a generous mood. It will pass.' },
          { choice: [
            { t: 'Safe travel. For the boat.', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'Sensible. Otter Seven pulls to the left, I hear. The kami will pull a little to the right.' }
            ] },
            { t: 'The love one. Pink.', aff: 1, then: [
              { c: 'mizuha', e: 'surprised', t: 'Bold. ...Those are a thousand yen. The shrine has to eat. Here, have safe travel. It is less trouble.' }
            ] },
            { t: 'Academic success.', aff: 0, then: [
              { c: 'mizuha', e: 'neutral', t: 'Are you studying something? ...Oh. No. You just liked the colour. That\'s all right. So did I.' }
            ] }
          ] }
        ],
        [
          { n: 'An old radio on the shrine office windowsill plays Radio Minamo. DJ Kurage reads out the tide times.' },
          { c: 'mizuha', e: 'neutral', t: 'She is six minutes out. Every week. I have written to her fourteen times.' },
          { c: 'mizuha', e: 'happy', t: 'She reads my letters on air and calls me "the Tide Ghost". I am unreasonably proud of it.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'My grandmother walked through that torii on dry land. She used to take off her geta to feel the stones.' },
          { c: 'mizuha', e: 'neutral', t: 'I have only ever rowed through it. The gods adapted. They are better at that than people think.' },
          { choice: [
            { t: '"Do you wish you\'d seen it dry?"', aff: 2, then: [
              { c: 'mizuha', e: 'neutral', t: 'Once a year, at the Great Low Tide, I see it almost dry. Once a year is a good amount of wishing.' },
              { c: 'mizuha', e: 'happy', t: 'More than that and it turns into a hobby.' }
            ] },
            { t: '"Gods row?"', aff: 1, then: [
              { c: 'mizuha', e: 'happy', t: 'Badly. In circles. You can hear them on windless nights, bumping into the pillars.' }
            ] }
          ] }
        ],
        [
          { n: 'On the rooftop farm, Mizuha is kneeling among the cucumber vines with a basket.' },
          { c: 'mizuha', e: 'neutral', t: 'The kami of the shrine likes cucumbers. Or I do. The records are unclear. They were written by me.' },
          { choice: [
            { t: 'Help her pick.', aff: 2, stat: { fitness: 1 }, then: [
              { c: 'mizuha', e: 'happy', t: 'Thank you. Not that one. That one is still thinking about it.' }
            ] },
            { t: '"So the offerings are your lunch."', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'The kami eats the spirit of the cucumber. I eat the rest. It is a very efficient arrangement.' }
            ] }
          ] }
        ],
        [
          { n: 'At the Sunken Street, Mizuha sits in the stern of a dive boat under a paper parasol. She is not dressed to dive.' },
          { c: 'mizuha', e: 'neutral', t: 'I don\'t go in. The sea and I have an arrangement. I stay out of it, and it comes to my steps every evening, on time.' },
          { c: 'mizuha', e: 'happy', t: 'I simply like to watch the divers. You all come up looking so surprised. As if the city were a gift.' }
        ]
      ],

      // ---- tier 2 ----
      [
        [
          { c: 'mizuha', e: 'neutral', t: 'Did you ever have a brown dog? One ear stood up, and one ear lay down, like he had only half believed you.' },
          { choice: [
            { t: '"Do you do this to everyone?"', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'Only to the people I would like to keep talking to. It is an awful habit. It works on everyone except the Minister.' }
            ] },
            { t: '"...Yes. How?"', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'A guess. Most people have had a brown dog. It\'s a cheap trick. Shrine keepers must eat.' },
              { n: 'She does not explain the ears.' }
            ] },
            { t: '"No."', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'Oh. Then that was someone else. How strange. He was a good dog.' }
            ] }
          ] }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'My mother kept this shrine before me. She died when I was sixteen. Since then it has been me, and the hill, and the Minister.' },
          { c: 'mizuha', e: 'neutral', t: 'People think it must be lonely. It is.' },
          { c: 'mizuha', e: 'happy', t: 'But the Minister is excellent company in a bad mood, and he is always in one, so I am never short of it.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'I am considering applying for a second library card. Under a different name. Shiranami Mizuha the Second.' },
          { choice: [
            { t: '"I\'ll return the book for you."', aff: 2, then: [
              { c: 'mizuha', e: 'surprised', t: 'You would brave the archivist for me? She has a stare like a cold anchor.' },
              { c: 'mizuha', e: 'happy', t: '...No. I shall go myself. But I will think of you the whole way, for courage.' }
            ] },
            { t: '"Just pay the fines."', aff: 0, then: [
              { c: 'mizuha', e: 'neutral', t: 'The fines are now higher than the shrine roof budget. Choose, courier. Books or roof.' }
            ] }
          ] }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'Show me your hands.' },
          { n: 'I hold them out. She doesn\'t look at the palms. She runs a cold fingertip along my knuckles.' },
          { c: 'mizuha', e: 'neutral', t: 'Rope, here. Oar, here. And this burn is from Otter Seven\'s exhaust. You lean on it when you\'re thinking.' },
          { choice: [
            { t: '"You\'re right. I do."', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'Everyone thinks it\'s magic. It\'s only looking. Hardly anyone looks.' }
            ] },
            { t: '"Can you read my future?"', aff: -2, then: [
              { c: 'mizuha', e: 'neutral', t: 'I can read that you should stop leaning on the exhaust. Beyond that, I\'m afraid you\'ll have to find out like everyone else.' }
            ] }
          ] }
        ],
        [
          { fx: 'rain' },
          { n: 'We shelter under the eaves of the shrine hall. Rain dimples the whole sea, all the way out to the torii.' },
          { c: 'mizuha', e: 'neutral', t: 'Rain is the sea coming to visit on foot. It is very polite of it. It used to just come in through the door.' },
          { fx: 'norain' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'Do you think a person can be homesick for a place she has never left?' },
          { choice: [
            { t: '"Where would you go, if you could?"', aff: 3, then: [
              { c: 'mizuha', e: 'surprised', t: '...Somewhere with a train. I have never been on a train. Isn\'t that absurd? I am twenty-six.' },
              { c: 'mizuha', e: 'happy', t: 'I should like to sit by the window and eat something from a box and be taken somewhere without having to row.' }
            ] },
            { t: '"Yes. I think so."', aff: 2, then: [
              { c: 'mizuha', e: 'neutral', t: 'Good. Then I\'m not strange. Or we both are. Either is acceptable.' }
            ] },
            { t: '"That doesn\'t make sense."', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'No. I suppose it doesn\'t. Forgive me, I\'ve been talking to herons.' }
            ] }
          ] }
        ]
      ],

      // ---- tier 3 ----
      [
        [
          { c: 'mizuha', e: 'neutral', t: 'Last time, you never came this far up the hill.' },
          { c: 'mizuha', e: 'surprised', t: '...Forget I said that. I don\'t know why I said that.' },
          { choice: [
            { t: '"I\'m glad I did, this time."', aff: 3, then: [
              { c: 'mizuha', e: 'blush', t: 'So am I. Whatever "this time" means. Let\'s not look at it too directly. It might go shy.' }
            ] },
            { t: '"What happened last time?"', aff: 0, then: [
              { c: 'mizuha', e: 'sad', t: 'I don\'t know. Truly. It\'s like the word for something on the tip of your tongue. Please don\'t press.' }
            ] }
          ] }
        ],
        [
          { n: 'Mizuha is waiting on the steps with a paper bag. There are two taiyaki in it.' },
          { c: 'mizuha', e: 'blush', t: 'I bought two. I have never bought two. The man at the stall asked if I was unwell.' },
          { c: 'mizuha', e: 'blush', t: 'I told him I had been taken by a fever of generosity. He gave me a third for free. That one is mine. Don\'t look at it.' }
        ],
        [
          { n: 'She reaches up and straightens my collar. The bell on her wrist won\'t stop ringing.' },
          { c: 'mizuha', e: 'blush', t: 'The bell rings when I\'m nervous. It is a design flaw. In me, not in the bell. The bell is very well made.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'High tide tonight is at twenty-two thirty-one. I should like you to stay until it turns.' },
          { choice: [
            { t: 'Stay.', aff: 3, then: [
              { n: 'We sit on the steps and watch the water rise, hold still, and begin, very slightly, to go back.' },
              { c: 'mizuha', e: 'love', t: 'There. That moment. Nobody notices it. It is my favourite thing in the world, and now you\'ve seen it.' }
            ] },
            { t: '"I have an early shift."', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'Of course. The sea will turn without you. It\'s very good at that. ...I am less so.' }
            ] }
          ] }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'A riddle. What is it that you can only keep after you have given it away?' },
          { choice: [
            { t: '"Your word."', aff: 3, then: [
              { c: 'mizuha', e: 'love', t: 'Yes. Exactly that. ...You answer my riddles too well, these days. I shall need harder ones, or a different hobby.' }
            ] },
            { t: '"A cold."', aff: 1, then: [
              { c: 'mizuha', e: 'happy', t: 'Ha! Ah. That\'s very good and completely wrong. Please never tell anyone I laughed like that.' }
            ] },
            { t: '"Money?"', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'No. Money is the one thing you can keep without giving it away. That\'s rather its whole problem.' }
            ] }
          ] }
        ],
        [
          { n: 'Mizuha presses a small red omamori into my hand. The thread is new. She has sewn this one herself, tonight.' },
          { c: 'mizuha', e: 'neutral', t: 'Safe travel.' },
          { n: 'The characters stitched on it do not say safe travel.' },
          { c: 'mizuha', e: 'blush', t: 'It says safe travel. I am the shrine keeper. I would know. Put it away before the Minister sees.' }
        ]
      ],

      // ---- tier 4 ----
      [
        [
          { c: 'mizuha', e: 'love', t: '{name}. At the bottom step. Twenty oh seven.' },
          { c: 'mizuha', e: 'blush', t: 'I wrote down when you arrived. I write down the tide. It seemed only fair to write down you.' }
        ],
        [
          { n: 'Mizuha tears a taiyaki in half and holds out the tail end to me.' },
          { c: 'mizuha', e: 'love', t: 'I have never given anyone the tail. Not once. Not even my mother. Please understand the gravity of the situation.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'If I left the shrine for one whole day, where would you take me?' },
          { choice: [
            { t: '"The farthest station that still has trains."', aff: 3, then: [
              { c: 'mizuha', e: 'love', t: 'You remembered. Of course you did. You always... You remember. A window seat, please. I\'ll bring eight taiyaki.' }
            ] },
            { t: '"Upper Ginza. Shopping."', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'Oh. I suppose. They do have very nice escalators. I should like to go up one and then come home.' }
            ] },
            { t: '"Nowhere. We\'d just sleep in."', aff: 2, then: [
              { c: 'mizuha', e: 'blush', t: 'A whole morning without watching the water. ...That sounds like the most shocking thing anyone has ever proposed to me.' }
            ] }
          ] }
        ],
        [
          { n: 'She rests her head on my shoulder on the shrine steps. The water laps below us. Her bell is quiet.' },
          { c: 'mizuha', e: 'love', t: 'Listen. I don\'t know when the water will reach the next step. For the first time in years, I haven\'t the faintest idea.' },
          { c: 'mizuha', e: 'love', t: 'Isn\'t it marvellous? I think you\'ve broken me. Please don\'t fix it.' }
        ],
        [
          { c: 'mizuha', e: 'happy', t: 'I paid my library fines. All of them. The archivist shook my hand and said nothing at all for nine seconds.' },
          { c: 'mizuha', e: 'blush', t: 'I am, apparently, turning over a new leaf. It is roughly the shape of a courier.' }
        ],
        [
          { c: 'mizuha', e: 'neutral', t: 'Do you think I am strange? Honestly.' },
          { choice: [
            { t: '"Yes. I like it."', aff: 3, then: [
              { c: 'mizuha', e: 'love', t: 'Good. That is the correct answer and also the kind one. They don\'t often coincide.' }
            ] },
            { t: '"A little. You eat far too many taiyaki."', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'That is not strange. That is devout.' }
            ] },
            { t: '"No, you\'re completely normal."', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'Liar. Kind liar. I\'ll forgive it, but the Minister is writing it down.' }
            ] }
          ] }
        ]
      ]
    ],
    // ---------------------------------------------------------------
    weekdayTalk: [
      [
        { sfx: 'door' },
        { n: 'A knock. Mizuha is on my rooftop holding a lidded pot wrapped in a furoshiki.' },
        { c: 'mizuha', e: 'neutral', t: 'Clam miso. The clams were on the shrine steps this morning, so in a sense they are offerings. The kami won\'t mind. I asked.' },
        { stress: -5 }
      ],
      [
        { c: 'mizuha', e: 'neutral', t: 'You have been overworking. Your aura is the colour of a wet cardboard box.' },
        { n: 'She ties a small white omamori to the hook by my door, very firmly, with a double knot.' },
        { c: 'mizuha', e: 'happy', t: 'Health. Do not open it. People always open them. There\'s only a piece of paper inside, and then you\'re disappointed and still ill.' }
      ],
      [
        { n: 'I wake from a nap to find Mizuha sitting by the window with a library book, as if she has always been there.' },
        { c: 'mizuha', e: 'happy', t: 'You snore in three-four time. Like a waltz. I have been reading in rhythm. It\'s very relaxing. Go back to sleep.' }
      ],
      [
        { c: 'mizuha', e: 'neutral', t: 'Rain at fifteen forty. Your laundry is on the line.' },
        { fx: 'rain' },
        { n: 'At fifteen forty exactly, it rains. Mizuha is already holding my shirts, folded, in a perfectly dry stack.' },
        { fx: 'norain' }
      ],
      [
        { c: 'mizuha', e: 'happy', t: 'I bought eight taiyaki. That means you get two. Do not ask what happened to the other four. It was a long walk.' },
        { aff: 1 }
      ],
      [
        { c: 'mizuha', e: 'neutral', t: 'May I see the view from your roof? I have never once seen my shrine from anywhere else.' },
        { choice: [
          { t: 'Show her.', aff: 2, then: [
            { n: 'From my roof the shrine is a tiny red mark on a dark hill, the torii a speck in the water. She looks at it for a long time.' },
            { c: 'mizuha', e: 'surprised', t: 'It\'s so small. I had no idea. ...How wonderful. All this time I thought it was the size of everything.' }
          ] },
          { t: '"It\'s not much of a view."', aff: 0, then: [
            { c: 'mizuha', e: 'neutral', t: 'Every view is much of a view to someone who has only had one.' }
          ] }
        ] }
      ]
    ],

    // ---------------------------------------------------------------
    gifts: {
      love: ['r_bell', 'r_letter', 'tea', 'r_musicbox', 'book'],
      like: ['melonpan', 'starchart', 'scarf', 'r_photo', 'r_compass', 'seaglass', 'cake'],
      dislike: ['omamori', 'goggles', 'perfume', 'wrench'],
      lines: {
        love: [
          'Oh. Oh, this. I... Excuse me. I need a moment, and then I shall need several more.',
          'Where did you... no. Don\'t tell me. Some things should arrive the way the tide does. Without explanation, and exactly on time.',
          'I shall keep this in the inner hall, where the important things go. You understand you\'ve made the kami jealous.'
        ],
        like: [
          'How lovely. You chose this thinking of me. I can tell, it has your thumbprint on it. Metaphorically.',
          'Thank you. Truly. This will be used, which is the highest thing I can say of a gift.'
        ],
        neutral: [
          'Thank you. I shall find it a place. The shrine has a great many places.',
          'How kind. I don\'t quite know what it\'s for, but then I don\'t quite know what I\'m for, either.'
        ],
        dislike: [
          'An omamori. For me. From another shrine. ...I see. I shall pretend this is a joke, for both our sakes.',
          'Ah. Thank you. I\'m afraid the Minister has already looked at it with contempt. I\'ll keep it somewhere he can\'t see.'
        ],
        birthday: [
          'The twenty-first. You remembered. I haven\'t told anyone that in ten years. ...Did I tell you? I must have. Last time, perhaps.',
          'A birthday present. My goodness. I shall have to be twenty-seven now, out of politeness.'
        ]
      }
    },

    // ---------------------------------------------------------------
    dates: {
      spots: { observatory: 2, wheel: 2, cinema: 1, rooftop: 1, market: 1, arcade: 1, shrine: 0, ginza: -1, divepoint: -2 },
      arrive: {
        2: [
          'Oh. Oh, I have always wanted to come here and never once had a reason. You\'ve given me one.',
          'How did you know? Don\'t answer. I like it better as a mystery. Usually I\'m the mystery.'
        ],
        1: [
          'How nice. I\'ve walked past this a hundred times. It\'s different when someone brings you.',
          'Lovely. I\'ve brought taiyaki. Four. For later. For me.'
        ],
        0: [
          'My own shrine. On a date. ...It\'s like taking a baker to see bread. But the bread is happy to see me.',
          'Somewhere familiar. That\'s fine. I\'ll try to see it as if I were you.'
        ],
        '-1': [
          'Oh. Here. It\'s very bright. I shall be brave about it.',
          'Everyone is walking so quickly. Where are they all going? Is there a fire?'
        ],
        '-2': [
          'Ah. The water. I don\'t go in. We discussed this. ...I\'ll sit under the parasol and be gracious.',
          'You brought a shrine keeper to the sea\'s front door. It\'s rather like visiting an ex.'
        ]
      },
      questions: [
        { q: 'If you could ask the sea one question, what would it be?', e: 'neutral', a: [
          { t: 'What it remembers.', v: 2, r: '...That\'s the question. That\'s exactly the question. I\'ve been asking it for ten years.', re: 'surprised' },
          { t: 'Where it puts everything it takes.', v: 1, r: 'A good question. A little sad. The answer is usually "Sunken Street".', re: 'neutral' },
          { t: 'Next week\'s lottery numbers.', v: -1, r: 'The sea doesn\'t gamble. It already has everything.', re: 'neutral' }
        ] },
        { q: 'Do you think I\'m a ghost? People do. The taiyaki man does.', e: 'happy', a: [
          { t: 'Ghosts don\'t owe library fines.', v: 2, r: 'Oh, that\'s very good. That is proof, isn\'t it. Thank you, I feel much more solid.', re: 'happy' },
          { t: 'Maybe. I don\'t mind either way.', v: 1, r: 'How generous. Most people mind very much.', re: 'happy' },
          { t: 'Are you?', v: -1, r: 'What a dull thing to ask a woman on an outing. I shall decline to answer, out of spite.', re: 'neutral' }
        ] },
        { q: 'Which end of a taiyaki do you eat first?', e: 'neutral', a: [
          { t: 'The tail. It\'s the best part.', v: 2, r: 'Then you are impatient for joy, like me. We are doomed. Pass the bag.', re: 'love' },
          { t: 'The head. Get to the bean early.', v: 1, r: 'A pragmatist. Someone has to be.', re: 'neutral' },
          { t: 'I don\'t really like taiyaki.', v: -2, r: 'I see. I shall have to think about this. Possibly for years.', re: 'sad' }
        ] },
        { q: 'What would you like people to remember about you?', e: 'neutral', a: [
          { t: 'That I showed up.', v: 2, r: 'That\'s the whole of it, isn\'t it. Most of love is attendance.', re: 'happy' },
          { t: 'That I made them laugh.', v: 1, r: 'You do. Very nearly the Minister, once. That\'s a legacy.', re: 'happy' },
          { t: 'Nothing. I\'d rather be forgotten.', v: -1, r: 'Please don\'t say that here. This hill has a long memory and a short temper.', re: 'sad' }
        ] },
        { q: 'Would you like me to guess your future?', e: 'neutral', a: [
          { t: 'No. I\'d rather find out with you.', v: 2, r: '...With me. Yes. That\'s better than any guess I had.', re: 'blush' },
          { t: 'Only the good parts.', v: 1, r: 'All of them, then. I\'m joking. Mostly. It\'s mostly good.', re: 'happy' },
          { t: 'Yes! Tell me everything!', v: -2, r: 'Everyone asks that. I\'m a shrine keeper, courier, not a vending machine.', re: 'neutral' }
        ] },
        { q: 'What do you do with a letter you\'ll never send?', e: 'neutral', a: [
          { t: 'Keep it.', v: 2, r: 'Yes. Someone ought to. Even if it\'s only the person who wrote it.', re: 'happy' },
          { t: 'I send everything eventually.', v: 1, r: 'Brave. Or careless. They feel the same from inside, I\'m told.', re: 'surprised' },
          { t: 'Burn it.', v: 0, r: 'Hm. Smoke goes somewhere too, you know.', re: 'neutral' }
        ] },
        { q: 'Have you ever been somewhere and felt you had been there before?', e: 'neutral', a: [
          { t: 'Here. With you.', v: 2, r: 'Careful. That is exactly the sort of thing that gets written down.', re: 'blush' },
          { t: 'Constantly. Every canal looks the same.', v: 1, r: 'They do not. But I\'ll forgive you. You\'ve only been here a year. Or so.', re: 'happy' },
          { t: 'Never.', v: 0, r: 'How restful. I envy you a little.', re: 'neutral' }
        ] },
        { q: 'What do you think the sea forgets?', e: 'sad', a: [
          { t: 'Everything. That\'s why people have to remember.', v: 2, r: '...Yes. You understand. I didn\'t think anyone would say that out loud.', re: 'surprised' },
          { t: 'Nothing. It just keeps quiet about it.', v: 1, r: 'A lovely thought. A kind one. I wish it were true.', re: 'neutral' },
          { t: 'Who cares? It\'s water.', v: -2, r: 'It is water. It took the city you\'re standing on. I care a little.', re: 'angry' }
        ] },
        { q: 'If I couldn\'t predict the tides any more, would I still be interesting?', e: 'neutral', a: [
          { t: 'You\'d be the same. Just late for things.', v: 2, r: 'Ha! Oh dear. Yes. I\'d be dreadful. It would be such a relief.', re: 'happy' },
          { t: 'You\'d still eat eight taiyaki. That\'s interesting.', v: 1, r: 'Eight is a modest number and I resent the tone.', re: 'happy' },
          { t: 'Honestly? A bit less.', v: -2, r: 'I see. Then I had better keep being right. How tiring.', re: 'sad' }
        ] },
        { q: 'A riddle. What do you call someone who listens for a living?', e: 'happy', a: [
          { t: 'A keeper.', v: 2, r: 'Oh. You weren\'t supposed to get that one. That one was supposed to be a joke.', re: 'surprised' },
          { t: 'A radio DJ. In reverse.', v: 1, r: 'Ha. DJ Kurage talks for a living and I listen. We are a matched set.', re: 'happy' },
          { t: 'Nosy.', v: 0, r: 'Rude. Accurate. Mostly rude.', re: 'neutral' }
        ] },
        { q: 'Have you ever been on a train?', e: 'neutral', a: [
          { t: 'Once. I slept the whole way.', v: 2, r: 'Wasteful and wonderful. I want to do exactly that someday. Sleep, and be carried.', re: 'love' },
          { t: 'Lots, back home.', v: 1, r: 'Tell me about them sometime. Slowly. Every station.', re: 'happy' },
          { t: 'Trains are boring.', v: -1, r: 'You say that because you have had them. Like people who say the sea is boring.', re: 'neutral' }
        ] },
        { q: 'If you kept a ledger, what would you write in it?', e: 'neutral', a: [
          { t: 'Who was kind to me.', v: 2, r: '...That\'s a good ledger. That\'s a better ledger than most.', re: 'love' },
          { t: 'Tide times. Like you.', v: 1, r: 'You\'d get bored by June. I got bored by June. I kept going anyway.', re: 'happy' },
          { t: 'Money owed to me.', v: -1, r: 'How practical. Granny Ume would adore you.', re: 'neutral' }
        ] },
        { q: 'Do you believe the legend? About words on the crossing?', e: 'neutral', a: [
          { t: 'I believe someone remembers them.', v: 2, r: '...Somebody does. Yes. I think somebody does.', re: 'sad' },
          { t: 'It\'s a nice story.', v: 1, r: 'It is. Nice stories need looking after, like steps.', re: 'neutral' },
          { t: 'No. It\'s for tourists.', v: -1, r: 'Tourists come once. The legend comes every year. I know which I trust.', re: 'neutral' }
        ] },
        { q: 'The Minister bit you earlier. Do you forgive him?', e: 'happy', a: [
          { t: 'Already have.', v: 2, r: 'Then you\'re a better person than me. He bit me in 2083 and we\'re still negotiating.', re: 'happy' },
          { t: 'Never. This is war.', v: 1, r: 'Ha! He\'ll enjoy that. He hasn\'t had a worthy enemy in years.', re: 'happy' },
          { t: 'I\'m going to get him back.', v: -1, r: 'Please don\'t. He\'s older than both of us and he has a lawyer. Metaphorically.', re: 'neutral' }
        ] }
      ],
      end: {
        great: [
          'Thank you. I shall remember today. That\'s not a figure of speech, coming from me. I mean it as an occupation.',
          'I enjoyed being bad at this. I\'ve never been bad at anything with someone before. Let\'s do it again.'
        ],
        good: [
          'A pleasant day. The tide was kind and so were you. Mind the third step on your way down.',
          'Thank you, courier. That was nice. Ordinary and nice. I collect those now.'
        ],
        bad: [
          'Well. The sea has rough days too. It still comes back the next evening. I suppose I shall, as well.',
          'I think I\'ll go and sit with the Minister for a while. He\'s rude, but he\'s predictable.'
        ]
      }
    },

    // ---------------------------------------------------------------
    phone: {
      hello: [
        'Sunken Shrine, Shiranami speaking. If this is about the library book, it is in my heart.',
        'Oh, it\'s you. I knew it would be. No, I didn\'t. The phone only rings for you or for wrong numbers.'
      ],
      accept: [
        'Yes. I\'ll come. The tide will be low enough for the lower path by then. I checked. Twice.',
        'I should like that very much. I shall wear shoes. Proper ones. Look at the effort I am making.',
        'Yes. I\'ll tell the Minister I\'m out. He won\'t care, but he likes to be informed.'
      ],
      decline: [
        'I can\'t, I\'m afraid. There is a funeral at the shrine. Not a person. A very old boat. It deserves a send-off.',
        'Not this time. Spring tide. The lower steps need me, and they can\'t use a phone.',
        'I\'m sorry. I\'ve promised the archivist I\'d come in and explain myself. It may take all day.'
      ],
      chat: [
        'The water tonight will be four centimetres higher than last week. Nobody else will notice. Now you will. Isn\'t that nice? A secret.',
        'I counted the stone lanterns today. There are forty-one. Last week there were forty-one. I just like to make sure.',
        'Granny Ume came up the hill and bought an omamori for "business prosperity". Then she haggled. At a shrine. I gave her a discount out of awe.'
      ]
    },

    invite: {
      accept: [
        'A festival? With me? ...I accept. Gladly. I shall try not to tell everyone what time things are going to happen.',
        'Yes. I\'d like that. I always watch from the hill. It will be strange to be down in it, with the noise. Good strange.'
      ],
      decline: [
        'I\'m sorry. The shrine is busiest on festival nights. Somebody has to keep the lanterns lit.',
        'I can\'t, this time. Someone asked first, and I keep my word. It\'s practically all I keep, apart from the shrine.'
      ]
    },
    // ---------------------------------------------------------------
    events: [
      // 1 ------------------------------------------------------------
      { id: 'mizuha_1', title: 'Twenty-One Fourteen', where: 'shrine', minAff: 10, stats: {}, after: null,
        script: [
          { bg: 'shrine', time: 'night' },
          { bgm: 'night' },
          { n: 'Mizuha is at the bottom of the steps, untying a small rowboat. A coil of new straw rope, thick as my arm, lies in the bow.' },
          { c: 'mizuha', e: 'happy', t: 'Ah, a courier. Exactly what I ordered. Can you row?' },
          { c: 'me', t: 'It\'s literally my job.' },
          { c: 'mizuha', e: 'neutral', t: 'Your job is an outboard motor. Rowing is an outboard motor with feelings. Get in, please.' },
          { n: 'The shimenawa, the sacred rope on the torii, has rotted through. She wants to replace it tonight, before the spring tide.' },
          { n: 'I row us out. The torii rises from the black water, red paint flaking, barnacles up its legs like stockings. The Minister watches from the top.' },
          { c: 'mizuha', e: 'neutral', t: 'The swell from the last ferry will reach us in... let me see... forty seconds. You may want to hold on in thirty-one.' },
          { n: 'She stands up in the boat, perfectly balanced, and begins knotting the new rope to the pillar.' },
          { c: 'mizuha', e: 'neutral', t: 'Hold on in nine seconds, please.' },
          { choice: [
            { t: 'Hold on.', aff: 3, then: [
              { sfx: 'splash' },
              { n: 'Nine seconds later the swell lifts the boat and sets it down. I am holding on. Mizuha is still knotting, swaying like a reed.' },
              { c: 'mizuha', e: 'happy', t: 'Well done. You\'d be surprised how many people want to discuss it first.' }
            ] },
            { t: '"How do you know it\'s nine seconds?"', aff: 0, then: [
              { sfx: 'splash' },
              { fx: 'shake' },
              { n: 'The swell arrives mid-question. I sit down very hard in two inches of seawater.' },
              { c: 'mizuha', e: 'happy', t: 'Like that. That\'s how I know.' }
            ] },
            { t: 'Stand up too, to show off your balance.', aff: -2, then: [
              { sfx: 'splash' },
              { fx: 'shake' },
              { n: 'The swell arrives. I do not keep my balance. I keep, instead, a very intimate relationship with the sea for several seconds.' },
              { c: 'mizuha', e: 'neutral', t: 'The sea appreciates enthusiasm. It just has a funny way of showing it. Here, take the oar.' }
            ] }
          ] },
          { n: 'She finishes the knot and tucks the white paper streamers into it. There are crumbs in the rope.' },
          { c: 'me', t: 'Is that... taiyaki?' },
          { c: 'mizuha', e: 'blush', t: 'An offering. Unintentional, but sincere. The kami are not fussy about crumbs. Please don\'t tell the Minister.' },
          { n: 'We row back. At the bottom step she checks a cracked wristwatch, then looks at the water.' },
          { c: 'mizuha', e: 'neutral', t: 'Twenty-one fourteen. Here it comes.' },
          { n: 'A long, slow swell climbs the steps and stops exactly at the edge of the stone where she set her geta. Not a centimetre further.' },
          { c: 'mizuha', e: 'happy', t: 'There. Now the rope is up, and the sea has said thank you. You may go home. You may come back, also.' },
          { c: 'mizuha', e: 'neutral', t: 'Last time you didn\'t, for the longest while. ...Hm. I keep saying that. Ignore me. The rope fumes.' }
        ] },

      // 2 ------------------------------------------------------------
      { id: 'mizuha_2', title: 'Overdue', where: 'rooftop', minAff: 22, stats: { smarts: 20, art: 20 }, after: 'mizuha_1',
        script: [
          { bg: 'rooftop', time: 'day' },
          { bgm: 'town' },
          { n: 'On the rooftop farm, between rows of tomatoes and someone\'s drying futons, Mizuha is bartering cucumbers with an old farmer.' },
          { c: 'mizuha', e: 'neutral', t: 'Eight cucumbers for three tomatoes. My cucumbers are blessed. Yours are merely tomatoes.' },
          { n: 'The farmer laughs and gives her four. She tucks them into a cloth bag alongside a fat library book: A Field Guide to the Seabirds of Kanto, 2031.' },
          { c: 'mizuha', e: 'happy', t: 'Courier! Good. You\'re a witness. I\'m going to return this book.' },
          { c: 'me', t: 'The overdue one?' },
          { c: 'mizuha', e: 'neutral', t: 'Eleven months. I borrowed it to understand the Minister. It turns out herons are simply like that. Eleven months to learn nothing.' },
          { c: 'mizuha', e: 'neutral', t: 'Also, you will trip on that green hose in four steps.' },
          { n: 'I look down to find the hose. I trip on the blue one instead.' },
          { c: 'mizuha', e: 'happy', t: 'Ah! That is new. I\'m wrong. How exciting. I\'m almost never wrong about hoses.' },
          { n: 'She helps me up, pleased with herself in a way that has nothing to do with being right.' },
          { c: 'mizuha', e: 'neutral', t: 'Will you walk me to the Floating Library? The archivist will be gentler with a witness. Or she will be harsher, and I\'ll have company.' },
          { n: 'We walk the bridges. She buys taiyaki on the way, as "courage", and eats it tail first, and buys another, as "more courage".' },
          { c: 'mizuha', e: 'neutral', t: 'People call me spooky, you know. The farmers. The taiyaki man. Children on the ferry point at my hair.' },
          { choice: [
            { t: '"Honestly, you seem pretty ordinary to me. Library fines, taiyaki, bartering cucumbers."', aff: 4, flag: 'mizuha_ordinary_seen', then: [
              { c: 'mizuha', e: 'surprised', t: '...Ordinary.' },
              { c: 'mizuha', e: 'love', t: 'Nobody has ever called me that. I may have it framed. I may have it carved over the shrine gate.' }
            ] },
            { t: '"You are a little spooky."', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'Mm. I\'m mostly just early. People mistake early for spooky. It\'s a small difference, but it\'s mine.' }
            ] },
            { t: '"Could you tell my fortune, then?"', aff: -2, then: [
              { c: 'mizuha', e: 'neutral', t: 'Your fortune is that you will carry this book the rest of the way, because I am suddenly tired.' }
            ] }
          ] },
          { n: 'At the library ferry\'s gangway she stops, takes a breath, and goes in alone. Nine minutes later she comes out, pale, with a receipt.' },
          { c: 'mizuha', e: 'happy', t: 'I have paid one month of eleven. We have reached an understanding. The understanding is that I am afraid of her.' }
        ] },

      // 3 ------------------------------------------------------------
      { id: 'mizuha_3', title: 'The Blue Tin', where: 'divepoint', minAff: 32, stats: { fitness: 27, smarts: 24, charm: 20 }, after: 'mizuha_2',
        script: [
          { bg: 'divepoint', time: 'day' },
          { bgm: 'tender' },
          { n: 'The Sunken Street. Clear green water, and below it a whole drowned shopping street: signs, awnings, a traffic light furred with weed.' },
          { n: 'Mizuha sits in the stern under her paper parasol, the only dry person for a kilometre.' },
          { c: 'mizuha', e: 'neutral', t: 'I\'d like to ask a favour. Under the third streetlamp there is an old stationer\'s shop. Two metres left of the door, a tin box. Blue.' },
          { c: 'me', t: 'How do you know that?' },
          { c: 'mizuha', e: 'neutral', t: 'My grandmother told me. She dropped it in 2049, running up the hill from the water. She described the shop every year until she died.' },
          { c: 'mizuha', e: 'sad', t: 'I have simply never had anyone to send down.' },
          { sfx: 'splash' },
          { n: 'I dive. The street is quiet and bright. The third streetlamp. The stationer\'s, its window full of drowned notebooks. Two metres left of the door.' },
          { n: 'A blue tin box, crusted with tiny white shells, exactly where she said. Not one metre. Two.' },
          { n: 'I bring it up. She takes it in both hands and doesn\'t open it for a long time.' },
          { n: 'Inside, dry in a wrapping of oilcloth, are a dozen wooden ema, the little plaques people write prayers on and hang at shrines.' },
          { c: 'mizuha', e: 'neutral', t: 'These hung at the lower shrine. Before. People\'s wishes. Grandmother saved the box and lost it in the same afternoon.' },
          { n: 'She turns them over one by one. Pass my exam. Let my son come home. Let the rain stop. The last one is in neat, strong handwriting.' },
          { n: '"Let Ayame finally say it to him. 2048."' },
          { c: 'mizuha', e: 'sad', t: 'Ayame was my grandmother. She wrote this the year before the water came.' },
          { c: 'mizuha', e: 'sad', t: 'She never said it. Whatever it was. She became the keeper, and she kept everyone\'s words but her own.' },
          { choice: [
            { t: '"Do you know who \'him\' was?"', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'No. She never told. That\'s rather the point of the plaque, I think. It was the one thing she didn\'t give away.' }
            ] },
            { t: '"She kept it, though. Even running from the flood."', aff: 4, flag: 'mizuha_ema', then: [
              { c: 'mizuha', e: 'surprised', t: '...She did. Didn\'t she. Out of everything. She grabbed the box of wishes.' },
              { c: 'mizuha', e: 'love', t: 'Thank you, courier. That\'s a kinder way to read it than mine. I\'ll borrow it. I\'ll return it on time.' }
            ] },
            { t: '"How did you REALLY know where the box was?"', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'I told you how. You simply don\'t like the answer. That\'s a different problem, and not mine.' }
            ] }
          ] },
          { n: 'She closes the tin and holds it in her lap all the way back, under the parasol, like something asleep.' },
          { stat: { fitness: 2 } }
        ] },

      // 4 ------------------------------------------------------------
      { id: 'mizuha_4', title: 'Clam Soup', where: 'weekday', minAff: 42, stats: { charm: 31, style: 27, art: 27 }, after: 'mizuha_3',
        script: [
          { bg: 'room', time: 'evening' },
          { bgm: 'tender' },
          { n: 'A rest day. I am lying on the floor of my cabin doing nothing, magnificently, when there\'s a knock.' },
          { sfx: 'door' },
          { c: 'mizuha', e: 'neutral', t: 'I brought soup. And a ladle. And a second ladle, in case the first one lost its nerve.' },
          { n: 'She kneels at my tiny table and serves clam miso into my two mismatched bowls. Then she looks around my cabin very carefully, as if taking notes.' },
          { c: 'mizuha', e: 'happy', t: 'So this is how you live. One cup. One plate. A plant you have nearly killed twice. A calendar on the wrong month.' },
          { c: 'mizuha', e: 'neutral', t: 'It\'s lovely. I mean it. It looks like someone is in the middle of something.' },
          { n: 'We eat. Outside, Radio Minamo drifts up from a neighbour\'s window, and somebody\'s wind chime answers it.' },
          { c: 'mizuha', e: 'neutral', t: 'My mother made this soup on rest days. She was keeper before me. She died when I was sixteen, in the spring.' },
          { c: 'mizuha', e: 'neutral', t: 'The next week was the Great Low Tide. And I went to work, because the keeper works that night. Every year. So I did.' },
          { c: 'mizuha', e: 'sad', t: 'Ten years. I have never once missed it. I have never once had a night off on that night.' },
          { choice: [
            { t: '"What work does the keeper do on the Low Tide?"', aff: 3, flag: 'mizuha_ledger_hint', then: [
              { c: 'mizuha', e: 'surprised', t: '...' },
              { c: 'mizuha', e: 'neutral', t: 'That\'s a secret worth at least one more bowl of soup. Not this one. A future one.' },
              { c: 'mizuha', e: 'happy', t: 'But I will tell you. I think I\'d like to. Which is a very strange feeling, and I\'m having it at your table.' }
            ] },
            { t: '"Stay a while. You don\'t have to be working right now."', aff: 3, then: [
              { c: 'mizuha', e: 'blush', t: 'Oh. No. I suppose I don\'t. How peculiar. Very well. I\'ll stay a while. Show me how you do nothing.' },
              { n: 'She lies on the floor beside me and stares at the ceiling with great concentration. It takes her a few minutes to get the hang of it.' }
            ] },
            { t: '"Sixteen is so young. That must have been awful."', aff: 1, then: [
              { c: 'mizuha', e: 'neutral', t: 'It was. It is. It\'s also ten years ago. I\'ve made my peace and then lost it and made it again. Like a bed.' }
            ] }
          ] },
          { n: 'When she leaves she takes the pot but forgets the second ladle. I find it the next morning, standing in my cup.' },
          { stress: -10 }
        ] },

      // 5 ------------------------------------------------------------
      { id: 'mizuha_5', title: 'The Tide Ledger', where: 'shrine', minAff: 52, stats: { smarts: 37, charm: 34, art: 34, style: 31 }, after: 'mizuha_4',
        script: [
          { bg: 'shrine', time: 'night' },
          { bgm: 'night' },
          { n: 'Mizuha takes me behind the main hall, to a small storehouse I have never noticed. She unlocks it with a key that has been worn smooth by hands.' },
          { n: 'Inside, on cedar shelves, are rows of plain bound books. Forty of them. Each spine has a single year brushed on it. 2050. 2051. 2052. All the way to 2089.' },
          { c: 'mizuha', e: 'neutral', t: 'You asked what the keeper does on the night of the Great Low Tide. This is what she does.' },
          { c: 'mizuha', e: 'neutral', t: '"Words spoken on the crossing are carried by the sea, and never forgotten." You\'ve heard it. Everyone has.' },
          { c: 'mizuha', e: 'neutral', t: 'The sea doesn\'t remember anything, courier. It\'s water. It took a whole city and it doesn\'t remember a single name in it.' },
          { c: 'mizuha', e: 'neutral', t: 'So somebody has to.' },
          { n: 'She opens 2061. The pages are full of small, careful brush writing.' },
          { n: 'Names, sometimes. Sometimes only "a fisherman" or "two students" or "a tall man in a red coat".' },
          { c: 'mizuha', e: 'neutral', t: 'The keeper sits on the roof of the old police box on the corner of the crossing. Nobody looks up. People never look up on the crossing.' },
          { c: 'mizuha', e: 'happy', t: 'And half of them climb the hill next morning to tell me anyway. People want to be written down. They just don\'t want to ask.' },
          { n: 'She reads to me, taking down one year after another.' },
          { n: '"2061. A fisherman, to his wife: \'I have always hated your cat. I love you anyway.\' Below, in another hand: The cat knows."' },
          { n: '"2074. Two old men, forty years together, to each other: \'Same again next year?\' Both: \'Same again.\'" The entry repeats, every year, until 2083.' },
          { n: '"2088. A woman from Upper Ginza, to a ferry cook: \'I would eat your terrible noodles every day.\' Note: She does. Married in May."' },
          { c: 'mizuha', e: 'neutral', t: 'Grandmother started it. Then my mother. Then me. Four thousand, one hundred and six confessions. Every one of them kept.' },
          { choice: [
            { t: '"Who writes yours down?"', aff: 5, flag: 'mizuha_asked_hers', then: [
              { c: 'mizuha', e: 'surprised', t: '...' },
              { n: 'For the first time since I have known her, Mizuha has no answer ready. The bell on her wrist rings once, by itself.' },
              { c: 'mizuha', e: 'sad', t: 'Nobody. There isn\'t one. The keeper sits on the police box. She doesn\'t go down onto the stripes.' },
              { c: 'mizuha', e: 'sad', t: 'Four thousand, one hundred and six. None of them mine. I had never thought of it as a number with a hole in it until just now.' }
            ] },
            { t: '"That\'s a little creepy, honestly."', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'Yes! A little. All love is slightly creepy when you write it down. That\'s why most people don\'t.' }
            ] },
            { t: '"That\'s beautiful."', aff: 2, then: [
              { c: 'mizuha', e: 'neutral', t: 'It is. And it is a great deal of ink. Both things can be true.' }
            ] },
            { t: '"So the legend\'s just a trick."', aff: -3, then: [
              { c: 'mizuha', e: 'angry', t: 'No. The legend is a promise. Somebody has kept it for forty years, on a cold roof, with bad knees.' },
              { c: 'mizuha', e: 'neutral', t: 'A trick is something that isn\'t true. This is true because we made it so. Mind the difference.' }
            ] }
          ] },
          { n: 'She puts the books back one by one, each exactly where it was, the way you would tuck in sleeping children.' },
          { c: 'mizuha', e: 'neutral', t: 'You\'re the first person I have shown. Please don\'t tell the taiyaki man. He\'d want to be in it.' }
        ] },

      // 6 ------------------------------------------------------------
      { id: 'mizuha_6', title: 'Last Time', where: 'shrine', minAff: 62, stats: { smarts: 41, fitness: 37, art: 41, style: 37 }, after: 'mizuha_5',
        script: [
          { bg: 'shrine', time: 'night' },
          { bgm: 'sad' },
          { n: 'The storehouse door is open. Mizuha is sitting on its step with the newest ledger, 2089, open on her knees. She does not look up when I come.' },
          { c: 'mizuha', e: 'neutral', t: 'Come here. I want you to see something. And then I want you not to say anything clever about it.' },
          { n: '2089 is only half used. The last entries are from last year\'s tide. After them, the pages are blank.' },
          { n: 'Except one. Near the back, alone, on a page by itself, in Mizuha\'s own handwriting.' },
          { n: '"{name}, a courier. On the crossing, {he} said..." The rest is gone. The ink has run, as if the page was once very wet, and dried.' },
          { c: 'mizuha', e: 'sad', t: 'That\'s my hand. My brush. My ink. And I don\'t remember writing it.' },
          { c: 'mizuha', e: 'sad', t: 'There is no date. This year\'s tide hasn\'t come yet. And it was not here in spring. I would have seen it. I read these books like other people check the weather.' },
          { c: 'mizuha', e: 'neutral', t: 'I have been saying "last time" to you since the night we met, and I don\'t know why. I have never said it to anyone else.' },
          { c: 'mizuha', e: 'neutral', t: 'I don\'t want an explanation. I don\'t think there is one. I think it is simply the sort of thing the sea does, when it is in a mood.' },
          { choice: [
            { t: '"It doesn\'t matter what last time said. I\'m here this time."', aff: 5, flag: 'mizuha_this_time', then: [
              { c: 'mizuha', e: 'surprised', t: '...' },
              { c: 'mizuha', e: 'love', t: 'This time. Yes. That\'s the only page I can actually write on, isn\'t it.' },
              { n: 'She closes the book gently, as if putting someone to bed.' }
            ] },
            { t: '"Maybe I\'ve been here before."', aff: 2, then: [
              { c: 'mizuha', e: 'neutral', t: 'Maybe. Maybe everyone has. Maybe that\'s why the crossing feels so familiar to people who never saw it dry.' }
            ] },
            { t: '"It\'s probably some other {guy} with my name."', aff: 1, then: [
              { c: 'mizuha', e: 'happy', t: 'Ha. Yes. Some other courier. With your name. On a blank page. In my handwriting. Of course.' },
              { c: 'mizuha', e: 'neutral', t: '...Thank you. That was the clever thing I asked you not to say, but it helped anyway.' }
            ] }
          ] },
          { bgm: 'tender' },
          { n: 'The Minister lands on the storehouse roof, folds himself up, and stares at us both with total disapproval.' },
          { c: 'mizuha', e: 'happy', t: 'He thinks we\'re being dramatic. He\'s right. Would you like tea? Three sugars. I definitely know that one.' }
        ] },

      // 7 ------------------------------------------------------------
      { id: 'mizuha_7', title: 'Ordinary Things', where: 'date', minAff: 70, stats: { style: 44, charm: 44, fitness: 41 }, after: 'mizuha_6',
        script: [
          { bg: 'market', time: 'evening' },
          { bgm: 'date' },
          { n: 'After our date, Mizuha doesn\'t want to go back up the hill yet. We sit on a moored barge at the edge of the ferry-market, eating grilled corn.' },
          { c: 'mizuha', e: 'neutral', t: 'I have a confession. A small one. Not ledger-sized.' },
          { c: 'mizuha', e: 'blush', t: 'That was the first date I have ever been on. In my life. I\'m twenty-six. I\'ve been reading about them in library books.' },
          { c: 'mizuha', e: 'happy', t: 'The books were wrong about almost everything. Nobody spilled anything on anybody. Nobody\'s father appeared.' },
          { c: 'mizuha', e: 'love', t: 'I was very bad at it. And it was wonderful. I\'ve never been bad at anything with someone before. I\'ve only ever been alone and good.' },
          { n: 'She takes a paper napkin and a pencil stub out of her sleeve and writes on it in small, careful characters.' },
          { c: 'mizuha', e: 'neutral', t: 'A list. Ordinary things I have never done. One: ride a train. Two: eat taiyaki without counting.' },
          { c: 'mizuha', e: 'neutral', t: 'Three: sleep past sunrise. Four: get caught in the rain without knowing it was coming. I always know. It\'s exhausting.' },
          { c: 'mizuha', e: 'neutral', t: 'You may add one. Only one. Choose well, courier. This napkin is my whole future.' },
          { choice: [
            { t: '"Stand on the crossing at the Great Low Tide."', aff: 5, flag: 'mizuha_list', then: [
              { c: 'mizuha', e: 'surprised', t: '...' },
              { n: 'She holds the pencil over the napkin for a long time. Then she writes it, number five, and underlines it twice.' },
              { c: 'mizuha', e: 'love', t: 'You\'re a very dangerous person to give a pencil to. I hope you know that.' }
            ] },
            { t: '"Lose to me at the arcade."', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'Accepted. Although I suspect I shall win, and then I\'ll have to add "lose gracefully" myself.' }
            ] },
            { t: '"Go one whole day without saying anything mysterious."', aff: -1, then: [
              { c: 'mizuha', e: 'neutral', t: 'I see. I\'ll write it down. I\'ll write it very small.' }
            ] }
          ] },
          { n: 'She folds the napkin into quarters and puts it inside her haori, against her heart, next to her library card.' },
          { c: 'mizuha', e: 'happy', t: 'Walk me to the bottom of the hill? Not the top. The bottom. Then I\'ll know I chose to climb the rest.' }
        ] },

      // 8 ------------------------------------------------------------
      { id: 'mizuha_8', title: 'The Keeper Does Not Cross', where: 'shrine', minAff: 78, stats: { smarts: 49, fitness: 49, style: 49, art: 49, charm: 49 }, after: 'mizuha_7',
        script: [
          { bg: 'shrine', time: 'night' },
          { bgm: 'night' },
          { n: 'A cold wind is coming off the bay. Mizuha sits at the very top of the steps, wrapped in a blanket, looking out at the sea where the crossing sleeps.' },
          { c: 'mizuha', e: 'neutral', t: 'I can feel it, you know. The Low Tide. It\'s like a held breath, a long way off. The whole bay is already leaning toward it.' },
          { c: 'mizuha', e: 'neutral', t: 'There is a rule. Nobody wrote it. Grandmother never said it aloud. The keeper does not go down onto the stripes.' },
          { c: 'mizuha', e: 'sad', t: 'Because if the keeper speaks on the crossing... who writes it down? You can\'t listen and talk at the same time. Not properly.' },
          { c: 'mizuha', e: 'sad', t: 'Grandmother sat on that police box for nineteen years, while her wish sat in a tin at the bottom of the sea. Mother sat there for ten. Then me.' },
          { if: 'mizuha_ema', then: [
            { c: 'mizuha', e: 'sad', t: '"Let Ayame finally say it to him." She never did. She kept the box. She kept the roof. She never once climbed down.' }
          ] },
          { c: 'mizuha', e: 'neutral', t: 'This year, I should like to stand on it. Just once. On the white stripes, with the water gone, like a person.' },
          { c: 'mizuha', e: 'neutral', t: 'But somebody has to keep the book.' },
          { choice: [
            { t: '"Then I\'ll keep it. I\'ll sit on the police box and write. You go down."', aff: 5, flag: 'mizuha_he_writes', then: [
              { c: 'mizuha', e: 'surprised', t: 'You? Your handwriting is a disgrace. I\'ve seen your delivery slips.' },
              { c: 'mizuha', e: 'love', t: '...Yes. Yes, all right. I\'ll teach you the brush. Forty years of ink, and the first {man}\'s hand in it is a courier\'s. Grandmother would laugh.' }
            ] },
            { t: '"Break the rule. Let the sea carry it, just this once."', aff: 3, then: [
              { c: 'mizuha', e: 'neutral', t: 'The sea forgets everything. You know that. I told you.' },
              { c: 'mizuha', e: 'blush', t: '...But I suppose someone else might remember. If they were standing close enough.' }
            ] },
            { t: '"Rules are rules. The ledger matters more."', aff: -3, then: [
              { c: 'mizuha', e: 'sad', t: 'Yes. That\'s what I\'ve told myself for ten years. I hoped it would sound worse out loud. It does.' }
            ] }
          ] },
          { flag: 'mizuha_crossing_promise' },
          { n: 'She opens the blanket and, without a word, makes room for me inside it. The bell on her wrist is perfectly quiet.' },
          { c: 'mizuha', e: 'love', t: 'Meet me there. At the edge, by the police box. I shall be the one in white, trying not to tell everyone what time it is.' }
        ] },

      // 9 ------------------------------------------------------------
      { id: 'mizuha_9', title: 'The Bell Comes Up', where: 'divepoint', minAff: 84, stats: { smarts: 54, fitness: 54, style: 54, art: 54, charm: 54 }, after: 'mizuha_8',
        script: [
          { bg: 'divepoint', time: 'evening' },
          { bgm: 'tender' },
          { n: 'Mizuha is waiting in the dive boat at sunset. No parasol today. She is gripping the gunwale with both hands.' },
          { c: 'mizuha', e: 'neutral', t: 'It\'s time. I don\'t know how I know. I woke up this morning and the word "time" was sitting on my chest like a cat.' },
          { c: 'mizuha', e: 'neutral', t: 'The shrine\'s great bell went into the water in the first flood. In the typhoon of 2060 it rolled down here. My mother searched for it for years.' },
          { c: 'mizuha', e: 'sad', t: 'It never came up for her. It never came up for me. I think it was waiting for someone who would carry it up the hill on foot.' },
          { c: 'mizuha', e: 'neutral', t: 'Under the traffic light. The one that still has a green lamp. Please.' },
          { sfx: 'splash' },
          { n: 'I dive. The light is gold and slanting. The drowned traffic light stands in its garden of weed, its green lamp cloudy but whole.' },
          { n: 'Beneath it, half buried in silt, a dark curve of bronze. I brush the silt away and the bell looks back at me, green and patient.' },
          { n: 'It takes three dives and a rope from the boat. When it finally breaks the surface, Mizuha makes a sound I have never heard from her.' },
          { sfx: 'chime' },
          { fx: 'sparkle' },
          { n: 'The bell on her wrist is ringing on its own, fast and bright, like something answering.' },
          { item: 'r_bell' },
          { flag: 'mizuha_bell' },
          { c: 'mizuha', e: 'surprised', t: 'Oh. Oh, there you are. There you are.' },
          { n: 'She puts both hands flat on the wet bronze. Then she reaches out and pushes my soaked hair back from my eyes.' },
          { c: 'mizuha', e: 'love', t: 'Last time, it never came up. I\'m sure of that. I don\'t know how, but I am.' },
          { choice: [
            { t: '"This time isn\'t last time."', aff: 4, then: [
              { c: 'mizuha', e: 'love', t: 'No. It isn\'t. It is better in every way that can be measured, and several that can\'t.' }
            ] },
            { t: '"It\'s heavy. Help me with the rope?"', aff: 2, then: [
              { c: 'mizuha', e: 'happy', t: 'Ha! Yes. Sorry. I\'m having a moment, and you\'re holding up a bronze bell. Priorities.' }
            ] }
          ] },
          { c: 'mizuha', e: 'love', t: 'We\'ll ring it at the Great Low Tide. Before anything else is said. So the sea knows to listen, for once.' },
          { c: 'mizuha', e: 'blush', t: '...You\'ll have to carry it up the hill, of course. On foot. I\'ll bring taiyaki for the rests.' }
        ] }
    ],
    // ---------------------------------------------------------------
    fest: {
      lantern: [
        { bg: 'lantern', time: 'night' },
        { bgm: 'festival' },
        { n: 'The canals are rivers of paper light. Mizuha walks the bridges beside me with a lantern in both hands, as if carrying a sleeping bird.' },
        { c: 'mizuha', e: 'happy', t: 'I always watch this from the hill. From up there it looks like the city is slowly spilling something lovely.' },
        { c: 'mizuha', e: 'neutral', t: 'Down here it\'s much louder. And someone has trodden on my hakama twice. I am having a marvellous time.' },
        { n: 'Everyone around us is writing wishes on their lanterns. Hers is blank.' },
        { choice: [
          { t: '"You didn\'t write anything."', aff: 2, then: [
            { c: 'mizuha', e: 'neutral', t: 'This one is for the words nobody wrote down. Before the ledger. Before the water. There were so many.' },
            { c: 'mizuha', e: 'sad', t: 'Someone ought to send them a light. They\'ve been in the dark for a very long time.' }
          ] },
          { t: '"Want me to write one for you?"', aff: 1, then: [
            { c: 'mizuha', e: 'happy', t: 'Kind. But no. Your handwriting would frighten the fish.' }
          ] },
          { t: 'Write yours and say nothing.', aff: 1, then: [
            { c: 'mizuha', e: 'neutral', t: 'You hid it with your elbow. Good. Wishes are shy. They don\'t like an audience.' }
          ] }
        ] },
        { n: 'We crouch at the edge of the canal and let them go. Her blank lantern drifts out ahead of all the others.' },
        { c: 'mizuha', e: 'neutral', t: 'The third firework will be green.' },
        { sfx: 'chime' },
        { fx: 'flash' },
        { n: 'The first is gold. The second is red. The third opens over the water, enormous and green.' },
        { c: 'mizuha', e: 'happy', t: 'I read the programme. It was pinned to the bridge. You looked so impressed that I decided not to tell you.' },
        { c: 'mizuha', e: 'blush', t: '...I just told you. Ah. I\'m becoming honest. This is your fault, courier.' }
      ],

      race: [
        { bg: 'market', time: 'evening' },
        { bgm: 'festival' },
        { n: 'Canal Cup day. The rooftops along the course are packed. Mizuha has a paper bag of taiyaki and a seat on an upturned fish crate.' },
        { c: 'mizuha', e: 'neutral', t: 'People keep asking me who will win. They think the keeper knows. The keeper has decided not to know.' },
        { c: 'mizuha', e: 'happy', t: 'It is no fun if I am right about everything. Let\'s bet. Loser buys taiyaki. I pick that one. The orange one with the rust.' },
        { n: 'Her pick is a squat fishing hull with GRANNY\'S REVENGE painted on the side, crewed by two old men in matching towels.' },
        { choice: [
          { t: 'Bet on the sleek Kurogane boat.', aff: 0, then: [
            { c: 'mizuha', e: 'neutral', t: 'Sensible. Shiny. You\'d make an excellent accountant. I mean that as an insult with love in it.' }
          ] },
          { t: 'Bet on the purple hydrofoil with the dragonfly on the bow.', aff: 1, then: [
            { c: 'mizuha', e: 'happy', t: 'Oh, good taste. That one is held together by somebody\'s whole heart. You can hear it in the engine.' }
          ] },
          { t: 'Bet on Granny\'s Revenge too.', aff: 2, then: [
            { c: 'mizuha', e: 'surprised', t: 'Then we can\'t lose, and can\'t win. How terribly romantic. Who buys the taiyaki?' },
            { c: 'mizuha', e: 'happy', t: 'Both of us. Obviously. That\'s twice the taiyaki.' }
          ] }
        ] },
        { bgm: 'tension' },
        { sfx: 'splash' },
        { fx: 'shake' },
        { n: 'The flare drops. Twelve boats roar off the line. Granny\'s Revenge does not so much lift onto its foils as consider it, briefly, and decline.' },
        { c: 'mizuha', e: 'happy', t: 'Look at them go! Well. Look at them. Go is generous.' },
        { n: 'At the Dogenzaka bend three boats clip the shallows and spin out. Granny\'s Revenge, too slow to be in danger, chugs past all of them.' },
        { bgm: 'festival' },
        { fx: 'flash' },
        { n: 'It comes ninth. The two old men stand up in their boat and bow to the crowd as if they had won the war.' },
        { c: 'mizuha', e: 'love', t: 'Ninth! I was wrong! Gloriously wrong! I haven\'t been this wrong in years. Thank you, courier. What a day.' }
      ],

      christmas: [
        { bg: 'ginza', time: 'night' },
        { bgm: 'festival' },
        { n: 'Upper Ginza at Christmas. Mizuha stands before the forty-metre glass tree in her white haori. Shoppers in furs part around her like water round a stone.' },
        { c: 'mizuha', e: 'neutral', t: 'The kami don\'t mind me coming. They are very relaxed about competition. They\'ve seen worse. They\'ve seen bowling.' },
        { c: 'mizuha', e: 'happy', t: 'It\'s a shimenawa, really, isn\'t it. A great rope of light around a tree. For people who have forgotten what a shimenawa is.' },
        { n: 'At the foot of the terrace she stops dead in front of an escalator.' },
        { c: 'mizuha', e: 'surprised', t: 'Courier. The stairs are moving. Nobody is alarmed. Why is nobody alarmed.' },
        { choice: [
          { t: 'Take her hand and step on together.', aff: 3, then: [
            { n: 'She grips my hand with surprising strength and steps on as if boarding a boat in a swell. Then her face changes.' },
            { c: 'mizuha', e: 'love', t: 'Oh. Oh, this is wonderful. We\'re being carried. Is this what trains are like? Again. We\'re going again.' },
            { n: 'We ride it up and down four times. A security guard watches, decides it is Christmas, and looks away.' }
          ] },
          { t: '"It\'s just an escalator."', aff: 0, then: [
            { c: 'mizuha', e: 'neutral', t: 'And the sea is just water. I\'ve heard this argument before. I\'m going on it anyway. Alone, if necessary.' }
          ] }
        ] },
        { n: 'Later, on a bench overlooking the dark canals below the seawall, she gives me a folded sheet of rice paper.' },
        { n: 'It is a tide table for next year, every day, written by hand. One day near the end of March is circled in red.' },
        { c: 'mizuha', e: 'blush', t: 'Merry Christmas. It\'s accurate to the minute. The circled day is... just a day. A day with good water. No reason.' }
      ],

      newyear: [
        { bg: 'shrine', time: 'night' },
        { bgm: 'festival' },
        { n: 'New Year at the Sunken Shrine. Boats are packed around the torii three deep, and the steps are a river of people in coats carrying lanterns.' },
        { n: 'Mizuha is everywhere at once: selling omamori, ladling amazake, directing a ferry captain, scolding the Minister off the offering box.' },
        { c: 'mizuha', e: 'surprised', t: 'Courier! Thank the kami. You have hands. I need hands. I need about six more hands.' },
        { choice: [
          { t: 'Take over the amazake.', aff: 2, stat: { charm: 1 }, then: [
            { n: 'For two hours I ladle hot sweet amazake into paper cups for half the city. Granny Ume takes three and tips me in umeboshi.' }
          ] },
          { t: 'Guard the offering box from the Minister.', aff: 3, then: [
            { n: 'The Minister and I stare at each other for two hours. Neither of us blinks. Mizuha says it is the most useful thing anyone has ever done for her.' }
          ] },
          { t: 'Sell omamori.', aff: 1, stat: { smarts: 1 }, then: [
            { n: 'I sell sixty omamori, including four love charms to Daigo, who says they are "for research".' }
          ] }
        ] },
        { n: 'At midnight the crowd goes quiet. Mizuha climbs to the bell rope in front of the hall.' },
        { if: 'mizuha_bell', then: [
          { sfx: 'chime' },
          { n: 'The great bell, the one we raised from the sea, gives a deep green note that goes out over the water and all the way to Upper Ginza.' },
          { n: 'For a moment every boat on the bay is silent. Someone starts to cry, and then someone else laughs, and the new year begins.' }
        ], else: [
          { sfx: 'chime' },
          { n: 'The small bell rings out over the water, thin and bright. The boats answer with their horns, one after another, all across the bay.' }
        ] },
        { n: 'At three in the morning the crowds are gone. Mizuha sits on the steps beside me with her sleeves tied back and amazake on her cheek.' },
        { c: 'mizuha', e: 'love', t: 'Happy New Year. That\'s the first time I\'ve said it to someone who wasn\'t buying something.' }
      ],

      valentine: [
        { bg: 'room', time: 'evening' },
        { bgm: 'tender' },
        { sfx: 'door' },
        { n: 'A knock. Mizuha is on my rooftop holding a black lacquer box with a faded gold wave pattern on the lid.' },
        { c: 'mizuha', e: 'neutral', t: 'This box has carried offerings since eighteen ninety. The kami has been informed that tonight it is carrying something else. He was very gracious.' },
        { n: 'Inside are six chocolates, each one shaped, with obvious great effort, like a fish. Or possibly a bird. They have a disapproving look.' },
        { c: 'mizuha', e: 'blush', t: 'They were meant to be taiyaki. They came out looking like the Minister. I\'ve decided this is meaningful.' },
        { choice: [
          { t: 'Eat one, head first.', aff: 2, then: [
            { c: 'mizuha', e: 'surprised', t: 'Head first! You beast. You\'ve beheaded the Minister. ...I\'ve never been so happy.' }
          ] },
          { t: 'Eat one, tail first.', aff: 3, then: [
            { c: 'mizuha', e: 'love', t: 'Tail first. Of course. Impatient for joy. I knew it. I wrote it down, you know. Weeks ago.' }
          ] },
          { t: '"Is this obligation chocolate?"', aff: -1, then: [
            { c: 'mizuha', e: 'neutral', t: 'I am a shrine keeper. Everything I do is obligation. This is the first thing in ten years that isn\'t. Do try to keep up.' }
          ] }
        ] },
        { c: 'mizuha', e: 'blush', t: 'I shan\'t stay. I only wanted to watch you open it. I\'ve seen four thousand people say things. I\'ve never seen anyone open something I made.' }
      ]
    },

    // ---------------------------------------------------------------
    ripple: [
      { c: 'mizuha', e: 'sad', t: 'The tide has come in nineteen times since you last climbed the hill.' },
      { c: 'mizuha', e: 'neutral', t: 'I always count. I just hadn\'t noticed I was counting for you, as well. It was a surprise. I don\'t care for surprises.' },
      { c: 'mizuha', e: 'sad', t: 'I am used to things that go out and come back. It\'s my whole profession. I had simply assumed you were one of them.' },
      { choice: [
        { t: '"I\'m sorry. I\'m back. I\'ll keep coming back."', aff: 2, then: [
          { c: 'mizuha', e: 'neutral', t: '...Good. Then I shan\'t write this down. Some things are better left to the sea.' }
        ] },
        { t: '"You knew I\'d come back. You know everything."', aff: -2, then: [
          { c: 'mizuha', e: 'angry', t: 'I know when the water comes. I do not know when people do. That is rather the whole trouble with people.' }
        ] }
      ] },
      { c: 'mizuha', e: 'neutral', t: 'Come up the hill sometime. I\'ll tell you where to stand. You used to like that.' }
    ],

    rumor: 'The shrine keeper told the taiyaki man that a certain courier forgets people the way the sea is supposed to.',

    // ---------------------------------------------------------------
    confess: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'night' },
      { n: 'The sea has gone out. Shibuya crossing lies bare under the moon, its white stripes shining with puddles, and people walk it in quiet ones and twos.' },
      { n: 'On the corner stands the old police box, its roof just clear of the wet.' },
      { n: 'Mizuha sits on top of it in white, with a lantern, a brush, and a new ledger marked 2090.' },
      { c: 'mizuha', e: 'neutral', t: 'You came. It is twenty-three forty-one. The water will be gone for one hour and nine minutes.' },
      { c: 'mizuha', e: 'happy', t: 'Shh. Sit. Listen. I\'m working. You\'re about to learn my job.' },
      { n: 'Below us a young woman tells a ferry pilot she has kept his lighter for three years. Mizuha writes it down without looking at the page.' },
      { n: 'Then a voice I know drifts up from a puddle-covered stripe. "Chikuwa. You\'re my best friend. Don\'t tell {name}." An otter chirps.' },
      { c: 'mizuha', e: 'happy', t: '"Daigo Kawauso, to an otter." There. Kept forever. He\'ll be mortified. Not by me, I\'m a professional. By you, I imagine.' },
      { n: 'She finishes the line, and then she sets the brush down very carefully, and looks at the stripes, and does not move.' },
      { c: 'mizuha', e: 'sad', t: 'Forty years, and no keeper has ever climbed down from this roof. Grandmother. Mother. Me.' },
      { if: 'mizuha_he_writes', then: [
        { n: 'She holds out the brush and the ledger to me, both hands, the way you hand someone something sacred or very hot.' },
        { c: 'mizuha', e: 'neutral', t: 'Brush upright. Don\'t press. Write what you hear, not what you think you hear. Your handwriting will be dreadful. That\'s permitted tonight.' },
        { n: 'I take her place on the roof. She climbs down the old lamp bracket like she has rehearsed it, which I suspect she has.' },
        { c: 'mizuha', e: 'happy', t: 'Well? Come down too. The keeper has to be close enough to hear. That is the rule. I have just made it.' },
        { n: 'I climb down after her with the ledger under my arm and the brush behind my ear.' }
      ], else: [
        { if: 'mizuha_crossing_promise', then: [
          { n: 'She lays the ledger open on the roof beside the lantern, the brush across it.' },
          { c: 'mizuha', e: 'neutral', t: 'Let the sea carry this one. Just this one. It can manage, for an hour. I\'ve been doing its job for long enough.' }
        ], else: [
          { c: 'mizuha', e: 'sad', t: 'I don\'t know if I can. I have sat here so long. My knees have the shape of this roof.' },
          { n: 'I hold my hand up to her. She looks at it for a long moment. Then she takes it.' }
        ] },
        { n: 'She climbs down, and I climb down with her.' }
      ] },
      { n: 'She stands at the edge of the first white stripe, barefoot, the hem of her hakama in her fist. Then she steps onto it.' },
      { c: 'mizuha', e: 'surprised', t: 'It\'s cold. It\'s so cold. Four thousand one hundred and six people, and not one of them mentioned that it\'s cold.' },
      { c: 'mizuha', e: 'happy', t: 'How wonderful. I shall put it in a footnote.' },
      { if: 'mizuha_bell', then: [
        { n: 'The great bell hangs from the police box\'s old lamp bracket, where we hung it this afternoon. She reaches up and pulls the rope once.' },
        { sfx: 'chime' },
        { n: 'A single deep, green note rolls out across the crossing. Everyone on the stripes falls quiet and turns toward it, as if the sea itself had cleared its throat.' }
      ] },
      { if: 'mizuha_list', then: [
        { n: 'She takes a soft, much-folded napkin from inside her haori. Number five, underlined twice: Stand on the crossing at the Great Low Tide.' },
        { c: 'mizuha', e: 'love', t: 'Done. I\'m going to cross it off later. Not now. Right now I want it to be still happening.' }
      ] },
      { if: 'mizuha_ema', then: [
        { c: 'mizuha', e: 'sad', t: '"Let Ayame finally say it to him." That waited forty years in a tin at the bottom of the sea. She never got to stand here.' },
        { c: 'mizuha', e: 'love', t: 'So I am going to say mine, and I am going to say it for her, too. She won\'t mind sharing. She was a keeper.' }
      ] },
      { if: 'mizuha_this_time', then: [
        { c: 'mizuha', e: 'neutral', t: 'I looked at the faded page again last night. The one with your name. It\'s readable now.' },
        { c: 'me', t: 'What does it say?' },
        { c: 'mizuha', e: 'blush', t: 'I didn\'t read it. I closed the book. I wanted to hear it here, from you, this time. Not from last time.' }
      ] },
      { bgm: 'tender' },
      { c: 'mizuha', e: 'neutral', t: 'I have written down four thousand, one hundred and six confessions. I know every way there is to say it.' },
      { c: 'mizuha', e: 'happy', t: 'Shouted. Whispered. Drunk. In poetry. In sign language. Once, very badly, in semaphore. He dropped a flag. She said yes anyway.' },
      { c: 'mizuha', e: 'sad', t: 'None of them fit me. I\'ve tried them all on, at night, on the roof. They\'re all somebody else\'s. I\'ll have to make my own. I\'m new at it.' },
      { if: 'mizuha_asked_hers', then: [
        { c: 'mizuha', e: 'neutral', t: 'You asked me once who writes mine down. Nobody, I said. A number with a hole in it. Tonight I should like to fill it.' }
      ] },
      { if: 'mizuha_ordinary_seen', then: [
        { c: 'mizuha', e: 'happy', t: 'You called me ordinary once, on a rooftop, tangled in a hose. I did have it framed. It hangs next to the shrine licence.' }
      ] },
      { bgm: 'ending' },
      { c: 'mizuha', e: 'love', t: '{name}.' },
      { c: 'mizuha', e: 'love', t: 'I love you. I have loved you this time. I think I loved you last time. And if there is a next time, I should like to be warned.' },
      { c: 'mizuha', e: 'love', t: 'You found my grandmother\'s wishes, and my bell, and my hole in the number. You let me be wrong. You let me be ordinary.' },
      { c: 'mizuha', e: 'blush', t: 'I don\'t know what the sea will do with this. For once in my life, I don\'t know. Please answer me before I start predicting it.' },
      { choice: [
        { t: '"I love you too. This time, and every time."', aff: 3, then: [
          { c: 'mizuha', e: 'love', t: '...Every time. That\'s greedy. That\'s very greedy. Yes. Yes, please.' }
        ] },
        { t: '"Write it down. I want it kept."', aff: 3, then: [
          { c: 'mizuha', e: 'happy', t: 'Ha! You\'d make me work on my own confession. Yes. I\'ll write it down. In the biggest characters the ledger has ever seen.' },
          { c: 'mizuha', e: 'love', t: '...After you say it back. Go on. I\'m listening. It\'s my job.' },
          { c: 'me', t: 'I love you, Mizuha.' }
        ] }
      ] },
      { sfx: 'heart' },
      { fx: 'pinkflash' },
      { if: 'mizuha_he_writes', then: [
        { n: 'Later, back on the police box roof, I write it in the ledger in my disgraceful handwriting: 2090. Shiranami Mizuha, keeper, on the crossing, to {name}.' },
        { n: 'I write all of it. Underneath, smaller, the word every entry ends with, the one she taught me: Heard.' }
      ], else: [
        { n: 'Later she climbs back up to the ledger and turns to a fresh page. 2090. Shiranami Mizuha, keeper, on the crossing at last.' },
        { n: 'She writes all of it. Underneath, in a hand that shakes very slightly, the word every entry ends with: Heard.' }
      ] },
      { n: 'Out past the crossing, a thin silver line begins to slide back over the stripes.' },
      { c: 'me', t: 'When\'s the water coming back?' },
      { c: 'mizuha', e: 'love', t: 'I don\'t know. I really don\'t. I stopped counting the moment I stepped down.' },
      { c: 'mizuha', e: 'love', t: 'Isn\'t it marvellous?' },
      { sfx: 'chime' },
      { n: 'The first of the sea reaches our feet, very cold. She kisses me anyway, and neither of us moves.' },
      { n: 'The bell on her wrist rings once, quietly, as if it is keeping count.' }
    ],

    friendEnd: [
      { bg: 'crossing', time: 'night' },
      { bgm: 'ending' },
      { n: 'Mizuha is on the roof of the old police box at the corner of the crossing, writing by lantern light. I climb up and sit beside her.' },
      { c: 'mizuha', e: 'happy', t: 'Courier. Mind the ledger. And the lantern. And my knees, they\'ve been up here since nine.' },
      { n: 'Below us, people say things to each other on the white stripes. She writes them down, one after another, in small steady characters.' },
      { c: 'mizuha', e: 'neutral', t: 'You came to sit with the keeper instead of standing on the stripes with someone. That\'s rare. It\'s kind. It\'s also a little sad, for you.' },
      { c: 'mizuha', e: 'sad', t: 'I\'m very fond of you, you know. Fond is a good word. It\'s a warm word with the door left open. It just isn\'t the other one.' },
      { n: 'She writes a line and turns the ledger so I can read it. "A courier sat beside the keeper and said nothing, and it was the kindest thing anyone said all night."' },
      { c: 'mizuha', e: 'neutral', t: 'You\'ll come back, I think. People do. Things that go out come back. It\'s the one thing I\'m certain of.' },
      { c: 'mizuha', e: 'happy', t: 'Next time, perhaps, come up the hill a little sooner. I\'ll tell you where to stand.' }
    ],

    endingTitle: 'The Keeper\'s Own Page'
  };
})();
