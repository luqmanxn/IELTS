/* IELTS — Speaking: daily interviews.
   Pattern for every interview: Part 1 / Part 2 / Part 3, each with a
   three-column correction table (your response | error-free | mistake
   corrected) followed by the questions with reconstructed natural
   answers, then recurring mistakes and vocabulary. No score or band.
   Add the next interview as a new item in the vertical list below. */
(function (IELTS) {
  const { tbl, note, check, qa } = IELTS.h;

  function correctionTable(rows) {
    return tbl(rows[0], rows.slice(1));
  }

  function answers(list) {
    return `<div class="qa">${list.map(function (pair) {
      return qa(pair[0], pair[1]);
    }).join("")}</div>`;
  }

  function interviewPage(title, lead, body) {
    return `<h2>${title}</h2><p class="lead">${lead}</p>${body}`;
  }

  const I1 = {
  "p1Table": [
    [
      "Your original answer",
      "Improved answer",
      "Why I changed it"
    ],
    [
      "I am originally from Berlin, but currently I am living in Section E, Anhalt.",
      "I am originally from Berlin, but I currently live in Section E, Anhalt.",
      "Present simple is more natural for a permanent or current living situation."
    ],
    [
      "I am a student here. I am studying cybersecurity in Fachhochschule.",
      "I am a student here, studying cybersecurity at a Fachhochschule.",
      "Use <em>at</em> when referring to an educational institution."
    ],
    [
      "It is really beautiful here. It is surrounded by mountains and it has really hospitable people.",
      "It is a beautiful place, surrounded by mountains and inhabited by very hospitable people.",
      "More natural sentence structure and vocabulary."
    ],
    [
      "I do usually start my day with my most important things.",
      "I usually start my day by completing my most important tasks.",
      "Avoid unnecessary auxiliary verbs."
    ],
    [
      "Which is Fajr prayer at 5 a.m.",
      "The first thing I do is perform the Fajr prayer at around 5 a.m.",
      "The original is an incomplete sentence."
    ],
    [
      "The market need only practical skills and problem solving.",
      "The job market increasingly demands practical skills and problem-solving abilities.",
      "Subject–verb agreement and natural collocation."
    ],
    [
      "Here in university we are just learning theory.",
      "At university, we mainly focus on theoretical subjects.",
      "More natural academic vocabulary."
    ],
    [
      "It will be really hard to go to the market with this just theories.",
      "It will be difficult to enter the job market with theoretical knowledge alone.",
      "Correct phrasing and clearer meaning."
    ],
    [
      "I find it really embarrassing our skill, what I will do in market.",
      "I sometimes feel concerned about my lack of practical skills and how prepared I will be for the job market.",
      "The original sentence was grammatically unclear."
    ],
    [
      "I do not get time to learn practical skills in hostel or in free time.",
      "I rarely have enough time to develop practical skills in my hostel or during my free time.",
      "Natural expressions and correct articles."
    ],
    [
      "Most of the time, I spend my free time watching movies and series.",
      "I spend most of my free time watching movies and TV series.",
      "Avoid the unnecessary combination of <em>most of the time</em> and <em>spend my free time</em>."
    ],
    [
      "We go for a hike and visiting new places.",
      "We go hiking and visit new places.",
      "Parallel grammatical structure."
    ],
    [
      "The journey became beautiful whenever and wherever we were together.",
      "The journey becomes enjoyable regardless of where we go, simply because we are together.",
      "Better tense and more natural expression."
    ]
  ],
  "p1Q": "What do you find most challenging as a cybersecurity student?",
  "p1A": "I would say the biggest challenge is the lack of practical experience. Although we study subjects such as mathematics, physics and theoretical aspects of cybersecurity, I feel that the job market increasingly demands practical knowledge and problem-solving skills.</p><p>This sometimes worries me because I am not sure how prepared I will be when I graduate. I would like to spend more time learning practical skills independently, but university assignments and quizzes take up much of my free time.</p><p>I think universities should provide students with more opportunities to work on real-world projects rather than concentrating mainly on theoretical knowledge.",
  "p1Why": "",
  "p2Cue": "Describe a place you like visiting in nature.",
  "p2Missing": [
    "What do the mountains look like?",
    "What is the weather like?",
    "What do you see during the hike?",
    "What do you talk about when you are sitting together?",
    "How do you feel when you return home?"
  ],
  "p2Table": [
    [
      "Your original answer",
      "Improved answer",
      "Why I changed it"
    ],
    [
      "There is a place called Mangara, which is located in Swat.",
      "There is a beautiful place called Mangara, located in the Swat Valley.",
      "More concise introduction."
    ],
    [
      "Specifically it is located at the top of mountains.",
      "It is situated high up in the mountains.",
      "Natural preposition and sentence construction."
    ],
    [
      "It is at the top of mountain and also surrounded by mountains.",
      "It sits on a mountain and is surrounded by several other mountains.",
      "Avoid repetition and use the correct article."
    ],
    [
      "This is not the only thing which makes me love this place, but the company.",
      "However, the scenery isn&#x27;t the only reason I love this place; the company makes it equally special.",
      "Better contrast and sentence structure."
    ],
    [
      "Whenever I visit this place with my friends, it&#x27;s like the healing part of my month.",
      "Whenever I visit this place with my friends, it feels like a healing experience and gives me a break from my monthly routine.",
      "Your original expression was creative, but the revised version communicates the meaning more clearly."
    ],
    [
      "I usually visit this place after one month or two months.",
      "I usually visit this place every month or two.",
      "Natural expression of frequency."
    ],
    [
      "We do barbecue or other dishes to cook there.",
      "We usually have a barbecue or prepare different dishes together.",
      "Natural collocation."
    ],
    [
      "We do hike exactly one day to visit this specific place.",
      "We usually spend a day hiking to reach this particular place.",
      "Correct verb form and more natural phrasing."
    ],
    [
      "We start to prepare our place to sleep, to spend one night there.",
      "Once we arrive, we prepare our campsite and arrange a place to spend the night.",
      "More precise vocabulary."
    ],
    [
      "Prepare a specific place to do a barbecue there.",
      "We also set up an area where we can prepare our barbecue.",
      "Natural expression."
    ],
    [
      "The best part is it which bring us together, all friends.",
      "The best part is that the experience brings all of us together.",
      "Subject–verb agreement and sentence construction."
    ],
    [
      "This is the main objective of our visit.",
      "This is probably the main reason we visit the place.",
      "More natural conversational language."
    ],
    [
      "It brings our old friends and our friends close together.",
      "It brings old friends closer together.",
      "Avoid repetition."
    ],
    [
      "Which brings alone and meaning to our friendship.",
      "It adds a deeper sense of belonging and meaning to our friendship.",
      "The original expression was unclear; this conveys the likely intended meaning."
    ]
  ],
  "p2A": [
    "One of my favourite places to visit is Mangara, which is located in the Swat Valley. It is a beautiful mountainous area, surrounded by impressive peaks and natural landscapes.",
    "I usually visit this place every month or two, particularly when I need a break from my university routine. What makes it special to me is the combination of its natural beauty and the company of my close friends.",
    "We normally plan a hiking trip to reach the location. The journey itself is quite enjoyable because we get to explore the surrounding mountains and spend time together away from our everyday responsibilities.",
    "Once we arrive, we prepare a campsite, arrange somewhere to sleep and cook different dishes. Barbecuing together is one of our favourite activities. We spend the evening talking, sharing stories and enjoying each other&#x27;s company.",
    "However, I would say that the most meaningful part of these trips is the opportunity to bring old friends together. Everyone has their own responsibilities and busy schedules, so it is not always easy to meet regularly.",
    "For me, Mangara is more than just a beautiful destination. It is somewhere I can reconnect with my friends, appreciate nature and experience a genuine sense of peace. That&#x27;s why I consider these trips an important part of my life."
  ],
  "p2Advice": "",
  "p3Table": [
    [
      "Your original answer",
      "Improved answer",
      "Why I changed it"
    ],
    [
      "An individual which is really stucked in a nine-to-five pattern.",
      "An individual who is stuck in a nine-to-five routine.",
      "Use <em>who</em> for people and <em>stuck</em>, not <em>stucked</em>."
    ],
    [
      "He or she only want or working for a specific goal.",
      "They may focus entirely on work or a particular goal.",
      "Subject–verb agreement and natural use of singular <em>they</em>."
    ],
    [
      "That&#x27;s feel like loneliness.",
      "This can eventually lead to a feeling of loneliness.",
      "Correct grammatical construction."
    ],
    [
      "The same routine of the daily life would again point out to be same person.",
      "Repeating the same daily routine can make people feel trapped in their lives.",
      "The original meaning was unclear; this expresses the likely intended idea."
    ],
    [
      "They start attaching to every person from everywhere they get a little bit of attention.",
      "They may become emotionally attached to anyone who gives them even a little attention.",
      "More natural vocabulary and sentence construction."
    ],
    [
      "We do not know the person really deeply.",
      "We may not know that person well enough.",
      "Natural expression."
    ],
    [
      "We get attached really easily to someone because we are lonely.",
      "Loneliness can make people emotionally dependent on others very quickly.",
      "More precise vocabulary."
    ],
    [
      "Most of the time we are really depressed.",
      "In some cases, prolonged loneliness can contribute to depression.",
      "Avoid making a general statement about everyone."
    ],
    [
      "We couldn&#x27;t do a great progress in our goals.",
      "We may struggle to make progress towards our goals.",
      "Progress is uncountable; <em>make progress</em> is the correct collocation."
    ],
    [
      "Which make us really hard to live on.",
      "This can make everyday life more difficult.",
      "Correct subject–verb agreement and natural expression."
    ],
    [
      "I would agree on for government to try to connect people together.",
      "I agree that governments should make an effort to bring people together.",
      "Correct verb pattern and clearer meaning."
    ],
    [
      "It would increase the happiness around the society.",
      "It could increase happiness throughout society.",
      "More natural expression."
    ],
    [
      "This happiness will also make the society very productive.",
      "A happier society may also become more productive.",
      "Concise sentence structure."
    ],
    [
      "The happy employer or the happy person in a company will be producing very productive result.",
      "Employees who feel happy and socially connected are often more motivated and productive.",
      "Better vocabulary and correct plural agreement."
    ],
    [
      "Lonely people wouldn&#x27;t get productive result in every company.",
      "People experiencing loneliness may find it harder to remain motivated and productive at work.",
      "Avoid overgeneralisation and improve accuracy."
    ],
    [
      "Places like parks, or natural places like forest for a walk or running.",
      "Places such as parks and forests, where people can walk, run and relax.",
      "Correct plural forms and sentence structure."
    ],
    [
      "People can sit together and talk about their situation.",
      "People can sit together, socialise and share their experiences.",
      "More natural vocabulary."
    ],
    [
      "They feel disconnected from their nine to five.",
      "They can temporarily disconnect from the pressures of their nine-to-five routine.",
      "More natural collocation."
    ],
    [
      "Greenery is nature and nature is, in my theory, it is God.",
      "I personally associate nature with God and spirituality.",
      "More natural and respectful expression of your personal belief."
    ],
    [
      "Connected with nature feel like connected with God.",
      "Feeling connected to nature makes me feel closer to God.",
      "Correct sentence structure."
    ],
    [
      "Nature is beauty.",
      "Nature has its own beauty.",
      "More natural expression."
    ],
    [
      "It feel like healing when you are arrive after a bad day.",
      "Spending time in nature can feel healing after a difficult day.",
      "Correct verb form and natural collocation."
    ],
    [
      "Connecting with animals or sitting in nature will always feel like some sort of beauty.",
      "Spending time around animals or simply sitting in a natural environment can be deeply refreshing.",
      "More precise vocabulary."
    ],
    [
      "I wouldn&#x27;t have a really technical thinking or a sort of evidence.",
      "I don&#x27;t have any scientific evidence to support this; I am speaking from personal experience.",
      "Natural way to express a personal opinion without claiming scientific proof."
    ],
    [
      "They should start their day early and also early.",
      "They should try to establish an early and consistent daily routine.",
      "Removes repetition and gives a complete idea."
    ],
    [
      "Start the day with the most important things they care about.",
      "Start the day by prioritising the tasks that matter most to them.",
      "More natural collocation."
    ],
    [
      "They should have specific time for exercise.",
      "They should set aside specific time for exercise.",
      "Correct expression."
    ],
    [
      "Social connection or social activities that are not just about their work.",
      "They should also make time for social activities unrelated to their professional responsibilities.",
      "More precise vocabulary."
    ],
    [
      "Entertainment with no bad sides like alcohol or drugs.",
      "Healthy forms of entertainment that do not involve harmful habits such as excessive drinking or drug use.",
      "More balanced and natural expression."
    ],
    [
      "It depends on the city. Most of the city doesn&#x27;t have natural spaces.",
      "It depends on the city, as many urban areas lack sufficient green spaces.",
      "Subject–verb agreement and natural phrasing."
    ]
  ],
  "p3QA": [
    [
      "Why do some people feel lonely even when surrounded by people?",
      "I think one major reason is that many people become trapped in repetitive daily routines. They spend most of their time working towards professional or financial goals, leaving very little room for meaningful social interaction.</p><p>As a result, they may be physically surrounded by people but still feel emotionally disconnected. I believe genuine relationships require more than simply being around others; they require understanding, attention and emotional support."
    ],
    [
      "How can loneliness affect people&#x27;s relationships?",
      "I think loneliness can sometimes make people emotionally dependent on others. When someone lacks meaningful relationships, they may become attached to anyone who gives them attention, even without knowing that person very well.</p><p>This can create unhealthy relationships because emotional attachment develops without sufficient trust or understanding. That&#x27;s why I believe it is important to build genuine relationships rather than simply seeking attention."
    ],
    [
      "Should cities do more to help people feel connected?",
      "Absolutely. I believe local governments should invest in public spaces where people can interact naturally.</p><p>For example, parks, community centres and recreational areas can encourage people to meet, exercise and participate in social activities. These places can help people develop stronger relationships outside their professional lives.</p><p>I also think this can benefit society economically because people who feel socially connected and mentally healthy may be more motivated and productive."
    ],
    [
      "Can green spaces improve people&#x27;s mental health?",
      "Yes, I strongly believe they can. Green spaces provide people with an opportunity to escape the noise and pressure of urban life.</p><p>For example, someone who has spent an exhausting day at work may feel much more relaxed after taking a walk in a nearby park.</p><p>Personally, I also associate nature with spirituality. Spending time in natural surroundings makes me feel closer to God, which gives me a sense of peace and gratitude."
    ],
    [
      "What can ordinary people do to reduce stress?",
      "I think maintaining a healthy daily routine is one of the most effective approaches. People should try to wake up early, prioritise their important responsibilities and make time for physical exercise.</p><p>They should also maintain meaningful social relationships and participate in activities that have nothing to do with work. For instance, meeting friends, playing sports or exploring new places can provide a healthy break from everyday responsibilities."
    ],
    [
      "What is the biggest difficulty in maintaining a healthy lifestyle in cities?",
      "I think it largely depends on the city. Some urban areas have very limited green spaces, which makes it difficult for residents to spend time outdoors.</p><p>Another challenge is the amount of time people spend working or commuting. They may understand the importance of exercise and relaxation but simply struggle to find enough time.</p><p>I believe city planning should take these problems into account by providing accessible parks, walking paths and recreational facilities."
    ]
  ],
  "recurring": [
    [
      "1. Subject–verb agreement",
      [
        "This is one of your most frequent mistakes."
      ],
      [
        [
          "Incorrect",
          "Correct"
        ],
        [
          "It make",
          "It makes"
        ],
        [
          "It feel",
          "It feels"
        ],
        [
          "A person want",
          "A person wants"
        ],
        [
          "The market need",
          "The market needs"
        ],
        [
          "This make us",
          "This makes us"
        ],
        [
          "Most cities doesn&#x27;t",
          "Most cities don&#x27;t"
        ]
      ],
      [
        "Practise this rule every day. It is basic grammar, but it has a significant impact on your speaking."
      ]
    ],
    [
      "2. Incorrect verb forms",
      [],
      [
        [
          "Incorrect",
          "Correct"
        ],
        [
          "I am study",
          "I am studying"
        ],
        [
          "I do visit",
          "I visit"
        ],
        [
          "We do hike",
          "We hike"
        ],
        [
          "He is stucked",
          "He is stuck"
        ],
        [
          "When you are arrive",
          "When you arrive"
        ],
        [
          "We couldn&#x27;t do progress",
          "We couldn&#x27;t make progress"
        ]
      ],
      [
        "Present simple: I study. Present continuous: I am studying. Past simple: I studied. Present perfect: I have studied."
      ]
    ],
    [
      "3. Repeating yourself",
      [
        "You frequently restart sentences: “I would say…”, “Well, I would say…”, “The first thing, the first thing…”, “It can, it can…”, “And, and…”, “Beautiful, beautiful…”.",
        "Some hesitation is natural in IELTS. However, excessive repetition affects fluency.",
        "When you make a mistake, don&#x27;t restart the entire sentence. Correct the problematic word and continue."
      ],
      null,
      []
    ],
    [
      "4. Unnatural vocabulary combinations",
      [
        "You have some good vocabulary, but sometimes you combine words incorrectly."
      ],
      [
        [
          "Your expression",
          "Natural expression"
        ],
        [
          "Healing part of my month",
          "A monthly escape from everyday life"
        ],
        [
          "Really attached to us",
          "Very close to us"
        ],
        [
          "Productive result",
          "Productive outcomes"
        ],
        [
          "Social connection",
          "Social connections"
        ],
        [
          "Beautiful scenery",
          "Beautiful surroundings"
        ],
        [
          "Practical work",
          "Hands-on experience"
        ],
        [
          "Nine-to-five pattern",
          "Nine-to-five routine"
        ],
        [
          "Connected with nature",
          "Connected to nature"
        ]
      ],
      []
    ],
    [
      "5. Overusing long sentences",
      [
        "You often try to communicate three or four ideas in one sentence. These ideas are good, but you should separate them into shorter sentences.",
        "Less effective: “The government should make parks because people will be happy and productive and they can talk to each other and disconnect from their daily routine.”",
        "More effective: “Governments should invest in public parks because they provide opportunities for social interaction. People can spend time with friends, exercise and relax. This can help them disconnect from their professional responsibilities and improve their overall well-being.”"
      ],
      null,
      []
    ]
  ],
  "vocab": [
    [
      "Vocabulary",
      "Meaning"
    ],
    [
      "Hands-on experience",
      "Practical experience"
    ],
    [
      "Theoretical knowledge",
      "Knowledge gained through study"
    ],
    [
      "Problem-solving abilities",
      "Skills used to find solutions"
    ],
    [
      "Emotionally disconnected",
      "Lacking emotional connection"
    ],
    [
      "Socially isolated",
      "Having limited social interaction"
    ],
    [
      "Meaningful relationships",
      "Relationships with genuine value"
    ],
    [
      "Repetitive routine",
      "A routine involving the same activities"
    ],
    [
      "Mental exhaustion",
      "Extreme mental tiredness"
    ],
    [
      "A sense of belonging",
      "Feeling accepted and connected"
    ],
    [
      "A refreshing escape",
      "An enjoyable break from routine"
    ],
    [
      "Urban development",
      "Development of cities"
    ],
    [
      "Recreational facilities",
      "Places for leisure activities"
    ],
    [
      "Work-life balance",
      "Balance between professional and personal life"
    ],
    [
      "Social well-being",
      "The quality of people&#x27;s social lives"
    ]
  ]
};

  function interview1() {
    const recurring = I1.recurring.map(function (section) {
      return `<div class="subhead">${section[0]}</div>` +
        section[1].map(function (p) { return `<p>${p}</p>`; }).join("") +
        (section[2] ? correctionTable(section[2]) : "") +
        section[3].map(function (p) { return `<p>${p}</p>`; }).join("");
    }).join("");

    return interviewPage("Interview 1",
      "Part 1, Part 2 and Part 3. For each part: your answers corrected " +
      "in three columns, then the questions again with reconstructed " +
      "natural answers.",
      `<div class="subhead">Part 1</div>
       ${correctionTable(I1.p1Table)}
       <div class="subhead">Reconstructed answer</div>
       ${answers([[I1.p1Q, I1.p1A]])}
       ${note(I1.p1Why)}
       <div class="subhead">Part 2 – Individual long turn</div>
       ${note("<strong>Cue card:</strong> " + I1.p2Cue)}
       <p>What was missing: describe the physical environment in more detail.</p>
       ${check(I1.p2Missing)}
       ${correctionTable(I1.p2Table)}
       <div class="subhead">Reconstructed answer</div>
       ${answers([[I1.p2Cue, I1.p2A.join("</p><p>")]])}
       ${note(I1.p2Advice)}
       <div class="subhead">Part 3 – Discussion</div>
       ${correctionTable(I1.p3Table)}
       <div class="subhead">Reconstructed answers</div>
       ${answers(I1.p3QA)}
       <div class="subhead">Recurring mistakes – what to fix</div>
       ${recurring}
       <div class="subhead">Vocabulary worth learning</div>
       ${correctionTable(I1.vocab)}
       <p>Learn five expressions every day and create your own IELTS
       sentences with them.</p>`);
  }

  IELTS.register({
    id: "speaking",
    name: "Speaking",
    label: "Speaking",
    groups: {
      all: [
        { icon: "🎙️", title: "Interview 1", view: interview1 }
      ]
    }
  });
})(window.IELTS);
