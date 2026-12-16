/* Spot scenes: one short scene per girl per favourite (and least favourite) date spot. */
(function () {
  const G = window.GAME_DATA.girls;

  // ------------------------------------------------------------------ NAGI
  G.nagi.dates.spotScenes = {
    market: [
      [
        { n: "Nagi walks the floating market like she owns a share in every boat. Vendors call out to her by name. One throws her a skewer without being asked." },
        { c: 'nagi', e: 'happy', t: "Okay, Parcel, rules. We split everything. If it's on a stick, it counts as a vegetable. If it's fried, it counts as two." },
        { c: 'nagi', e: 'neutral', t: "And if Old Tetsu tries to sell you the 'special', you say no. Last time the special looked back at me." },
        { choice: [
          { t: "Order the special anyway. For science.", aff: 3, then: [
            { n: "It is a small grilled thing with an opinion. You eat it. Nagi watches you the whole time with both hands over her mouth." },
            { c: 'nagi', e: 'love', t: "You absolute legend. You absolute idiot. I'm going to tell everyone at the dock. You're my hero now. That's binding." } ] },
          { t: "Let her pick everything.", aff: 2, then: [
            { c: 'nagi', e: 'happy', t: "Oh, you're going to regret that. In the best way. Hold out your hands. Both of them. More." } ] },
          { t: "Just get takoyaki. It's safe.", aff: 0, then: [
            { c: 'nagi', e: 'neutral', t: "Safe. Sure. Safe is how you end up never trying the octopus that looks back. ...Next time." } ] }
        ] }
      ],
      [
        { n: "Lantern light on the water. Nagi has eaten her way down one whole side of the market and is now sitting on the edge of a raft, boots dangling, feet almost in the canal." },
        { c: 'nagi', e: 'neutral', t: "Dad used to bring me here. Every Friday. He'd buy one thing and pretend he was going to share it and then eat the whole thing." },
        { c: 'nagi', e: 'happy', t: "I'd get so mad. Every Friday. Same fight. Best fights I ever had." },
        { c: 'nagi', e: 'blush', t: "...You've been sharing this whole time. Every single thing. You know that? Nobody does that." },
        { c: 'me', t: "You were stealing most of it." },
        { c: 'nagi', e: 'love', t: "Stealing, sharing. Same thing between people who-- Hey, the takoyaki boat's leaving! Run!" }
      ]
    ],
    arcade: [
      [
        { n: "The drowned arcade glows blue and pink. Ankle-deep water on the floor reflects every screen. Nagi takes her boots off at the door and wades in like it's a beach." },
        { c: 'nagi', e: 'happy', t: "The Shark Panic cabinet! It's still alive! I hold the top score on this thing. Well. Second. Some jerk called KDE took first." },
        { c: 'nagi', e: 'angry', t: "Ten years I've been chasing KDE. Ten years. If I ever find out who it is, I'm feeding them to the actual sharks." },
        { choice: [
          { t: "Play co-op with her and go all in.", aff: 3, then: [
            { n: "Twenty minutes later you are both shouting at a plastic shark. You beat KDE by forty points. Nagi screams so loudly the change machine pays out." },
            { c: 'nagi', e: 'love', t: "WE did that. Put your name next to mine. No, both names. Same line. Don't argue, it's tradition now." } ] },
          { t: "Watch her play and cheer.", aff: 1, then: [
            { c: 'nagi', e: 'happy', t: "Louder! I feed on encouragement! And pickled plums, but mostly encouragement!" } ] }
        ] }
      ]
    ],
    divepoint: [
      [
        { n: "Sunken Street, from the deck of a borrowed dive boat. Below the clear water, a traffic light sways in the current, still on red." },
        { c: 'nagi', e: 'happy', t: "Okay, no tanks today. Just snorkels. I want to show you something and I want you to see it with your own eyes, not through a mask fogging up." },
        { n: "She takes your hand on the way down. Ten metres under, there is a bus stop. On the bench, coral has grown into the shape of someone waiting." },
        { c: 'nagi', e: 'neutral', t: "I come say hi to her. I call her the Commuter. She's been waiting for the 7:40 for forty years." },
        { choice: [
          { t: "\"Then we'll wait with her for a bit.\"", aff: 3, then: [
            { n: "You both sit on the edge of the drowned bench, as long as your breath lasts. When you surface, Nagi is laughing and crying salt water." },
            { c: 'nagi', e: 'love', t: "Nobody's ever sat with her before. Not even Daigo. ...Thanks for keeping her company. And me." } ] },
          { t: "\"That's a little creepy, honestly.\"", aff: -1, then: [
            { c: 'nagi', e: 'sad', t: "...Yeah. Yeah, I guess it is. Forget it. Let's go look at the fish. Fish are normal." } ] }
        ] }
      ]
    ],
    observatory: [
      [
        { n: "The Sea Window observatory is a glass tunnel laid along the old street bed. Fish drift past drowned shop signs. Blue light ripples over everything." },
        { c: 'nagi', e: 'surprised', t: "Huh. It's weird being on the dry side. I keep wanting to equalise my ears." },
        { c: 'nagi', e: 'neutral', t: "See that sign? The bakery? I pulled a bread tin out of there when I was fourteen. First thing I ever salvaged. I still have it." },
        { c: 'nagi', e: 'blush', t: "It's under my bed with all my... important stuff. You're probably going in that box eventually. Like, a ticket stub of you. Not YOU you. That'd be weird." },
        { c: 'me', t: "I'd fit in a box. I'm very compact." },
        { c: 'nagi', e: 'love', t: "Stop being charming at me in an aquarium. The fish are watching." }
      ]
    ],
    ginza: [
      [
        { n: "Upper Ginza. Glass terraces, quiet fountains, people in clothes that cost more than a boat. Nagi is in her yellow hoodie, and everyone has noticed." },
        { c: 'nagi', e: 'sad', t: "Okay. Okay. I'm fine. The man at the perfume counter just sprayed me 'to help'. I smell like a rich tree." },
        { c: 'nagi', e: 'angry', t: "A coffee cost nine hundred yen. Nine hundred! It came in a cup the size of a thimble! I could buy eleven takoyaki for that!" },
        { choice: [
          { t: "\"Let's get out of here and get eleven takoyaki.\"", aff: 3, then: [
            { n: "You take her hand and walk her straight back down the seawall stairs. By the bottom, she's laughing too hard to talk." },
            { c: 'nagi', e: 'love', t: "You'd leave Upper Ginza for me. Mid-date. That's the most romantic thing anyone's ever done near a fountain." } ] },
          { t: "\"Give it a chance, it's nice up here.\"", aff: -1, then: [
            { c: 'nagi', e: 'neutral', t: "...Yeah. Sure. It's nice. I'll stand very still so I don't break anything." } ] },
          { t: "Buy her the tiny coffee and make a toast to it.", aff: 1, then: [
            { c: 'nagi', e: 'happy', t: "To the smallest coffee in Tokyo. May it never find out how small it is." } ] }
        ] }
      ]
    ]
  };

  // ------------------------------------------------------------------ SHIORI
  G.shiori.dates.spotScenes = {
    observatory: [
      [
        { n: "In the Sea Window tunnel, Shiori stops in front of a drowned bookshop. Through the glass you can see shelves, still standing, furred with green." },
        { c: 'shiori', e: 'surprised', t: "Kanda Antiquarian. I have its 2046 catalogue. I did not know the shelves survived." },
        { c: 'shiori', e: 'neutral', t: "Somewhere in there is a first edition of a book I have wanted since I was nine. It is now, I assume, mostly an eel." },
        { choice: [
          { t: "\"Tell me about the book.\"", aff: 3, then: [
            { n: "She does. For twenty minutes. A lighthouse keeper, a mystery, a cat who solves it. She has never told anyone the whole plot out loud before; you can tell, because she keeps checking that you are still there." },
            { c: 'shiori', e: 'blush', t: "You are still listening. I have noted it. In ink." } ] },
          { t: "\"Want me to ask Nagi to dive for it?\"", aff: 1, then: [
            { c: 'shiori', e: 'neutral', t: "No. Some things are better catalogued than retrieved. ...But thank you for offering to get me an eel." } ] }
        ] }
      ],
      [
        { n: "It is late, and the observatory is almost empty. The blue light makes Shiori's glasses glow." },
        { c: 'shiori', e: 'neutral', t: "When I was small I thought the city was asleep under the water. That if I was quiet enough I could hear it." },
        { c: 'shiori', e: 'blush', t: "I came here alone for years to listen. I never heard anything. Tonight I am finding it difficult to hear anything over my own heartbeat." },
        { c: 'shiori', e: 'blush', t: "That is not a metaphor. It is an observation. It is very loud. I would like you to stand closer, so that I can find out whether it gets louder." },
        { c: 'me', t: "...Does it?" },
        { c: 'shiori', e: 'love', t: "Yes. Considerably. I will need further data." }
      ]
    ],
    cinema: [
      [
        { n: "The floating cinema: rows of mismatched seats on a moored barge, the film projected onto the wall of a half-drowned office block. Tonight it's a pre-flood detective film." },
        { c: 'shiori', e: 'neutral', t: "The butler did it. I can tell from his shoes in the first scene. I will not say anything. I will simply know." },
        { n: "Forty minutes in, she grips your sleeve at the twist. It was not the butler." },
        { c: 'shiori', e: 'surprised', t: "It was the cello. How was it the cello. I have been doing this for twenty years." },
        { choice: [
          { t: "\"I guessed the cello.\" (You did not.)", aff: -1, then: [
            { c: 'shiori', e: 'angry', t: "You did not. Your face during the reveal was a perfect circle. I will be checking that against my notes." } ] },
          { t: "\"I love that you were wrong. You looked so happy about it.\"", aff: 3, then: [
            { c: 'shiori', e: 'love', t: "...I was. Nobody has surprised me in a very long time. The film did, briefly. You do it constantly. I am beginning to suspect that is why I keep coming." } ] }
        ] }
      ]
    ],
    rooftop: [
      [
        { n: "The rooftop gardens at dusk. Shiori has brought a book she does not open, and is instead reading the names on the seed packets." },
        { c: 'shiori', e: 'neutral', t: "'Momotaro Tomato'. 'Kyoto Red Carrot'. These are pre-flood varieties. Someone kept them going for forty years. Packet to packet. Season to season." },
        { c: 'shiori', e: 'happy', t: "It is a library, really. A library you can eat. My grandmother would have approved. She would have also eaten the catalogue." },
        { choice: [
          { t: "Plant a row together.", aff: 3, then: [
            { n: "You dig, she labels. Her labels are very precise. One says 'planted by S. Tsukishiro and {name}, on a good evening'." },
            { c: 'shiori', e: 'blush', t: "I have recorded the date. Come back with me when they come up. That is not a question. It is an entry." } ] },
          { t: "Just sit and watch the canal lights come on.", aff: 2, then: [
            { c: 'shiori', e: 'neutral', t: "Yes. Quiet. I like that you know when to be quiet. It is the rarest kind of literacy." } ] }
        ] }
      ]
    ],
    wheel: [
      [
        { n: "The half-submerged Ferris wheel turns slowly. When your gondola comes down, the bottom of it skims the water, and Shiori lifts her feet without being asked." },
        { c: 'shiori', e: 'neutral', t: "Every gondola has a number. Ours is 31. There were thirty-two. Number 32 is at the bottom of the bay. I looked it up before we came." },
        { c: 'shiori', e: 'blush', t: "I look everything up before I go anywhere. It is how I make sure nothing surprises me. You have made that system obsolete." },
        { n: "At the top, the whole drowned city is spread out under the moon. She stops talking. She takes your hand, and does not look at you, and does not let go." }
      ]
    ],
    divepoint: [
      [
        { n: "Sunken Street. The boat rocks. Shiori is sitting very precisely in the exact centre of the deck, holding the rail with both hands, wearing two life jackets." },
        { c: 'shiori', e: 'sad', t: "I am fine. This is fine. I cannot swim, and we are on a boat, above a street, which is underwater. All facts are in order." },
        { c: 'shiori', e: 'surprised', t: "Something just touched the hull. Do not tell me what it was. Tell me later. In writing." },
        { choice: [
          { t: "Sit next to her and describe what's down there, like a story.", aff: 3, then: [
            { n: "You tell her about the traffic light, the bus stop, the clownfish in the amber lamp. By the end she's leaning over the rail, just a little, to look." },
            { c: 'shiori', e: 'love', t: "You narrated a street to me. Nobody has ever read to me before. I am usually the one who reads." } ] },
          { t: "\"Want to try snorkelling? I'll hold you.\"", aff: -1, then: [
            { c: 'shiori', e: 'angry', t: "I am wearing two life jackets as a statement, {name}. Read the statement." } ] },
          { t: "Head back to shore early.", aff: 1, then: [
            { c: 'shiori', e: 'neutral', t: "...Thank you. Next time, take me somewhere with walls. I will make it up to you with a very dry library." } ] }
        ] }
      ]
    ]
  };

  // ------------------------------------------------------------------ REIKA
  G.reika.dates.spotScenes = {
    market: [
      [
        { n: "The floating market. Reika stands at the edge of the pier in a coat worth more than every boat in sight, staring at the takoyaki raft like it is a monument." },
        { c: 'reika', e: 'neutral', t: "This is it. The boat. The round things. I have watched it from the terrace for eleven years." },
        { c: 'reika', e: 'surprised', t: "How do I-- Do I simply ask? Do I need a reservation? Is there a dress code?" },
        { choice: [
          { t: "Show her how to order. Let her do it herself.", aff: 3, then: [
            { n: "She orders with great formality. The vendor calls her 'miss' and gives her an extra one. She eats it too fast and burns her mouth and does not care at all." },
            { c: 'reika', e: 'love', t: "That was the best thing I have ever eaten. Tell no one. Tell everyone. I have no idea which." } ] },
          { t: "Order for her.", aff: 1, then: [
            { c: 'reika', e: 'happy', t: "Efficient. ...Next time, I will do it myself. I want to have done it." } ] }
        ] }
      ],
      [
        { n: "Reika has learned the market. She greets vendors by name. Kimiko with the radishes asks after her mother. The man called Oi throws her a mikan." },
        { c: 'reika', e: 'happy', t: "Oi. Good evening. ...He likes it when I am rude. It is our arrangement." },
        { c: 'reika', e: 'blush', t: "Do you know what Father would say if he saw me here? With a courier? Eating from a boat?" },
        { c: 'reika', e: 'neutral', t: "Neither do I. That is the strange part. For the first time in my life I do not care what he would say. I only care what you think of the mikan." },
        { c: 'me', t: "It's a very good mikan." },
        { c: 'reika', e: 'love', t: "It is. Hold my hand while I peel it. I need one hand free and the other one occupied. That is simply logistics." }
      ]
    ],
    wheel: [
      [
        { n: "At the top of the half-drowned Ferris wheel, Upper Ginza gleams to one side and the dark canal city spreads out to the other. Reika looks at the canals." },
        { c: 'reika', e: 'neutral', t: "From the terrace you only see one half. Up here, you see the line where the money stops. It is very straight. Someone drew it." },
        { c: 'reika', e: 'sad', t: "My family drew it." },
        { choice: [
          { t: "\"Then you can draw a different one.\"", aff: 3, then: [
            { c: 'reika', e: 'surprised', t: "...You say that as though it is simple." },
            { c: 'reika', e: 'love', t: "It is not simple. But when you say it, I believe it for the length of a whole rotation. Ride it again with me. I need the belief to last." } ] },
          { t: "\"It's not your fault.\"", aff: 1, then: [
            { c: 'reika', e: 'neutral', t: "No. But it will be my responsibility. Those are different words, and I have started to learn the difference." } ] }
        ] }
      ]
    ],
    arcade: [
      [
        { n: "The drowned arcade. Water around the cabinets. Reika has been handed a toy gun for a shooting game and is holding it as if it might be ill." },
        { c: 'reika', e: 'neutral', t: "I was trained in archery, fencing, and etiquette for eleven dinner forks. None of it prepared me for 'Zombie Harbour 3'." },
        { n: "She tops the high score on her second try and turns around very slowly, very calmly." },
        { c: 'reika', e: 'happy', t: "I have entered my initials. RK. Let the canals know. Let them tremble." },
        { c: 'reika', e: 'blush', t: "...Do not look at me like that. Fine. It was fun. You may take me here again. I will need to defend my title." }
      ]
    ],
    observatory: [
      [
        { n: "In the Sea Window, a school of silver fish turns all at once around a drowned lamppost. Reika watches with her hand on the glass." },
        { c: 'reika', e: 'neutral', t: "Kurogane built the seawall to keep the sea out. Somebody else built this, to let people look at it. I prefer this person." },
        { c: 'reika', e: 'blush', t: "I have decided to stop pretending I do not enjoy things. It is exhausting. Effective tonight. You are the first to be informed." },
        { choice: [
          { t: "\"What do you enjoy?\"", aff: 3, then: [
            { c: 'reika', e: 'love', t: "Fish. Takoyaki. The pirate radio. Losing at cards to old men at the market. And-- That is enough for one evening. The list is long. You are on it. Near the top." } ] },
          { t: "\"I already knew.\"", aff: 2, then: [
            { c: 'reika', e: 'angry', t: "You did not. ...You did. How. I have an excellent face for lying. It was trained." } ] }
        ] }
      ]
    ],
    ginza: [
      [
        { n: "Upper Ginza. Reika's home ground. Staff bow as she passes. She has gone very still and very polite, in a way you have not seen in weeks." },
        { c: 'reika', e: 'neutral', t: "Good evening. Yes. Thank you. Lovely to see you. Please give my regards to your mother." },
        { c: 'reika', e: 'sad', t: "...I am sorry. Up here, I am somebody else. I did not want you to meet her." },
        { choice: [
          { t: "\"Let's go back down. I like the other one better.\"", aff: 3, then: [
            { n: "She laughs. Out loud, in Upper Ginza, in front of three shop assistants. They stare. She does not care." },
            { c: 'reika', e: 'love', t: "So do I. Take me down the stairs. Not the lift. I want to feel every step of it." } ] },
          { t: "\"She's fine too. She's still you.\"", aff: 1, then: [
            { c: 'reika', e: 'neutral', t: "...That is generous. Perhaps too generous. But I will try to believe it, for as long as we are up here." } ] },
          { t: "Make fun of the expensive coffee.", aff: 2, then: [
            { c: 'reika', e: 'happy', t: "Nine hundred yen. For a thimble. I have been saying it for years. Nobody listens. You listen." } ] }
        ] }
      ]
    ]
  };

  // ------------------------------------------------------------------ MIO
  G.mio.dates.spotScenes = {
    rooftop: [
      [
        { n: "The rooftop gardens. Mio has brought a basket: melon bread, a thermos, and one jellyfish bun whose tentacles have, for once, held." },
        { c: 'mio', e: 'happy', t: "Attempt forty-two! It survived the stairs! It survived the wind! I didn't want to waste it on a customer. I wanted you to see it alive." },
        { c: 'mio', e: 'blush', t: "That sounds like a weird thing to say about bread. It's still true." },
        { choice: [
          { t: "Eat it slowly and take it very seriously.", aff: 3, then: [
            { n: "You eat it tentacle by tentacle. She watches like a judge at a competition, nodding gravely at each bite." },
            { c: 'mio', e: 'love', t: "...You chewed the tentacles separately. Nobody does that. That's how I'd do it. I'm going to name attempt forty-three after you." } ] },
          { t: "Take a photo of it first.", aff: 2, then: [
            { c: 'mio', e: 'happy', t: "For the record! Yes! Send it to me. I'll put it on the café wall next to the failures. It deserves to be with its family." } ] }
        ] }
      ],
      [
        { n: "Night on the rooftop. The city's lights are reflected in a thousand canals. Mio has taken her headphones off. You have never seen her without them." },
        { c: 'mio', e: 'neutral', t: "I wear them so the world is quieter. Up here I don't need them. It's quiet already." },
        { c: 'mio', e: 'blush', t: "And you're quiet. Not boring. Quiet like... like the café before opening, when the ovens are warm and nobody's asked for anything yet." },
        { c: 'mio', e: 'love', t: "I could stay in that minute forever. I think I just did. With you. Okay. That's all. I said it. I'm putting the headphones back on now. ...No, I'm not. I'll leave them off." }
      ]
    ],
    observatory: [
      [
        { n: "In the Sea Window tunnel, a moon jellyfish drifts past the glass, glowing faintly in the blue." },
        { c: 'mio', e: 'surprised', t: "Oh. Oh. It's her. The real one. Not the bread one." },
        { c: 'mio', e: 'neutral', t: "Jellyfish don't have brains. Did you know? They just drift and glow and somehow it works out. I used to think that sounded nice." },
        { choice: [
          { t: "\"And now?\"", aff: 3, then: [
            { c: 'mio', e: 'blush', t: "Now I want to think about things. About... who I'm drifting next to. Things like that. Very brainy things." } ] },
          { t: "\"You're not a jellyfish, you're a whole baker.\"", aff: 2, then: [
            { c: 'mio', e: 'happy', t: "A whole baker! Yes! With a brain! It mostly thinks about flour, but it's in there." } ] }
        ] }
      ]
    ],
    cinema: [
      [
        { n: "The floating cinema. Tonight's film is an old romance, projected onto a drowned office tower. Mio cries at the trailer." },
        { c: 'mio', e: 'sad', t: "It's not even the film yet. It's an advert for a different film. I'm fine. I'm a very efficient crier." },
        { n: "By the end, she has your sleeve in both hands and is completely silent, watching the couple on the wall find each other in the rain." },
        { c: 'mio', e: 'love', t: "...They didn't say anything. At the end. They just stood there. I think that's how you know it's real. When you don't need to say it." },
        { c: 'mio', e: 'blush', t: "Sorry. That was a lot. I'm going to hold onto your sleeve a little longer, if that's okay. For balance. The barge is rocking. It's not rocking." }
      ]
    ],
    shrine: [
      [
        { n: "The Sunken Shrine. Mio rings the bell carefully, as though it might break, and then claps twice, much louder than she meant to." },
        { c: 'mio', e: 'surprised', t: "Sorry! Sorry, gods. That was loud. I'm out of practice." },
        { c: 'mio', e: 'neutral', t: "Do you want to know what I wished for? You're not supposed to tell. But I'm really bad at secrets. Ask the radio." },
        { choice: [
          { t: "\"Keep it. Let it come true.\"", aff: 3, then: [
            { c: 'mio', e: 'love', t: "Okay. I'll keep it. ...It's going really well so far, by the way. It's standing right next to me." } ] },
          { t: "\"Tell me.\"", aff: 1, then: [
            { c: 'mio', e: 'blush', t: "That the bread holds. That the cats stay fat. And... one more. I'll tell you that one later. A lot later. Maybe on a rooftop." } ] }
        ] }
      ]
    ],
    arcade: [
      [
        { n: "The drowned arcade is loud, bright, wet, and full. Mio is standing very close to you with her headphones on, unplugged, both hands clamped over them." },
        { c: 'mio', e: 'sad', t: "It's fine! It's really fun! The noise is fine! Everything is beeping at the same time, which is a normal amount of beeping!" },
        { c: 'mio', e: 'surprised', t: "A machine just yelled 'FINISH HIM'. At me. Personally." },
        { choice: [
          { t: "Win her a plush jellyfish from the crane game, then leave.", aff: 3, then: [
            { n: "It takes eleven tries. You get it on the twelfth. She hugs it, and then you, and then it again, on the walk out into the quiet." },
            { c: 'mio', e: 'love', t: "You got me out AND you got me a jellyfish. That's two rescues. I owe you two breads. And maybe something else. Later. Shh." } ] },
          { t: "\"Try one game, you might like it.\"", aff: -1, then: [
            { c: 'mio', e: 'sad', t: "...Okay. One. If I die in Zombie Harbour, tell the cats I loved them." } ] }
        ] }
      ]
    ]
  };

  // ------------------------------------------------------------------ KAEDE
  G.kaede.dates.spotScenes = {
    arcade: [
      [
        { n: "The drowned arcade. Kaede walks straight to the back, to a battered racing cabinet called Neon Drift 2, and pats it like an old dog." },
        { c: 'kaede', e: 'happy', t: "This is where I learned to take a corner, kid. Eleven years old, standing on a crate to reach the pedals." },
        { c: 'kaede', e: 'neutral', t: "The top score on Shark Panic over there? KDE? That's me. Some diver's been chasing it for ten years. Don't tell her." },
        { choice: [
          { t: "Race her. Go all out.", aff: 3, then: [
            { n: "You lose by six seconds. She nearly loses by nine, because she keeps looking over at your screen to laugh at your driving." },
            { c: 'kaede', e: 'love', t: "You drive like a shopping trolley with ambition. I love it. Again. Best of five. Loser buys the gum." } ] },
          { t: "Ask her to teach you the corners.", aff: 2, then: [
            { c: 'kaede', e: 'happy', t: "Brake before, not during. Look where you want to go, not at the wall. ...Works for most things, actually." } ] }
        ] }
      ],
      [
        { n: "Late, and the arcade is almost empty. Water laps against the cabinets. Kaede is sitting in the Neon Drift seat, not playing, just looking at the attract screen loop." },
        { c: 'kaede', e: 'neutral', t: "Juri and I used to come here after races. She'd always pick the blue car. I'd always pick the purple." },
        { c: 'kaede', e: 'sad', t: "I haven't sat in this seat since she left. Thought it'd hurt. It doesn't, much. Weird." },
        { c: 'kaede', e: 'blush', t: "Probably because someone's leaning on the cabinet looking at me like I hung the moon. Stop that. ...Don't stop that." },
        { c: 'me', t: "Pick the purple car." },
        { c: 'kaede', e: 'love', t: "Always, kid. Always the purple." }
      ]
    ],
    market: [
      [
        { n: "The floating market at night. Kaede knows every engine in the canal by its cough, and names them as boats go past." },
        { c: 'kaede', e: 'happy', t: "That's Tetsu's Yamaha. Needs new plugs. That's the tofu boat, two-stroke, God help it. That one's a Kurogane electric. Silent. Creepy. No soul." },
        { c: 'kaede', e: 'neutral', t: "You learn a city by its engines. Ume's is the loudest. Nobody's told her. Nobody will." },
        { choice: [
          { t: "\"What does mine sound like?\"", aff: 3, then: [
            { c: 'kaede', e: 'blush', t: "Your courier skiff? Like a cough in a tin. ...But I can pick it out from the whole canal now. Every time. I always know when you're coming. Make of that what you want." } ] },
          { t: "Buy her a pack of spearmint gum.", aff: 2, then: [
            { c: 'kaede', e: 'happy', t: "Oh, you know the way to my heart. It's through the gum. Direct route. No tolls." } ] }
        ] }
      ]
    ],
    divepoint: [
      [
        { n: "Sunken Street. Kaede has borrowed a boat and is lying on the deck with her head over the side, looking down at a car on the drowned street below." },
        { c: 'kaede', e: 'surprised', t: "That's a 2041 Hondata. Fuel cell. They only made four hundred. I'd sell a kidney to get that engine running." },
        { c: 'kaede', e: 'happy', t: "Not my kidney. Yours. You've got two. You're not using both." },
        { choice: [
          { t: "\"Deal. One kidney, if I get a ride in it.\"", aff: 3, then: [
            { c: 'kaede', e: 'love', t: "Ha! First ride. Passenger seat. Windows down. That's a promise, and I don't make many. Shake on it. ...Hold on a second longer. Okay. Now let go." } ] },
          { t: "\"You'd really fix something that's been underwater for forty years?\"", aff: 2, then: [
            { c: 'kaede', e: 'neutral', t: "Everything in this city's been underwater, kid. Doesn't mean it's done. Just means it needs someone stubborn." } ] }
        ] }
      ]
    ],
    wheel: [
      [
        { n: "The Ferris wheel creaks as it turns. Kaede has spent the whole ride with her ear pressed against the gondola wall." },
        { c: 'kaede', e: 'angry', t: "Main bearing's shot. Hear that tick? Every rotation. This whole thing's running on prayers and grease." },
        { c: 'kaede', e: 'neutral', t: "...I'm doing it again. I'm on a date, at the top of a Ferris wheel, at sunset, and I'm diagnosing the bearing." },
        { c: 'kaede', e: 'blush', t: "Okay. Okay, I'm looking at the view. ...The view's you. That's where my eyes went. Engine's fine. Engine can wait." }
      ]
    ],
    ginza: [
      [
        { n: "Upper Ginza. Kaede's leather jacket and grease-stained jeans are attracting looks. A security guard has followed you for two terraces." },
        { c: 'kaede', e: 'angry', t: "Kid. Why are we here. Everything smells like money and cucumber. There's a fountain doing a little dance. I hate the fountain." },
        { c: 'kaede', e: 'neutral', t: "Neon Tide used to race past this wall. They'd call the patrol on us. Now I'm up here buying a nine-hundred-yen coffee. Juri would laugh herself sick." },
        { choice: [
          { t: "\"Want to go race past it instead?\"", aff: 3, then: [
            { n: "Twenty minutes later you are in her skiff, flat out along the bottom of the seawall, the dancing fountain far above you. She is laughing like you've never heard." },
            { c: 'kaede', e: 'love', t: "NOW it's a date! THIS is Upper Ginza! From down here, at forty knots! Hold on, kid, I'm doing the corner!" } ] },
          { t: "\"Let's find somewhere with a dress code you'd break on purpose.\"", aff: 2, then: [
            { c: 'kaede', e: 'happy', t: "Ha. Now you're talking. Let's go get thrown out of somewhere classy." } ] },
          { t: "\"Try to enjoy it, just for me.\"", aff: -1, then: [
            { c: 'kaede', e: 'sad', t: "...For you. Sure. I'll stand here. Like a wrench in a jewellery box." } ] }
        ] }
      ]
    ]
  };

  // ------------------------------------------------------------------ MIZUHA
  G.mizuha.dates.spotScenes = {
    observatory: [
      [
        { n: "In the Sea Window tunnel, Mizuha stops in front of a drowned noodle shop. Behind the glass, a cat-shaped lucky charm still waves its paw, slowly, in the current." },
        { c: 'mizuha', e: 'surprised', t: "Oh. It is still waving. Mother told me about this shop. She said the owner made broth for the shrine every New Year." },
        { c: 'mizuha', e: 'sad', t: "I have kept the shrine above the water for ten years. I have never once come to see what is below it." },
        { choice: [
          { t: "\"Then let's look at all of it. Every shop. Together.\"", aff: 3, then: [
            { n: "You walk the whole tunnel, slowly. At each shop she tells you a story her mother told her. Some of them are clearly invented. She does not seem to mind." },
            { c: 'mizuha', e: 'love', t: "I have been keeping the top half of a city. You have given me the bottom half. I will write it all down tonight. The tide, and this." } ] },
          { t: "Stand with her in silence by the cat.", aff: 2, then: [
            { c: 'mizuha', e: 'neutral', t: "...Thank you. It is a good silence. The Minister would approve. He is a connoisseur." } ] }
        ] }
      ],
      [
        { n: "Late in the evening, at the far end of the tunnel. Mizuha has her palm flat against the glass, as if feeling for a heartbeat." },
        { c: 'mizuha', e: 'neutral', t: "The tide turns in two minutes. I can feel it in the glass. Everything out there leans the other way, very slightly." },
        { c: 'mizuha', e: 'blush', t: "I have felt that same lean for weeks now. Not in the water. In me. Towards you." },
        { c: 'mizuha', e: 'love', t: "I wanted to tell you exactly when it turned. It turned now. Nineteen forty-one. I am writing it down." }
      ]
    ],
    wheel: [
      [
        { n: "The Ferris wheel lifts you over the drowned city. From the top, Mizuha can see her own hill, and the shrine, and the single light she always leaves on." },
        { c: 'mizuha', e: 'surprised', t: "It looks so small. I thought it was the whole world. It is a dot. Look. You could cover it with a thumb." },
        { c: 'mizuha', e: 'sad', t: "...I left the light on so nobody would think the shrine was empty. I think I was the one who needed to believe that." },
        { choice: [
          { t: "\"It isn't empty. You're in it. And now I visit.\"", aff: 3, then: [
            { c: 'mizuha', e: 'love', t: "Yes. Two of us, and a heron. That is a congregation. I will tell the gods. They will be delighted. They are very short of company." } ] },
          { t: "Put your hand over the shrine, then take it away.", aff: 2, then: [
            { c: 'mizuha', e: 'happy', t: "Gone. And back. A small miracle. You should take up the profession. The pay is taiyaki." } ] }
        ] }
      ]
    ],
    cinema: [
      [
        { n: "The floating cinema. It is a silent film tonight, with a live pianist on a second barge. Mizuha has bought two taiyaki and is eating one, tail first, very seriously." },
        { c: 'mizuha', e: 'neutral', t: "I have never seen a film. Not one. The shrine has no screen. The Minister is opposed to cinema on principle." },
        { n: "Halfway through, the heroine runs to the station in the rain. Mizuha stops eating. She stays very still until the end." },
        { c: 'mizuha', e: 'blush', t: "She ran. She just... ran down the hill. I did not know people were allowed to do that. Leave the steps. Run." },
        { c: 'mizuha', e: 'love', t: "Here. The other taiyaki is for you. I have eaten the tail already, I am sorry. Next time I will save it. That is a promise and also a confession." }
      ]
    ],
    rooftop: [
      [
        { n: "The rooftop gardens. Mizuha walks the raised beds slowly, reading the soil the way she reads the tide." },
        { c: 'mizuha', e: 'neutral', t: "These tomatoes are three days from ripe. That one will split if it rains on Thursday. It will rain on Thursday." },
        { c: 'mizuha', e: 'happy', t: "I would like a garden. At the shrine. The hill has room. I have never planted anything I would be there to see grow." },
        { choice: [
          { t: "\"I'll help you dig it. This weekend.\"", aff: 3, then: [
            { c: 'mizuha', e: 'love', t: "This weekend. You said it with a date attached. That is a tide table. You cannot take back a tide table. I am holding you to it." } ] },
          { t: "\"You'll be there. You'll see it grow.\"", aff: 2, then: [
            { c: 'mizuha', e: 'blush', t: "...Yes. I will. I think, perhaps, I would like to stay long enough to see a great many things grow." } ] }
        ] }
      ]
    ],
    divepoint: [
      [
        { n: "Sunken Street. The boat rocks over the drowned avenue. Mizuha is sitting very upright, staring at the water, holding her ledger to her chest." },
        { c: 'mizuha', e: 'sad', t: "I know this water. I know it to the minute. I have never been on top of it. My mother went out on a boat like this. To the old street. For the bell." },
        { c: 'mizuha', e: 'neutral', t: "I am fine. I would simply like to be facing the shore. And for you to keep talking. About anything. Your shoes. The weather. The Minister's crimes." },
        { choice: [
          { t: "Sit facing the shore with her and talk until she laughs.", aff: 3, then: [
            { n: "You talk about the Minister's crimes for a long time. Theft of a taiyaki. Assault on a postman. Contempt of the gods. By the end she's laughing into her sleeve." },
            { c: 'mizuha', e: 'love', t: "I was on the water for forty minutes and I did not count them. Thank you. That has not happened in ten years." } ] },
          { t: "\"Want to look down? It's beautiful.\"", aff: -2, then: [
            { c: 'mizuha', e: 'sad', t: "...No. Not yet. Please take us back. I am sorry. One day. Not today." } ] }
        ] }
      ]
    ]
  };
})();
