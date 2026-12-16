/* Extra date questions (12 per girl). Appended to each girl's dates.questions. */
(function () {
  const G = window.GAME_DATA.girls;

  // ------------------------------------------------------------------ NAGI
  G.nagi.dates.questions.push(
    { q: "Parcel. What's the deepest you've ever been? Underwater, I mean. Not in a conversation.", e: 'happy', a: [
      { t: "Bottom of the Sumida canal lock. Four metres. I panicked at three.", v: 2, r: "Ha! Honest! Three metres of panic is a real number. I'll take you to five. You'll panic at four. Progress!", re: 'happy' },
      { t: "I don't really go in the water. I just drive on it.", v: 1, r: "That's like living in a library and never opening a book. We're fixing that. Not today. Soon.", re: 'neutral' },
      { t: "Thirty metres, easily. I just don't talk about it.", v: -2, r: "...Parcel. I've seen you flinch at a puddle. Thirty metres. Wow. Okay.", re: 'angry' } ] },
    { q: "If my dad walked up the pier right now, what would you say to him?", e: 'sad', a: [
      { t: "'She never stopped looking for you.'", v: 2, r: "...Yeah. Yeah, that's what he'd need to hear. Don't look at me for a second. Salt in my eye. Lots of salt.", re: 'sad' },
      { t: "'Nice to meet you, sir.' Then I'd let you two talk.", v: 1, r: "Polite. He'd like polite. He'd pretend not to, but he'd like it.", re: 'neutral' },
      { t: "'Where have you been?' Somebody has to ask.", v: -2, r: "Don't. Don't make him the bad guy. He didn't leave. The water took him. There's a difference.", re: 'angry' } ] },
    { q: "Which do you like better, my goggles up or my goggles down?", e: 'blush', a: [
      { t: "Up. I like being able to see your eyes.", v: 2, r: "...Oh. That's... a normal thing to say. Totally normal. I'm going to stare at this boat now.", re: 'blush' },
      { t: "Down. You look like you're about to do something reckless.", v: 1, r: "I am ALWAYS about to do something reckless. Good eye, Parcel.", re: 'happy' },
      { t: "Honestly, I didn't notice you wore goggles.", v: -2, r: "I wear them every single day. They are on my head right now. Are you okay?", re: 'surprised' } ] },
    { q: "What's the best thing you ever found that wasn't yours?", e: 'neutral', a: [
      { t: "A key with no lock. I still carry it. Just in case.", v: 2, r: "YES. Just in case! That's diver brain! You get it! Show me later. I know every lock in this ward.", re: 'happy' },
      { t: "A wallet. I gave it back.", v: 1, r: "Good Parcel. Boring Parcel. But good.", re: 'neutral' },
      { t: "Nothing. If it's not mine, I don't touch it.", v: -2, r: "You'd hate my job. Everything I touch belonged to someone forty years ago.", re: 'sad' } ] },
    { q: "Be honest. Am I a good kisser? ...I mean, would I be. Hypothetically. Don't answer that.", e: 'blush', a: [
      { t: "Only one way to find out. Hypothetically.", v: 2, r: "...You can't just SAY that. On a pier! In public! ...Hypothetically, ask me again after the sun goes down.", re: 'love' },
      { t: "I'm sure you'd be enthusiastic.", v: 1, r: "ENTHUSIASTIC. Like a dog! You think I'd kiss like a dog! ...I mean, probably. Yeah.", re: 'blush' },
      { t: "I've never thought about it.", v: -2, r: "Never? Not once? ...Cool. Great. I'm going to go stand in the canal.", re: 'sad' } ] },
    { q: "If you had one whole free day, no deliveries, no money worries, what would we do?", e: 'happy', a: [
      { t: "Take the Sazae-maru out past the seawall and not come back till dark.", v: 2, r: "You said 'we.' And you said my boat. You get the front seat. Nobody gets the front seat.", re: 'love' },
      { t: "Sleep in, then takoyaki. Lots of takoyaki.", v: 1, r: "Respectable. You understand the fundamentals.", re: 'happy' },
      { t: "Probably catch up on errands.", v: -2, r: "A free day. A WHOLE free day. And you'd do errands. Parcel, I'm worried about you.", re: 'surprised' } ] },
    { q: "Do I talk too much? Daigo says I narrate everything like a sports commentator.", e: 'neutral', a: [
      { t: "I'd miss it if you stopped. The city's quieter without you.", v: 2, r: "...You'd miss it? Huh. Okay. Then I'm never stopping. Commentary resumes NOW. Parcel looks smug!", re: 'happy' },
      { t: "Sometimes. But it's usually funny.", v: 1, r: "'Usually.' I'll take usually. Daigo gets 'occasionally'.", re: 'neutral' },
      { t: "A little. Could you dial it down?", v: -2, r: "...Oh. Yeah. Sure. I can do quiet.", re: 'sad' } ] },
    { q: "What would you do if I grabbed your hand right now? Just to see.", e: 'blush', a: [
      { t: "Hold on and not let go first.", v: 2, r: "...Okay. Experiment's running. Don't make it weird. You're making it weird. I'm making it weird. Don't let go.", re: 'love' },
      { t: "Ask what took you so long.", v: 1, r: "Rude! Smooth, but rude! I've been busy! Diving! Being brave about other things!", re: 'blush' },
      { t: "Check if you're okay. Is something wrong?", v: -2, r: "Nothing's wrong! Forget it! Hand's fine! Hands are just hands!", re: 'surprised' } ] },
    { q: "If the whole city dried up tomorrow, what would you miss most?", e: 'neutral', a: [
      { t: "The sound of water under the floor at night.", v: 2, r: "Yes! That slap-slap under the boards! It's like the city breathing. You really do listen, huh?", re: 'happy' },
      { t: "The boats. I'd be out of a job.", v: 1, r: "Practical. Ume would be proud. She'd also make you deliver on foot.", re: 'neutral' },
      { t: "Nothing. Dry land sounds great.", v: -2, r: "Dry land. You'd trade all this for dust and buses. I don't think we can be friends.", re: 'angry' } ] },
    { q: "What's a thing you're scared to tell people? I'll trade you one.", e: 'sad', a: [
      { t: "That I came here because I didn't know where else to go.", v: 2, r: "...Me too. Sort of. I stayed because I didn't know how to leave. Deal's done. We're even now.", re: 'sad' },
      { t: "That I'm a terrible swimmer.", v: 1, r: "That's not a secret, Parcel. That's a public record.", re: 'happy' },
      { t: "You first.", v: -2, r: "Nope. Asked first. ...Forget it. Wasn't important.", re: 'neutral' } ] },
    { q: "Sunset or sunrise? Pick fast!", e: 'happy', a: [
      { t: "Sunrise. That's when you dive.", v: 2, r: "You KNOW my schedule! Wait, why do you know my schedule? ...Never mind. Sunrise is correct.", re: 'blush' },
      { t: "Sunset. Everything turns gold on the water.", v: 1, r: "Pretty answer. Very poster. Very postcard. Wrong, but pretty.", re: 'neutral' },
      { t: "Neither. I'm asleep for both.", v: -2, r: "You sleep through the two best parts of the day. Every day. On purpose.", re: 'surprised' } ] },
    { q: "Hey. Would you still hang out with me if I smelled like kelp forever?", e: 'blush', a: [
      { t: "You already smell like kelp. I'm still here.", v: 2, r: "I DO NOT. ...Do I? You're still here, though. Huh. That's a pretty big deal, actually.", re: 'love' },
      { t: "I'd buy you nicer soap.", v: 1, r: "Ha! Kurogane soap! Everybody smells the same! I'll stay kelpy, thanks.", re: 'happy' },
      { t: "Probably from a distance.", v: -2, r: "From a DISTANCE. Like a lighthouse. Great.", re: 'angry' } ] }
  );

  // ------------------------------------------------------------------ SHIORI
  G.shiori.dates.questions.push(
    { q: "If you could ask one question of the person who built this city, what would it be?", e: 'neutral', a: [
      { t: "'Did you know the water was coming?'", v: 2, r: "That is the question I have spent four years trying to answer from their memos. They knew. They had a timetable. Thank you for asking it.", re: 'happy' },
      { t: "'Why so many vending machines?'", v: 1, r: "A fair question. Pre-flood Tokyo had one machine for every twenty-three people. The answer is loneliness, I suspect.", re: 'neutral' },
      { t: "Nothing. It's in the past.", v: -2, r: "Everything is in the past. That is where all the answers are kept.", re: 'sad' } ] },
    { q: "Describe me in three words. I will not take offence. I will take notes.", e: 'neutral', a: [
      { t: "Precise. Funny. Lonelier than you let on.", v: 2, r: "...Three words, and the third one was a sentence. Accurate, though. I am striking out 'lonelier'. Lately it is incorrect.", re: 'blush' },
      { t: "Smart. Quiet. Tall.", v: 1, r: "I am of average height. The bookshelves make me look taller. Two out of three.", re: 'neutral' },
      { t: "Kind of scary.", v: -2, r: "That is two words. And an adverb doing a great deal of work.", re: 'angry' } ] },
    { q: "A first edition, or a book someone has written in the margins of for forty years?", e: 'happy', a: [
      { t: "The margins. Someone lived inside that book.", v: 2, r: "Yes. A first edition is a book. A marked one is a conversation. I knew you were the margin type.", re: 'happy' },
      { t: "The first edition. It's worth more.", v: 1, r: "Worth more to a buyer. Not to a reader. But your answer is defensible.", re: 'neutral' },
      { t: "Whichever is cheaper.", v: -2, r: "You may leave the library. Not forever. Just for five minutes.", re: 'angry' } ] },
    { q: "If I were a character in a mystery, what would my role be?", e: 'neutral', a: [
      { t: "The detective nobody notices until chapter twenty.", v: 2, r: "Chapter twenty is when it gets good. I accept. Inspector Hagi will be jealous.", re: 'happy' },
      { t: "The librarian who knows where the body is.", v: 1, r: "...I would know where the body is. That is the trouble with being organised.", re: 'neutral' },
      { t: "The victim, probably.", v: -2, r: "Thank you. I will update my will.", re: 'surprised' } ] },
    { q: "I have read many descriptions of a first kiss. They disagree. What is your hypothesis?", e: 'blush', a: [
      { t: "That the books can't agree because it's different every time. Want to gather data?", v: 2, r: "...That is a sound methodology. I will need to consult the literature. Briefly. Very briefly.", re: 'love' },
      { t: "Probably awkward. Noses get in the way.", v: 1, r: "Noses. Yes. Several authors mention noses. I had assumed it was a metaphor.", re: 'blush' },
      { t: "I'd rather not talk about that.", v: -2, r: "Of course. I withdraw the question. And myself, slightly.", re: 'sad' } ] },
    { q: "Why did you come to the library the second time? The first time was a delivery.", e: 'neutral', a: [
      { t: "The first time, I noticed you. The second time, I wanted you to notice me.", v: 2, r: "I noticed. I wrote it down. I am not going to tell you what I wrote.", re: 'blush' },
      { t: "I needed a book about boat engines.", v: 1, r: "You borrowed a book about ferns. I remember. I remember everything you borrow.", re: 'neutral' },
      { t: "It was on my route. Convenient.", v: -2, r: "Convenient. A ferry full of every story in the ward. Convenient.", re: 'angry' } ] },
    { q: "Do you think people can change? Or do they only become more themselves?", e: 'sad', a: [
      { t: "More themselves. But with better company, the good parts win.", v: 2, r: "That is a much kinder theory than mine. I am going to borrow it. I will return it with interest.", re: 'happy' },
      { t: "People change. I've seen it.", v: 1, r: "Then I hope you are right. I would like to be evidence.", re: 'neutral' },
      { t: "No. People are who they are.", v: -2, r: "Then I am a woman who reads alone in a boat. Permanently. Noted.", re: 'sad' } ] },
    { q: "If I read aloud to you, would you fall asleep?", e: 'blush', a: [
      { t: "Probably. Your voice is very calming. I'd fight it.", v: 2, r: "...You find my voice calming. I have been told it is 'like a train announcement'. I prefer your review.", re: 'love' },
      { t: "Depends what you're reading.", v: 1, r: "Tide tables. Obviously. ...That was a joke. You may laugh.", re: 'happy' },
      { t: "Instantly. Reading out loud is boring.", v: -2, r: "Reading aloud is the oldest technology we have. Thank you for your input.", re: 'angry' } ] },
    { q: "What do you think I keep in the locked drawer of my desk?", e: 'neutral', a: [
      { t: "Something of your grandmother's.", v: 2, r: "...Her reading glasses. And her library card. Number one. How did you know?", re: 'surprised' },
      { t: "Confiscated love letters from overdue books.", v: 1, r: "Seven of them. In the other drawer. That was a good guess.", re: 'happy' },
      { t: "Snacks.", v: -2, r: "Snacks are kept in plain sight. Like all honest things.", re: 'neutral' } ] },
    { q: "You are staring at my glasses. Is there something on them?", e: 'blush', a: [
      { t: "No. I was just thinking you look nice without the counter between us.", v: 2, r: "...The counter is load-bearing. Socially. I will consider removing it. Partially.", re: 'love' },
      { t: "A fingerprint. Right there.", v: 1, r: "Thank you. I will now think about it for the rest of the evening.", re: 'neutral' },
      { t: "Sorry, I zoned out.", v: -2, r: "You zoned out. Looking at me. That is not the compliment you think it is.", re: 'sad' } ] },
    { q: "If you could add one book to the library, which would it be?", e: 'happy', a: [
      { t: "A book about the people who stayed when the water came. Nobody's written it yet.", v: 2, r: "...I have forty pages of notes for that book. I have never told anyone. Perhaps you could help with the interviews.", re: 'happy' },
      { t: "A good cookbook. Pre-flood recipes.", v: 1, r: "We have three. Two of them are for restaurants that are now reefs. Still, a fine instinct.", re: 'neutral' },
      { t: "I don't really read.", v: -2, r: "You are on a date with a librarian.", re: 'surprised' } ] },
    { q: "May I ask something unscholarly? Do you think about me when I am not there?", e: 'blush', a: [
      { t: "More than I'd admit to anyone but you.", v: 2, r: "...I see. I will file that under 'unexpected but welcome'. It is a new category. You are the only entry.", re: 'love' },
      { t: "Sometimes. When I pass the ferry.", v: 1, r: "The ferry is on your route four times a week. I have calculated that I am in your thoughts four times a week. Acceptable.", re: 'blush' },
      { t: "Not really. I'm pretty busy.", v: -2, r: "Of course. A busy schedule. I will return to mine.", re: 'sad' } ] }
  );

  // ------------------------------------------------------------------ REIKA
  G.reika.dates.questions.push(
    { q: "Courier. Is it true people down here eat standing up? On purpose?", e: 'neutral', a: [
      { t: "It's faster. And the food tastes better when you're hungry and moving.", v: 2, r: "...That is outrageous. I would like to try it. Immediately. Stand next to me so I do it correctly.", re: 'happy' },
      { t: "Only when there aren't enough chairs.", v: 1, r: "Then we will buy chairs. For the whole ward. ...Is that not how it works?", re: 'surprised' },
      { t: "Yes. Not everyone has a dining room.", v: -2, r: "I did not mean it as an insult. I know. I simply did not know.", re: 'sad' } ] },
    { q: "What do people say about me? Down there. The truth, please.", e: 'neutral', a: [
      { t: "That you tip the takoyaki man double and pretend you don't.", v: 2, r: "...He told people? Unforgivable. Also, he is correct. Tell no one else.", re: 'blush' },
      { t: "Mostly that you have a lot of parasols.", v: 1, r: "Eleven. It is a reasonable number. Weather is varied.", re: 'neutral' },
      { t: "That you think you're better than everyone.", v: -2, r: "...Thank you for your honesty. I asked for it. I will not ask again for a while.", re: 'sad' } ] },
    { q: "If you were invited to one of my father's dinners, what would you wear?", e: 'neutral', a: [
      { t: "My best jacket. And I'd sit next to you and make the evening less boring.", v: 2, r: "That would be the first interesting Kurogane dinner in nine years. You are invited. I am serious. Mostly.", re: 'happy' },
      { t: "Whatever you told me to.", v: 1, r: "Good answer. Dangerous answer. I have opinions about collars.", re: 'neutral' },
      { t: "My courier jacket. They should see how real people live.", v: -2, r: "And I would spend the evening defending you to twelve men who decide where the water goes. Think, courier.", re: 'angry' } ] },
    { q: "When you look at me like that, what are you thinking? Precisely.", e: 'blush', a: [
      { t: "That you're beautiful when you forget to be elegant.", v: 2, r: "...I never forget to be elegant. ...I am forgetting now. Stop looking. Do not stop looking.", re: 'love' },
      { t: "That your bow is crooked.", v: 1, r: "It is NOT. ...It is. Fix it. Gently.", re: 'blush' },
      { t: "Nothing. I was spacing out.", v: -2, r: "You were looking at me and thinking of nothing. Remarkable.", re: 'angry' } ] },
    { q: "Do you think I could do your job? For one day?", e: 'neutral', a: [
      { t: "You'd be terrifyingly efficient. And you'd scare the customers into tipping.", v: 2, r: "Efficient AND feared. My father would finally be proud. Arrange it. One day. I will wear a jacket.", re: 'happy' },
      { t: "Maybe. The boats are harder than they look.", v: 1, r: "Everything is harder than it looks. That is how one knows it is worth doing.", re: 'neutral' },
      { t: "No way. You'd quit by noon.", v: -2, r: "I have never quit anything in my life. Including things I should have.", re: 'angry' } ] },
    { q: "My mother used to say a lady is never surprised. Do you think that is a good rule?", e: 'sad', a: [
      { t: "I think you're allowed to be surprised with me.", v: 2, r: "...That is a very dangerous permission. I accept it. Do not tell my mother.", re: 'love' },
      { t: "It sounds exhausting.", v: 1, r: "It is. I have been not-surprised for twenty-two years. I am very tired.", re: 'sad' },
      { t: "It's a good rule. Composure matters.", v: -2, r: "Spoken like my father. I had hoped you would say something else.", re: 'sad' } ] },
    { q: "If the seawall failed tomorrow, what would you save first?", e: 'neutral', a: [
      { t: "Granny Ume, the Otter Express ledgers, and then I'd come find you.", v: 2, r: "...In that order? Third. Behind a ledger. Hm. ...You would come find me. That is acceptable.", re: 'blush' },
      { t: "My boat. Then I could save everyone else.", v: 1, r: "Practical. Correct, actually. The engineers would approve.", re: 'neutral' },
      { t: "It won't fail. Your family built it.", v: -2, r: "That is what everyone says. That is what frightens me.", re: 'sad' } ] },
    { q: "Am I a good date? I have had very few. Most were arranged by lawyers.", e: 'blush', a: [
      { t: "The best I've had. You're funnier than you let anyone see.", v: 2, r: "...Funnier. No one has ever accused me of that. I will add it to my list of accomplishments.", re: 'love' },
      { t: "You're getting better every time.", v: 1, r: "'Getting better.' I am being graded. ...Fair.", re: 'neutral' },
      { t: "You could relax a little.", v: -2, r: "I am relaxing. This is me relaxing. Look closer.", re: 'angry' } ] },
    { q: "Which do you prefer, Upper Ginza at night or the canals at night?", e: 'neutral', a: [
      { t: "Wherever you are. But the canals, if you're asking.", v: 2, r: "...The canals, then. You will row. I will pretend I have done it before.", re: 'blush' },
      { t: "Upper Ginza. It's beautiful from up there.", v: 1, r: "It is. It is also very quiet. Quiet in an expensive way.", re: 'neutral' },
      { t: "The canals. Ginza's fake.", v: -2, r: "My family built it, courier. And I live in it. Choose your words.", re: 'angry' } ] },
    { q: "If I kissed you right now, here, in public, would you be embarrassed?", e: 'blush', a: [
      { t: "Only that I didn't do it first.", v: 2, r: "...That was far too quick. You have been rehearsing. ...So have I.", re: 'love' },
      { t: "A little. But I'd survive.", v: 1, r: "'Survive.' I will try not to be fatal.", re: 'blush' },
      { t: "Your family would be.", v: -2, r: "I did not ask about my family. For once, I asked about you.", re: 'sad' } ] },
    { q: "What is the most expensive thing you have ever bought?", e: 'neutral', a: [
      { t: "A secondhand engine for a boat that wasn't mine. To help a friend.", v: 2, r: "...That is the most expensive thing anyone has ever told me about. I mean that as the highest praise.", re: 'happy' },
      { t: "My jacket. Three months of tips.", v: 1, r: "It is a good jacket. It has character. I have checked the stitching.", re: 'neutral' },
      { t: "Nothing over ten thousand yen. I'm not you.", v: -2, r: "No. You are not. I had not needed reminding.", re: 'sad' } ] },
    { q: "Tell me honestly. Would you like me less if I gave up the name Kurogane?", e: 'sad', a: [
      { t: "I'd like you exactly the same. I never liked the name.", v: 2, r: "...Neither did I. Thank you. I will not give it up. But it is nice to know it is not the part you like.", re: 'love' },
      { t: "That's your decision, not mine.", v: 1, r: "Correct. Annoyingly correct. I wanted you to have an opinion.", re: 'neutral' },
      { t: "Why would you? It's the best thing about you.", v: -2, r: "...I see. I had hoped otherwise.", re: 'sad' } ] }
  );

  // ------------------------------------------------------------------ MIO
  G.mio.dates.questions.push(
    { q: "If you could rename one of the cats, which one would it be? Takadanobaba is not allowed. He knows his name.", e: 'happy', a: [
      { t: "Sugamo. She deserves something grander. Like 'Empress of the Third Pier'.", v: 2, r: "...She would love that. She'd never come when called, but she'd love it. You've really been paying attention to them.", re: 'happy' },
      { t: "All of them. Just number them.", v: 1, r: "Number them! Like a database! That's so... efficient. They'd be furious. I love it a little.", re: 'surprised' },
      { t: "I can't tell them apart.", v: -2, r: "They're very different. Ikebukuro has one white sock. ...It's okay. Not everyone sees cats.", re: 'sad' } ] },
    { q: "What do you think a melon bread jellyfish should taste like? Not melon. Be creative.", e: 'neutral', a: [
      { t: "Yuzu. Something bright, like light through water.", v: 2, r: "Light through water. That's... I'm going to try that tomorrow. Attempt forty-two. I'll name it after you.", re: 'love' },
      { t: "Chocolate. You can't go wrong.", v: 1, r: "You can't. That's the problem. It's too safe. But I'll make you one anyway.", re: 'happy' },
      { t: "Like melon bread. Why change it?", v: -2, r: "...Fair. Some people like things to stay the same. I'm... not one of them.", re: 'sad' } ] },
    { q: "Do you ever say things in your head you're too scared to say out loud?", e: 'sad', a: [
      { t: "All the time. Some of them are about you.", v: 2, r: "...Oh. Some of mine are about you too. We should... trade. Not now. Soon. Maybe.", re: 'love' },
      { t: "Sometimes. Mostly complaints about Daigo.", v: 1, r: "Ha! Daigo gets a lot of my head-complaints too. He'd be honoured.", re: 'happy' },
      { t: "No. I just say what I think.", v: -2, r: "That must be... nice. I wouldn't know.", re: 'sad' } ] },
    { q: "If I wasn't working at the café, where do you think I'd be?", e: 'neutral', a: [
      { t: "Somewhere with a microphone. You've got a voice people would stay up for.", v: 2, r: "...You think so? A voice people stay up for. I'm going to remember you said that. At, um, a very specific time of night.", re: 'blush' },
      { t: "Painting murals on the seawall.", v: 1, r: "That's illegal. ...I've thought about it. Twice.", re: 'happy' },
      { t: "Probably still a café. It suits you.", v: -2, r: "It does. I guess. I guess it does.", re: 'sad' } ] },
    { q: "Can I tell you something embarrassing? I practised this date. Out loud. To Takadanobaba.", e: 'blush', a: [
      { t: "How did it go? Did he say yes?", v: 2, r: "He fell asleep halfway through. But he purred at the end, so I'm counting it. You're doing much better than him.", re: 'happy' },
      { t: "That's adorable.", v: 1, r: "It's not adorable! It's preparation! ...It's a bit adorable.", re: 'blush' },
      { t: "That's a little weird.", v: -2, r: "...Yeah. Forget I said it. I'll stop telling you things.", re: 'sad' } ] },
    { q: "What would you do if I kissed you on the cheek? Right now. Hypothetically. I'm not going to. Probably.", e: 'blush', a: [
      { t: "Turn my head at the last second.", v: 2, r: "...That's cheating. That's... very good cheating. I'm going to need a minute. Or a year.", re: 'love' },
      { t: "Kiss you back on the other cheek. Fair's fair.", v: 1, r: "Fair's fair. Okay. That's... reasonable. I'm not blushing. It's the steam from the coffee.", re: 'blush' },
      { t: "Probably laugh. In a nice way.", v: -2, r: "...Right. Nice laughing. That's fine. That's totally fine.", re: 'sad' } ] },
    { q: "Do you think DJ Kurage is happy? She sounds happy. But it's late when she talks.", e: 'neutral', a: [
      { t: "I think she's happy when she's on air. I hope she gets to be happy off it too.", v: 2, r: "...Yeah. Me too. I hope so too. That's a really kind thing to wish for somebody you've never met.", re: 'sad' },
      { t: "She sounds like she's having fun.", v: 1, r: "She does, doesn't she? Fun is easier in the dark.", re: 'neutral' },
      { t: "She sounds a bit lonely, honestly.", v: -2, r: "...Maybe. Maybe she is. Can we talk about something else?", re: 'sad' } ] },
    { q: "What do you smell like to yourself? I always smell like butter and I can't tell anymore.", e: 'happy', a: [
      { t: "Diesel and canal water. You smell much better. Like a warm morning.", v: 2, r: "A warm morning. That's the nicest thing anyone's said about my laundry. I'm writing it on the menu board.", re: 'love' },
      { t: "No idea. Probably boat.", v: 1, r: "Boat is a good smell. Boat and rain. I've noticed. Sorry. That's a weird thing to notice.", re: 'blush' },
      { t: "You do smell like butter. A lot.", v: -2, r: "...Okay. Thank you. I'll stand downwind.", re: 'sad' } ] },
    { q: "If we opened a café together, what would we call it?", e: 'blush', a: [
      { t: "Two Jellyfish. One for you, one for me.", v: 2, r: "Two Jellyfish. Oh. Oh no. I love it. I've already drawn the sign in my head. We're both on it. We're holding hands. Tentacles. Holding tentacles.", re: 'love' },
      { t: "Mio's. Obviously. I'd just carry the trays.", v: 1, r: "You'd drop the trays. I'd still hire you.", re: 'happy' },
      { t: "Something catchy. Like 'Bean There'.", v: -2, r: "...'Bean There'. Okay. We can... talk about it.", re: 'surprised' } ] },
    { q: "What's a song that makes you feel like you're the only person awake in the city?", e: 'neutral', a: [
      { t: "Whatever Radio Minamo plays at three in the morning. It always fits.", v: 2, r: "...It does always fit, doesn't it? Someone must choose them really carefully. Someone who's awake too.", re: 'blush' },
      { t: "Something slow with a piano.", v: 1, r: "Piano at night is the best. It sounds like rain deciding whether to fall.", re: 'happy' },
      { t: "I don't really listen to music.", v: -2, r: "Not even... at night? Oh. That's okay. That's... okay.", re: 'sad' } ] },
    { q: "Am I braver than when we met? You can be honest. I keep a chart.", e: 'neutral', a: [
      { t: "So much braver. You asked me on this date. I didn't.", v: 2, r: "...I did, didn't I? I did that. Me. I'm putting a big star on the chart. Two stars.", re: 'love' },
      { t: "A bit. You don't apologise as much.", v: 1, r: "I don't! Sorry. ...That one doesn't count.", re: 'happy' },
      { t: "About the same, I think.", v: -2, r: "Oh. The chart disagrees, but okay.", re: 'sad' } ] },
    { q: "If you could hear one thing I've never said out loud... would you want to?", e: 'blush', a: [
      { t: "Only when you're ready. I'll wait.", v: 2, r: "...You'd wait. Okay. Then I think I'll be ready sooner than I thought. That's not fair of you.", re: 'love' },
      { t: "Yes. Tell me now.", v: 1, r: "Not now! Soon! It needs a soundtrack!", re: 'blush' },
      { t: "Is it something bad?", v: -2, r: "No... It's not bad. It's just big. Never mind.", re: 'sad' } ] }
  );

  // ------------------------------------------------------------------ KAEDE
  G.kaede.dates.questions.push(
    { q: "Pop quiz, kid. Two-stroke or four-stroke? Wrong answer and you walk home.", e: 'neutral', a: [
      { t: "Two-stroke. Loud, light, and it smells like you.", v: 2, r: "...Smells like me. Okay. That's the right answer for the wrong reasons. I'll allow it. You can stay in the boat.", re: 'blush' },
      { t: "Four-stroke. More efficient.", v: 1, r: "Efficient. Sensible. Boring. Correct, though. Fine.", re: 'neutral' },
      { t: "There's a difference?", v: -2, r: "Start walking. I'll wave.", re: 'angry' } ] },
    { q: "What would you do if I entered the Canal Cup again? Solo.", e: 'sad', a: [
      { t: "Stand on the bridge with the loudest sign in the ward.", v: 2, r: "...What would it say? Don't tell me. I'll see it from the water. I'll know it's you. That's enough.", re: 'love' },
      { t: "Help with the boat. Whatever you need.", v: 1, r: "You can hand me spanners. You're good at spanners now. That's not nothing.", re: 'happy' },
      { t: "Tell you to be careful. It's dangerous.", v: -2, r: "Everyone tells me that. I thought you'd be different, kid.", re: 'sad' } ] },
    { q: "Name one thing you've ever fixed. Not a boat. Anything.", e: 'neutral', a: [
      { t: "A friendship. Took a while. Worth it.", v: 2, r: "...Huh. That's the hardest kind of repair. No manual. You did good, kid.", re: 'happy' },
      { t: "A radio. With tape.", v: 1, r: "Tape is a legitimate tool. Don't let anyone tell you different.", re: 'happy' },
      { t: "Nothing. I just replace stuff.", v: -2, r: "That's the whole problem with this city. Everybody replaces. Nobody fixes.", re: 'angry' } ] },
    { q: "Am I bad at feelings? Juri used to say I talk to boats better than people.", e: 'sad', a: [
      { t: "You talk to me fine. You just do it with your hands. Fixing things for people.", v: 2, r: "...Huh. Never thought about it like that. I fixed your boat for free three times. I guess that was me talking.", re: 'love' },
      { t: "A little. But you're getting better.", v: 1, r: "'Getting better.' Like a lap time. I'll take it.", re: 'neutral' },
      { t: "Juri was right.", v: -2, r: "Wow. Okay. Thanks, kid. Really.", re: 'angry' } ] },
    { q: "If you could drive anything in the world, what would it be?", e: 'happy', a: [
      { t: "Your hydrofoil. With you in the passenger seat telling me I'm doing it wrong.", v: 2, r: "Passenger seat. Me. In my own boat. ...You'd be doing it wrong. I'd love every second.", re: 'love' },
      { t: "One of the old Shinkansen trains.", v: 1, r: "Bullet train, huh? Those things went three hundred an hour on land. Respect.", re: 'happy' },
      { t: "Nothing. I don't like driving fast.", v: -2, r: "You... drive a water taxi. For a living. Okay.", re: 'surprised' } ] },
    { q: "Spearmint or peppermint? Choose carefully. This defines us.", e: 'neutral', a: [
      { t: "Spearmint. Because it's yours.", v: 2, r: "...Smooth. Too smooth. Who taught you that? ...Here. Have a piece. My last one.", re: 'blush' },
      { t: "Peppermint. It's stronger.", v: 1, r: "Stronger isn't better. Ask any engine. But it's an honest answer.", re: 'neutral' },
      { t: "I don't really like mint.", v: -2, r: "Then we have a problem, kid. I'm made of the stuff.", re: 'surprised' } ] },
    { q: "Be honest. If I kissed you with oil on my hands, would you mind?", e: 'blush', a: [
      { t: "I'd mind if you washed them first.", v: 2, r: "...You've got a mouth on you lately. I like it. Hold still.", re: 'love' },
      { t: "I'd mind the jacket. Not the kiss.", v: 1, r: "Jacket's replaceable. Heh. Good priorities.", re: 'blush' },
      { t: "A bit. Maybe use a rag first?", v: -2, r: "A rag. Right. Romantic. Forget it.", re: 'angry' } ] },
    { q: "What's your grandfather like? Mine taught me to hear an engine. What did yours teach you?", e: 'sad', a: [
      { t: "To keep promises even when nobody's checking.", v: 2, r: "...That's a good one. Better than engines, maybe. Don't tell Grandpa I said that. He'd haunt the garage.", re: 'happy' },
      { t: "How to fish. Badly.", v: 1, r: "Ha! Badly's still something. Badly's how everything starts.", re: 'happy' },
      { t: "Never really knew him.", v: -2, r: "...Sorry, kid. Didn't mean to dig.", re: 'sad' } ] },
    { q: "If the garage burned down tomorrow, what's the one thing you'd carry out?", e: 'neutral', a: [
      { t: "The sign. FUJIMURA OTORS. Missing M and all.", v: 2, r: "...You'd save the sign. The broken sign. Kid, you're going to make me cry in front of an impeller.", re: 'love' },
      { t: "The hydrofoil. It's worth the most.", v: 1, r: "Worth the most. Sure. You'd need help carrying it. Twelve people.", re: 'neutral' },
      { t: "You. Just you.", v: -2, r: "Cute line. Wrong question. I asked about the THING. Try again next fire.", re: 'angry' } ] },
    { q: "When I was racing, people called me reckless. Do you think I'm reckless?", e: 'neutral', a: [
      { t: "No. I think you're precise and you make it look reckless.", v: 2, r: "...That's exactly it. Nobody ever saw that. Precise. Huh. I'm keeping that.", re: 'happy' },
      { t: "A little. In a good way.", v: 1, r: "Reckless in a good way. That's going on my helmet.", re: 'happy' },
      { t: "Definitely. You scare me sometimes.", v: -2, r: "...Yeah. I scare me too, sometimes. Never mind.", re: 'sad' } ] },
    { q: "What's something you've never told anyone? I'll keep it in the toolbox. Locked.", e: 'blush', a: [
      { t: "That I come to the garage when I don't need repairs. Just to see you.", v: 2, r: "...I know. Kid. I KNOW. Your boat has never been this healthy. ...Keep coming anyway.", re: 'love' },
      { t: "I can't whistle.", v: 1, r: "You can't whistle?! That's tragic. I'll teach you. Lesson one: purse. No. Not like a fish.", re: 'happy' },
      { t: "I'd rather not say.", v: -2, r: "Fine. Toolbox stays empty.", re: 'neutral' } ] },
    { q: "Do I seem like someone who'd want to settle down? Be careful.", e: 'blush', a: [
      { t: "Not settle. Find a good harbour and still race on weekends.", v: 2, r: "...A harbour that lets me race. That's... yeah. That's exactly it. Where'd you find words like that, kid?", re: 'love' },
      { t: "Maybe someday. Not yet.", v: 1, r: "Not yet. Good. Neither do I. Probably.", re: 'neutral' },
      { t: "No. You're too wild for that.", v: -2, r: "Wild. Right. Everybody says that like it's a weather report.", re: 'sad' } ] }
  );

  // ------------------------------------------------------------------ MIZUHA
  G.mizuha.dates.questions.push(
    { q: "What time is it? No, do not look at a clock. Tell me by the water.", e: 'neutral', a: [
      { t: "The water's at the third step. So... just after seven?", v: 2, r: "Seven oh four. You were four minutes off. That is extraordinary for a beginner. I am a little jealous.", re: 'happy' },
      { t: "Evening. That's all I know.", v: 1, r: "Evening is a time. A large one. You are not wrong.", re: 'neutral' },
      { t: "I'll just check my watch.", v: -2, r: "...Of course. The watch.", re: 'sad' } ] },
    { q: "If the Minister approved of you, how would you know?", e: 'happy', a: [
      { t: "He'd stop biting my shoelaces and start biting yours instead.", v: 2, r: "...That is exactly how he shows affection. He bit my mother for nine years. You have been paying attention.", re: 'happy' },
      { t: "He'd let me feed him.", v: 1, r: "He would let anyone feed him. He has no dignity about fish.", re: 'neutral' },
      { t: "He's a bird. He doesn't approve of anything.", v: -2, r: "He disapproves. That is not the same as not caring.", re: 'angry' } ] },
    { q: "Do you think it is strange that I have never left the hill for more than a day?", e: 'sad', a: [
      { t: "Not strange. But I'd like to show you the rest of the city. Slowly.", v: 2, r: "...Slowly. Yes. One street at a time. I would like that more than I know how to say.", re: 'love' },
      { t: "A bit. But the hill is beautiful.", v: 1, r: "It is. Beauty is a very good jailer.", re: 'sad' },
      { t: "Very strange. Why don't you just leave?", v: -2, r: "Because the shrine would float away. Literally, I mean. Not as a figure of speech.", re: 'angry' } ] },
    { q: "If you were a tide, would you be a high one or a low one?", e: 'neutral', a: [
      { t: "Low. The kind that shows you what's been hidden.", v: 2, r: "...The kind that shows you what's been hidden. I will write that in the ledger. Beside today's date.", re: 'love' },
      { t: "High. The kind that carries boats.", v: 1, r: "A useful tide. Generous. I can see it.", re: 'happy' },
      { t: "I don't know. Medium?", v: -2, r: "There is no medium tide. There is only coming and going.", re: 'neutral' } ] },
    { q: "My mother said the bell under the crossing rings for anyone who is truly brave. Do you believe her?", e: 'sad', a: [
      { t: "I believe she believed it. That's enough to make it true for you.", v: 2, r: "...That is the kindest way anyone has ever doubted my mother. Thank you.", re: 'happy' },
      { t: "Maybe. Stranger things have happened here.", v: 1, r: "Yes. This city is mostly stranger things.", re: 'neutral' },
      { t: "It's just a story.", v: -2, r: "Everything is just a story, eventually.", re: 'sad' } ] },
    { q: "What would you like me to call you? 'Courier' feels like a rumour.", e: 'blush', a: [
      { t: "{name}. Just {name}. From you it sounds new.", v: 2, r: "{name}. ...Yes. It does sound new. I will need to practise. Possibly at night. Alone.", re: 'love' },
      { t: "Whatever you like.", v: 1, r: "Then I will call you 'the bottom step'. No. I will think of something.", re: 'happy' },
      { t: "Courier's fine.", v: -2, r: "...Very well. Courier.", re: 'sad' } ] },
    { q: "Taiyaki. Tail first, or head first? I warn you, this is a test.", e: 'neutral', a: [
      { t: "Tail first. Save the best part.", v: 2, r: "Correct. You may stay on the hill until sunset. Possibly beyond.", re: 'happy' },
      { t: "Head first. Get it over with.", v: 1, r: "Brutal. Efficient. I will forgive you. Slowly.", re: 'surprised' },
      { t: "Does it matter?", v: -2, r: "Everything matters. That is the first rule of keeping a shrine.", re: 'angry' } ] },
    { q: "When you leave the hill in the evening, do you look back?", e: 'blush', a: [
      { t: "Every time. You're always still at the top of the steps.", v: 2, r: "...I wait until you reach the canal. I did not think you saw. I will stop pretending to watch the tide.", re: 'love' },
      { t: "Sometimes. The lanterns are pretty.", v: 1, r: "The lanterns. Yes. I light them. ...For no particular reason.", re: 'blush' },
      { t: "No, I'm usually in a hurry.", v: -2, r: "I see. Everyone is.", re: 'sad' } ] },
    { q: "If I were not the keeper, who do you think I would be?", e: 'neutral', a: [
      { t: "The person who sits at the front of every ferry, just to watch the water.", v: 2, r: "...That is exactly who I would be. I would bring taiyaki. Two. One for the stranger beside me.", re: 'happy' },
      { t: "A scientist. Studying the tides.", v: 1, r: "I am a scientist. I simply have no laboratory and one heron.", re: 'neutral' },
      { t: "Someone more normal, I guess.", v: -2, r: "Normal. Yes. I suppose I would be.", re: 'sad' } ] },
    { q: "Do you know what I wrote in the ledger the first night we met?", e: 'blush', a: [
      { t: "The time I arrived. To the minute.", v: 2, r: "Nineteen fifty-two. And underneath, very small: 'Stayed.' I have never written that about anyone.", re: 'love' },
      { t: "That I was standing in the wrong place.", v: 1, r: "That too. The tide would have taken your shoes.", re: 'happy' },
      { t: "Nothing, probably.", v: -2, r: "I write everything. I wrote you. Never mind.", re: 'sad' } ] },
    { q: "If I held your hand on the way down the steps, would that be strange?", e: 'blush', a: [
      { t: "Only if you let go at the bottom.", v: 2, r: "...I had not planned to let go at the bottom. I had not planned anything. That is new.", re: 'love' },
      { t: "The steps are slippery. It's practical.", v: 1, r: "Practical. Yes. We will call it practical.", re: 'blush' },
      { t: "A little. We're not really like that.", v: -2, r: "No. Of course. We are not.", re: 'sad' } ] },
    { q: "When the water goes out at the Great Low Tide, where will you be standing?", e: 'neutral', a: [
      { t: "Wherever you are. The first stripe, if you'll let me.", v: 2, r: "...The first stripe. I have never stepped on it. My mother never did. We could do it together.", re: 'love' },
      { t: "Somewhere with a good view.", v: 1, r: "A good view of what? ...Never mind. I can guess.", re: 'happy' },
      { t: "Probably working. Deliveries.", v: -2, r: "Of course. Deliveries.", re: 'sad' } ] }
  );
})();
