/* IELTS — Reading: ten Academic-style passages with questions and keys. */
(function (IELTS) {
  const { chips, check, reveal, question } = IELTS.h;

  function page(cfg) {
    return `
  <h2>${cfg.head}</h2>
  <p class="lead">${cfg.lead}</p>
  ${chips(cfg.chips)}

  <div class="passage">
    <h3>${cfg.title}</h3>
    ${cfg.paras.map(function (p) {
      return `<p class="para"><b>${p[0]}</b> ${p[1]}</p>`;
    }).join("\n    ")}
  </div>

  <div class="qlist">
    ${cfg.qs.map(function (q, i) {
      return question("Question " + (i + 1) + " · " + q[0], q[1], q[2] || null);
    }).join("\n    ")}
  </div>

  ${reveal("Answer key", cfg.key.map(function (k) {
    return `<p><strong>${k[0]}</strong> ${k[1]}</p>`;
  }).join("\n    "))}

  <div class="subhead">Question types in this set</div>
  ${check(cfg.why)}`;
  }

  /* ---------- 1 ---------- */

  function s1() {
    return page({
      head: "Passage 1 · Urban trees",
      lead: "A short passage with five questions of four different types. Answer first, then open the key: the explanation matters more than the letter.",
      chips: ["5 questions", "True / False / Not Given", "Matching", "Completion"],
      title: "Why cities are planting more trees",
      paras: [
        ["A", "For much of the twentieth century, urban planners treated trees as decoration. Streets were widened, pavements poured, and saplings went in only where space happened to allow. A 2019 survey of thirty cities found that canopy cover — the share of ground shaded by leaves — averaged just 16 per cent, and in the poorest districts it was often below ten. Since then the language of planning documents has changed sharply. Trees are now described as infrastructure, and several cities have promised to raise canopy cover by a fixed amount within a decade."],
        ["B", "The benefits are more than aesthetic. On a hot afternoon the surface temperature of shaded asphalt can be several degrees lower than that of exposed road, which matters in cities where heatwaves are growing longer. Leaves also intercept rain, so sudden storms reach drains more slowly, and they trap some of the particulates produced by traffic. Research on mental health is less conclusive, but residents of greener streets consistently report lower stress. None of this is free: a mature tree needs watering, pruning and, occasionally, replacement."],
        ["C", "Planting is the easy part. The harder work is keeping trees alive for the thirty or forty years they need to mature, which means a maintenance budget agreed at the same time as the planting programme. Cities that have succeeded tend to follow one principle: the right tree in the right place. A species chosen for its tolerance of drought will struggle in a wet, shaded courtyard, and a single species planted along an entire street can be destroyed by one disease. Diversity, planners argue, is insurance."]
      ],
      qs: [
        ["True / False / Not Given", "In the twentieth century, planners generally regarded trees as an essential part of urban infrastructure.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "The 2019 survey found less canopy cover in poorer districts than in the cities as a whole.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Which paragraph?", "Which paragraph explains why a mixture of species is safer than a single one?", ["A", "B", "C"]],
        ["Sentence completion", "Successful cities follow the principle of putting the ______ in the right place.", null],
        ["Short answer, NO MORE THAN TWO WORDS", "What can shade lower by several degrees on a hot afternoon?", null]
      ],
      key: [
        ["1 · FALSE.", "Paragraph A says trees were treated as decoration. The passage says the opposite of the statement."],
        ["2 · TRUE.", "The average was 16 per cent, while the poorest districts were often below ten."],
        ["3 · C.", "Paragraph C warns that one disease can destroy a street planted with a single species."],
        ["4 · right tree.", "The phrase in the text is ‘the right tree in the right place’. Two words, exactly as written."],
        ["5 · surface temperature.", "Paragraph B: the surface temperature of shaded asphalt can be several degrees lower."]
      ],
      why: [
        "<strong>True / False / Not Given</strong> tests the difference between a contradiction and silence. Question 1 contradicts the text; a Not Given answer would need the passage to say nothing about planners at all.",
        "<strong>Paragraph matching</strong> rewards reading for function: which paragraph argues, illustrates or warns?",
        "<strong>Completion</strong> is a copying exercise. The answer is in the passage, spelled exactly as printed.",
        "<strong>Short answer</strong> is where word limits are most often broken. Count the words before you write."
      ]
    });
  }

  /* ---------- 2 ---------- */

  function s2() {
    return page({
      head: "Passage 2 · Rivers under the road",
      lead: "A passage built around a process — burying a river, then uncovering it again. Time references are the thing to track.",
      chips: ["6 questions", "True / False / Not Given", "Matching", "Completion"],
      title: "Bringing rivers back into the daylight",
      paras: [
        ["A", "For most of the nineteenth century a river was an asset: it carried goods, turned mill wheels and supplied water. By the end of it, in many industrial cities, the same river had become a sewer. The solution adopted almost everywhere was to bury it. Engineers built a channel of brick or concrete, laid a road over the top and connected the houses along the route to the new pipe. The river disappeared from maps, and within a generation residents had no idea it was there. In London alone, more than a dozen tributaries of the Thames were covered in this way."],
        ["B", "Covering a river solved the smell and the disease, but it created two problems that only became expensive later. The first is flooding. A buried channel has a fixed capacity, and when a storm delivers more water than it can take, the surplus has nowhere to go but into basements and streets. The second is sewage. Many of these channels also carry wastewater, so a heavy rainfall overwhelms the treatment works and discharges a mixture of rain and sewage into the main river."],
        ["C", "The reverse process — daylighting — began in the 1990s and has spread steadily. Seoul removed an elevated motorway to uncover the Cheonggyecheon, a project that cost hundreds of millions of dollars and now attracts millions of visitors a year. Smaller schemes are more common: a car park in the Netherlands, a shopping street in England, a school playground in the United States. Most involve separating the sewage first, then rebuilding the banks with plants and paths."],
        ["D", "Evidence for the benefits is encouraging but uneven. Measurements in daylighted stretches consistently show lower air temperatures nearby and a rise in the number of bird and insect species. Effects on property prices are harder to separate from the general improvement of a neighbourhood that such a scheme usually accompanies. Planners also warn about displacement: a cleaned-up river can make an area attractive enough to push out the tenants who lived beside it when it was a drain."]
      ],
      qs: [
        ["True / False / Not Given", "Covering rivers was intended to deal with both the smell and the risk of disease.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Every tributary of the Thames was covered during the nineteenth century.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Daylighting projects always earn back their cost through tourism.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Which paragraph?", "Which paragraph explains that burying a river created a cost that appeared only later?", ["A", "B", "C", "D"]],
        ["Sentence completion", "Seoul removed an elevated ______ in order to uncover the Cheonggyecheon.", null],
        ["Short answer, NO MORE THAN ONE WORD", "What must be separated from the water before the banks are rebuilt?", null]
      ],
      key: [
        ["1 · TRUE.", "Paragraph B: covering a river solved the smell and the disease."],
        ["2 · FALSE.", "The passage says more than a dozen tributaries were covered. It does not say all of them were."],
        ["3 · NOT GIVEN.", "Costs are mentioned for Seoul, but the passage never compares cost with tourism income, and never says always."],
        ["4 · B.", "Paragraph B describes flooding and sewage as problems that only became expensive later."],
        ["5 · motorway.", "Paragraph C: Seoul removed an elevated motorway."],
        ["6 · sewage.", "Paragraph C: most schemes involve separating the sewage first."]
      ],
      why: [
        "<strong>Question 3</strong> is the classic trap: the passage gives a cost, so the statement feels supported, but the comparison it asks for is absent. Absent means Not Given, not False.",
        "<strong>Question 2</strong> turns on one word. ‘More than a dozen’ cannot support ‘every’.",
        "<strong>Matching by paragraph</strong> is quicker if you read for the topic sentence of each paragraph before reading the questions in detail."
      ]
    });
  }

  /* ---------- 3 ---------- */

  function s3() {
    return page({
      head: "Passage 3 · Sleep and memory",
      lead: "A science passage where the writer separates what is established from what is uncertain. Both matter for the questions.",
      chips: ["6 questions", "True / False / Not Given", "Multiple choice", "Completion"],
      title: "What sleep is for",
      paras: [
        ["A", "Sleep looks like the most wasteful thing an animal can do: eight hours with no food, no defence and no reproduction. Evolution has preserved it in almost every species studied, from insects to elephants, which is a strong hint that it does something that cannot be done while awake. The explanation that has attracted most attention in the last decade concerns waste. The brain has no lymphatic vessels of the kind that drain the rest of the body, and it appears to use the flow of cerebrospinal fluid during deep sleep to wash out proteins that accumulate between cells."],
        ["B", "A second line of research concerns memory. During sleep the brain replays sequences of activity recorded during the day, and the hippocampus appears to hand them to the cortex for long-term storage. This is why a skill practised in the evening is often slightly better the next morning, and why sleep immediately after studying improves later recall more than extra study does. The process is selective: emotionally significant material is favoured, which may be why an argument is easier to remember than a shopping list."],
        ["C", "What is less certain is how much sleep is enough. Population studies link short sleep with poor health, but they struggle to separate cause from consequence, since illness and stress both disturb sleep. Eight hours has become a norm without much evidence that it suits everybody; some people function well on six, and the range appears to be partly genetic. The quality of sleep, and its regularity, may matter as much as the total."],
        ["D", "The practical advice is unglamorous. Light in the evening delays the release of melatonin, so screens and bright rooms make it harder to fall asleep. Alcohol shortens the time taken to fall asleep but fragments the second half of the night. And a fixed waking time, even at weekends, does more for most people than any supplement sold to improve sleep; the market for those products is large precisely because the simple measures require patience."]
      ],
      qs: [
        ["True / False / Not Given", "Sleep has been observed in nearly all the animals that researchers have examined.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "The brain contains lymphatic vessels similar to those elsewhere in the body.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Multiple choice", "What does the passage say about the eight-hour recommendation?", ["It rests on strong experimental proof", "It suits every healthy adult", "There is little evidence that it suits everyone", "It is the minimum needed for memory"]],
        ["Sentence completion", "During sleep the hippocampus appears to pass sequences of activity to the ______.", null],
        ["Summary completion", "Emotionally significant material is more likely to be ______ by the sleeping brain.", null],
        ["Short answer, NO MORE THAN ONE WORD", "What does light in the evening delay the release of?", null]
      ],
      key: [
        ["1 · TRUE.", "Paragraph A: evolution has preserved sleep in almost every species studied."],
        ["2 · FALSE.", "Paragraph A says the brain has no lymphatic vessels of the kind that drain the rest of the body."],
        ["3 · There is little evidence that it suits everyone.", "Paragraph C: eight hours has become a norm without much evidence that it suits everybody."],
        ["4 · cortex.", "Paragraph B: the hippocampus hands the sequences to the cortex."],
        ["5 · favoured.", "The passage says the process is selective and emotionally significant material is favoured."],
        ["6 · melatonin.", "Paragraph D: light in the evening delays the release of melatonin."]
      ],
      why: [
        "<strong>Multiple choice</strong> options are usually paraphrases, so match meaning rather than words. Only one option can be defended from a named paragraph.",
        "<strong>Summary completion</strong> keeps the grammar of the passage. If you need to change the word’s form, you have probably chosen the wrong word.",
        "Notice the hedging in paragraph C — ‘appears’, ‘may’. Writers who hedge are telling you where certainty ends, and questions often test exactly that line."
      ]
    });
  }

  /* ---------- 4 ---------- */

  function s4() {
    return page({
      head: "Passage 4 · Textile waste",
      lead: "A Y/N/NG set: the question is not whether a fact is true, but whether it matches the writer’s opinion.",
      chips: ["6 questions", "Yes / No / Not Given", "Multiple choice", "Completion"],
      title: "The second life of old clothes",
      paras: [
        ["A", "The average person in a wealthy country now buys roughly twice as many garments as they did twenty years ago and keeps each of them for about half as long. Prices fell because production moved to countries with lower wages, and because retailers learned to design short collections and replenish them within weeks. The result is a system in which a shirt can cost less than a sandwich, and in which most of what is bought is worn a few times before it leaves the wardrobe."],
        ["B", "Collection schemes sound like the answer, and they are certainly popular: banks on street corners, bags through the letterbox, discounts in exchange for old items. In practice, only a small share of what is collected is sold again as clothing in the country where it was donated. The rest is sorted, baled and exported, largely to Africa and South Asia, where it is resold, turned into cleaning cloths, or burned. Several importing countries have begun to restrict the trade, arguing that it has become a channel for waste rather than a source of affordable clothes."],
        ["C", "Recycling fibre is technically possible but chemically awkward. Cotton can be broken down and respun, though the process shortens the fibres and produces a weaker yarn. Polyester can be melted, but most garments are blends of several materials, and separating them is expensive. This is why designers now talk about mono-material clothing: a jacket made of one fibre, with buttons and zips that can be removed in a single motion, is worth more at the end of its life than a cheaper one that cannot be taken apart."],
        ["D", "Policy is moving more slowly than the technology. A handful of countries now require producers to pay towards the collection and sorting of what they put on the market, and one has banned the destruction of unsold stock. Manufacturers say the fees are manageable; campaigners say they are far too low to change design. Both sides agree on the underlying point, which is that the cheapest garment is the one that is worn for years rather than months."]
      ],
      qs: [
        ["Yes / No / Not Given", "The writer regards collection schemes as a sufficient answer to textile waste.", ["YES", "NO", "NOT GIVEN"]],
        ["Yes / No / Not Given", "The writer states that some importing countries now question the second-hand trade.", ["YES", "NO", "NOT GIVEN"]],
        ["Yes / No / Not Given", "The writer believes governments have acted faster than industry expected.", ["YES", "NO", "NOT GIVEN"]],
        ["Multiple choice", "Why does the writer favour mono-material design?", ["It is cheaper to produce", "Blended fabrics are difficult to separate", "It sells better in warm countries", "It needs less cotton"]],
        ["Sentence completion", "Recycling cotton shortens the fibres and produces a weaker ______.", null],
        ["Summary completion", "Most collected clothing is sorted, baled and ______ to other countries.", null]
      ],
      key: [
        ["1 · NO.", "‘Collection schemes sound like the answer’ is immediately undercut: only a small share is sold again as clothing. The writer does not treat them as sufficient."],
        ["2 · YES.", "Paragraph B: several importing countries have begun to restrict the trade."],
        ["3 · NO.", "Paragraph D opens with ‘Policy is moving more slowly than the technology’ — the opposite."],
        ["4 · Blended fabrics are difficult to separate.", "Paragraph C gives separating blends as the expensive problem that mono-material design avoids."],
        ["5 · yarn.", "Paragraph C: the process produces a weaker yarn."],
        ["6 · exported.", "Paragraph B: the rest is sorted, baled and exported."]
      ],
      why: [
        "<strong>Yes / No / Not Given</strong> asks about the writer’s claims, not about the world. Never bring outside knowledge into this question type.",
        "If the passage gives a reason for a preference, the correct multiple-choice option is usually that reason, lightly reworded.",
        "Completing a summary paragraph means tracking the same idea from the passage into a shorter sentence. Read the whole summary before filling any gap."
      ]
    });
  }

  /* ---------- 5 ---------- */

  function s5() {
    return page({
      head: "Passage 5 · Adult language learning",
      lead: "An argument passage. The writer’s position is more interesting than the individual facts, and the questions know it.",
      chips: ["6 questions", "True / False / Not Given", "Multiple choice", "Completion"],
      title: "Learning a language after thirty",
      paras: [
        ["A", "The idea that a language must be learned before adolescence is one of the most repeated claims in education, and it rests on a real observation: children who move to a new country usually end up sounding like natives, while adults rarely do. Pronunciation is where the advantage is clearest. But the claim is often extended to grammar and vocabulary, where the evidence is much weaker, and where adult learners in fact reach high levels faster than children do."],
        ["B", "The reason is time, not talent. A child in a new country receives thousands of hours of simple, repeated, context-rich input, and is not embarrassed by mistakes. An adult studying for an hour a week receives perhaps fifty hours a year. When researchers compare learners who have had the same number of hours, the adult advantage largely disappears, and in reading and writing adults are usually ahead, because they already know how to study."],
        ["C", "What adults bring is knowledge of how language works: that words have categories, that sentences have structure, that a verb may change its form. This helps with grammar and slows down pronunciation, because an adult tends to hear a new sound through the categories of the first language. It is possible to improve pronunciation with training, but the improvement is usually modest and requires sustained attention to sounds that the learner’s ear has learned to ignore."],
        ["D", "The practical conclusions are therefore modest and encouraging. Regular, frequent contact matters more than long sessions: twenty minutes a day beats three hours on Sunday. Input slightly above the current level, with meaning that can be guessed, does most of the work. And speaking early, badly, to somebody who will not laugh, is more useful than waiting until the grammar is complete, since the grammar is unlikely ever to feel complete."]
      ],
      qs: [
        ["True / False / Not Given", "Adults who learn a second language usually develop native-like pronunciation.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Children learn faster than adults mainly because of a natural talent for language.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Multiple choice", "Why does the writer focus on pronunciation?", ["It is the area where children’s advantage is clearest", "It is the easiest skill to measure", "Adults cannot improve it at all", "It matters most in examinations"]],
        ["Sentence completion", "Adults tend to hear a new sound through the categories of their ______ language.", null],
        ["Summary completion", "Twenty minutes a day is more effective than three hours once a ______.", null],
        ["Summary completion", "Learners should begin ______ early, even if their grammar is not complete.", null]
      ],
      key: [
        ["1 · FALSE.", "Paragraph A: adults rarely end up sounding like natives."],
        ["2 · NOT GIVEN.", "The passage attributes the child’s progress to hours of input, and explicitly says ‘the reason is time, not talent’. It does not discuss a talent explanation as the main cause."],
        ["3 · It is the area where children’s advantage is clearest.", "Paragraph A: ‘Pronunciation is where the advantage is clearest.’"],
        ["4 · first.", "Paragraph C: categories of the first language."],
        ["5 · week.", "Paragraph D: twenty minutes a day beats three hours on Sunday — once a week."],
        ["6 · speaking.", "Paragraph D: speaking early, badly, is more useful than waiting."]
      ],
      why: [
        "Question 2 is a useful reminder that <strong>Not Given</strong> can look like a contradiction. The passage denies that talent is the <em>reason</em>, but it never claims talent does not exist. Read the statement word by word.",
        "Completing a summary often requires a word from a different paragraph than the one where you found the idea. Follow the meaning, not the page.",
        "For multiple choice, eliminate options that are true in general but not stated here. Only one option is traceable to the text."
      ]
    });
  }

  /* ---------- 6 ---------- */

  function s6() {
    return page({
      head: "Passage 6 · The repair movement",
      lead: "A passage with a clear structure: how things changed, who responded, what the law did, what design is doing now.",
      chips: ["6 questions", "True / False / Not Given", "Matching", "Multiple choice"],
      title: "Why repair is back on the agenda",
      paras: [
        ["A", "In the decades after the Second World War, household goods were built to be repaired. A radio came with a circuit diagram, a vacuum cleaner with a list of spare parts, and a cobbler, a tailor and a television repairman were ordinary features of a high street. The change came gradually and was driven by design as much as by price: sealed units, glued casings, software that refuses to accept a replacement part, and batteries that cannot be removed without destroying the product."],
        ["B", "The response began at the margins. Repair cafés — volunteer sessions in libraries and community halls, where people bring broken objects and are helped to fix them — started in the Netherlands in 2009 and now number in the thousands across Europe. Their organisers report that roughly two-thirds of items are saved from the bin, and that the most common repairs involve lamps, vacuum cleaners, coffee machines and bicycles. The value is as much social as environmental: the sessions are one of the few places where strangers teach each other a practical skill."],
        ["C", "Legislation has followed. Rules introduced in the European Union require manufacturers of certain appliances to supply spare parts for up to a decade and to make repair information available to independent workshops. The rules do not cover everything, and they do not cap the price of a part, which campaigners say is where the real obstacle lies: a spare motor that costs as much as a new machine is not an invitation to repair."],
        ["D", "Designers have noticed. Products that can be opened with a single screwdriver, batteries held by screws rather than glue, and phones with published repair manuals have appeared and sell reasonably well. The economic logic is straightforward on paper — the labour of repair is expensive in rich countries, so the case rests on parts becoming cheaper and products becoming more modular. Whether that happens at scale is still an open question, but the direction of travel has changed."]
      ],
      qs: [
        ["True / False / Not Given", "Household goods made after the war were generally designed to be repaired.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "The first repair cafés were set up in the Netherlands.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "European rules set a maximum price for spare parts.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Which paragraph?", "Which paragraph mentions a social benefit of repairing rather than a material one?", ["A", "B", "C", "D"]],
        ["Sentence completion", "Some products can now be opened with a single ______.", null],
        ["Multiple choice", "What does the passage identify as the main obstacle to repair in rich countries?", ["A shortage of repair shops", "Public indifference", "The cost of labour and parts compared with new goods", "A lack of repair manuals"]]
      ],
      key: [
        ["1 · TRUE.", "Paragraph A: in the decades after the war, household goods were built to be repaired."],
        ["2 · TRUE.", "Paragraph B: repair cafés started in the Netherlands in 2009."],
        ["3 · FALSE.", "Paragraph C says the rules do not cap the price of a part."],
        ["4 · B.", "Paragraph B: the value is as much social as environmental; strangers teach each other."],
        ["5 · screwdriver.", "Paragraph D: products that can be opened with a single screwdriver."],
        ["6 · The cost of labour and parts compared with new goods.", "Paragraph D: labour is expensive in rich countries, so the case rests on cheaper parts and modular products."]
      ],
      why: [
        "Question 4 asks for a <em>social</em> benefit. Paragraph B also lists environmental ones, so read the whole paragraph before choosing.",
        "A paragraph-matching answer can be a single sentence, not the paragraph’s main idea. Locate the sentence, then confirm nothing else fits better.",
        "In multiple choice, the correct option often combines two halves of a sentence from different lines. Join them by meaning."
      ]
    });
  }

  /* ---------- 7 ---------- */

  function s7() {
    return page({
      head: "Passage 7 · Mapping the seabed",
      lead: "A technology passage where method decides the answer. Ask yourself which technique each question is about.",
      chips: ["6 questions", "True / False / Not Given", "Multiple choice", "Completion"],
      title: "The unmapped half of the planet",
      paras: [
        ["A", "We have better maps of Mars than of our own ocean floor. The reason is water: radar and light do not travel far through it, so the deep seabed has to be measured by sound. Modern surveys use multibeam sonar, a fan of sound pulses that sweeps the sea floor and returns a depth for each point. The results are detailed enough to show individual boulders, but a ship can only cover a limited strip at a time, and the ocean is vast."],
        ["B", "An earlier technique produced the maps most of us have seen. Satellites measure tiny variations in the height of the sea surface, which bulge over mountains on the seabed and dip over trenches, and these measurements can be converted into a rough picture of the topography below. The picture is useful for ocean currents and for geology, but its resolution is measured in kilometres, not metres. Only about a quarter of the seabed has been surveyed directly at a useful scale."],
        ["C", "The gap matters for practical reasons. Undersea cables carry almost all international internet traffic, and their routes are planned with whatever maps exist. Tsunami models depend on the shape of the sea floor near coastlines, where a ridge can focus a wave onto one bay and spare the next. Fisheries managers need to know where a trawl can be dragged without destroying coral that may take centuries to recover."],
        ["D", "The project to close the gap, an international collaboration called Seabed 2030, relies on ships of opportunity: research vessels, survey ships and even yachts that already cross the ocean, fitted with sonar and asked to record as they go. The data are pooled and released freely. Progress has been faster than expected, mainly because charts that were once held privately or by navies are now shared, but complete coverage by the end of the decade remains ambitious."]
      ],
      qs: [
        ["True / False / Not Given", "Radar is widely used to map the deep ocean floor.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Satellite measurements show the seabed in more detail than multibeam sonar.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Every navy has agreed to release its survey data.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Multiple choice", "Why does the passage mention tsunami models?", ["To show that seabed shape affects where a wave strikes", "To explain how sonar works", "To argue that coastal cities should move", "To criticise satellite mapping"]],
        ["Sentence completion", "Undersea ______ carry almost all international internet traffic.", null],
        ["Sentence completion", "The international project aims for complete coverage by the end of the ______.", null]
      ],
      key: [
        ["1 · FALSE.", "Paragraph A: radar and light do not travel far through water, so the seabed is measured by sound."],
        ["2 · FALSE.", "Paragraph B: satellite resolution is measured in kilometres, not metres."],
        ["3 · NOT GIVEN.", "The passage says some charts once held privately or by navies are now shared. It says nothing about every navy agreeing."],
        ["4 · To show that seabed shape affects where a wave strikes.", "Paragraph C: a ridge can focus a wave onto one bay and spare the next."],
        ["5 · cables.", "Paragraph C, first sentence."],
        ["6 · decade.", "Paragraph D: complete coverage by the end of the decade remains ambitious."]
      ],
      why: [
        "Two techniques in one passage is a common source of error. Before answering, decide whether the question refers to sonar or to satellites.",
        "‘Not Given’ frequently hides behind words like <em>every</em> and <em>all</em>. The passage rarely makes universal claims, and statements that do are usually wrong or unsupported.",
        "Completion answers are almost always nouns. Check that the noun you choose fits the grammar of the gap."
      ]
    });
  }

  /* ---------- 8 ---------- */

  function s8() {
    return page({
      head: "Passage 8 · Museums and their objects",
      lead: "A cultural passage with an argument running underneath the description. Separate the facts from the writer’s view.",
      chips: ["6 questions", "True / False / Not Given", "Yes / No / Not Given", "Completion"],
      title: "What museums are for",
      paras: [
        ["A", "The public museum is a nineteenth-century invention, and its original purpose was instruction as much as delight. Objects were arranged by type — all the minerals together, all the beetles, all the coins — in cases that filled every wall, with labels giving a name and a date. The visitor was expected to be impressed by the completeness of the collection, and the curator’s job was to add to it."],
        ["B", "That arrangement has largely gone. Modern displays are organised around questions rather than categories, and a single room may mix a painting, a tool and a recording to make a point about trade or migration. Labels have grown longer and are written in plainer language. The change reflects a different view of the visitor, who is now assumed to want an explanation rather than a catalogue, and who may be visiting with children and limited time."],
        ["C", "The most difficult argument concerns where the objects came from. Many collections were assembled during colonial periods, in circumstances that were not always lawful and rarely consensual. Requests for return have intensified, and responses have varied from immediate agreement to long delays justified by conservation or by the absence of a suitable museum in the country of origin. The debate has changed practice even where nothing has been returned: acquisition policies are stricter, and provenance research is now a normal part of curatorial work."],
        ["D", "Meanwhile the blockbuster exhibition has become the commercial centre of the sector, with timed tickets, merchandise and crowds that make quiet looking impossible. Digitisation was supposed to solve this by putting collections online, and it has widened access enormously, but a photograph of an object is not the object. Most directors now describe their institutions as having two audiences, one in the building and one on a screen, with different needs and, increasingly, different budgets."]
      ],
      qs: [
        ["True / False / Not Given", "Early public museums arranged objects according to their type.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Modern museum labels are shorter than nineteenth-century ones.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Yes / No / Not Given", "The writer believes digitisation has fully replaced the experience of seeing an object.", ["YES", "NO", "NOT GIVEN"]],
        ["Which paragraph?", "Which paragraph discusses the origins of museum collections?", ["A", "B", "C", "D"]],
        ["Multiple choice", "What does the writer suggest about requests for the return of objects?", ["They have mostly been refused", "Responses to them have been inconsistent", "They have stopped", "They concern only paintings"]],
        ["Sentence completion", "Research into an object’s history is known as ______ research.", null]
      ],
      key: [
        ["1 · TRUE.", "Paragraph A: objects were arranged by type."],
        ["2 · FALSE.", "Paragraph B: labels have grown longer."],
        ["3 · NO.", "Paragraph D: a photograph of an object is not the object. The writer values digitisation but denies that it replaces presence."],
        ["4 · C.", "Paragraph C discusses how collections were assembled during colonial periods."],
        ["5 · Responses to them have been inconsistent.", "Paragraph C: responses varied from immediate agreement to long delays."],
        ["6 · provenance.", "Paragraph C, last sentence."]
      ],
      why: [
        "True/False and Yes/No questions can appear in the same passage. Answer each according to its own instruction; the words are not interchangeable.",
        "For <strong>Yes / No / Not Given</strong>, locate the writer’s evaluative sentence. Description is neutral, so it rarely answers this type.",
        "Question 5 has a distractor in the passage for almost every wrong option. ‘Mostly refused’ and ‘stopped’ are plausible, and both are unsupported."
      ]
    });
  }

  /* ---------- 9 ---------- */

  function s9() {
    return page({
      head: "Passage 9 · The price of coffee",
      lead: "An economics passage built on a simple question — who gets the money? Follow the chain from grower to cup.",
      chips: ["6 questions", "True / False / Not Given", "Multiple choice", "Completion"],
      title: "What you pay for in a cup of coffee",
      paras: [
        ["A", "The beans in an espresso typically account for a small fraction of what the customer pays — often less than a tenth. The rest goes to rent, wages, milk, equipment, energy, tax and the company’s margin. This is why the price of a coffee varies so little between shops in the same city selling very different beans, and varies so much between a station concourse and a side street two hundred metres away."],
        ["B", "Cafés are expensive to run because they sell time as well as liquid. A table occupied by one person with a laptop for two hours earns the price of a single drink, while the same table could serve four couples. Operators respond by making the space comfortable enough to attract custom and uncomfortable enough to discourage people from staying: the height of the stools, the absence of plugs, the music. The economics of a café are therefore partly the economics of furniture."],
        ["C", "At the other end of the chain, the price of green coffee is volatile. A frost in Brazil or a drought in Vietnam can move the world price by half within a year, and smallholders — who grow most of the world’s coffee — have little ability to absorb the shock. Certification schemes promise a minimum price and a premium, and studies generally find that they raise incomes where they operate. They cover, however, a minority of producers, and they cannot protect a farmer whose crop fails entirely."],
        ["D", "For the consumer, the practical consequence is that the difference between a cheap and an expensive coffee is mostly not the coffee. It is the rent, the labour and the atmosphere. That is not an argument against paying more; it is an argument for knowing what is being paid for, and for noticing that the person who grew the beans is usually the one with the least power to set the price."]
      ],
      qs: [
        ["True / False / Not Given", "The beans usually make up the largest part of the price of a coffee.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Coffee prices in different shops in one city tend to be fairly similar.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Certification schemes cover most of the world’s coffee producers.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Multiple choice", "Why does the writer discuss furniture?", ["To show that cafés manage how long customers stay", "To explain the cost of building a café", "To criticise modern design", "To compare cafés with restaurants"]],
        ["Sentence completion", "A frost in Brazil or a drought in Vietnam can move the world price of ______ coffee.", null],
        ["Sentence completion", "The person who grows the beans has the least power to set the ______.", null]
      ],
      key: [
        ["1 · FALSE.", "Paragraph A: beans often account for less than a tenth of the price."],
        ["2 · TRUE.", "Paragraph A: the price varies so little between shops in the same city."],
        ["3 · FALSE.", "Paragraph C: the schemes cover a minority of producers."],
        ["4 · To show that cafés manage how long customers stay.", "Paragraph B explains stools, plugs and music as tools for controlling dwell time."],
        ["5 · green.", "Paragraph C: the price of green coffee is volatile."],
        ["6 · price.", "Paragraph D, final sentence."]
      ],
      why: [
        "Question 1 reverses the passage: beans are the <em>smallest</em> element, not the largest. ‘Largest’ and ‘smallest’ are the most common reversal pair in this question type.",
        "The correct multiple-choice answer is usually the passage’s purpose, not its example. Furniture is an example of a purpose stated one sentence earlier.",
        "Completion questions about numbers keep the number’s partner word — tenth, half, quarter. Read the gap’s sentence back to check it is grammatical."
      ]
    });
  }

  /* ---------- 10 ---------- */

  function s10() {
    return page({
      head: "Passage 10 · Cities without cars",
      lead: "A policy passage with cases, mechanisms and objections. Notice that the writer never simply praises the schemes.",
      chips: ["6 questions", "True / False / Not Given", "Multiple choice", "Completion"],
      title: "Taking cars out of the centre",
      paras: [
        ["A", "Pontevedra, a city in north-west Spain, removed cars from most of its historic centre in stages beginning in 1999. There was no new metro and no bypass tunnel; the measures were parking removal, lower speed limits in the surrounding streets, and a car park on the edge of the centre. Traffic in the core fell by roughly two-thirds, and the city reports that retail activity in the pedestrian area grew while the population stopped declining."],
        ["B", "Ghent took a different route. In 2017 the city divided its centre into sectors and changed the one-way system so that a car could not pass from one sector to another without leaving the ring. Residents could apply for exemptions; visitors could not. Critics predicted empty shops and angry drivers. Within a year, use of the ring road had risen modestly, air quality at street level had improved, and the number of people cycling had increased by a quarter."],
        ["C", "The common ingredient in these cases is not hostility to cars but the removal of parking. A single parking space occupies about twelve square metres that could hold a bench, a tree and four bicycles, and it earns the city very little. When spaces are taken away, drivers do not usually abandon the journey; they change it, or they go somewhere else, which is why the effect is strongest when the change covers a whole area rather than one street."],
        ["D", "The objections deserve attention. Traders fear losing customers who arrive by car, and some studies do find a short dip in takings during construction. Disabled people and people with small children are less able to walk or cycle, and a scheme that ignores them is unfair. The cities that have managed the transition best kept delivery access, provided frequent buses, and made exemptions easy to obtain and hard to abuse."]
      ],
      qs: [
        ["True / False / Not Given", "Pontevedra built a new metro before removing cars from its centre.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Visitors to Ghent could apply for an exemption from the traffic restrictions.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["True / False / Not Given", "Removing parking has a greater effect when it covers a wide area.", ["TRUE", "FALSE", "NOT GIVEN"]],
        ["Multiple choice", "What does the writer identify as the measure the successful cities share?", ["Banning cars by law", "Removing parking spaces", "Building ring roads", "Subsidising bicycles"]],
        ["Sentence completion", "Ghent divided its centre into ______ and changed the one-way system.", null],
        ["Summary completion", "Cities that managed the change well kept ______ access and provided frequent buses.", null]
      ],
      key: [
        ["1 · FALSE.", "Paragraph A: there was no new metro and no bypass tunnel."],
        ["2 · FALSE.", "Paragraph B: residents could apply for exemptions; visitors could not."],
        ["3 · TRUE.", "Paragraph C: the effect is strongest when the change covers a whole area rather than one street."],
        ["4 · Removing parking spaces.", "Paragraph C: the common ingredient is the removal of parking."],
        ["5 · sectors.", "Paragraph B: the city divided its centre into sectors."],
        ["6 · delivery.", "Paragraph D: the best-managed transitions kept delivery access."]
      ],
      why: [
        "Question 3 paraphrases a comparative sentence: ‘strongest when the change covers a whole area’. Find the comparison before deciding true or false.",
        "Policy passages often include objections. Questions may test those objections as if they were the writer’s opinion, so check who is speaking.",
        "For the final summary, read the gap in its sentence first, predict the type of word, then search the passage for that idea."
      ]
    });
  }

  IELTS.register({
    id: "reading",
    name: "Reading",
    label: "Reading · Academic",
    levels: null,
    groups: {
      all: [
        { icon: "🌳", title: "Passage 1 · Urban trees", view: s1 },
        { icon: "🌊", title: "Passage 2 · Rivers under the road", view: s2 },
        { icon: "🌙", title: "Passage 3 · Sleep and memory", view: s3 },
        { icon: "👕", title: "Passage 4 · Textile waste", view: s4 },
        { icon: "🗣️", title: "Passage 5 · Adult language learning", view: s5 },
        { icon: "🔧", title: "Passage 6 · The repair movement", view: s6 },
        { icon: "🗺️", title: "Passage 7 · Mapping the seabed", view: s7 },
        { icon: "🏛️", title: "Passage 8 · Museums and their objects", view: s8 },
        { icon: "☕", title: "Passage 9 · The price of coffee", view: s9 },
        { icon: "🚶", title: "Passage 10 · Cities without cars", view: s10 }
      ]
    }
  });
})(window.IELTS);
