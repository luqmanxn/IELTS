/* IELTS — Speaking: daily interviews.
   Each interview: Part 1 / Part 2 / Part 3 -> questions -> reconstructed
   natural Band 7 answers only, rebuilt from what was actually said.
   No correction tables or feedback on the website. */
(function (IELTS) {
  const { qa } = IELTS.h;

  const INTERVIEWS = [
  {
    "title": "Interview 1",
    "parts": [
      {
        "name": "Part 1",
        "qa": [
          [
            "Where are you from, and where do you live now?",
            "I'm originally from Berlin, but I live in Section E, Anhalt now. It's a beautiful place. It's surrounded by mountains, and the people there are very hospitable."
          ],
          [
            "Do you work, or are you a student? What do you study?",
            "I'm a student here. I study cybersecurity at a Fachhochschule."
          ],
          [
            "How do you usually start your day?",
            "I usually start my day with the most important things. The first thing is Fajr prayer, at around 5 a.m."
          ],
          [
            "What do you find most challenging as a cybersecurity student?",
            "The biggest challenge for me is that we mostly learn theory at university, but the job market needs practical skills and problem-solving. I sometimes worry about what I'll do in the market, because I don't get much time in the hostel or in my free time to learn practical skills. It will be hard to enter the job market with theory only."
          ],
          [
            "What do you do in your free time?",
            "Most of the time, I watch movies and series. I also go hiking and visit new places with my friends. The journey becomes beautiful whenever we're together, wherever we go."
          ]
        ]
      },
      {
        "name": "Part 2",
        "qa": [
          [
            "Describe a place you like visiting in nature.",
            "There's a place called Mangara, in Swat. It's high up in the mountains, and it's surrounded by other mountains. But the place is not the only reason I love it. The company is just as important. Whenever I visit this place with my friends, it feels like the healing part of my month.</p><p>I usually visit every month or two. We hike for a day to reach this place, and when we arrive, we prepare a place to sleep and spend one night there. We also prepare a place for a barbecue, and we cook different dishes together.</p><p>The best part is that it brings all of us together, especially old friends. We don't just go there to see the mountains; we go there to spend time together. For me, that's the main reason for the visit. It brings us closer and gives real meaning to our friendship."
          ]
        ]
      },
      {
        "name": "Part 3",
        "qa": [
          [
            "Why do some people feel lonely even when they are surrounded by people?",
            "Because many people are stuck in a nine-to-five routine. They only work for one goal, and every day is the same. In the end, that same daily routine can make a person feel lonely, even when other people are around them."
          ],
          [
            "How can loneliness affect people's relationships?",
            "When people are lonely, they can get attached very easily to anyone who gives them a little attention, even if they don't really know that person well. Most of the time, they feel depressed, and they can't make good progress towards their goals. That makes everyday life harder for them."
          ],
          [
            "Should governments do more to help people feel connected?",
            "Yes, I agree that the government should try to connect people. It would increase happiness in society, and a happier society can be more productive. A happy person at work will usually produce better results, while a lonely person will find it harder to be productive in any company."
          ],
          [
            "Can green spaces improve people's mental health?",
            "Yes, I believe they can. Places like parks and forests give people somewhere to walk or run, and they can also sit together and talk about their situation. For a while, they feel disconnected from their nine-to-five routine. For me, nature is connected to God, so being in nature feels like being connected to God. After a bad day, it feels healing. I don't have technical evidence for this, but sitting in nature or being with animals always feels beautiful to me."
          ],
          [
            "What can people do to maintain a healthy lifestyle?",
            "They should start their day early and begin with the most important things they care about. They should also keep a specific time for exercise. Social activities are important too, especially activities that are not about work. And entertainment should be healthy, without bad sides like alcohol or drugs."
          ],
          [
            "Do all cities have enough natural spaces?",
            "It depends on the city. Most cities don't have enough natural spaces."
          ]
        ]
      }
    ]
  }
];

  function answers(list) {
    return `<div class="qa">${list.map(function (pair) {
      return qa(pair[0], pair[1]);
    }).join("")}</div>`;
  }

  function interviewView(interview) {
    return function () {
      return `<h2>${interview.title}</h2>` + interview.parts.map(
        function (part) {
          return `<div class="subhead">${part.name}</div>${answers(part.qa)}`;
        }).join("");
    };
  }

  IELTS.register({
    id: "speaking",
    name: "Speaking",
    label: "Speaking",
    groups: {
      all: INTERVIEWS.map(function (interview) {
        return { icon: "🎙️", title: interview.title,
                 view: interviewView(interview) };
      })
    }
  });
})(window.IELTS);
