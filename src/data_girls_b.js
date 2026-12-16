// MINAMO HEARTBEAT - character data, writer B: Reika Kurogane and Mio Amane.
// Plain data. Creates nothing but entries on window.GAME_DATA.girls.
(function () {
  window.GAME_DATA = window.GAME_DATA || { girls: {} };
  GAME_DATA.girls = GAME_DATA.girls || {};

  // =====================================================================
  //  REIKA KUROGANE
  // =====================================================================
  GAME_DATA.girls.reika = {
    id: "reika", name: "Reika", full: "Reika Kurogane", age: 22, birthday: [11, 3],
    color: "#a8283f",
    role: "Kurogane Heiress",
    blurb: "Heiress of the company that built the seawall. Looks down on the canals. Keeps looking.",
    profile: [
      "Only daughter of the Kurogane Corporation, which built the seawall and every terrace of Upper Ginza.",
      "Has owned eleven parasols and has never once been rained on. Her staff see to that.",
      "Has never eaten takoyaki from a boat. Calls this 'a strategic gap'.",
      "Listens to Radio Minamo under her duvet at night. Will deny this under oath."
    ],
    stat: "style",
    weekday: "ginza",
    haunts: { ginza: 0.65, market: 0.4, dock: 0.25, arcade: 0.15 },

    meet: [
      { n: "A shadow falls across your path: a lace parasol, a burgundy jacket, and two golden drill curls that look structurally engineered." },
      { c: "reika", e: "neutral", t: "You. The one in the otter jacket. Stop." },
      { c: "me", t: "...Me?" },
      { c: "reika", e: "angry", t: "Do you see any other otters? You are a courier for that little boat company. Kawauso Something." },
      { c: "reika", e: "neutral", t: "I have a commission. You will go down to the canals and procure one portion of the... round things. With octopus inside. Sold from a boat." },
      { n: "She says 'boat' the way other people say 'volcano'." },
      { c: "reika", e: "neutral", t: "Deliver them to the Upper Ginza sky terrace at noon tomorrow. In a plain box. If anyone asks, they are documents." },
      { choice: [
        { t: "Yes, ma'am. Right away, ma'am.", aff: -2, then: [
          { c: "reika", e: "angry", t: "Hmph. Not even a little resistance? How dull. A spine like boiled seaweed." },
          { c: "reika", e: "neutral", t: "Never mind. Anyone can fetch things for me. That is rather the problem." }
        ] },
        { t: "Otter Express delivers parcels. Not snacks.", aff: 2, then: [
          { c: "reika", e: "surprised", t: "...You are refusing me." },
          { c: "reika", e: "angry", t: "How dare you be correct about your own company's policy." },
          { c: "reika", e: "neutral", t: "Very well. Consider it a parcel that happens to be edible. We will negotiate." }
        ] },
        { t: "They're better hot. Come down and buy them yourself.", aff: 3, then: [
          { c: "reika", e: "surprised", t: "Me? Go down? To a market that floats?" },
          { c: "reika", e: "blush", t: "Ohohoho! What an absurd suggestion. I shall consider it for exactly zero seconds." },
          { n: "She considers it for quite a lot of seconds." }
        ] }
      ] },
      { c: "reika", e: "happy", t: "I am Reika Kurogane. Yes. That Kurogane. You may close your mouth now." },
      { c: "reika", e: "neutral", t: "And you are...? {name}. Hm. I shall call you 'courier'. It is easier to remember." },
      { n: "She sweeps off with her parasol open, although it is not raining and the sun is behind the seawall." }
    ],

    talk: [
      // ---------- tier 0: Acquaintance ----------
      [
        [
          { c: "reika", e: "neutral", t: "Courier. You are loitering in my sightline." },
          { c: "me", t: "It's a public space." },
          { c: "reika", e: "angry", t: "It is a space the public is permitted to stand in. Learn the difference." },
          { c: "reika", e: "happy", t: "Ohohoho! Do not look so wounded. You may continue loitering. Quietly." }
        ],
        [
          { c: "reika", e: "neutral", t: "A question. Purely academic. Down there, where do people... park? Do the boats simply float wherever they like?" },
          { choice: [
            { t: "Mostly. It's chaos. You'd hate it.", aff: 1, then: [
              { c: "reika", e: "surprised", t: "Chaos. How fascinating. I mean: how appalling." }
            ] },
            { t: "There are moorings, tide tables, rules. Granny Ume knows them all.", aff: 2, then: [
              { c: "reika", e: "neutral", t: "Rules. Of course there are rules. I simply assumed they would be... wetter." },
              { c: "reika", e: "neutral", t: "Who is Granny Ume, and does she take meetings?" }
            ] },
            { t: "Why? Thinking of buying a boat?", aff: -1, then: [
              { c: "reika", e: "angry", t: "A Kurogane does not 'buy a boat'. A Kurogane commissions a vessel. And no." }
            ] }
          ] }
        ],
        [
          { n: "Reika is standing under an open parasol. The sky is completely clear." },
          { c: "me", t: "Expecting rain?" },
          { c: "reika", e: "neutral", t: "Expecting nothing. A lady carries a parasol the way a knight carries a sword." },
          { c: "reika", e: "happy", t: "I have owned eleven. I have never once been rained on. My staff see to that." },
          { c: "reika", e: "sad", t: "...It sounds rather bleak when said aloud. Forget I said it." }
        ],
        [
          { c: "reika", e: "neutral", t: "That jacket. Is the otter embroidered, or is it a stain shaped like an otter?" },
          { choice: [
            { t: "Embroidered. Granny Ume did it by hand.", aff: 2, then: [
              { c: "reika", e: "surprised", t: "By hand? ...The stitching is uneven." },
              { c: "reika", e: "blush", t: "It is also, I suppose, rather charming. Do not repeat that." }
            ] },
            { t: "Stain. Long story. Involves Chikuwa.", aff: 1, then: [
              { c: "reika", e: "angry", t: "What is a Chikuwa, and why is it permitted to stain people?" }
            ] },
            { t: "You've got perfect taste, so you tell me.", aff: -2, then: [
              { c: "reika", e: "angry", t: "Flattery. I can buy flattery by the kilo, courier. Yours is not even good quality." }
            ] }
          ] }
        ],
        [
          { n: "Reika is leaning on a railing with mother-of-pearl opera glasses, aimed straight down at the canals." },
          { c: "reika", e: "surprised", t: "I was not watching anything! I was surveying. Assets." },
          { c: "me", t: "Which asset?" },
          { c: "reika", e: "blush", t: "The boat with the red lantern that sells the round octopus things. It is an asset I am... monitoring. Go away." }
        ],
        [
          { c: "reika", e: "happy", t: "My grandfather built the seawall. Eleven kilometres. You are standing on his life's work. You may thank him." },
          { choice: [
            { t: "Thank you, Grandpa Kurogane.", aff: 2, then: [
              { c: "reika", e: "happy", t: "Ohohoho! Sarcasm, but well delivered. I shall pass it on to his portrait." }
            ] },
            { t: "Nice wall. Shame it only keeps the sea out up here.", aff: -1, then: [
              { c: "reika", e: "angry", t: "It keeps the sea out of the city's heart. Down there is the city's feet. Feet get wet." },
              { n: "She sounds less sure than her words do." }
            ] },
            { t: "Does your family ever go down below?", aff: 1, then: [
              { c: "reika", e: "neutral", t: "Why would we? Everything comes up to us." },
              { c: "reika", e: "sad", t: "...Except the octopus things, apparently." }
            ] }
          ] }
        ]
      ],
      // ---------- tier 1: Friend ----------
      [
        [
          { c: "reika", e: "neutral", t: "Courier. How many rooms does your cabin have?" },
          { c: "me", t: "One." },
          { c: "reika", e: "surprised", t: "One wing?" },
          { c: "me", t: "One room. The bed folds up into the wall." },
          { c: "reika", e: "sad", t: "Into the... wall. Do you sleep standing, like a horse? No, do not answer, I would only worry." },
          { c: "reika", e: "blush", t: "...Is it cosy? I have read about cosy. I have never personally been cosy." }
        ],
        [
          { c: "reika", e: "neutral", t: "Do you listen to that pirate station? The one with the jellyfish woman who says outrageous things at midnight?" },
          { choice: [
            { t: "Every night. DJ Kurage is the best thing in this city.", aff: 2, then: [
              { c: "reika", e: "happy", t: "Ohohoho! Yes, well. I listen purely for market research." },
              { c: "reika", e: "blush", t: "Did you hear her call the seawall 'a very expensive sulk'? I laughed so hard I had to put my face in a pillow." }
            ] },
            { t: "Not really. I'm asleep by then.", aff: 0, then: [
              { c: "reika", e: "neutral", t: "Hm. Then you are missing the only honest voice in this city. Not that I would know." }
            ] },
            { t: "Isn't it illegal? Your family must hate it.", aff: -2, then: [
              { c: "reika", e: "angry", t: "My family hates a great many things. I do not need you reciting the list." }
            ] }
          ] }
        ],
        [
          { c: "reika", e: "neutral", t: "That otter. Chikuwa. It took my earring." },
          { c: "reika", e: "angry", t: "It held my pearl in its little hands and looked me in the eye and put it in its mouth." },
          { c: "reika", e: "blush", t: "Your friend Daigo retrieved it. Damp. I have not had it cleaned. That is unrelated to anything." }
        ],
        [
          { c: "reika", e: "neutral", t: "My secretary has scheduled my birthday dinner. Table for one, at the Tower restaurant. Is that... normal?" },
          { choice: [
            { t: "No. Birthdays need people who chose to be there.", aff: 3, then: [
              { c: "reika", e: "sad", t: "Chose. Hm. Most people at my dinners are paid to choose." },
              { c: "reika", e: "neutral", t: "...I shall cancel the table. Not because you said so." }
            ] },
            { t: "Sounds peaceful. No one to annoy you.", aff: 0, then: [
              { c: "reika", e: "neutral", t: "Exactly. Peaceful. Very, very peaceful." },
              { n: "She does not look peaceful." }
            ] },
            { t: "Must be nice to be rich enough to eat alone in style.", aff: -2, then: [
              { c: "reika", e: "angry", t: "Hmph. Yes. Wonderful. Do envy me. Everyone else does." }
            ] }
          ] }
        ],
        [
          { c: "reika", e: "neutral", t: "I watched a woman on a boat tie a rope to a post with one hand while selling cabbages with the other." },
          { c: "reika", e: "surprised", t: "One hand! I tried with a curtain cord at home. I tied my own wrist to the curtains." },
          { c: "reika", e: "angry", t: "The maid had to cut me loose. Laugh and I will buy your company." }
        ],
        [
          { c: "reika", e: "neutral", t: "When one eats the round octopus things, does one blow on them first? Or is that vulgar?" },
          { choice: [
            { t: "You blow on them. Everyone does. Even the vendor.", aff: 2, then: [
              { c: "reika", e: "happy", t: "Everyone. Hm. Then I shall blow on them elegantly." }
            ] },
            { t: "Real connoisseurs swallow them whole.", aff: -2, then: [
              { c: "reika", e: "neutral", t: "Is that so?" },
              { c: "reika", e: "angry", t: "...You are lying. Your left eyebrow went up. I was raised among liars, courier. You are an amateur." }
            ] },
            { t: "Their name is takoyaki, by the way.", aff: 1, then: [
              { c: "reika", e: "blush", t: "I know their name! I simply did not want to say it wrong in front of you." }
            ] }
          ] }
        ]
      ],
      // ---------- tier 2: Close ----------
      [
        [
          { c: "reika", e: "happy", t: "I have learned the names of three ferry-market vendors. Old Tetsu, Kimiko with the radishes, and a man called 'Oi'." },
          { c: "me", t: "I think 'Oi' is what people shout at him." },
          { c: "reika", e: "surprised", t: "...Then I have been greeting him very rudely for two weeks. He seemed to like it." }
        ],
        [
          { c: "reika", e: "neutral", t: "If you were not a courier, what would you be?" },
          { choice: [
            { t: "Still a courier. I like knowing every canal by name.", aff: 2, then: [
              { c: "reika", e: "neutral", t: "Hm. A {man} who likes the thing {he} does. I have heard of those. Like unicorns." },
              { c: "reika", e: "sad", t: "I am meant to like the thing I will do. I have not checked." }
            ] },
            { t: "Rich. Like you.", aff: -2, then: [
              { c: "reika", e: "angry", t: "Like me. Hmph. You would be bored in a week and lonely in two." },
              { c: "reika", e: "sad", t: "...That was not meant to come out." }
            ] },
            { t: "Something with my hands. Boats, gardens. What about you?", aff: 3, then: [
              { c: "reika", e: "surprised", t: "Me?" },
              { c: "reika", e: "blush", t: "...No one asks me that. I think I would design bridges. Small ones. The kind people stop on." }
            ] }
          ] }
        ],
        [
          { c: "reika", e: "happy", t: "Courier! I bought something for under ten thousand yen. A hair tie. From a boat. With coins." },
          { c: "reika", e: "blush", t: "The coins were heavier than I expected. Money is so much louder down here." },
          { c: "reika", e: "neutral", t: "The vendor gave me change. I have kept it. It is in a velvet box. Do not ask." }
        ],
        [
          { c: "reika", e: "neutral", t: "My father has asked that I 'smile more' at board meetings. It reassures the investors." },
          { choice: [
            { t: "Smile when you mean it. That's worth more.", aff: 3, then: [
              { c: "reika", e: "sad", t: "Then I shall not be smiling at board meetings at all." },
              { c: "reika", e: "happy", t: "...Ohoho. You have made me smile about it, which is irritating." }
            ] },
            { t: "Your smile could close any deal.", aff: -2, then: [
              { c: "reika", e: "angry", t: "Do not do that. You sound like the men at the gala." }
            ] },
            { t: "Tell him to smile more himself.", aff: 1, then: [
              { c: "reika", e: "surprised", t: "My father? Smile? The building would crack." }
            ] }
          ] }
        ],
        [
          { c: "reika", e: "neutral", t: "Your Granny Ume calls me 'Curls'. To my face." },
          { c: "reika", e: "angry", t: "Nobody has given me a nickname since I was six. That one was 'Young Mistress'. It does not count." },
          { c: "reika", e: "blush", t: "...'Curls' is acceptable. Do not tell her I said so, or she will escalate." }
        ],
        [
          { c: "reika", e: "neutral", t: "Teach me a canal word. Something you would not hear up here." },
          { choice: [
            { t: "'Shiomachi'. Waiting on the tide before you can go anywhere.", aff: 3, then: [
              { c: "reika", e: "neutral", t: "Shiomachi. Waiting for something you cannot hurry." },
              { c: "reika", e: "sad", t: "We have that word up here too. We just call it 'a career'." }
            ] },
            { t: "'Kappa-tax'. What you lose when you drop something overboard.", aff: 2, then: [
              { c: "reika", e: "happy", t: "Ohohoho! I have paid the kappa-tax on one shoe and a fountain pen. Worth it." }
            ] },
            { t: "'Ojou'. What we call people from up here.", aff: -1, then: [
              { c: "reika", e: "angry", t: "I know what you call us. I have known since I was eight." }
            ] }
          ] }
        ]
      ],
      // ---------- tier 3: Crush ----------
      [
        [
          { c: "reika", e: "happy", t: "{name}, look, the red lantern boat is doing a two-for-one-" },
          { c: "reika", e: "surprised", t: "..." },
          { c: "reika", e: "blush", t: "Courier. I said courier. The wind distorted it. There is a great deal of wind." }
        ],
        [
          { n: "Reika is wearing a plain grey coat with no gold buttons at all. It still costs more than your boat." },
          { c: "reika", e: "blush", t: "Well? I dressed for practical reasons. Say something. Not something stupid." },
          { choice: [
            { t: "You look like you're about to go somewhere you'll like.", aff: 3, then: [
              { c: "reika", e: "blush", t: "...That is the correct answer. How did you find the correct answer?" }
            ] },
            { t: "You look stunning in anything.", aff: -1, then: [
              { c: "reika", e: "neutral", t: "Anything. How generic. You could say that to a mannequin." },
              { c: "reika", e: "blush", t: "...Say it again later, when I am not annoyed." }
            ] },
            { t: "Where are the drills? I mean, the curls.", aff: 1, then: [
              { c: "reika", e: "angry", t: "The curls stay. The curls are non-negotiable. The curls are load-bearing." }
            ] }
          ] }
        ],
        [
          { c: "reika", e: "happy", t: "Watch. Round the post, the rabbit comes out of the hole, round the tree, back down the hole. Bowline." },
          { n: "She ties a perfect bowline around the railing and looks at you as if she has just won a court case." },
          { c: "reika", e: "blush", t: "I practised for nine evenings. On my bedpost. The maids think I am planning an escape." }
        ],
        [
          { c: "reika", e: "sad", t: "If the plan goes through. Where will you live?" },
          { choice: [
            { t: "Wherever the boats still go. Don't worry about me.", aff: 1, then: [
              { c: "reika", e: "angry", t: "Do not tell me what to worry about. I will worry about what I like." }
            ] },
            { t: "I don't know. Somewhere farther from you, probably.", aff: 2, then: [
              { c: "reika", e: "sad", t: "..." },
              { c: "reika", e: "neutral", t: "That is an unacceptable outcome. I shall note it in the minutes." }
            ] },
            { t: "Your father will find me a nice apartment, I'm sure.", aff: -3, then: [
              { c: "reika", e: "angry", t: "That is not funny. He has a brochure for that. It has the word 'relocation' in a happy font." }
            ] }
          ] }
        ],
        [
          { n: "Reika is holding a dented yellow flip phone. It is the same model as yours." },
          { c: "reika", e: "blush", t: "Waterproof. For practical reasons. The fact that it matches yours is a statistical accident." },
          { c: "reika", e: "neutral", t: "Your number is in it. Under 'Courier'. With a little otter next to it. The phone did that. Automatically." }
        ],
        [
          { n: "A crowd pushes past. Reika's gloved hand closes on your sleeve and stays there." },
          { choice: [
            { t: "Say nothing. Walk a little slower.", aff: 3, then: [
              { n: "She does not let go for three blocks. Neither of you mentions it." }
            ] },
            { t: "\"Scared of crowds, ojou-sama?\"", aff: -1, then: [
              { c: "reika", e: "angry", t: "I am directing you. Like a rudder. Hmph." },
              { n: "She lets go. Her hand hovers there a moment, unsure what to do with itself." }
            ] },
            { t: "Take her hand properly.", aff: 2, then: [
              { c: "reika", e: "surprised", t: "!" },
              { c: "reika", e: "blush", t: "...The glove is in the way. Never mind. Keep walking. Do not look at me." }
            ] }
          ] }
        ]
      ],
      // ---------- tier 4: In Love ----------
      [
        [
          { c: "reika", e: "blush", t: "Do not look at me like that in public." },
          { c: "reika", e: "love", t: "Look at me like that in private. ...I said nothing. The wind again." }
        ],
        [
          { c: "reika", e: "neutral", t: "When the canals are safe, Otter Express will need investment. A modest sum. I have drafted terms." },
          { choice: [
            { t: "Granny Ume will throw them in the canal.", aff: 3, then: [
              { c: "reika", e: "happy", t: "Ohohoho! I know. Paper is fine. I laminated it." }
            ] },
            { t: "Just say you want an excuse to come to the pier.", aff: 2, then: [
              { c: "reika", e: "blush", t: "I do not need an excuse. I have a contract. That is better than an excuse." }
            ] },
            { t: "We don't need your money.", aff: -2, then: [
              { c: "reika", e: "sad", t: "...I know. I am trying to learn what else I can give." }
            ] }
          ] }
        ],
        [
          { n: "Something makes Reika laugh. Not 'Ohohoho'. Just a laugh, short and surprised, with her hand over her mouth." },
          { c: "reika", e: "blush", t: "What? Stop staring. People laugh." },
          { c: "reika", e: "love", t: "...I have been doing it more lately. I am not sure whose fault that is. I have a suspect." }
        ],
        [
          { c: "reika", e: "neutral", t: "Tell me honestly. If I were not a Kurogane, would you still have stopped when I called you, that first day?" },
          { choice: [
            { t: "I stopped because you were rude, not because you were rich.", aff: 3, then: [
              { c: "reika", e: "happy", t: "Ohoho... yes. I was magnificently rude." },
              { c: "reika", e: "love", t: "Good. Then I owe nothing to my name for this. Only to my manners." }
            ] },
            { t: "I'd have stopped for you anywhere.", aff: 1, then: [
              { c: "reika", e: "blush", t: "That is a line. It is a good line. I shall allow it once." }
            ] },
            { t: "Honestly? The name helped.", aff: -2, then: [
              { c: "reika", e: "sad", t: "...Honest. I did ask for honest." }
            ] }
          ] }
        ],
        [
          { c: "reika", e: "neutral", t: "I tried to describe you to my old tutor. She asked 'what is {he} like?'" },
          { c: "reika", e: "blush", t: "I said 'damp, mostly'. And then I talked for forty minutes. She cancelled her next appointment." },
          { c: "reika", e: "love", t: "She said I sounded like someone who had found a door. I told her that was very sentimental. Then I went home and cried, slightly." }
        ],
        [
          { c: "reika", e: "love", t: "Courier. {name}. I keep switching. Which do you prefer?" },
          { choice: [
            { t: "Whichever one you say like that.", aff: 3, then: [
              { c: "reika", e: "blush", t: "Like what? How did I say it? ...Never mind. I heard it." }
            ] },
            { t: "{name}. Courier makes me feel like a delivery.", aff: 2, then: [
              { c: "reika", e: "happy", t: "Then, {name}. You are the most important delivery I ever signed for." },
              { c: "reika", e: "blush", t: "That was terrible. Erase it." }
            ] },
            { t: "Call me 'darling'.", aff: -1, then: [
              { c: "reika", e: "angry", t: "Absolutely not. Earn it. In about five years." }
            ] }
          ] }
        ]
      ]
    ],

    weekdayTalk: [
      [
        { n: "In a boutique window on the Ginza terrace, a reflection appears behind yours: two golden curls and folded arms." },
        { c: "reika", e: "neutral", t: "That shade of blue makes you look drowned. Try the grey. No, the other grey. Are you colourblind or simply poor?" },
        { stat: { style: 2 } }
      ],
      [
        { n: "Reika walks past, flanked by a man in a black suit. She sees you, grabs your arm and turns you both toward a jewellery display." },
        { c: "reika", e: "blush", t: "Do not move. My bodyguard thinks I am at a fitting. You are a fitting. Look at the rings and nod." },
        { n: "The bodyguard walks straight past. Reika exhales and releases you, ears pink." }
      ],
      [
        { c: "reika", e: "neutral", t: "Courier. You are window-shopping. In Upper Ginza. On a courier's wage." },
        { c: "reika", e: "happy", t: "Ohohoho! How brave. Like a {man} reading a menu in a language {he} cannot afford." },
        { c: "reika", e: "neutral", t: "...The shoes on the left are on sale. Tell no one I know that." }
      ],
      [
        { n: "Reika is sitting alone on a bench beside the terrace garden, reading index cards under her breath." },
        { c: "reika", e: "surprised", t: "This is a speech. For the board. Do not listen. ...Was the part about 'synergy' convincing?" },
        { c: "reika", e: "sad", t: "It is not convincing to me either. I did not write it." }
      ],
      [
        { n: "Reika hands you a paper cup without a word. The receipt is still attached. The coffee cost four thousand yen." },
        { c: "reika", e: "blush", t: "They made two by mistake. I am not wasteful. Drink it, or I shall be forced to watch it go cold." }
      ],
      [
        { n: "A seagull lands on the polished railing near Reika. She does not shoo it." },
        { c: "reika", e: "neutral", t: "They are the only creatures that come up here uninvited. Security has a whole budget for them." },
        { c: "reika", e: "happy", t: "I like them for it. Shh." }
      ]
    ],

    gifts: {
      love: ["takoyaki", "r_photo", "r_musicbox", "r_ring", "r_compass"],
      like: ["tea", "ribbon", "flowers", "scarf", "vinyl", "r_letter", "r_camera"],
      dislike: ["perfume", "catfood", "wrench", "r_bottlecap"],
      lines: {
        love: [
          "This is... for me? You chose it? With thought? ...I need a moment. Go and look at a boat.",
          "Ohoho... oho... I cannot do the laugh. This is too good. Thank you, courier. Truly.",
          "I own things worth more. I do not own a single thing I like more. Those are different lists, it seems."
        ],
        like: [
          "Hm. Acceptable. More than acceptable. I shall keep it somewhere the maids cannot reorganise it.",
          "You have taste. Untrained, underfunded, but present. Thank you."
        ],
        neutral: [
          "A gift. How kind. I shall find it a... place. Somewhere.",
          "Thank you, courier. It is certainly an object."
        ],
        dislike: [
          "This brand belongs to one of my father's subsidiaries. You paid my family to give me a present. Think about that.",
          "Hmph. Did you choose this, or did it simply fall into your boat?"
        ],
        birthday: [
          "You remembered. My secretary remembered too, but she is paid to. You are not. ...Are you? No. Good.",
          "A birthday present, delivered by hand, by a courier. Ohohoho! ...Thank you. Do not make that face."
        ]
      }
    },

    dates: {
      spots: { market: 2, wheel: 2, arcade: 1, observatory: 1, cinema: 0, rooftop: 0, shrine: -1, divepoint: -1, ginza: -2 },
      arrive: {
        2: [
          "Oh. Oh, this is where I have wanted to go. I never said so. How did you know?",
          "Courier, if you laugh at my face right now I will have you deported. I am simply... very pleased."
        ],
        1: [
          "Hm. A sensible choice. I shall allow myself to enjoy this. Under supervision.",
          "I have seen this from above. It looks different from inside it."
        ],
        0: [
          "Well. Here we are. Entertain me.",
          "This is fine. I am withholding judgement until the second hour."
        ],
        "-1": [
          "Are my shoes meant to get wet? Is that part of it? Hm.",
          "An interesting choice. By which I mean I shall be polite about it."
        ],
        "-2": [
          "You brought me to my own front garden. On a date. I can see my bedroom window from here.",
          "Ohohoho. Upper Ginza. How original. Shall we visit my dentist next?"
        ]
      },
      questions: [
        { q: "Courier, what does one actually do on a day off? I have only read about them.", e: "neutral", a: [
          { t: "Sleep till noon, eat something fried, fix whatever's leaking.", v: 2, r: "Something is always leaking? How thrilling. I mean, how dreadful. Go on.", re: "happy" },
          { t: "Whatever you want. That's the point.", v: 1, r: "Whatever I want. Hm. I shall need a list of options. Laminated.", re: "neutral" },
          { t: "Shopping, mostly. Up here.", v: -1, r: "Then you are doing my weekdays. That is not a day off, that is an audition.", re: "neutral" }
        ] },
        { q: "Be honest. Are my curls too much?", e: "blush", a: [
          { t: "They're flawless. Like everything about you.", v: -2, r: "Flawless. Hmph. The last man who said that wanted my father's phone number.", re: "angry" },
          { t: "They're very you. I'd miss them.", v: 2, r: "...Miss them. Yes. Well. They are not going anywhere.", re: "blush" },
          { t: "A bit structural. Like the seawall.", v: 1, r: "Ohohoho! They take forty minutes every morning. They had better be structural.", re: "happy" }
        ] },
        { q: "Do the people down there hate my family?", e: "sad", a: [
          { t: "Some do. Most just don't think about you at all.", v: 2, r: "Not think about us at all. That is somehow worse. And better. I need to sit with that.", re: "sad" },
          { t: "No, everyone loves the Kuroganes!", v: -2, r: "Do not lie to me to be kind. It is the least kind thing there is.", re: "angry" },
          { t: "They don't know you. They know the wall.", v: 1, r: "The wall. Yes. It is very hard to have a conversation with a wall.", re: "neutral" }
        ] },
        { q: "If you had a billion yen, what would you buy?", e: "neutral", a: [
          { t: "New engines for the Otter Express boats. And a hat for Chikuwa.", v: 2, r: "A hat. For an otter. ...That is the best use of a billion yen I have heard all year.", re: "happy" },
          { t: "A place up here. Next to you.", v: -1, r: "Next to me. I have neighbours. They are very rich, and I would not wish them on you.", re: "neutral" },
          { t: "Nothing. Money ruins people.", v: 0, r: "Spoken like someone who has only seen it ruin things. It also mends roofs, you know.", re: "neutral" }
        ] },
        { q: "Granny Ume told me the tide is 'a slow clock'. What did she mean?", e: "neutral", a: [
          { t: "Everything down here runs on it. Deliveries, markets, when you can sleep.", v: 2, r: "So the whole city keeps an appointment with the moon. That is the most organised thing I have ever heard.", re: "surprised" },
          { t: "No idea. Granny says a lot of things.", v: 0, r: "She also said my posture was 'like a heron with a grudge'. I am still deciding how to feel.", re: "neutral" },
          { t: "She meant you should buy a watch.", v: -1, r: "I own nine watches. That cannot possibly be what she meant.", re: "angry" }
        ] },
        { q: "My father says sentiment is a tide that goes out. Is he right?", e: "sad", a: [
          { t: "Tides come back in. That's the whole point of them.", v: 2, r: "...Yes. They do, don't they. Every single time.", re: "love" },
          { t: "He's your father. He probably knows.", v: -2, r: "He probably knows a great many things. That was not the question.", re: "angry" },
          { t: "I don't think he's ever stood on a pier at high tide.", v: 1, r: "No. I am not certain he has stood anywhere he did not own.", re: "neutral" }
        ] },
        { q: "What did you think of me, the day we met? Lie elegantly.", e: "happy", a: [
          { t: "That you were rude, and lonely, and very good at the first one.", v: 2, r: "That was not elegant. That was accurate. Hmph. I shall forgive you slowly.", re: "blush" },
          { t: "That an angel had descended from Ginza.", v: -2, r: "Ohohoho! Dreadful. Even my father's lawyers lie better than that.", re: "angry" },
          { t: "That your parasol was a weapon.", v: 1, r: "It is a weapon. It has a steel shaft. I have struck a journalist with it.", re: "happy" }
        ] },
        { q: "Your favourite food. If you name anything over a thousand yen, I will know you are lying.", e: "neutral", a: [
          { t: "Granny Ume's miso soup. Free, if you mop the pier.", v: 2, r: "Mopping as currency. I want to try it. Do not tell anyone.", re: "happy" },
          { t: "Takoyaki. From the red lantern boat.", v: 1, r: "...Mine too. Since recently. Do not compare notes with me.", re: "blush" },
          { t: "Wagyu. Obviously.", v: -1, r: "Liar. You have never eaten wagyu. You said 'obviously' like a question.", re: "angry" }
        ] },
        { q: "Do you have family, courier? Back wherever you came from?", e: "neutral", a: [
          { t: "Some. We talk on the phone. It's enough, mostly.", v: 1, r: "Enough, mostly. That is a careful answer. I know careful answers. I give them at dinner.", re: "sad" },
          { t: "Here I've got Daigo, Granny Ume and an otter. That counts.", v: 2, r: "An otter as family. Ohoho. ...It is more than I have at my dinner table.", re: "sad" },
          { t: "Why? Planning to buy them?", v: -1, r: "Why does everyone assume I want to buy things? Sometimes I only want to know them.", re: "angry" }
        ] },
        { q: "If I wore clothes from the floating market, would anyone recognise me?", e: "blush", a: [
          { t: "Instantly. You'd make a dish towel look expensive.", v: 1, r: "That was nearly flattery, but it was also true, so I shall allow it.", re: "blush" },
          { t: "Hide the curls in a hat and you'd just be Reika.", v: 2, r: "Just Reika. ...I have never once in my life been just Reika.", re: "love" },
          { t: "Probably. It's the attitude.", v: 0, r: "The attitude is free and it is staying.", re: "neutral" }
        ] },
        { q: "Have you ever been in love? Purely for statistical purposes.", e: "blush", a: [
          { t: "Not yet. I'm still collecting data.", v: 2, r: "Still collecting. Good. I mean: good methodology.", re: "blush" },
          { t: "Plenty. A girl in every port.", v: -2, r: "How revolting. Your boat does not even leave the city.", re: "angry" },
          { t: "Is this a survey, or are you asking?", v: 1, r: "It is a survey. With one respondent. Who is me. Never mind.", re: "surprised" }
        ] },
        { q: "What would you do if Otter Express closed tomorrow?", e: "sad", a: [
          { t: "Fight for it. If we lost, start again on a smaller pier.", v: 2, r: "Start again. Just like that. You people keep building things the water keeps taking.", re: "love" },
          { t: "Get a job up here in Ginza, I guess.", v: -1, r: "Do not. You would hate it. It would turn you into one of us.", re: "sad" },
          { t: "Cry. Then go drinking with Daigo.", v: 1, r: "Honest. I respect it. Would the otter attend?", re: "neutral" }
        ] },
        { q: "Teach me something about boats. Something useful.", e: "neutral", a: [
          { t: "Never stand up in a small boat without warning everyone first.", v: 2, r: "Announce oneself before standing. That is also how board meetings work.", re: "happy" },
          { t: "Always let the man steer.", v: -2, r: "Ohohoho. I would sink us both out of pure spite.", re: "angry" },
          { t: "Keep your weight low and your hands inside.", v: 1, r: "Low and inside. Hm. My centre of gravity has always been somewhat elevated.", re: "neutral" }
        ] }
      ],
      end: {
        great: [
          "Courier. Today was... I have a word for it. I shall not say it. You may guess. You have one guess.",
          "I shall remember how the water looked today. And other things. Mostly the other things. Good night."
        ],
        good: [
          "That was adequate. Very adequate. I may permit a second attempt.",
          "Thank you for today. Do not let it go to your head. Let it go somewhere sensible."
        ],
        bad: [
          "Hmph. I have had more fun at shareholder dinners. That is not a compliment.",
          "My driver will take me home. No, do not walk me. Good evening, courier."
        ]
      }
    },

    phone: {
      hello: [
        "Reika Kurogane speaking. You have my attention, courier, which is expensive.",
        "Courier? It is late. I was not asleep. I was... listening to something. Go on."
      ],
      accept: [
        "I happen to have an opening in my schedule. I moved three things to create it. That is irrelevant. Yes.",
        "Very well. Do not be late. Do not be early either; it looks desperate.",
        "Ohohoho! I accept. Wear the grey one."
      ],
      decline: [
        "I have a board dinner. I would rather have the octopus things. Life is cruel.",
        "Not this weekend. My father has scheduled me. I am a meeting with hair.",
        "No. ...Not 'no' to you. 'No' to the day. Ask me again."
      ],
      chat: [
        "Did you know the tide drops forty centimetres further at full moon? I read it. For no reason.",
        "Your Granny Ume called me 'Curls' in front of a board member. I have never been so proud.",
        "I described the floating market to my tutor. I said 'fried, salty, hopeful'. She looked concerned."
      ]
    },

    invite: {
      accept: [
        "A festival. Down there. With you. ...Yes. I shall have to cancel something. I shall enjoy cancelling it.",
        "Ohohoho! Of course I accept. Someone has to show you how to dress for it."
      ],
      decline: [
        "I cannot. There is an event I am obliged to attend. I shall be standing beside my father, smiling more.",
        "...I promised someone else already. I wish I had not. That is all."
      ]
    },

    events: [
      // ------------------------------------------------------------------
      { id: "reika_1", title: "The Takoyaki Protocol", where: "market", minAff: 10, stats: null, after: null,
        script: [
          { bgm: "town" },
          { n: "At the floating market, between a boat of cabbages and a boat of second-hand batteries, someone is studying a takoyaki boat with great intensity." },
          { n: "Sunglasses. Headscarf. A burgundy jacket with gold buttons. The headscarf is doing its best. It is losing to two golden drill curls." },
          { c: "reika", e: "surprised", t: "Courier! You have not seen me. I am a different woman. A common market woman, named... Kimiko." },
          { c: "me", t: "Kimiko sells radishes, three boats down." },
          { c: "reika", e: "angry", t: "Then I am a different Kimiko!" },
          { n: "The takoyaki boat has a red paper lantern, a dented griddle, and an old man called Tetsu, who has watched all of this with total calm." },
          { c: "reika", e: "neutral", t: "I have observed the procedure for forty minutes. One states a number. He takes coins. He gives the spheres. Simple." },
          { c: "reika", e: "happy", t: "Six, please, my good man." },
          { n: "She holds out a matte-black card. Tetsu looks at the card. Then at the sky. Then at you." },
          { n: "'Cash or barter, miss,' says Tetsu. 'The card reader's at the bottom of the canal with the rest of 2049.'" },
          { c: "reika", e: "surprised", t: "Barter? I... have earrings?" },
          { choice: [
            { t: "\"I've got this one.\" Pay for both of you.", aff: 2, money: -800, flag: "reika_paid", then: [
              { n: "You count eight hundred yen in coins into Tetsu's palm. Reika watches the coins the way other people watch fireworks." },
              { c: "reika", e: "blush", t: "I shall repay you. With interest. A frightening amount of interest." }
            ] },
            { t: "\"Tetsu's short a pair of hands. Offer to work for it.\"", aff: 4, flag: "reika_worked", then: [
              { c: "reika", e: "surprised", t: "Work? For food? Like a... like a fable?" },
              { n: "Tetsu, slowly, hands her a stack of flat paper trays. For ten minutes the heiress of the Kurogane Corporation folds takoyaki boats." },
              { n: "The first four collapse. The fifth holds. She holds it up to you like a diploma." },
              { c: "reika", e: "happy", t: "Look! Structural integrity! Ohohoho! My grandfather would weep." }
            ] },
            { t: "\"You've got two earrings. Give him one.\"", aff: -2, then: [
              { c: "reika", e: "neutral", t: "...Very well. A pearl for six spheres. A fair rate, I assume?" },
              { n: "Tetsu pushes her hand back gently. 'Put that away before someone takes the ear with it, miss.' You end up paying anyway." },
              { c: "reika", e: "blush", t: "I see. I did that wrong. Everyone saw me do that wrong. Wonderful." }
            ] }
          ] },
          { n: "Six takoyaki in a paper boat, glossy with sauce, bonito flakes waving in the heat like tiny flags." },
          { n: "Reika lifts one with the toothpick, examines it, and puts the whole thing in her mouth." },
          { c: "reika", e: "surprised", t: "!!" },
          { fx: "shake" },
          { c: "reika", e: "angry", t: "It is molten. It is a weapon. Why does nobody warn you? Why is everyone smiling?" },
          { n: "She fans her mouth with one hand. With the other, she is already reaching for the second one." },
          { c: "reika", e: "blush", t: "...It is the best thing I have ever eaten. If you tell anyone, I will have your boat registered as a navigational hazard." },
          { c: "reika", e: "sad", t: "Forty-one floors. That is how high up I have eaten every dinner of my life. Nobody told me it was this good down here." },
          { c: "reika", e: "happy", t: "Ohohoho! I shall return, courier. In disguise." },
          { c: "me", t: "The same disguise?" },
          { c: "reika", e: "angry", t: "An improved disguise!" },
          { flag: "reika_takoyaki" }
        ] },

      // ------------------------------------------------------------------
      { id: "reika_2", title: "Zone C-4", where: "ginza", minAff: 22, stats: { style: 15 }, after: "reika_1",
        script: [
          { bg: "ginza", time: "day" },
          { bgm: "town" },
          { c: "reika", e: "happy", t: "Courier. Come with me. I wish to show you something impressive, and you are the only person I know who will not pretend to be impressed." },
          { n: "In the glass atrium of Kurogane Tower, under a dust cover she whips away herself, sits a scale model of central Tokyo. The sea is blue resin." },
          { c: "reika", e: "happy", t: "Phase Four of the Kurogane Seawall. My father's project. And, as of this spring, mine. I am junior project lead." },
          { c: "reika", e: "happy", t: "Twenty-two years old and responsible for eleven hundred hectares. Ohohoho! You may be impressed now." },
          { n: "The lower canals in the model are smooth and empty. A white marina. A promenade. A park of tiny plastic trees." },
          { n: "You look for the Otter Express pier. Where it should be, there is a little printed flag: ZONE C-4. CLEARANCE." },
          { n: "Two canals over, where Café Kurage moors under the bridge, there is a decorative fountain." },
          { c: "reika", e: "neutral", t: "The lower districts flood every typhoon season. The old buildings are rotting from underneath. Phase Four drains, clears, and rebuilds. Clean. Safe." },
          { c: "reika", e: "neutral", t: "Residents will be relocated to new towers on the Saitama shore. Very modern. Every unit has a balcony." },
          { c: "reika", e: "neutral", t: "...Why are you making that face?" },
          { c: "me", t: "That's my pier. Where the flag says 'clearance'." },
          { c: "reika", e: "surprised", t: "..." },
          { choice: [
            { t: "\"It's beautiful work. You should be proud.\"", aff: -3, then: [
              { c: "reika", e: "angry", t: "Do not. You just told me that is your pier, and now you are telling me it is beautiful?" },
              { c: "reika", e: "sad", t: "I am surrounded by people who say what I want to hear. I did not bring you here to be one more of them." }
            ] },
            { t: "\"You're erasing people's homes and putting a plastic fountain on top.\"", aff: 1, then: [
              { c: "reika", e: "angry", t: "Erasing! It is a plan! It has been eight years in development! There were consultants!" },
              { c: "reika", e: "sad", t: "...There is a fountain where the café is. Is there not. I chose the fountain. I thought it was pretty." }
            ] },
            { t: "\"Have you ever been down there? Not the market. The canals, at night.\"", aff: 5, flag: "reika_challenged", then: [
              { c: "reika", e: "neutral", t: "I have read the surveys. Seen the photographs. The flood-risk tables, the-" },
              { c: "reika", e: "sad", t: "...No." },
              { c: "me", t: "Then come and see what you're clearing." },
              { c: "reika", e: "blush", t: "Is that an invitation, courier, or a challenge?" },
              { c: "me", t: "Yes." },
              { c: "reika", e: "happy", t: "Hmph. Ohoho. Very well. I accept both." }
            ] }
          ] },
          { n: "She looks at the model for a long time. Then, very precisely, she reaches in and lays the little plastic fountain on its side." },
          { c: "reika", e: "neutral", t: "The board votes on Phase Four before the Great Low Tide. It is all very far away." },
          { n: "She says it to the model, not to you." },
          { flag: "reika_saw_plan" }
        ] },

      // ------------------------------------------------------------------
      { id: "reika_3", title: "Courier for a Day", where: "any", minAff: 35, stats: null, after: "reika_2",
        script: [
          { bg: "dock", time: "day" },
          { bgm: "town" },
          { n: "Saturday, seven in the morning, the Otter Express pier. Granny Ume drinks tea from a thermos lid. Daigo hoses down a boat. Chikuwa eats a sardine." },
          { n: "And at the end of the pier, in rubber boots so new they squeak, stands Reika Kurogane." },
          { c: "reika", e: "happy", t: "Good morning, courier. I am here to conduct a site survey. Incognito." },
          { c: "me", t: "You're wearing gold buttons." },
          { c: "reika", e: "angry", t: "Incognito gold buttons!" },
          { c: "ume", t: "So this is the one who's been staring at my boats through opera glasses. Hm. Curls." },
          { c: "ume", t: "You want to see the canals, you work the canals. Boat three. Twelve parcels. Back by low tide or I dock your pay." },
          { c: "reika", e: "surprised", t: "My pay? I am not being paid." },
          { c: "ume", t: "Then I'll dock that." },
          { c: "daigo", e: "happy", t: "Welcome aboard, ojou-sama! Mind Chikuwa. He goes for anything shiny." },
          { n: "Chikuwa regards her pearl earrings with professional interest." },
          { bg: "rooftop", time: "day" },
          { n: "Twelve parcels. Seed potatoes for a rooftop farm on the old Mitsukoshi. A bilge pump for a houseboat. Insulin for a man on the fourth floor of what used to be a bank." },
          { n: "Reika holds the mooring line at every stop as if it might escape. She says 'good morning' to everyone in a voice built for ballrooms." },
          { n: "On the Mitsukoshi roof, between rows of tomato vines, a woman pays for her potatoes with a bag of tomatoes and presses one into Reika's hand. 'For the new girl.'" },
          { c: "reika", e: "surprised", t: "She gave it to me. For nothing. Is that... allowed?" },
          { choice: [
            { t: "\"That's how it works down here. Now you owe her a smile.\"", aff: 3, then: [
              { c: "reika", e: "blush", t: "A debt of one smile. I shall pay it. Possibly in instalments." }
            ] },
            { t: "\"It's just a tomato.\"", aff: -1, then: [
              { c: "reika", e: "angry", t: "It is not 'just' a tomato! It is the first thing anyone has ever handed me without wanting something back!" },
              { c: "reika", e: "sad", t: "...Do not look at me like that. Drive the boat." }
            ] },
            { t: "\"Eat it now. Like an apple.\"", aff: 4, then: [
              { n: "She hesitates, then bites. Juice runs down her chin and drips onto the burgundy jacket." },
              { c: "reika", e: "happy", t: "This jacket cost eight hundred thousand yen and I have never liked it more. Ohohoho!" }
            ] }
          ] },
          { bg: "dock", time: "evening" },
          { n: "They are back by low tide. Twelve parcels, eleven delivered. The twelfth, a jar of honey, went into the canal at the Shinbashi bend." },
          { n: "Reika insists on paying the kappa-tax for it herself, out of a coin purse she clearly bought this morning for the purpose." },
          { c: "ume", t: "Not bad, Curls. You tie a knot like a drunk crab, but you came back." },
          { c: "ume", t: "Your grandfather built a good wall. Kept the sea out of the top of the city. Didn't keep it out of the bottom. Somebody's got to row the bottom." },
          { c: "reika", e: "sad", t: "..." },
          { c: "reika", e: "neutral", t: "Granny Ume. How long has this pier been here?" },
          { c: "ume", t: "Since the year the water stopped rising. Thirty-eight years. Built it out of a bus shelter and spite." },
          { n: "Reika looks at the pier for a long time: the patched planks, the hand-painted otter sign, the line of boots drying on the rail." },
          { c: "reika", e: "neutral", t: "Thank you for today, courier. It was... instructive." },
          { c: "reika", e: "happy", t: "I have a blister. My first blister. I am going to tell absolutely everyone." },
          { flag: "reika_rode_along" }
        ] },

      // ------------------------------------------------------------------
      { id: "reika_4", title: "The Service Corridor", where: "ginza", minAff: 48, stats: { style: 40 }, after: "reika_3",
        script: [
          { bg: "ginza", time: "night" },
          { bgm: "night" },
          { n: "A Friday night job: three crates of oysters from the floating market, for a gala on the top floor of Kurogane Tower. Service entrance only." },
          { n: "The service corridor smells of ice and floor polish. At the far end, by the bins, someone in a silver gown sits on an upturned crate, eating canapés off a napkin." },
          { c: "reika", e: "surprised", t: "Courier?! Why are you... This is the service corridor. I am not here. I am upstairs, being charming." },
          { c: "me", t: "I'm delivering your oysters." },
          { c: "reika", e: "neutral", t: "Of course you are. Everything in this building arrives on your boats and leaves by the front door. Sit. Not there, that crate is wet. There." },
          { c: "reika", e: "neutral", t: "Three hundred guests. I know every one of their names. Not one of them knows that I hate oysters." },
          { c: "reika", e: "sad", t: "My father has not had dinner with me in three years. He sends a secretary to tell me what he would have said. She is very good. She does his voice." },
          { c: "reika", e: "sad", t: "Tonight he introduced me as 'our Phase Four project lead'. Not 'my daughter'. I think he forgot the other title." },
          { choice: [
            { t: "\"You don't have to go back up.\"", aff: 2, then: [
              { c: "reika", e: "angry", t: "Of course I do. I am a Kurogane. We do not hide by the bins." },
              { n: "She makes no move to get up." }
            ] },
            { t: "\"Tell me something nobody up there knows about you.\"", aff: 5, flag: "reika_gala", then: [
              { c: "reika", e: "surprised", t: "...Something nobody knows." },
              { c: "reika", e: "sad", t: "I can whistle with two fingers. Extremely loudly. My mother taught me, the summer before she died. I was seven." },
              { c: "reika", e: "sad", t: "It is the only thing I remember her teaching me. I have never done it in this building." },
              { c: "me", t: "Do it now." },
              { n: "She looks at you. Then she puts two fingers in her mouth and whistles: one long note, then two short and rising." },
              { sfx: "chime" },
              { n: "It goes down the corridor like a flare. Somewhere in the kitchen, a chef drops a tray of something expensive." },
              { c: "reika", e: "happy", t: "Ohohoho! Ah. Ahaha. Oh, that was wonderful. Do not tell anyone. Tell everyone." }
            ] },
            { t: "\"You look amazing in that dress, though.\"", aff: -2, then: [
              { c: "reika", e: "angry", t: "I know. It took a team of four. It is the least interesting thing about tonight, and you led with it." }
            ] }
          ] },
          { n: "A voice from the stairwell: 'Miss Kurogane? The speeches.'" },
          { n: "She stands and brushes crumbs from the silver gown, one by one, as if each crumb has filed a separate complaint." },
          { c: "reika", e: "neutral", t: "Courier. When you go back down... is the café boat still lit at this hour? The jellyfish one?" },
          { c: "me", t: "Till midnight. Sometimes later." },
          { c: "reika", e: "sad", t: "Good. I like knowing something is lit down there while I am up here." },
          { c: "reika", e: "happy", t: "Back to the oysters. Do not wish me luck. Kuroganes do not require luck." },
          { n: "At the end of the corridor she stops, looks back, and lifts one hand. Not quite a wave. The beginning of one." }
        ] },

      // ------------------------------------------------------------------
      { id: "reika_5", title: "Long, Short, Short-Rising", where: "any", minAff: 60, stats: null, after: "reika_4",
        script: [
          { bg: "dock", time: "evening" },
          { bgm: "town" },
          { n: "Reika has become a pier regular. She has her own boots on the rack, labelled in gold marker: KUROGANE. DO NOT TOUCH. Chikuwa touches them daily." },
          { n: "This evening Daigo's boat is drifting at the far end of the canal, engine coughing, and he is too far off to hear anyone shout." },
          { c: "reika", e: "neutral", t: "Hmph. Amateurs. Stand back, courier." },
          { n: "Reika puts two fingers in her mouth and whistles: one long note, then two short and rising. It cracks across the water like a flare." },
          { sfx: "chime" },
          { if: "reika_gala", then: [
            { n: "It is the same whistle she showed you by the bins, at the bottom of Kurogane Tower." }
          ] },
          { n: "Far off, Daigo waves and starts paddling. Behind you, a thermos lid clatters onto the planks." },
          { c: "ume", t: "...Where'd you learn that?" },
          { c: "reika", e: "surprised", t: "This? From my mother. It is the only thing I remember her teaching me." },
          { c: "ume", t: "Long, short, short-rising. That's the Otter Express call. I made it up in '51 so my couriers could find each other in the fog." },
          { c: "ume", t: "Only ever taught it to my own crew. And only one of my crew had a laugh as loud as that whistle." },
          { c: "ume", t: "Sayo. Sayo Minase. Best courier I ever had. Worst knots on the water." },
          { c: "reika", e: "surprised", t: "My mother's name was Sayo." },
          { bgm: "tender" },
          { n: "Granny Ume gets up, slowly, goes into the shed, and comes back with a photograph in a cracked plastic sleeve. The corners are rusty from thirty years of drawing pins." },
          { n: "Six young couriers on this pier, squinting into the sun. One of them, sunburnt, with enormous untameable hair, has two fingers in her mouth mid-whistle." },
          { c: "reika", e: "sad", t: "She never told me. Father never said. There is not one photograph of her in the house from before the wedding. Not one." },
          { c: "ume", t: "She left to marry the wall-builder's son. We all thought she'd gone mad. She came back once, with a baby on her hip, to show me." },
          { c: "ume", t: "Called you her little heron. Said you'd grow up and see the whole city from the top." },
          { c: "reika", e: "sad", t: "..." },
          { choice: [
            { t: "Say nothing. Stand beside her.", aff: 5, then: [
              { n: "You stand next to her while the canal goes orange, then violet. She does not wipe her face. She lets it be wet, like everything else down here." }
            ] },
            { t: "\"Your father knew. He knows whose pier he's clearing.\"", aff: 1, then: [
              { c: "reika", e: "angry", t: "I know! I can count, courier! I know exactly what he knows!" },
              { c: "reika", e: "sad", t: "...Forgive me. I am not angry at you. I am angry at a model with a fountain on it." }
            ] },
            { t: "\"She'd be proud of you.\"", aff: -1, then: [
              { c: "reika", e: "sad", t: "You did not know her. Neither did I. Please do not tell me what she would be." },
              { c: "reika", e: "neutral", t: "...But thank you. For wanting it to be true." }
            ] }
          ] },
          { c: "ume", t: "Keep it, Curls. It's more yours than mine." },
          { c: "reika", e: "neutral", t: "Granny Ume. Was she... was she happy here?" },
          { c: "ume", t: "Loudest girl on the water. Yes." },
          { n: "Daigo's boat bumps against the pier. Chikuwa hops off, sniffs the photograph, and sits on Reika's boot, which he has never once done before." },
          { c: "reika", e: "blush", t: "Courier. Walk me to the water taxi. Slowly. I am not ready to go back up yet." },
          { flag: "reika_mother" }
        ] },

      // ------------------------------------------------------------------
      { id: "reika_6", title: "Sentiment Is a Tide", where: "ginza", minAff: 70, stats: { style: 60 }, after: "reika_5",
        script: [
          { bg: "ginza", time: "night" },
          { fx: "rain" },
          { bgm: "sad" },
          { n: "Rain on the sky terrace. The Kurogane atrium is dark except for the Phase Four model, lit from beneath like an aquarium." },
          { n: "Reika sits on the floor beside it in her work suit, shoes off, holding the photograph from the pier." },
          { c: "reika", e: "sad", t: "I raised an objection at the pre-board meeting today. I said Zone C-4 has a social value the surveys do not measure." },
          { c: "reika", e: "neutral", t: "My father listened. He always listens. Then he said, 'Sentiment is a tide, Reika. It goes out.'" },
          { c: "reika", e: "angry", t: "And then he moved to item six. Catering." },
          { c: "reika", e: "sad", t: "I showed him the photograph. He looked at it for a very long time. Then he handed it back and said, 'Your mother chose to come up.'" },
          { c: "reika", e: "sad", t: "He is not a monster. That is the worst of it. He watched the water take half the city, and decided nothing he loved would ever be low enough to drown." },
          { c: "reika", e: "sad", t: "And the canals are where she was. So he wants them gone. Clean. Safe. A fountain." },
          { c: "reika", e: "neutral", t: "I could write a counter-proposal. Floating breakwaters instead of clearance. Repair the towers instead of draining them. I have had the numbers for weeks." },
          { c: "reika", e: "sad", t: "If I present it, I lose him. Perhaps the company. Certainly the apartment with the good view." },
          { c: "reika", e: "neutral", t: "So tell me what to do, courier. For once in my life, someone tell me what to do and mean it." },
          { choice: [
            { t: "\"Fight him. Tear the whole plan down.\"", aff: 2, then: [
              { c: "reika", e: "neutral", t: "Tear it down. Yes. That is the Kurogane way, is it not? Knock it down and build what we prefer on top." },
              { c: "reika", e: "sad", t: "...I do not want to become my father with a different fountain." },
              { c: "reika", e: "neutral", t: "But you are right that I cannot do nothing. I will write it. Carefully." }
            ] },
            { t: "\"I won't. It has to be yours. But whatever you choose, I'll be on the pier.\"", aff: 6, flag: "reika_own_choice", then: [
              { c: "reika", e: "surprised", t: "...That is the precise opposite of what I asked for." },
              { c: "reika", e: "sad", t: "It is also the only answer nobody has ever given me. Everyone has always been so eager to steer." },
              { n: "She is quiet for a long time. The rain softens." },
              { c: "reika", e: "neutral", t: "Then I choose. I will write it. I will present it to the board. And I will lose the view." },
              { c: "reika", e: "happy", t: "Ohoho... ohohoho! Courier, I am about to commit corporate treason. I feel marvellous." }
            ] },
            { t: "\"Maybe he's right. The canals do flood every year.\"", aff: -5, then: [
              { c: "reika", e: "sad", t: "...Maybe." },
              { c: "reika", e: "angry", t: "No. Not maybe. You bailed out your own cabin twice this summer and you still say good morning to every boat you pass." },
              { c: "reika", e: "sad", t: "I will write it regardless. I had simply hoped you would be on my side when I did." }
            ] }
          ] },
          { fx: "norain" },
          { bgm: "tender" },
          { n: "She puts her shoes back on. She lifts the little plastic fountain out of the model, and in its place sets a paper clip, bent with great care into the shape of a boat." },
          { c: "reika", e: "blush", t: "For scale." },
          { c: "reika", e: "neutral", t: "Go home. You will catch cold. Text me when you arrive. The phone is waterproof. So, apparently, are you." },
          { flag: "reika_fights" }
        ] },

      // ------------------------------------------------------------------
      { id: "reika_7", title: "One Thousand Four Hundred and Twelve", where: "any", minAff: 78, stats: null, after: "reika_6",
        script: [
          { bg: "market", time: "day" },
          { bgm: "town" },
          { n: "For three weekends, Reika Kurogane goes boat to boat with a clipboard in a plastic sleeve." },
          { n: "She learns which houseboats have dogs. She learns you knock on the hull, not the hatch. She learns that the man called 'Oi' is Hiroshi, and has six grandchildren." },
          { n: "Some people slam hatches. Some say 'Kurogane?' and spit in the canal. She says, 'Yes. I know,' and waits until they have finished." },
          { n: "And some sign. And then more of them sign." },
          { bg: "market", time: "evening" },
          { c: "reika", e: "happy", t: "One thousand four hundred and twelve. Courier. One thousand four hundred and twelve signatures. Granny Ume signed twice. I have chosen not to notice." },
          { c: "reika", e: "happy", t: "Kimiko signed. Tetsu signed in squid ink. A cat walked across page nine, which I have counted as an endorsement." },
          { c: "reika", e: "blush", t: "The girl from Café Kurage signed in very tiny letters, then pushed a jellyfish-shaped melon bread into my hands and fled." },
          { c: "reika", e: "blush", t: "It is in my bag. I cannot bring myself to eat it. It has a face." },
          { bg: "market", time: "night" },
          { bgm: "tender" },
          { n: "Later, you sit together on the edge of Tetsu's boat, legs over the water, sharing six takoyaki under the red lantern. Reika blows on each one. Elegantly." },
          { c: "reika", e: "neutral", t: "I have never been tired like this. In the legs. In the voice. It is a good tired. It is the first tired I have ever earned." },
          { c: "reika", e: "sad", t: "When I was small, I watched the lights down here from my bedroom and made up stories about them. That one is a baker. That one is a pirate." },
          { c: "reika", e: "blush", t: "That one is a courier. I did not know you yet. But I knew the boat lights." },
          { c: "reika", e: "love", t: "{name}." },
          { n: "It is the first time she has said your name without correcting herself." },
          { c: "reika", e: "blush", t: "...I am going to keep doing that. Do you object?" },
          { choice: [
            { t: "\"Say it again.\"", aff: 5, then: [
              { c: "reika", e: "blush", t: "{name}." },
              { c: "reika", e: "love", t: "{name}. There. It is not difficult at all. I do not know why I made such a fuss." }
            ] },
            { t: "\"Took you long enough, Kurogane.\"", aff: 2, then: [
              { c: "reika", e: "happy", t: "Ohohoho! Do not push your luck, {name}. I can go back to 'courier' at any moment. I have it in reserve." }
            ] },
            { t: "\"I was getting used to 'courier'.\"", aff: -1, then: [
              { c: "reika", e: "angry", t: "Then I shall alternate. Unpredictably. To keep you humble." },
              { c: "reika", e: "sad", t: "...That was meant to be a nice moment. I was having a nice moment." }
            ] }
          ] },
          { n: "Below the lantern, a canal cat swims past with its chin up, unbothered, as if this were all perfectly ordinary. Reika watches it go." },
          { c: "reika", e: "love", t: "I understand now why nobody down here wants a fountain. You already have the whole sea." },
          { flag: "reika_name" }
        ] },

      // ------------------------------------------------------------------
      { id: "reika_8", title: "Original Copies Only", where: "ginza", minAff: 82, stats: { style: 90 }, after: "reika_7",
        script: [
          { bg: "room", time: "day" },
          { fx: "rain" },
          { sfx: "phone" },
          { n: "A typhoon-grey morning. Your flip phone buzzes at 6:12." },
          { c: "reika", e: "surprised", t: "They moved the vote. It is today. Ten o'clock. Someone told my father about the petition and he moved the vote." },
          { c: "reika", e: "angry", t: "The signatures are at the pier, in Granny Ume's shed. The board will not accept scans. Original copies only. In the room. By ten." },
          { c: "reika", e: "neutral", t: "{name}. I need a delivery." },
          { bg: "dock", time: "day" },
          { bgm: "tension" },
          { n: "Wind. Rain driving sideways under the bridges. You take the boat flat out up the old Sumida cut with fourteen hundred signatures in a waterproof crate between your knees." },
          { fx: "shake" },
          { sfx: "splash" },
          { n: "A ferry swings across the channel. You cut behind it, through its wake, and hit the seawall lifts at 9:51." },
          { bg: "ginza", time: "day" },
          { n: "The lift guard looks at your soaked otter jacket and starts to shake his head." },
          { n: "Then he looks again. Under the jacket, for once, you dressed properly: pressed shirt, good shoes, collar straight. Reika taught you that. He hesitates." },
          { c: "reika", e: "neutral", t: "{He} is with me. {He} is my consultant." },
          { c: "reika", e: "happy", t: "You are dripping on a carpet that cost more than the pier. Good. Come." },
          { n: "The boardroom is forty floors up and very quiet. Twelve directors. At the head of the table, her father: grey, straight-backed, eyes like poured concrete." },
          { n: "Reika stands. She does not use index cards." },
          { c: "reika", e: "neutral", t: "Phase Four, revised. No clearance. Floating breakwaters. Tower repair. The pier stays. The café stays. The markets stay. The numbers are in your folders." },
          { c: "reika", e: "neutral", t: "And these are one thousand four hundred and twelve people who live where we drew a fountain. Delivered this morning. By hand. By boat." },
          { c: "reika", e: "sad", t: "My mother was a courier on a pier in Zone C-4. Some of you knew. I did not. I found out from a woman with a thermos." },
          { c: "reika", e: "neutral", t: "We built the wall to keep the sea out. We did not build it to keep the city out. I would like us to stop confusing the two." },
          { n: "Silence. Rain on the glass. Then her father speaks for the first time." },
          { n: "'Sentiment,' he says, 'is a tide.' A long pause. 'Tides come back in. Your mother used to say that. I had forgotten.'" },
          { n: "'The vote is postponed one year. The project lead will present full costings for the revised plan.' He looks at his daughter. 'Do not be late.'" },
          { fx: "norain" },
          { bgm: "tender" },
          { bg: "ginza", time: "evening" },
          { n: "Afterwards, on the empty sky terrace, the rain stops. The canals below catch the light like spilled coins." },
          { c: "reika", e: "sad", t: "I am shaking. Look. I have not shaken since I was nine and fell off a pony." },
          { c: "reika", e: "happy", t: "Postponed. Not cancelled. One year to prove it. Ohoho... ohohoho... aha..." },
          { n: "The laugh breaks halfway into something wetter. She turns toward the railing." },
          { c: "reika", e: "blush", t: "Do not look. Kuroganes do not cry in front of consultants." },
          { choice: [
            { t: "\"Then I'm not your consultant. I'm just {name}.\"", aff: 5, then: [
              { c: "reika", e: "love", t: "...Just {name}." },
              { n: "She leans her forehead against your shoulder and stays there for exactly as long as it takes the sun to touch the water." }
            ] },
            { t: "\"You were incredible in there.\"", aff: 2, then: [
              { c: "reika", e: "blush", t: "I know. I was. Say it again in ten years, when I have built something." }
            ] },
            { t: "\"Your dad folded pretty fast. Kind of an anticlimax.\"", aff: -3, then: [
              { c: "reika", e: "angry", t: "Folded? He has not moved a millimetre in fifteen years. Today he moved one millimetre. Do you have any idea what that weighs?" }
            ] }
          ] },
          { c: "reika", e: "neutral", t: "{name}. The Great Low Tide. The crossing. You are going?" },
          { c: "me", t: "I'm going." },
          { c: "reika", e: "blush", t: "Then I shall be there. Not for any reason. For civic reasons. Wear the grey." },
          { flag: "reika_board" }
        ] }
    ],

    fest: {
      lantern: [
        { bg: "lantern", time: "night" },
        { bgm: "festival" },
        { n: "Reika arrives at the canal steps in a dark violet yukata patterned with tiny gold boats. A woman from a Ginza kimono house follows three steps behind, adjusting the obi." },
        { c: "reika", e: "happy", t: "It is a yukata. One wears them to festivals. I have done research." },
        { c: "me", t: "Who's that?" },
        { c: "reika", e: "neutral", t: "My dresser. Hanae, you may go. ...Hanae. Go. I can be untidy without supervision." },
        { n: "Hanae goes, looking back twice. Reika immediately loosens the obi by a centimetre and breathes out." },
        { c: "reika", e: "neutral", t: "Now. Explain the lanterns. One writes a wish, sets it on the water, and then someone... collects them? There is a service?" },
        { c: "me", t: "They float out to sea. Nobody collects them." },
        { c: "reika", e: "surprised", t: "Nobody? The wishes simply leave?" },
        { choice: [
          { t: "\"That's the point. You let it go.\"", aff: 2, then: [
            { c: "reika", e: "sad", t: "Letting go. I have never practised. We employ lawyers specifically to avoid it." }
          ] },
          { t: "\"Fishing boats pick some up and read them, supposedly.\"", aff: 1, then: [
            { c: "reika", e: "angry", t: "Then I shall write mine in French. Let the fishermen work for it." }
          ] },
          { t: "\"Rich people's wishes come true anyway, don't they?\"", aff: -2, then: [
            { c: "reika", e: "angry", t: "Do they. Then why do I keep having to make them?" }
          ] }
        ] },
        { n: "She writes her wish with her sleeve curled around the paper like a wall, then sets the lantern on the black water with both hands." },
        { fx: "flash" },
        { n: "The first firework opens over the canal. Reika flinches, then laughs, then stops caring who can see her face." },
        { c: "reika", e: "happy", t: "From the Tower, fireworks are below you. One looks down on them. I did not know they were meant to be looked up at." },
        { if: "reika_takoyaki", then: [
          { c: "reika", e: "blush", t: "Also. Is the red lantern boat here tonight? I am asking for the strategic gap." }
        ] },
        { n: "As her lantern turns on the current, you catch one word of the wish before it drifts out of the light: 'stay'." },
        { c: "reika", e: "blush", t: "You read it. Do not read it! ...What did you read?" },
        { c: "me", t: "Nothing." },
        { c: "reika", e: "angry", t: "Liar. Your left eyebrow." }
      ],
      race: [
        { bg: "dock", time: "day" },
        { bgm: "festival" },
        { n: "The Canal Cup: forty boats, eight kilometres of canal, and no rules anyone remembers. This year's main sponsor is the Kurogane Corporation." },
        { n: "Which is why Reika ought to be on the VIP barge under a white awning. Instead she is on the Otter Express pier, in rubber boots, holding a megaphone." },
        { c: "reika", e: "neutral", t: "I delegated the awning. The awning will cope." },
        { c: "daigo", e: "happy", t: "Boat three's in the water! Chikuwa's navigating! Wish us luck!" },
        { n: "The horn goes. Reika lifts the megaphone with the calm of a woman who has addressed shareholders." },
        { c: "reika", e: "angry", t: "DAIGO! LEAN INTO THE CORNER! CHIKUWA, DO NOT EAT THE ROPE! WHO TAUGHT YOU TO STEER, A FRIDGE?!" },
        { n: "Up on the VIP barge, several cameras turn this way." },
        { choice: [
          { t: "\"Your father's going to see this photo.\"", aff: 1, then: [
            { c: "reika", e: "happy", t: "Let him. I look magnificent in it. Probably. My hair is doing something regrettable." }
          ] },
          { t: "Stand in front of the cameras for her.", aff: -1, then: [
            { c: "reika", e: "angry", t: "Why? I am not ashamed. ...I am slightly ashamed. Block the one on the left." }
          ] },
          { t: "Grab the other side of the megaphone and yell with her.", aff: 3, then: [
            { n: "Together you scream Daigo round the Shinbashi bend. Reika's voice cracks on 'NOW!' and she laughs so hard she has to hold the railing." }
          ] }
        ] },
        { sfx: "fanfare" },
        { n: "Otter Express finishes third, two boat-lengths behind a hydrofoil and slightly ahead of a ramen stall that entered by accident." },
        { c: "reika", e: "happy", t: "Third is a podium! Kuroganes respect podiums. Ohohoho!" },
        { n: "She presents the trophy to the winners on time, soaking, with perfect posture. On the way back she slips Daigo an envelope marked SPONSOR'S SPECIAL PRIZE." },
        { n: "Inside is a handwritten voucher for 'unlimited takoyaki, Tetsu's boat, until further notice', signed R.K." },
        { c: "reika", e: "blush", t: "Do not tell him who it is from. He will make that face. The grateful face. I cannot cope with the grateful face." }
      ],
      christmas: [
        { bg: "ginza", time: "night" },
        { bgm: "tender" },
        { fx: "sparkle" },
        { n: "Christmas Eve in Upper Ginza. Every terrace is strung with light. A brass band plays carols beside an ice rink nobody is skating on, because the ice is for looking at." },
        { c: "reika", e: "happy", t: "I have reserved the top table at Étoile. Nine courses. A string quartet. A view of the entire bay." },
        { n: "Through the restaurant glass you can see the other tables: couples in good clothes, each person looking at their phone, a string quartet playing to the silence." },
        { c: "reika", e: "neutral", t: "...Is this what you would like?" },
        { choice: [
          { t: "\"Honestly? I'd rather eat outside with you and look at the canals.\"", aff: 4, then: [
            { c: "reika", e: "surprised", t: "Outside. On Christmas Eve. Standing up." },
            { c: "reika", e: "happy", t: "Like peasants. Like happy peasants. Ohohoho! Yes. Yes, I will cancel it." },
            { n: "There is one yakitori cart in all of Upper Ginza, hidden behind the parking lift. Reika buys everything on it and makes the man keep the change." }
          ] },
          { t: "\"It's amazing. Thank you.\"", aff: 1, then: [
            { n: "Nine courses. The quartet plays beautifully. Reika keeps glancing at the window, at the dark canals with their little boat lights far below." },
            { c: "reika", e: "neutral", t: "Shall we walk afterwards? Not for any reason. The food is very... thoughtful. One needs air after thoughtful food." }
          ] },
          { t: "\"Nine courses? I'll go broke on the tip alone.\"", aff: -1, then: [
            { c: "reika", e: "angry", t: "I am paying. Obviously. Do not make tonight about money. Everything else is about money." }
          ] }
        ] },
        { n: "At midnight you end up at the railing, looking down. The canal district is lit up too, in its own way: strings of bulbs on houseboats, a lantern on every bow." },
        { if: "reika_mother", then: [
          { c: "reika", e: "sad", t: "My mother spent her Christmas Eves down there, before me. I like to think some of those lights are hers. Sentimental. I know." }
        ] },
        { c: "reika", e: "blush", t: "Here. Your hands are always red from the ropes. It is unsightly." },
        { n: "Waterproof boat gloves, dark grey, very good. On the cuff of each, in tiny gold thread, someone has stitched an otter. The stitching is uneven." },
        { c: "reika", e: "love", t: "I did it myself. By hand. Like your Granny Ume. Merry Christmas, courier." }
      ],
      newyear: [
        { bg: "shrine", time: "day" },
        { bgm: "town" },
        { n: "New Year at the Sunken Shrine. The torii stands knee-deep in grey water, and visitors wade the last stretch with their shoes in their hands." },
        { c: "reika", e: "neutral", t: "I have never visited a shrine that was not rented for us privately. There are... so many people. And they are all barefoot." },
        { n: "She takes off her shoes, lifts a coat hem worth more than the shrine roof, and wades in with dignity. She makes a noise at the cold that she will later deny." },
        { n: "At the fortune stall, she shakes the box and draws a slip. She reads it. She reads it again." },
        { c: "reika", e: "angry", t: "'Great Misfortune.' This is unacceptable. I wish to speak to the manager." },
        { c: "me", t: "It's a shrine." },
        { c: "reika", e: "angry", t: "Then I shall speak to the god." },
        { choice: [
          { t: "\"Tie it to the rope and leave the bad luck here.\"", aff: 3, then: [
            { n: "She ties it to the fortune rope with a perfect bowline, because she cannot help herself." },
            { c: "reika", e: "happy", t: "There. Let it bother someone else. Ideally a board member." }
          ] },
          { t: "\"Just draw again till you get a good one.\"", aff: -1, then: [
            { c: "reika", e: "angry", t: "Buy my way out of it? ...I was about to do exactly that. That is why it annoys me that you suggested it." }
          ] },
          { t: "\"Swap with me. Mine says 'Blessing'.\"", aff: 2, then: [
            { c: "reika", e: "blush", t: "Absolutely not. Then you would have the misfortune. Who would row the boat?" }
          ] }
        ] },
        { n: "At the offering box she claps twice, bows, and stands with her eyes closed for a long time." },
        { c: "me", t: "What did you wish for?" },
        { c: "reika", e: "neutral", t: "Wishes are confidential. Like board minutes." },
        { c: "reika", e: "blush", t: "...It involved a pier. And a person who stands on it. That is all you are getting." }
      ],
      valentine: [
        { bg: "room", time: "evening" },
        { bgm: "tender" },
        { sfx: "door" },
        { n: "A knock on your cabin door. Three sharp raps, then a fourth, softer, like an apology for the first three." },
        { c: "reika", e: "neutral", t: "Courier. I was passing." },
        { c: "me", t: "Across the roof of a sixty-year-old apartment block in the canal district?" },
        { c: "reika", e: "angry", t: "I pass many roofs. Here." },
        { n: "She holds out a black box with gold lettering from a famous Ginza chocolatier." },
        { c: "reika", e: "neutral", t: "Obligation chocolate. Maison Delacroix. Thirty thousand yen. A purely professional courtesy, for services rendered." },
        { n: "You open it. Nestled in gold foil are six lumpy, lopsided chocolates. One is clearly meant to be an otter. One has a fingerprint in it." },
        { c: "reika", e: "surprised", t: "Those are... I swapped the... I forgot to swap them back." },
        { c: "reika", e: "blush", t: "I made them. Myself. In the Tower kitchen. At three in the morning. The head chef found me and had to sit down." },
        { choice: [
          { t: "Eat the otter first.", aff: 4, then: [
            { c: "me", t: "It's good." },
            { c: "reika", e: "blush", t: "It is lopsided." },
            { c: "me", t: "It's good." },
            { c: "reika", e: "love", t: "...Hmph. Then eat the others. Slowly. I am going to watch you, and you are not allowed to comment on it." }
          ] },
          { t: "\"So these aren't obligation chocolates.\"", aff: 2, then: [
            { c: "reika", e: "angry", t: "They are obligation chocolates! I am obliged! By... by circumstances! Hmph!" },
            { n: "She stands in your doorway, arms folded, ears scarlet, and refuses to leave until you have eaten one." }
          ] },
          { t: "\"Do you still have the Delacroix ones? Those sound amazing.\"", aff: -3, then: [
            { c: "reika", e: "angry", t: "...I ate them. On the water taxi. From nerves. All twelve." },
            { c: "reika", e: "sad", t: "Good evening, courier. Return the box when you are finished. It is a very nice box." }
          ] }
        ] }
      ]
    },

    ripple: [
      { bgm: "sad" },
      { c: "reika", e: "neutral", t: "Courier. You are alive. How nice. I had assumed you had sunk." },
      { c: "reika", e: "angry", t: "Five weeks. Not that I counted. My phone counted. It is a very precise phone." },
      { c: "reika", e: "sad", t: "I went to the market. To the red lantern boat. I ate them alone. They were... fine. Perfectly fine." },
      { c: "reika", e: "sad", t: "I did not enjoy it, being down there without... Never mind." },
      { c: "reika", e: "blush", t: "You are here now. Do not disappear so rudely again. That is not a request." }
    ],
    rumor: "Reika Kurogane told half of Upper Ginza that a certain courier 'should be registered as a navigational hazard', and named {him}.",

    confess: [
      { bg: "crossing", time: "night" },
      { bgm: "tender" },
      { n: "Near the old Hachiko spot, where a bronze dog once sat waiting, someone stands alone on a white zebra stripe with her shoes in her hand." },
      { n: "Grey coat. No gold buttons. Two golden curls, gone slightly wild in the sea air." },
      { show: "reika", e: "neutral" },
      { c: "reika", e: "neutral", t: "You are late. Four minutes. I have been standing on a road. Do you know how strange that is? My feet think I have lost my mind." },
      { if: "reika_takoyaki", then: [
        { n: "In her other hand is a paper boat-tray, still steaming." },
        { c: "reika", e: "blush", t: "Tetsu has moored at the edge of the crossing. I bought six. With coins. Mine." },
        { if: "reika_paid", then: [
          { c: "reika", e: "happy", t: "And this. Eight hundred yen, from the first time. Plus interest. The interest is the takoyaki. I warned you it would be frightening." }
        ] },
        { if: "reika_worked", then: [
          { c: "reika", e: "happy", t: "I worked his griddle this afternoon to pay for them. He says I am improving. He is lying, but kindly." }
        ] }
      ], else: [
        { c: "reika", e: "neutral", t: "I brought nothing. I did not know what one brings to a road." }
      ] },
      { n: "Around you, people stand on the old stripes in the moonlight. The traffic lights are crusted with barnacles. Puddles hold whole pieces of the sky." },
      { c: "reika", e: "sad", t: "Everything I was taught says the city is up there. Where it is dry. Where it is ours." },
      { c: "reika", e: "neutral", t: "And then you made me come down. You did not even try. You simply kept refusing to fetch things for me." },
      { if: "reika_rode_along", then: [
        { c: "reika", e: "blush", t: "I still have the rubber boots from boat three. The blister healed. I was genuinely sorry when it did." }
      ] },
      { if: "reika_challenged", then: [
        { c: "reika", e: "neutral", t: "'Have you ever actually been down there?' you asked. In front of my own model. Nobody had ever asked me a question I could not answer." }
      ] },
      { if: "reika_mother", then: [
        { c: "reika", e: "sad", t: "My mother stood on a pier a kilometre from here and whistled boats home. I found her because of you. I would have lived my whole life above her." },
        { if: "reika_gala", then: [
          { c: "reika", e: "blush", t: "That night by the bins, you asked what nobody knew. I told you about the whistle. You were the first person I ever gave her to." }
        ] }
      ] },
      { if: "reika_own_choice", then: [
        { c: "reika", e: "neutral", t: "And you never once told me what to choose. Do you know how rare that is? Everyone I have ever known wanted to hold the rudder." }
      ] },
      { if: "reika_board", then: [
        { c: "reika", e: "happy", t: "The board hears the full costings in spring. I have learned what a pontoon costs. I am unbearable at dinner. Father pretends not to listen. He listens." }
      ], else: [
        { c: "reika", e: "neutral", t: "The vote is not won. Perhaps it will not be. But I will be in the room when it happens, and I will be on the right side of the table." }
      ] },
      { c: "reika", e: "neutral", t: "They say words spoken here are carried by the sea, and never forgotten." },
      { c: "reika", e: "angry", t: "That is extremely inconvenient for someone with a prepared speech. If I say it wrong, the sea keeps the wrong version forever." },
      { c: "reika", e: "neutral", t: "So. I shall be precise." },
      { c: "reika", e: "neutral", t: "I, Reika Kurogane, being of sound mind and considerable means-" },
      { c: "reika", e: "sad", t: "No. Not like that. Not tonight." },
      { if: "reika_takoyaki", then: [
        { n: "She sets her shoes down on the zebra stripe and the takoyaki on an old traffic bollard, very carefully, as if it were a signed contract." }
      ], else: [
        { n: "She sets her shoes down on the zebra stripe, very carefully, as if they were a signed contract." }
      ] },
      { n: "Then she takes one step forward, out of her own shadow." },
      { if: "reika_name", then: [
        { c: "reika", e: "love", t: "{name}. I am in love with you." }
      ], else: [
        { c: "reika", e: "love", t: "Courier. ...No. {name}. I am in love with you." }
      ] },
      { c: "reika", e: "love", t: "Not as a Kurogane. Not as a project lead. As the girl who tied herself to her own curtains. That one. She loves you, and she is extremely embarrassed about it." },
      { c: "reika", e: "sad", t: "You do not have to answer like a contract. I can bear 'no'. I have been told no by a typhoon and by my father, and I am still standing on a road." },
      { choice: [
        { t: "\"I love you, Reika. Not Kurogane. Reika.\"", aff: 5, then: [
          { c: "reika", e: "surprised", t: "..." },
          { c: "reika", e: "love", t: "Say it again. The sea is listening. I want it to have a good recording." },
          { c: "me", t: "I love you, Reika." }
        ] },
        { t: "\"I've been saying yes since you called me 'courier' on the first day.\"", aff: 5, then: [
          { c: "reika", e: "blush", t: "That is not possible. I was horrible on the first day." },
          { c: "me", t: "You were. I still stopped." },
          { c: "reika", e: "love", t: "...Hmph. You have terrible judgement. I am so grateful for it." }
        ] }
      ] },
      { fx: "pinkflash" },
      { sfx: "heart" },
      { n: "Somewhere across the crossing, two fingers go into someone's mouth. Long, short, short-rising. Every courier on the crossing turns: Granny Ume, calling her boats home." },
      { c: "reika", e: "happy", t: "She is calling us." },
      { c: "reika", e: "love", t: "{name}. Take me back by boat. I shall stand up without announcing it, and we shall both fall in, and I shall not care at all." },
      { n: "She laughs. Not 'Ohohoho'. Just her own laugh, loud as a whistle across water." },
      { bgm: "ending" },
      { c: "reika", e: "blush", t: "But first, kiss me before the tide comes back. That is an order. It is also a request. I am still learning the difference." },
      { n: "You learn it with her. The tide comes back. The sea keeps the recording." }
    ],

    friendEnd: [
      { bg: "crossing", time: "night" },
      { bgm: "tender" },
      { n: "Reika finds you on the crossing near the old police box, shoes in hand, curls coming loose in the sea air." },
      { c: "reika", e: "happy", t: "Courier. You came. Good. I wanted a witness." },
      { c: "reika", e: "neutral", t: "I am going to fight for the canals. Not because of anyone. Because I finally looked at them." },
      { c: "reika", e: "sad", t: "You showed me the city, you know. Most people show me the door, or the bill." },
      { c: "reika", e: "blush", t: "For a while I thought it might become something else. I think it became something I have even less of. A friend." },
      { c: "reika", e: "happy", t: "So. Friend. When the pier is saved, you will bring takoyaki to the ceremony. In a plain box. If anyone asks, they are documents." },
      { n: "She holds out her hand to shake, very formally. Then she changes her mind and hugs you, briefly and badly, like someone who has only read about hugs." },
      { c: "reika", e: "happy", t: "Ohohoho! Tell no one. Good night, courier." },
      { n: "She walks off across the stripes, shoes swinging, and you notice she is whistling. Long, short, short-rising." }
    ],

    endingTitle: "Below the Seawall"
  };

  // =====================================================================
  //  MIO AMANE
  // =====================================================================
  GAME_DATA.girls.mio = {
    id: "mio", name: "Mio", full: "Mio Amane", age: 20, birthday: [9, 21],
    color: "#d98cc8",
    role: "Café Kurage Baker",
    blurb: "Bakes jellyfish melon bread on a houseboat. Apologises to doors. Feeds every cat on the canal.",
    profile: [
      "Runs the morning bake at Café Kurage, a houseboat moored under a bridge whose name nobody remembers.",
      "Feeds eleven canal cats, all named after drowned Yamanote Line stations. The big grey one is Takadanobaba.",
      "Her jellyfish melon bread has been redesigned forty-one times. The tentacles keep falling off.",
      "Wears big headphones that are almost never plugged into anything. 'It's quieter that way.'"
    ],
    stat: "art",
    weekday: "create",
    haunts: { cafe: 0.75, rooftop: 0.35, radio: 0.2 },

    meet: [
      { n: "A small person in a pale blue apron is crouched beside a basket of bread, negotiating with a very large grey cat." },
      { c: "mio", e: "sad", t: "U-um, Takadanobaba, that one's for a customer. P-please. You can have the broken one. It's still good. It just has fewer... legs." },
      { n: "The cat considers the offer, takes the good one, and leaves along a mooring rope with total dignity." },
      { c: "mio", e: "surprised", t: "Oh! Sorry, I'm sorry, were you... did you see that? Please forget that. He doesn't usually win. He usually wins." },
      { choice: [
        { t: "\"Hang on, I'll get it back.\"", aff: 1, then: [
          { n: "You take two steps toward the rope. The cat is already three houseboats away, eating, looking straight at you." },
          { c: "mio", e: "happy", t: "It's okay! He... he earned it, I think. Thank you for trying. Nobody tries." }
        ] },
        { t: "\"Is the bread meant to be a jellyfish?\"", aff: 2, then: [
          { c: "mio", e: "surprised", t: "Y-you could tell? Most people say 'squid'. Or 'sad hand'." },
          { c: "mio", e: "blush", t: "Thank you. Sorry. Thank you." }
        ] },
        { t: "\"Cute. Like the baker.\"", aff: -2, then: [
          { c: "mio", e: "surprised", t: "I-I-I have to check the oven. There's... there is an oven. Somewhere. I have to check it." },
          { n: "She does not move. She is holding the basket in front of her face like a shield." }
        ] }
      ] },
      { c: "mio", e: "neutral", t: "I'm Mio. From Kurage. The café. On the boat. With the jellyfish on the sign. Sorry, you probably knew that from the apron." },
      { c: "mio", e: "neutral", t: "You're {name}... the new courier? Daigo said you were 'fine, a bit tall'. Sorry. That was his review. Not mine." },
      { n: "She holds out a broken melon bread. Three of its tentacles are gone. It is still warm." },
      { c: "mio", e: "happy", t: "This one's free. It's the one with fewer legs. Welcome to the canals." },
      { n: "As she goes, you notice the big headphones around her neck. The cable dangles loose. They are not plugged into anything." }
    ],

    talk: [
      // ---------- tier 0: Acquaintance ----------
      [
        [
          { c: "mio", e: "surprised", t: "Oh! Welcome! I mean, if this is the café. If it's not the café, um... hello." },
          { c: "mio", e: "blush", t: "I say 'welcome' to everything now. I said it to a ferry yesterday. It didn't answer. That was a relief." }
        ],
        [
          { c: "mio", e: "neutral", t: "U-um, do you like sweet things? Or are you a... savoury person? Sorry. That's a weird question. I'm a bread person." },
          { choice: [
            { t: "\"Sweet. Melon bread especially.\"", aff: 2, then: [
              { c: "mio", e: "happy", t: "Oh good. Oh, that's... good. I'll save you one. With all the legs." }
            ] },
            { t: "\"Whatever's cheapest after a shift.\"", aff: 1, then: [
              { c: "mio", e: "happy", t: "Then the broken ones. I'll save you the broken ones. They're exactly the same price as free." }
            ] },
            { t: "\"I'm more interested in the baker.\"", aff: -2, then: [
              { c: "mio", e: "surprised", t: "The... the baker is... very busy. Sorry. She's very... I have dough." },
              { n: "She retreats behind the counter and does not come out for some time." }
            ] }
          ] }
        ],
        [
          { c: "me", t: "Your headphones aren't plugged in." },
          { c: "mio", e: "blush", t: "Oh. These? No. It's just... quieter with them on. People don't talk to you as much." },
          { c: "mio", e: "surprised", t: "I didn't mean you! You can talk to me. I'll take them off. Look. Off. Sorry." }
        ],
        [
          { c: "mio", e: "neutral", t: "Do you... like cats? There are a lot. Around here. Around me, specifically." },
          { choice: [
            { t: "\"Love them. How many do you feed?\"", aff: 2, then: [
              { c: "mio", e: "happy", t: "Eleven! Well, twelve on Fridays. There's a tourist cat. He comes on the ferry." }
            ] },
            { t: "\"I work with an otter. Does that count?\"", aff: 1, then: [
              { c: "mio", e: "neutral", t: "Chikuwa stole a croissant from me once. He made eye contact the whole time. I respected it." }
            ] },
            { t: "\"Not really. They seem kind of mean.\"", aff: -2, then: [
              { c: "mio", e: "sad", t: "Oh. That's... okay. Everyone's allowed." },
              { c: "mio", e: "neutral", t: "...They're not mean. They're just honest. Sorry." }
            ] }
          ] }
        ],
        [
          { n: "An old regular lowers his newspaper. 'Did you hear that Kurage woman last night? Called the seawall a very expensive sulk! Ha!'" },
          { sfx: "cancel" },
          { n: "Behind the counter, Mio drops a spoon. Then a second spoon, picking up the first." },
          { c: "mio", e: "blush", t: "S-sorry! Slippery spoons. The spoons today are very... slippery." }
        ],
        [
          { c: "mio", e: "neutral", t: "I drew the bridge. For the new menu. Does it... look like a bridge? You can say no. Please don't say no." },
          { choice: [
            { t: "\"It looks like THIS bridge. The rust, the gull on the lamp. Everything.\"", aff: 3, then: [
              { c: "mio", e: "surprised", t: "You saw the gull? He's... he's very small. I almost didn't draw him." },
              { c: "mio", e: "happy", t: "He's there every morning. He deserved to be on the menu." }
            ] },
            { t: "\"It's amazing! You should go professional!\"", aff: -1, then: [
              { c: "mio", e: "surprised", t: "P-professional? No, no. Then people would look at it. On purpose." }
            ] },
            { t: "\"Who's the cat in the corner?\"", aff: 2, then: [
              { c: "mio", e: "happy", t: "That's Meguro. He's always in the corner. Of everything. Of life." }
            ] }
          ] }
        ]
      ],
      // ---------- tier 1: Friend ----------
      [
        [
          { c: "mio", e: "happy", t: "Attempt thirty-four. The tentacles held!" },
          { c: "mio", e: "sad", t: "...Until I picked it up. Then they let go. All at once. Like they'd discussed it." }
        ],
        [
          { c: "mio", e: "neutral", t: "Do you... ever listen to Radio Minamo? At night? I'm just... doing a survey. For the café. A bread survey." },
          { choice: [
            { t: "\"Every night. DJ Kurage is hilarious.\"", aff: 2, then: [
              { c: "mio", e: "blush", t: "You think she's funny? Not... not too much? Not trying too hard?" },
              { c: "mio", e: "happy", t: "Okay. Okay! That's... good. For the survey." }
            ] },
            { t: "\"She's all right. A bit loud.\"", aff: 0, then: [
              { c: "mio", e: "sad", t: "Loud. Yes. She is... loud. Sorry. I agree. I think I agree." }
            ] },
            { t: "\"I bet she's nothing like she sounds in real life.\"", aff: 1, then: [
              { c: "mio", e: "surprised", t: "W-what makes you say that?" },
              { c: "mio", e: "neutral", t: "...Probably she's very ordinary. And bad at talking to people. Probably. I'd imagine." }
            ] }
          ] }
        ],
        [
          { c: "mio", e: "neutral", t: "Granny Ume buys six melon bread every Monday. She says they're 'for the boys'." },
          { c: "mio", e: "happy", t: "Then she sits on the bridge and eats all six. In a row. Looking at the water. I've seen her. I'll never tell." }
        ],
        [
          { c: "mio", e: "neutral", t: "When you go up on the roofs with your sketchbook... what do you draw? I see you sometimes. From the boat. Not on purpose." },
          { choice: [
            { t: "\"The canals around five. When the light goes flat and gold.\"", aff: 2, then: [
              { c: "mio", e: "happy", t: "Five! The gold hour. The water looks like it's been buttered. ...That's a baker thing to say. Sorry." }
            ] },
            { t: "\"Mostly I busk. Badly.\"", aff: 1, then: [
              { c: "mio", e: "happy", t: "I heard. The seagulls sang along. That's... that's a kind of success." }
            ] },
            { t: "\"Want a private viewing sometime?\"", aff: -1, then: [
              { c: "mio", e: "surprised", t: "P-private? Um. Maybe public. Lots of public. With a cat present." }
            ] }
          ] }
        ],
        [
          { c: "mio", e: "blush", t: "I apologised to a door today. It wasn't even closed." },
          { c: "mio", e: "neutral", t: "In my defence, it was standing there very... judgmentally. Like a door with a pension." },
          { n: "She laughs, quick and sharp, then hears herself and hides behind a tray." }
        ],
        [
          { c: "mio", e: "neutral", t: "When the typhoon warnings go up, the café has to move to the sheltered mooring. Last year I tied it to a lamp post. The lamp post left." },
          { choice: [
            { t: "\"Call me next time. I'll help you move her.\"", aff: 3, then: [
              { c: "mio", e: "surprised", t: "You'd... come? In a typhoon? For a bread boat?" },
              { c: "mio", e: "blush", t: "I'll make you... so much bread. An unsafe amount." }
            ] },
            { t: "\"The lamp post LEFT?\"", aff: 1, then: [
              { c: "mio", e: "happy", t: "It was very rusty. We found it two canals over, in a tree. It looked happier." }
            ] },
            { t: "\"Why not just close up for the season?\"", aff: -1, then: [
              { c: "mio", e: "sad", t: "Because the people who come in typhoon season are the ones who don't have anywhere else. Sorry. That came out serious." }
            ] }
          ] }
        ]
      ],
      // ---------- tier 2: Close ----------
      [
        [
          { if: "mio_revealed", then: [
            { c: "mio", e: "blush", t: "Did you listen last night? Was the bit about the seagull union okay? Too long? I can't believe I'm asking this to a face." }
          ], else: [
            { c: "mio", e: "neutral", t: "Did you hear Radio Minamo last night? The bit about the seagull union? I just... liked it. A normal amount." }
          ] },
          { c: "mio", e: "happy", t: "'Seagulls of Tokyo, you have nothing to lose but your chips.' ...Sorry. It was funnier at midnight." }
        ],
        [
          { c: "mio", e: "neutral", t: "If you could live anywhere in the city... anywhere at all... where would it be?" },
          { choice: [
            { t: "\"Somewhere I can see the water from bed.\"", aff: 2, then: [
              { c: "mio", e: "happy", t: "The café has that. The porthole's right by my pillow. Sometimes a fish looks in. We're friends now. Sort of." }
            ] },
            { t: "\"Up in Ginza. Dry feet forever.\"", aff: -1, then: [
              { c: "mio", e: "sad", t: "Oh. That's... reasonable. Dry is nice. I'd miss you. I mean I'd miss... wet feet. For you." }
            ] },
            { t: "\"Where would you live?\"", aff: 3, then: [
              { c: "mio", e: "surprised", t: "Me? Um. On top of the tallest tower. With a window on every side. Talking to the whole city, and nobody seeing me do it." },
              { c: "mio", e: "blush", t: "...That's a weird answer. Ignore that. A boat. A normal boat." }
            ] }
          ] }
        ],
        [
          { n: "Mio opens a battered notebook. Each page holds a cat: name, station, distinguishing marks, crimes." },
          { c: "mio", e: "happy", t: "The census. Gotanda: white socks, hates water, steals hairclips. Ebisu: one fang, sings at dawn. Takadanobaba: yes." },
          { c: "mio", e: "neutral", t: "Someone should know exactly who lives here. Even the small ones. Especially the small ones." }
        ],
        [
          { c: "mio", e: "neutral", t: "Can you try this? New flavour. Yuzu and squid ink. It's black. It's supposed to be black. Please eat it before you look at it." },
          { choice: [
            { t: "Eat it. It's genuinely great.", aff: 2, then: [
              { c: "mio", e: "happy", t: "Really? Really really? Okay. Okay! It's going on the menu. Next to the normal ones. For brave people." }
            ] },
            { t: "\"It looks like a crime scene.\"", aff: 1, then: [
              { c: "mio", e: "happy", t: "It does! I named it 'Evidence'! Granny Ume wouldn't let me put that on the sign." }
            ] },
            { t: "\"Maybe stick to the normal ones?\"", aff: -1, then: [
              { c: "mio", e: "sad", t: "Oh. Yes. You're right. The normal ones. Sorry." },
              { n: "She sets the black bun aside very gently, the way you would put down a bird." }
            ] }
          ] }
        ],
        [
          { c: "mio", e: "blush", t: "I don't stammer when I talk to cats. Or the oven. Or... um. To you, a bit less. Than before." },
          { c: "mio", e: "surprised", t: "I noticed. Did you notice? Don't answer that. If you answer, I'll start again." }
        ],
        [
          { c: "mio", e: "neutral", t: "Do you think people can be... two different people? Like, one at work and one... somewhere else?" },
          { choice: [
            { t: "\"Everyone's a bit different depending on who's listening.\"", aff: 2, then: [
              { c: "mio", e: "neutral", t: "Depending who's listening. Yes. That's... that's exactly it." }
            ] },
            { t: "\"No. Either you're brave or you aren't.\"", aff: -3, then: [
              { c: "mio", e: "sad", t: "...Oh." },
              { c: "mio", e: "sad", t: "Then I'm probably... the second one. Sorry. I'll go and check the oven." }
            ] },
            { t: "\"Which of the two would you rather be?\"", aff: 3, then: [
              { c: "mio", e: "surprised", t: "..." },
              { c: "mio", e: "blush", t: "Both. At the same time. In the same room. Is that greedy?" }
            ] }
          ] }
        ]
      ],
      // ---------- tier 3: Crush ----------
      [
        [
          { n: "Waiting on the seat of your boat is a paper bag. Inside, a melon bread with a frowning sugar face and a tiny otter jacket piped in icing." },
          { c: "mio", e: "blush", t: "It's... it's you. Don't eat the face first. Actually, eat the face first. I don't want to watch you eat around it." }
        ],
        [
          { c: "mio", e: "blush", t: "When you say my name I forget the next word. Every time. It's very inconvenient. I lost a whole sentence on Tuesday." },
          { choice: [
            { t: "\"Mio.\"", aff: 2, then: [
              { c: "mio", e: "surprised", t: "..." },
              { c: "mio", e: "blush", t: "See?! Gone! There was a sentence there!" }
            ] },
            { t: "\"I'll call you 'Baker' until you build a tolerance.\"", aff: 3, then: [
              { c: "mio", e: "happy", t: "No! No... I like it. My name. When you... Okay. Slowly. Build me up slowly." }
            ] },
            { t: "\"Mio, Mio, Mio, Mio.\"", aff: -1, then: [
              { c: "mio", e: "angry", t: "That's... that's cheating! You can't just... that's four sentences I've lost!" }
            ] }
          ] }
        ],
        [
          { if: "mio_revealed", then: [
            { c: "mio", e: "neutral", t: "Hey. Courier. Yes, you, with the face. You owe me two cassettes and an apology for the state of your hair." },
            { c: "mio", e: "surprised", t: "..." },
            { c: "mio", e: "blush", t: "That was her! That was Kurage! She came out! I'm so sorry. I don't know what happened. I felt brave for one second and it was horrible." }
          ], else: [
            { c: "mio", e: "neutral", t: "Do you ever... feel like there's a louder version of you? Waiting? For a bit of dark?" },
            { c: "mio", e: "blush", t: "Sorry. That was a strange thing to say before lunch." }
          ] }
        ],
        [
          { n: "Later, the two of you sit on a roof ledge watching the canals go gold. There is a polite, careful gap between you." },
          { c: "mio", e: "blush", t: "Can I... sit closer? For warmth. ...It's not cold. Never mind." },
          { choice: [
            { t: "Shift over a little. Say nothing.", aff: 3, then: [
              { n: "She closes the gap by exactly one hand's width, and stays there until the lights come on across the water." }
            ] },
            { t: "\"It's twenty-six degrees, Mio.\"", aff: 1, then: [
              { c: "mio", e: "angry", t: "I KNOW. Let me have this." },
              { n: "She shuffles over anyway, scowling at the sunset as if it were its fault." }
            ] },
            { t: "Pull her right against your side.", aff: -1, then: [
              { c: "mio", e: "surprised", t: "!" },
              { n: "Mio goes stiff as a mooring post. After a while she relaxes about four percent." }
            ] }
          ] }
        ],
        [
          { n: "Mio's sketchbook falls open on the café counter. The page is you: asleep in your boat at the café mooring, mouth open, Takadanobaba sitting on your chest." },
          { c: "mio", e: "surprised", t: "That's... a cat study. The cat is the subject. You're... the background." },
          { c: "mio", e: "blush", t: "There are eleven more pages. Of background. Please give it back." }
        ],
        [
          { c: "mio", e: "sad", t: "If Radio Minamo stopped... like, forever... would you miss it?" },
          { choice: [
            { t: "\"I'd miss the voice. But I'd miss the person behind it more.\"", aff: 3, then: [
              { c: "mio", e: "surprised", t: "The person. Yes. The... behind person." },
              { c: "mio", e: "blush", t: "I think she'd be glad you said that. Whoever she is." }
            ] },
            { t: "\"The whole city would. It's the only voice everyone trusts.\"", aff: 1, then: [
              { c: "mio", e: "sad", t: "That's... a lot of people to let down. Sorry. Hypothetically." }
            ] },
            { t: "\"Eh. Someone else would start a station.\"", aff: -2, then: [
              { c: "mio", e: "sad", t: "Yes. Probably. Someone better." }
            ] }
          ] }
        ]
      ],
      // ---------- tier 4: In Love ----------
      [
        [
          { c: "mio", e: "love", t: "{name}, I l- I l... I like your jacket." },
          { c: "mio", e: "blush", t: "That's not what I was going to say. Give me a minute. Give me a year." }
        ],
        [
          { c: "mio", e: "neutral", t: "I've been thinking. If we... if we ever had a boat. Together. Hypothetically. Would it have an oven or an engine?" },
          { choice: [
            { t: "\"Both. A delivery bakery. Bread to every roof in the city.\"", aff: 3, then: [
              { c: "mio", e: "love", t: "Warm bread on the morning tide. With an otter on the side. Oh no. I want that so badly." }
            ] },
            { t: "\"Engine. Bread doesn't steer.\"", aff: 1, then: [
              { c: "mio", e: "angry", t: "Not with that attitude it doesn't." }
            ] },
            { t: "\"Why hypothetically? Let's buy one tomorrow.\"", aff: -1, then: [
              { c: "mio", e: "surprised", t: "T-tomorrow? I... I meant very hypothetically. Like, in a poem. Slow down. Please. Sorry. Slowly." }
            ] }
          ] }
        ],
        [
          { n: "Mio is humming as she shapes dough. It is the Radio Minamo jingle. She doesn't stop when she sees you." },
          { c: "mio", e: "happy", t: "I used to hide it. The humming. Now I don't. Granny Ume says it makes the bread rise faster." },
          { c: "mio", e: "love", t: "I think it's because you're here. The bread knows." }
        ],
        [
          { c: "mio", e: "blush", t: "Can I hold your hand? I'm asking out loud. With words. I practised the words." },
          { choice: [
            { t: "Hold out your hand.", aff: 3, then: [
              { n: "Her hand is warm and floury. She holds on with complete seriousness, like someone carrying a full tray." },
              { c: "mio", e: "love", t: "Okay. Okay. I'm doing it. Look. Look at me doing it." }
            ] },
            { t: "\"You never need to ask.\"", aff: 2, then: [
              { c: "mio", e: "neutral", t: "I like asking. It's... practice. For bigger things." }
            ] },
            { t: "\"Only if you say please in the DJ voice.\"", aff: -1, then: [
              { c: "mio", e: "sad", t: "...I asked as me, though. I wanted it to be me who asked." }
            ] }
          ] }
        ],
        [
          { c: "mio", e: "neutral", t: "I said 'no' to a customer today. He wanted the last jellyfish, and I'd saved it for you." },
          { c: "mio", e: "happy", t: "I didn't even say sorry. I said 'no, that one's spoken for.' He looked so shocked. I looked so shocked." },
          { c: "mio", e: "love", t: "Spoken for. I liked saying that. I might say it about other things." }
        ],
        [
          { c: "mio", e: "love", t: "When I talk on the radio, I picture someone listening. One person. It used to be my grandpa. It's been you for a while now." },
          { choice: [
            { t: "\"I'm always listening.\"", aff: 3, then: [
              { c: "mio", e: "blush", t: "I know. You're the only one who laughs a second early. I can't hear you. I can just tell." }
            ] },
            { t: "\"Then say something just for me next time.\"", aff: 1, then: [
              { c: "mio", e: "neutral", t: "No. The things just for you... I'm saving those for your face." }
            ] },
            { t: "\"Is that why the show's been so soppy lately?\"", aff: -1, then: [
              { c: "mio", e: "angry", t: "It is NOT soppy! It's... emotionally available! There's a difference! ...Is it soppy?" }
            ] }
          ] }
        ]
      ]
    ],

    weekdayTalk: [
      [
        { n: "On a laundry-strung rooftop, Mio is sketching three cats asleep in a crate of lettuce. She looks over at your page." },
        { c: "mio", e: "surprised", t: "You draw water like it's moving. How do you... sorry. I'll just... watch. Quietly." },
        { stat: { art: 2 } }
      ],
      [
        { n: "You are busking on the rooftop when someone drops a coin in your hat, then turns and walks away very fast. Lilac bob. Pale blue apron." },
        { c: "mio", e: "blush", t: "That wasn't me! That was a... different baker!" }
      ],
      [
        { c: "mio", e: "neutral", t: "Your horizon's tilted. Sorry. Unless that's on purpose. Then it's... brave. Very brave horizon." },
        { stat: { art: 1 } }
      ],
      [
        { n: "Mio sits down beside you on the roof ledge without a word and puts a pencil on your sketchbook. A soft 2B, sharpened with a knife." },
        { c: "mio", e: "happy", t: "For shadows. Your shadows are too... polite. Shadows should be a bit rude." },
        { stat: { art: 2 } }
      ],
      [
        { n: "A tourist from Upper Ginza offers you three hundred yen for your sketch of the bridges. Before you answer, Mio steps in." },
        { c: "mio", e: "neutral", t: "Three thousand. It's a limited edition. He's going to be famous. Probably. In about a year." },
        { money: 3000 },
        { c: "mio", e: "surprised", t: "...Oh no. I talked to a stranger. I need to lie down on the gravel." }
      ],
      [
        { n: "Mio is pegging tea towels on the rooftop lines, headphones on, humming the Radio Minamo jingle. She sees you and stops so fast she drops the pegs." },
        { c: "mio", e: "blush", t: "Hello! I was humming a... generic tune. A tune everyone hums. Public domain." }
      ]
    ],

    gifts: {
      love: ["plush", "catfood", "cassette", "r_cassette", "r_musicbox"],
      like: ["vinyl", "scarf", "book", "flowers", "starchart", "r_camera", "r_toy", "r_photo"],
      dislike: ["perfume", "goggles", "wrench", "r_helmet"],
      lines: {
        love: [
          "Oh. Oh no. I'm going to cry on it. Sorry. Happy crying. Is that allowed? It's allowed.",
          "How did you know? Have you been... listening? To me? Like, actually listening?",
          "I'm going to keep this forever. Is that weird? I'm keeping it forever anyway."
        ],
        like: [
          "Thank you! I'll put it next to the oven. That's where I keep the important things.",
          "For me? That's very... thank you. Sorry. I mean thank you. Not sorry. Thank you."
        ],
        neutral: [
          "Oh! Thank you... um. It's very... thank you.",
          "I'll find a good place for it. A safe place. Away from Takadanobaba."
        ],
        dislike: [
          "Oh... um. Thank you. It's very... strong. I'm sure it's for someone braver than me.",
          "I-I don't really... sorry. That's rude. Thank you. Sorry. I'll give it to a cat. No. Sorry."
        ],
        birthday: [
          "You knew my birthday? Even Granny Ume forgets, and she forgets on purpose so she can make a fuss later.",
          "Nobody's ever... um. I'm going to bake you something. Three somethings. Thank you. Happy my birthday."
        ]
      }
    },

    dates: {
      spots: { rooftop: 2, observatory: 2, cinema: 1, shrine: 1, wheel: 0, market: 0, divepoint: -1, ginza: -1, arcade: -2 },
      arrive: {
        2: [
          "Oh... I love it here. Can we just stay? Until the tide turns?",
          "You picked here? You... pay attention. That's dangerous. Thank you."
        ],
        1: [
          "This is nice. Quiet-ish. I can hear myself think. Sorry, that's a strange thing to like.",
          "I've wanted to come here, but not alone. So... thanks for not being alone. With me."
        ],
        0: [
          "Okay! Um. Okay. It's a place. I'm having fun. I'm going to have fun.",
          "Lots of people... it's fine. If I hold your sleeve, that's not a thing, right?"
        ],
        "-1": [
          "It's very shiny. I feel like my apron is showing. I'm not wearing my apron.",
          "Um. I'll try. I'm trying. This is me, trying."
        ],
        "-2": [
          "It's so loud. Sorry, can we stand near the wall? The very wall?",
          "So many lights... I think a machine just shouted at me. Did it shout at you?"
        ]
      },
      questions: [
        { q: "U-um... what's your favourite time of day? On the water, I mean.", e: "neutral", a: [
          { t: "Five a.m., when the bakery boats go out.", v: 2, r: "You've seen us? The bread boats? We wave at couriers. Nobody waves back. I'll wave harder.", re: "happy" },
          { t: "Midnight, when the radio's on.", v: 1, r: "M-midnight. Yes. A good time. For radio. I've heard.", re: "blush" },
          { t: "Noon. When everything's busy.", v: 0, r: "Busy is nice. For other people. I like watching busy from a window.", re: "neutral" }
        ] },
        { q: "Is it okay, do you think... to be quiet? Like, all the time?", e: "sad", a: [
          { t: "Quiet people notice the most. That's worth a lot.", v: 2, r: "...I notice everything. It's exhausting. Thank you for saying it's worth something.", re: "love" },
          { t: "You should speak up more. You'd surprise yourself.", v: -2, r: "S-sorry. I'll try. I'm trying right now. Is this louder? This feels louder.", re: "sad" },
          { t: "It's fine. I'll talk enough for both of us.", v: 1, r: "Okay. You talk, I'll nod. I'm a very good nodder. Professional level.", re: "happy" }
        ] },
        { q: "If you were a canal cat, which one would you be?", e: "happy", a: [
          { t: "Takadanobaba. Fat, smug, always winning.", v: 1, r: "He would hate that you said that. He would also agree.", re: "happy" },
          { t: "Meguro. Sits in corners, watches everyone, says nothing.", v: 2, r: "That's... that's me. Meguro's me. Oh. We'd be in the same corner.", re: "blush" },
          { t: "I'm more of a dog person.", v: -1, r: "Oh. That's okay. Dogs are... loud. Sorry. They're fine.", re: "sad" }
        ] },
        { q: "What's the bravest thing you've ever done?", e: "neutral", a: [
          { t: "Moved to a drowned city where I didn't know a soul.", v: 2, r: "That's so brave. I've lived here my whole life and I'm still scared of the ferry ticket man.", re: "surprised" },
          { t: "Ate Daigo's cooking.", v: 1, r: "Oh no. The curry? The blue curry? ...You're a hero.", re: "happy" },
          { t: "Talking to you right now.", v: -1, r: "D-don't make it a thing! Now I'm thinking about you thinking about it.", re: "surprised" }
        ] },
        { q: "If you could make one thing that nobody ever saw... what would it be?", e: "neutral", a: [
          { t: "A map of the city as it is now. Every canal, every roof.", v: 2, r: "Nobody's made that. The old maps all have streets. Someone should draw it how it is.", re: "love" },
          { t: "I'd only make something if people could see it.", v: -1, r: "Oh. Yes. That makes sense. For most people.", re: "sad" },
          { t: "Honestly? A really good sandwich.", v: 1, r: "That's a real answer! That's art! Bread is art! Sorry. I feel strongly.", re: "happy" }
        ] },
        { q: "Have you ever said something you meant... but only to a machine? Like a voicemail? Or a tape?", e: "blush", a: [
          { t: "Every voicemail I've ever left my mum.", v: 2, r: "Yes. Machines are easier. They don't make a face while you're still talking.", re: "neutral" },
          { t: "No. If I mean it, I say it to their face.", v: -1, r: "That must be nice. Being like that.", re: "sad" },
          { t: "Once. I recorded a song for someone and never sent it.", v: 1, r: "Never sent... I understand that so much it hurts a bit.", re: "sad" }
        ] },
        { q: "What do you think DJ Kurage looks like?", e: "neutral", a: [
          { t: "Tall. Sunglasses. Leather jacket. Terrifying.", v: 1, r: "Ha. Ha ha. Yes. Probably. Terrifying. ...Ha.", re: "happy" },
          { t: "Probably someone really ordinary. That's what makes her good.", v: 2, r: "Ordinary. You think ordinary is... good?", re: "surprised" },
          { t: "Who cares? It's just a voice.", v: -2, r: "J-just a voice. Yes. Of course. ...Sorry. I need a second.", re: "sad" }
        ] },
        { q: "What's the best thing to eat on a rainy day?", e: "happy", a: [
          { t: "Warm melon bread, on a boat, with rain on the roof.", v: 2, r: "Yes! That's the correct answer! That's the only answer! I'll make the rain myself if I have to.", re: "happy" },
          { t: "Hot curry from the ferry market.", v: 1, r: "The boat with the yellow flag? They put a whole boiled egg in. Like a little moon.", re: "neutral" },
          { t: "Nothing. I skip meals when it rains.", v: -1, r: "Please don't. I'll deliver to you. That's backwards. I don't care. I'll do it.", re: "sad" }
        ] },
        { q: "Do you get scared? Of anything?", e: "sad", a: [
          { t: "Losing places I love. This city's already lost so much.", v: 2, r: "Me too. Every time a notice goes up on a bridge, I can't breathe properly.", re: "sad" },
          { t: "Typhoons. The wind in the empty towers.", v: 1, r: "It sounds like someone singing very badly. I hum back. It helps. A bit.", re: "neutral" },
          { t: "Nope. Nothing.", v: -1, r: "Oh. I'm scared of most things. Sorry. That was a lot of information.", re: "sad" }
        ] },
        { q: "If the café had to move... like, far... would you still come?", e: "sad", a: [
          { t: "I'd find it. I'm a courier. Finding things is the job.", v: 2, r: "...Okay. Then I'll leave a trail. Of crumbs. Like a fairy tale, but wetter.", re: "love" },
          { t: "Depends how far.", v: -1, r: "Right. Of course. That's sensible. Sorry.", re: "sad" },
          { t: "Sure, if the bread's still good.", v: 0, r: "It'll be better. Sad bread is very good bread. Scientifically.", re: "neutral" }
        ] },
        { q: "Do you think you can be braver... when no one can see you?", e: "neutral", a: [
          { t: "Yes. And it still counts as brave.", v: 2, r: "It still counts. Can you... say that again sometime? When I need it?", re: "love" },
          { t: "No. That's just hiding.", v: -2, r: "...Oh. Right. Hiding. Yes.", re: "sad" },
          { t: "Maybe. But it sounds lonely.", v: 1, r: "It is, a bit. Like talking in a big room with the lights off.", re: "sad" }
        ] },
        { q: "Can I... draw you? Sometime? You don't have to sit still. Well. A bit still.", e: "blush", a: [
          { t: "Only if I get to draw you back.", v: 2, r: "That's fair. That's terrifying. Okay. A trade.", re: "blush" },
          { t: "Sure. Make me look handsome.", v: 1, r: "I only draw what I see. ...So that's fine, then. Oh no. I said that out loud.", re: "surprised" },
          { t: "No way. I hate being looked at.", v: -1, r: "Me too. Sorry. I'll draw the back of your head. Very respectfully.", re: "sad" }
        ] },
        { q: "What's your favourite song? Sorry. That's a big question. You can answer small.", e: "neutral", a: [
          { t: "Anything old, off a scratchy pre-flood tape.", v: 2, r: "The hiss is the best part. It's like hearing the past breathe.", re: "happy" },
          { t: "Whatever's on Radio Minamo that night.", v: 1, r: "That's... that's trusting. Of you. Of her. She'd like that.", re: "blush" },
          { t: "I don't really listen to music.", v: -1, r: "Oh. That's okay. I'll... hum less. Around you.", re: "sad" }
        ] }
      ],
      end: {
        great: [
          "Today was... I'm going to remember all of it. Even the bits where I was weird. Especially those.",
          "Thank you for today. I didn't apologise once in the last hour. Did you notice? ...I just ruined it."
        ],
        good: [
          "That was nice! Really nice. I'll see you at the café? You know where it is. It's a boat. Sorry.",
          "Thank you for today. I'll think about it all night. A normal amount."
        ],
        bad: [
          "I think I'm going to go home. It's not you. It's... a bit you. Sorry.",
          "I'm sorry I was so quiet. I'll do better. Maybe. Good night."
        ]
      }
    },

    phone: {
      hello: [
        "H-hello? Café Kurage, Mio speaking... oh! It's you. Sorry, I always answer like that.",
        "Hello? Sorry. I had flour on my hands. Now it's on my phone. Hi."
      ],
      accept: [
        "Yes! I mean... yes. Okay. I'll be there. I'll be early. I'm always early. Sorry.",
        "Okay. Okay! I'll wear the shoes that don't squeak.",
        "Yes please. I mean, yes. Not please. Both."
      ],
      decline: [
        "I'm so sorry... I have the morning bake. The dough doesn't believe in weekends.",
        "I can't this time. Sorry. Sorry! Ask me again? Please?",
        "I have a... a thing that night. A job thing. Not a café thing. Never mind!"
      ],
      chat: [
        "Takadanobaba got into the flour sack today. He's a ghost now. A very proud ghost.",
        "Did you hear Radio Minamo last night? N-no reason. I just wanted to know if you liked it.",
        "The tide was so low this morning I saw the top of a vending machine. Coral on the buttons. Like someone's still choosing."
      ]
    },

    invite: {
      accept: [
        "M-me? With you? Yes. Yes. I'll need something to wear. And a new heart. This one's going very fast.",
        "Okay! I'll ask Granny Ume to watch the cats. She'll say no and then do it anyway."
      ],
      decline: [
        "I have to work that night. A night thing. I'm so sorry. I'll... think about you. Have fun.",
        "Sorry... I already said yes to someone. I didn't know how to say no. I'm bad at no."
      ]
    },

    events: [
      // ------------------------------------------------------------------
      { id: "mio_1", title: "Attempt Forty-One", where: "cafe", minAff: 10, stats: null, after: null,
        script: [
          { bg: "cafe", time: "day" },
          { bgm: "town" },
          { n: "Café Kurage is a long, low houseboat moored under a rusty bridge: six tables, a counter, portholes at water level, and an oven older than the flood." },
          { n: "Behind the counter, Mio stands over a tray of melon bread with the expression of someone defusing a bomb." },
          { c: "mio", e: "surprised", t: "Oh! {name}. Hello. Sorry. Don't move. Don't breathe near the tray. They're... fragile." },
          { n: "Each bun is a jellyfish: a domed, crackled cookie crust for the bell and piped-dough tentacles underneath. Most of the tentacles have fallen off." },
          { c: "mio", e: "sad", t: "Attempt forty-one. The tentacles keep detaching. In the oven. Like they want to leave. Honestly, I understand them." },
          { c: "mio", e: "neutral", t: "Can you taste one? And tell me what's wrong? Honestly. But... gentle-honest. Sorry." },
          { choice: [
            { t: "\"It's perfect. Don't change a thing.\"", aff: -1, then: [
              { c: "mio", e: "sad", t: "...But the legs fell off." },
              { c: "mio", e: "neutral", t: "You don't have to be nice. Granny Ume says they look like sad hands. She isn't wrong." },
              { c: "me", t: "...Maybe bake the legs separately and stick them on after?" }
            ] },
            { t: "\"Bake the tentacles separately. Attach them after with icing.\"", aff: 3, then: [
              { c: "mio", e: "surprised", t: "Oh. OH. Like a prosthetic. For bread." },
              { n: "She writes it on her forearm in biro. Her notebook is under a cat." }
            ] },
            { t: "\"Why does it have to be a jellyfish?\"", aff: 2, then: [
              { c: "mio", e: "blush", t: "Because the café's called Kurage. And jellyfish don't swim against anything. They drift, and glow, and nobody expects them to talk." },
              { c: "mio", e: "sad", t: "...Sorry. That was a lot, for a bun." },
              { c: "me", t: "Could you bake the legs separately? Stick them on after?" }
            ] }
          ] },
          { c: "mio", e: "neutral", t: "My grandpa used to say you can't fix a thing by staring at it. You have to put your hands in it." },
          { n: "So you both put your hands in it. Flour on the counter, flour on the cat, flour on your otter jacket. The oven ticks." },
          { sfx: "chime" },
          { n: "The new batch comes out. Of six jellyfish, five still have every tentacle." },
          { c: "mio", e: "happy", t: "FIVE! Five with legs! It's a medical miracle! Somebody call the papers! The bread is walking!" },
          { n: "For a second her voice is completely different: loud, quick, delighted, sure of itself. Then she hears it and hides behind the tray." },
          { c: "mio", e: "blush", t: "Sorry. That was... loud. I don't know where that came from." },
          { n: "Outside the porthole a canal cat meows. Mio gives it the sixth jellyfish, the one with no legs at all, and watches it eat with enormous tenderness." },
          { flag: "mio_bread" }
        ] },

      // ------------------------------------------------------------------
      { id: "mio_2", title: "The Canal Cat Census", where: "rooftop", minAff: 22, stats: { art: 15 }, after: "mio_1",
        script: [
          { bg: "rooftop", time: "evening" },
          { bgm: "town" },
          { n: "At dusk on the rooftop farm, Mio is sitting between the tomato beds with a notebook, a pair of binoculars and a bag of dried sardines." },
          { c: "mio", e: "surprised", t: "Oh! You found me. I'm counting. The cats. Every month. Someone should know how many there are." },
          { c: "mio", e: "neutral", t: "Eleven last month. They're named after the old train stations. The underwater ones. Ebisu, Meguro, Shinagawa, Gotanda..." },
          { c: "mio", e: "happy", t: "And Takadanobaba. The big grey one. He's... a lot of station." },
          { n: "She hands you the notebook. Page after page of quick ink sketches: cats mid-stretch, mid-yawn, mid-crime. They are very good." },
          { choice: [
            { t: "\"Mio, these are gallery good.\"", aff: 1, then: [
              { c: "mio", e: "blush", t: "G-gallery? No. No no. They're just cats. Thank you. Sorry. Thank you." },
              { n: "She takes the notebook back a little too quickly." }
            ] },
            { t: "\"You drew Meguro with one ear flatter than the other. He really does that.\"", aff: 3, then: [
              { c: "mio", e: "surprised", t: "You noticed? Nobody notices Meguro. He likes it that way." },
              { c: "mio", e: "blush", t: "He's sort of like me. Sorry. That's a weird thing to say about a cat." }
            ] },
            { t: "\"Let me try one. I'll take Takadanobaba.\"", aff: 2, stat: { art: 2 }, then: [
              { n: "You sketch the big grey cat as he sleeps in a crate of lettuce. Mio leans over your shoulder." },
              { c: "mio", e: "happy", t: "You made him look kind. He isn't kind. But it's nice that you think so." }
            ] }
          ] },
          { n: "Mio lifts the binoculars and counts. Her lips move. She counts again." },
          { c: "mio", e: "surprised", t: "Gotanda. Where's Gotanda? Little black one, white socks... there! On the vending machine by the old Lawson sign! The tide's coming up!" },
          { bg: "divepoint", time: "evening" },
          { n: "You take the boat. Mio comes too, gripping the side with both hands." },
          { n: "The vending machine stands chest-deep in the canal, its glass furred with coral. A faded can of melon soda is still visible inside, waiting for a customer from 2049." },
          { n: "On top, a small black cat with white socks is pressed flat, glaring at the rising water as though it had personally insulted her." },
          { choice: [
            { t: "Grab her quickly before the tide gets higher.", aff: -1, then: [
              { sfx: "cancel" },
              { n: "Gotanda opens your hand with four precise claws and leaps into the boat on her own, entirely on her terms." },
              { c: "mio", e: "sad", t: "Your hand! Sorry. Sorry on her behalf. She's very... independent." }
            ] },
            { t: "\"You call her. She knows you.\"", aff: 4, flag: "mio_called_cat", then: [
              { n: "Mio leans out over the water. When she speaks, her voice drops: low, warm, unhurried, with a smile in it you have never heard from her." },
              { c: "mio", e: "neutral", t: "Okay, Gotanda. Here's the deal. You come to me, you get two sardines, and nobody tells Takadanobaba you needed rescuing." },
              { n: "Gotanda thinks about it, then steps neatly across into Mio's arms. The voice is strange. Familiar, somehow, though you can't place it." }
            ] },
            { t: "Toss a sardine into the boat.", aff: 2, then: [
              { n: "Gotanda looks at the sardine, at the water, at you. She jumps. She lands. She eats. Diplomacy." },
              { c: "mio", e: "happy", t: "Bribery! That's... that's basically how the whole city works." }
            ] }
          ] },
          { bg: "rooftop", time: "night" },
          { n: "Back on the roof, Gotanda falls asleep in Mio's lap. From an open window below, someone is playing a cassette tape of last night's Radio Minamo." },
          { bgm: "radio" },
          { c: "kurage", t: "Good evening, drifters. Tide's coming in, the moon's showing off, and someone on the Mitsukoshi roof is growing tomatoes the size of my ego. Respect." },
          { n: "Mio goes very still. She pulls her headphones up over her ears, though they are not plugged into anything." },
          { c: "mio", e: "sad", t: "People... tape her? I didn't know people taped her." },
          { c: "mio", e: "blush", t: "Sorry. I don't really listen to her. She's a bit... too much. Twelve cats, by the way. Gotanda counts double tonight." },
          { flag: "mio_census" }
        ] },

      // ------------------------------------------------------------------
      { id: "mio_3", title: "Okay, Drifters", where: "cafe", minAff: 35, stats: { art: 30 }, after: "mio_2",
        script: [
          { bg: "cafe", time: "evening" },
          { bgm: "town" },
          { n: "Closing time at Café Kurage. The last regular, an old man who reads the same pre-flood newspaper every day, folds it carefully and leaves." },
          { c: "mio", e: "neutral", t: "You don't have to sweep. You're a guest. Guests don't sweep. You're sweeping very well, though. Sorry. Keep sweeping." },
          { n: "On the deck outside, the cats are assembling: Ebisu, Meguro, Gotanda in her white socks, and Takadanobaba, who arrives last, like a ferry." },
          { n: "Mio carries a bowl of fish scraps out onto the deck. She doesn't realise the porthole by the counter is open, or that you can hear every word." },
          { c: "mio", e: "happy", t: "Okay, drifters, dinner is served. No shoving. Takadanobaba, I see you. I always see you. Gotanda, you're on the left tonight. The left is lucky." },
          { n: "You stop sweeping." },
          { n: "Everybody in the city knows that phrase. Every night at midnight, the request line on Radio Minamo opens the same way." },
          { n: "'Okay, drifters. The request line is open. No shoving.'" },
          { n: "Mio comes back in, wiping her hands on her apron, humming." },
          { choice: [
            { t: "\"You sound exactly like DJ Kurage.\"", aff: -1, flag: "mio_asked", then: [
              { c: "mio", e: "surprised", t: "Wh-what? No. No! Everyone says drifters! It's a canal word! It's a... I have to check the oven." },
              { sfx: "cancel" },
              { n: "She flees into the galley. Something metal falls over. Then a long silence." },
              { c: "mio", e: "sad", t: "...Please don't say that again. Not out loud. Please." }
            ] },
            { t: "Say nothing. Keep sweeping.", aff: 3, flag: "mio_quiet", then: [
              { n: "You keep sweeping. Mio stops humming, glances at you, finds you looking at the floor, and relaxes." },
              { c: "mio", e: "neutral", t: "My grandpa ran this boat. And some... other things. He used to sweep at night too. He said it was the only time the boat was quiet enough to think." },
              { c: "mio", e: "blush", t: "Thank you for not... um. For just sweeping." }
            ] },
            { t: "\"What do you actually think of Kurage?\"", aff: 1, then: [
              { c: "mio", e: "surprised", t: "K-Kurage? Um." },
              { c: "mio", e: "neutral", t: "I think she's braver than she should be. And she says things she'd never say to anyone's face." },
              { c: "mio", e: "sad", t: "...That's what I'd guess. From listening. A normal amount." }
            ] }
          ] },
          { n: "She gives you a paper bag of the day's leftover bread 'for the night deliveries'. At the gangplank she stops, twisting the strap of her apron." },
          { c: "mio", e: "neutral", t: "{name}? Do you... work late? On Thursdays?" },
          { c: "me", t: "Sometimes. Why?" },
          { c: "mio", e: "blush", t: "No reason! No reason. Good night. Watch out for the low bridge. It's very... low." },
          { flag: "mio_drifters" }
        ] },

      // ------------------------------------------------------------------
      { id: "mio_4", title: "On Air", where: "any", minAff: 48, stats: { art: 45 }, after: "mio_3",
        script: [
          { bg: "dock", time: "night" },
          { bgm: "night" },
          { n: "Thursday, 11:40 p.m. Granny Ume hands you one last parcel: a box of blank cassettes, sealed in a plastic bag against the damp." },
          { c: "ume", t: "Old Sunshine tower, top floor. Leave it at the door, knock twice, no questions. Regular customer. Pays in bread." },
          { n: "Pays in bread." },
          { bg: "radio", time: "night" },
          { bgm: "radio" },
          { n: "The tower is sixty storeys tall and the bottom twenty are underwater. You tie up at a window on the twenty-first floor and climb thirty-nine flights of stairs." },
          { n: "At the very top: a steel door with a jellyfish painted on it, and above it a red bulb that reads ON AIR. Through the door, a voice you've fallen asleep to since April." },
          { c: "kurage", t: "...that was 'Plastic Love', for the night shift at the desalination barge. You do beautiful work, in the dark, and nobody thanks you. So: thank you." },
          { c: "kurage", t: "Okay, drifters. Before the next song, a confession. Something's been stuck in my heart all week. ...No, it's a crumb. Hold on. It's a crumb." },
          { n: "You knock twice. The door, which was not latched, swings slowly open." },
          { n: "A booth built from salvage: a mixing desk patched with tape, egg-box foam on the walls, a window full of city lights, a cat asleep on a speaker." },
          { n: "And in the chair, headphones on, leaning into the microphone with one socked foot up on the desk: Mio Amane." },
          { fx: "flash" },
          { show: "mio", e: "surprised" },
          { n: "The ON AIR light is still lit. Mio stares at you. You stare at Mio. Across the city, thousands of radios broadcast three seconds of silence. Four." },
          { n: "Then Mio's hand moves to the microphone. She closes her eyes. When she opens them, she is somebody else." },
          { c: "kurage", t: "Well, drifters. Breaking news. A courier just walked into my studio. Otter jacket. Box of cassettes. Face like {he}'s watched a jellyfish do a backflip." },
          { c: "kurage", t: "Say hello to the city, courier. You're on the radio." },
          { choice: [
            { t: "Lean in to the mic. \"Uh. Hi, Minamo. Delivery for Kurage.\"", aff: 4, flag: "mio_onair", then: [
              { c: "kurage", t: "The most polite {man} in Tokyo, everybody. Sign the clipboard, don't touch the cat, and stand over there looking stunned. Lovely." },
              { c: "kurage", t: "Here's a song while I deal with this. It's about a girl who should have locked her door." }
            ] },
            { t: "Raise your hands and back silently out of the room.", aff: 2, then: [
              { c: "kurage", t: "And {he}'s backing away. Slowly. Like a {man} who's met a bear. Good instincts, courier. Stay right there in the doorway, though. Here's a song." }
            ] },
            { t: "\"...MIO?!\"", aff: -3, then: [
              { n: "Her face goes white." },
              { c: "kurage", t: "N-no Mio here, drifters. Just a jellyfish. Here's a song. A long one." },
              { n: "She slams the fader up so hard the desk rattles." }
            ] }
          ] },
          { n: "Music fills the booth. The red light goes dark. The moment it does, Mio folds in half over the desk with her face in her arms." },
          { bgm: "tender" },
          { c: "mio", e: "sad", t: "Oh no. Oh no no no. You weren't supposed to... the door was supposed to be... I'm so sorry." },
          { c: "mio", e: "sad", t: "Yes. It's me. She's me. Sorry. I don't know why I'm apologising. I'm sorry about that too." },
          { c: "me", t: "How long?" },
          { c: "mio", e: "neutral", t: "Two years. Since my grandpa. It was his station. He started it after the flood, to tell people where the clean water was. Which bridges were still up." },
          { c: "mio", e: "neutral", t: "He said, 'On the radio, nobody can see you shake.' So I don't shake. In here. Only in here." },
          { c: "mio", e: "sad", t: "Please don't tell anyone. If they knew Kurage was just... me. The bread girl who says sorry to doors. They'd be so disappointed." },
          { choice: [
            { t: "\"I won't tell anyone. It's yours to tell, when you want to.\"", aff: 5, flag: "mio_promise", then: [
              { c: "mio", e: "surprised", t: "When I want to. Not 'if'. You said 'when'." },
              { c: "mio", e: "blush", t: "...Thank you. You're the only person who knows both of us. Both of me." }
            ] },
            { t: "\"Disappointed? The whole city would lose its mind. In a good way.\"", aff: 2, then: [
              { c: "mio", e: "sad", t: "You don't know that." },
              { c: "mio", e: "blush", t: "...But thank you for thinking it. Please don't tell. Please." }
            ] },
            { t: "\"You should tell everyone! Be proud of it!\"", aff: -3, then: [
              { c: "mio", e: "surprised", t: "N-no! I can't. Please don't push. If anyone knows, I'll just... stop. I'll stop doing it." },
              { c: "mio", e: "sad", t: "Promise me. Please." },
              { c: "me", t: "...I promise." }
            ] }
          ] },
          { n: "The song is ending. She looks at the fader, then at you." },
          { c: "mio", e: "neutral", t: "Can you stay? Over there. Where I can't see you. No, where I can see you. Sorry. Just... stay." },
          { bgm: "radio" },
          { n: "She puts the headphones back on. The red light comes on. Her shoulders drop and her hands go still." },
          { n: "And DJ Kurage greets the drowned city as if nothing in the world could frighten her." },
          { c: "kurage", t: "Okay, drifters. Where were we." },
          { flag: "mio_revealed" }
        ] },

      // ------------------------------------------------------------------
      { id: "mio_5", title: "The Courier Report", where: "any", minAff: 58, stats: { art: 55 }, after: "mio_4",
        script: [
          { bg: "radio", time: "night" },
          { bgm: "radio" },
          { n: "After that night, you are the only person in the city who knows where Radio Minamo lives. On Thursdays you bring the cassettes and stay for the second hour." },
          { n: "Tonight there is a second microphone on the desk, held together with electrical tape. Mio pushes it toward you without looking up." },
          { c: "kurage", t: "It's half past twelve, drifters, which means it's time for a brand new segment. THE COURIER REPORT. With our anonymous correspondent, codename: Otter." },
          { c: "kurage", t: "Otter, you go everywhere and nobody notices you. What's floating this week?" },
          { choice: [
            { t: "\"Granny Ume says the melon bread is 'for the boys'. She eats all six herself.\"", aff: 2, then: [
              { c: "kurage", t: "Breaking: founder of Otter Express caught in pastry scandal. She'll deny it. She'll deny it with crumbs on her face." },
              { n: "Somewhere across the canals, very faintly, you think you hear a thermos lid hit the floor." }
            ] },
            { t: "\"Chikuwa the otter has stolen his fortieth earring this year.\"", aff: 3, then: [
              { c: "kurage", t: "Chikuwa. If you're listening, and you might be, you're a genius. Return the pearls. One pair belongs to someone very rich and very loud." },
              { c: "kurage", t: "The rest you may keep. You've earned them. Crime is a lifestyle." }
            ] },
            { t: "\"Mio at Café Kurage makes the best melon bread in the city.\"", aff: -1, then: [
              { n: "Mio's eyes go wide. She lunges and mutes your microphone." },
              { c: "kurage", t: "Ha ha! We, ah, don't take advertising on Radio Minamo, Otter. Not even for... very good bread. Let's go to a song." },
              { c: "mio", e: "angry", t: "You CAN'T! Not in here! In here I'm her! ...It was nice, though. Never do it again. It was nice." }
            ] }
          ] },
          { n: "A song starts. The red light goes off. On the old switchboard, call lights begin to blink, one after another, like boats coming home." },
          { c: "mio", e: "happy", t: "Look! Look at the board! They liked it! We were good! Were we good?" },
          { bgm: "tender" },
          { n: "Pinned above the desk is a faded photograph: an old man in a cardigan at this same microphone, grinning, a little girl on his knee in headphones far too big for her." },
          { c: "mio", e: "neutral", t: "Grandpa Shigeru. He used to say, 'Mio, the radio is a lighthouse. You don't need to be big. You need to be on.'" },
          { c: "mio", e: "sad", t: "When he got sick, I sat here for the first time. And I couldn't say anything. For six minutes the whole city heard nothing. Just hiss." },
          { c: "mio", e: "sad", t: "Then I put his headphones on. And someone else talked. And she's been talking ever since." },
          { c: "mio", e: "sad", t: "Kurage isn't a character. She's the me who doesn't have to be seen. And I'm so scared that she's the better one." },
          { choice: [
            { t: "\"She's not better. She's the part of you that's allowed to be loud.\"", aff: 5, flag: "mio_one_person", then: [
              { c: "mio", e: "surprised", t: "Allowed..." },
              { c: "mio", e: "neutral", t: "So the loud part's always been there. It's just... waiting for permission. From me." },
              { c: "mio", e: "blush", t: "That's annoying. That means it's my job. Thank you. I hate it. Thank you." }
            ] },
            { t: "\"Maybe Kurage could come out of the booth sometimes.\"", aff: 2, then: [
              { c: "mio", e: "neutral", t: "Maybe. A little. On weekdays. In small portions. With supervision." }
            ] },
            { t: "\"Honestly? Kurage's more fun.\"", aff: -4, then: [
              { c: "mio", e: "sad", t: "...Yeah. Everyone thinks so." },
              { c: "mio", e: "sad", t: "That's sort of the whole problem." }
            ] }
          ] },
          { n: "The song ends. She slides her headphones back on, then pauses with her hand on the fader." },
          { c: "mio", e: "happy", t: "Same time next Thursday, Otter? You don't have to. ...You have to." },
          { flag: "mio_guest" }
        ] },

      // ------------------------------------------------------------------
      { id: "mio_6", title: "Notice of Clearance", where: "cafe", minAff: 66, stats: { art: 65 }, after: "mio_5",
        script: [
          { bg: "cafe", time: "day" },
          { bgm: "sad" },
          { n: "There is a notice stapled to the bridge above Café Kurage, laminated against the rain." },
          { n: "KUROGANE SEAWALL PHASE FOUR. ZONE C-4. STRUCTURAL CLEARANCE. Among the listed structures: the old Sunshine tower. All sixty floors. Including the top one." },
          { n: "Inside, the café is closed. Mio is sitting on the galley floor with the notice in her lap and Takadanobaba leaning against her ankle." },
          { c: "mio", e: "sad", t: "A man came this morning. Kurogane jacket. Clipboard. To survey the boat." },
          { c: "mio", e: "sad", t: "He asked if there was anyone else living aboard. Any 'unregistered structures' on the tower. I said no. I said sorry. I said sorry four times." },
          { c: "mio", e: "sad", t: "I had a whole speech. About grandpa, and the water stations, and the lighthouse. It all just stayed in my head. Like it always does." },
          { c: "mio", e: "neutral", t: "And last night Kurage did twenty minutes on it. On air. She was so good. People called in crying. Someone started a petition." },
          { c: "mio", e: "angry", t: "She can say everything. To everyone. I couldn't say one thing to one man with a clipboard." },
          { c: "mio", e: "sad", t: "Maybe she should just be the real one. And I should be... the one who goes away." },
          { choice: [
            { t: "\"Then let's go and talk to them together. You won't be on your own.\"", aff: 3, flag: "mio_together", then: [
              { c: "mio", e: "surprised", t: "Together. Next to me? Not... for me?" },
              { c: "me", t: "Next to you." },
              { c: "mio", e: "neutral", t: "...Okay. Next to me I can maybe do." }
            ] },
            { t: "\"You don't have to say it to them yet. Say it to me. Right now. Practise.\"", aff: 5, flag: "mio_practice", then: [
              { c: "mio", e: "surprised", t: "To... your face?" },
              { c: "mio", e: "sad", t: "Th-this tower... um. This tower kept... the city... sorry. Sorry. Again." },
              { n: "She shuts her eyes. Opens them. Looks right at you." },
              { c: "mio", e: "neutral", t: "This tower kept the city alive when there was nothing else. My grandpa kept the light on. And then I did. And I'm not done." },
              { c: "mio", e: "surprised", t: "..." },
              { c: "mio", e: "blush", t: "I said it. To a face. Your face. Without a microphone. Oh, I feel sick. I feel amazing." }
            ] },
            { t: "\"Just let Kurage handle it. She's good at this stuff.\"", aff: -4, then: [
              { c: "mio", e: "sad", t: "...Right. Of course. She's good at everything." },
              { n: "She folds the notice into a very small square and doesn't look at you again for a while." }
            ] }
          ] },
          { n: "Takadanobaba gets up, turns around twice, and lies down directly on top of the notice." },
          { c: "mio", e: "happy", t: "Oh. He's... he's filing an objection." },
          { n: "She laughs, wet and surprised, and wipes her eyes with a sleeve that is already far past her hands." },
          { flag: "mio_notice" }
        ] },

      // ------------------------------------------------------------------
      { id: "mio_7", title: "The Napkin", where: "rooftop", minAff: 74, stats: { art: 75 }, after: "mio_6",
        script: [
          { bg: "rooftop", time: "night" },
          { bgm: "tender" },
          { n: "A warm night on the rooftop farm. Laundry lines sway. Down on a houseboat, a radio is playing Radio Minamo, and DJ Kurage is sitting next to you, eating a tomato." },
          { c: "mio", e: "neutral", t: "Pre-recorded. First night off in two years. Kurage's on tape tonight. I wanted to be up here. As me." },
          { n: "She is holding a café napkin, folded very small. She keeps unfolding it and folding it again." },
          { c: "mio", e: "blush", t: "I wrote something on this. Something I want to say. To you. I've been practising on the cats. They're a tough room." },
          { c: "mio", e: "neutral", t: "I'm going to read it. I'm not going to look at you. Is that cheating? It's a bit cheating." },
          { n: "She unfolds it. She opens her mouth. Nothing comes out." },
          { n: "Ten seconds. Twenty. The napkin trembles in her fingers like a moth." },
          { choice: [
            { t: "\"Take your time. I'm not going anywhere.\"", aff: 4, flag: "mio_napkin", then: [
              { n: "She tries again. And again. Then she laughs, not unhappily, and folds the napkin closed." },
              { c: "mio", e: "neutral", t: "Not tonight. But soon. And without the napkin. That's the whole point." },
              { n: "She tucks it into your jacket pocket and pats it twice." },
              { c: "mio", e: "blush", t: "Don't read it. Keep it. You'll know when." }
            ] },
            { t: "\"Want me to read it for you?\"", aff: -2, then: [
              { c: "mio", e: "angry", t: "No! That's the opposite! That's just a microphone with extra steps!" },
              { c: "mio", e: "happy", t: "...Sorry. That came out very Kurage. But no. Thank you. No." },
              { n: "She puts the napkin back in her own pocket and pats it, as though apologising to it." }
            ] },
            { t: "Take her shaking hand. Say nothing.", aff: 5, flag: "mio_napkin", then: [
              { n: "Her hand is cold. Slowly, the trembling eases. She does not read the napkin." },
              { c: "mio", e: "love", t: "Stay." },
              { n: "One word. No stammer at all." },
              { c: "mio", e: "blush", t: "...That's not what it says on the napkin. That's the short version." },
              { n: "She tucks the napkin into your jacket pocket. 'You'll know when,' she says." }
            ] }
          ] },
          { n: "You lie back on the warm roof gravel and listen. On the radio below, Kurage's recorded voice drifts up through the laundry." },
          { c: "kurage", t: "If you're out there tonight, drifters, I hope you're with someone who makes you forget to be scared. And if not, there's always me." },
          { c: "mio", e: "blush", t: "I recorded that on Tuesday. I didn't know it would come true by Saturday." },
          { flag: "mio_rooftop" }
        ] },

      // ------------------------------------------------------------------
      { id: "mio_8", title: "Signal", where: "any", minAff: 82, stats: { art: 90 }, after: "mio_7",
        script: [
          { bg: "radio", time: "day" },
          { bgm: "tender" },
          { n: "Mio calls you to the tower at noon. In daylight the booth is shabby and beautiful: dust in the sunbeams, tape on everything, the sea visible all the way to the edge." },
          { c: "mio", e: "neutral", t: "The tower might come down in spring. Maybe. The petition's at nine thousand. Nobody knows. But I've decided something either way." },
          { c: "mio", e: "neutral", t: "On the night of the Great Low Tide, Radio Minamo is going to broadcast live from the crossing. Not from up here. From down there. With everyone watching." },
          { c: "mio", e: "neutral", t: "And at the start, I'm going to tell the city who I am. Into the microphone. With my face out. In front of everyone." },
          { c: "mio", e: "blush", t: "I need a banner, so people know where the voice is coming from. My hands shake too much to paint right now. And you draw. I've watched you. A lot. Sorry." },
          { n: "She unrolls an old canvas sail across the floor of the booth. You spend the whole afternoon on your knees with house paint and a brush." },
          { choice: [
            { t: "Paint a giant glowing jellyfish, its bell shaped like a microphone.", aff: 3, then: [
              { c: "mio", e: "happy", t: "It's perfect. It's so... loud. Everyone will see it from the edge of the crossing. That's good. That's the point. I'm fine." }
            ] },
            { t: "Paint Mio herself, ten metres tall, headphones and all.", aff: -1, then: [
              { c: "mio", e: "surprised", t: "M-my face? On a sail? Ten metres? I'd faint. Live. On air." },
              { n: "You paint over the face with a jellyfish. Mio watches with enormous relief and slight regret." }
            ] },
            { t: "Paint the whole drowned city, every canal and roof, and one small jellyfish glowing in the middle.", aff: 5, flag: "mio_banner", stat: { art: 3 }, then: [
              { c: "mio", e: "surprised", t: "That's us. That's everyone. The towers, the boats, the café... and me, in the middle. Small." },
              { c: "mio", e: "love", t: "That's exactly how big I want to be. Not huge. Just... on." }
            ] }
          ] },
          { bg: "radio", time: "night" },
          { bgm: "radio" },
          { n: "That night she tests her grandfather's field rig: a battery pack the size of a lunchbox, a car aerial, a microphone wrapped in a sock against the wind." },
          { c: "mio", e: "neutral", t: "Grandpa built this for typhoons, for when the tower lost power. It reaches about four kilometres. That's enough. That's the whole city that matters." },
          { c: "mio", e: "neutral", t: "{name}. On the crossing, after the broadcast, I'm going to switch the microphone off. And then I'm going to say something. Just to you." },
          { c: "mio", e: "sad", t: "If I start shaking... don't help me. Don't say it for me. Just wait. Like on the roof. Can you do that?" },
          { choice: [
            { t: "\"I'll wait as long as the tide does.\"", aff: 4, then: [
              { c: "mio", e: "love", t: "The tide's very patient. It's waited forty years for that crossing. I won't take quite that long. Probably." }
            ] },
            { t: "\"I'll be right there.\"", aff: 3, then: [
              { c: "mio", e: "happy", t: "Right there. Where I can see you. Okay." }
            ] },
            { t: "\"Why not just say it now and save the shaking?\"", aff: -3, then: [
              { c: "mio", e: "angry", t: "No! Not here! Not in the booth! That's the whole point!" },
              { c: "mio", e: "surprised", t: "...Sorry. No. I'm not sorry. That IS the whole point." }
            ] }
          ] },
          { n: "She switches the rig off. In the dark, the city's lights shine through the booth window, and Mio's reflection sits among them, very small and completely still." },
          { flag: "mio_broadcast_plan" }
        ] }
    ],

    fest: {
      lantern: [
        { bg: "lantern", time: "night" },
        { bgm: "festival" },
        { n: "Mio arrives at the canal steps in a pale blue yukata. Tiny jellyfish drift across the fabric, hand-painted, every one slightly different." },
        { c: "mio", e: "blush", t: "Is it too much? The jellyfish? I painted them. Forty-three. Sorry. I'll stop telling you things." },
        { n: "A wave of people surges down the steps toward the water. Mio's hand shoots out and catches your sleeve." },
        { c: "mio", e: "sad", t: "S-sorry. Crowd. Crowds. So many... elbows." },
        { choice: [
          { t: "\"Let's watch from the old footbridge. Fewer people.\"", aff: 3, then: [
            { n: "On the footbridge there is room to breathe. Mio lets go of your sleeve. Then, after a moment, takes it again anyway." }
          ] },
          { t: "\"Hold on to me. I've got you.\"", aff: 1, then: [
            { n: "She holds on so hard your sleeve will have creases tomorrow. Her ears are pink all the way to the footbridge." }
          ] },
          { t: "\"Come on, let's get right to the front!\"", aff: -2, then: [
            { c: "mio", e: "sad", t: "Um... can we... not? Sorry. Sorry." },
            { n: "You end up on the old footbridge anyway, Mio breathing slowly with her eyes shut." }
          ] }
        ] },
        { n: "She has painted her lantern too: a jellyfish, glowing from inside. She sets it on the water and gives it a tiny push, like a parent on a first day." },
        { fx: "flash" },
        { n: "The first firework bursts over the canal. Mio flinches, then laughs, then cannot stop watching." },
        { if: "mio_revealed", then: [
          { c: "mio", e: "happy", t: "The show tonight's on tape. Don't tell anyone. Kurage's in a cassette in the tower, and I'm... here. At a festival. Like a person." }
        ], else: [
          { n: "At midnight, a radio on a nearby boat crackles: DJ Kurage, wishing the city a happy Lantern Float." },
          { n: "Beside you, Mio mouths along with one sentence, word for word, without seeming to notice she is doing it." }
        ] },
        { c: "mio", e: "neutral", t: "I wished to be one person. That sounds strange. Forget it. It's a lantern thing. Lanterns make you say things." }
      ],
      race: [
        { bg: "dock", time: "day" },
        { bgm: "festival" },
        { n: "The Canal Cup. Café Kurage has a stall on the Otter Express pier selling 'Victory Buns': jellyfish melon bread with little paper flags stuck in them." },
        { c: "daigo", e: "happy", t: "Boat three's ready! Chikuwa's navigating! Mio, save me a bun! Save me four buns!" },
        { n: "The horn goes. Forty boats roar off. Halfway down the first straight, the official announcer's megaphone squeals, crackles and dies." },
        { n: "Silence on the pier. Nobody can see the far bend. Then, beside you, a small excited voice:" },
        { c: "mio", e: "happy", t: "And Otter Express takes the inside line at Shinbashi, Daigo's leaning, Chikuwa's... Chikuwa's eating the rope again! Somebody stop him! Nobody stop him!" },
        { n: "The whole pier laughs. Mio hears herself. Fifty heads turn toward her. She goes white." },
        { choice: [
          { t: "Hand her a spare megaphone, so she can face the water instead of the crowd.", aff: 4, then: [
            { n: "She looks at the megaphone. Turns her back on the pier. Lifts it toward the canal, where nobody is looking at her." },
            { c: "mio", e: "happy", t: "Ladies and gentlemen, the hydrofoil from Garage Fujimura is pulling away and frankly, rude. Otter Express, you are third and you are beautiful." },
            { if: "mio_revealed", then: [
              { n: "Halfway through, she glances back at you. 'Don't say anything,' she mouths. You don't. Half the pier is frowning, trying to place that voice." }
            ] }
          ] },
          { t: "\"Keep going! Everyone's listening!\"", aff: -1, then: [
            { n: "Everyone is, in fact, listening. And looking. Mio shrinks behind the bun stall and does not come out until the race is over." }
          ] },
          { t: "Take over the commentary yourself, badly, so nobody looks at her.", aff: 2, then: [
            { n: "Your commentary is terrible. Mio, hidden behind your shoulder, starts whispering better lines into your ear. Together you are almost good." }
          ] }
        ] },
        { sfx: "fanfare" },
        { n: "Otter Express finishes third. Daigo stands up in the boat to celebrate and falls in. Chikuwa finishes the rope." },
        { c: "mio", e: "happy", t: "We sold out! Every bun! Even the ones with three legs. People will eat anything when they're excited. That's very useful information." }
      ],
      christmas: [
        { bg: "ginza", time: "night" },
        { bgm: "tender" },
        { fx: "sparkle" },
        { n: "Christmas Eve in Upper Ginza. Mio is wearing her best coat, which is also her only coat, standing very still among the lit shop windows." },
        { c: "mio", e: "sad", t: "Everyone here is so... shiny. I feel like a bread roll in a jewellery shop." },
        { choice: [
          { t: "\"You look like you. That's better than shiny.\"", aff: 3, then: [
            { c: "mio", e: "blush", t: "...Better than shiny. I'm going to think about that for a week." }
          ] },
          { t: "\"Want to head back down to the canals?\"", aff: 2, then: [
            { c: "mio", e: "neutral", t: "Ten more minutes? I want to see the big tree. Then... yes. Then home." }
          ] },
          { t: "\"Let's get you something fancy. My treat.\"", aff: -2, then: [
            { c: "mio", e: "surprised", t: "N-no, no! The prices here have commas in places I don't understand. Please. I'm happy looking." }
          ] }
        ] },
        { n: "You find a bench behind the giant tree, out of the wind. Mio pulls out her flip phone, turns on the radio and holds it between you." },
        { c: "kurage", t: "Merry Christmas, drifters. Wherever you are tonight, I hope somebody's sharing their scarf with you. If not, steal one. Politely." },
        { if: "mio_revealed", then: [
          { c: "mio", e: "blush", t: "Turn it down. No, up. No... I hate my voice. I love my voice. Is that normal? It's Christmas. Everything's allowed." }
        ], else: [
          { c: "mio", e: "neutral", t: "She's... she's a bit much, isn't she? Too many jokes. I think she gets nervous. I'd imagine." },
          { n: "She says it very fast, looking at her shoes." }
        ] },
        { n: "She takes a cassette out of her coat. The label is handwritten: FOR THE BOAT HOME." },
        { c: "mio", e: "blush", t: "Songs. For when you're delivering at night. So it's not too quiet. It's a bit homemade. There's some hiss. The hiss is on purpose." },
        { c: "mio", e: "love", t: "Merry Christmas, {name}." }
      ],
      newyear: [
        { bg: "shrine", time: "day" },
        { bgm: "town" },
        { n: "New Year at the Sunken Shrine. Mio wades the last stretch to the torii holding her sandals in one hand and a paper bag of sardines in the other." },
        { c: "mio", e: "happy", t: "There are shrine cats! I brought sardines. For the gods. And the cats. Mostly the cats. The gods will understand." },
        { n: "At the fortune stall she draws a slip and reads it twice." },
        { c: "mio", e: "surprised", t: "'Small Blessing. Your words will find their way.' That's... a very specific blessing. That's almost rude." },
        { n: "Then you each buy a wooden ema plaque to write a wish on. Mio draws a jellyfish on hers and hides what she writes beneath it with her sleeve." },
        { choice: [
          { t: "Write: 'For Mio's bread to keep all its legs.'", aff: 2, then: [
            { c: "mio", e: "happy", t: "That's the best wish on the whole rack. The gods are going to laugh. That's good. Gods should laugh." }
          ] },
          { t: "Write: 'For Mio to get to say what she wants to say.'", aff: 3, then: [
            { n: "She reads it over your shoulder and goes very quiet." },
            { c: "mio", e: "blush", t: "You noticed. That I have... things. To say." }
          ] },
          { t: "Write: 'For Mio to fall in love with me.'", aff: -2, then: [
            { c: "mio", e: "surprised", t: "Y-you can't write that! The gods can READ!" },
            { n: "She hides behind the torii pillar, which is standing in water. She is now also standing in water. She does not care." }
          ] }
        ] },
        { n: "As she hangs her plaque on the rack, you glimpse the drawing: a jellyfish, and under it two small figures sitting together in a boat." },
        { c: "mio", e: "blush", t: "Don't look! Ema are private! ...Okay, you can look a little. It's a boat. A hypothetical boat. The gods know what hypothetical means." }
      ],
      valentine: [
        { bg: "room", time: "evening" },
        { bgm: "tender" },
        { sfx: "door" },
        { n: "A knock on your cabin door so soft you almost miss it. Then a second knock, apologising for the first." },
        { c: "mio", e: "blush", t: "H-hi. Sorry. I wasn't passing. I came on purpose. Sorry. That's not a thing to apologise for. I'm working on it." },
        { n: "She holds out a paper box. Inside is a jellyfish melon bread with a chocolate crust and all eight tentacles intact." },
        { c: "mio", e: "happy", t: "Chocolate melon bread. Attempt... I stopped counting. It has every leg. I checked eleven times on the stairs." },
        { n: "Then she holds out a cassette. The label, in careful handwriting: PLAY AFTER I'VE GONE. PLEASE. SORRY." },
        { c: "mio", e: "sad", t: "It's the things I wanted to say. I tried to say them on the way up the stairs. Fourteen flights. I got as far as 'um'." },
        { choice: [
          { t: "\"Can I play it now, with you here?\"", aff: -2, then: [
            { c: "mio", e: "surprised", t: "No! Then I'd have to hear it AND watch you hear it. That's two layers of dying!" },
            { c: "mio", e: "sad", t: "...After. Please." }
          ] },
          { t: "\"After you've gone. I promise.\"", aff: 3, then: [
            { c: "mio", e: "neutral", t: "Thank you. Okay. Thank you." }
          ] },
          { t: "\"Stay and share the bread with me first.\"", aff: 2, then: [
            { n: "She stays. You split the jellyfish down the middle. She eats her half one tentacle at a time and laughs at nothing." }
          ] }
        ] },
        { n: "She leaves. You listen to her footsteps all fourteen flights down. Then you put the tape in your old player and press PLAY." },
        { hide: true },
        { bgm: "radio" },
        { c: "kurage", t: "Okay, drifters. No. Okay, {name}. This is a special broadcast. Audience of one." },
        { c: "kurage", t: "Um. It's me. It's Mio. I don't know how to do this without her, so she's helping. For the first bit. Sorry." },
        { c: "kurage", t: "Thank you for the cassettes. And the sweeping. And for never picking which one of me is the real one. I like you. A lot. A normal amount. No. More than that." },
        { c: "kurage", t: "One day I'm going to say it properly. To your face. Without a tape. This is a promise. On the record." },
        { n: "Tape hiss. Then, very faintly, the sound of someone saying 'oh no' and fumbling for the stop button." },
        { flag: "mio_tape" }
      ]
    },

    ripple: [
      { bgm: "sad" },
      { c: "mio", e: "surprised", t: "Oh! {name}. Hi. It's been a while. Sorry, that sounds like I was counting. I wasn't counting. It was five weeks." },
      { c: "mio", e: "sad", t: "I kept saving you the broken ones. The bread. They went stale. The cats got them. The cats are very fat now. That's on you." },
      { c: "mio", e: "sad", t: "I thought maybe I'd done something. I always think I've done something. Did I?" },
      { c: "mio", e: "neutral", t: "...No? Okay. Then come by more. Please. Sorry. Not sorry. Please." }
    ],
    rumor: "Radio Minamo played three heartbreak songs in a row last night, 'for a certain courier who forgot where the jellyfish lives'. The whole city noticed.",

    confess: [
      { bg: "crossing", time: "night" },
      { bgm: "radio" },
      { n: "In the middle of the surfaced crossing, someone has strung a sail between two barnacled traffic lights." },
      { if: "mio_banner", then: [
        { n: "It is your painting: the drowned city in blue and gold, every canal and roof, and in the middle one small jellyfish, glowing." }
      ], else: [
        { n: "On it, painted large, a jellyfish glows over the crowd." }
      ] },
      { n: "Under the sail: a folding table, a battery rig with a car aerial, a microphone in a sock. And Mio, in her cream sweater, headphones on. Plugged in, for once." },
      { show: "mio", e: "sad" },
      { c: "mio", e: "sad", t: "You came. Okay. Okay. I'm going to be sick. I'm not going to be sick. Stand where I can see you. There. Don't move." },
      { n: "All across the crossing, people hold up their old flip phones and pocket radios, tuned to Radio Minamo. Static hisses from a thousand tiny speakers." },
      { n: "The red light on the rig comes on." },
      { c: "kurage", t: "Good evening, drifters. This is Radio Minamo, live. For the first time ever, not from a secret tower. From the middle of the Shibuya Scramble." },
      { c: "kurage", t: "Look up. Look for the jellyfish." },
      { n: "Hundreds of faces turn toward the sail. Toward the small girl beneath it, with lilac hair and a microphone wrapped in a sock." },
      { c: "mio", e: "sad", t: "U-um. Hi. It's... it's me. I'm Kurage." },
      { c: "mio", e: "blush", t: "I'm also Mio. From the café on the boat. The one who gives you too many napkins and says sorry when you pay. Sorry. See? I did it again." },
      { n: "Silence. Then, from the back of the crowd, a voice like a dropped anchor." },
      { c: "ume", t: "KNEW IT! The bread tasted like a radio!" },
      { n: "Laughter rolls across the crossing. Somebody starts to clap. Then everybody does, on the zebra stripes, under the moon, and it does not stop for a long time." },
      { c: "mio", e: "happy", t: "I thought you'd be disappointed. That she was just me. But she was always me. I just needed the dark to say it." },
      { if: "mio_one_person", then: [
        { c: "mio", e: "neutral", t: "Someone told me she's just the part of me that's allowed to be loud. So tonight I'm allowing it. All of it. Out here, with the lights on." }
      ] },
      { if: "mio_promise", then: [
        { c: "mio", e: "love", t: "Somebody kept this secret for me all year. So I could give it away myself. Tonight. Thank you, Otter." }
      ] },
      { if: "mio_guest", then: [
        { c: "mio", e: "happy", t: "And yes, Otter from the Courier Report is real. {He}'s standing right there. No, you can't have {his} autograph. {He}'s busy." }
      ] },
      { if: "mio_onair", then: [
        { c: "mio", e: "blush", t: "The night {he} walked into my booth, {he} said 'Delivery for Kurage' to the whole city. {He}'s been delivering ever since. Mostly bread back to me." }
      ] },
      { if: "mio_together", then: [
        { c: "mio", e: "neutral", t: "Last month I went to the Kurogane office and said my piece to the man with the clipboard. Someone stood next to me. Not for me. Next to me." }
      ] },
      { c: "mio", e: "neutral", t: "The tower might come down in spring. I still don't know. But Radio Minamo was never the tower. It's you. Listening in the dark. I'll find a new roof." },
      { c: "kurage", t: "Stay soft, stay floating, drifters. I'm going to play you a long song now. A very long song. Because I have something to say that isn't for the radio." },
      { n: "She starts the song. She takes off the headphones. She switches off the microphone, and the red light goes dark." },
      { bgm: "tender" },
      { n: "She walks to you across the stripes. Her hands are shaking. She does not hide them." },
      { if: "mio_napkin", then: [
        { c: "mio", e: "neutral", t: "Do you still have the napkin? Don't read it. Give it to me." },
        { n: "She looks at it for a moment, then tears it into tiny pieces and lets them settle on a puddle, where they float like small white jellyfish." },
        { c: "mio", e: "neutral", t: "I don't need it." }
      ] },
      { if: "mio_tape", then: [
        { c: "mio", e: "blush", t: "On Valentine's I gave you a tape, because I couldn't do this. I said one day. On the record. Tonight is one day. No tape." }
      ] },
      { if: "mio_practice", then: [
        { c: "mio", e: "neutral", t: "On the galley floor, you let me practise on your face. I've been practising ever since. On the cats. On the oven. On Takadanobaba, who doesn't care." }
      ] },
      { c: "mio", e: "sad", t: "{name}. I... I-" },
      { n: "She stops. Her hands are shaking badly now. You don't help. You wait, the way you promised. She breathes. She doesn't look away." },
      { c: "mio", e: "love", t: "I love you." },
      { n: "No stammer. No microphone. Only the far-off sound of the sea, waiting to come back." },
      { c: "mio", e: "love", t: "I love you. And I said it to your face. And the whole city didn't hear it. Only you. That's how I wanted it." },
      { choice: [
        { t: "\"I love you too, Mio. Both of you. All of you.\"", aff: 5, then: [
          { c: "mio", e: "happy", t: "There's only one of me." },
          { c: "mio", e: "surprised", t: "...There's only one of me! I just realised! Just now! In the middle of a road!" },
          { n: "She laughs and cries at the same time and doesn't apologise for either." }
        ] },
        { t: "Don't say anything. Just hold her.", aff: 5, then: [
          { n: "She fits under your chin exactly. Her heartbeat is going like a hydrofoil." },
          { c: "mio", e: "love", t: "That's also a good answer. That's the best answer, actually. Say it later too, though. With words. I like words now." }
        ] }
      ] },
      { fx: "pinkflash" },
      { sfx: "heart" },
      { n: "The long song ends. Across the city, a thousand radios hiss with dead air." },
      { c: "mio", e: "surprised", t: "Oh no. Dead air. Grandpa would kill me." },
      { n: "Without letting go of your hand, she reaches over and flicks the microphone back on." },
      { c: "kurage", t: "Sorry, drifters. I was busy. I'll tell you about it someday." },
      { bgm: "ending" },
      { n: "They say the sea keeps every word spoken here. Tonight it keeps two voices, and finds out they were the same one all along." }
    ],

    friendEnd: [
      { bg: "crossing", time: "night" },
      { bgm: "radio" },
      { n: "Beneath a sail strung between two barnacled traffic lights, Radio Minamo broadcasts live from the crossing. Mio tells the city who she is. The city cheers." },
      { n: "Afterwards, during a long song, she runs to you across the stripes, headphones still around her neck." },
      { c: "mio", e: "happy", t: "{name}! Did you see? I did it. I said it. And nobody was disappointed. Nobody!" },
      { c: "mio", e: "neutral", t: "You helped. You were the first person who knew both of me, and didn't pick one." },
      { c: "mio", e: "blush", t: "I thought maybe... um. No. You're my best friend. That's huge, for me. That's a whole lighthouse." },
      { n: "She hands you a paper bag. Inside is a jellyfish melon bread with every single tentacle intact." },
      { c: "mio", e: "happy", t: "Attempt sixty-two. All eight legs. I saved the first perfect one for you." },
      { n: "She runs back to the microphone just as the song ends, and her voice rolls out over the crossing, sure and bright." },
      { c: "kurage", t: "Okay, drifters. This next one's for the courier. {He} knows why." }
    ],

    endingTitle: "With the Microphone Off"
  };
})();
