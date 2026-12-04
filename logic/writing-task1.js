/* IELTS — Writing Task 1: every Academic visual type with three real-style tasks and three model reports. */
(function (IELTS) {
  const { tbl, chips, grid, note, steps, check, reveal } = IELTS.h;

  const BLUE = "#0071e3", GREY = "#8e8e93", LIGHT = "#c7c7cc", DARK = "#48484a",
        GREEN = "#34c759", ORANGE = "#ff9f0a";

  function fig(src, alt, caption){
    return `<figure class="fig"><img src="${src}" alt="${alt}" loading="lazy" decoding="async">` +
      (caption ? `<figcaption>${caption}</figcaption>` : "") + `</figure>`;
  }

  const F = IELTS.fig;

  function combo(caption, parts){
    return F.viz(parts.join(""), caption);
  }

  function barViz(caption, rows){
    return F.bars(caption, {
      labels: rows.map(function(r){ return r[0]; }),
      values: rows.map(function(r){ return r[1]; }),
      displays: rows.map(function(r){ return r[2]; }),
      color: BLUE
    });
  }

  function pairBars(caption, names, rows){
    return F.grouped(caption, {
      labels: rows.map(function(r){ return r[0]; }),
      series: [
        { name: names[0], values: rows.map(function(r){ return r[1]; }), color: GREY },
        { name: names[1], values: rows.map(function(r){ return r[3]; }), color: BLUE }
      ],
      displays: [
        rows.map(function(r){ return r[2]; }),
        rows.map(function(r){ return r[4]; })
      ]
    });
  }

  function lineViz(caption, labels, series, max, min){
    return F.line(caption, {
      xLabels: labels,
      series: series.map(function(s){ return { name: s.name, values: s.values, color: s.color, dash: s.dash }; }),
      yMax: max,
      yMin: min || 0,
      legend: series.length > 1
    });
  }

  function pieViz(caption, rows){
    return F.pie(caption, { slices: rows.map(function(r){ return [r[0], r[1], r[2]]; }) });
  }

  function piePair(caption, pies){
    return F.piePair(caption, { pies: pies });
  }

  function tableViz(caption, head, rows){
    return F.table(caption, { head: head, rows: rows });
  }

  let sampleNo = 0;

  function sample(n, title, prompt, viz, paras, words){
    sampleNo += 1;
    return `
  <section class="sample">
    <div class="sample-head">
      <span class="sample-n">Sample ${sampleNo}</span>
      <span class="sample-t">${title}</span>
      <span class="sample-w">${words}</span>
    </div>
    <div class="prompt">
      <p>${prompt}</p>
      ${viz}
    </div>
    ${reveal("Sample answer", paras.map(function(p){ return `<p>${p}</p>`; }).join(""))}
  </section>`;
  }

  const RULE = "You should spend about 20 minutes on this task. Summarise the information by selecting " +
    "and reporting the main features, and make comparisons where relevant. Write at least 150 words.";

  function page(head, lead, samples, tips){
    const out = `
  <h2>${head}</h2>
  <p class="lead">${lead}</p>
  <p class="instr-line">${RULE}</p>
  <div class="samples">${samples.join("")}</div>
  <div class="subhead">What earns the marks</div>
  ${check(tips)}`;
    sampleNo = 0;
    return out;
  }

  function t1Guide(){
    return `
  <h2>Task 1 · Guide</h2>
  <p class="lead">Twenty minutes and at least 150 words. You describe what a visual shows — no reasons, no opinions, no conclusion beyond a summary. The report is marked on Task Achievement, Coherence and Cohesion, Lexical Resource and Grammatical Range.</p>
  ${chips(["20 minutes", "150+ words", "Report only", "About one third of Writing marks"])}

  ${tbl(["Step", "Time", "What to write"], [
    ["Plan", "2–3 min", "Read the axes and units, find the biggest change, choose three or four features"],
    ["Introduction", "2 min", "One sentence paraphrasing what is measured, where and when"],
    ["Overview", "3 min", "The main pattern or two, with no figures"],
    ["Detail", "10 min", "Two paragraphs of evidence, grouping the data logically"],
    ["Check", "2 min", "Figures, units, spelling, and that nothing sounds like an opinion"]
  ])}

  <div class="subhead">The four criteria</div>
  ${grid([
    ["Task Achievement", "A clear overview, the key features selected rather than listed, and accurate data from the visual."],
    ["Coherence and Cohesion", "Logical grouping, one idea per paragraph, linking that guides the reader without announcing itself."],
    ["Lexical Resource", "Precise verbs for change, accurate comparison language, and paraphrasing of the question."],
    ["Grammatical Range and Accuracy", "Complex sentences used with control: relative clauses, comparatives, passive voice for processes."]
  ])}

  <div class="subhead">Language bank</div>
  ${tbl(["Function", "Useful phrasing"], [
    ["Opening", "The chart compares… / The table illustrates… / The diagram shows how…"],
    ["Overview", "Overall, … / The most striking feature is… / Broadly speaking, …"],
    ["Rise", "climbed to / grew by 16 percentage points / more than doubled / rose steadily"],
    ["Fall", "declined gradually / fell to just under a fifth / dropped by half"],
    ["Stability", "remained almost unchanged / levelled off at / stayed close to"],
    ["Comparison", "almost twice as fast as / in contrast with / whereas / the highest of the four"],
    ["Approximation", "roughly / just over / fewer than one in ten / approximately"],
    ["Process and maps", "is passed through / is then transferred to / has been replaced by / a new road was built"]
  ])}

  <div class="subhead">Common score-killers</div>
  ${check([
    "<strong>Giving reasons.</strong> ‘…because people became richer’ belongs in Task 2, not in a report.",
    "<strong>No overview.</strong> Without one, Task Achievement is capped however good the language is.",
    "<strong>Listing every number.</strong> Select three or four key figures and group the rest.",
    "<strong>Copying the question.</strong> Copied wording is not counted towards the word total.",
    "<strong>Inventing data.</strong> Never add facts the visual does not show, even if they seem obvious."
  ])}
  ${note("<strong>Timing:</strong> 2–3 minutes planning, 14 minutes writing, 2–3 minutes checking. Handwriting must be legible; an examiner cannot mark what cannot be read.")}`;
  }

  /* ---------------- Line graph ---------------- */

  function lineGraph(){

    const e0 = sample(1, "Three bakeries in Calgary, 2000–2010",
      "The graph below shows the annual income of three bakeries in Calgary between 2000 and 2010.",
      fig("assets/task1/calgary-line.svg",
        "Line graph of the annual income of Amandine Bakery, Mari Bakeshop and Bolo Cakery in Calgary from 2000 to 2010",
        "Annual income of three Calgary bakeries, 2000–2010"),
      [
        "The line graph compares what three bakeries in Calgary earned each year between 2000 and 2010.",
        "Overall, Amandine and Bolo both ended the decade far richer than they began it, while Mari lost more than half of its income. Mari was the strongest performer for most of the period, but Amandine overtook it in 2006 and finished well ahead.",
        "Mari's takings hovered between $80,000 and $92,000 until 2004, clearly the highest on the graph. The collapse was quick: income fell to about $63,000 in 2005 and to just over $40,000 by 2008, then stayed at that level for the last two years.",
        "Amandine barely moved for the first six years, holding at around $55,000. Growth began in 2007 and was steep, with earnings almost doubling to $96,000 in 2008 before easing to roughly $105,000 in 2010.",
        "Bolo started lowest, at $20,000, and climbed to just under $40,000 by 2003, where it remained until 2006. It then grew steadily and passed Mari in 2008, closing the period at about $65,000 — still only three fifths of Amandine's figure."
      ], "177 words");

    const s1 = sample(1, "Three metals, 2014",
      "The graph below shows the average monthly change in the prices of three metals during 2014.",
      lineViz("Average monthly change in the price of copper, nickel and zinc, 2014 (%)",
        ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        [
          { name: "Nickel", values: [6, 4, 1, 1, 0.5, -3, -1, -1, -1, -2, 1, 1], color: BLUE },
          { name: "Copper", values: [2, 1, 0.5, 0.5, -0.5, -0.5, 1, 1, 1, 0.5, 0.5, 1.5], color: GREY, dash: true },
          { name: "Zinc", values: [1, 3, 2, 1.5, 1, -1, -0.5, -0.5, -0.5, -1, 1.5, 2], color: ORANGE }
        ], 6, -3.5),
      [
        "The line graph shows the average monthly change in the prices of copper, nickel and zinc during 2014, compared with the previous month.",
        "Overall, nickel was by far the most volatile of the three, rising fastest at the start of the year and falling furthest in June. Copper changed least. All three metals recorded a fall in the middle of the year and had recovered by December.",
        "Nickel rose by 6% in January, the largest increase of any metal that year, before easing to 1% in March and April. It declined to 0.5% in May and then dropped sharply to -3% in June, the lowest point on the graph. From July to September it stayed at -1%, and finished the year 1% higher.",
        "Copper was gentler. Its price change was 2% in January, then dipped to -0.5% in May and June. It returned to 1% for three months, eased to 0.5% in October and November, and ended at 1.5% in December.",
        "Zinc began at 1%, peaked at 3% in February and declined gradually to 1% by May. It fell to -1% in June, hovered there until October, and rose to 2% in December, the highest final figure of the three."
      ], "200 words");

    const s2 = sample(2, "Museum visitors, 2000–2020",
      "The graph below shows the number of visits to three museums in one country between 2000 and 2020.",
      lineViz("Annual visits to three museums, 2000–2020 (millions)",
        ["2000", "2005", "2010", "2015", "2020"],
        [
          { name: "Natural history museum", values: [4.2, 5.6, 7.1, 8.4, 9.1], color: BLUE },
          { name: "Science museum", values: [2.8, 3.9, 5.2, 6.6, 7.4], color: GREEN },
          { name: "Art gallery", values: [6.0, 6.4, 6.1, 5.6, 5.2], color: GREY, dash: true }
        ], 10),
      [
        "The line graph shows how many people visited three museums in one country in each year from 2000 to 2020.",
        "Overall, visits to the natural history museum and the science museum rose substantially, while the art gallery attracted slightly fewer visitors in 2020 than in 2000. The natural history museum was the most visited throughout.",
        "The natural history museum welcomed 4.2 million visitors in 2000 and 9.1 million in 2020, a rise of almost 5 million. Growth was steady rather than sudden, with the sharpest increase between 2005 and 2010.",
        "The science museum began as the least popular of the three, at 2.8 million, but its visitor numbers rose continuously to 7.4 million. In relative terms this was the fastest growth of any museum, with figures more than doubling.",
        "The art gallery was the only one to decline. It was the most popular attraction in 2000 with 6 million visits, peaked at 6.4 million in 2005 and then fell gradually to 5.2 million. By 2020 it had been overtaken by both of the other museums."
      ], "175 words");

    const s3 = sample(3, "Cycling in three cities",
      "The graph below shows the percentage of commuter journeys made by bicycle in three cities between 2005 and 2020.",
      lineViz("Share of commuter journeys made by bicycle, 2005–2020 (%)",
        ["2005", "2010", "2015", "2020"],
        [
          { name: "Amsterdam", values: [28, 30, 33, 36], color: BLUE },
          { name: "Copenhagen", values: [20, 24, 28, 31], color: GREEN },
          { name: "Manchester", values: [3, 5, 8, 12], color: ORANGE }
        ], 40),
      [
        "The line graph compares the proportion of commuter journeys made by bicycle in Amsterdam, Copenhagen and Manchester between 2005 and 2020.",
        "Overall, cycling became more common in all three cities, but the gap between them remained wide. Amsterdam had the highest share throughout, while Manchester had the lowest yet the fastest relative growth.",
        "In Amsterdam, 28% of commuter journeys were made by bicycle in 2005, and this figure rose gradually to 36% in 2020. Copenhagen followed a similar pattern from a lower base, climbing from 20% to 31% over the same period.",
        "Manchester began with only 3% of journeys cycled, a share more than six times smaller than Amsterdam's. By 2020 it had reached 12%, which means the proportion had quadrupled, although it was still less than a third of Copenhagen's figure.",
        "The two European capitals therefore appear to have reached a plateau in the second half of the period, whereas cycling in Manchester was still growing at its fastest rate at the end of the period shown. Cycling remained a minority mode in all three cities."
      ], "177 words");

    const s4 = sample(4, "Rents in three capitals",
      "The graph below shows the average monthly rent for a one-bedroom flat in three capital cities between 2010 and 2024.",
      lineViz("Average monthly rent for a one-bedroom flat, 2010–2024 (€)",
        ["2010", "2014", "2018", "2021", "2024"],
        [
          { name: "Dublin", values: [900, 1050, 1250, 1400, 1500], color: BLUE },
          { name: "Berlin", values: [700, 780, 900, 980, 1050], color: GREEN },
          { name: "Lisbon", values: [600, 700, 820, 950, 1100], color: ORANGE }
        ], 1600),
      [
        "The line graph shows the average monthly rent for a one-bedroom flat in Dublin, Berlin and Lisbon between 2010 and 2024.",
        "Overall, rents rose in all three capitals, and Dublin was the most expensive throughout. The gap between Dublin and the other two cities widened over the period, while Lisbon recorded the fastest relative growth.",
        "In Dublin, a one-bedroom flat cost €900 a month in 2010. The figure climbed steadily to €1,250 by 2018 and reached €1,500 in 2024, an increase of two thirds over fourteen years.",
        "Berlin and Lisbon started much lower. Rents in Berlin went from €700 to €1,050, a rise of €350, with most of the increase occurring before 2018. Lisbon began at €600, the lowest figure on the graph, but climbed to €1,100, which means its rents almost doubled. Berlin's rise of 50% was smaller than in either of the other two capitals.",
        "By 2024 the difference between Berlin and Lisbon had narrowed to only €50, although both remained several hundred euros a month below Dublin."
      ], "170 words");

    const s5 = sample(5, "Household electricity use",
      "The graph below shows average annual electricity consumption per household in two countries between 1990 and 2020.",
      lineViz("Average annual electricity consumption per household, 1990–2020 (kWh)",
        ["1990", "2000", "2010", "2015", "2020"],
        [
          { name: "Country A", values: [4800, 5600, 5200, 4100, 3600], color: BLUE },
          { name: "Country B", values: [2100, 2600, 3100, 3300, 3400], color: GREY, dash: true }
        ], 6000),
      [
        "The line graph compares the average amount of electricity used by each household in two countries between 1990 and 2020, measured in kilowatt hours.",
        "Overall, consumption in Country A rose for a decade before falling sharply, so that by 2020 it was well below its starting level. Country B moved in the opposite direction, with steady growth that brought it close to Country A by the end of the period.",
        "In 1990 an average household in Country A used 4,800 kWh a year. Demand peaked at 5,600 kWh in 2000, then declined to 5,200 kWh in 2010 and fell further to 3,600 kWh by 2020, a quarter less than thirty years earlier.",
        "Country B began at 2,100 kWh and increased almost every year, reaching 3,400 kWh in 2020. The gap between the two countries therefore shrank from 2,700 kWh in 1990 to just 200 kWh at the end of the period.",
        "The two lines together suggest that the countries had almost converged by 2020, though for opposite reasons. That convergence is the most striking feature of the graph."
      ], "178 words");


    const n0 = sample(7, "An ageing population, 1940–2040",
      "The graph below shows the proportion of the population aged 65 and over in Japan, Sweden and the USA between 1940 and 2040.",
      lineViz("Percentage of the population aged 65 and over, 1940–2040",
        ["1940", "1960", "1980", "2000", "2020", "2040"],
        [
          { name: "Japan", values: [5, 6, 9, 17, 29, 37], color: BLUE },
          { name: "Sweden", values: [7, 11, 14, 18, 20, 23], color: GREEN },
          { name: "USA", values: [9, 9, 11, 12, 16, 20], color: ORANGE, dash: true }
        ], 40),
      [
        "The graph compares the share of people aged 65 and over in Japan, Sweden and the United States between 1940 and 2040, with the final two decades based on projections.",
        "Overall, all three countries are ageing, but Japan changed most dramatically: it had the youngest population in 1940 and is expected to have by far the oldest in 2040. The USA began with the highest proportion but is projected to end with the lowest.",
        "In 1940, only 5% of Japan's population was 65 or older, against 7% in Sweden and 9% in the USA. The American figure crept up slowly for sixty years, reaching 12% in 2000, while Sweden climbed more steadily to 18% over the same period.",
        "Japan's rise came late and was steep. Its share stayed below 10% until 1980, then almost doubled to 17% by 2000 and reached 29% in 2020, by which point it had passed both other countries. It is expected to be 37% in 2040, roughly one person in three.",
        "Sweden and the USA are projected to age more gently, reaching 23% and 20% respectively — a gap of at least fourteen percentage points below Japan."
      ], "192 words");
    return page("Line graph",
      "A line graph tracks values over time, so the report is built around direction: what rose, what fell, when the trend changed, and how the lines compare with each other.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Name the movement before the numbers</strong> — the overview should describe the shape of the lines, not their values.",
        "<strong>Group by line, not by month</strong>, so each paragraph tells one story instead of listing points.",
        "<strong>Compare at the same moment</strong> — ‘twice the figure for’ and ‘more than six times smaller’ turn data into analysis."
      ]);
  }

  /* ---------------- Bar chart ---------------- */

  function barChart(){

    const e0 = sample(1, "Tourists in Greece, August 2019",
      "The chart shows the average number of hours each day that Chinese, American, Turkish and Brazilian tourists spent doing leisure activities while on holiday in Greece in August 2019.",
      fig("assets/task1/greece-bar.svg",
        "Grouped bar chart of hours per day spent reading, at the beach and visiting places by tourists from China, the USA, Turkey and Brazil in Greece in August 2019",
        "Hours per day spent on three activities, by nationality"),
      [
        "The bar chart compares how four groups of holidaymakers in Greece in August 2019 divided their day between reading, going to the beach and visiting places.",
        "Overall, reading and beach time filled most of the day for every nationality, while sightseeing took up the least. Chinese tourists read far more than anyone else, and Brazilians spent the longest at the beach.",
        "Reading was overwhelmingly the main activity for the Chinese group, at eight hours a day — double the four hours recorded for Turkish and Brazilian visitors, and three hours more than the Americans managed. Their beach time was correspondingly short, at three hours, the lowest of the four.",
        "Time at the beach rose steadily from four hours for the Americans, through five for the Turkish group, to six for the Brazilians, who were the only nationality to spend longer by the sea than with a book.",
        "Sightseeing was squeezed into a small part of every day. Americans and Turks each gave it three hours, Brazilians two and the Chinese just one."
      ], "172 words");

    const s1 = sample(1, "Internet access, 2000–2020",
      "The chart below shows the percentage of households with internet access in one European country in 2000, 2010 and 2020.",
      barViz("Households with internet access, 2000–2020", [
        ["2000", 62, "62%"], ["2010", 78, "78%"], ["2020", 91, "91%"]
      ]),
      [
        "The bar chart compares the proportion of households with internet access in a single European country at three points: 2000, 2010 and 2020.",
        "Overall, access rose steadily across the two decades, and the share of homes without a connection fell from well over a third to under one in ten. The largest single increase occurred in the first decade.",
        "In 2000, 62% of households had internet access, which means that 38% did not. Over the following ten years the connected share climbed to 78%, a rise of 16 percentage points, leaving just over a fifth of homes offline.",
        "The upward trend continued between 2010 and 2020, though more slowly. Access reached 91%, so fewer than one household in ten remained unconnected. The second decade added only 13 percentage points, against 16 in the first, so growth was noticeably slower after 2010.",
        "In short, internet access moved from a service used by most households in 2000 to something close to universal by 2020. A connection had gone from a useful extra to an ordinary expectation."
      ], "174 words");

    const s2 = sample(2, "Housework and childcare",
      "The chart below shows the average number of hours per week that men and women spent on housework and childcare in four countries.",
      pairBars("Average weekly hours of housework and childcare", ["Men", "Women"], [
        ["Japan", 3, "3", 16, "16"],
        ["Italy", 5, "5", 20, "20"],
        ["UK", 8, "8", 15, "15"],
        ["Sweden", 10, "10", 14, "14"]
      ]),
      [
        "The bar chart compares the average number of hours per week that men and women spent on housework and childcare in Japan, Italy, the United Kingdom and Sweden.",
        "Overall, women spent more time on these tasks than men in every country, but the size of the gap varied considerably, being widest in Japan and Italy and narrowest in Sweden.",
        "In Japan, women spent 16 hours a week on housework and childcare, compared with only 3 hours for men — a difference of 13 hours. Italy showed an even larger gap: women reported 20 hours, the highest figure for any group, while men reported 5.",
        "The figures for the United Kingdom were closer, at 15 hours for women and 8 for men. Sweden had the smallest difference of all, with women at 14 hours and men at 10, and Swedish men spent more time on domestic work than men in any other country surveyed.",
        "The chart therefore suggests that the division of domestic work was most equal in Sweden and most unequal in Italy, where women did four times as much as men."
      ], "182 words");

    const s3 = sample(3, "Why students chose a university",
      "The chart below shows the main reasons why international students chose one particular university, as a percentage of those surveyed.",
      barViz("Main reason for choosing the university (% of respondents)", [
        ["Close to home", 38, "38%"], ["Course reputation", 27, "27%"],
        ["Low fees", 16, "16%"], ["Family advice", 12, "12%"], ["Other", 7, "7%"]
      ]),
      [
        "The bar chart shows the reasons given by international students for choosing one particular university, expressed as percentages of those surveyed.",
        "Overall, practical considerations outweighed academic ones: location and course reputation together accounted for almost two thirds of responses, while cost and family advice were much less important.",
        "The most common reason, chosen by 38% of students, was that the university was close to home. Course reputation was the second most frequent answer at 27%, which suggests that the quality of teaching mattered to more than a quarter of respondents.",
        "Lower fees were cited by 16%, and 12% said they had followed the advice of family members. The remaining 7% gave other reasons, which were not specified in the survey.",
        "Taken together, the responses show that a university's academic standing is a strong draw but not the dominant one, since convenience of location alone persuaded more students than reputation did. Location was also the only reason chosen by more than a third of the sample, and no other single answer reached one in five."
      ], "174 words");

    const s4 = sample(4, "Recycling in five countries",
      "The chart below shows the percentage of household waste that was recycled in five countries in 2023.",
      barViz("Household waste recycled, 2023 (% of total waste)", [
        ["Germany", 67, "67%"], ["Austria", 62, "62%"], ["South Korea", 60, "60%"],
        ["United Kingdom", 44, "44%"], ["Turkey", 12, "12%"]
      ]),
      [
        "The bar chart compares the proportion of household waste recycled in Germany, Austria, South Korea, the United Kingdom and Turkey in 2023.",
        "Overall, the five countries fall into two clear groups. Germany, Austria and South Korea recycled well over half of their household waste, while the United Kingdom and Turkey lagged far behind.",
        "Germany had the highest rate at 67%, followed by Austria at 62% and South Korea at 60%. The difference between these three was small: only seven percentage points separated the leader from the third-placed country.",
        "Recycling in the United Kingdom reached 44%, a full 23 points below Germany, which means that more than half of British household waste still went to landfill or incineration. Turkey had the lowest rate by a wide margin, at 12%, or roughly one eighth of all waste.",
        "The chart shows that Germany recycled more than five times as much of its waste as Turkey, and that even a relatively wealthy economy such as the United Kingdom was closer to the bottom of the group than to the top."
      ], "176 words");

    const s5 = sample(5, "Bus and car journeys",
      "The chart below shows the number of journeys made by bus and by car in four cities in 2024.",
      pairBars("Journeys by bus and by car, 2024 (millions)", ["Bus", "Car"], [
        ["Amsterdam", 120, "120", 210, "210"],
        ["Copenhagen", 95, "95", 180, "180"],
        ["Manchester", 140, "140", 320, "320"],
        ["Leeds", 80, "80", 260, "260"]
      ]),
      [
        "The bar chart compares the number of journeys made by bus and by car in Amsterdam, Copenhagen, Manchester and Leeds in 2024.",
        "Overall, the car was used more than the bus in every city. The difference was smallest in Amsterdam and Copenhagen and largest in Leeds, where bus travel was comparatively rare.",
        "Amsterdam recorded 120 million bus journeys and 210 million car journeys, the highest bus figure of the four cities and a ratio of almost two to one. Copenhagen showed a similar pattern at 95 million and 180 million respectively.",
        "The two British cities relied far more heavily on cars. Manchester saw 140 million bus journeys against 320 million by car, while Leeds had only 80 million bus journeys and 260 million car journeys, a difference of 180 million.",
        "Although Manchester had more bus journeys than any city except Amsterdam, it also had the highest car use, which suggests that total travel was simply greater there rather than that buses had gained a larger share. In no city did the bus carry more journeys than the car."
      ], "178 words");


    const n0 = sample(7, "Spending on six consumer goods",
      "The chart below shows the amount of money spent on six consumer goods in four European countries.",
      pairBars("Expenditure on six consumer goods (thousand pounds sterling)", ["France", "Britain"], [
        ["Photographic film", 175, "175", 160, "160"],
        ["Toys", 165, "165", 180, "180"],
        ["CDs", 155, "155", 170, "170"],
        ["Tennis racquets", 150, "150", 145, "145"],
        ["Perfumes", 160, "160", 175, "175"],
        ["Personal stereos", 165, "165", 185, "185"]
      ]),
      [
        "The bar chart compares how much four European countries spent on six consumer goods, measured in thousands of pounds sterling.",
        "Overall, Britain and France spent the most across the six categories, and Germany the least. Spending was fairly even between the products, with no single item dominating in any country.",
        "Britain's highest outlay was on personal stereos, at £185,000, followed by toys at £180,000 and perfumes at £175,000. France spent most on photographic film, £175,000, and matched Britain on toys, while its smallest figure was for tennis racquets at £150,000.",
        "Italy's spending sat between the two extremes in every category, ranging from £145,000 for CDs to £160,000 for toys. Germany bought fewer personal stereos and tennis racquets than its neighbours, at £150,000 and £140,000 respectively, which were the two lowest figures in the chart.",
        "The totals therefore differ by only about £115,000 between the biggest and smallest spenders, which suggests that all four markets were of a similar size. In every country the gap between the highest and lowest category was under £35,000."
      ], "173 words");
    return page("Bar chart",
      "Bars invite comparison rather than movement. The report should rank the categories, give the exact figures for the leaders and the outliers, and say what the gap between them is.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Rank first, then quote</strong> — say who is highest and lowest before giving figures.",
        "<strong>Convert percentages where useful</strong> (62% access means 38% without) to show understanding.",
        "<strong>Give the gap</strong> — ‘four times as much’, ‘13 hours more’ — rather than leaving the reader to subtract."
      ]);
  }

  /* ---------------- Pie chart ---------------- */

  function pieChart(){

    const e0 = sample(1, "Energy capacity, 2015 and 2040",
      "The pie charts below compare the proportion of energy capacity in gigawatts (GW) held by five sources in 2015 with predictions for 2040.",
      fig("assets/task1/energy-pies.svg",
        "Two pie charts comparing the share of energy capacity held by fossil fuels, other renewables, solar, wind and nuclear in 2015 and in the 2040 forecast",
        "Share of installed capacity by source, 2015 and 2040"),
      [
        "The two pie charts compare how installed energy capacity was divided between five sources in 2015 and how it is expected to be divided in 2040.",
        "Overall, fossil fuels will remain the largest source but will lose a substantial share, most of which solar and wind are forecast to take. Total capacity is also predicted to grow, from 6,688 GW to 11,678 GW.",
        "In 2015 fossil fuels supplied 64% of capacity, nearly two thirds and far more than any other source. By 2040 this is expected to fall to 44% — still the biggest share, but twenty percentage points lower. Other renewables, the second largest source, slip slightly from 23% to 21%.",
        "The sharpest change is solar, which rises from just 2% to 18%, nine times its original share, while wind grows from 5% to 12%. Nuclear is the only source expected to shrink, edging down from 6% to 5%.",
        "Because total capacity is rising at the same time, these percentages understate the growth in real terms: 18% of a much larger total would leave solar capacity roughly fifteen times its 2015 level."
      ], "183 words");

    const s1 = sample(1, "Household spending, 2024",
      "The pie chart below shows how an average household in one country divided its monthly spending in 2024.",
      pieViz("Average monthly household spending, 2024", [
        ["Housing", 42, BLUE], ["Food", 24, GREY], ["Transport", 18, LIGHT], ["Other", 16, DARK]
      ]),
      [
        "The pie chart shows how an average household in one country divided its monthly spending in 2024.",
        "Overall, housing took the largest share by a clear margin, while transport and other costs accounted for the smallest portions.",
        "Housing alone consumed 42% of the monthly budget, which is more than food and transport combined. Rent or mortgage payments made up most of that figure, although the chart does not separate the two. Food was the second largest category at 24%, or roughly a quarter of all spending.",
        "Housing cost almost twice as much as food, the next largest category. Transport followed with 18%, a figure close to but slightly below that of food. The remaining 16% covered everything else, including clothing, health and leisure.",
        "Taken together, the three essential categories — housing, food and transport — absorbed 84% of household spending, and discretionary items had to fit inside the final sixth of the budget. Only about a sixth of the monthly total went on anything that could be cut back without difficulty."
      ], "171 words");

    const s2 = sample(2, "Electricity sources, 2000 and 2020",
      "The pie charts below show the sources of electricity generated in one country in 2000 and in 2020.",
      piePair("Sources of electricity generation, 2000 and 2020", [
        { title: "2000", rows: [["Coal", 52, BLUE], ["Gas", 24, GREY], ["Nuclear", 15, LIGHT], ["Renewables", 9, GREEN]] },
        { title: "2020", rows: [["Coal", 28, BLUE], ["Gas", 30, GREY], ["Nuclear", 14, LIGHT], ["Renewables", 28, GREEN]] }
      ]),
      [
        "The two pie charts compare the sources used to generate electricity in one country in 2000 and 2020.",
        "Overall, the country became far less dependent on coal and generated a much larger share of its electricity from renewables, while the contribution of gas and nuclear changed relatively little.",
        "In 2000, coal supplied just over half of all electricity at 52%, and gas accounted for a further 24%. Nuclear provided 15% and renewables only 9%, which made them the smallest source by a wide margin.",
        "By 2020 the picture had changed considerably. Coal had fallen to 28%, a drop of 24 percentage points, and renewables had risen to the same figure, more than tripling their share. Gas became the largest single source at 30%, while nuclear remained almost unchanged at 14%.",
        "The charts therefore show a clear shift away from coal towards renewable generation, with gas replacing part of the gap left by coal rather than renewables doing so alone. Gas was the only source that both rose and moved up the ranking."
      ], "172 words");

    const s3 = sample(3, "Where people get their news",
      "The pie charts below show the main sources of news for adults in one country in 2005 and 2025.",
      piePair("Main source of news for adults, 2005 and 2025", [
        { title: "2005", rows: [["Television", 48, BLUE], ["Newspapers", 32, GREY], ["Radio", 12, LIGHT], ["Online", 8, GREEN]] },
        { title: "2025", rows: [["Online", 55, GREEN], ["Television", 25, BLUE], ["Newspapers", 12, GREY], ["Radio", 8, LIGHT]] }
      ]),
      [
        "The pie charts show the main sources from which adults in one country obtained their news in 2005 and 2025.",
        "Overall, online sources replaced television and newspapers as the dominant source of news, while radio declined to the smallest share.",
        "In 2005, television was by far the most important source, used by 48% of adults, and newspapers accounted for a further 32%. Radio reached 12%, and online news was used by only 8% of the population.",
        "Twenty years later the order had been reversed. Online sources were the main source for 55% of adults, an increase of 47 percentage points, while television had fallen to 25% and newspapers to 12%. Radio dropped to 8%.",
        "In 2005, television and newspapers together supplied 80% of news; by 2025 that combined share had fallen to 37%, which shows how completely digital sources had taken over. Newspapers lost 20 percentage points, slightly less than the 23 given up by television, and radio, the smallest source in 2025, shrank by a third. That is a near-total reversal in twenty years."
      ], "175 words");

    const s4 = sample(4, "Household water use",
      "The pie chart below shows how an average household in one country used water in 2023.",
      pieViz("Average household water use, 2023", [
        ["Showers and baths", 34, BLUE], ["Toilets", 24, GREY], ["Laundry", 18, LIGHT],
        ["Kitchen", 14, GREEN], ["Garden", 10, ORANGE]
      ]),
      [
        "The pie chart shows how an average household in one country used water in 2023, expressed as a share of total consumption.",
        "Overall, washing accounted for the largest part of household consumption, while the garden and kitchen took the smallest shares.",
        "Showers and baths alone used 34% of the water, more than a third, and laundry added a further 18%. Together the two washing uses therefore consumed just over half of all household water.",
        "Toilets took 24%, almost a quarter of consumption, although this water does not need to be drinkable. The kitchen accounted for 14% and gardening for only 10%, the smallest category in the chart. Toilets and laundry came to 42% between them, less than washing but more than the kitchen and garden combined.",
        "The figures suggest that the greatest savings would come from shorter showers and fuller washing loads, since these two activities together account for more water than everything else in the home. Showers and baths remained the largest single category, and laundry on its own, at 18%, used slightly more than the kitchen."
      ], "178 words");

    const s5 = sample(5, "How people pay",
      "The pie charts below show how people in one country paid for goods and services in 2015 and in 2025.",
      piePair("Methods of payment, 2015 and 2025", [
        { title: "2015", rows: [["Cash", 46, BLUE], ["Debit or credit card", 42, GREY], ["Mobile payment", 8, GREEN], ["Other", 4, LIGHT]] },
        { title: "2025", rows: [["Debit or credit card", 40, GREY], ["Mobile payment", 38, GREEN], ["Cash", 18, BLUE], ["Other", 4, LIGHT]] }
      ]),
      [
        "The two pie charts compare the methods people used to pay for goods and services in one country in 2015 and in 2025.",
        "Overall, cash lost its position as the most common method, while mobile payments grew from a minor option to almost match cards.",
        "In 2015, cash was used for 46% of payments and cards for 42%, so the two traditional methods together accounted for almost nine in ten transactions. Mobile payment was used for only 8%, and other methods, such as bank transfers, for 4%.",
        "By 2025 the order had changed. Cards remained the leading method at 40%, but mobile payments had risen to 38%, an increase of 30 percentage points. Cash fell to 18%, less than half its earlier share, and other methods stayed unchanged at 4%.",
        "The charts therefore show a shift from notes and coins to the phone, with cards holding their ground but no longer dominating. Cash and cards together fell from 88% to 58%, and mobile payments rose almost fivefold. Cards lost only two percentage points, so the growth came almost entirely out of cash."
      ], "182 words");


    const n0 = sample(7, "Electricity in Germany and France",
      "The pie charts below show the electricity generated in Germany and France from all sources in 2009.",
      piePair("Sources of electricity generation in Germany and France, 2009", [
        { title: "Germany", rows: [["Thermal", 60, BLUE], ["Nuclear", 23, GREY], ["Renewables", 17, GREEN]] },
        { title: "France", rows: [["Nuclear", 75, GREY], ["Thermal", 10, BLUE], ["Renewables", 10, GREEN], ["Hydro", 5, LIGHT]] }
      ]),
      [
        "The two pie charts compare the sources used to generate electricity in Germany and France in 2009.",
        "Overall, the two countries relied on very different fuels. France produced three quarters of its electricity from nuclear power, while Germany depended mainly on thermal stations, with nuclear and renewables sharing the rest.",
        "In Germany, thermal power such as coal and gas supplied 60% of all electricity, far more than any other source, and nuclear contributed a further 23%. Renewables made up the remaining 17%.",
        "France's pattern was almost the reverse. Nuclear accounted for 75% of generation, so thermal stations provided only 10%, the same share as renewables. Hydro added a further 5%, giving France a small but measurable source that Germany did not report.",
        "Taken together, the charts show two wealthy economies that had solved the same problem in opposite ways: one through nuclear capacity built in the 1970s and 1980s, the other through fossil fuel stations it was only beginning to replace. Renewables were the one source on which Germany led, at 17% against 10%."
      ], "174 words");
    return page("Pie chart",
      "A pie shows shares of a whole. The language is about proportions — a fifth, just under a quarter, the largest share — and every category can be described relative to the others.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Use fractions alongside percentages</strong> — a quarter, just over half — for lexical range without inventing data.",
        "<strong>Combine slices</strong> to make a point: 84% on essentials, or 80% from two sources.",
        "<strong>Describe change in points</strong>, not percent: a fall from 52% to 28% is 24 percentage points."
      ]);
  }

  /* ---------------- Table ---------------- */

  function tableChart(){

    const e0 = sample(1, "Literacy by region, 2000–2004",
      "The table below shows estimated literacy rates for men and women in five world regions between 2000 and 2004, together with the world average.",
      fig("assets/task1/literacy-table.svg",
        "Table of literacy rates for men and women in Europe, the Americas, Oceania, Asia and Africa, and the world average, 2000 to 2004",
        "Estimated adult literacy rates by region, 2000–2004"),
      [
        "The table gives estimated literacy rates for men and women in five regions, together with the world average, for the years 2000 to 2004.",
        "Overall, Europe had the highest literacy and Africa the lowest, and in every region a larger proportion of men than women could read and write. The gender gap was widest in Africa and Asia and almost negligible elsewhere.",
        "Europe's rate was 98.8%, with men at 99.2% and women at 98.5% — a difference of less than one point. The Americas (93.6%) and Oceania (93.4%) were close behind and almost equally balanced, men being ahead by fewer than two points in both.",
        "Africa stood at 62.5%, less than two thirds of Europe's figure. Only 53.9% of African women were literate, against 71.6% of men, a gap of nearly eighteen points. Asia's overall rate of 79.3% concealed a similar divide: 85.9% of men could read and write, but only 72.5% of women, more than thirteen points apart.",
        "Worldwide, 82.2% of adults were literate — 87.2% of men and 77.3% of women — which places the global average between the Asian and American figures."
      ], "185 words");

    const s1 = sample(1, "Six underground railway systems",
      "The table below gives information about the underground railway systems in six cities.",
      tableViz("Underground railway systems", ["City", "Date opened", "Kilometres of route", "Passengers per year (millions)"], [
        ["London", "1863", "394", "775"],
        ["Paris", "1900", "199", "1,191"],
        ["Tokyo", "1927", "155", "1,927"],
        ["Washington DC", "1976", "126", "144"],
        ["Kyoto", "1981", "11", "45"],
        ["Los Angeles", "2001", "28", "50"]
      ]),
      [
        "The table compares six underground railway systems in terms of the year they opened, the length of their route and the number of passengers carried each year.",
        "Overall, the three oldest systems, in London, Paris and Tokyo, are far longer and much busier than the three opened after 1975. Tokyo carries the most passengers, London has the longest network, and Kyoto has the smallest of both.",
        "London's system, opened in 1863, was the first of the six. It covers 394 km and carries 775 million passengers a year. Paris followed in 1900 with a route of only 199 km, yet it serves 1,191 million people annually, more than 400 million more than London.",
        "Tokyo, opened in 1927, has just 155 km of track — less than half London's — but it is used 1,927 million times a year, the highest figure in the table and more than twelve times the number in Washington DC.",
        "The three newer systems operate on a different scale. Washington DC (1976) has 126 km of route and 144 million passengers, while Kyoto (1981) has only 11 km and 45 million. Los Angeles, opened in 2001, covers 28 km and carries 50 million."
      ], "197 words");

    const s2 = sample(2, "Household budgets in five countries",
      "The table below shows the percentage of household income spent on four categories in five countries in 2024.",
      tableViz("Share of household income by category, 2024 (%)",
        ["Country", "Housing", "Food", "Transport", "Other"],
        [
          ["Japan", "22", "24", "14", "40"],
          ["United Kingdom", "32", "16", "15", "37"],
          ["Germany", "27", "15", "17", "41"],
          ["Brazil", "28", "30", "18", "24"],
          ["Nigeria", "20", "45", "20", "15"]
        ]),
      [
        "The table shows how households in five countries allocated their income across housing, food, transport and other expenses in 2024.",
        "Overall, food took the largest share in Nigeria and Brazil, whereas housing dominated in the United Kingdom, and households in Germany and Japan spent the largest proportion on other goods and services.",
        "In Nigeria, 45% of household income went on food, the highest figure in the table, while housing accounted for only 20%. Brazil showed a similar pattern but less extreme, with 30% spent on food and 28% on housing.",
        "The United Kingdom recorded the highest housing share at 32%, roughly twice the level in Nigeria, and the lowest food share at 16%. Germany and Japan both kept housing and food below 30% and allocated over 37% to other categories.",
        "Transport costs were remarkably consistent, ranging only from 14% in Japan to 20% in Nigeria, which suggests that this is the least variable item in a household budget. Japan and Germany were also the only two countries in which no single category exceeded 41%."
      ], "174 words");

    const s3 = sample(3, "International tourism",
      "The table below shows the number of international tourist arrivals and tourism receipts in five countries in 2019 and 2023.",
      tableViz("Tourist arrivals (millions) and receipts (US$ billion)",
        ["Country", "Arrivals 2019", "Receipts 2019", "Arrivals 2023", "Receipts 2023"],
        [
          ["France", "90.0", "63.5", "100.0", "68.0"],
          ["Spain", "83.5", "79.7", "85.1", "89.0"],
          ["Italy", "64.5", "49.6", "57.2", "51.0"],
          ["Thailand", "39.9", "60.5", "28.1", "33.0"],
          ["Egypt", "13.0", "13.0", "14.9", "14.0"]
        ]),
      [
        "The table compares five countries in terms of international tourist arrivals and the income those visitors generated in 2019 and 2023.",
        "Overall, France received the most visitors in both years, but Spain earned the most from tourism. Receipts fell in Thailand and Italy, while France and Spain recovered beyond their 2019 levels.",
        "France attracted 90 million arrivals in 2019 and 100 million in 2023, the only country in the table to reach nine figures, and its receipts rose from $63.5 billion to $68 billion. Spain welcomed slightly fewer visitors, 85.1 million, yet earned more from them, at $89 billion.",
        "Thailand experienced the sharpest decline: arrivals dropped from 39.9 million to 28.1 million and receipts almost halved, from $60.5 billion to $33 billion. Italy also recorded fewer visitors in 2023, although its receipts rose slightly.",
        "Egypt remained the smallest destination in the table, with fewer than 15 million arrivals and receipts of around $14 billion, but unlike Thailand it recorded modest growth in both measures. It was the only country whose receipts stayed below $15 billion in both years."
      ], "178 words");

    const s4 = sample(4, "Pay and hours by occupation",
      "The table below gives information about pay and working conditions in five occupations in one country in 2024.",
      tableViz("Pay and working conditions by occupation, 2024",
        ["Occupation", "Average salary", "Weekly hours", "Paid holiday"],
        [
          ["Software developer", "€68,000", "40", "5 weeks"],
          ["Secondary teacher", "€48,000", "39", "12 weeks"],
          ["Nurse", "€45,000", "38", "6 weeks"],
          ["Bus driver", "€36,000", "42", "6 weeks"],
          ["Chef", "€32,000", "48", "4 weeks"]
        ]),
      [
        "The table compares five occupations in one country in 2024 in terms of average salary, weekly working hours and paid holiday.",
        "Overall, software developers earned the most and chefs the least, and the occupation with the longest week did not have the highest pay. Holiday entitlement varied far more than working hours.",
        "Software developers received an average salary of €68,000 for a 40-hour week and five weeks of paid holiday. Secondary teachers earned €20,000 less but worked one hour fewer each week and had twelve weeks of holiday, more than twice the entitlement of any other group.",
        "Nurses earned €45,000 for 38 hours, the shortest week in the table, and received six weeks of holiday. Bus drivers earned €36,000 for 42 hours, while chefs worked the longest week at 48 hours yet earned the lowest salary, €32,000.",
        "The figures show that pay was not closely linked to hours worked: a chef worked eight hours more each week than a nurse and earned almost a third less. Holiday was the one measure on which a single occupation led by a wide margin."
      ], "181 words");

    const s5 = sample(5, "Cinema around the world",
      "The table below shows cinema admissions, average ticket prices and the number of screens in five countries in 2023.",
      tableViz("Cinema admissions, ticket prices and screens, 2023",
        ["Country", "Admissions (millions)", "Average ticket", "Screens"],
        [
          ["China", "1,180", "$5.90", "82,000"],
          ["India", "980", "$1.80", "9,500"],
          ["United States", "820", "$10.80", "40,000"],
          ["France", "180", "$7.40", "2,100"],
          ["Nigeria", "12", "$2.10", "320"]
        ]),
      [
        "The table compares five countries in 2023 in terms of cinema admissions, the average price of a ticket and the number of cinema screens.",
        "Overall, China had the largest audience and the most screens, while Nigeria had by far the smallest of both. The cheapest tickets were sold in India and the most expensive in the United States, although price did not appear to determine attendance.",
        "China recorded 1,180 million admissions and operated 82,000 screens, twice the American total. India sold 980 million tickets with only 9,500 screens, which means each screen served roughly a hundred times as many admissions as a screen in China.",
        "The United States attracted 820 million admissions at an average of $10.80, the highest ticket price in the table and almost six times the Indian figure. France sold 180 million tickets for $7.40 each, and Nigeria only 12 million, despite prices lower than those in France.",
        "The data therefore suggests that the size of the audience is driven by population and cinema density rather than by ticket price alone."
      ], "174 words");


    const n0 = sample(7, "Poverty by family type",
      "The table below shows the proportion of different categories of families living in poverty in Australia in 1999.",
      tableViz("Families living in poverty in Australia, 1999",
        ["Family type", "People in poverty (%)", "Number in poverty ('000)"],
        [
          ["Sole parent", "21", "232"],
          ["Single aged person", "6", "54"],
          ["Aged couple", "4", "48"],
          ["Couple, no children", "7", "211"],
          ["Couple with children", "12", "933"],
          ["All households", "11", "1,837"]
        ]),
      [
        "The table shows how many people in different types of family were living in poverty in Australia in 1999, both as a percentage and in thousands.",
        "Overall, sole-parent families had the highest poverty rate, but couples with children accounted for the largest number of poor people. Aged couples were the least likely to be poor.",
        "One in five people in a sole-parent family — 21% — lived in poverty, more than five times the rate for aged couples, at 4%. Single aged people and couples without children sat in between, at 6% and 7% respectively.",
        "The picture changes when numbers rather than rates are compared. Couples with children made up 933,000 of the 1,837,000 people in poverty, slightly more than half the total, although their rate was only 12%. Sole-parent families, despite the highest rate, contained 232,000 people, an eighth of the total.",
        "Across all households the poverty rate was 11%, which means roughly one person in nine was living below the poverty line at the time of the survey."
      ], "170 words");
    return page("Table",
      "A table gives several categories and several measures at once. The skill is selection: find the highest, the lowest and the one exception, then group the rest so the report reads as prose rather than a list of cells.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Read down each column</strong> before writing, so the overview names the real extremes rather than the first row.",
        "<strong>Group by idea</strong> — age and length in one paragraph, passengers in the next — not city by city.",
        "<strong>Do not convert away the units</strong>; keep km, millions and billions visible so the figures stay meaningful."
      ]);
  }

  /* ---------------- Process ---------------- */

  function processDiagram(){
    const s1 = sample(1, "Bottled water",
      "The diagram below shows the stages by which bottled drinking water is produced.",
      fig("assets/task1/process-bottled-water.svg",
        "Process diagram of the six stages of bottled water production, from extraction to distribution",
        "Bottled water production: six stages"),
      [
        "The diagram illustrates the stages by which bottled drinking water is produced.",
        "Overall, the process consists of six main stages, beginning with the extraction of water from a natural source and ending with delivery to shops.",
        "First, water is taken from a spring or municipal supply and passed through a sand filter, which removes particles and sediment. In the second stage, the water is treated to adjust its mineral content, and the balance of salts is checked before it moves on.",
        "It is then sterilised with ultraviolet light, a step designed to eliminate bacteria without changing the taste. After that, the water is filled into bottles, which are sealed and labelled automatically.",
        "Finally, the bottles are packed into crates and transported by lorry to warehouses and retail outlets. Apart from the quality checks, almost every stage is carried out by machine, and the water is never exposed to the air once sterilisation has taken place. Labels are applied mechanically after sealing, and the filled crates are stacked by the same equipment."
      ], "171 words");

    const s2 = sample(2, "How bees make honey",
      "The diagram below illustrates how bees produce honey.",
      fig("assets/task1/process-honey.svg",
        "Process diagram of the seven stages by which bees produce honey",
        "How bees produce honey: seven stages"),
      [
        "The diagram shows the stages by which bees produce honey.",
        "Overall, the process involves seven stages, beginning with the construction of a hive and ending when the water in the nectar has evaporated and honey is ready to be collected.",
        "First, the bees build a hive, which consists of many individual cells made of wax. They then leave the hive in search of suitable flowers, from which they collect a sweet liquid called nectar.",
        "Once the nectar has been carried back, it is placed into the cells of the hive. At this point the bees fan the filled cells with their wings, which cools the liquid and allows the water content to evaporate.",
        "When enough water has been removed, the nectar thickens and becomes honey, which can then be collected and used. The fanning stage takes longest, because the nectar must lose most of its water before it thickens into honey. Only then are the cells sealed. No heat or machinery is involved at any stage: the entire process depends on the bees' own activity."
      ], "175 words");

    const s3 = sample(3, "Recycling glass bottles",
      "The diagram below shows the process by which glass bottles are recycled.",
      fig("assets/task1/process-glass.svg",
        "Process diagram of the six stages of glass bottle recycling",
        "Glass bottle recycling: six stages"),
      [
        "The diagram illustrates the process by which used glass bottles are recycled.",
        "Overall, the process has six stages, from collection at people's homes to the production of new bottles that are filled and sent to shops.",
        "First, empty bottles are collected from households and taken to a recycling plant, where they are sorted by colour, since green, brown and clear glass cannot be melted together. The sorted glass is then washed to remove labels and food residue and crushed into small pieces known as cullet.",
        "The cullet is fed into a furnace and melted at a temperature of about 1,500°C. The molten glass is then moulded into new bottles, which are cooled, filled and distributed to retailers.",
        "Sorting is the only stage that requires a judgement, since the colour of the glass decides what it can become. Each stage reduces the glass further: whole bottles become fragments, and fragments become new bottles. Because crushed glass melts at a lower temperature than raw materials, recycling saves energy as well as reducing the amount of waste sent to landfill."
      ], "177 words");

    const s4 = sample(4, "Olive oil",
      "The diagram below shows the stages by which olive oil is produced.",
      fig("assets/task1/process-olive-oil.svg",
        "Process diagram of the six stages of olive oil production",
        "Olive oil production: six stages"),
      [
        "The diagram illustrates the stages by which olive oil is produced.",
        "Overall, the process has six stages, from harvesting the fruit to bottling the finished oil. Most of the work is mechanical, and no chemicals are added at any point.",
        "First, the olives are harvested, either by hand or with a machine that shakes the branches. The fruit is then taken to a mill, where leaves and twigs are removed before the olives are washed in cold water.",
        "Next, the olives are crushed into a thick paste, stones included. This paste is spread onto mats and pressed, and the oil that runs out is collected in containers below.",
        "Finally, the oil is filtered to remove any remaining pieces of pulp and bottled for sale. Because the olives are pressed cold and nothing is added, the oil is never heated at any point. Pressing is the only step that produces the oil; everything before it prepares the fruit for that moment. The whole process takes place within a day or two of picking, and the quality of the oil depends on how quickly the fruit is handled."
      ], "186 words");

    const s5 = sample(5, "Hydroelectric power",
      "The diagram below shows how a hydroelectric power station generates electricity.",
      fig("assets/task1/process-hydro.svg",
        "Process diagram of how a hydroelectric power station generates electricity in six stages",
        "Hydroelectric power: six stages"),
      [
        "The diagram shows how a hydroelectric power station generates electricity.",
        "Overall, the process converts the movement of stored water into electrical power in six stages, with no fuel burned at any point.",
        "Water is first held in a reservoir behind a dam, usually in a valley above the station. When electricity is needed, the water is released and flows down a tunnel under great pressure.",
        "At the bottom of the tunnel, the moving water turns a turbine. The turbine is connected by a shaft to a generator, so as it spins it drives the generator and produces electricity.",
        "The current then passes through a transformer, which raises the voltage so that it can travel long distances, and from there it is sent into the national grid. The water continues into a river below the station and returns to the natural water cycle, which means the same water can be stored and used again. Because it is returned rather than consumed, one reservoir can supply power for decades, and the station burns no fuel at all."
      ], "175 words");


    const n1 = sample(6, "How chocolate is made",
      "The diagram below shows the stages by which chocolate is produced.",
      fig("assets/task1/process-chocolate.svg",
        "Process diagram of the seven stages of chocolate production, from harvesting cocoa pods to wrapping the finished bar",
        "Chocolate production: seven stages"),
      [
        "The diagram shows the seven stages by which chocolate is made, from the cocoa harvest to the finished bar.",
        "Overall, the process begins in the field and ends in a factory, and about half of the work is done before any sugar or milk is added to the cocoa.",
        "First, cocoa pods are cut from the trees by hand. The beans inside are removed and left in heaps to ferment, which develops their flavour, and are then spread out to dry in the sun.",
        "After drying, the beans go to a factory, where they are roasted. The shells are removed and the beans are ground into a thick paste. This paste is pressed until the fat, known as cocoa butter, separates from the solid cocoa powder.",
        "In the final stage the butter and powder are mixed with sugar and milk, and the mixture is moulded into bars and wrapped. Apart from harvesting, every stage is done by machine, and the whole process from pod to bar takes several weeks, most of which is spent fermenting and drying."
      ], "177 words");

    const n2 = sample(7, "Milk and dairy products",
      "The diagram below shows the stages by which milk is produced and processed for sale.",
      fig("assets/task1/process-milk.svg",
        "Process diagram of the seven stages of milk production, from milking the cows to making butter and cheese from the cream",
        "Milk production: seven stages"),
      [
        "The diagram shows how milk is produced on a farm and then processed for shops, together with the dairy products made from it.",
        "Overall, there are seven stages. The first three take place on the farm, the next three in a processing plant, and the final stage produces butter and cheese from the cream that has been removed.",
        "The process starts when the cows are milked twice a day. The milk is cooled immediately and stored in refrigerated tanks until a tanker collects it and takes it to the plant, where samples are tested.",
        "At the plant the milk is pasteurised by being heated to about 72°C, which kills bacteria without spoiling the taste. It is then separated into cream and skimmed milk. The milk that remains is homogenised, so that the fat does not settle, and bottled for delivery to shops.",
        "The cream, meanwhile, is not wasted: it is churned into butter or used to make cheese, which is sold alongside the milk. Temperature control matters at every point after milking, and the whole cycle from farm to shelf takes about two days."
      ], "184 words");
    return page("Process",
      "A process diagram is described in the passive voice and in sequence: first, then, after that, finally. There is no trend language here — what matters is every stage, in order, with the right verbs.",
      [s1, s2, s3, s4, s5, n1, n2],
      [
        "<strong>Passive voice throughout</strong>, because the person doing the action is irrelevant.",
        "<strong>Sequence the whole diagram</strong>; every stage must appear, even the boring middle ones.",
        "<strong>Put the number of stages in the overview</strong> so the reader knows the shape of the report before the detail."
      ]);
  }

  /* ---------------- Map ---------------- */

  function mapChart(){

    const e0 = sample(1, "Nelson, 2000 and today",
      "The maps below show the city of Nelson in 2000 and the present day.",
      fig("assets/task1/nelson-maps.svg",
        "Two maps of the city of Nelson, in 2000 and today, showing a new hall of residence, a shopping centre, a relocated station with a tram line, a covered market and a pedestrianised road to the port",
        "Nelson in 2000 and today"),
      [
        "The two maps show how the city of Nelson has changed between 2000 and the present day.",
        "Overall, Nelson has become a busier and more developed city. The centre has stayed in the same place, but land that was open or wooded in 2000 has been built on, and the city now has a tram line, student housing and a pedestrianised route to the port.",
        "In the north, the university remains on the same site. A hall of residence has been added to the west of it, and the trees to the east have made way for a shopping centre. The old station on the western edge of the city has gone; a new one now stands just south of the university.",
        "The market on the west side of the centre has been replaced by a shop, and a covered market has been built to the east. South of this, the road down to the port, once open to cars, is for pedestrians only, and the port area has gained a restaurant in the south-west and bars and clubs in the south-east."
      ], "182 words");

    const s1 = sample(1, "A coastal village, 1995 and today",
      "The maps below show a coastal village in 1995 and the present day.",
      fig("assets/task1/map-coastal-village.svg",
        "Two maps of a coastal village in 1995 and today, showing new housing, a marina, a hotel and a promenade",
        "The village in 1995 and today"),
      [
        "The two maps show how a coastal village has changed between 1995 and the present day.",
        "Overall, the village has grown considerably, with land that was once farmland now occupied by housing, tourism facilities and a new road.",
        "In 1995, the settlement consisted of a small cluster of houses inland, a fishing harbour on the northern coast and a single road running east to west. The southern side of the village was farmland, and the beach was reached only by a footpath.",
        "Today the housing has expanded southwards across the former farmland. The harbour has been enlarged and now includes a marina for leisure boats, while a hotel and car park have been built on the land behind the beach.",
        "The old footpath has been widened into a paved promenade, and the road now carries far more traffic. The harbour occupies the same site, though it now holds far more boats, and no trace of the original footpath remains. The main change, therefore, is a shift from a fishing economy to one based on tourism and commuter housing."
      ], "178 words");

    const s2 = sample(2, "Pacific Railway Station",
      "The maps below show Pacific Railway Station in 1998 and now.",
      fig("assets/task1/map-pacific-station.svg",
        "Two maps of Pacific Railway Station in 1998 and today, showing more platforms and new retail space",
        "Pacific Railway Station: 1998 and today"),
      [
        "The maps show Pacific Railway Station in 1998 and in the present day.",
        "Overall, the station has been substantially expanded: it now has more platforms and a wider range of shops and food outlets, while the toilets have disappeared.",
        "In 1998, the station had four platforms and a single ticket office, which occupied the western side of the site. A café stood below the ticket office, and there was one shop and a separate block of toilets beside the platforms.",
        "Today the number of platforms has risen to seven and the ticket office has been extended, taking up more of the western side. The café remains in roughly the same position, but the toilets have been removed to make space for a supermarket.",
        "A restaurant has been built between the old and new platforms, and there are now two shops next to it, replacing the single shop that existed in 1998. The station therefore serves far more passengers than it did, with food and retail space to match. Only the café has kept its position unchanged."
      ], "176 words");

    const s3 = sample(3, "An island, 1990 and today",
      "The maps below show an island in 1990 and the present day.",
      fig("assets/task1/map-island.svg",
        "Two maps of an island in 1990 and today, showing an airport, hotels, a marina and a golf course replacing forest and a fishing village",
        "The island in 1990 and today"),
      [
        "The two maps show how an island has changed between 1990 and the present day.",
        "Overall, the island has been transformed from a quiet fishing community into a tourist destination, with most of its forest replaced by hotels, a resort and leisure facilities.",
        "In 1990, the island had a small fishing village in the south-west, served by a pier, and a large area of forest covering the north and centre. The beach in the south-east was undeveloped, and there were no roads.",
        "Today an airport has been built in the north-west, and hotels now occupy much of the northern side that was once forest. A marina has replaced the pier, while a resort and a golf course have been constructed in the centre of the island.",
        "The beach has been retained but is now reached by a road that runs across the island, connecting the airport, hotels and marina. The main change is therefore economic: fishing has given way to tourism, and the natural vegetation has been largely built over."
      ], "170 words");

    const s4 = sample(4, "A town centre, 1980 and today",
      "The maps below show the centre of a town in 1980 and in the present day.",
      fig("assets/task1/map-town-centre.svg",
        "Two maps of a town centre in 1980 and today, showing a shopping centre and offices replacing a market hall and car park",
        "The town centre in 1980 and today"),
      [
        "The two maps show the centre of a town in 1980 and in the present day.",
        "Overall, the town centre has become a commercial and office district. The market hall, the car park and the terraced houses have all disappeared, while the town hall, the library and the church remain in the same positions.",
        "In 1980 the northern side of the main road was occupied by a market hall, the town hall and a large open car park. South of the road stood the library, a row of houses and the church, and the area was mainly used by local residents.",
        "Today the market hall has been replaced by a shopping centre, and offices now stand where the car park used to be. The town hall has not changed. Across the road, the library and the church are still in place, but the houses have been converted into cafés on the ground floor with flats above.",
        "The main change, therefore, is a shift from a market town serving its own residents to a centre used by shoppers, office workers and visitors from the surrounding area."
      ], "185 words");

    const s5 = sample(5, "A university campus",
      "The maps below show a university campus in 2000 and in the present day.",
      fig("assets/task1/map-university-campus.svg",
        "Two maps of a university campus in 2000 and today, showing a sports centre, science labs and student housing",
        "The university campus in 2000 and today"),
      [
        "The two maps show a university campus in 2000 and in the present day.",
        "Overall, the campus has been enlarged and rebuilt: the sports field has become an indoor centre, the car park has moved, and new teaching and residential buildings now fill the southern side.",
        "In 2000 the campus was small and open. The main hall stood in the north-west corner, with the library beside it and a sports field to the east. The south of the site contained a car park and a single block of lecture rooms, and there was open ground between the buildings.",
        "Today the layout is much denser. The library has been extended northwards, and a sports centre has been built where the field used to be. The old lecture rooms have been replaced by science laboratories, student housing now occupies the former car park, and a new car park has been laid out on the eastern edge of the site.",
        "Only the main hall is unchanged. The campus has therefore grown from a small teaching site into a self-contained one with laboratories, halls of residence and indoor sport."
      ], "185 words");


    const n0 = sample(7, "Felixstone, 1967 and 2001",
      "The maps below show the town of Felixstone in 1967 and in 2001.",
      fig("assets/task1/map-felixstone.svg",
        "Two maps of Felixstone in 1967 and 2001, showing a golf course replacing farmland, a marina replacing the harbour, new apartments and a car park",
        "Felixstone in 1967 and 2001"),
      [
        "The maps show how the coastal town of Felixstone developed between 1967 and 2001.",
        "Overall, the town changed from a small fishing and farming settlement into a resort. Farmland in the north was replaced by a golf course, the harbour became a marina, and new flats and car parks appeared along the seafront.",
        "In 1967, most of the land north of the main road was farmland, with a hotel on the coast to the south-west and a row of shops along the seafront. A pier stood at the eastern end of the beach, and a small harbour lay just beyond it.",
        "By 2001 the farmland had gone and a golf course occupied the whole northern side, reached by a new road from the town centre. The shops remained, but several had become restaurants and cafés. The pier was still in place, yet the harbour had been enlarged into a marina with moorings for pleasure boats.",
        "The most striking addition was a group of apartment blocks and a large car park on the land behind the beach, built to serve the visitors the marina and golf course were expected to attract."
      ], "190 words");
    return page("Map",
      "Map tasks compare two points in time. The report describes what has been added, removed, replaced or extended, using the passive voice and clear location language: to the north, along the coast, behind the harbour.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Fix the compass once</strong> and keep the same directions for the whole report.",
        "<strong>Sort changes into added, removed and replaced</strong> before you start writing.",
        "<strong>Make the overview about the place, not the buildings</strong> — ‘a shift from fishing to tourism’ beats a list of new facilities."
      ]);
  }

  /* ---------------- Two charts ---------------- */

  function twoCharts(){

    const e0 = sample(1, "Transport in Edmonton",
      "The pie chart shows the type of transport people in Edmonton prefer to use, and the table shows the reasons why people use their cars in the city.",
      fig("assets/task1/edmonton-combination.svg",
        "Pie chart of preferred transport in Edmonton (car 45%, LRT 35%, bus 10%, taxi 10%) and a table of reasons for car use",
        "Preferred transport and reasons for car use in Edmonton"),
      [
        "The pie chart shows which form of transport people in Edmonton prefer, and the table gives the reasons why they use a car in the city.",
        "Overall, the car is the most popular choice by some margin and is used mainly for getting to work, although more than a third of people would rather take the light rail.",
        "Private cars account for 45% of preferences and the light rail transit (LRT) for 35%, so the two together make up four fifths of those surveyed. Buses and taxis are far behind, with 10% each.",
        "The table suggests that a car is used for more than one purpose, since the percentages total well over 100. Commuting is the most common reason, named by 55% of drivers, followed by business travel at 45% and taking children to school at 40%. Shopping and leisure are mentioned by only 15% each.",
        "Read together, the two visuals point the same way: the car is valued above all as a way of getting to work, which is also the journey that public transport is best placed to replace."
      ], "181 words");

    const s1 = sample(1, "Four towns and their age profile",
      "The bar chart shows the population of four towns in 2010 and 2024, and the pie chart shows the age profile of residents in 2024.",
            combo("Population in 2024 (bars) and age profile in 2024 (pie)", [
        F.barsSvg({ labels: ["Riverside", "Hillcrest", "Laketon", "Meadowbank"], values: [62, 41, 34, 19],
          displays: ["62k", "41k", "34k", "19k"], yMax: 70, yStep: 20, h: 200, color: BLUE }),
        F.pieSvg({ slices: [["20–64", 54, BLUE], ["Under 20", 24, GREY], ["65+", 22, LIGHT]], r: 74 })
      ]),
      [
        "The bar chart shows the population of four towns in 2010 and 2024, and the pie chart shows the age profile of their residents in 2024.",
        "Overall, all four towns grew over the period, and in each one the largest age group was people of working age.",
        "Riverside was the most populous town in both years, rising from 48,000 to 62,000 residents. Hillcrest grew more slowly, from 35,000 to 41,000, while Laketon almost doubled, from 18,000 to 34,000. Meadowbank remained the smallest, although its population increased from 12,000 to 19,000.",
        "The pie chart shows that 54% of residents across the four towns were aged 20–64, while children under 20 made up 24% and people aged 65 and over accounted for 22%. The proportion of older residents is therefore almost as large as the proportion of children.",
        "Laketon's growth rate, at almost 90%, was far the highest of the four, and Meadowbank's 58% was the second fastest. Taken together, the charts suggest that the towns are expanding while retaining a predominantly working-age population."
      ], "172 words");

    const s2 = sample(2, "Income and spending",
      "The bar chart shows average annual household income in four regions in 2023, and the pie chart shows how an average household in the highest-income region spent that income.",
            combo("Average household income by region (bars) and spending in the South (pie)", [
        F.barsSvg({ labels: ["North", "Central", "Coast", "South"], values: [38, 44, 46, 51],
          displays: ["$38k", "$44k", "$46k", "$51k"], yMax: 60, yStep: 20, h: 200, color: BLUE }),
        F.pieSvg({ slices: [["Housing", 34, BLUE], ["Food", 18, GREY], ["Transport", 14, LIGHT], ["Leisure", 16, GREEN], ["Other", 18, DARK]], r: 70 })
      ]),
      [
        "The bar chart compares average annual household income in four regions in 2023, and the pie chart shows how an average household in the South, the richest region, allocated that income.",
        "Overall, income was highest in the South and lowest in the North, and housing absorbed the largest single share of spending in the South.",
        "The South recorded an average income of $51,000, followed by the Coast at $46,000 and Central at $44,000. The North was the poorest region, at $38,000, which is a quarter less than the South.",
        "In the South, housing accounted for 34% of income, more than food and transport combined at 32%. Food took 18% and leisure 16%, while transport was the smallest named category at 14%. The remaining 18% covered other expenses such as clothing, health and savings.",
        "The Coast and Central regions were close enough to be almost indistinguishable. The pie chart therefore shows that even in the wealthiest region, more than a third of income went on housing, leaving relatively little for discretionary spending."
      ], "171 words");

    const s3 = sample(3, "Car ownership and commuting",
      "The line graph shows car ownership per 1,000 people in two countries between 2000 and 2020, and the bar chart shows how people in Country A travel to work today.",
            combo("Car ownership in two countries (line) and commuting in Country A today (bars)", [
        F.lineSvg({ h: 230, legend: true, yMax: 600, yStep: 150,
          xLabels: ["2000", "2005", "2010", "2015", "2020"],
          series: [
            { name: "Country A", values: [350, 400, 450, 495, 520], color: BLUE },
            { name: "Country B", values: [120, 170, 220, 270, 310], color: GREY, dash: true }
          ] }),
        F.barsSvg({ h: 200, yMax: 60, yStep: 20, color: BLUE,
          labels: ["Car", "Bus", "Train", "Bike", "Walk"], values: [58, 19, 12, 7, 4],
          displays: ["58%", "19%", "12%", "7%", "4%"] })
      ]),
      [
        "The line graph shows the number of cars per 1,000 people in two countries between 2000 and 2020, and the bar chart shows how people in Country A travel to work today.",
        "Overall, car ownership rose in both countries, with Country A consistently far ahead, and the car remains the dominant way of getting to work in Country A.",
        "In Country A, ownership increased from 350 cars per 1,000 people in 2000 to 520 in 2020, a rise of almost 50%. Country B started much lower at 120 and grew more quickly in relative terms, reaching 310 by 2020, although it remained well behind Country A.",
        "The bar chart shows that 58% of workers in Country A drive to work, while public transport accounts for 31% — 19% by bus and 12% by train. Cycling and walking together make up only 11%.",
        "Taken together, the charts indicate that although car use in Country A has grown steadily, public transport still carries nearly a third of commuters, which suggests that further increases in ownership may not translate directly into more driving."
      ], "180 words");

    const s4 = sample(4, "Library visits and reasons",
      "The bar chart shows the number of visits to one public library in four years, and the pie chart shows why people visited in 2024.",
            combo("Library visits (bars) and reasons for visiting in 2024 (pie)", [
        F.barsSvg({ labels: ["2010", "2015", "2020", "2024"], values: [1.2, 1.6, 1.1, 1.9],
          displays: ["1.2m", "1.6m", "1.1m", "1.9m"], yMax: 2, yStep: 0.5, h: 200, color: BLUE }),
        F.pieSvg({ slices: [["Borrowing books", 46, BLUE], ["Study space", 28, GREY], ["Events", 14, LIGHT], ["Internet", 12, GREEN]], r: 74 })
      ]),
      [
        "The bar chart shows the number of visits to one public library in 2010, 2015, 2020 and 2024, and the pie chart shows the reasons people gave for visiting in 2024.",
        "Overall, visits rose over the period apart from a fall in 2020, and most people came to borrow books or to use the library as a place to study.",
        "The library received 1.2 million visits in 2010 and 1.6 million in 2015, an increase of a third. Numbers dropped to 1.1 million in 2020, the lowest figure shown, before rising sharply to 1.9 million in 2024, more than half as many again as in 2015.",
        "In 2024, borrowing books was the main reason for a visit, given by 46% of users. A further 28% came to study or work in the building, which means that almost three quarters of visits did not involve an event. Events accounted for 14% and internet access for 12%.",
        "Taken together, the charts suggest that the library has recovered strongly since 2020 while remaining, above all, a place to borrow books and to sit and work."
      ], "182 words");

    const s5 = sample(5, "Unemployment and work patterns",
      "The line graph shows the unemployment rate in two countries between 2005 and 2025, and the pie chart shows how workers in Country A were employed in 2025.",
            combo("Unemployment in two countries (line) and types of employment in Country A in 2025 (pie)", [
        F.lineSvg({ h: 230, legend: true, yMax: 12, yStep: 3,
          xLabels: ["2005", "2010", "2015", "2020", "2025"],
          series: [
            { name: "Country A", values: [5.2, 8.4, 6.1, 4.3, 4.0], color: BLUE },
            { name: "Country B", values: [9.1, 11.6, 10.2, 7.9, 6.4], color: GREY, dash: true }
          ] }),
        F.pieSvg({ slices: [["Full-time", 62, BLUE], ["Part-time", 24, GREY], ["Self-employed", 14, GREEN]], r: 70 })
      ]),
      [
        "The line graph shows the unemployment rate in two countries between 2005 and 2025, and the pie chart shows how workers in Country A were employed in 2025.",
        "Overall, unemployment in Country B was higher than in Country A at every point, although both countries followed a similar pattern, rising after 2005 and falling steadily after 2010. In Country A, most workers had full-time jobs.",
        "In Country A the rate stood at 5.2% in 2005, peaked at 8.4% in 2010 and then declined to 4.0% by 2025. Country B began at 9.1%, reached 11.6% in 2010 and fell to 6.4% at the end of the period, a drop of more than five percentage points.",
        "The pie chart shows that 62% of workers in Country A were employed full-time in 2025, while 24% worked part-time and 14% were self-employed. Part-time and self-employed work together accounted for more than a third of the workforce.",
        "Taken together, the charts indicate that the fall in unemployment in Country A coincided with a labour market in which secure full-time work remained the norm, though a substantial minority worked in other ways."
      ], "186 words");


    const n0 = sample(7, "Adult education survey",
      "The bar chart shows the main reasons adults gave for taking a course, by age group, and the pie chart shows who paid for it.",
      combo("Reasons for taking a course, by age group (bars) and who paid (pie)", [
        F.groupedBarsSvg({ h: 240, yMax: 60, yStep: 20,
          labels: ["Under 30", "30–49", "50 and over"],
          series: [
            { name: "Interest in the subject", values: [30, 40, 60], color: BLUE },
            { name: "To gain qualifications", values: [45, 35, 15], color: GREEN },
            { name: "Helpful for current job", values: [25, 25, 25], color: GREY }
          ],
          displays: [["30", "40", "60"], ["45", "35", "15"], ["25", "25", "25"]] }),
        F.pieSvg({ slices: [["The student", 55, BLUE], ["The employer", 30, GREEN], ["The government", 15, GREY]], r: 70 })
      ]),
      [
        "The bar chart shows why adults in three age groups took a course, and the pie chart shows who met the cost.",
        "Overall, personal interest mattered more with age, while qualifications mattered less, and the majority of learners paid for their own courses.",
        "Among people under 30, gaining a qualification was the most common reason, given by 45%, with 30% naming interest in the subject and 25% saying the course helped in their current job. For the 30–49 group the balance shifted: interest led at 40%, qualifications fell to 35%, and job relevance stayed at 25%.",
        "The oldest group was the clearest. Interest in the subject was chosen by 60%, four times the share who mentioned qualifications (15%), while 25% again cited their job.",
        "The pie chart shows that students paid 55% of the cost themselves. Employers covered 30% and the government only 15%, which suggests that adults largely regarded the courses as a personal investment rather than a right. The shift towards interest was steady across the three age groups rather than sudden."
      ], "174 words");
    return page("Two charts",
      "Some tasks pair two visuals that must be read together. Decide what each one contributes, link the key figures, and avoid describing the first chart completely before starting the second.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>One overview for both visuals</strong>, naming the main pattern in each.",
        "<strong>One paragraph per visual</strong>, with a closing sentence that connects them.",
        "<strong>Keep the evidence separate</strong>; do not repeat the pie's figures inside the bar-chart paragraph."
      ]);
  }

  IELTS.register({
    id: "writing",
    name: "Writing",
    label: "Writing",
    levels: [{ id: "t1", name: "T1" }, { id: "t2", name: "T2" }],
    groups: {
      t1: [
        { icon: "📈", title: "Line graph", view: lineGraph },
        { icon: "📊", title: "Bar chart", view: barChart },
        { icon: "🥧", title: "Pie chart", view: pieChart },
        { icon: "🧾", title: "Table", view: tableChart },
        { icon: "⚙️", title: "Process", view: processDiagram },
        { icon: "🗺️", title: "Map", view: mapChart },
        { icon: "🧮", title: "Two charts", view: twoCharts }
      ],
      t2: []
    }
  });

  IELTS.sections.filter(function (sec) { return sec.id === "writing"; })[0].guides = {
    t1: { view: t1Guide }
  };
})(window.IELTS);
