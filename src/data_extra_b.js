/* Extra talk scenes for Reika and Mio (writer B). Doubles each tier from 6 to 12. */
(function () {
  const G = window.GAME_DATA.girls;

  // ================================================================ REIKA
  // ---- tier 0: Acquaintance
  G.reika.talk[0].push(
    [
      { n: "Reika stands at the terrace railing, holding a closed parasol like a fencing foil. Below, a water-taxi fleet idles in the shade of the seawall." },
      { c: 'reika', e: 'neutral', t: "Courier. Settle something. Those little boats down there. They have no lanes." },
      { c: 'reika', e: 'neutral', t: "How does anyone know whose turn it is?" },
      { choice: [
        { t: "Whoever honks first.", aff: 1, then: [
          { c: 'reika', e: 'surprised', t: "That is not a system. That is a shouting match with engines." },
          { c: 'reika', e: 'neutral', t: "...It does appear to work. I find that offensive." } ] },
        { t: "Everyone just knows. You grow up with it.", aff: 2, then: [
          { c: 'reika', e: 'neutral', t: "An entire traffic code, carried in people's heads. No signs. No fines." },
          { c: 'reika', e: 'blush', t: "My father would call that chaos. I think it sounds rather... trusting." } ] },
        { t: "You should ask your father to build them lanes.", aff: -1, then: [
          { c: 'reika', e: 'angry', t: "He would. In concrete. With a toll booth. Do not give him ideas." } ] }
      ] }
    ],
    [
      { n: "A Kurogane maintenance drone hums past at eye level, polishing the glass of a boutique window that is already spotless." },
      { c: 'reika', e: 'neutral', t: "That drone has cleaned that window four times since breakfast." },
      { c: 'reika', e: 'neutral', t: "Nobody has looked through it once. Upper Ginza is mostly a very expensive reflection." },
      { c: 'me', t: "Is that why you keep coming to the railing?" },
      { c: 'reika', e: 'surprised', t: "I come to the railing for the air. The air is better at the edge." },
      { c: 'reika', e: 'neutral', t: "...You may stand here too. The air is not mine. Legally, it is still being negotiated." }
    ],
    [
      { c: 'reika', e: 'neutral', t: "Courier. What is this?" },
      { n: "She holds up a crumpled paper flyer: RADIO MINAMO LISTENER NIGHT - BRING YOUR OWN CUSHION." },
      { c: 'reika', e: 'neutral', t: "It was pushed under my gate. Someone is distributing literature in a private district." },
      { choice: [
        { t: "Do you want to go?", aff: 2, then: [
          { c: 'reika', e: 'blush', t: "I want to know who is responsible. For security reasons." },
          { c: 'reika', e: 'neutral', t: "And if security reasons happen to require a cushion, I own several." } ] },
        { t: "Want me to throw it away for you?", aff: 0, then: [
          { c: 'reika', e: 'angry', t: "No. It is evidence. I am keeping it. In my desk. Flat. Under a book." } ] },
        { t: "Pirate radio? You'd hate it.", aff: -1, then: [
          { c: 'reika', e: 'neutral', t: "Naturally. I hate a great many things very loyally." } ] }
      ] }
    ],
    [
      { n: "Reika is reading a menu posted outside a terrace restaurant. Every dish costs more than a week of your deliveries." },
      { c: 'reika', e: 'neutral', t: "'Deconstructed sea urchin on a cloud of memory.' What does that mean." },
      { c: 'me', t: "Foam, probably." },
      { c: 'reika', e: 'neutral', t: "It is always foam. Up here everything is foam. The coffee is foam. The conversation is foam." },
      { c: 'reika', e: 'happy', t: "You, at least, are a solid. Damp, but solid." }
    ],
    [
      { c: 'reika', e: 'neutral', t: "You deliver to the lower districts every day. Tell me one thing they get right that we do not." },
      { choice: [
        { t: "They share. One generator, six families.", aff: 2, then: [
          { c: 'reika', e: 'surprised', t: "Six families on one generator. And nobody sues anybody?" },
          { c: 'reika', e: 'neutral', t: "We have a tower up here with eleven generators and a lawsuit about each one." } ] },
        { t: "The food. Ask anyone.", aff: 1, then: [
          { c: 'reika', e: 'neutral', t: "That again. The whole city keeps telling me about food on boats as if it were scripture." } ] },
        { t: "Honestly? Nothing. It's rough down there.", aff: -1, then: [
          { c: 'reika', e: 'neutral', t: "Hm. You say that as if you are trying to make me feel better about the view from up here. It does not work." } ] }
      ] }
    ],
    [
      { n: "Two of Reika's staff are arguing quietly over a parasol, one holding it open, one holding the forecast on a tablet." },
      { c: 'reika', e: 'neutral', t: "Thirty percent chance of drizzle. They will now hold that parasol over me for eleven hours." },
      { c: 'reika', e: 'neutral', t: "I have never once felt rain on my face, courier. Not once in twenty-two years." },
      { choice: [
        { t: "You could step out from under it.", aff: 2, then: [
          { c: 'reika', e: 'surprised', t: "Step out. From under the parasol. In front of staff." },
          { c: 'reika', e: 'blush', t: "...Not today. But I am writing the idea down. In ink." } ] },
        { t: "Sounds nice, honestly. I'm wet half the year.", aff: 0, then: [
          { c: 'reika', e: 'neutral', t: "Then we each envy the other a little. That seems fair. Distasteful, but fair." } ] }
      ] }
    ]
  );

  // ---- tier 1: Friend
  G.reika.talk[1].push(
    [
      { n: "Reika is waiting at the top of the public stairway, which she has never once been seen using." },
      { c: 'reika', e: 'neutral', t: "I came down eleven steps. Then I came back up. I wanted you to know there was progress." },
      { choice: [
        { t: "Eleven is a lot. Want company for twelve?", aff: 3, then: [
          { c: 'reika', e: 'blush', t: "Twelve. With an escort. That would be..." },
          { c: 'reika', e: 'happy', t: "Acceptable. Hold the railing on the left. I will hold my dignity on the right." } ] },
        { t: "There are two hundred steps.", aff: -1, then: [
          { c: 'reika', e: 'angry', t: "I am aware of the number. I counted them from the top while being brave." } ] },
        { t: "Why did you come back up?", aff: 1, then: [
          { c: 'reika', e: 'neutral', t: "A man on step twelve was frying something. It smelled wonderful. I panicked." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "Courier. My father asked at dinner why I know the price of a tin of sardines." },
      { c: 'reika', e: 'neutral', t: "I told him it was market research. For the corporation." },
      { c: 'reika', e: 'happy', t: "He was so pleased he raised my allowance. I have been lying to him in the most profitable way." },
      { c: 'me', t: "What's the real reason?" },
      { c: 'reika', e: 'blush', t: "Kimiko with the radishes said I looked thin and sold me sardines at a discount. I could not refuse. It was a kindness." },
      { c: 'reika', e: 'neutral', t: "I do not know what to do with kindness I did not purchase. I am learning." }
    ],
    [
      { n: "Reika has a small notebook open. The heading reads: WORDS THE COURIER USES." },
      { c: 'reika', e: 'neutral', t: "'Gnarly.' What does it mean. You said a current was gnarly." },
      { choice: [
        { t: "Dangerous but kind of fun.", aff: 2, then: [
          { c: 'reika', e: 'happy', t: "Dangerous but kind of fun. Then Upper Ginza board meetings are gnarly." },
          { c: 'reika', e: 'neutral', t: "I will use it at the next one. I will watch twelve old men pretend to understand." } ] },
        { t: "You're keeping a list?", aff: 1, then: [
          { c: 'reika', e: 'blush', t: "It is a vocabulary study. Of a local dialect. You are the local." },
          { c: 'reika', e: 'neutral', t: "Stop smiling. It is scholarly." } ] },
        { t: "It means bad.", aff: 0, then: [
          { c: 'reika', e: 'neutral', t: "That is unhelpfully short. I will ask the man called Oi. He uses many words. Most of them at me." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "Do you know how the seawall was built? The real story, not the plaque." },
      { c: 'me', t: "Only the plaque." },
      { c: 'reika', e: 'sad', t: "My grandfather poured the first section himself. He was a welder before he was a name." },
      { c: 'reika', e: 'sad', t: "There is a handprint in the concrete under the third terrace. Nobody visits it. There is a boutique over it now." },
      { choice: [
        { t: "Would you show me?", aff: 3, then: [
          { c: 'reika', e: 'blush', t: "It is under a shoe display. We would have to lie on the floor." },
          { c: 'reika', e: 'happy', t: "...I will close the boutique for an hour. I own the boutique. That is the first time owning it has been useful." } ] },
        { t: "The plaque probably says he was very visionary.", aff: 1, then: [
          { c: 'reika', e: 'neutral', t: "It says 'pioneer'. He would have hated it. He called himself 'the guy with the torch'." } ] }
      ] }
    ],
    [
      { n: "Reika is standing very still beside a stall while a canal cat inspects her expensive shoe." },
      { c: 'reika', e: 'surprised', t: "Courier. Do not move. It has selected me." },
      { c: 'reika', e: 'neutral', t: "What do I do. Is there a protocol. Do I bow." },
      { choice: [
        { t: "Hold out your hand, slowly.", aff: 2, then: [
          { c: 'reika', e: 'surprised', t: "It... pushed its whole face into my glove." },
          { c: 'reika', e: 'blush', t: "I have been chosen by a creature with no money and no family name. I feel extremely important." } ] },
        { t: "Just ignore it.", aff: 0, then: [
          { c: 'reika', e: 'angry', t: "Ignore it? It is sitting on my foot. It has made a decision. I will respect it." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "I had a dream that I was a courier. I wore your terrible jacket." },
      { c: 'reika', e: 'happy', t: "I delivered a piano to a rooftop and nobody knew my last name. It was the best dream I have ever had." },
      { c: 'me', t: "Did you deliver it in one piece?" },
      { c: 'reika', e: 'neutral', t: "I delivered it in seven pieces. They were delighted. In the dream that was the correct number." }
    ]
  );

  // ---- tier 2: Close
  G.reika.talk[2].push(
    [
      { n: "Reika is sitting on the bottom step of the public stairway. Her shoes are beside her. Her feet are in the canal." },
      { c: 'reika', e: 'blush', t: "Do not report this. I came all two hundred steps. The water is cold. I may never leave." },
      { choice: [
        { t: "Sit down next to her and take your boots off.", aff: 3, then: [
          { n: "The water is freezing. She flinches when your shoulder brushes hers, then leans in instead." },
          { c: 'reika', e: 'happy', t: "So this is what the bottom of the city feels like. It feels like the top, but honest." } ] },
        { t: "You came all the way down! Proud of you.", aff: 2, then: [
          { c: 'reika', e: 'blush', t: "Do not be proud of me in that voice. It makes my ears hot." } ] },
        { t: "Your staff are going to panic.", aff: 0, then: [
          { c: 'reika', e: 'neutral', t: "They are panicking at the top of the stairs. I can hear them. It is a lovely sound." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "I told my father no today." },
      { c: 'me', t: "About what?" },
      { c: 'reika', e: 'neutral', t: "He wanted the night market moved off the old canal. 'Untidy.' I told him the night market is the tidiest thing in this city. Everyone knows where everything is." },
      { c: 'reika', e: 'sad', t: "He looked at me as if a vase had spoken." },
      { choice: [
        { t: "You stood up for them. That's huge.", aff: 2, then: [
          { c: 'reika', e: 'blush', t: "I stood up for the takoyaki boat I have never eaten from. I am fighting for a principle I have not tasted." } ] },
        { t: "Was he angry?", aff: 1, then: [
          { c: 'reika', e: 'neutral', t: "Worse. He was interested. He said 'Hm.' My father's 'Hm' has moved entire districts." } ] },
        { t: "Want me to get you some takoyaki to celebrate?", aff: 3, then: [
          { c: 'reika', e: 'surprised', t: "Now? Here? In public? With my hands?" },
          { c: 'reika', e: 'happy', t: "...Get two. In case one of them is a trap." } ] }
      ] }
    ],
    [
      { n: "Reika is wearing sunglasses at night, sitting in the back row of the floating market's tiny open-air karaoke barge." },
      { c: 'reika', e: 'surprised', t: "Courier. I am not here. You are hallucinating a very well-dressed stranger." },
      { c: 'reika', e: 'blush', t: "That old woman just sang an enka song about her late husband's boat. Everyone cried. I cried. Into a napkin. Discreetly." },
      { choice: [
        { t: "Sing one. I dare you.", aff: 2, then: [
          { c: 'reika', e: 'angry', t: "I am a Kurogane. We do not sing in public. We are sung about." },
          { c: 'reika', e: 'blush', t: "...Next week. In a mask. If you sing first." } ] },
        { t: "Sit and listen with her.", aff: 2, then: [
          { n: "You sit. Halfway through the next song, Reika quietly hands you the other half of her napkin." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "May I ask you something improper." },
      { c: 'me', t: "Always." },
      { c: 'reika', e: 'neutral', t: "When you are tired. Truly tired. What do you do." },
      { choice: [
        { t: "Lie on the cabin roof and watch the cranes.", aff: 2, then: [
          { c: 'reika', e: 'neutral', t: "The cranes. The old construction cranes standing in the water." },
          { c: 'reika', e: 'blush', t: "I can see them from my window. I always thought they looked lonely. I will think of you on the roof instead." } ] },
        { t: "Call someone I like.", aff: 3, then: [
          { c: 'reika', e: 'surprised', t: "Call someone. Just... call them. Without an agenda." },
          { c: 'reika', e: 'blush', t: "What a reckless way to live. I may try it. Do not change your number." } ] },
        { t: "Work harder until it stops.", aff: -1, then: [
          { c: 'reika', e: 'sad', t: "That is my father's answer. I hoped yours would be different." } ] }
      ] }
    ],
    [
      { n: "Reika pulls a slim box from her coat. Inside: a single pair of chopsticks, plain wood." },
      { c: 'reika', e: 'neutral', t: "Every pair at home is lacquer. They slide. I have dropped sushi worth more than your boat." },
      { c: 'reika', e: 'happy', t: "These are from the hundred-yen stall. They grip. Food stays on them. It is a revolution." },
      { c: 'me', t: "Welcome to the people's chopsticks." },
      { c: 'reika', e: 'blush', t: "I keep them in my bag. In case of street food emergencies. I have not had one. I am ready." }
    ],
    [
      { c: 'reika', e: 'sad', t: "I was engaged once. For eleven days. When I was nineteen." },
      { c: 'reika', e: 'neutral', t: "The Takamine heir. He was polite to me in exactly the way he was polite to the waiters." },
      { c: 'reika', e: 'neutral', t: "I broke it off when I realised I could not remember the colour of his eyes. We had been introduced four times." },
      { choice: [
        { t: "What colour are mine?", aff: 3, then: [
          { c: 'reika', e: 'blush', t: "Dark brown, with a lighter ring when you stand in the sun. Like canal water at noon." },
          { c: 'reika', e: 'surprised', t: "...I answered that far too quickly. Forget I had the data." } ] },
        { t: "Good for you. Eleven days is long enough.", aff: 2, then: [
          { c: 'reika', e: 'happy', t: "My mother said the same. Then she said 'next time, ten.' She has a sense of humour nobody believes in." } ] }
      ] }
    ]
  );

  // ---- tier 3: Crush
  G.reika.talk[3].push(
    [
      { n: "Reika is on the terrace with two cups of canned coffee from the vending machine on the public stairs. One is warm. One is cold." },
      { c: 'reika', e: 'blush', t: "I did not know which you preferred. I bought both. I was going to drink the other. Stop looking at me like that." },
      { choice: [
        { t: "Take the warm one and give her your scarf.", aff: 3, then: [
          { c: 'reika', e: 'blush', t: "Now I have a cold coffee and a warm scarf. This was not the plan. The plan has improved." } ] },
        { t: "Let's split both.", aff: 2, then: [
          { c: 'reika', e: 'happy', t: "Sharing a can. From the same rim. That is practically a treaty." } ] },
        { t: "I don't really drink coffee.", aff: -1, then: [
          { c: 'reika', e: 'angry', t: "Then you will hold it and look grateful. That is what it is for." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "{name}. Stand there. No, there. In the light." },
      { c: 'me', t: "Why?" },
      { c: 'reika', e: 'blush', t: "My tailor asked what colour I would like for my winter coat. I said I would get back to him." },
      { c: 'reika', e: 'blush', t: "I am getting back to him. Do not move. I am matching the coat to the person I would like to stand next to in it." }
    ],
    [
      { n: "It is raining. A real, soaking downpour. Reika's staff are nowhere. She is standing at the railing, parasol closed, completely drenched." },
      { c: 'reika', e: 'happy', t: "{name}! It is on my face! It is cold and it gets in your mouth and it tastes like the sky has been licking rooftops!" },
      { choice: [
        { t: "Stand in the rain with her.", aff: 3, then: [
          { n: "You stop beside her. She laughs, a real laugh, loud and badly bred, and grabs your sleeve so you can't leave." },
          { c: 'reika', e: 'love', t: "Twenty-two years. I wanted someone here for the first time. I am glad it is you. That is all. Do not reply. Get wet." } ] },
        { t: "Hold your jacket over her head.", aff: 1, then: [
          { c: 'reika', e: 'neutral', t: "No! No parasols, no jackets! For once, I am weather!" } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "I listened to Radio Minamo last night. Under the duvet. As one does." },
      { c: 'reika', e: 'blush', t: "Someone sent in a letter about a courier with an otter on {his} back who always says thank you to the bridges." },
      { c: 'reika', e: 'blush', t: "The jellyfish woman said 'whoever you are, I hope they notice.'" },
      { choice: [
        { t: "Did you send that letter?", aff: 3, then: [
          { c: 'reika', e: 'surprised', t: "I do not write letters to pirates." },
          { c: 'reika', e: 'love', t: "...I typed it. That is completely different. Do you notice? That is the actual question." } ] },
        { t: "I do say thank you to bridges.", aff: 2, then: [
          { c: 'reika', e: 'happy', t: "I know. I have heard you. To the bridge under the third terrace you say it twice." } ] }
      ] }
    ],
    [
      { n: "Reika is studying a canal map, tracing your delivery route with one gloved finger." },
      { c: 'reika', e: 'neutral', t: "Your Thursday route passes under my balcony at seven forty. I calculated it." },
      { c: 'reika', e: 'blush', t: "I have started having breakfast on the balcony on Thursdays. It is a coincidence I engineered." },
      { choice: [
        { t: "I'll wave next time.", aff: 2, then: [
          { c: 'reika', e: 'happy', t: "Wave. And honk. Twice. Let the entire terrace wonder." } ] },
        { t: "I'll slow down.", aff: 3, then: [
          { c: 'reika', e: 'love', t: "Slow down under my balcony at seven forty. Yes. That is precisely the right answer. I will be in something blue." } ] },
        { t: "Isn't that a bit stalker-ish?", aff: -2, then: [
          { c: 'reika', e: 'angry', t: "It is breakfast. Breakfast is legal. I am withdrawing the croissant I was going to throw." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'neutral', t: "My father asked who the courier is. He has seen the gate logs." },
      { c: 'me', t: "What did you tell him?" },
      { c: 'reika', e: 'blush', t: "I told him you were a strategic partner." },
      { c: 'reika', e: 'love', t: "He said 'in what?' and I said 'in staying human'. Then I left the room before he could say 'Hm.'" }
    ]
  );

  // ---- tier 4: In Love
  G.reika.talk[4].push(
    [
      { n: "Reika is sitting on the very top of the public stairway, the way the canal kids do, knees up, eating takoyaki out of a paper boat with the hundred-yen chopsticks." },
      { c: 'reika', e: 'happy', t: "I had six. Then I bought six more. The man said I am his best customer and asked if I was a model. I said no, I am a regular." },
      { c: 'reika', e: 'love', t: "Being a regular is the most glamorous thing I have ever been. Sit. The last one is yours. I have been guarding it with my life." }
    ],
    [
      { c: 'reika', e: 'neutral', t: "{name}. I have a proposal." },
      { c: 'me', t: "A business proposal?" },
      { c: 'reika', e: 'blush', t: "A walking proposal. Tonight. Without staff, without the parasol, without a destination." },
      { choice: [
        { t: "Take her hand. 'Lead the way. Or don't.'", aff: 3, then: [
          { c: 'reika', e: 'love', t: "Without a destination, and without letting go. I accept my own terms. Unusually generous of me." } ] },
        { t: "Where should we go?", aff: 1, then: [
          { c: 'reika', e: 'angry', t: "Nowhere! That is the entire point of the proposal! Read the fine print! There is no fine print!" } ] }
      ] }
    ],
    [
      { n: "Reika is on the terrace at dusk, the city lights coming on below like someone is slowly spilling a jewellery box into the water." },
      { c: 'reika', e: 'neutral', t: "When I was small I thought Upper Ginza was the city and everything below was the sea." },
      { c: 'reika', e: 'love', t: "Now I look down and all I can think is: somewhere in there, {name} is getting soaked and saying thank you to a bridge." },
      { c: 'reika', e: 'blush', t: "The view got better. The view did not change. That is a very irritating thing to discover about yourself." }
    ],
    [
      { c: 'reika', e: 'neutral', t: "I want to learn to drive a boat." },
      { choice: [
        { t: "I'll teach you. First rule: whoever honks first.", aff: 3, then: [
          { c: 'reika', e: 'happy', t: "You remembered. Our very first argument." },
          { c: 'reika', e: 'love', t: "Teach me everything. I want to honk at my father's yacht from very close range." } ] },
        { t: "Your family has drivers.", aff: -1, then: [
          { c: 'reika', e: 'sad', t: "That is exactly why I want to learn. I would like to go somewhere nobody else chose for me." } ] }
      ] }
    ],
    [
      { c: 'reika', e: 'blush', t: "My mother wants to meet you. She said, and I quote, 'bring the otter.'" },
      { c: 'me', t: "Should I be nervous?" },
      { c: 'reika', e: 'happy', t: "Terrified. She will ask you about the price of sardines and whether you are kind to waiters. I told her both answers already." },
      { c: 'reika', e: 'love', t: "I told her you remember the colour of everyone's eyes. Even mine. Especially mine. Wear the jacket. She insisted." }
    ],
    [
      { n: "Reika is leaning on the railing, very quiet, her shoulder pressed to yours." },
      { c: 'reika', e: 'neutral', t: "I used to rehearse conversations. Every meeting, every dinner. I knew every line before I said it." },
      { c: 'reika', e: 'love', t: "With you I never know what I am going to say. It is the most frightening thing in my life, and I would not trade it for the entire seawall." },
      { choice: [
        { t: "Kiss her forehead.", aff: 3, then: [
          { c: 'reika', e: 'love', t: "...See. I had no line for that. None. Do it again so I can prepare one." } ] },
        { t: "'Then let's both stop rehearsing.'", aff: 2, then: [
          { c: 'reika', e: 'happy', t: "Agreed. No more drafts. From now on, only first editions." } ] }
      ] }
    ]
  );

  // ================================================================ MIO
  // ---- tier 0: Acquaintance
  G.mio.talk[0].push(
    [
      { n: "Mio is crouched on the café deck, holding out a sliver of fish cake to a scruffy white cat who is pretending not to want it." },
      { c: 'mio', e: 'happy', t: "This is Uguisudani. He's new. He's playing hard to get. It's working." },
      { choice: [
        { t: "Uguisudani? Like the old station?", aff: 2, then: [
          { c: 'mio', e: 'happy', t: "Yes! All of them are named after drowned Yamanote stations. You know the stations?" },
          { c: 'mio', e: 'blush', t: "Nobody ever knows the stations. I'm a little bit delighted. Only a little. Okay, a lot." } ] },
        { t: "He looks like a cotton ball that lost a fight.", aff: 1, then: [
          { c: 'mio', e: 'happy', t: "He won the fight. Look at the other cotton ball. Actually, don't. It's sad." } ] },
        { t: "Should you be feeding strays?", aff: -1, then: [
          { c: 'mio', e: 'sad', t: "He's not a stray. He's a regular with no fixed address." } ] }
      ] }
    ],
    [
      { c: 'mio', e: 'neutral', t: "Can I ask you a courier question?" },
      { c: 'me', t: "Go ahead." },
      { c: 'mio', e: 'neutral', t: "If you deliver bread, does it arrive happier? Like, after a long boat ride?" },
      { c: 'me', t: "It arrives damp." },
      { c: 'mio', e: 'happy', t: "Damp but happy. That's how I feel after a long boat ride too. That's settled, then. Thank you for your research." }
    ],
    [
      { n: "The café's radio is playing low, an old city-pop song from before the flood. Mio is drying cups in time with it." },
      { c: 'mio', e: 'neutral', t: "This song was a hit in 1984. The singer lived in Ebisu. Her house is under eleven metres of water now." },
      { c: 'mio', e: 'neutral', t: "I like thinking she's still down there singing. Just for the fish. A very exclusive concert." },
      { choice: [
        { t: "I bet the fish are huge fans.", aff: 2, then: [
          { c: 'mio', e: 'happy', t: "They throw scales instead of flowers. You're good at this. At the... making-it-nicer thing." } ] },
        { t: "That's a little creepy, Mio.", aff: 0, then: [
          { c: 'mio', e: 'blush', t: "It's a little creepy. It's also a little lovely. Most of the city is both." } ] }
      ] }
    ],
    [
      { c: 'mio', e: 'neutral', t: "We have a new menu item. It's a test. You can be the test." },
      { n: "She sets down a cup of something pale green with a tiny meringue jellyfish floating on top." },
      { c: 'mio', e: 'neutral', t: "Matcha float. With a jellyfish. The jellyfish is structurally unsound." },
      { choice: [
        { t: "Drink it carefully to save the jellyfish.", aff: 2, then: [
          { n: "You sip around it. The meringue drifts to the side of the cup and survives." },
          { c: 'mio', e: 'happy', t: "He lived! He gets to go to the next customer! That has never happened before!" } ] },
        { t: "Eat the jellyfish first.", aff: 1, then: [
          { c: 'mio', e: 'surprised', t: "Oh. Decisive. Okay. No mercy. I respect it. I'm writing 'jellyfish first' on the card." } ] }
      ] }
    ],
    [
      { n: "A delivery crate on the deck is labelled in marker: FLOUR - DO NOT SIT ON - TAKADANOBABA THIS MEANS YOU." },
      { c: 'me', t: "Does he sit on it?" },
      { c: 'mio', e: 'neutral', t: "He sits on it, reads the sign, and sits on it harder. He's a protester." },
      { c: 'mio', e: 'happy', t: "I've started buying a spare bag. His bag. He has a bag now. It's the only thing in this city he owns." }
    ],
    [
      { c: 'mio', e: 'neutral', t: "You always come in right before the rush. Do you know when the rush is?" },
      { choice: [
        { t: "When the tide changes. The ferries all dock at once.", aff: 2, then: [
          { c: 'mio', e: 'surprised', t: "You know the tide schedule? By heart?" },
          { c: 'mio', e: 'happy', t: "Most people just think we're randomly busy. You're a... a timetable person. I'm a timetable person too. We're very rare." } ] },
        { t: "Pure luck.", aff: 1, then: [
          { c: 'mio', e: 'neutral', t: "Then you're very lucky. Or I'm very unlucky. I'll find out which when I drop the next tray." } ] }
      ] }
    ]
  );

  // ---- tier 1: Friend
  G.mio.talk[1].push(
    [
      { n: "Mio is sitting on the café roof in the afternoon lull, legs dangling over the bridge-side, headphones on as usual." },
      { c: 'mio', e: 'neutral', t: "Want to know a secret? They're not plugged in." },
      { c: 'me', t: "I know. The cable's in your pocket." },
      { c: 'mio', e: 'surprised', t: "You noticed! Nobody notices. They just think I'm rude." },
      { c: 'mio', e: 'happy', t: "They make the world one notch quieter. Like turning the city down. Here. Try." },
      { n: "She hangs them around your neck. The canal noise softens, just a little. Her hands stay on the headband a second too long." }
    ],
    [
      { c: 'mio', e: 'neutral', t: "Okay. Honest question. Is it weird to name a bread?" },
      { choice: [
        { t: "Not if it's a good bread.", aff: 2, then: [
          { c: 'mio', e: 'happy', t: "It's a very good bread. Her name is Shinagawa. She's sourdough and she has a temper." },
          { c: 'mio', e: 'neutral', t: "I feed her every night at eleven. She is the only thing in my life with a stricter schedule than the ferries." } ] },
        { t: "A little.", aff: 0, then: [
          { c: 'mio', e: 'neutral', t: "That's fair. Don't tell Shinagawa. She's sensitive. She's sourdough." } ] },
        { t: "What's its name?", aff: 2, then: [
          { c: 'mio', e: 'happy', t: "Shinagawa. She's twelve years old. She's older than the café's current hull. Respect your elders." } ] }
      ] }
    ],
    [
      { n: "A tour barge passes the café with a guide shouting through a megaphone about 'authentic floating culture'." },
      { c: 'mio', e: 'neutral', t: "Every Tuesday they say we're 'a charming relic of the flood years'." },
      { c: 'mio', e: 'angry', t: "We were built in 2081. We have a microwave. We are not a relic, we're a bakery with a draught." },
      { choice: [
        { t: "Wave at them really aggressively.", aff: 2, then: [
          { n: "You both wave like lunatics. Half the barge waves back. A child throws a peace sign." },
          { c: 'mio', e: 'happy', t: "We're the authentic floating culture now. Look at us. We're the attraction." } ] },
        { t: "Charge them double.", aff: 1, then: [
          { c: 'mio', e: 'happy', t: "Relic pricing! I'll make a sign. 'Relic surcharge: 100 yen. Draught included.'" } ] }
      ] }
    ],
    [
      { c: 'mio', e: 'neutral', t: "I listened to Radio Minamo last night. The DJ said 'to the night shift: you're doing great, have a melon bread'." },
      { c: 'mio', e: 'happy', t: "Twelve people came in this morning asking for a melon bread. Twelve! Before seven!" },
      { choice: [
        { t: "Funny how the DJ knew you'd have melon bread.", aff: 3, then: [
          { c: 'mio', e: 'surprised', t: "Funny how... yes. Very funny. A coincidence. Melon bread is a very common... bread." },
          { c: 'mio', e: 'blush', t: "Do you want one? Free. For no reason. Not a bribe. Just bread." } ] },
        { t: "Good advertising.", aff: 1, then: [
          { c: 'mio', e: 'happy', t: "The best. I should send that DJ a thank-you note. Or a loaf. Or... both. Anonymously." } ] }
      ] }
    ],
    [
      { n: "There is a chalk drawing on the café blackboard: a lopsided otter in a courier jacket, holding a melon bread." },
      { c: 'me', t: "Is that me?" },
      { c: 'mio', e: 'blush', t: "It's a mascot. For the café. Of a generic courier otter. Any courier." },
      { c: 'mio', e: 'happy', t: "It has your hair, though. I couldn't get the hair wrong. I tried. My hand wouldn't let me." }
    ],
    [
      { c: 'mio', e: 'sad', t: "Ikebukuro didn't come for breakfast today. He always comes. Big ginger. Missing an ear." },
      { choice: [
        { t: "Let's go look for him.", aff: 3, then: [
          { n: "You find him two bridges down, asleep inside a coil of rope on a fishing boat, looking extremely smug." },
          { c: 'mio', e: 'happy', t: "He moved in with a fisherman! For the fish! Traitor. Beautiful traitor." },
          { c: 'mio', e: 'blush', t: "Thank you for walking with me. I'd have checked every boat alone. It's better with someone." } ] },
        { t: "Cats wander. He'll be back.", aff: 1, then: [
          { c: 'mio', e: 'neutral', t: "You're right. Probably. I'll leave his bowl out. Just in case he forgets the way." } ] }
      ] }
    ]
  );

  // ---- tier 2: Close
  G.mio.talk[2].push(
    [
      { n: "Mio is at the counter after closing, surrounded by forty-one index cards, each with a jellyfish sketch on it." },
      { c: 'mio', e: 'neutral', t: "These are all the melon bread designs. Every failure. I keep them in order." },
      { c: 'mio', e: 'happy', t: "Look how bad number six is. It looks like a mop with feelings." },
      { choice: [
        { t: "Number six is my favourite, honestly.", aff: 3, then: [
          { c: 'mio', e: 'surprised', t: "The mop? The mop is your favourite?" },
          { c: 'mio', e: 'happy', t: "Okay. I'm making the mop one for you. Only for you. Limited edition. A very ugly gift." } ] },
        { t: "Why keep the failures?", aff: 2, then: [
          { c: 'mio', e: 'neutral', t: "Because the good one only exists because of them. Throwing them away feels like lying about how I got here." } ] }
      ] }
    ],
    [
      { c: 'mio', e: 'neutral', t: "Can I tell you something kind of strange?" },
      { c: 'me', t: "Strange is good." },
      { c: 'mio', e: 'neutral', t: "When I can't sleep, I row out to the middle of the old Yamanote loop and just... float. Right over where Shibuya station was." },
      { c: 'mio', e: 'happy', t: "There's no traffic. No customers. Just the lights on the water going round and round in a circle, like the trains used to." },
      { choice: [
        { t: "Take me sometime.", aff: 3, then: [
          { c: 'mio', e: 'blush', t: "It's a one-person boat. We'd have to sit really close. Like... really close." },
          { c: 'mio', e: 'happy', t: "Okay. Yes. Bring a blanket. And don't rock it. Unless it's on purpose." } ] },
        { t: "Alone in the dark? Is that safe?", aff: 1, then: [
          { c: 'mio', e: 'neutral', t: "Safer than lying awake. But it's sweet that you worry." } ] }
      ] }
    ],
    [
      { n: "A customer is shouting at the counter about the coffee being cold. Mio is frozen, holding the cup." },
      { choice: [
        { t: "Step in and calmly redirect him.", aff: 1, then: [
          { n: "You make a joke about the canal wind. The man laughs despite himself and leaves with a fresh cup." },
          { c: 'mio', e: 'neutral', t: "Thank you. Next time, though... let me try first? I want to know if I can." } ] },
        { t: "Wait and catch her eye. Nod.", aff: 3, then: [
          { n: "She takes a breath, looks at you, then back at him." },
          { c: 'mio', e: 'angry', t: "Sir. It was hot four minutes ago, when you were on your phone. I'll warm it once. Please say thank you." },
          { n: "He says thank you. When he's gone, Mio slides down the counter onto the floor, shaking and grinning." },
          { c: 'mio', e: 'happy', t: "I did it! You didn't save me! You let me save me! That's so much better!" } ] }
      ] }
    ],
    [
      { c: 'mio', e: 'neutral', t: "What was the first thing you ate in this city?" },
      { choice: [
        { t: "Honestly? Your melon bread.", aff: 3, then: [
          { c: 'mio', e: 'surprised', t: "Mine? The first thing? Of the whole city?" },
          { c: 'mio', e: 'blush', t: "That's a big responsibility. I'm going to have to make sure every one after it lives up to it. Forever. Probably." } ] },
        { t: "Gas station onigiri at the ferry dock.", aff: 1, then: [
          { c: 'mio', e: 'sad', t: "Oh no. The dock onigiri. That's a tragedy. Come here. Sit. I'm fixing your history." } ] }
      ] }
    ],
    [
      { n: "Mio has flour on her nose and doesn't know it. She is explaining, very seriously, the difference between three kinds of butter." },
      { c: 'mio', e: 'neutral', t: "...and that's why cultured butter is basically a personality. Why are you smiling?" },
      { choice: [
        { t: "Gently brush the flour off her nose.", aff: 3, then: [
          { c: 'mio', e: 'blush', t: "Oh. Was that there the whole time. The whole butter lecture?" },
          { c: 'mio', e: 'happy', t: "...Okay. You can do that again. If there's more. There's usually more." } ] },
        { t: "You've got flour on your nose.", aff: 1, then: [
          { c: 'mio', e: 'surprised', t: "Since when! Since the butter? Nobody told me during the butter!" } ] }
      ] }
    ],
    [
      { c: 'mio', e: 'neutral', t: "I'm going to ask a bold question. I've been practising it all week." },
      { c: 'mio', e: 'neutral', t: "Do you... want to try baking? With me? At four in the morning. Which is a terrible hour. But the best hour." },
      { choice: [
        { t: "I'll be there at 3:55.", aff: 3, then: [
          { c: 'mio', e: 'happy', t: "3:55! Early! You're a professional!" },
          { c: 'mio', e: 'blush', t: "The ovens are warm then and the whole canal is dark and it's just us and the bread. It's my favourite time. I've never shared it." } ] },
        { t: "Four? Is noon an option?", aff: 0, then: [
          { c: 'mio', e: 'happy', t: "At noon it's just cleaning. You'd be cleaning with me. That's less romantic. I mean less... bready." } ] }
      ] }
    ]
  );

  // ---- tier 3: Crush
  G.mio.talk[3].push(
    [
      { n: "It's 4:20 in the morning. The café is dark except for the oven light. Mio hands you a lump of dough." },
      { c: 'mio', e: 'neutral', t: "Knead it like it owes you money. But kindly. Like it owes you money and you've forgiven it." },
      { n: "Her hands fold over yours to show you the motion. Neither of you mentions that she leaves them there." },
      { c: 'mio', e: 'blush', t: "That's... that's the right speed. Keep that speed. I'm just going to stand here for quality control." }
    ],
    [
      { c: 'mio', e: 'neutral', t: "The DJ on Radio Minamo played a song last night 'for the courier who knows the tide by heart'." },
      { choice: [
        { t: "Pretty specific DJ.", aff: 3, then: [
          { c: 'mio', e: 'blush', t: "Very specific. She must have a lot of... very specific listeners." },
          { c: 'mio', e: 'happy', t: "Did you like the song? Honestly? She'd want to know. I mean, I assume. Probably." } ] },
        { t: "There are lots of couriers.", aff: -1, then: [
          { c: 'mio', e: 'sad', t: "Right. Lots. Hundreds. Any of them. Obviously." } ] }
      ] }
    ],
    [
      { n: "Mio is sitting very straight at a café table with a written card in front of her. She has clearly been waiting." },
      { c: 'mio', e: 'neutral', t: "I have a list. Of things I like about you. I'm going to read it, and you're not allowed to interrupt, or I'll stop and die." },
      { c: 'mio', e: 'blush', t: "One. You say thank you to the cats. Two. You hold cups with both hands. Three. You never make me finish my sentences." },
      { c: 'mio', e: 'blush', t: "Four is... four is a secret. I wrote it in pencil and erased it. You'll have to get it out of me another time." },
      { choice: [
        { t: "Ask for number four.", aff: 2, then: [
          { c: 'mio', e: 'blush', t: "Not today! Number four has a timer on it! Number four is a whole... process!" } ] },
        { t: "'I have a list too.'", aff: 3, then: [
          { c: 'mio', e: 'surprised', t: "You do? About me? How long is it?" },
          { c: 'mio', e: 'love', t: "...Don't read it now. I'll explode. Read it to me slowly. One item a week. I want it to last." } ] }
      ] }
    ],
    [
      { c: 'mio', e: 'neutral', t: "I made something. It's not on the menu. It will never be on the menu." },
      { n: "A melon bread jellyfish, perfectly formed, tentacles intact. On its little bell is a tiny piped otter." },
      { c: 'mio', e: 'happy', t: "Attempt forty-two. The first one that worked. And I didn't sell it. I saved it for you." },
      { choice: [
        { t: "'I can't eat this. It's art.'", aff: 2, then: [
          { c: 'mio', e: 'happy', t: "It's art that goes stale in a day! Eat it! Art is meant to be eaten! That's my whole philosophy!" } ] },
        { t: "Break it in half and share it with her.", aff: 3, then: [
          { c: 'mio', e: 'love', t: "Half each. The otter half for you, the jellyfish half for me. That feels... right. Very right." } ] }
      ] }
    ],
    [
      { n: "Mio is watching you from the counter. When you look back, she doesn't look away, for once." },
      { c: 'mio', e: 'neutral', t: "I'm trying a thing. Where I don't look away. It's really hard. My face is very hot." },
      { c: 'mio', e: 'blush', t: "Okay. Okay. Seven seconds. New record. I'm going to go put my head in the freezer." }
    ],
    [
      { c: 'mio', e: 'neutral', t: "If I disappeared from the café one day. Just for a while. Would you notice?" },
      { choice: [
        { t: "In about four minutes.", aff: 3, then: [
          { c: 'mio', e: 'surprised', t: "Four minutes?" },
          { c: 'mio', e: 'love', t: "That's... faster than the cats would notice. I didn't think anyone was faster than the cats." } ] },
        { t: "Are you planning to go somewhere?", aff: 2, then: [
          { c: 'mio', e: 'neutral', t: "Not far. Maybe just... a bit further than the café. A bit braver. I'm thinking about it. That's all." } ] }
      ] }
    ]
  );

  // ---- tier 4: In Love
  G.mio.talk[4].push(
    [
      { n: "Four in the morning. The oven ticks as it warms. Mio is sitting on the floor of the café kitchen, back against the flour sacks, patting the space beside her." },
      { c: 'mio', e: 'love', t: "Number four on the list. The secret one. I'm going to say it now, before the bread is ready and I lose my nerve." },
      { c: 'mio', e: 'blush', t: "Four: when you're here, I don't need the headphones. The whole city is already turned down." }
    ],
    [
      { c: 'mio', e: 'neutral', t: "I renamed the café's sourdough." },
      { c: 'me', t: "What happened to Shinagawa?" },
      { c: 'mio', e: 'happy', t: "She's still Shinagawa. She's twelve. She'd bite me. I named the new one." },
      { choice: [
        { t: "Please don't say it's named after me.", aff: 2, then: [
          { c: 'mio', e: 'happy', t: "It's named after you. It rises every morning, it's a bit dense and it's very warm. Sorry. No refunds." } ] },
        { t: "What's its name?", aff: 3, then: [
          { c: 'mio', e: 'love', t: "{name}. It's small and it's new and I'm going to take care of it every single day. That's the whole joke. It isn't really a joke." } ] }
      ] }
    ],
    [
      { n: "Mio is leaning against your shoulder on the café roof. Below, the canal cats are gathering for their breakfast, eleven tails in a row." },
      { c: 'mio', e: 'neutral', t: "Shibuya, Ebisu, Meguro, Gotanda, Osaki, Shinagawa, Tamachi..." },
      { c: 'me', t: "What are you doing?" },
      { c: 'mio', e: 'love', t: "Saying the stations. The whole loop. I always did it alone. It's nicer to say them to someone. Like we're riding it together." },
      { c: 'mio', e: 'happy', t: "Hamamatsucho next. Stand clear of the closing doors. That means hold my hand." }
    ],
    [
      { c: 'mio', e: 'neutral', t: "I told Granny Ume about us." },
      { choice: [
        { t: "What did she say?", aff: 2, then: [
          { c: 'mio', e: 'happy', t: "She said 'about time' and ate three melon breads without paying. That's her blessing. I'm almost sure." } ] },
        { t: "'Us'? Say it again.", aff: 3, then: [
          { c: 'mio', e: 'blush', t: "Us. Us. Us. It's my new favourite word. It replaced 'butter'. That's a huge deal. Butter held the title for nine years." } ] }
      ] }
    ],
    [
      { n: "Mio is drawing on the café blackboard. The lopsided courier otter now has a second otter beside it, smaller, in an apron, holding a melon bread up like a trophy." },
      { c: 'mio', e: 'blush', t: "It's the mascot couple. Customers keep asking who they are. I say 'local celebrities.'" },
      { c: 'mio', e: 'love', t: "Which is true. One of them knows the tide by heart. And the other one finally finished a sentence." }
    ],
    [
      { c: 'mio', e: 'neutral', t: "Can I be bold? Really bold? The boldest I've ever been?" },
      { choice: [
        { t: "Always.", aff: 3, then: [
          { n: "She stands on tiptoe, takes off her headphones, puts them on you, and kisses you quickly, right in the middle of the morning rush." },
          { n: "Somewhere behind you, a regular starts clapping. Then the whole café is clapping. Takadanobaba knocks over a cup." },
          { c: 'mio', e: 'love', t: "...I didn't plan that it would be during the rush. I just couldn't wait anymore. Sorry. Not sorry. I'm not sorry at all." } ] },
        { t: "How bold are we talking?", aff: 1, then: [
          { c: 'mio', e: 'blush', t: "Bold enough that I'm going to wait until after the rush. Which is very bold for me. In a quiet way. Stay till eleven." } ] }
      ] }
    ]
  );
})();
