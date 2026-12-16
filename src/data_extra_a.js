/* Extra talk scenes for Nagi and Shiori (writer A). Doubles each affection tier from 6 to 12 scenes. */
(function () {
  const G = window.GAME_DATA.girls;

  // ================================================================ NAGI
  // ---- tier 0: Acquaintance
  G.nagi.talk[0].push(
    [
      { n: "Nagi is crouched on the pier, untangling a fishing line from a seagull's foot. The seagull is not grateful." },
      { c: 'nagi', e: 'angry', t: "Hold STILL, you feathered gremlin! I'm helping! This is helping!" },
      { choice: [
        { t: "Hold its wings for her.", aff: 3, then: [
          { n: "Together you get the line off. The gull bites you both on the way out, fairly." },
          { c: 'nagi', e: 'happy', t: "Ha! Look at us. Bite twins. That's a bond now, Parcel. Can't undo it." } ] },
        { t: "\"Maybe leave it? It looks fine.\"", aff: -1, then: [
          { c: 'nagi', e: 'neutral', t: "It's got a hook in its toe. You'd be fine with a hook in your toe? ...Okay, maybe you would. You look tough. Ish." } ] },
        { t: "Offer it a piece of fish sausage as a distraction.", aff: 2, then: [
          { c: 'nagi', e: 'surprised', t: "Oh, smart! Bribery! The oldest salvage technique!" },
          { n: "The gull eats the sausage. Nagi frees the toe. Everyone wins except the sausage." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'happy', t: "Parcel! Look what came up this morning. A telephone. With a CORD. You put your finger in the little holes and spin it." },
      { c: 'me', t: "That's a rotary phone. They're from before the flood. Way before." },
      { c: 'nagi', e: 'surprised', t: "Before before? Like, so before that people had to wait for the circle to come back?" },
      { c: 'nagi', e: 'happy', t: "Imagine calling someone you love and having to wait for the circle. Every number. Torture." },
      { c: 'nagi', e: 'neutral', t: "...Actually, kind of romantic. You'd have time to chicken out. Seven chances." }
    ],
    [
      { n: "Nagi is sitting on the edge of the Sazae-maru, swinging her bare feet over the canal and eating rice crackers out of a dive bag." },
      { c: 'nagi', e: 'neutral', t: "Quiz. What's the most dangerous thing on the bottom? Not sharks. Wrong. Not eels either." },
      { choice: [
        { t: "\"Rust.\"", aff: 1, then: [
          { c: 'nagi', e: 'neutral', t: "Close! Rust is mean. But it's slow. It warns you." } ] },
        { t: "\"Getting greedy.\"", aff: 3, then: [
          { c: 'nagi', e: 'surprised', t: "...Huh. Yeah. That's the one." },
          { c: 'nagi', e: 'neutral', t: "You see something shiny ten metres further and your air says no and your heart says yes. People don't come up from that." } ] },
        { t: "\"Jellyfish.\"", aff: 0, then: [
          { c: 'nagi', e: 'happy', t: "Ha! The jellyfish thing again! You're obsessed. I like it. Wrong, though." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'happy', t: "Parcel, settle another bet. If you could breathe underwater for one day, what's the first thing you'd do?" },
      { choice: [
        { t: "\"Walk down the old Ginza line tunnels.\"", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "YES. The trains are still in there, you know. Doors open. Like everyone just stepped out for a second." } ] },
        { t: "\"Nap on the bottom. No deliveries down there.\"", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "Ha! The bottom is super quiet. Napping is legit. A turtle would probably sit on you." } ] },
        { t: "\"Find out what happened to your dad's boat.\"", aff: -1, then: [
          { c: 'nagi', e: 'sad', t: "...You heard about that, huh. Yeah. Maybe. Let's do a fun answer, though. It's a fun question." } ] }
      ] }
    ],
    [
      { n: "Nagi is arguing with a vending machine on the pier, which has eaten her coin and given her nothing." },
      { c: 'nagi', e: 'angry', t: "That was my LAST hundred yen! I pulled that coin out of a fountain at nine metres! It's MINE twice!" },
      { c: 'nagi', e: 'neutral', t: "Okay. Fine. New plan." },
      { n: "She gives the machine one precise kick, low on the left. A can of melon soda rolls out. Then a second one." },
      { c: 'nagi', e: 'happy', t: "Interest. Here, Parcel. You witnessed it. That makes you an accomplice. Drink up." }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Hey. You're a courier. Be honest. What's the weirdest thing anybody ever made you deliver?" },
      { choice: [
        { t: "\"A wedding cake to a houseboat that sank before I got there.\"", aff: 2, then: [
          { c: 'nagi', e: 'surprised', t: "No! What did you do with the cake?" },
          { c: 'me', t: "Delivered it to the people on the roof. They were very calm about it." },
          { c: 'nagi', e: 'happy', t: "That's the most Tokyo thing I've ever heard." } ] },
        { t: "\"A live octopus with a name tag.\"", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "Was the octopus nice? Octopuses are usually nice. They just have too many hands for their feelings." } ] },
        { t: "\"I can't tell you. Courier confidentiality.\"", aff: 1, then: [
          { c: 'nagi', e: 'angry', t: "Ugh! Mystery! You'll crack eventually, Parcel. Everybody cracks at the takoyaki boat." } ] }
      ] }
    ]
  );

  // ---- tier 1: Friend
  G.nagi.talk[1].push(
    [
      { n: "Nagi is wrestling a heavy brass porthole onto the deck of the Sazae-maru. It is winning." },
      { c: 'nagi', e: 'happy', t: "Parcel! Grab the other side! On three! One, two-- I said three!" },
      { n: "You lift it together. It is very, very heavy. It is also beautiful, green with age, the glass still whole." },
      { c: 'nagi', e: 'neutral', t: "Came off a hotel on old Odaiba. Somebody looked out of this every morning. On holiday. At the sea." },
      { c: 'nagi', e: 'happy', t: "Funny, right? They came all that way to look at the sea and then the sea came to look at them." }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Hey, can I tell you something embarrassing? You have to swear on your bike. Your boat. Whatever couriers swear on." },
      { choice: [
        { t: "\"I swear on the Otter Express logo.\"", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "Okay, that's binding. Granny Ume would hunt you." } ] },
        { t: "\"No promises. I might tell Daigo.\"", aff: -1, then: [
          { c: 'nagi', e: 'angry', t: "Then you get nothing! Daigo has the mouth of a foghorn!" } ] }
      ] },
      { c: 'nagi', e: 'blush', t: "I can't whistle. I'm twenty-one and I've been underwater half my life and I cannot whistle. I just blow air. Like a sad kettle." },
      { c: 'nagi', e: 'neutral', t: "Don't teach me. I'll get mad. ...Okay, teach me a little." }
    ],
    [
      { n: "It's raining. Nagi is sitting under the Otter Express awning with her hood up, watching the canal fill up with circles." },
      { c: 'nagi', e: 'neutral', t: "No diving today. Visibility's like soup. Miso soup. The bottom's all stirred up." },
      { choice: [
        { t: "Sit down next to her and just watch the rain.", aff: 3, then: [
          { n: "For a while neither of you says anything. Nagi's knee bounces, then slowly goes still." },
          { c: 'nagi', e: 'blush', t: "...This is nice. I'm bad at sitting still. You make it easy. Weird." } ] },
        { t: "\"Want to go to the arcade instead?\"", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "Ooh, the drowned one? The claw machine there has a real pearl in it. I've lost four thousand yen to that pearl. It's personal." } ] },
        { t: "\"You must be bored out of your mind.\"", aff: 0, then: [
          { c: 'nagi', e: 'neutral', t: "Yeah. Totally. Climbing the walls. Not out loud, though. Out loud I'm very zen." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'happy', t: "Parcel, Parcel, I found a toy. Look. A little plastic robot. One arm. Says MADE IN JAPAN on the foot." },
      { c: 'nagi', e: 'neutral', t: "I'm giving it to the oden boat guy's grandson. He collects one-armed things. Long story. He's got a one-armed crab." },
      { choice: [
        { t: "\"That's really kind of you.\"", aff: 1, then: [
          { c: 'nagi', e: 'blush', t: "Nah, it's nothing. I find a thousand things a year. Somebody should get to be happy about one." } ] },
        { t: "\"You keep anything for yourself?\"", aff: 3, then: [
          { c: 'nagi', e: 'surprised', t: "...Nobody ever asks that." },
          { c: 'nagi', e: 'neutral', t: "One thing. A compass. Dad's. It points a little west of north. Always has. I like that it's a bit wrong. Like it's got its own idea." } ] }
      ] }
    ],
    [
      { n: "Nagi is at the edge of the pier doing stretches that do not look physically possible." },
      { c: 'nagi', e: 'happy', t: "Breath training! Wanna try? Lie on the planks. Breathe in for four. Hold for seven. Out for eight." },
      { c: 'me', t: "...Like this?" },
      { c: 'nagi', e: 'happy', t: "Yeah! You're doing great! Your face is going a fun colour!" },
      { c: 'nagi', e: 'neutral', t: "Okay, breathe out. All of it. ...See? You were scared you'd run out. You never run out as fast as you think." },
      { c: 'nagi', e: 'happy', t: "That's the whole secret of diving. Don't tell anyone. They'll stop paying me." }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Parcel. Real talk. Daigo said you've been doing night deliveries out by the seawall." },
      { c: 'nagi', e: 'angry', t: "The current out there at night turns in about four seconds. You know that, right? You KNOW that?" },
      { choice: [
        { t: "\"I didn't know. Thanks for telling me.\"", aff: 3, then: [
          { c: 'nagi', e: 'neutral', t: "...Okay. Good. Stay inside the red buoys after dark. Promise." },
          { c: 'nagi', e: 'blush', t: "Not for any reason. I just don't want to have to fish you out. You'd be heavy. Wet clothes." } ] },
        { t: "\"I'll be fine. I'm careful.\"", aff: -1, then: [
          { c: 'nagi', e: 'angry', t: "Everybody's careful. The sea doesn't care how careful you are! Ugh. Just... stay inside the red buoys." } ] }
      ] }
    ]
  );

  // ---- tier 2: Close
  G.nagi.talk[2].push(
    [
      { n: "Nagi is sitting cross-legged on the Sazae-maru, carefully gluing a cracked dive mask. Her tongue is poking out of the corner of her mouth." },
      { c: 'nagi', e: 'neutral', t: "First mask I ever had. Dad bought it when I was nine. Too big. I had to hold it on with one hand." },
      { c: 'nagi', e: 'happy', t: "Saw my first sea turtle through this. Right over the old Shibuya 109 sign. She looked at me like I was late." },
      { choice: [
        { t: "\"Can I see? I'll hold it while the glue sets.\"", aff: 3, then: [
          { n: "She hands it over very carefully, as if it were a bird." },
          { c: 'nagi', e: 'blush', t: "Don't drop it. Or do, and then I get to yell at you, which is also fun." } ] },
        { t: "\"Why not just buy a new one?\"", aff: -1, then: [
          { c: 'nagi', e: 'angry', t: "Because a new one hasn't seen anything, Parcel." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Hey. When you go home at night. To the cabin. Is it quiet?" },
      { c: 'me', t: "Pretty quiet. The boats, mostly. Sometimes the radio." },
      { c: 'nagi', e: 'sad', t: "Ours is too quiet. Since Dad. Mom keeps the radio on all night so there's a voice in the house." },
      { c: 'nagi', e: 'neutral', t: "DJ Kurage's basically my stepmom at this point. Don't tell her. She'd make it a bit on air." },
      { choice: [
        { t: "\"You can call me when it's too quiet. Any time.\"", aff: 3, then: [
          { c: 'nagi', e: 'blush', t: "...Any time? Even three in the morning? I'm warning you, I will actually do it." } ] },
        { t: "\"Kurage's a good stepmom. Very honest.\"", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "Ha! Brutally honest! She told a caller his boyfriend was a 'damp towel of a man'. Live!" } ] }
      ] }
    ],
    [
      { n: "Nagi has a small whiteboard propped against the cabin of the Sazae-maru. On it, in marker: DAYS SINCE LAST INCIDENT: 0." },
      { c: 'me', t: "What was the incident?" },
      { c: 'nagi', e: 'blush', t: "I fell in. Off the pier. On land. Walking. While looking at you wave." },
      { c: 'nagi', e: 'angry', t: "That's not what happened. The pier moved. The pier has been moving for years. Someone should look into it." }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Parcel... can I ask something heavy? Just a little heavy. Like a weight belt, not an anchor." },
      { c: 'nagi', e: 'sad', t: "Do you think it's stupid? That I still dive where Dad went down? Everybody says I should stop looking. Mom too." },
      { choice: [
        { t: "\"It's not stupid. It's how you talk to him.\"", aff: 3, then: [
          { c: 'nagi', e: 'surprised', t: "..." },
          { c: 'nagi', e: 'sad', t: "Yeah. Yeah, that's exactly it. I tell him the visibility. Out loud. Through the regulator. It comes out as bubbles." },
          { c: 'nagi', e: 'neutral', t: "Thanks, Parcel. You didn't tell me to stop. Nobody ever doesn't tell me to stop." } ] },
        { t: "\"Maybe your mom's right.\"", aff: -2, then: [
          { c: 'nagi', e: 'sad', t: "...Yeah. Maybe. Forget I asked." } ] },
        { t: "\"Do you want company down there sometime?\"", aff: 2, then: [
          { c: 'nagi', e: 'blush', t: "You'd... huh. You'd need lessons. A lot of lessons. ...I'd teach you. Slowly." } ] }
      ] }
    ],
    [
      { n: "Nagi is eating takoyaki at the stern of the boat, and she has clearly bought two portions. One is untouched." },
      { c: 'nagi', e: 'neutral', t: "Oh. That one. That's for... whoever. Whoever walks by. Statistically. It was going to be someone." },
      { c: 'nagi', e: 'blush', t: "It's you. Obviously. Eat it before it gets cold. I timed it from your delivery route." },
      { choice: [
        { t: "\"You timed my route?\"", aff: 2, then: [
          { c: 'nagi', e: 'blush', t: "It's a salvage skill! Reading currents! You're a current! ...That came out weird. Eat." } ] },
        { t: "Eat one and offer her one off the stick.", aff: 3, then: [
          { n: "She takes it straight off the stick with her teeth, then goes very red." },
          { c: 'nagi', e: 'blush', t: "That was efficient. That's all that was." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'happy', t: "Guess what. Guess what. I got a letter. A real paper one. From a museum in Sapporo." },
      { c: 'nagi', e: 'happy', t: "They want the porthole! The hotel one! For an exhibit. About people who looked at the sea." },
      { c: 'nagi', e: 'neutral', t: "...I'm not gonna send it. Isn't that dumb? I'm keeping a three-hundred-kilo window because I liked the way you held it." },
      { choice: [
        { t: "\"Send it. More people should get to look through it.\"", aff: 1, then: [
          { c: 'nagi', e: 'neutral', t: "...Yeah. Yeah, you're right. Ugh. You're so fair. It's annoying." } ] },
        { t: "\"Keep it. Some things should stay in the city.\"", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "Right?! The city found it. The city keeps it. That's the salvage law. I just made it up, but still." } ] }
      ] }
    ]
  );

  // ---- tier 3: Crush
  G.nagi.talk[3].push(
    [
      { n: "Nagi is waiting at the end of your delivery route with two cans of melon soda. She is pretending to be very casual about it and failing completely." },
      { c: 'nagi', e: 'blush', t: "Oh! You! Here! What a coincidence. I was just. Standing. With two sodas. For no reason." },
      { choice: [
        { t: "\"You know my route by heart now, don't you.\"", aff: 3, then: [
          { c: 'nagi', e: 'blush', t: "...Every stop. Every single one. Including the one where you talk to the cat. You do a voice for the cat, {name}." } ] },
        { t: "Take a soda and clink it against hers.", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "Cheers! To... soda! And standing! Great. Good toast. Nailed it." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Can I tell you a dive secret? When you're coming up from deep, you have to stop. Hang there. Let your body catch up." },
      { c: 'nagi', e: 'blush', t: "Lately I feel like that all the time. Around you. Like I came up too fast and I have to hang in the water for a bit or something'll go wrong." },
      { c: 'nagi', e: 'blush', t: "...That was a lot. I said a lot. Daigo was right. I'm a lot." },
      { choice: [
        { t: "\"I'll hang in the water with you as long as you need.\"", aff: 3, then: [
          { c: 'nagi', e: 'love', t: "...Okay. Okay. That's a very good answer. Shut up. That's a very good answer." } ] },
        { t: "\"You're not a lot. You're exactly enough.\"", aff: 3, then: [
          { c: 'nagi', e: 'blush', t: "Stop it. I'm going to fall off the pier. Again. And it'll be your fault this time, officially." } ] }
      ] }
    ],
    [
      { n: "Nagi is sitting on the roof of the Otter Express shack, legs dangling. She pats the space beside her." },
      { c: 'nagi', e: 'neutral', t: "Best view on the canal. Granny Ume doesn't know I come up here. Granny Ume knows I come up here." },
      { n: "Below, the evening boats light their lanterns one at a time, like someone is counting." },
      { c: 'nagi', e: 'blush', t: "Hey, {name}. Your shoulder looks really... comfortable. Structurally. As a diver. I'm just saying it's well built." },
      { choice: [
        { t: "\"It's free.\"", aff: 3, then: [
          { n: "She leans her head on it. She is very warm and smells like salt and sunscreen." },
          { c: 'nagi', e: 'love', t: "Yep. Good shoulder. Five stars. Would salvage." } ] },
        { t: "\"Is that a request?\"", aff: 2, then: [
          { c: 'nagi', e: 'blush', t: "It's a COMPLIMENT. Requests are... it's both. Fine. It's both." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Okay, I need advice. Purely for a friend again. Same friend. Diver friend." },
      { c: 'nagi', e: 'blush', t: "She wants to ask someone to watch the sunrise from the Sazae-maru. Is that too much? Too much like a date? It's a boat. Boats are practical." },
      { choice: [
        { t: "\"Tell your friend I'll be there at five.\"", aff: 3, then: [
          { c: 'nagi', e: 'surprised', t: "I didn't-- that's not-- how did you know it was--" },
          { c: 'nagi', e: 'love', t: "...Four forty-five. The light's better. Bring a jacket. Bring your jacket. I'll steal it." } ] },
        { t: "\"Your friend should just say what she means.\"", aff: 1, then: [
          { c: 'nagi', e: 'angry', t: "My friend is TRYING, Parcel! My friend is doing her BEST!" } ] }
      ] }
    ],
    [
      { n: "Nagi is staring at her reflection in a puddle on the pier, holding her hair back with both hands and frowning." },
      { c: 'nagi', e: 'surprised', t: "Gah! You weren't supposed to see that. I was. Checking for. Seaweed." },
      { c: 'nagi', e: 'blush', t: "...Mio said I'd look nice with it up. Like, for a thing. Not a thing. Any thing. Do I look stupid?" },
      { choice: [
        { t: "\"You look beautiful.\"", aff: 3, then: [
          { c: 'nagi', e: 'love', t: "...Nobody's ever said that word to me. Not about me. Wow. Okay. I'm keeping that one in the compass box." } ] },
        { t: "\"You look like you. That's my favourite.\"", aff: 3, then: [
          { c: 'nagi', e: 'blush', t: "That's cheating! That's such a good answer it's cheating!" } ] },
        { t: "\"It's fine either way.\"", aff: -1, then: [
          { c: 'nagi', e: 'neutral', t: "...Fine. Fine is fine. Fine is a word." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "Hey. I made you something. Don't laugh." },
      { n: "She holds out a little pendant on a cord: a disc of pale green sea glass, worn smooth, with a hole bored through it by hand." },
      { c: 'nagi', e: 'blush', t: "From the station platform at Shimbashi. Under fourteen metres. It was a bottle once, probably. Now it's yours. The sea made it. I just drilled it." },
      { c: 'nagi', e: 'blush', t: "So, you know. When you're on a long route. Something of mine goes with you." }
    ]
  );

  // ---- tier 4: In love
  G.nagi.talk[4].push(
    [
      { n: "Nagi grabs your hand the second you step onto the pier and tows you to the end of it, grinning like she's found treasure." },
      { c: 'nagi', e: 'happy', t: "Close your eyes. Closer. More closed. Okay. Open." },
      { n: "On the planks, written in chalk in her messy capitals: N + {name}. Underneath, very small: (the pier moved. not me.)" },
      { c: 'nagi', e: 'love', t: "Daigo says it's juvenile. Daigo is single. The tide'll wash it off tonight anyway. That's the point. I'll write it again tomorrow." }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "I dived the Shibuya site again yesterday. Where Dad went down." },
      { c: 'nagi', e: 'love', t: "I told him about you. Through the regulator. It took a lot of bubbles. I think he got the gist." },
      { choice: [
        { t: "\"What do you think he'd say?\"", aff: 3, then: [
          { c: 'nagi', e: 'happy', t: "He'd say 'about time, kid' and then challenge you to arm wrestling. And lose. He always lost on purpose. I only figured that out last year." } ] },
        { t: "Pull her into a hug.", aff: 3, then: [
          { n: "She holds on for a long moment, face pressed into your jacket." },
          { c: 'nagi', e: 'love', t: "...Yeah. That's what I wanted. I didn't know how to ask." } ] }
      ] }
    ],
    [
      { n: "Nagi is sitting on the edge of the Sazae-maru, sharing one pair of earbuds with you. Radio Minamo hisses gently between songs." },
      { c: 'nagi', e: 'blush', t: "If Kurage plays a love song right now I'm going to throw myself in the canal. As a joke. A romantic joke." },
      { n: "Kurage plays a love song." },
      { choice: [
        { t: "\"Want me to jump with you?\"", aff: 3, then: [
          { c: 'nagi', e: 'love', t: "...Yeah. On three. One. Two." },
          { n: "Neither of you jumps. She kisses your cheek instead, quick as a fish, and then stares very hard at the water." } ] },
        { t: "Turn the volume up.", aff: 2, then: [
          { c: 'nagi', e: 'happy', t: "You MONSTER. Okay. Okay, fine, I'll stay. For the song. Only for the song." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'love', t: "{name}. Real question. No jokes. I'm making my serious face. This is it." },
      { c: 'nagi', e: 'blush', t: "When the Low Tide comes. And the crossing comes up. And everybody walks out on it. Walk out with me? First. Before anyone. Me and you." },
      { choice: [
        { t: "\"I was going to ask you the same thing.\"", aff: 3, then: [
          { c: 'nagi', e: 'love', t: "Liar. Okay. Not a liar. Okay. Good. Great. I'm going to go stand in the canal now. Happily, this time." } ] },
        { t: "\"Only if you let me hold your hand.\"", aff: 3, then: [
          { c: 'nagi', e: 'love', t: "I was going to hold yours anyway. I'm stronger than you. You didn't have a choice." } ] }
      ] }
    ],
    [
      { n: "It's early morning. Nagi is asleep on the deck of the Sazae-maru in a sleeping bag, one arm flung over her face. A note is taped to the cabin door." },
      { n: "It says: DO NOT WAKE. Then, underneath, crossed out several times: unless it's {name}. unless it's {name}. ok fine it's probably {name}, wake me." },
      { choice: [
        { t: "Wake her up gently.", aff: 3, then: [
          { c: 'nagi', e: 'love', t: "Mm. Parcel. I knew it'd be you. Five more minutes. Sit here. You're warm. That's an order." } ] },
        { t: "Leave a melon bread next to her and let her sleep.", aff: 2, then: [
          { n: "Later she texts you a photo of the melon bread with a single heart. Then twelve more hearts. Then: 'sorry thumb slipped'." } ] }
      ] }
    ],
    [
      { c: 'nagi', e: 'neutral', t: "You know what I used to be scared of? Before you?" },
      { c: 'nagi', e: 'sad', t: "Coming up. Surfacing. Because the bottom was where Dad was and up here was just... the space where he wasn't." },
      { c: 'nagi', e: 'love', t: "Now I come up and you're on the pier. Every time. Waving like an idiot. So now up here's got something in it too." },
      { c: 'nagi', e: 'blush', t: "Okay. That's my speech. I practised it on Chikuwa. He was unmoved. You can be moved. You're allowed." }
    ]
  );

  // ================================================================ SHIORI
  // ---- tier 0: Acquaintance
  G.shiori.talk[0].push(
    [
      { n: "Shiori is standing at the stern rail of the ferry with a teacup, watching a water-taxi try and fail to parallel park against the library hull." },
      { c: 'shiori', e: 'neutral', t: "That is his fourth attempt. I have been timing him. Each attempt is longer than the last. He is learning the wrong lesson." },
      { choice: [
        { t: "\"Should we help him?\"", aff: 1, then: [
          { c: 'shiori', e: 'neutral', t: "Help would end the experiment. ...Very well. Throw him the line. He has a library book in his bag. It is late." } ] },
        { t: "\"What's the right lesson?\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Slower. Always slower. The hull does not move. Only he does. That applies to most things." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "You have a parcel for me. You are holding it like it contains a bird. It contains a bird." },
      { c: 'me', t: "...It's chirping. Is that normal?" },
      { c: 'shiori', e: 'neutral', t: "It is a clockwork bird. Pre-flood. A man in Nerima donated his late wife's collection. Seventeen birds." },
      { c: 'shiori', e: 'neutral', t: "This is the only one that still sings. I will put it in the reading room. People should have something to listen to besides their own thoughts." }
    ],
    [
      { n: "Shiori is stamping returned books at the old ticket booth. Every stamp is perfectly straight." },
      { c: 'shiori', e: 'neutral', t: "Courier. A late fee is due. One fact about the city I do not know." },
      { choice: [
        { t: "\"The 7-Eleven on Meiji-dori still has its lights on, underwater. Solar.\"", aff: 3, then: [
          { c: 'shiori', e: 'surprised', t: "...I did not know that." },
          { c: 'shiori', e: 'neutral', t: "That is a very good fact. Your account is settled. You are, for one week, in credit. Do not let it go to your head." } ] },
        { t: "\"Tokyo is flooded.\"", aff: -2, then: [
          { c: 'shiori', e: 'angry', t: "I am aware. The library is a boat. The fee is doubled. Two facts. Real ones." } ] },
        { t: "\"Granny Ume is older than the seawall.\"", aff: 1, then: [
          { c: 'shiori', e: 'neutral', t: "That is a rumour, not a fact. I will accept it as folklore. Folklore is half price." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "May I ask you a professional question? As a courier." },
      { c: 'shiori', e: 'neutral', t: "When you deliver something and no one is home, what do you do?" },
      { choice: [
        { t: "\"Leave a note and come back.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Yes. That is the correct answer. It is also, more or less, the entire philosophy of a library." } ] },
        { t: "\"Leave it on the doorstep and hope.\"", aff: 0, then: [
          { c: 'shiori', e: 'neutral', t: "Hope is not a filing system. But I suppose it is a delivery system. Of a kind." } ] },
        { t: "\"Wait. Sometimes for a long time.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Hm. Patient. I had you down as efficient. I will amend my notes." } ] }
      ] }
    ],
    [
      { n: "A small child is sitting on the floor of the children's section, which used to be the ferry's snack bar, reading aloud to a sleeping Dewey." },
      { c: 'shiori', e: 'neutral', t: "Do not disturb them. That is the most important reading in the building." },
      { c: 'shiori', e: 'neutral', t: "She cannot read yet. She is telling him what she thinks the pictures mean. Her interpretations are better than the text." },
      { c: 'shiori', e: 'happy', t: "...Do not tell her I said that. I am supposed to be impartial." }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "Courier. You walk past the library every day at twelve fifteen. You slow down on the gangplank. Every day." },
      { choice: [
        { t: "\"I like the smell of the books.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Paper, salt, and old engine oil. The car deck never forgot it was a car deck. I like it also. That is our one thing in common so far." } ] },
        { t: "\"You've been watching me?\"", aff: 1, then: [
          { c: 'shiori', e: 'blush', t: "I observe. I observe everyone. You are simply... punctual. Punctual things are easy to observe." } ] },
        { t: "\"I'm thinking of joining.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Membership is free. The fees are facts. You have already paid one in advance by being interesting enough to notice. Do not ask me to explain that." } ] }
      ] }
    ]
  );

  // ---- tier 1: Friend
  G.shiori.talk[1].push(
    [
      { n: "Shiori is up on the rolling ladder again, but the ladder has stuck halfway along the rail. She is very calmly reading while she waits to be rescued." },
      { c: 'shiori', e: 'neutral', t: "Ah. Courier. The ladder has an opinion today. Would you push? Gently. It is older than both of us combined." },
      { choice: [
        { t: "Push the ladder slowly along the rail.", aff: 2, then: [
          { n: "It rolls with a long iron sigh. Shiori turns a page as she glides past you." },
          { c: 'shiori', e: 'happy', t: "Thank you. That was the best part of my day. Do not tell the ladder." } ] },
        { t: "\"Why not just climb down?\"", aff: 0, then: [
          { c: 'shiori', e: 'neutral', t: "And abandon my position? I was very nearly at the M's." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "I received a postcard from the shrine keeper. She has had a book for eleven months. The postcard says: 'Still reading. Tide permitting.'" },
      { c: 'shiori', e: 'neutral', t: "I have replied: 'Tide does not read. Return the book.' She has replied: 'Tide reads very slowly.'" },
      { c: 'shiori', e: 'happy', t: "This is the most enjoyable correspondence I have ever had. I may never let her return it." }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "I have a confession. It is minor. I would like to make it to someone who will not tell Dewey." },
      { choice: [
        { t: "\"Your secret is safe. Dewey and I don't speak.\"", aff: 2, then: [
          { c: 'shiori', e: 'happy', t: "Good. He is a terrible gossip. ...I have never read the last page of 'The Cartographer's Second Wife.'" } ] },
        { t: "\"I can't promise. He has a way of finding things out.\"", aff: 1, then: [
          { c: 'shiori', e: 'neutral', t: "That is true. He found my hidden biscuits in a hollowed-out encyclopedia. Volume S. For Snacks. I was proud of that." } ] }
      ] },
      { c: 'shiori', e: 'neutral', t: "I despise that book so much I have read it four times. I stop one page before the end. I refuse to let it finish with me." }
    ],
    [
      { n: "Shiori is holding a dripping, swollen book over a bucket, looking at it the way a doctor looks at a patient." },
      { c: 'shiori', e: 'sad', t: "Someone read this in the bath. On a houseboat. During a storm. It is a book about storms." },
      { c: 'shiori', e: 'neutral', t: "I will dry it page by page with blotting paper and a fan. It will take three weeks. It will never be flat again." },
      { choice: [
        { t: "\"Can I help? I have evenings free.\"", aff: 3, then: [
          { c: 'shiori', e: 'surprised', t: "...It is very boring work." },
          { c: 'shiori', e: 'blush', t: "Thursdays. Seven o'clock. Bring a pencil. Not a pen. Pens are for people who are sure." } ] },
        { t: "\"Is it worth it? For one book?\"", aff: -1, then: [
          { c: 'shiori', e: 'neutral', t: "It is always one book. That is the only number books come in." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "Courier. What do you do on your day off?" },
      { choice: [
        { t: "\"Sleep. Then sleep more.\"", aff: 1, then: [
          { c: 'shiori', e: 'neutral', t: "Efficient. I respect it. I can sleep for eleven hours if the rain is right." } ] },
        { t: "\"Explore the canals. See where they go.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Many of them go to libraries. Not this one. But I like to think so." } ] },
        { t: "\"Honestly, I end up here.\"", aff: 3, then: [
          { c: 'shiori', e: 'blush', t: "...I had noticed. I had not drawn the obvious conclusion. I distrust obvious conclusions. Usually they are correct, which is irritating." } ] }
      ] }
    ],
    [
      { n: "Shiori is reading a cookbook at the counter with the intense focus of someone defusing a bomb." },
      { c: 'shiori', e: 'neutral', t: "I am attempting to make the eel a dinner companion rather than a dinner. This book is no help. It assumes the eel is an ingredient." },
      { c: 'me', t: "How is the eel?" },
      { c: 'shiori', e: 'happy', t: "His name is Professor Uchida. He lives in the old engine-room tank. He has opinions about Wednesdays. We are getting along." }
    ]
  );

  // ---- tier 2: Close
  G.shiori.talk[2].push(
    [
      { c: 'shiori', e: 'neutral', t: "I have started a new catalogue. It is not for books. Do not ask what it is for." },
      { c: 'me', t: "What's it for?" },
      { c: 'shiori', e: 'blush', t: "I said do not ask. ...It is for things you have said that I wanted to remember. There are forty-three entries. I am not proud of the pace." },
      { choice: [
        { t: "\"What's entry one?\"", aff: 3, then: [
          { c: 'shiori', e: 'blush', t: "'The book was upright the whole way.' You said it when you first delivered here. I do not know why it stayed with me. Probably because you were proud of it." } ] },
        { t: "\"Can I see it?\"", aff: 1, then: [
          { c: 'shiori', e: 'neutral', t: "Restricted collection. Access by appointment. Appointments are not currently being made. Ask again in spring." } ] }
      ] }
    ],
    [
      { n: "The power is out across the canal district. The library is lit by a dozen candles in jam jars along the shelves." },
      { c: 'shiori', e: 'neutral', t: "This is how my grandmother ran it, the first year. No generator. Just candles and people who wanted to read badly enough to squint." },
      { c: 'shiori', e: 'happy', t: "I like it more like this. Everyone whispers without being asked." },
      { choice: [
        { t: "\"Read something to me? Out loud?\"", aff: 3, then: [
          { c: 'shiori', e: 'surprised', t: "...Out loud. I have not read aloud since I was a child. My voice is not designed for it." },
          { n: "She reads you three pages of a sea captain's diary in a low, careful voice. Her voice is entirely designed for it." } ] },
        { t: "Sit down and read your own book beside her.", aff: 2, then: [
          { c: 'shiori', e: 'blush', t: "...This is acceptable. This is, in fact, ideal. Do not speak. Turn your pages quietly. Thank you." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "Inspector Hagi update. The cello did not do it. The cello was framed. By the second cello." },
      { c: 'shiori', e: 'angry', t: "There was no second cello in chapters one to thirty. The author introduced a second cello on page four hundred. This is a crime greater than the murder." },
      { choice: [
        { t: "\"Write a strongly worded letter.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "The author died in 2036. I have written anyway. I posted it into the canal. It seemed the appropriate address." } ] },
        { t: "\"Maybe the second cello was there all along. Hiding in the orchestra.\"", aff: 3, then: [
          { c: 'shiori', e: 'surprised', t: "...Chapter nine. 'The orchestra took its seats.' It did not say how many." },
          { c: 'shiori', e: 'blush', t: "You are infuriating. I must reread four hundred pages. Thank you." } ] }
      ] }
    ],
    [
      { n: "Shiori is on the roof, among her tomato plants, holding the one shaped like a famous politician up to the evening light." },
      { c: 'shiori', e: 'neutral', t: "It has gone soft. It will not last the week. I have been putting this off." },
      { c: 'shiori', e: 'sad', t: "Everything that is not paper goes soft eventually. I chose paper because it waits. People and tomatoes do not." },
      { choice: [
        { t: "\"Some people wait.\"", aff: 3, then: [
          { c: 'shiori', e: 'blush', t: "...That is a sentence I will have to think about for some time. Do not elaborate. I want to do the thinking myself." } ] },
        { t: "\"Let's eat it. Give it a proper send-off.\"", aff: 2, then: [
          { n: "She slices it with great ceremony on the roof ledge. It is, irritatingly, delicious." },
          { c: 'shiori', e: 'happy', t: "Goodbye, Minister. You were a fine tomato and an unconvincing politician." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "I was asked by a patron whether I am 'seeing anyone'. I said I see roughly two hundred people a week. She said that was not what she meant." },
      { c: 'shiori', e: 'neutral', t: "I asked her to be more precise. She became flustered and borrowed a gardening book she did not want." },
      { c: 'shiori', e: 'blush', t: "I have since worked out what she meant. I would like it noted that I did not answer. That is not the same as answering no." }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "May I ask you something personal? Your family. Before the city. Did you have books at home?" },
      { choice: [
        { t: "\"A few. Mostly manuals for engines.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Manuals are underrated. They are the only books that assume you will actually do something afterwards." } ] },
        { t: "\"Not many. I didn't read much, honestly.\"", aff: 2, then: [
          { c: 'shiori', e: 'neutral', t: "Then you have the great advantage of an unspoiled shelf. I envy you. I would like to choose your first ten. If you would allow it." } ] },
        { t: "\"Why do you want to know?\"", aff: 1, then: [
          { c: 'shiori', e: 'blush', t: "I like to know where things come from. It is a professional habit. ...It is not only a professional habit." } ] }
      ] }
    ]
  );

  // ---- tier 3: Crush
  G.shiori.talk[3].push(
    [
      { n: "There is a slip of paper tucked into your Otter Express jacket pocket. Typed. A library catalogue card." },
      { n: "It reads: SUBJECT: {name}. CLASSIFICATION: Uncertain. LOCATION: Frequently near the gangplank. NOTES: See also, the author." },
      { c: 'shiori', e: 'blush', t: "That was a filing error. It must have fallen in. Libraries are windy. Give it back. No. Keep it. Filing error." },
      { choice: [
        { t: "\"Can I file one about you?\"", aff: 3, then: [
          { c: 'shiori', e: 'blush', t: "...If you insist on being accurate, you may file me under 'unexpectedly'." } ] },
        { t: "Put it in your wallet without a word.", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "...You put it in your wallet. Next to money. Money is the most guarded thing a person owns. I am going to go and stand in Fiction." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "I have a hypothesis I would like to test. It requires your cooperation." },
      { c: 'shiori', e: 'neutral', t: "Hold out your hand." },
      { n: "She places her hand against yours, palm to palm, and studies them carefully, as if comparing two editions." },
      { c: 'shiori', e: 'blush', t: "Your hand is warmer. I had predicted this. My pulse has increased. I had not predicted this. The experiment is inconclusive. I will need to repeat it." },
      { choice: [
        { t: "\"How many times?\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "Science requires a large sample. Hundreds. Possibly the rest of the year. Possibly longer." } ] },
        { t: "Lace your fingers through hers.", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "...That was not part of the method. It is now part of the method." } ] }
      ] }
    ],
    [
      { n: "Shiori is wearing a different cardigan. It is still navy. But it is a softer navy, and it has small white buttons shaped like stars." },
      { c: 'shiori', e: 'neutral', t: "You are staring at my cardigan. It is a cardigan. It keeps a person warm. That is its only function." },
      { choice: [
        { t: "\"It suits you. The stars.\"", aff: 3, then: [
          { c: 'shiori', e: 'blush', t: "...I bought it on Tuesday. I walked past it four times. The shopkeeper asked if it was for anyone in particular. I said it was for me. That was partially true." } ] },
        { t: "\"New?\"", aff: 1, then: [
          { c: 'shiori', e: 'neutral', t: "It is a cardigan. It was always going to be new at some point. Do not draw conclusions." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "In my notes I have been describing you for some time with the word 'pleasant'." },
      { c: 'shiori', e: 'blush', t: "Last night I crossed it out. It was inadequate. I have not yet found the correct word. I have tried eleven. None of them can go in a library catalogue." },
      { choice: [
        { t: "\"Tell me one of the eleven.\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "...'Dear.' It is a very old word. It means expensive. It also means something else. I meant both." } ] },
        { t: "\"Take your time. I'm not going anywhere.\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "That is exactly what the eleventh word was about. Please stop guessing my notes. It is unnerving." } ] }
      ] }
    ],
    [
      { n: "It is closing time. Shiori turns the sign to CLOSED and then, after a long pause, does not ask you to leave." },
      { c: 'shiori', e: 'neutral', t: "The rules state the library closes at eight. The rules do not state that the librarian must be alone after eight." },
      { c: 'shiori', e: 'blush', t: "I checked. I wrote the rules. I checked anyway." },
      { n: "She makes two cups of tea and sits beside you on the old passenger bench, close enough that your shoulders touch, and reads." }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "May I ask a hypothetical question? It is related to literature." },
      { c: 'shiori', e: 'blush', t: "If a person who is very bad at saying things wished to tell another person something important, would it be acceptable to underline it in a book and lend them the book?" },
      { choice: [
        { t: "\"Only if the person gets to underline something back.\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "...That would be an unusual lending arrangement. I would permit it. I would read every underline twice." } ] },
        { t: "\"Or the person could just say it.\"", aff: 1, then: [
          { c: 'shiori', e: 'blush', t: "That would require courage the person does not currently have in stock. Back-ordered. Expected in spring." } ] }
      ] }
    ]
  );

  // ---- tier 4: In love
  G.shiori.talk[4].push(
    [
      { n: "There is a new book on the 'Staff Recommends' shelf. It has no title on the spine. Inside, every page is blank except the first." },
      { n: "It says: A History of the Courier. Volume One. Author: S. Tsukishiro. Status: In progress. Expected completion: never, hopefully." },
      { c: 'shiori', e: 'love', t: "I intend to fill it slowly. One page each time you visit. I have budgeted three hundred pages for this year. I may need a second volume." }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "I have been thinking about my grandmother. She rowed out to an empty ferry and decided it was a library." },
      { c: 'shiori', e: 'love', t: "I used to think that was the bravest thing a person could do. Decide something is true and then make it so." },
      { c: 'shiori', e: 'blush', t: "I have decided something is true. About us. I am now in the process of making it so. Please cooperate." },
      { choice: [
        { t: "\"Full cooperation. Whatever you need.\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "Good. Step one is that you kiss me. It is a short step. I have been rehearsing it on paper." } ] },
        { t: "\"I decided it a long time ago.\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "...You were ahead of me. I am never behind. I find I do not mind it. That is how I know it is serious." } ] }
      ] }
    ],
    [
      { n: "Shiori is asleep at the counter, her cheek on an open atlas of pre-flood Tokyo, her glasses pushed crooked." },
      { choice: [
        { t: "Gently take off her glasses and fold them beside her.", aff: 3, then: [
          { n: "She stirs, looks up at you without them, unfocused and soft." },
          { c: 'shiori', e: 'love', t: "Oh. It is you. You are blurry. You are still the clearest thing in the room." } ] },
        { t: "Put your jacket over her shoulders and wait.", aff: 2, then: [
          { n: "She wakes an hour later still wearing it and does not give it back." },
          { c: 'shiori', e: 'blush', t: "It is on loan. Indefinitely. The late fee is that you come and get it." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "I have a late fee to pay you, for once. One fact about me that you do not know." },
      { c: 'shiori', e: 'blush', t: "I can swim. A little. I learned at nine. I have pretended I cannot for fourteen years so that no one would ask me to go out on the water." },
      { c: 'shiori', e: 'love', t: "When the Low Tide comes I will walk out onto the crossing. With you. I would not have, before. I would have watched from the deck." },
      { choice: [
        { t: "\"I'll hold your hand the whole way.\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "That was the plan. I am glad our plans are compatible. I have them in writing if you would like to check." } ] },
        { t: "\"We could go out on the water before then. Just us.\"", aff: 3, then: [
          { c: 'shiori', e: 'blush', t: "...A boat. With you. Yes. Slowly. Always slower. You remember." } ] }
      ] }
    ],
    [
      { c: 'shiori', e: 'neutral', t: "I have a question. You may take as long as you like to answer it. Years, if necessary. I am patient." },
      { c: 'shiori', e: 'blush', t: "Would you like a library card that has two names on it?" },
      { choice: [
        { t: "\"Yes. Mine and yours.\"", aff: 3, then: [
          { c: 'shiori', e: 'love', t: "...Good. I had already typed it. I typed it in October. I have been carrying it in my pocket waiting to be told I was wrong." } ] },
        { t: "\"Is that a proposal?\"", aff: 3, then: [
          { c: 'shiori', e: 'blush', t: "It is a joint membership. ...It is roughly sixty percent of a proposal. The remaining forty will follow when I have drafted it properly." } ] }
      ] }
    ],
    [
      { n: "Shiori meets you at the gangplank. She does not say anything. She simply reaches for your hand and holds it, looking out at the canal." },
      { c: 'shiori', e: 'love', t: "I had a speech. I have left it on the counter. It was very good. It had footnotes." },
      { c: 'shiori', e: 'love', t: "I find I would rather just stand here. With you. For as long as the tide allows." },
      { n: "The canal laps softly against the old ferry hull, and for once she does not time how long it lasts." }
    ]
  );
})();
