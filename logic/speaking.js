/* IELTS — Speaking: real question sets for P1, P2 and P3. */
(function (IELTS) {
  const { chips, note, steps, check, reveal, qa } = IELTS.h;

  const P1_SRC = "https://ieltsliz.com/ielts-speaking-part-1-topics/";
  const SRC_LABEL = "ieltsliz.com";
  const P2_SRC = "https://ieltsliz.com/ielts-speaking-part-2-topics/";
  const P3_SRC = "https://ieltsliz.com/ielts-speaking-part-3-topics-2/";

  function src(label, url) {
    return `<p class="src">Source: <a href="${url}" target="_blank" rel="noopener">${label}</a></p>`;
  }

  function answers(list) {
    return `<div class="qa">${list.map(function (pair) {
      return qa(pair[0], pair[1]);
    }).join("")}</div>`;
  }

  function p1Page(head, lead, list, answered, rest) {
    return `
  <h2>${head}</h2>
  <p class="lead">${lead}</p>
  ${answers(answered)}
  <div class="subhead">Extra questions to practise aloud</div>
  ${check(rest)}
  ${src(SRC_LABEL, P1_SRC)}`;
  }

  function workStudy() {
    return p1Page("Work & study",
      "One of these two topics opens almost every test, so the first thirty seconds are predictable. Answer the question directly, then add a reason or a detail from your own week.",
      ["Work", "Study", "Career plans"],
      [
        ["Do you work, or are you a student?",
          "I'm a student. I'm in my second year of a degree in civil engineering, so most of my week is lectures and laboratory work. I also have a part-time job in a café at weekends, which pays for my books and my bus pass."],
        ["What do you study?",
          "Civil engineering, with a focus on water systems. This term I'm taking a module on drainage design, which sounds dull but is actually built around real case studies from the city, so you can see where the theory came from."],
        ["Why did you choose that subject?",
          "Partly because of a teacher at school. She took our class to a bridge under construction and explained how the load is carried through the cables, and I remember thinking it was the most useful thing I had ever been shown. My parents also liked the idea of a qualification that leads to a job."],
        ["What was your first day like?",
          "Slightly overwhelming, honestly. The campus is enormous and I spent twenty minutes looking for the right building. But the department had arranged a tour and a lunch, so by the afternoon I had met four people on my course and felt much better about it."],
        ["Do you prefer studying alone or with other people?",
          "With one other person, usually. Alone I get stuck on the same paragraph for an hour; with somebody else I have to explain my thinking, which exposes the gaps. A group of five, though, turns into a conversation about lunch within twenty minutes."],
        ["What do you find most difficult about your studies?",
          "The mathematics, without question. The ideas in my other modules are mostly verbal, so I can reason my way through them, but the maths either works or it doesn't, and there is no way to talk around it. I go to a tutorial every Friday because of that."],
        ["What would you like to do after you finish studying?",
          "I'd like to work for a water utility for a few years, preferably somewhere small enough that I see the whole system rather than one pipe. After that I might go back and do a master's, but I'd rather design something real first."],
        ["Is your subject popular in your country?",
          "Reasonably. Engineering generally is encouraged, and civil engineering has a steady reputation because the work is visible — roads, bridges, drainage. It isn't as fashionable as software, so the classes are smaller than they were ten years ago."],
        ["How much time do you spend studying each day?",
          "Between three and five hours, depending on the day. I do the reading in the morning when I'm alert, and leave problem sheets for the afternoon. In the two weeks before exams it doubles, which is not a schedule I would recommend."],
        ["Is there anything you would change about your course?",
          "I'd add more site visits. We spend a lot of time on drawings and calculations, and the two days we spent at a treatment plant taught me more than a month of lectures. The theory makes sense afterwards, but it is hard to care about a formula you have never seen used."]
      ],
      [
        "What is your job? / Where do you work?",
        "Why did you choose that job? / Is it a popular job in your country?",
        "Do you like your job? / Do you get on well with your colleagues?",
        "What responsibilities do you have at work?",
        "If you had the chance, would you change your job?",
        "Where do you study that? / Is it a popular subject in your country?",
        "What are the main aspects of your subject?",
        "Do you plan to get a job in the same field as your subject?"
      ]);
  }

  function homeHometown() {
    return p1Page("Home & hometown",
      "Home and hometown are the two fallback topics when you are not working or studying, and they appear constantly. Specific places and small changes make these answers sound real rather than prepared.",
      ["Home", "Hometown", "Neighbourhood"],
      [
        ["Do you live in a house or a flat?",
          "A flat, on the fourth floor of a building about fifteen minutes from the centre. It's small — one bedroom and a living room — but it has a balcony, which I use far more than I expected when I moved in."],
        ["Who do you live with?",
          "Two friends from university. We share the rent and the cooking, which works well because none of us is fussy about food. It does mean the kitchen is crowded in the evening, so I usually study in my room and eat later."],
        ["What is your favourite room?",
          "The living room, without question. It faces west, so it gets the last of the light, and there's a big table where we eat, work and argue about films. It's the only room all three of us end up in at the same time."],
        ["What is your hometown like?",
          "It's a market town of about eighty thousand people, an hour from the capital by train. There's an old square with a church and a weekly market, and a river that floods every few years. It's quiet, but almost everything you need is within walking distance."],
        ["Has your hometown changed much since you were a child?",
          "Quite a lot. The factory on the edge of town closed and the site became a shopping centre, and several of the old houses near the station were replaced by flats. The market is still there, though, and so is the baker who has had the same shop for forty years."],
        ["What is the oldest place in your hometown?",
          "The church in the square, which has a tower from the fourteenth century and a much newer roof after a fire in the eighteen hundreds. The market has been held beside it every Saturday for as long as anyone can remember, and the stalls still use the same iron rings."],
        ["Would you like to move to a different home?",
          "Eventually, yes — somewhere with a second bedroom and a lift, because my mother finds the stairs difficult when she visits. For now the flat is cheap and close to everything, and I would rather save the difference than pay for space I don't use."],
        ["What facilities are near your home?",
          "Almost everything within ten minutes: two supermarkets, a pharmacy, a library, and the bus that goes directly to the university. There is a small park behind the building, which is really just a lawn and four benches, but it fills up every evening."],
        ["Do you prefer a house or a flat?",
          "A flat, at this stage of my life. There is no garden to neglect and no roof to repair, and the building has a shared boiler that somebody else maintains. Ask me again in ten years and I suspect I will want a small garden."],
        ["How could your neighbourhood be improved?",
          "Better lighting on the side streets and a proper crossing outside the school. The pavements are also narrow, so anyone with a pushchair or a wheelchair ends up in the road. None of these are expensive, which is why it is frustrating that they have not been done."]
      ],
      [
        "Where is your home? / Where is your hometown?",
        "Are there many rooms in your home?",
        "How are the walls decorated?",
        "What would you change about your home?",
        "Do you plan to live there in the future?",
        "What facilities are there near your home?",
        "What is your neighbourhood like?",
        "Do you often visit your hometown? / Do you like your hometown?",
        "What is the oldest place in your hometown?",
        "How could your hometown be improved?",
        "Do you think your hometown is a good place to bring up children?"
      ]);
  }

  function freeTime() {
    return p1Page("Free time & food",
      "Hobbies, music, reading and food are the most common leisure topics. The examiner is listening for range, so avoid one-word answers and vague words such as 'nice' or 'good'.",
      ["Hobbies", "Music", "Reading", "Food"],
      [
        ["Do you have a hobby?",
          "I play badminton twice a week at a club near my office. It's cheap, it's indoors, and it's the only exercise I've managed to keep up for more than a year. I'm not especially good, but the people there are friendly and nobody takes it too seriously."],
        ["What equipment do you need for it?",
          "Not much: a racket, a pair of proper shoes and a shuttlecock. The club provides the nets and the court, so the whole thing costs less than a gym membership, which is a large part of why I stayed."],
        ["What's your favourite food?",
          "My mother's lentil curry, which I have never managed to reproduce. It's simple — lentils, onion, tomato and rather a lot of cumin — but hers tastes slightly different every time, and I've given up trying to work out why."],
        ["Do you have a healthy diet?",
          "Reasonably, though not perfectly. I cook most evenings and I eat plenty of vegetables and rice, but I drink too much coffee and I'm too fond of bread. I'd say it's balanced over a week rather than every single day."],
        ["What's your favourite type of music?",
          "Older soul and jazz, mostly, because that's what my father played in the car when I was small. I don't follow new releases at all, which makes me useless in a conversation about music, but I know what I like."],
        ["Do you play any musical instruments?",
          "Badly, and only the guitar. I learned four chords when I was sixteen and have been playing the same songs ever since. I enjoy it, but I would never describe myself as a musician."],
        ["Do you prefer paper books or e-books?",
          "Paper for anything I need to remember, and the e-reader for everything else. A screen is convenient on the bus, but I can recall where a sentence was on a printed page, and that seems to help me study."],
        ["Is cooking something you enjoy?",
          "I do, though I cook the same six meals. On Fridays a friend and I try something new, which usually works and occasionally does not. The worst attempt involved a jar of preserved lemons and a great deal of salt."],
        ["How often do you eat out?",
          "Once or twice a month, mostly when friends visit. There is a small restaurant near the market that does excellent soup for very little money, and that is usually where we end up. I prefer cooking at home during the week."],
        ["Would you like to learn a new hobby?",
          "I'd like to learn to swim properly. I can stay afloat, but my technique is terrible and I get tired quickly. There is a pool ten minutes away, so the only real obstacle is my own laziness."]
      ],
      [
        "What equipment do you need for your hobby?",
        "Do you think hobbies should be shared with other people?",
        "What hobbies are popular in your country?",
        "Have you always liked the same food? / Is there any food you dislike?",
        "What is a common meal in your country?",
        "What do you think of fast food?",
        "Can you sing? / If you could learn an instrument, what would it be?",
        "Do you often read? / What is your favourite kind of book?",
        "Do you have any e-books?"
      ]);
  }

  function everyday() {
    return p1Page("Everyday life",
      "Weather, transport, shopping and daily routine fill the third topic slot. These questions look easy, and that is the trap: they invite one-sentence answers, so add a comparison or a small story.",
      ["Weather", "Transport", "Shopping", "Daily routine"],
      [
        ["What's the weather like today?",
          "Grey and drizzly, with a wind that makes it feel colder than the thermometer says. It has been like this since Monday, which is normal for this time of year, though everybody has started saying they are ready for spring."],
        ["What is your favourite mode of transport?",
          "The train, if the journey is long enough to justify it. You can read or work instead of watching the road, and stations tend to be in the middle of cities rather than on the edge. For short trips, though, nothing beats walking."],
        ["Do you like shopping?",
          "Not really, unless it's for something I actually need. I do the food shopping once a week and buy most other things online, mainly because I dislike crowds. My sister is the opposite: she can spend an entire afternoon in one shop and come out with a scarf."],
        ["What is your daily routine?",
          "I get up at seven, have coffee and check the news, then cycle to classes for nine. The afternoon is for the library, and the evening is for cooking and badminton. It sounds orderly, but it falls apart most weekends."],
        ["How did you get here today?",
          "By bus, which took about twenty-five minutes. Normally I cycle, but it was raining when I left, and the bus stop is closer than the place where I keep my bike. It was actually quite pleasant — I read for most of the way."],
        ["What is the traffic like in your city?",
          "Awful between eight and nine, and again after five. The centre was built for far fewer cars, so one blocked junction backs up four streets. Outside those hours it is fine, which is why I cycle whenever I can."],
        ["Do you prefer hot or cold weather?",
          "Cold, as long as it is dry. You can add a coat, but you cannot take off your skin, and in a hot summer the office becomes unbearable by two in the afternoon. Snow is a different matter — the city stops entirely."],
        ["How often do you go shopping?",
          "Once a week for food, and almost never for anything else. I make a list on Sunday and go to the market rather than the supermarket, because the vegetables are better and it takes half the time. Clothes I buy perhaps twice a year."],
        ["What time do you usually go to bed?",
          "Around eleven, though I rarely sleep then. I read for half an hour, which usually becomes an hour, and then I wonder why I am tired at seven. On weekends the whole schedule shifts by two hours, which Monday punishes me for."],
        ["Has your daily routine changed in the last few years?",
          "Considerably. At university I worked late and got up late; now I start at eight and cook in the evening, so the day has a shape it never had before. I miss the freedom and I do not miss the chaos."]
      ],
      [
        "Do you ever use public transport? / Do you like the transport system in your country?",
        "What is the difference between taking a bus and taking a train?",
        "What's your favourite weather? / Does the weather ever affect the way you feel?",
        "Is the weather the same in all parts of your country?",
        "What's your favourite shop? / Do you prefer shopping alone or with others?",
        "Have you ever bought anything online?",
        "When do you usually get up in the morning?",
        "Do you usually have the same routine every day?",
        "Is your routine the same today as it was when you were a child?"
      ]);
  }

  /* ---------------- Part 2 ---------------- */

  function cuePage(head, lead, title, bullets, prepare, answer, followUp) {
    return `
  <h2>${head}</h2>
  <p class="lead">${lead}</p>

  <div class="cue">
    <p class="cue-title">${title}</p>
    <p class="cue-sub">You should say:</p>
    <ul>${bullets.map(function (b) { return `<li>${b}</li>`; }).join("")}</ul>
    <p class="cue-note">Preparation: 1 minute. Speaking time: 1–2 minutes. One or two rounding-off questions follow.</p>
  </div>

  <div class="subhead">How to use the minute</div>
  ${steps(prepare)}

  ${reveal("Sample answer",
    answer.map(function (p) { return `<p>${p}</p>`; }).join(""))}

  ${reveal("Rounding-off question and answer", followUp)}

  ${src(SRC_LABEL, P2_SRC)}`;
  }

  function cueBook() {
    return cuePage("A book",
      "An object card about something you have read. The easy mistake is to summarise the plot for ninety seconds; the marks are in your reaction to it.",
      "Describe a book you have recently read.",
      ["what kind of book it is", "what it is about", "what sort of people would enjoy it", "and explain why you liked it."],
      [
        "<strong>One word per bullet.</strong> Kind, subject, reader, reason — four words are enough to keep you moving.",
        "<strong>Choose a book you can describe in three sentences.</strong> If the plot is complicated, you will spend the talk explaining it.",
        "<strong>Plan the reason first.</strong> The last bullet is where the interesting language is, so leave yourself time and vocabulary for it."
      ],
      [
        "The book I'd like to talk about is a short history of the river that runs through my city. It's called The Water Line, and it was written by a journalist who grew up about ten kilometres upstream.",
        "It's a popular history book rather than an academic one. Each chapter follows a different stretch of the river: the old port, the factories built along the banks in the nineteenth century, the floods in the 1950s, and the clean-up that started about twenty years ago. There are photographs on almost every other page, which makes it easy to read in short bursts on the bus.",
        "I'd recommend it to anyone who lives here, because once you have read it you cannot walk through the centre without noticing what used to be there. Visitors enjoy it too, but it probably means more if you know the streets. It isn't detailed enough for a history student, though, and it doesn't pretend to be.",
        "What I liked most was the author's method. He walked the entire length of the river, from the source to the sea, and interviewed the people who worked on it. The chapter on the floods is built almost entirely from residents' accounts, and that is why it stayed with me long after I finished it."
      ],
      `<p><strong>Examiner:</strong> Would you like to read another book by the same author?</p>
       <p><strong>Answer:</strong> I would, yes. He has written one about the railway network, which sounds like exactly the same approach applied to something else I use every day. I've been saving it for the summer.</p>`);
  }

  function cuePerson() {
    return cuePage("A kind person",
      "A person card. Describe behaviour, not adjectives: one specific thing the person did is worth more than five words like 'generous' or 'caring'.",
      "Describe a person you know who is kind.",
      ["who it is", "how you know this person", "what sort of person he or she is", "and explain why you think they are kind."],
      [
        "<strong>Pick someone ordinary.</strong> A relative or a neighbour is easier to describe concretely than a famous figure.",
        "<strong>Prepare one scene.</strong> A single occasion when they helped somebody gives you past tenses and detail.",
        "<strong>Keep the adjectives for the end.</strong> Describe first, evaluate second — that is the natural order of a good answer."
      ],
      [
        "The person I'd like to talk about is my aunt's neighbour, a woman called Mariam. I've known her for about six years, ever since I started helping at the community centre where she volunteers.",
        "She's in her sixties and retired from nursing. She's calm and rather quiet, but extremely practical: if something needs doing, she does it before the rest of us have finished discussing it. She also remembers everything — birthdays, illnesses, which child is sitting exams — and she rings people afterwards to ask how it went.",
        "The reason I think she's kind isn't anything dramatic. When my grandmother was ill, Mariam came every morning for three weeks to help her wash and dress, and she refused to accept any money for it. She also runs a small food collection at the centre, and she does it in a way that means nobody has to feel embarrassed about taking anything.",
        "I admire that kind of kindness because it is unglamorous and repeated. She never mentions it, and I'm fairly sure she would be annoyed to hear me describing it now."
      ],
      `<p><strong>Examiner:</strong> Do you think kind people are born that way?</p>
       <p><strong>Answer:</strong> I suspect it's a mixture. Some people do seem naturally patient, but Mariam talks about her training as a nurse as the thing that taught her how to help without making a fuss, so I'd say it can be learned as well.</p>`);
  }

  function cuePlace() {
    return cuePage("A peaceful place",
      "A place card. Location language and sensory detail do most of the work here; keep the description moving rather than listing everything in the picture.",
      "Describe a place that you find peaceful.",
      ["where it is", "when you first went there", "what you do there", "and why you like it."],
      [
        "<strong>Fix the location in one sentence.</strong> Then you can spend the rest of the talk on what happens there.",
        "<strong>Choose a place you visit often.</strong> Routine is easier to describe than a single holiday.",
        "<strong>Have one sound and one smell ready.</strong> Concrete senses stop a description from becoming a list of buildings."
      ],
      [
        "The place I find peaceful is a small botanical garden on the edge of the city, behind the university. I first went there about four years ago, in my first term, when I needed somewhere quiet to read before an exam.",
        "It isn't large — perhaps the size of two football pitches — and it's laid out as a series of small gardens: a fern house, a rose garden, a pond with a wooden bridge, and a greenhouse that stays warm even in January. There are benches under the trees, and a wall high enough to shut out the traffic.",
        "I usually go on weekday mornings, when there are perhaps five other people there. I take a book and a flask of tea, read for an hour or so, then walk once around the pond before going back to work. Sometimes a friend comes with me, but I prefer it alone, because the whole point is not talking.",
        "I like it because the noise of the city disappears within a few metres of the gate. It's also cheap — the entrance is a small donation — so it doesn't feel like an outing that has to be justified. When I'm stressed, that hour genuinely resets me."
      ],
      `<p><strong>Examiner:</strong> Would you take a visitor there?</p>
       <p><strong>Answer:</strong> I would, but in the morning rather than the afternoon. By four o'clock it fills up with students revising, and the quiet is really the whole reason for going.</p>`);
  }

  function cueJourney() {
    return cuePage("A journey",
      "An event card with a built-in narrative: something went wrong. Tell it in order, and keep the last bullet — what you would do differently — for a reflective ending.",
      "Describe a journey that didn't go as planned.",
      ["where you were going", "how you were travelling", "who you were with", "what went wrong", "and explain what you would do differently."],
      [
        "<strong>Set the plan first.</strong> Say what should have happened, so the problem has something to contrast with.",
        "<strong>Use time markers.</strong> First, by the time we reached…, and then — this is what makes a story easy to follow.",
        "<strong>Save one detail for the ending.</strong> A funny or ridiculous moment lands better than a summary of feelings."
      ],
      [
        "The journey I'd like to talk about was a train I took two winters ago, from my city to my cousin's wedding about four hundred kilometres north. I was travelling with my younger brother, and we had allowed five hours, which should have been plenty.",
        "Everything went wrong at once. Snow had brought down a power line, so the train stopped for ninety minutes in the middle of nowhere and was then cancelled altogether. We were moved onto a replacement bus, which took a different route and stopped at every village along the way. Then the bus broke down as well.",
        "We eventually arrived six hours late, having missed the ceremony and most of the meal. My cousin, to be fair, found the whole thing funny, and we spent the evening explaining our journey to relatives we barely knew. My brother took photographs of every delay, which he still shows at family dinners.",
        "Looking back, I would do two things differently. I'd travel the day before rather than on the day, and I'd keep some food and a charged phone in my bag. I still prefer the train to flying, but I no longer trust a tight timetable in winter."
      ],
      `<p><strong>Examiner:</strong> Do you usually plan your journeys carefully?</p>
       <p><strong>Answer:</strong> I plan the route carefully and the timing loosely, which is probably why that day was such a shock. Since then I've started leaving a margin of an hour or two whenever something important depends on arriving.</p>`);
  }

  /* ---------------- Part 3 ---------------- */

  function p3Page(head, lead, answered, extra) {
    return `
  <h2>${head}</h2>
  <p class="lead">${lead}</p>
  ${answers(answered)}
  ${extra ? `<div class="subhead">Also asked on this topic</div>${check(extra)}` : ""}
  ${src(SRC_LABEL, P3_SRC)}`;
  }

  function p3Education() {
    return p3Page("Education",
      "Part 3 questions on education follow almost any Part 2 card about a book, a teacher, a school or a skill. Answer the question first, then explain the mechanism, then give an example.",
      [
        ["What makes a good student?",
          "Curiosity, mainly, and the habit of asking when something is unclear. A good student also does the boring work — reading the set text, practising the problems — because most learning is repetition. Intelligence helps, but I've seen hard-working students overtake clever ones who stopped paying attention in the second term."],
        ["What role should the teacher have in the classroom?",
          "A guide rather than a broadcaster. The teacher should set the problem, explain the method, and then let students struggle a little before rescuing them. The lessons I remember are the ones where the teacher asked questions instead of reading from a slide for an hour."],
        ["Do you think computers will one day replace teachers in the classroom?",
          "For information, largely yes; for teaching, no. A program can mark a grammar exercise and adapt to mistakes, but it cannot notice that a student is embarrassed, or that the class has lost interest, or that the same explanation needs a different example. The social side of a classroom isn't a technical problem."],
        ["How has teaching changed in your country in the last few decades?",
          "Enormously, at least at university level. When my parents studied, everything came from a lecture and a printed handout; now most courses have recorded lectures, online reading lists and assessment spread across the term. The room itself has changed less than people claim — most of my classes are still twenty chairs and a board."],
        ["What is the difference between the way children learn and the way adults learn?",
          "Children accept the structure they are given and learn largely by imitation and repetition. Adults arrive with experience and opinions, so they learn better when a new idea connects to something they already do at work. Adults are also less willing to look foolish, which is why one bad experience at school can hold somebody back for years."],
        ["Should university education be free for everyone?",
          "Free at the point of use, but not free to provide — somebody pays through tax. I support that, because a graduate earns more and pays more tax over a lifetime. What I would not do is make it free and then cap the number of places, which simply rations it by background."],
        ["Are exams or coursework a better way to assess students?",
          "A mixture, because they measure different things. Exams test whether you can think under pressure with no help, which is a real skill. Coursework tests sustained work and research, but it is easy to buy or to share, so it needs to be small and specific."],
        ["Do teachers in your country receive enough respect?",
          "In principle yes, in practice less than they did. Parents still say teaching is a noble job, but the salary and the paperwork tell a different story, and fewer strong graduates choose it. Respect that does not appear in working conditions is mostly sentiment."],
        ["Should children learn a foreign language at primary school?",
          "Yes, mainly for the ear rather than the grammar. Young children imitate sounds far better than teenagers, so starting early gives them a pronunciation advantage that is very hard to recover later. Vocabulary and grammar can wait; the sounds should not."],
        ["How can schools prepare students better for work?",
          "By making them work in teams on something open-ended, and by letting them fail safely. Most jobs require explaining an idea to somebody who disagrees, and almost no school subject practises that. A short placement helps too, even an unpaid week in a local office."]
      ],
      ["How can a teacher make lessons for children more interesting?", "Do you think all children should study the same subjects?"]);
  }

  function p3Work() {
    return p3Page("Work",
      "Work questions appear after cards about a job, a colleague or a skill. They invite comparison — past and present, men and women, rich and poor countries — so use it.",
      [
        ["Do you think job satisfaction is more important than salary when choosing a job?",
          "It depends on the stage of life. Somebody with a mortgage and children may reasonably choose the better-paid job, even if it is dull. Over a career, though, satisfaction matters more, because a job you resent is expensive in other ways: you take it home, you stop learning, and you leave anyway."],
        ["What skills do you think are needed to get a good job these days?",
          "A specific qualification still opens the door, but after that employers seem to look for communication and the ability to learn quickly. Almost every job now involves software that will be replaced within five years, so willingness to be retrained is worth more than any single technical skill."],
        ["How has technology changed the way we work?",
          "It has blurred the boundary between work and home. People answer messages at ten in the evening, and because they can work anywhere they are expected to be available everywhere. On the other hand, technology removed a great deal of tedious work — filing, copying, posting documents — and made collaboration across countries routine."],
        ["What jobs do you think are most valuable to society?",
          "The ones we would notice immediately if they stopped: nurses, teachers, refuse collectors, water engineers, farmers. They are rarely the best paid, which is an odd feature of how work is valued. I would add the people who care for children and elderly relatives, much of which is still unpaid."],
        ["At what age should people be allowed to retire?",
          "I wouldn't fix a single age. Somebody who has done thirty years of physical work is often worn out by sixty, while a teacher or a researcher may be at their best then. A flexible system, where the pension age rises with life expectancy but early retirement is possible for demanding jobs, seems fairer than one number for everybody."],
        ["Is it better to work for a large company or a small one?",
          "A small company early, a large one later, if you can choose. In a small firm you see how everything fits together and you get responsibility quickly. A large firm offers training, security and the experience of doing things at scale, which is hard to learn anywhere else."],
        ["Should employers allow people to work from home?",
          "Where the job allows it, yes, but not every day for everybody. Home suits concentrated work and saves a commute; the office suits training, argument and the accidental conversations where problems get solved. Two or three days of each is usually the compromise that holds."],
        ["Why do some people change careers in middle age?",
          "Often because the first career was chosen at eighteen by somebody else — a parent, a school, an exam result. By forty they know what they actually like and have enough savings to act on it. Boredom matters too; a job that was interesting for ten years can stop being interesting."],
        ["Should salaries be made public?",
          "Within an organisation, yes, or at least the bands. Secrecy protects the employer, not the employee, and it is how pay gaps survive for decades. Publishing individual salaries would be intrusive, but publishing the range for each grade would remove most of the unfairness."],
        ["What makes a good manager?",
          "Somebody who explains why a task matters, then leaves you alone to do it. Good managers are predictable: you know what they will consider a good job. The bad ones are either absent when you need a decision or present when you don't."]
      ],
      ["Do you think women should be able to do all the same jobs as men?", "What is the difference between white-collar and blue-collar jobs?"]);
  }

  function p3Environment() {
    return p3Page("Environment and transport",
      "Environmental questions often follow a Part 2 card about a place, a journey or a city. Keep the answers concrete: name a problem, say who causes it, and say who could act.",
      [
        ["What are the biggest environmental problems in your country?",
          "Air pollution in the cities and water scarcity in the south. Both are consequences of growth that was not planned for: too many cars on roads built for a smaller population, and farms and hotels drawing more water than the rivers can supply. Plastic waste in the rivers is the third problem, and the most visible."],
        ["What should individuals be doing to protect the natural environment?",
          "The obvious things: use public transport, waste less food, repair rather than replace. But individual action is limited when the infrastructure makes the green choice the difficult one. I'd say the most useful thing an individual can do is also political — support the changes that make the better option cheaper and easier."],
        ["How could the government help prevent pollution?",
          "By making the cost visible. A congestion charge, a levy on packaging, stricter limits on what factories may release, and proper funding for buses so that driving isn't the only practical option. Regulation works best when it is predictable, because then companies can plan and invest instead of lobbying against it."],
        ["How do most people travel around cities in your country?",
          "By car, in most cities, though the pattern is changing. In the capital the metro carries several million journeys a day and is faster than driving, so car ownership there is actually falling. In smaller cities, where buses are infrequent and cycling feels unsafe, the car is still the default."],
        ["How could public transport be improved?",
          "Frequency before anything else. A bus every ten minutes that people trust is more useful than a new tram line that arrives every half hour. After that: simple fares, shelters, real-time information, and priority lanes so that buses don't sit in the same traffic as cars. Safety in the evening matters too, especially for women."],
        ["Should cities ban cars from their centres?",
          "Not ban, exactly — remove the through traffic and the parking, and keep access for deliveries, residents and disabled drivers. A total ban sounds decisive but usually just moves the problem to the next street. The cities that succeed change the whole area at once, so there is no rat-run to escape into."],
        ["Is recycling the best way to deal with waste?",
          "It is the third-best. Not producing the waste is first, reusing the object is second, and recycling comes after both. Recycling is popular because it requires no change in behaviour, which is also why it is oversold: a great deal of what goes into the bin is never actually recycled."],
        ["How can individuals reduce their plastic use?",
          "The reliable changes are boring: a refillable bottle, a bag that lives by the door, and buying loose vegetables instead of wrapped ones. Beyond that, individual effort hits a wall, because the packaging is chosen by the shop. That is why deposit schemes work better than persuasion."],
        ["Do richer countries have a duty to help poorer ones?",
          "Yes, and partly because they caused more of the problem. The countries that industrialised first have used most of the carbon budget, so asking newer economies to grow without it is unfair unless the technology and the money are shared. Duty and self-interest point the same way here."],
        ["Will renewable energy replace fossil fuels completely?",
          "For electricity, probably within a few decades; for everything, not soon. Steel, cement, shipping and aviation are much harder to electrify, and they may need hydrogen or carbon capture. The honest answer is that most of the grid will be renewable long before the last fossil fuel is gone."]
      ],
      ["Do you think people should walk more rather than use cars?", "Do you think all transport will one day run on green energy?"]);
  }

  /* ---------------- More Part 1 ---------------- */

  function technology() {
    return p1Page("Technology & phones",
      "Technology questions have become standard in Part 1. Avoid opinions about 'the modern world'; describe what you actually do with a device and what it has replaced.",
      ["Phones", "Internet", "Photography"],
      [
        ["How often do you use your phone?",
          "Far too often, probably. I use it for messages and maps during the day, and in the evening I read the news on it, which always takes longer than I intend. I've tried leaving it in another room while I work, and it does help, though I usually give up after a few days."],
        ["What do you use the internet for most?",
          "Work and study, mainly: email, a shared folder for my course, and video calls with people I can't meet in person. Outside that, I use it for recipes and for buying train tickets. I'm barely on social media, so my use is fairly dull."],
        ["Do you take many photographs?",
          "More than I used to, because the phone is always in my pocket. I photograph buildings and street signs mostly, things whose names I want to remember. I rarely look at them again, which is the slightly pointless part of it."],
        ["Is there an app you could not live without?",
          "A maps app, without question. I have no sense of direction, and I moved to a city with a river through the middle of it, so I still get confused about which side I'm on. Before smartphones I carried a printed map folded in my bag."],
        ["Do you think you spend too much time online?",
          "Probably, though less than people assume. My work is online, so the hours add up without feeling like leisure. What I have noticed is that the last hour before bed is the worst: I mean to read for ten minutes and it turns into forty."],
        ["Do you use your phone mainly for work or for pleasure?",
          "Mostly for practical things: messages, maps, a banking app and the calendar. Pleasure is a smaller share than people expect, though I would not want anyone to check how long I spend reading football news."],
        ["What do you usually do online in the evening?",
          "I read two or three newspapers, watch something for half an hour, and then remember I have emails. It is not adventurous use. I try to leave the phone in the kitchen after ten, which works about half the time."],
        ["Could you live without your phone for a week?",
          "I could, but the week would be inefficient rather than peaceful. Tickets, maps and messages with work all assume a phone now. I'd manage with a printed timetable and a lot of asking strangers, which might be good for me."],
        ["Have you ever deleted an app because you used it too much?",
          "Twice, both times a short-video app. The first time I lasted a month and reinstalled it during a train strike. The second time I removed the account entirely, and I genuinely do not miss it."],
        ["How do you keep in touch with friends and family?",
          "A family group chat that is busy every day, and phone calls for anything important. With friends I send messages and meet when we can, which in practice means a badminton court on Tuesdays and a long dinner once a month."]
      ],
      [
        "What kind of phone do you use? / When did you get it?",
        "Do you prefer texting or calling?",
        "How much time do you spend online every day?",
        "What websites do you often visit?",
        "Do you use the internet to study?",
        "Have you ever bought something online? Was it a good experience?",
        "Do you think people rely too much on technology?"
      ]);
  }

  function travel() {
    return p1Page("Travel & holidays",
      "Travel questions reward one clear trip rather than a general love of travelling. Name a place, say when you went and what you did there.",
      ["Holidays", "Transport", "Places"],
      [
        ["Do you like travelling?",
          "I do, though I travel less than I would like. Most of my trips are short: a long weekend by train to a town I have not seen, rather than two weeks on a beach. I like the part where you arrive somewhere and have to work out how it functions."],
        ["What was your last holiday like?",
          "Four days in the mountains in early spring. We stayed in a guesthouse with eight rooms, walked every morning and spent the afternoons reading because it rained. It was not adventurous, but I came back genuinely rested, which is rare for me."],
        ["Do you prefer travelling alone or with other people?",
          "With one other person, ideally. Alone I get indecisive about where to eat, and in a large group everything takes twice as long. Two people can change plans in a minute without a meeting."],
        ["What do you always take with you when you travel?",
          "A small bag with a charger, a book and a refillable bottle. I used to over-pack badly and then spend the trip in the same two shirts anyway, so now I take half of what I think I need."],
        ["Would you like to live in another country?",
          "For a year or two, yes. I would want to work there rather than study, because work is where you find out how a place really operates. Whether I would stay longer I genuinely don't know, and I suspect the answer would depend on the weather."],
        ["Do you prefer to travel by train or by plane?",
          "Train, if the journey is under six hours. Airports take an hour at each end and reduce the journey to a queue, whereas a train puts you in the middle of the country you are crossing. For anything longer, I'll take the plane and complain about it."],
        ["What is the most interesting place you have visited?",
          "A town in the mountains that had been a mining centre and was half empty. The old machinery was still standing beside the river, and a retired miner showed us where the shafts had been. It was interesting precisely because nobody had designed it for visitors."],
        ["Do you take many photographs when you travel?",
          "Fewer than I used to. I take three or four of a place and then put the phone away, because I realised I was watching trips through a screen. My favourite photographs are the accidental ones of streets and doorways."],
        ["Do you prefer to plan a trip in detail or decide as you go?",
          "I plan the travel and the first night, then leave the rest open. Booking everything in advance turns a holiday into a schedule, but arriving with no bed is not adventurous, it is just foolish."],
        ["What do you dislike about travelling?",
          "The waiting, and the feeling that you are being processed. Security queues, boarding groups, announcements — none of it has anything to do with the place you are going. I also dislike packing, which I always do at the last minute."]
      ],
      [
        "Where did you go for your last holiday?",
        "Who did you go with?",
        "What do you usually do on holiday?",
        "Do you prefer the beach or the mountains?",
        "Is tourism important in your country?",
        "What is the best way to travel around your country?",
        "Do you prefer to plan a trip in detail or decide as you go?"
      ]);
  }

  function people() {
    return p1Page("Friends & family",
      "These questions are simple on the surface. The marks come from describing a specific person doing something rather than listing their qualities.",
      ["Friends", "Family", "Neighbours"],
      [
        ["Do you have a large family?",
          "Medium-sized, I would say: two brothers, four cousins close in age, and a grandmother who is the centre of everything. Family occasions are loud and involve too much food, and I would not change them."],
        ["How often do you see your friends?",
          "Two or three of them every week, the rest perhaps once a month. We meet to play badminton or to cook at somebody's flat, which is cheaper than going out and lasts longer. The group has shrunk since university, but the friendships are better."],
        ["What do you usually do with your friends?",
          "Eat and talk, mostly. We cook something ambitious on a Friday, argue about the recipe, and then spend the evening on the same three topics: work, football and where we should go next summer. Nothing is ever decided."],
        ["Who are you closest to in your family?",
          "My older brother. He is four years ahead of me and has already made most of the mistakes I am about to make, so his advice is unusually practical. We talk on the phone every Sunday, mostly about nothing."],
        ["Do you know your neighbours?",
          "Two of them, well enough to stop and talk in the corridor. The woman opposite waters our plants when we are away, and we take in parcels for the family downstairs. It is a small building, so it would be odd not to know them."],
        ["Do you have a best friend?",
          "Yes, someone I met in the first week of university. We share almost no interests — he is a historian and I am an engineer — but we talk every few days, and he is the person I ring when something has gone badly wrong."],
        ["How often do you talk to your family?",
          "Every Sunday, without fail, and in a group chat most days. My mother treats the Sunday call as an appointment, so it is the one part of my week that is genuinely fixed. We usually talk for an hour about very little."],
        ["What do you and your friends have in common?",
          "Mostly a sense of humour and a willingness to cook for each other. We disagree about politics and sport, which is useful, because a group where everybody agrees becomes boring within a month."],
        ["Do you prefer small groups or large groups?",
          "Small, definitely. In a group of four everybody gets to speak; in a group of fifteen the conversation splits and I end up with the same two people anyway. Large parties are fine for an hour and then I want a kitchen and a chair."],
        ["Has social media changed your friendships?",
          "It has made them easier to maintain and shallower to experience. I know what thirty people did at the weekend, but I speak properly to perhaps five of them. The people I actually rely on are the ones I call, not the ones I like."]
      ],
      [
        "Do you have many friends or just a few close ones?",
        "How did you meet your best friend?",
        "What qualities do you look for in a friend?",
        "Do you prefer to spend time with friends or with family?",
        "Who does the housework in your home?",
        "Do you spend enough time with your family?",
        "Are neighbours important in your country?"
      ]);
  }

  function childhood() {
    return p1Page("Childhood & school days",
      "Questions about the past need past tenses, and they are easy to answer badly with 'it was good'. Pick one memory and let it carry the answer.",
      ["Childhood", "School", "Memories"],
      [
        ["What did you enjoy doing as a child?",
          "Building things outdoors, mostly: dams in the stream behind our house, and a tree house that never got further than a platform. My father gave me his old tools, which was probably unwise, and I still have the hammer."],
        ["Do you remember your first day at school?",
          "Not the first day, but the first week. I remember the smell of the paint and a boy crying by the door, and being surprised that my mother left. I also remember being given a red pencil, which felt like an enormous responsibility."],
        ["Was there a teacher you particularly liked?",
          "My geography teacher, who taught us about rivers by walking us to one. She had a way of asking a question and then waiting, which most teachers do not, and it made you think before answering. I can still draw a meander because of her."],
        ["Did you prefer school or the holidays?",
          "The holidays, obviously, though not for the reason you might expect. I liked the long unstructured afternoons, and I was bored by the second week every time. School was better for seeing people, so by September I was ready."],
        ["Is childhood different today from when you were young?",
          "In some ways, considerably. Children now have phones and organised activities every afternoon, and they seem to spend far less time unsupervised outdoors. On the other hand, they can learn almost anything online, which I would have loved."],
        ["What was your favourite game as a child?",
          "A version of hide-and-seek that involved the whole street and lasted until the light went. The rules were complicated and changed daily, which was half the fun. I doubt any of us could explain them now."],
        ["Did you have a favourite toy?",
          "A wooden train that my grandfather made. It was not beautiful — the wheels were slightly different sizes — but it survived two younger brothers, which is more than anything plastic managed. I think my mother still has it in a box."],
        ["Who looked after you when you were small?",
          "My mother mostly, with my grandmother for two days a week. My father worked shifts, so he was there in the mornings instead of the evenings. That arrangement made our house unusually quiet at six in the morning."],
        ["Do you still keep in touch with friends from school?",
          "Two of them, regularly. We meet for dinner when I go home, and the conversation resumes exactly where it stopped, which is the test of an old friendship. The rest I follow online and would not recognise in the street."],
        ["What did you want to be when you grew up?",
          "A train driver, then a vet, then an architect. The architect phase lasted longest, which is probably why I ended up in engineering. I still look at buildings in a slightly obsessive way."]
      ],
      [
        "Where did you grow up?",
        "What games did you play?",
        "Did you have a favourite toy?",
        "Who looked after you when you were small?",
        "What was your favourite subject at school?",
        "Did you walk to school or go by bus?",
        "Do you still keep in touch with friends from school?"
      ]);
  }

  /* ---------------- More Part 2 ---------------- */

  function cueSkill() {
    return cuePage("A skill",
      "A skill card. Describe the learning, not just the skill: the first attempt, the difficulty and the moment it worked are what make this answer flow.",
      "Describe a practical skill you learned.",
      ["what the skill is", "how you learned it", "how long it took you", "and explain why it was useful to learn."],
      [
        "<strong>Choose something small and concrete.</strong> Driving, cooking a particular dish or repairing a bicycle is easier to describe than 'communication'.",
        "<strong>Mark the stages.</strong> First, then, after a few weeks — this gives the talk a shape without notes.",
        "<strong>Keep one failure.</strong> The attempt that went wrong is the most interesting sentence in the answer."
      ],
      [
        "The skill I'd like to talk about is changing a bicycle tyre, which sounds trivial but took me an embarrassingly long time to learn properly.",
        "I learned it from a friend who works in a bike shop, over three Sunday afternoons. The first session he did it while I watched, the second I did it while he watched, and the third I did it alone in the rain at the side of a road, which is the only way you really learn. Each session was about an hour, so the whole thing was perhaps four hours including the arguing.",
        "The difficult part was not the levers but the pump. I kept pinching the inner tube when I put the tyre back on, so I'd pump it up and hear the air escaping again. My friend's advice was to put a tiny bit of air in first, and that solved it.",
        "It has been useful in a very direct way: I've fixed punctures at least a dozen times since, including twice for strangers, and I no longer dread the sound of a flat tyre. But the larger benefit was the feeling that a machine I use every day is something I can open and understand, rather than a black box that has to be taken to a shop."
      ],
      `<p><strong>Examiner:</strong> Are practical skills still important in a world of machines?</p>
       <p><strong>Answer:</strong> I think they are, though for different reasons than before. Most of us will never need to repair a tyre to earn a living, but knowing how something works makes you less helpless when it fails, and it makes you a better judge of what a repair should cost.</p>`);
  }

  function cueTech() {
    return cuePage("Technology",
      "A technology card. Avoid a list of features. Say what you use it for, how that changed your week, and one thing you dislike about it.",
      "Describe a piece of technology you find useful.",
      ["what it is", "how long you have had it", "how you use it", "and explain why you find it useful."],
      [
        "<strong>Pick something ordinary.</strong> A laptop, a rice cooker or a bike light gives you more to say than the newest phone.",
        "<strong>Prepare one before-and-after.</strong> How did you do this task before you had it?",
        "<strong>Include a drawback.</strong> The last bullet invites evaluation, and balance sounds more thoughtful than praise."
      ],
      [
        "The piece of technology I'd like to talk about is a small e-reader, which I've had for about three years now. It was a birthday present from my sister, who was tired of me filling her spare room with books.",
        "I use it almost every day, mostly on the bus and in the twenty minutes before I sleep. It holds a few hundred books, it works in sunlight, and the battery lasts a month, so I charge it roughly as often as I cut my nails. I also use it for PDFs of lecture notes, which is less comfortable but saves printing.",
        "Before I had it, I read maybe one book a month, mostly because I never remembered to carry one. Now I read two or three, simply because the book is already in my bag and I can start a new one the moment I finish. That is a small change with a large effect over a year.",
        "What I dislike is that I remember less of what I read on a screen. With a paper book I can recall roughly where a passage was on the page, and that physical memory seems to help. So I still buy paper copies of anything I need to study, and use the e-reader for everything else."
      ],
      `<p><strong>Examiner:</strong> Do you think printed books will disappear?</p>
       <p><strong>Answer:</strong> Not entirely. Screens are better for volume and convenience, but print is better for anything you need to remember, and there is still a market for books as objects. I'd expect print to become smaller and more expensive rather than to vanish.</p>`);
  }

  function cueMeal() {
    return cuePage("A meal",
      "A food card that is really a memory card. The food is the setting; the people and the reason the meal mattered are the answer.",
      "Describe a meal that you remember well.",
      ["what the meal was", "where you ate it", "who you were with", "and explain why you remember it."],
      [
        "<strong>Fix the occasion.</strong> A birthday, a first night in a new city, the end of an exam — a reason makes the details cohere.",
        "<strong>Use three senses.</strong> One smell, one sound, one taste is usually enough to make the description vivid.",
        "<strong>Keep the ending for the meaning.</strong> Why it stayed with you belongs in the final twenty seconds."
      ],
      [
        "The meal I remember best was a very simple one: grilled fish, bread and tomatoes, eaten at a plastic table on a pavement in a small coastal town about five years ago.",
        "I was travelling with two friends after our final exams, and we had spent the day on a bus that broke down twice. We arrived after dark, found the only place still open, and ordered whatever the owner recommended because the menu was handwritten and we could not read it. He brought a whole fish, a bowl of tomatoes, a loaf and a bottle of something cold and local.",
        "I remember the smell of charcoal and the sound of the sea about fifty metres away, and the fact that nobody spoke for the first few minutes. We were exhausted, sunburnt and slightly ridiculous, and it was the best thing any of us had eaten in weeks. The whole meal cost less than a sandwich in my city.",
        "I remember it because of the contrast, I think. We had expected nothing and the evening turned out to be the high point of the trip. I have eaten in far better restaurants since, but I couldn't tell you what I ordered; I can still describe that table."
      ],
      `<p><strong>Examiner:</strong> Do people in your country eat out often?</p>
       <p><strong>Answer:</strong> More than they used to, especially younger people in cities, but home cooking is still the norm for everyday meals. Eating out tends to be for occasions, or for the weekends, rather than a daily habit.</p>`);
  }

  function cueCity() {
    return cuePage("A city",
      "A place card in the future conditional, which gives you modal verbs and hypothetical language. Use them deliberately.",
      "Describe a city you would like to live in for a while.",
      ["which city it is", "how you know about it", "what you would do there", "and explain why you would like to live there."],
      [
        "<strong>Choose a city you can picture.</strong> A place you have visited, or know through somebody who lives there, is easier to describe than a photograph.",
        "<strong>Separate the visit from the life.</strong> Say what a resident's ordinary Tuesday would look like.",
        "<strong>Name one difficulty.</strong> Rent, language or weather — a realistic answer sounds more fluent than an advertisement."
      ],
      [
        "The city I'd like to live in for a year or two is Lisbon, in Portugal. I've never been, but two people I studied with moved there, and between their descriptions and the photographs they send, I have a fairly clear picture of it.",
        "I know it mostly second-hand: a city built on hills above a river, with trams that are older than my grandparents, and a habit of eating late outdoors. My friends live in a flat in an ordinary neighbourhood rather than the centre, and they talk about the bakery downstairs more than anything else.",
        "If I lived there I would want to work, not just travel — perhaps remotely for my current employer, at least at first. I'd learn Portuguese properly rather than relying on English, because my friends say that the difference in how people treat you is immediate. And I'd want a routine: the same café, the same walk, the same market on Saturday.",
        "The reason is partly practical and partly not. The climate and the cost of living are attractive compared with my city, and the scale is human — you can cross the centre on foot. But mainly I want the experience of being a beginner in an ordinary life rather than a tourist in an extraordinary one. The difficulty, I'm told, is that wages are low and rents have risen sharply, which is exactly the kind of thing a visitor never notices."
      ],
      `<p><strong>Examiner:</strong> Would you move there permanently?</p>
       <p><strong>Answer:</strong> I doubt it. A year or two would teach me a great deal, but my family and my work are here, and I suspect I would miss the seasons. I'd rather keep it as a place I know well than as a place I left.</p>`);
  }

  /* ---------------- More Part 3 ---------------- */

  function p3Technology() {
    return p3Page("Technology and media",
      "These follow almost any Part 2 card about a device, an app or a photograph. The examiner wants a mechanism and a consequence, not a verdict on whether technology is good.",
      [
        ["How has the internet changed the way people get news?",
          "It has made news immediate and free, and it has removed the editor. Anyone can publish within a minute of an event, which is useful in a crisis and harmful the rest of the time, because speed rewards the confident rather than the accurate. Most people now receive news through a feed that was chosen for them, so two neighbours can hold completely different pictures of the same week."],
        ["Do you think people trust what they read online?",
          "Less than they used to, which is both good and bad. Younger readers check a source before repeating a claim, and that habit is valuable. But constant suspicion has a cost: when everything is treated as possibly false, genuine reporting loses authority too, and people retreat to whatever confirms what they already believed."],
        ["Should there be limits on what can be posted on social media?",
          "For illegal material and direct threats, yes — that is not really a free-speech question. Beyond that I would be careful. Removing opinions we dislike is easy to justify and hard to stop, and platforms already make most of these decisions privately, with no appeal and no explanation. Transparency about how content is ranked would probably do more good than new prohibitions."],
        ["How has technology changed the way families communicate?",
          "It has made contact constant and conversation rarer. My family has a group chat that is active every day, and yet we sit in the same room looking at separate screens. The advantage is real — I speak to relatives abroad far more than my parents could at my age — but a message is not the same as an hour at a table."],
        ["Do you think older people find new technology difficult?",
          "Some do, but the difficulty is usually narrower than people assume. My grandmother uses video calls and messaging perfectly well; what defeats her is a form that asks for a password she set in 2016. The problem is generally design, not age, and it gets blamed on age because that is convenient for the companies."],
        ["Does technology make people less patient?",
          "It recalibrates patience rather than removing it. We expect a search result in half a second and a parcel in a day, so a queue of ten minutes feels unreasonable. The odd part is that people will still watch six hours of a series, so attention has not gone — it has been trained to expect constant reward."],
        ["Should children be given smartphones?",
          "Not before secondary school, and then with limits. The argument for waiting is not that phones are evil but that the social world of a ten-year-old is better handled face to face. Once they have one, the rules need to be clear and enforced by the parent, not by an app."],
        ["Is online shopping replacing physical shops?",
          "For standardised goods, largely yes; for everything else, no. Nobody needs to visit three shops to buy a phone charger. But people still go out for clothes they want to touch, for food, and for the pleasure of browsing, which is why the high street is becoming cafés and services rather than shelves."],
        ["How can people protect their privacy online?",
          "Fewer accounts, better passwords, and reading what an app actually asks for before installing it. The bigger protection is structural — laws that limit what companies may collect — because individual vigilance cannot keep up with the design of the products. Willpower is not a privacy policy."],
        ["Will artificial intelligence replace many jobs?",
          "It will replace many tasks, which is not the same thing. Drafting a routine letter or summarising a report can be automated, but most jobs are a bundle of tasks, and the human parts — judgement, trust, responsibility — remain. The people most at risk are those whose whole job is one automatable task."]
      ],
      ["Will books and newspapers exist in fifty years?", "Is it possible to live without a mobile phone today?"]);
  }

  function p3Family() {
    return p3Page("Family and society",
      "Questions about family, children and ageing follow cards about a person, a home or a tradition. Compare generations explicitly; it gives you structure for a long answer.",
      [
        ["How have family roles changed in your country?",
          "Substantially, in one generation. My grandmother left school at fifteen and ran a household; my mother worked and still did most of the cooking; among my friends the cooking and the cleaning are genuinely shared, or at least argued about. The change is uneven — it is much faster in cities than in small towns, and faster in law than in habit."],
        ["Do you think children today have too much freedom?",
          "I would say the opposite, in an odd way. They have enormous freedom online and very little outdoors. A child of ten can watch anything and talk to anyone, but is rarely allowed to walk to a shop alone. The freedom has moved to the place where the risks are least understood and supervision is hardest."],
        ["Who should be responsible for caring for elderly parents?",
          "The family, where it can, with serious support from the state. Expecting one adult child to give up work is not a plan, particularly when people are living longer and families are smaller. The countries that manage this well treat care as infrastructure — home visits, day centres, respite for carers — rather than as a private duty."],
        ["Is it better to grow up in a city or in the countryside?",
          "The countryside is better for the first ten years and the city for the next ten. Small children benefit from space, quiet and neighbours who notice them; teenagers need the anonymity and the choice that only a city provides. Most families end up compromising, and the compromise is usually a suburb that suits neither stage particularly well."],
        ["Why are people having fewer children in many countries?",
          "Housing and time, mainly. If a couple cannot afford a flat with a second bedroom, the decision is made for them. Add the cost of childcare, which in some cities equals one salary, and the fact that both parents expect to work, and a smaller family becomes the rational choice rather than a statement about values."],
        ["Should young adults live with their parents for longer?",
          "If they are saving for a deposit, yes, and there is no shame in it. The problem is when it is the only option, because rents are so high that independence becomes a luxury. In that case the family is absorbing a housing failure, not expressing a cultural preference."],
        ["Do grandparents and grandchildren understand each other?",
          "Less than they think, and more than they admit. They share a family but not a world: the grandparents grew up without the internet, the children without the memory of scarcity. What bridges it is time together on a specific task — cooking, gardening, repairing something — rather than conversation alone."],
        ["Is family life changing too quickly?",
          "Some parts are changing fast — who works, who cares, how many children — and others barely at all. Most families still eat together when they can and still help their relatives in a crisis. I would say the shape is changing while the obligation remains, which is why it feels turbulent."],
        ["Who should decide how children are educated?",
          "Parents choose the school and the values; the state sets the minimum and the standard. Neither should have total control. A parent who removes a child from science altogether harms them, and a state that dictates every hour of the day leaves no room for a family's own beliefs."],
        ["Are family traditions still important?",
          "The small ones are, because they mark time. A particular meal at a particular festival tells a child that the year has a shape and that they belong to it. The large formal traditions matter less than the repeated, ordinary ones, which is why families keep the recipes and drop the rules."]
      ],
      ["Do grandparents play an important role in families today?", "Should the government encourage people to have more children?"]);
  }

  function p3Cities() {
    return p3Page("Cities and housing",
      "Housing questions follow cards about a home, a place or a neighbourhood. Numbers and comparisons help: rent as a share of income, the centre against the suburbs.",
      [
        ["Why do so many people want to live in cities?",
          "Because that is where the jobs are, and increasingly where the hospitals and universities are too. A city also offers something harder to measure: the chance to find people who share an interest you did not know existed. The cost is space, and most people accept a smaller flat for a shorter commute."],
        ["What are the main housing problems in your country?",
          "Price against income, and the quality of what is available at the bottom of the market. In the capital, rent takes more than half of a young professional's salary, so people delay leaving home or move far out and spend two hours a day travelling. Older rented flats are often cold and badly maintained, because the landlord has no incentive to improve something that is already fully occupied."],
        ["Should governments build more social housing?",
          "Yes, though building alone will not fix the price. Social housing helps the households that get it and does little for the rest, unless the supply is large enough to affect the whole market. It also needs to be mixed rather than concentrated, because estates that house only the poorest tend to reproduce the disadvantage they were meant to solve."],
        ["How can cities be made more pleasant to live in?",
          "Small things, mostly: trees, benches, shade, safe crossings, and shops within walking distance. A city is pleasant when the ordinary errand does not require a car. Big projects attract the attention, but a bus that arrives every eight minutes changes more daily lives than a new concert hall."],
        ["Do you think people will always prefer to own their home?",
          "In countries where ownership is culturally expected, probably, but the preference is weakening among younger people who have watched prices outrun wages. Long-term renting with real security — a lease you cannot be evicted from for no reason — would suit many of them better than a mortgage they cannot obtain."],
        ["Should cities limit the number of cars?",
          "They already limit them, just indirectly, by allocating most of the street to moving and parked cars. The fairer question is how to charge for that space. A congestion charge or a workplace parking levy makes the cost visible and raises money for buses, which is better than an outright ban."],
        ["Is it better to rent or to buy a home?",
          "Buying builds an asset; renting buys flexibility. If you expect to move within five years, the fees and the mortgage interest usually make buying a bad deal. If you intend to stay, owning gives security that no tenancy agreement quite matches, especially in countries with weak renters' rights."],
        ["How can governments reduce homelessness?",
          "By giving people a home first and dealing with the other problems afterwards. The old approach — treatment, then employment, then housing — kept people on the street for years. Finland's Housing First model shows that a stable address makes everything else, including addiction treatment, more likely to work."],
        ["Do cities need more green spaces?",
          "Yes, and small ones count. A pocket park with four trees cools the street and gives children somewhere to go within a minute of home. The mistake is to think only of large landscaped parks, which are expensive and often far apart; a hundred small spaces do more for a city than one showpiece."],
        ["Will remote working change cities?",
          "It already has, at the edges. Offices in the centre are emptier on Fridays, and cafés and co-working spaces in residential districts are busier. I doubt it empties the centre, because people still want to meet, but the assumption that everyone must commute five days a week has gone."]
      ],
      ["Is it better to live in the centre of a city or in the suburbs?", "What will cities look like in fifty years?"]);
  }

  function p3Health() {
    return p3Page("Health and lifestyle",
      "Health questions follow cards about food, sport or a habit. Keep them social rather than medical: who is responsible, who has access, and what makes the healthy choice easy.",
      [
        ["Why are obesity rates rising in many countries?",
          "The environment changed faster than our habits. Cheap, calorie-dense food is available on every corner, portions grew, and walking was designed out of ordinary life. Blaming individuals for a system that makes the unhealthy option cheaper and faster is convenient but not very useful."],
        ["Should governments try to change what people eat?",
          "They already do, through subsidies, school meals and labelling, so the question is which direction. I would prefer measures that change the default rather than lecture: healthier school lunches, clear labels, and a tax on sugary drinks that funds cheap drinking water. Telling people to try harder has been tried for thirty years."],
        ["How important is exercise compared with diet?",
          "Both matter, but for different things. Diet is the bigger lever for weight, because it is much easier to eat three hundred calories than to burn them. Exercise matters enormously for strength, mood and the heart, particularly as people age, and it is the part most people actually enjoy once they start."],
        ["Do people in your country get enough mental health support?",
          "Not nearly. Provision is concentrated in cities and in private clinics, waiting lists are long, and there is still a stigma that stops people asking at all, particularly older men. Things have improved in the last decade — employers talk about it now — but talking about it is not the same as being able to get an appointment."],
        ["Should unhealthy products be taxed more heavily?",
          "Alcohol and tobacco already are, and the evidence is that price works. For food it is harder, because a tax on sugar hits poor households hardest unless the money comes back as something useful. Done carefully — with the revenue funding school meals or subsidised fruit — it is defensible; done carelessly it is just a charge on being poor."],
        ["Should exercise be part of the working day?",
          "A short walk at lunch, yes; compulsory gym sessions, no. The benefit comes from breaking up sitting, not from a workout, so stairs, a walk to a shop and a standing desk do more than a subsidised membership nobody uses. Making the active choice easy beats scheduling exercise."],
        ["Is mental health taken seriously at work?",
          "More than ten years ago, and still unevenly. Many employers now train managers and offer counselling, which is progress, but workload is the actual cause of most stress, and few are willing to change that. An employee assistance line is no use if the deadline is impossible."],
        ["Do people trust health advice online?",
          "They trust the advice that confirms what they already suspected. The problem is not a shortage of information but the difficulty of judging it, since a confident video and a public health leaflet look similar on a phone. What helps is a source people can name and check, not more content."],
        ["Should governments limit sugar in food?",
          "Reformulation works better than prohibition. If the maximum sugar in a standard drink falls slowly, nobody notices and the population consumes less. A ban is easy to attack and hard to enforce; a target that shifts every few years quietly changes the whole shelf."],
        ["Is a healthy lifestyle affordable for everyone?",
          "Not equally. Fresh food and a gym cost money and time, and the cheapest calories are usually the worst ones. That said, walking, tap water and cooking from basic ingredients are inexpensive; the obstacle is often the layout of a neighbourhood rather than the price of an apple."]
      ],
      ["Do young people today exercise more or less than their parents did?", "Should sport be compulsory at school?"]);
  }

  function cueInfluence() {
    return cuePage("An influence",
      "An influence card. Avoid listing admirable qualities; describe one decision this person changed and how your life differs because of it.",
      "Describe a person who has influenced you.",
      ["who this person is", "how you know them", "what they are like", "and explain how they influenced you."],
      [
        "<strong>Choose somebody ordinary.</strong> A teacher, an aunt or a former manager is easier to describe than a public figure.",
        "<strong>Find the fork in the road.</strong> One decision they nudged you towards gives the answer a story.",
        "<strong>Use before and after.</strong> What would you be doing now if you had not met them?"
      ],
      [
        "The person I'd like to talk about is my chemistry teacher from school, a man called Mr Iqbal. I was in his class for two years, from fifteen to seventeen, and he is the reason I ended up studying engineering rather than economics.",
        "He was not a warm teacher in the obvious sense. He was dry, slightly intimidating, and he refused to accept a vague answer. If you said a reaction happened because it was 'more stable', he would ask you what stable meant, and then wait until you produced something better. Most of us found that uncomfortable for a term and then began to enjoy it.",
        "The influence was specific. I had applied to study economics because it seemed safer, and he asked me one afternoon what I actually wanted to understand. I said I liked knowing how things worked, and he pointed out, rather bluntly, that I had spent two years staying behind after class to finish experiments. He helped me change the application in the last week before the deadline.",
        "What I took from him was less about chemistry than about honesty in thinking. He taught me that 'I don't know yet' is a respectable answer if you then go and find out. I still hear his voice when I am tempted to write something that sounds impressive and means nothing."
      ],
      `<p><strong>Examiner:</strong> Do teachers have more influence than parents?</p>
       <p><strong>Answer:</strong> On a single decision, sometimes, because a teacher sees a version of you that your parents never do. Over a lifetime, though, parents shape the habits — how you speak, whether you read, how you handle money — and those are much harder to change later.</p>`);
  }

  function cueNews() {
    return cuePage("Good news",
      "A news card. Keep the event small and the reaction large: how you heard it, who told you, and what changed afterwards.",
      "Describe a piece of good news that you heard recently.",
      ["what the news was", "how you heard it", "who was involved", "and explain why it was good news."],
      [
        "<strong>Choose something personal.</strong> A family or work event gives you real reactions; a world event tends to produce general opinions.",
        "<strong>Set the moment you heard it.</strong> Where you were and who told you is the most vivid part of the answer.",
        "<strong>Say what changed.</strong> Good news is good because of its consequences."
      ],
      [
        "The good news I'd like to talk about is that my brother passed the exam he had failed twice. He is a nurse, and the exam is the one that allows him to work in intensive care, so he had been studying for it for the best part of two years.",
        "I heard at about seven in the morning, which is unusual for us. He rang rather than messaged, and I could tell from the first word that it had gone well. He was standing outside the hospital where he works, and he kept saying that he couldn't quite believe it, which is very unlike him.",
        "The whole family had been involved in a small way. My mother had been cooking for him on Sundays so that he could study, and I had helped him with the written section over video calls, mostly by reading his answers aloud until he noticed the mistakes himself. He had also been supported by two colleagues who let him practise on their ward.",
        "It was good news for obvious reasons — a better job, more money, and the end of two difficult years. But what made it really good was that he had kept going after failing, and nobody in the family had ever been sure he would. It changed how he talks about himself, which is worth more than the promotion."
      ],
      `<p><strong>Examiner:</strong> Do people share good news differently now from in the past?</p>
       <p><strong>Answer:</strong> Much faster and much more publicly. My brother rang his family one by one, but the news was on social media within an hour anyway. The advantage is that everyone knows quickly; the disadvantage is that the moment is shared before it has been properly felt.</p>`);
  }

  IELTS.register({
    id: "speaking",
    name: "Speaking",
    label: "Speaking",
    levels: [{ id: "p1", name: "P1" }, { id: "p2", name: "P2" }, { id: "p3", name: "P3" }],
    groups: {
      p1: [
        { icon: "💼", title: "Work & study", view: workStudy },
        { icon: "🏠", title: "Home & hometown", view: homeHometown },
        { icon: "🎧", title: "Free time & food", view: freeTime },
        { icon: "🚌", title: "Everyday life", view: everyday },
        { icon: "📱", title: "Technology & phones", view: technology },
        { icon: "✈️", title: "Travel & holidays", view: travel },
        { icon: "🤝", title: "Friends & family", view: people },
        { icon: "🧸", title: "Childhood & school", view: childhood }
      ],
      p2: [
        { icon: "📖", title: "A book", view: cueBook },
        { icon: "🤝", title: "A kind person", view: cuePerson },
        { icon: "🌿", title: "A peaceful place", view: cuePlace },
        { icon: "🚆", title: "A journey", view: cueJourney },
        { icon: "🔧", title: "A skill", view: cueSkill },
        { icon: "💻", title: "Technology", view: cueTech },
        { icon: "🍽️", title: "A meal", view: cueMeal },
        { icon: "🏙️", title: "A city", view: cueCity },
        { icon: "🧭", title: "An influence", view: cueInfluence },
        { icon: "📰", title: "Good news", view: cueNews }
      ],
      p3: [
        { icon: "🎓", title: "Education", view: p3Education },
        { icon: "💼", title: "Work", view: p3Work },
        { icon: "🌍", title: "Environment", view: p3Environment },
        { icon: "📡", title: "Technology", view: p3Technology },
        { icon: "👪", title: "Family", view: p3Family },
        { icon: "🏘️", title: "Cities", view: p3Cities },
        { icon: "🫀", title: "Health", view: p3Health }
      ]
    }
  });
})(window.IELTS);
