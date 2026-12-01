/* IELTS — Writing vocabulary: the hundred words that carry a Task 1 report and the
   hundred that carry a Task 2 essay. Synonyms and a model sentence sit behind a tap. */
(function (IELTS) {
  const { chips, check, note } = IELTS.h;

  const FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";

  function paper(w, h, inner, label) {
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" font-family="${FONT}">` +
      `<rect width="${w}" height="${h}" fill="#ffffff"/>` + inner + `</svg>`;
  }

  /* ---------- Task 1: the four shapes a line can take ---------- */

  function panel(x, y, w, h, title, tag, shape) {
    const padL = 12, padR = 12, top = 12, bot = 30;
    const X = function (p) { return (x + padL + p * (w - padL - padR)).toFixed(1); };
    const Y = function (v) { return (y + top + (1 - v) * (h - top - bot)).toFixed(1); };
    const pts = shape.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ");
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#fff" stroke="#e3e3e7"/>` +
      `<polyline points="${pts}" fill="none" stroke="#0071e3" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<line x1="${x + padL}" y1="${(y + h - bot).toFixed(1)}" x2="${x + w - padR}" y2="${(y + h - bot).toFixed(1)}" stroke="#ececf0"/>` +
      `<text x="${x + padL}" y="${y + h - 11}" font-size="10.5" font-weight="700" fill="#1d1d1f">${title}</text>` +
      `<text x="${x + w - padR}" y="${y + h - 11}" font-size="9" text-anchor="end" fill="#8e8e93">${tag}</text>`;
  }

  function shapesFigure() {
    let s = "";
    s += panel(8, 8, 372, 112, "Rise", "climb · grow · surge", [[0, .12], [.28, .34], [.55, .6], [.78, .7], [1, .95]]);
    s += panel(400, 8, 372, 112, "Fall", "decline · drop · plummet", [[0, .9], [.25, .72], [.5, .55], [.75, .3], [1, .1]]);
    s += panel(8, 128, 372, 112, "Level off", "plateau · stabilise", [[0, .28], [.3, .78], [.65, .78], [1, .78]]);
    s += panel(400, 128, 372, 112, "Fluctuate", "hover · oscillate", [[0, .45], [.18, .82], [.36, .34], [.54, .72], [.72, .26], [1, .58]]);
    return paper(780, 248, s, "Four line shapes: rise, fall, level off and fluctuate");
  }

  /* ---------- Task 1: the same figures said as a share ---------- */

  function ladderFigure() {
    const rows = [
      ["a tiny fraction", "4%", .04],
      ["a small minority", "16%", .16],
      ["almost a quarter", "24%", .24],
      ["exactly a quarter", "25%", .25],
      ["nearly a third", "32%", .32],
      ["just under a half", "49%", .49],
      ["exactly a half", "50%", .50],
      ["just over three quarters", "77%", .77],
      ["a very large proportion", "89%", .89]
    ];
    const rowH = 27, top = 26, H = top + rows.length * rowH + 6;
    let s = `<text x="8" y="15" font-size="10.5" font-weight="700" fill="#1d1d1f">One number, several ways to say it</text>`;
    rows.forEach(function (r, i) {
      const y = top + i * rowH, barX = 214, barW = 464;
      s += `<text x="8" y="${y + 13}" font-size="10" fill="#555">${r[0]}</text>`;
      s += `<rect x="${barX}" y="${y + 3}" width="${barW}" height="14" rx="7" fill="#f0f0f3"/>`;
      s += `<rect x="${barX}" y="${y + 3}" width="${Math.round(barW * r[2])}" height="14" rx="7" fill="#0071e3"/>`;
      s += `<text x="${780 - 8}" y="${y + 14}" font-size="10" font-weight="600" text-anchor="end" fill="#1d1d1f">${r[1]}</text>`;
    });
    return paper(780, H, s, "Bar ladder showing 4, 16, 24, 25, 32, 49, 50, 77 and 89 per cent with their wording");
  }

  /* ---------- Task 2: the shape of a 280-word essay ---------- */

  function essayMap() {
    const boxes = [
      ["Introduction", ["Paraphrase the question.", "State your position in", "one clear sentence."]],
      ["Body 1", ["First reason. Explain", "how it works, then give", "one specific example."]],
      ["Body 2", ["The other view, or a", "second reason. Answer", "the objection."]],
      ["Conclusion", ["Restate the position", "in new words. No new", "ideas."]]
    ];
    const w = 170, gap = 17, y = 58, h = 106;
    let s = `<text x="8" y="24" font-size="10.5" font-weight="700" fill="#1d1d1f">Four paragraphs, four jobs</text>`;
    s += `<text x="772" y="24" font-size="9" text-anchor="end" fill="#8e8e93">260–290 words · 40 minutes</text>`;
    boxes.forEach(function (b, i) {
      const x = 8 + i * (w + gap);
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${i === 0 || i === 3 ? "#f2f6fc" : "#ffffff"}" stroke="${i === 0 || i === 3 ? "#cfe0f6" : "#e3e3e7"}"/>`;
      s += `<text x="${x + 13}" y="${y + 25}" font-size="10.5" font-weight="700" fill="#1d1d1f">${b[0]}</text>`;
      b[1].forEach(function (line, k) {
        s += `<text x="${x + 13}" y="${y + 44 + k * 14}" font-size="9.5" fill="#555">${line}</text>`;
      });
      if (i < boxes.length - 1) {
        const ax = x + w + 3, ay = y + h / 2;
        s += `<line x1="${ax}" y1="${ay}" x2="${ax + gap - 6}" y2="${ay}" stroke="#c7c7cc" stroke-width="1.4"/>`;
        s += `<polyline points="${ax + gap - 10},${ay - 3} ${ax + gap - 5},${ay} ${ax + gap - 10},${ay + 3}" fill="none" stroke="#c7c7cc" stroke-width="1.4"/>`;
      }
    });
    s += `<text x="8" y="${y + h + 26}" font-size="9.5" fill="#8e8e93">Every paragraph answers the question; none repeats the previous one in different words.</text>`;
    return paper(780, y + h + 40, s, "Essay map: introduction, body one, body two, conclusion");
  }

  /* ---------------- Task 1 vocabulary ---------------- */

  const T1 = [
    ["Rise"],
    ["rise", "verb", "to go up in number or level", ["climb", "grow", "increase", "go up", "surge"], "Spending on housing rose from £320 to £410 a week."],
    ["increase", "verb / noun", "to become larger in number or amount", ["grow", "expand", "climb", "go up", "rise"], "The number of visitors increased by 18% over the decade."],
    ["climb", "verb", "to rise steadily over a period", ["rise", "go up", "edge up", "grow"], "Rents climbed steadily from €700 to €1,050."],
    ["grow", "verb", "to become larger over time", ["expand", "increase", "rise", "develop"], "Online news grew from 8% to 55% of the total."],
    ["surge", "verb / noun", "to rise suddenly and strongly", ["soar", "rocket", "jump", "shoot up", "leap"], "Demand for electricity surged in the final quarter."],
    ["soar", "verb", "to rise very quickly to a high level", ["rocket", "surge", "skyrocket", "shoot up"], "Ticket prices soared once the festival became popular."],
    ["jump", "verb / noun", "to rise by a large amount in one step", ["leap", "surge", "shoot up", "spike"], "Car ownership jumped from 350 to 520 per 1,000 people."],
    ["double", "verb", "to become twice as large", ["grow twofold", "multiply by two", "increase by 100%"], "The figure more than doubled between 2000 and 2020."],
    ["treble", "verb", "to become three times as large", ["triple", "grow threefold", "multiply by three"], "Renewable capacity trebled in a single decade."],
    ["peak", "verb / noun", "to reach the highest point", ["top out", "reach a high", "climax"], "Unemployment peaked at 11.6% in 2010."],
    ["overtake", "verb", "to pass a rival and move higher", ["surpass", "go past", "move ahead of", "outstrip"], "Amandine overtook Mari in 2006 and never lost the lead."],
    ["exceed", "verb", "to be greater than a figure", ["surpass", "be higher than", "go beyond", "outstrip"], "Spending exceeded £500 million for the first time."],
    ["recover", "verb", "to return to an earlier level", ["rebound", "bounce back", "pick up", "rally"], "Visits recovered to 1.9 million after the fall of 2020."],
    ["gain", "verb / noun", "to increase by an amount", ["add", "put on", "rise by", "increase by"], "The company gained 12,000 customers in a year."],

    ["Fall"],
    ["fall", "verb / noun", "to go down in number or level", ["drop", "decline", "decrease", "go down", "dip"], "Sales fell by a fifth between 2015 and 2020."],
    ["decline", "verb / noun", "to become gradually less", ["fall", "decrease", "drop", "diminish", "slip"], "Newspaper sales declined steadily for fifteen years."],
    ["drop", "verb / noun", "to fall, often quickly", ["fall", "decline", "dip", "slide", "plunge"], "Attendance dropped to 1.1 million in 2020."],
    ["decrease", "verb / noun", "to become smaller in number", ["fall", "reduce", "decline", "lessen", "shrink"], "Water use decreased by 14% after the campaign."],
    ["plummet", "verb", "to fall very fast and very far", ["plunge", "dive", "crash", "tumble", "nosedive"], "Visitor numbers plummeted from 40 million to 28 million."],
    ["plunge", "verb", "to fall suddenly", ["plummet", "dive", "drop sharply", "slump"], "Exports plunged in the second quarter."],
    ["slump", "verb / noun", "to fall suddenly and by a lot", ["plunge", "plummet", "drop", "collapse"], "Spending slumped to its lowest level in a decade."],
    ["dip", "verb / noun", "to fall slightly and briefly", ["drop slightly", "slip", "edge down", "decline"], "Prices dipped in June before rising again."],
    ["halve", "verb", "to fall to half of an earlier figure", ["cut in half", "reduce by half", "fall by 50%"], "Receipts almost halved, from $60.5 billion to $33 billion."],
    ["shrink", "verb", "to become smaller in size or amount", ["contract", "reduce", "decrease", "narrow"], "The gap between the two cities shrank to €50."],
    ["collapse", "verb / noun", "to fall suddenly and completely", ["crash", "plummet", "tumble", "nosedive"], "Income collapsed after the factory closed."],
    ["diminish", "verb", "to become gradually smaller", ["decline", "decrease", "shrink", "lessen"], "The share of coal diminished year by year."],
    ["slide", "verb / noun", "to fall gradually and steadily", ["slip", "decline", "drift down", "fall"], "Recycling rates slid from 52% to 44%."],
    ["bottom out", "phrase", "to reach the lowest point and stop falling", ["hit bottom", "reach a low", "flatten at the bottom"], "Sales bottomed out at 40,000 in 2008 and then rose."],

    ["Stability and fluctuation"],
    ["remain", "verb", "to stay at the same level", ["stay", "hold", "keep", "continue to be"], "Nuclear remained at about 14% throughout."],
    ["level off", "phrase", "to stop rising or falling and stay flat", ["plateau", "flatten out", "stabilise", "even out"], "Growth levelled off after 2018."],
    ["plateau", "verb / noun", "to stay at one level after a change", ["level off", "flatten out", "stabilise"], "Cycling reached a plateau in the second half of the period."],
    ["stabilise", "verb", "to become steady", ["level off", "settle", "steady", "even out"], "Prices stabilised at around €1,400 a month."],
    ["fluctuate", "verb", "to move up and down repeatedly", ["vary", "oscillate", "swing", "waver"], "The price of goods fluctuated during the first quarter."],
    ["hover", "verb", "to stay around one level", ["stay around", "sit at", "float", "linger"], "Mari's takings hovered between $80,000 and $92,000."],
    ["oscillate", "verb", "to keep changing between two levels", ["swing", "fluctuate", "alternate", "seesaw"], "Passenger numbers oscillate through the working day."],
    ["steady", "adjective", "not changing much", ["stable", "constant", "consistent", "even"], "There was steady growth in museum visits from 2000."],
    ["constant", "adjective", "staying the same over time", ["steady", "stable", "unchanging", "uniform"], "Expenditure remained constant for six months."],
    ["remain unchanged", "phrase", "to stay exactly the same", ["stay the same", "hold steady", "be unchanged"], "The nuclear share remained unchanged at 14%."],
    ["even out", "phrase", "to become equal or level", ["level off", "balance out", "become even"], "The difference between the two lines evened out by 2024."],
    ["volatile", "adjective", "changing suddenly and often", ["unstable", "erratic", "unpredictable", "variable"], "Nickel was by far the most volatile of the three metals."],

    ["Speed and degree"],
    ["sharply", "adverb", "suddenly and by a large amount", ["dramatically", "steeply", "abruptly", "rapidly"], "Consumption fell sharply after 2010."],
    ["dramatically", "adverb", "by a very large amount", ["sharply", "hugely", "markedly", "substantially"], "The demand for new houses dramatically increased in 2002."],
    ["significantly", "adverb", "by an amount large enough to matter", ["considerably", "noticeably", "substantially", "markedly"], "Journey times improved significantly after the new lane opened."],
    ["substantially", "adverb", "by a large amount", ["considerably", "significantly", "greatly", "markedly"], "Visits rose substantially in the final five years."],
    ["considerably", "adverb", "by a fairly large amount", ["significantly", "substantially", "noticeably", "markedly"], "The gap between the regions narrowed considerably."],
    ["gradually", "adverb", "slowly, over a period of time", ["steadily", "slowly", "progressively", "bit by bit"], "The share of gas declined gradually to 21%."],
    ["steadily", "adverb", "at a regular, even rate", ["gradually", "consistently", "continuously", "evenly"], "Rents climbed steadily to €1,500."],
    ["slightly", "adverb", "by a small amount", ["marginally", "a little", "modestly", "faintly"], "The art gallery attracted slightly fewer visitors."],
    ["marginally", "adverb", "by a very small amount", ["slightly", "barely", "minimally", "a shade"], "Copper rose marginally in October."],
    ["moderately", "adverb", "by a medium amount", ["fairly", "somewhat", "reasonably", "gently"], "The price of oil moderately increased during the quarter."],
    ["rapidly", "adverb", "very quickly", ["fast", "swiftly", "speedily", "sharply"], "The population of the city grew rapidly after 1990."],
    ["steeply", "adverb", "at a sharp angle; very fast", ["sharply", "abruptly", "dramatically", "precipitously"], "Earnings rose steeply in 2007 and 2008."],

    ["Comparison and contrast"],
    ["compared with", "phrase", "used to set two figures side by side", ["in comparison with", "relative to", "set against"], "Compared with 2010, rents were two thirds higher."],
    ["whereas", "conjunction", "used to contrast two facts", ["while", "in contrast", "but"], "Coal fell to 28%, whereas renewables rose to the same figure."],
    ["while", "conjunction", "used to contrast two facts", ["whereas", "although", "whilst"], "Amandine grew quickly, while Mari lost half its income."],
    ["in contrast", "phrase", "used to show a clear difference", ["by contrast", "on the other hand", "conversely"], "In contrast, the science museum more than doubled its visits."],
    ["twice as", "phrase", "two times the amount", ["double the", "two times as"], "Brazilians spent twice as long at the beach as the Chinese."],
    ["half as", "phrase", "50% of the amount", ["50% of", "half the"], "Kyoto carries half as many passengers as Paris."],
    ["the highest", "phrase", "the largest figure on the chart", ["the greatest", "the most", "the peak"], "Germany had the highest recycling rate at 67%."],
    ["the lowest", "phrase", "the smallest figure on the chart", ["the least", "the minimum", "the bottom"], "Turkey recorded the lowest rate, at 12%."],
    ["surpass", "verb", "to be greater than", ["exceed", "overtake", "be higher than", "outstrip"], "Solar capacity is expected to surpass nuclear by 2040."],
    ["match", "verb", "to be equal to", ["equal", "be level with", "be the same as"], "France matched Britain on spending on toys."],
    ["similar", "adjective", "almost the same", ["comparable", "alike", "close", "much the same"], "Copenhagen showed a similar pattern from a lower base."],
    ["identical", "adjective", "exactly the same", ["exactly the same", "indistinguishable", "the very same"], "The two figures were almost identical in 2020."],
    ["gap", "noun", "the difference between two figures", ["difference", "margin", "disparity", "divide"], "The gap between men and women was widest in Japan."],
    ["outnumber", "verb", "to be more in number than", ["exceed in number", "be more numerous than", "surpass"], "Women outnumbered men in part-time work."],

    ["Proportion and quantity"],
    ["proportion", "noun", "a part of a whole", ["share", "percentage", "fraction", "portion"], "The proportion of cyclists rose from 3% to 12%."],
    ["percentage", "noun", "an amount out of one hundred", ["proportion", "share", "rate"], "The percentage of homes online reached 91%."],
    ["share", "noun", "the part of a total held by one group", ["proportion", "portion", "slice", "cut"], "Solar's share of capacity rose from 2% to 18%."],
    ["fraction", "noun", "a small part of a whole", ["portion", "segment", "part", "sliver"], "Only a fraction of the budget went on transport."],
    ["majority", "noun", "more than half", ["the larger part", "most", "the bulk"], "The majority of workers were employed full-time."],
    ["minority", "noun", "less than half", ["the smaller part", "a few"], "A small minority of households had no connection."],
    ["a quarter", "phrase", "25% of a total", ["one in four", "25%", "a fourth"], "Housing consumed almost a quarter of income."],
    ["a third", "phrase", "33% of a total", ["one in three", "33%"], "Public transport carried nearly a third of commuters."],
    ["two thirds", "phrase", "66% of a total", ["two out of three", "nearly 70%"], "Fossil fuels supplied nearly two thirds of capacity."],
    ["three quarters", "phrase", "75% of a total", ["three in four", "75%"], "France generated three quarters of its electricity from nuclear."],
    ["just over", "phrase", "slightly more than", ["a little over", "slightly above", "just above"], "Just over half of adults used online news."],
    ["just under", "phrase", "slightly less than", ["a little under", "slightly below", "just below"], "Bolo closed at just under $65,000."],
    ["roughly", "adverb", "not exactly", ["approximately", "about", "around", "more or less"], "Roughly one person in three will be over 65 in Japan."],
    ["approximately", "adverb", "close to but not exact", ["roughly", "about", "around", "nearly"], "Approximately 40,000 people attended."],
    ["nearly", "adverb", "almost", ["almost", "close to", "practically", "virtually"], "Waste recycling rose to nearly 70% in Germany."],
    ["the bulk of", "phrase", "the largest part of", ["most of", "the majority of", "the greater part of"], "The bulk of spending went on essentials."],

    ["Introducing the visual"],
    ["show", "verb", "to make information clear", ["illustrate", "present", "display", "reveal"], "The chart shows the number of visits to three museums."],
    ["illustrate", "verb", "to show something with a visual", ["show", "demonstrate", "depict", "present"], "The table illustrates literacy rates in five regions."],
    ["compare", "verb", "to show how things are similar or different", ["contrast", "juxtapose", "set against"], "The graph compares income in three bakeries."],
    ["present", "verb", "to give information in a formal way", ["show", "provide", "display", "set out"], "The pie charts present spending in two years."],
    ["depict", "verb", "to show in a picture or chart", ["portray", "show", "illustrate", "represent"], "The diagram depicts the stages of paper production."],
    ["represent", "verb", "to stand for or show something", ["show", "depict", "stand for", "indicate"], "The bars represent the number of journeys made."],
    ["outline", "verb", "to describe the main points only", ["summarise", "sketch", "describe briefly"], "The map outlines the changes to the town centre."],
    ["summarise", "verb", "to give the main points", ["outline", "condense", "sum up"], "The report summarises the data for five countries."],
    ["indicate", "verb", "to show or point to", ["show", "suggest", "signal", "point to"], "The figures indicate a steady rise in demand."],
    ["provide", "verb", "to give information or data", ["give", "supply", "offer", "present"], "The table provides data on six underground systems."],
    ["detail", "verb", "to give full information about", ["describe", "specify", "set out", "list"], "The chart details spending on six consumer goods."],
    ["reveal", "verb", "to make something visible", ["show", "disclose", "make clear", "expose"], "A glance at the graph reveals a sharp fall after 2010."],

    ["Time and period"],
    ["over the period", "phrase", "during the whole time shown", ["throughout", "across the period", "during this time"], "Over the period, rents almost doubled."],
    ["between", "preposition", "from one time to another", ["from … to", "in the years … to"], "Visits rose between 2000 and 2020."],
    ["by", "preposition", "not later than a particular time", ["before", "no later than", "up to"], "By 2020, cycling had reached 12%."],
    ["onwards", "adverb", "from a time into the future", ["thereafter", "after that", "on from"], "From 2008 onwards, income stayed at about $40,000."],
    ["decade", "noun", "a period of ten years", ["ten-year period", "ten years"], "Access doubled over the decade."],
    ["throughout", "preposition", "during the whole of a period", ["across", "over", "for the whole of"], "Amsterdam had the highest share throughout."]
  ];

  /* ---------------- Task 2 vocabulary ---------------- */

  const T2 = [
    ["Opinion and stance"],
    ["argue", "verb", "to give reasons for a view", ["contend", "maintain", "claim", "assert"], "I would argue that prevention is cheaper than treatment."],
    ["believe", "verb", "to think something is true", ["think", "hold", "consider", "feel"], "I believe the benefits clearly outweigh the risks."],
    ["maintain", "verb", "to keep stating a view", ["argue", "contend", "insist", "hold"], "Supporters maintain that free travel would cut congestion."],
    ["contend", "verb", "to argue strongly", ["argue", "maintain", "assert", "claim"], "Critics contend that the policy punishes the poorest drivers."],
    ["advocate", "verb", "to publicly support an idea", ["support", "champion", "back", "promote"], "Some economists advocate a tax on empty properties."],
    ["oppose", "verb", "to be against something", ["resist", "object to", "disagree with", "fight"], "Local residents opposed the closure of the bus route."],
    ["favour", "verb", "to prefer or support", ["prefer", "support", "back", "endorse"], "Most parents favour a shorter summer holiday."],
    ["regard", "verb", "to consider in a particular way", ["consider", "see", "view", "deem"], "Buying a home is still regarded as a sign of adulthood."],
    ["in my view", "phrase", "used to give an opinion", ["to my mind", "personally", "I believe"], "In my view, the drawbacks are temporary and the gains are permanent."],
    ["on balance", "phrase", "after weighing both sides", ["overall", "all things considered", "ultimately"], "On balance, the development does more good than harm."],
    ["arguably", "adverb", "it can reasonably be argued", ["possibly", "probably", "it may be said"], "Arguably, the greatest cost is the loss of local shops."],
    ["convince", "verb", "to make someone believe something", ["persuade", "sway", "win over"], "The evidence convinced even the scheme's critics."],
    ["stance", "noun", "a stated position on an issue", ["position", "view", "standpoint", "attitude"], "The essay takes a clear stance from the first paragraph."],
    ["justify", "verb", "to give a good reason for something", ["defend", "support", "explain", "vindicate"], "It is hard to justify spending on roads while buses are cut."],

    ["Cause and effect"],
    ["cause", "verb / noun", "to make something happen", ["lead to", "produce", "bring about", "trigger"], "Long commutes cause stress and reduce family time."],
    ["lead to", "phrase", "to result in", ["result in", "cause", "bring about", "give rise to"], "Cheap flights led to a sharp rise in short holidays."],
    ["result in", "phrase", "to cause a particular result", ["lead to", "bring about", "produce", "end in"], "The ban resulted in a 90% fall in bag use."],
    ["give rise to", "phrase", "to cause something to begin", ["cause", "create", "lead to", "provoke"], "Rapid growth gave rise to a housing shortage."],
    ["bring about", "phrase", "to make something happen", ["cause", "produce", "create", "trigger"], "A small charge brought about a change in habit."],
    ["trigger", "verb", "to make something start suddenly", ["spark", "set off", "prompt", "provoke"], "The closure triggered protests across the city."],
    ["stem from", "phrase", "to be caused by", ["arise from", "come from", "originate in", "be rooted in"], "Most of the problem stems from a lack of affordable land."],
    ["arise from", "phrase", "to be the result of", ["stem from", "result from", "come from"], "Many health costs arise from poor housing."],
    ["due to", "phrase", "because of", ["owing to", "because of", "as a result of", "thanks to"], "Visits fell due to the closure of the main gallery."],
    ["owing to", "phrase", "because of", ["due to", "because of", "on account of"], "Owing to rising costs, the service was reduced."],
    ["consequently", "adverb", "as a result", ["therefore", "as a result", "thus", "hence"], "Wages stagnated and, consequently, young families left."],
    ["therefore", "adverb", "for that reason", ["consequently", "thus", "hence", "so"], "The scheme is cheap; therefore it deserves a trial."],
    ["thus", "adverb", "in this way or as a result", ["therefore", "consequently", "hence", "in this way"], "Cities grew quickly, thus creating a demand for transport."],
    ["hence", "adverb", "for this reason", ["therefore", "thus", "consequently", "accordingly"], "The data are incomplete; hence the cautious conclusion."],
    ["as a result", "phrase", "because of this", ["consequently", "therefore", "in consequence"], "As a result, more women entered part-time work."],
    ["factor", "noun", "one thing that affects a result", ["element", "cause", "influence", "contributor"], "Cost is only one factor in the decision."],

    ["Contrast and concession"],
    ["although", "conjunction", "despite the fact that", ["though", "even though", "while"], "Although the fee is small, it changed behaviour."],
    ["though", "conjunction", "despite the fact that", ["although", "even though", "while"], "The plan is popular, though it is expensive."],
    ["whereas", "conjunction", "in contrast to the fact that", ["while", "although", "but"], "Cities gained workers, whereas villages lost schools."],
    ["however", "adverb", "used to introduce a contrasting point", ["nevertheless", "nonetheless", "yet", "still"], "The cost, however, falls on the poorest households."],
    ["nevertheless", "adverb", "despite what was just said", ["nonetheless", "even so", "however", "still"], "The evidence is thin; nevertheless, the policy is worth trying."],
    ["nonetheless", "adverb", "despite that", ["nevertheless", "even so", "however", "all the same"], "The scheme is imperfect but nonetheless useful."],
    ["despite", "preposition", "without being affected by", ["in spite of", "notwithstanding", "regardless of"], "Despite higher fares, passenger numbers rose."],
    ["in spite of", "phrase", "despite", ["despite", "notwithstanding", "regardless of"], "In spite of the criticism, the levy reduced waste."],
    ["on the other hand", "phrase", "used to present the opposite side", ["by contrast", "conversely", "alternatively"], "On the other hand, the tax raises money for buses."],
    ["conversely", "adverb", "from the opposite point of view", ["on the other hand", "by contrast", "inversely"], "Conversely, rural areas gained nothing from the change."],
    ["admittedly", "adverb", "used to accept a point", ["granted", "to be fair", "it must be said"], "Admittedly, the first year was chaotic."],
    ["granted", "adverb", "used to accept that something is true", ["admittedly", "to be fair", "true"], "Granted, not every student needs a tablet."],
    ["yet", "conjunction", "but even so", ["nevertheless", "however", "still", "but"], "The evidence is limited, yet the trend is clear."],
    ["even so", "phrase", "despite that", ["nevertheless", "nonetheless", "still", "all the same"], "Even so, the scheme paid for itself within four years."],
    ["refute", "verb", "to prove a claim wrong", ["disprove", "rebut", "counter", "invalidate"], "The report refutes the claim that the tax harmed shops."],
    ["counter-argument", "noun", "an argument against a view", ["opposing view", "objection", "rebuttal"], "The second paragraph answers the strongest counter-argument."],

    ["Addition and emphasis"],
    ["furthermore", "adverb", "in addition to what was said", ["moreover", "in addition", "besides", "what is more"], "Furthermore, the service would run at night."],
    ["moreover", "adverb", "in addition", ["furthermore", "besides", "in addition", "additionally"], "Moreover, the cost is lower than expected."],
    ["in addition", "phrase", "used to add a point", ["additionally", "furthermore", "besides", "also"], "In addition, employers would pay part of the fare."],
    ["additionally", "adverb", "as an extra point", ["in addition", "furthermore", "also", "moreover"], "Additionally, the scheme creates local jobs."],
    ["indeed", "adverb", "used to emphasize a statement", ["in fact", "truly", "certainly", "undeniably"], "Indeed, some cities have already tried it."],
    ["in fact", "phrase", "used to add or correct information", ["actually", "indeed", "as it happens"], "In fact, use fell by more than ninety per cent."],
    ["particularly", "adverb", "more than usual", ["especially", "notably", "specifically", "above all"], "This is particularly true of rural areas."],
    ["especially", "adverb", "more than others", ["particularly", "notably", "above all", "specifically"], "Young people, especially graduates, moved away."],
    ["above all", "phrase", "more than anything else", ["most importantly", "chiefly", "primarily"], "Above all, the policy must be predictable."],
    ["notably", "adverb", "especially, in a way worth noticing", ["particularly", "especially", "remarkably", "strikingly"], "Notably, the poorest households saved the most energy."],
    ["crucially", "adverb", "in a way that decides the outcome", ["vitally", "essentially", "critically", "decisively"], "Crucially, the alternative must be cheaper than the fee."],
    ["significantly", "adverb", "in an important way", ["considerably", "notably", "markedly", "materially"], "Recycling improved significantly after collection changed."],
    ["undoubtedly", "adverb", "without doubt", ["certainly", "surely", "undeniably", "unquestionably"], "Undoubtedly, some jobs will disappear."],
    ["emphasise", "verb", "to give special importance to", ["stress", "highlight", "underline", "spotlight"], "The report emphasises prevention rather than treatment."],

    ["Evidence and example"],
    ["for instance", "phrase", "as an example", ["for example", "by way of illustration", "as an illustration"], "Ireland, for instance, cut bag use within months."],
    ["for example", "phrase", "as an example", ["for instance", "such as", "by way of example"], "Some cities, for example Amsterdam, already discourage cars."],
    ["such as", "phrase", "used to introduce examples", ["like", "for example", "including"], "Services such as buses and clinics keep villages alive."],
    ["namely", "adverb", "that is to say", ["specifically", "that is", "to be precise"], "One group, namely young families, is most affected."],
    ["evidence", "noun", "facts that support a claim", ["proof", "data", "findings", "grounds"], "There is little evidence that the ban reduced crime."],
    ["illustrate", "verb", "to make clear with an example", ["demonstrate", "show", "exemplify", "highlight"], "This point is illustrated by the Irish levy."],
    ["demonstrate", "verb", "to show clearly", ["show", "prove", "illustrate", "establish"], "The study demonstrates a link between housing and health."],
    ["research shows", "phrase", "studies have found", ["studies suggest", "evidence indicates", "data reveal"], "Research shows that isolation raises the risk of dementia."],
    ["a case in point", "phrase", "a clear example", ["an example", "an illustration", "a good instance"], "Kenya is a case in point: thin bags were banned outright."],
    ["statistics", "noun", "numerical data", ["figures", "data", "numbers", "metrics"], "Official statistics put the fall at ninety per cent."],
    ["study", "noun", "a piece of research", ["research", "survey", "investigation", "report"], "One study followed two thousand households for a decade."],
    ["survey", "noun", "a study of people's views", ["poll", "questionnaire", "study", "research"], "A survey of parents found broad support for the change."],

    ["Problem and solution"],
    ["problem", "noun", "a difficult issue", ["issue", "difficulty", "challenge", "trouble"], "The problem is not money but organisation."],
    ["issue", "noun", "an important topic or problem", ["problem", "matter", "concern", "question"], "Loneliness has become a public health issue."],
    ["challenge", "noun", "a difficult task", ["difficulty", "obstacle", "hurdle", "test"], "Keeping a large city clean is an enormous challenge."],
    ["drawback", "noun", "a disadvantage", ["disadvantage", "downside", "weakness", "shortcoming"], "The main drawback of the scheme is its cost."],
    ["disadvantage", "noun", "something that makes a situation worse", ["drawback", "downside", "negative", "weakness"], "One disadvantage is that rural journeys stay infrequent."],
    ["address", "verb", "to deal with a problem", ["tackle", "deal with", "confront", "handle"], "The government has promised to address the shortage of nurses."],
    ["tackle", "verb", "to deal with a problem", ["address", "confront", "handle", "combat"], "No single policy can tackle youth unemployment alone."],
    ["combat", "verb", "to fight against something bad", ["fight", "tackle", "counter", "reduce"], "Free transport would help combat rural isolation."],
    ["alleviate", "verb", "to make less severe", ["ease", "relieve", "reduce", "mitigate"], "Better buses would alleviate congestion in the centre."],
    ["mitigate", "verb", "to make less harmful", ["reduce", "lessen", "ease", "soften"], "Planting trees can mitigate the effect of summer heat."],
    ["remedy", "noun / verb", "a way of solving a problem", ["solution", "cure", "fix", "answer"], "There is no simple remedy for a housing shortage."],
    ["measure", "noun", "an action taken to solve something", ["step", "action", "policy", "initiative"], "The simplest measure is a small charge at the till."],
    ["policy", "noun", "a plan of action by a government", ["strategy", "programme", "plan", "measure"], "The policy was introduced in stages over three years."],
    ["deter", "verb", "to discourage someone from acting", ["discourage", "prevent", "put off", "dissuade"], "Higher charges deter short car journeys."],

    ["Conclusion and summary"],
    ["in conclusion", "phrase", "used to begin the final paragraph", ["to conclude", "to sum up", "in summary"], "In conclusion, the benefits are real but unevenly shared."],
    ["to conclude", "phrase", "used to begin the final paragraph", ["in conclusion", "finally", "to sum up"], "To conclude, technology helps only when teachers control it."],
    ["overall", "adverb", "considering everything", ["on the whole", "all in all", "generally"], "Overall, the shift has been positive for most workers."],
    ["in summary", "phrase", "used to summarise", ["in short", "to sum up", "briefly"], "In summary, cost and convenience explain the trend."],
    ["ultimately", "adverb", "in the end", ["finally", "in the end", "at the end of the day"], "Ultimately, the decision belongs to local councils."],
    ["for these reasons", "phrase", "because of the points given", ["for this reason", "on this basis", "accordingly"], "For these reasons, I favour a modest levy."],
    ["on the whole", "phrase", "generally, considering everything", ["overall", "by and large", "in general"], "On the whole, the policy has worked as intended."],
    ["to sum up", "phrase", "used to summarise", ["in summary", "in short", "to conclude"], "To sum up, prevention is cheaper and kinder."],

    ["Judging and evaluating"],
    ["significant", "adjective", "large or important enough to matter", ["considerable", "substantial", "notable", "meaningful"], "There was a significant fall in car use after the charge."],
    ["substantial", "adjective", "large in amount or importance", ["considerable", "significant", "sizeable", "hefty"], "A substantial minority disagreed with the plan."],
    ["detrimental", "adjective", "causing harm", ["harmful", "damaging", "adverse", "negative"], "Long commutes are detrimental to family life."],
    ["beneficial", "adjective", "having a good effect", ["advantageous", "positive", "helpful", "valuable"], "Regular exercise is beneficial for concentration."],
    ["implication", "noun", "a likely result or effect", ["consequence", "effect", "outcome", "ramification"], "The implication is that cities must build faster."],
    ["extent", "noun", "the degree to which something is true", ["degree", "level", "scale", "scope"], "To what extent does money decide exam results?"]
  ];

  function rows(list, prefix) {
    let out = "", n = 0;
    list.forEach(function (r) {
      if (r.length === 1) {
        out += `<div class="vw-item vw-group">${r[0]}</div>`;
        return;
      }
      n += 1;
      const id = prefix + "-p" + n;
      out += `<div class="vw-item">` +
        `<div class="vw-head">` +
        `<div class="vw-word"><span class="vw-term">${r[0]}</span><span class="vw-pos">${r[1]}</span></div>` +
        `<p class="vw-mean">${r[2]}</p>` +
        `<button class="vw-more" type="button" aria-expanded="false" aria-controls="${id}">More</button>` +
        `</div>` +
        `<div class="vw-panel" id="${id}" hidden>` +
        `<div class="vw-syns">` +
        r[3].map(function (s) { return `<span class="vw-syn">${s}</span>`; }).join("") +
        `</div><p class="vw-ex">${r[4]}</p></div>` +
        `</div>`;
    });
    return out;
  }

  function total(list) {
    return list.filter(function (r) { return r.length > 1; }).length;
  }

  function vocabPage(o) {
    return `
  <h2>${o.title}</h2>
  <p class="lead">${o.lead}</p>
  ${chips([total(o.words) + " words", "Tap More", "One model sentence each"])}
  ${o.figures.map(function (f) {
    return `<div class="vw-fig">${f.svg}</div><p class="vw-cap">${f.cap}</p>`;
  }).join("")}
  <div class="subhead">${o.tableHead}</div>
  <div class="vw-tools"><button class="vw-all" type="button" aria-expanded="false">Show all</button></div>
  <div class="vw-list">
    <div class="vw-thead"><span>Word</span><span>Meaning</span><span>More</span></div>
    ${rows(o.words, o.key)}
  </div>
  <div class="subhead">Using them without sounding borrowed</div>
  ${check(o.tips)}
  ${o.noteHtml ? note(o.noteHtml) : ""}`;
  }

  function t1Vocab() {
    return vocabPage({
      title: "Vocabulary · Task 1",
      lead: "The hundred words that do most of the work in a graph report, grouped by the job each one does. Open any word to see its synonyms and a sentence you can copy the shape of.",
      figures: [
        { svg: shapesFigure(), cap: "<b>Every line is one of these four.</b> Name the shape in the overview, then let the numbers fill the detail." },
        { svg: ladderFigure(), cap: "<b>Say the figure twice.</b> A percentage in the sentence, a share in the next — the same fact, without repeating yourself." }
      ],
      tableHead: "The most common 100 words",
      words: T1,
      key: "t1",
      tips: [
        "<strong>One verb per change.</strong> If you have written <em>increased</em>, the next rise is <em>climbed</em> or <em>surged</em> — not <em>increased</em> again.",
        "<strong>Save the extremes for the overview.</strong> <em>Soared</em> and <em>plummeted</em> describe a line that really does; a 2% move is <em>edged up</em>.",
        "<strong>Mix verb and noun forms.</strong> ‘Sales rose sharply’ and ‘there was a sharp rise in sales’ are the same fact and different grammar.",
        "<strong>Translate the figure.</strong> 49% is <em>just under a half</em>; 72% is <em>nearly three quarters</em>. The reader should not have to convert.",
        "<strong>Never invent a word you have not met.</strong> A wrong synonym damages Lexical Resource more than a repeated correct one."
      ],
      noteHtml: "<strong>Target:</strong> eight to twelve of these in a 170-word report, each used once. Repetition is the thing examiners notice first."
    });
  }

  function t2Vocab() {
    return vocabPage({
      title: "Vocabulary · Task 2",
      lead: "The hundred words that hold an argument together, grouped by function: taking a position, showing cause, conceding a point, giving evidence, closing. Open any word for its synonyms and a sentence in the register of an essay.",
      figures: [
        { svg: essayMap(), cap: "<b>Four paragraphs, four jobs.</b> The vocabulary below is what each job is written with." }
      ],
      tableHead: "The most common 100 words",
      words: T2,
      key: "t2",
      tips: [
        "<strong>Link with meaning, not decoration.</strong> <em>Furthermore</em> adds; <em>nevertheless</em> concedes; <em>therefore</em> concludes. A linker that does not match the logic costs marks.",
        "<strong>Keep one register.</strong> <em>Detrimental</em> and <em>kids</em> cannot sit in the same paragraph.",
        "<strong>Prefer a precise verb to a phrase.</strong> ‘This causes…’ beats ‘This is the reason why it makes…’.",
        "<strong>Use concession before you counter.</strong> <em>Admittedly</em> or <em>granted</em> followed by <em>however</em> reads as a mind at work, not a list.",
        "<strong>Avoid memorised chains.</strong> Three linkers in one sentence is a signature, not a style."
      ],
      noteHtml: "<strong>The trade:</strong> a 280-word essay needs about ten of these, and no word twice. Everything else should be plain, accurate English."
    });
  }

  const writing = IELTS.sections.filter(function (s) { return s.id === "writing"; })[0];
  if (writing) {
    writing.groups.t1.unshift({ icon: "📖", title: "Vocabulary", view: t1Vocab });
    writing.groups.t2.unshift({ icon: "📖", title: "Vocabulary", view: t2Vocab });
  }
})(window.IELTS);
