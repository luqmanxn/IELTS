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
        "The line graph compares the yearly income of three bakeries in Calgary, Amandine, Mari and Bolo, between 2000 and 2010.",
        "Overall, Amandine and Bolo finished the period with much higher incomes than they started with, while Mari's earnings halved. Mari was the highest earner at the beginning, but Amandine took the lead in 2006 and ended far ahead.",
        "In 2000, Mari Bakeshop was clearly the most profitable, earning about $81,000. Its income climbed to a peak of roughly $92,000 in 2002 and stayed close to $90,000 for two years. After that it dropped sharply, to around $63,000 in 2005 and then to $52,000 in 2006. The decline continued more slowly, and the bakery finished the period at $40,000.",
        "Amandine Bakery earned a steady $55,000 a year from 2000 to 2006, with almost no change. Its income then jumped to about $68,000 in 2007 and to nearly $96,000 in 2008, before rising more gently to $105,000 in 2010. Bolo Cakery began with the lowest figure, $20,000, and grew steadily to $39,000 by 2004. After two flat years, its earnings climbed to $65,000, passing Mari in 2008 and finishing second."
      ], "188 words");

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
        "The line graph shows how the average monthly price of copper, nickel and zinc changed during 2014, compared with the month before.",
        "Overall, all three metals rose fastest early in the year and reached their weakest point in June, before recovering towards December. Nickel was the most volatile metal, while copper's price change stayed within a much narrower range.",
        "Nickel had the largest increase of any metal that year, 6% in January. This slowed to 4% in February and 1% in March and April, and to 0.5% in May. In June the change fell to -3%, the lowest figure on the graph, and it stayed negative until October, when it reached -2%. It then recovered to 1% in November and December. Zinc followed a similar path: it began at 1%, peaked at 3% in February and fell to -1% in June. It stayed slightly below zero until autumn, before rising to 1.5% in November and 2% in December, the strongest finish of the three.",
        "Copper was far steadier. Its price change was 2% in January, 1% in February and 0.5% in March and April. It dipped to -0.5% in May and June, returned to 1% from July to September, and ended the year at 1.5%."
      ], "205 words");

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
        "The line graph compares the number of visits, in millions, to three museums in one country between 2000 and 2020.",
        "Overall, visits to the natural history museum and the science museum rose steadily, while the art gallery attracted fewer people in 2020 than in 2000. The art gallery was the most popular at the start, but the natural history museum overtook it before 2010 and remained the most visited.",
        "In 2000, the art gallery received 6 million visits, the highest figure on the graph. Numbers rose slightly to 6.4 million in 2005, then fell gradually to 5.2 million in 2020. By the end of the period it had been overtaken by both of the other museums.",
        "The natural history museum began at 4.2 million visits and grew at every point shown, reaching 5.6 million in 2005, 7.1 million in 2010 and 9.1 million in 2020, an increase of almost 5 million. The science museum followed a similar upward path from a lower base, rising from 2.8 million to 7.4 million. Its figures more than doubled, the fastest relative growth of the three, although it stayed below the natural history museum throughout."
      ], "191 words");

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
        "The line graph shows the share of commuter journeys made by bicycle in Amsterdam, Copenhagen and Manchester between 2005 and 2020.",
        "Overall, cycling became more common in all three cities, but Amsterdam had the highest proportion throughout and Manchester the lowest. Manchester started from a very small base but recorded the fastest relative growth.",
        "In Amsterdam, 28% of commuter journeys were made by bicycle in 2005. This figure rose steadily to 30% in 2010, 33% in 2015 and 36% in 2020. Copenhagen followed a similar pattern from a lower level, climbing from 20% to 24% and then to 31% over the same years, so the gap between the two cities narrowed from eight percentage points to five.",
        "Manchester had by far the smallest share of cyclists. Only 3% of commuter journeys were made by bicycle in 2005, rising to 5% in 2010 and 8% in 2015. By 2020 the figure had reached 12%, which means the proportion had quadrupled in fifteen years. Even so, it remained less than half of Copenhagen's level and far below Amsterdam's, and cycling stayed a minority way of travelling in all three cities."
      ], "188 words");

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
        "The line graph compares the average monthly rent of a one-bedroom flat in Dublin, Berlin and Lisbon between 2010 and 2024.",
        "Overall, rents rose in all three capitals, and Dublin remained the most expensive city throughout. The gap between Dublin and Berlin widened over the period, while Lisbon had the fastest relative increase.",
        "In Dublin, the average rent was €900 a month in 2010. It rose steadily to €1,250 in 2018 and reached €1,500 in 2024, an increase of two thirds. Berlin also became more expensive, but more slowly: rents there grew from €700 to €1,050, a rise of 50%, and most of that increase had happened by 2018.",
        "Lisbon started with the lowest rent, at €600 in 2010, and climbed to €1,100 by 2024, which is almost double its original figure. By the end of the period Berlin and Lisbon were only €50 apart, although both were still several hundred euros a month below Dublin."
      ], "156 words");

    const s5 = sample(5, "Household electricity use",
      "The graph below shows average annual electricity consumption per household in two countries between 1990 and 2020.",
      lineViz("Average annual electricity consumption per household, 1990–2020 (kWh)",
        ["1990", "2000", "2010", "2015", "2020"],
        [
          { name: "Country A", values: [4800, 5600, 5200, 4100, 3600], color: BLUE },
          { name: "Country B", values: [2100, 2600, 3100, 3300, 3400], color: GREY, dash: true }
        ], 6000),
      [
        "The line graph compares the average annual electricity consumption of households in two countries between 1990 and 2020, measured in kilowatt hours.",
        "Overall, consumption in Country A fell over the period after an initial rise, while Country B used more electricity each year. As a result, the two countries ended the period much closer together than they began.",
        "In Country A, an average household used 4,800 kWh in 1990. Use rose to a peak of 5,600 kWh in 2000, then fell to 5,200 kWh in 2010 and continued down to 3,600 kWh in 2020, a quarter less than the 1990 figure.",
        "Country B moved in the opposite direction. Its households used 2,100 kWh in 1990, rising steadily to 3,100 kWh by 2010 and 3,400 kWh in 2020. The difference between the two countries therefore narrowed from 2,700 kWh in 1990 to only 200 kWh thirty years later. Country B's steady rise meant the two lines almost met by 2020."
      ], "159 words");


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
        "The line graph compares the proportion of people aged 65 and over in Japan, Sweden and the United States between 1940 and 2040. The figures for 2020 and 2040 are projections.",
        "Overall, all three countries became older over the period, but Japan's population aged much faster than the others. The USA had the highest share of older people in 1940 but is expected to have the lowest by 2040.",
        "In 1940, only 5% of Japan's population was 65 or older, compared with 7% in Sweden and 9% in the USA. The American figure rose slowly to 12% in 2000, while Sweden's share increased more steadily to 18% over the same sixty years.",
        "Japan's increase came later and was much steeper. Its share stayed below 10% until 1980, then reached 17% in 2000 and 29% in 2020, passing both other countries. By 2040 it is expected to reach 37%, or roughly one person in three. Sweden and the USA are projected to reach 23% and 20% respectively."
      ], "166 words");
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
        "The bar chart compares how many hours a day tourists from China, the USA, Turkey and Brazil spent reading, at the beach and visiting places during a holiday in Greece in August 2019.",
        "Overall, reading and the beach took up most of the day for every group, while visiting places occupied the least time. Chinese tourists read by far the most, and Brazilians spent the longest at the beach.",
        "Reading dominated the Chinese group at eight hours a day. This was twice the four hours recorded for visitors from Turkey and Brazil, and three hours more than the Americans. The Chinese also spent the least time on the beach, at three hours a day.",
        "Beach time increased from four hours for Americans to five for Turks and six for Brazilians. Brazilians were the only group to spend more time at the beach than reading. Sightseeing was the shortest activity for all four nationalities: Americans and Turks each gave it three hours, Brazilians two and the Chinese one."
      ], "167 words");

    const s1 = sample(1, "Internet access, 2000–2020",
      "The chart below shows the percentage of households with internet access in one European country in 2000, 2010 and 2020.",
      barViz("Households with internet access, 2000–2020", [
        ["2000", 62, "62%"], ["2010", 78, "78%"], ["2020", 91, "91%"]
      ]),
      [
        "The bar chart shows the percentage of households with internet access in one European country in 2000, 2010 and 2020.",
        "Overall, internet access increased steadily over the twenty years, and almost every household was connected by 2020. The share of homes without a connection fell from over a third to less than one in ten.",
        "In 2000, 62% of households had internet access, so 38% were offline. The figure rose to 78% in 2010, an increase of 16 percentage points, leaving just over a fifth of homes without a connection.",
        "Growth continued more slowly in the following decade. Access reached 91% in 2020, which means fewer than one household in ten remained offline; this was a rise of 13 percentage points, three fewer than in the first decade. The gap between connected and unconnected homes was widest in 2000 and had almost closed by the end of the period. By 2020, access was close to universal."
      ], "156 words");

    const s2 = sample(2, "Housework and childcare",
      "The chart below shows the average number of hours per week that men and women spent on housework and childcare in four countries.",
      pairBars("Average weekly hours of housework and childcare", ["Men", "Women"], [
        ["Japan", 3, "3", 16, "16"],
        ["Italy", 5, "5", 20, "20"],
        ["UK", 8, "8", 15, "15"],
        ["Sweden", 10, "10", 14, "14"]
      ]),
      [
        "The bar chart compares the average weekly hours that men and women spent on housework and childcare in Japan, Italy, the United Kingdom and Sweden.",
        "Overall, women spent more time on these tasks than men in every country. The gender gap was largest in Italy and Japan and smallest in Sweden.",
        "In Japan, women spent 16 hours a week on housework and childcare, compared with three hours for men, a difference of 13 hours. Italy recorded the widest gap: women spent 20 hours, the highest figure in the chart, while men spent five.",
        "British women averaged 15 hours and men eight. In Sweden, the figures were closer still, at 14 hours for women and 10 for men, so Swedish men spent more time on domestic work than men in any other country. The difference between the sexes was therefore greatest in southern Europe and smallest in Sweden, where women did 40% more than men rather than four times as much."
      ], "160 words");

    const s3 = sample(3, "Why students chose a university",
      "The chart below shows the main reasons why international students chose one particular university, as a percentage of those surveyed.",
      barViz("Main reason for choosing the university (% of respondents)", [
        ["Close to home", 38, "38%"], ["Course reputation", 27, "27%"],
        ["Low fees", 16, "16%"], ["Family advice", 12, "12%"], ["Other", 7, "7%"]
      ]),
      [
        "The bar chart shows the main reasons why a group of international students chose one particular university, as a percentage of those surveyed.",
        "Overall, practical factors were more important than academic ones. Being close to home was the most common reason, and only a small minority chose the university for other reasons.",
        "The largest group, 38% of students, said the university was close to home. Course reputation came second at 27%, which means reputation was a factor for just over a quarter of respondents. Lower fees were mentioned by 16%, and 12% said they had followed advice from their family.",
        "The remaining 7% gave other reasons, which the survey did not specify. Location and reputation together accounted for almost two thirds of responses, while location was the only reason chosen by more than a third of the students. Lower fees and family advice were much less common. Location mattered more than any other single factor."
      ], "155 words");

    const s4 = sample(4, "Recycling in five countries",
      "The chart below shows the percentage of household waste that was recycled in five countries in 2023.",
      barViz("Household waste recycled, 2023 (% of total waste)", [
        ["Germany", 67, "67%"], ["Austria", 62, "62%"], ["South Korea", 60, "60%"],
        ["United Kingdom", 44, "44%"], ["Turkey", 12, "12%"]
      ]),
      [
        "The bar chart compares the percentage of household waste that was recycled in five countries in 2023.",
        "Overall, Germany, Austria and South Korea recycled well over half of their household waste, while the rate was much lower in the United Kingdom and especially Turkey.",
        "Germany had the highest rate, at 67%, followed closely by Austria (62%) and South Korea (60%). Only seven percentage points separated the top country from the third, so the three formed a clear leading group.",
        "The United Kingdom recycled 44% of household waste, 23 percentage points behind Germany. Turkey had the lowest rate by a wide margin, at 12%, or roughly one eighth of all waste. Germany's figure was more than five times Turkey's, and the UK's rate was almost four times higher. Austria was five points behind Germany and South Korea seven, while the gap between the United Kingdom and Turkey was 32 percentage points. The top three countries were closely grouped."
      ], "157 words");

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
        "Overall, people travelled by car more than by bus in every city. The gap between the two modes was smallest in Copenhagen and largest in Manchester and Leeds.",
        "Amsterdam recorded 120 million bus journeys and 210 million car journeys. Copenhagen had fewer journeys in total, at 95 million by bus and 180 million by car, giving it the smallest difference between the two modes.",
        "Manchester had the highest bus figure, with 140 million bus journeys, but also the highest car use, at 320 million. In Leeds, there were only 80 million bus journeys against 260 million by car, a difference of 180 million.",
        "In every city, car journeys outnumbered bus journeys. The ratio was closest in Amsterdam, where car use was less than twice bus use, and widest in Leeds, where car journeys were more than three times bus journeys."
      ], "162 words");


    const n0 = sample(7, "Spending in France and Britain",
      "The chart below shows the amount of money spent on six consumer goods in two European countries, France and Britain.",
      pairBars("Expenditure on six consumer goods (thousand pounds sterling)", ["France", "Britain"], [
        ["Photographic film", 175, "175", 160, "160"],
        ["Toys", 165, "165", 180, "180"],
        ["CDs", 155, "155", 170, "170"],
        ["Tennis racquets", 150, "150", 145, "145"],
        ["Perfumes", 160, "160", 175, "175"],
        ["Personal stereos", 165, "165", 185, "185"]
      ]),
      [
        "The bar chart compares how much France and Britain spent on six consumer goods, measured in thousands of pounds sterling.",
        "Overall, Britain spent more than France on four of the six products, while France spent more on the other two. Spending was fairly even across the categories, with no product receiving more than £185,000 from either country.",
        "Britain's highest spending was on personal stereos, at £185,000, followed by toys (£180,000) and perfumes (£175,000). Its smallest figure was for tennis racquets, at £145,000.",
        "France spent most on photographic film, at £175,000, and its lowest figure was for tennis racquets, £150,000. However, it spent more than Britain on both of these products, since Britain paid £160,000 for film and £145,000 for racquets. France spent £165,000 on both toys and personal stereos, while Britain's outlay on the two was £180,000 and £185,000. The gap between the two countries was never more than £20,000 on any product."
      ], "153 words");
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
        "The two pie charts compare the share of installed energy capacity held by five sources in 2015 with the forecast for 2040. Total capacity is projected to rise from 6,688 GW to 11,678 GW.",
        "Overall, fossil fuels are expected to remain the largest source of capacity, but their share will fall considerably, with solar and wind taking most of the increase. Nuclear will be the only source to shrink.",
        "In 2015, fossil fuels made up 64% of capacity, almost two thirds and far ahead of the next source, other renewables at 23%. By 2040, fossil fuels are forecast to account for 44%, a fall of 20 percentage points, while other renewables will slip slightly to 21%.",
        "The biggest change is in solar power, which is expected to rise from 2% to 18%, a ninefold increase. Wind will grow from 5% to 12%, and nuclear will edge down from 6% to 5%. Because total capacity will also be larger, these percentages represent an even greater increase in absolute capacity."
      ], "168 words");

    const s1 = sample(1, "Household spending, 2024",
      "The pie chart below shows how an average household in one country divided its monthly spending in 2024.",
      pieViz("Average monthly household spending, 2024", [
        ["Housing", 42, BLUE], ["Food", 24, GREY], ["Transport", 18, LIGHT], ["Other", 16, DARK]
      ]),
      [
        "The pie chart shows how an average household in one country divided its monthly spending in 2024.",
        "Overall, housing took the largest share of the budget by a clear margin, and transport and other costs made up the smallest portions.",
        "Housing accounted for 42% of monthly spending. This was almost twice the amount spent on food (24%) and the same as food and transport combined (24% and 18%). Food was therefore the second largest category, taking roughly a quarter of the total.",
        "Transport followed with 18%, slightly below food. The remaining 16% went on other costs, the smallest category in the chart. Housing alone took more than twice the share of transport and nearly three times the share of other costs.",
        "Together, housing, food and transport made up 84% of household spending, leaving about one sixth of the budget for everything else. Housing received more than a third of all spending, while no other category reached a quarter."
      ], "158 words");

    const s2 = sample(2, "Electricity sources, 2000 and 2020",
      "The pie charts below show the sources of electricity generated in one country in 2000 and in 2020.",
      piePair("Sources of electricity generation, 2000 and 2020", [
        { title: "2000", rows: [["Coal", 52, BLUE], ["Gas", 24, GREY], ["Nuclear", 15, LIGHT], ["Renewables", 9, GREEN]] },
        { title: "2020", rows: [["Coal", 28, BLUE], ["Gas", 30, GREY], ["Nuclear", 14, LIGHT], ["Renewables", 28, GREEN]] }
      ]),
      [
        "The two pie charts compare the sources used to generate electricity in one country in 2000 and 2020.",
        "Overall, the country became far less dependent on coal and generated a much larger share of its electricity from renewables. Gas became the leading source, while nuclear changed only slightly.",
        "In 2000, coal supplied just over half of all electricity at 52%, and gas accounted for a further 24%. Nuclear provided 15% and renewables only 9%, the smallest share by a wide margin.",
        "By 2020, coal had fallen to 28%, a drop of 24 percentage points. Renewables had risen to the same figure, more than tripling their share, and gas had grown to 30% to become the largest single source. Nuclear remained almost unchanged at 14%. Gas moved into first place, while renewables moved up from last place. Coal and renewables ended the period level on 28%, although they started from opposite positions."
      ], "151 words");

    const s3 = sample(3, "Where people get their news",
      "The pie charts below show the main sources of news for adults in one country in 2005 and 2025.",
      piePair("Main source of news for adults, 2005 and 2025", [
        { title: "2005", rows: [["Television", 48, BLUE], ["Newspapers", 32, GREY], ["Radio", 12, LIGHT], ["Online", 8, GREEN]] },
        { title: "2025", rows: [["Online", 55, GREEN], ["Television", 25, BLUE], ["Newspapers", 12, GREY], ["Radio", 8, LIGHT]] }
      ]),
      [
        "The pie charts show the main sources from which adults in one country got their news in 2005 and 2025.",
        "Overall, online sources replaced television as the leading source of news, while newspapers and radio both declined. Television and newspapers still supplied most news in 2005, but their combined share was much smaller by 2025.",
        "In 2005, television was by far the most important source, used by 48% of adults, and newspapers accounted for a further 32%. Radio reached 12%, and online news was used by only 8% of adults.",
        "Twenty years later, online sources were the main source for 55% of adults, an increase of 47 percentage points. Television had fallen to 25% and newspapers to 12%, while radio dropped to 8%. Television and newspapers together supplied 80% of news in 2005 but only 37% in 2025. Newspapers lost 20 percentage points and television 23, while radio shrank by a third."
      ], "152 words");

    const s4 = sample(4, "Household water use",
      "The pie chart below shows how an average household in one country used water in 2023.",
      pieViz("Average household water use, 2023", [
        ["Showers and baths", 34, BLUE], ["Toilets", 24, GREY], ["Laundry", 18, LIGHT],
        ["Kitchen", 14, GREEN], ["Garden", 10, ORANGE]
      ]),
      [
        "The pie chart shows how an average household in one country used water in 2023, as a share of total consumption.",
        "Overall, washing accounted for the largest part of household water use, while the garden and kitchen took the smallest shares.",
        "Showers and baths alone used 34% of the water, more than a third, and laundry added a further 18%. Together, these two washing uses consumed just over half of all household water.",
        "Toilets took 24%, almost a quarter of consumption. The kitchen accounted for 14% and gardening for only 10%, the smallest category in the chart. Toilets and laundry together came to 42%, while the kitchen and garden made up 24%, the same as the share for toilets alone. Showers and baths were the largest single category, and laundry on its own, at 18%, used more than the kitchen. Gardening was the only category below 12%. The five categories together accounted for 100% of household water use."
      ], "158 words");

    const s5 = sample(5, "How people pay",
      "The pie charts below show how people in one country paid for goods and services in 2015 and in 2025.",
      piePair("Methods of payment, 2015 and 2025", [
        { title: "2015", rows: [["Cash", 46, BLUE], ["Debit or credit card", 42, GREY], ["Mobile payment", 8, GREEN], ["Other", 4, LIGHT]] },
        { title: "2025", rows: [["Debit or credit card", 40, GREY], ["Mobile payment", 38, GREEN], ["Cash", 18, BLUE], ["Other", 4, LIGHT]] }
      ]),
      [
        "The two pie charts compare the methods people used to pay for goods and services in one country in 2015 and 2025.",
        "Overall, cash lost its position as the most common method, while mobile payments grew from a minor option to almost match cards. Cards remained the leading method in 2025.",
        "In 2015, cash was used for 46% of payments and cards for 42%, so the two traditional methods together accounted for almost nine in ten transactions. Mobile payment was used for only 8%, and other methods for 4%.",
        "By 2025 the order had changed. Cards remained the leading method at 40%, but mobile payments had risen to 38%, an increase of 30 percentage points. Cash fell to 18%, less than half its earlier share, and other methods stayed unchanged at 4%. Cash and cards together fell from 88% to 58%, and mobile payments rose almost fivefold, while cards lost only two percentage points."
      ], "154 words");


    const n0 = sample(7, "Electricity in Germany and France",
      "The pie charts below show the electricity generated in Germany and France from all sources in 2009.",
      piePair("Sources of electricity generation in Germany and France, 2009", [
        { title: "Germany", rows: [["Thermal", 60, BLUE], ["Nuclear", 23, GREY], ["Renewables", 17, GREEN]] },
        { title: "France", rows: [["Nuclear", 75, GREY], ["Thermal", 10, BLUE], ["Renewables", 10, GREEN], ["Hydro", 5, LIGHT]] }
      ]),
      [
        "The two pie charts compare the sources used to generate electricity in Germany and France in 2009.",
        "Overall, the two countries relied on very different fuels. France produced three quarters of its electricity from nuclear power, while Germany depended mainly on thermal stations, with nuclear and renewables making up the rest.",
        "In Germany, thermal power such as coal and gas supplied 60% of all electricity, far more than any other source, and nuclear contributed a further 23%. Renewables made up the remaining 17%.",
        "France's pattern was almost the reverse. Nuclear accounted for 75% of generation, so thermal stations provided only 10%, the same share as renewables. Hydro added a further 5%, a source that did not appear in the German chart. Germany therefore used more thermal power and renewables than France, while France relied much more heavily on nuclear and hydro. Renewables made up 17% of Germany's total, compared with 10% in France."
      ], "153 words");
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
        "The table shows estimated adult literacy rates for men and women in five world regions and the world average for 2000 to 2004.",
        "Overall, Europe had the highest literacy and Africa the lowest, and in every region a larger share of men than women could read and write. The gender gap was widest in Africa and Asia and very small elsewhere.",
        "Europe's overall rate was 98.8%, with men at 99.2% and women at 98.5%, a difference of less than one percentage point. The Americas (93.6%) and Oceania (93.4%) were close behind, and men were ahead by fewer than two points in both.",
        "Africa stood at 62.5%, less than two thirds of Europe's figure. Only 53.9% of African women were literate, against 71.6% of men, a gap of nearly eighteen points. Asia's overall rate of 79.3% also hid a large divide: 85.9% of men could read and write, but only 72.5% of women. Worldwide, 82.2% of adults were literate, made up of 87.2% of men and 77.3% of women."
      ], "168 words");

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
        "Overall, the three oldest systems, in London, Paris and Tokyo, are far longer and busier than the three opened after 1975. Tokyo carries the most passengers, London has the longest network, and Kyoto has the smallest route and the fewest passengers.",
        "London's system, opened in 1863, was the first of the six. It covers 394 km and carries 775 million passengers a year. Paris followed in 1900 with a route of only 199 km, yet it serves 1,191 million passengers annually, more than 400 million more than London.",
        "Tokyo, opened in 1927, has just 155 km of track, less than half London's, but it is used 1,927 million times a year, the highest figure in the table and more than thirteen times the number in Washington DC.",
        "The three newer systems operate on a smaller scale. Washington DC (1976) has 126 km of route and 144 million passengers, while Kyoto (1981) has only 11 km and 45 million. Los Angeles, opened in 2001, covers 28 km and carries 50 million passengers."
      ], "198 words");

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
        "Overall, food took the largest share in Nigeria and Brazil, while other goods and services made up the largest share in the United Kingdom, Germany and Japan. Housing was highest in the United Kingdom, at 32%.",
        "In Nigeria, 45% of household income went on food, the highest figure in the table, while housing accounted for only 20%. Brazil showed a similar pattern but less extreme, with 30% spent on food and 28% on housing.",
        "The United Kingdom recorded the highest housing share at 32%, 12 percentage points above Nigeria, and the lowest food share at 16%. Germany and Japan both kept housing and food below 30% and allocated over 37% to other categories.",
        "Transport costs were the least variable item, ranging only from 14% in Japan to 20% in Nigeria. Brazil's largest category was food at 30%, while in the UK and Germany the category 'other' took the largest share, at 37% and 41% respectively."
      ], "175 words");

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
        "Overall, France received the most visitors in both years, while Spain earned the most from tourism. Receipts fell only in Thailand; Italy's visitors declined but its receipts rose slightly, and France and Spain exceeded their 2019 figures on both measures.",
        "France attracted 90 million arrivals in 2019 and 100 million in 2023, the only country in the table to reach nine figures, and its receipts rose from $63.5 billion to $68 billion. Spain welcomed slightly fewer visitors in 2023, at 85.1 million, yet earned more from them, at $89 billion.",
        "Thailand experienced the sharpest decline: arrivals dropped from 39.9 million to 28.1 million and receipts almost halved, from $60.5 billion to $33 billion. Italy also recorded fewer visitors, from 64.5 million to 57.2 million, although its receipts rose slightly to $51 billion.",
        "Egypt remained the smallest destination, with fewer than 15 million arrivals and receipts of around $14 billion, but it recorded modest growth in both measures. It was the only country whose receipts stayed below $15 billion in both years."
      ], "192 words");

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
        "Overall, software developers earned the most and chefs the least. The occupation with the longest week did not have the highest pay, and holiday entitlement varied far more than working hours.",
        "Software developers received an average salary of €68,000 for a 40-hour week and five weeks of paid holiday. Secondary teachers earned €20,000 less but worked one hour fewer each week and had twelve weeks of holiday, twice the entitlement of any other group.",
        "Nurses earned €45,000 for a 38-hour week, the shortest in the table, and received six weeks of holiday. Bus drivers earned €36,000 for 42 hours, while chefs worked the longest week at 48 hours yet earned the lowest salary, €32,000.",
        "Pay was therefore not closely linked to hours worked: a chef worked eight hours more each week than a nurse and earned almost a third less."
      ], "161 words");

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
        "Overall, China had the largest audience and the most screens, while Nigeria had by far the smallest of both. The cheapest tickets were sold in India and the most expensive in the United States.",
        "China recorded 1,180 million admissions and operated 82,000 screens, twice the American number of screens. India sold 980 million tickets with only 9,500 screens, so each Indian screen served around seven times as many admissions as a screen in China.",
        "The United States attracted 820 million admissions at an average of $10.80, the highest ticket price in the table and exactly six times the Indian figure. France sold 180 million tickets at $7.40 each. Nigeria sold only 12 million tickets, even though its average ticket price of $2.10 was lower than those in France and the United States."
      ], "156 words");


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
        "The table shows how many people in different family types were living in poverty in Australia in 1999, both as a percentage and in thousands.",
        "Overall, sole-parent families had the highest poverty rate, but couples with children accounted for the largest number of poor people. Aged couples were the least likely to be poor.",
        "One in five people in a sole-parent family, or 21%, lived in poverty, more than five times the rate for aged couples at 4%. Single aged people and couples without children sat in between, at 6% and 7% respectively.",
        "The picture changes when numbers rather than rates are compared. Couples with children made up 933,000 of the 1,837,000 people in poverty, slightly more than half the total, although their rate was only 12%. Sole-parent families, despite the highest rate, contained 232,000 people, about an eighth of the total. Across all households the poverty rate was 11%, roughly one person in nine."
      ], "155 words");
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
        "The diagram illustrates the six numbered stages by which bottled drinking water is produced.",
        "Overall, the process begins with water being taken from a natural spring and ends with crates of bottled water being distributed to shops. After sterilisation, the water is never exposed to the air again.",
        "First, water is extracted from a natural spring and passed through sand filtration, which removes particles. In the third stage, the mineral content of the water is adjusted and checked.",
        "Next, the water is sterilised with ultraviolet light. It is then filled into bottles, which are sealed and labelled, and the bottles are packed into crates. In the final stage, the crates are distributed to shops. The first three stages prepare the water for bottling, while the last three cover sterilisation, packaging and delivery. The diagram also notes that the water is never exposed to the air after sterilisation. Each stage has a number, from one at the spring to six at distribution."
      ], "161 words");

    const s2 = sample(2, "How bees make honey",
      "The diagram below illustrates how bees produce honey.",
      fig("assets/task1/process-honey.svg",
        "Process diagram of the seven stages by which bees produce honey",
        "How bees produce honey: seven stages"),
      [
        "The diagram shows the seven stages by which bees produce honey.",
        "Overall, the process begins with the construction of a hive and ends when water has evaporated from the nectar and honey has formed. No heat or machinery is involved at any stage.",
        "First, the bees build a hive made up of wax cells. They then leave the hive to search for flowers and collect nectar, which they carry back to the hive.",
        "Once the nectar has been brought back, it is placed in the cells. The bees then fan the filled cells with their wings. This allows the water in the nectar to evaporate, and when enough water has gone the nectar thickens into honey. The process has seven numbered stages in total, moving from the wax cells of the hive through foraging and fanning to the finished honey, and all of them are carried out by the bees themselves. The first four stages take place outside the cells, while the last three occur inside the hive."
      ], "168 words");

    const s3 = sample(3, "Recycling glass bottles",
      "The diagram below shows the process by which glass bottles are recycled.",
      fig("assets/task1/process-glass.svg",
        "Process diagram of the six stages of glass bottle recycling",
        "Glass bottle recycling: six stages"),
      [
        "The diagram illustrates the six stages by which glass bottles are recycled.",
        "Overall, the process begins with bottles being collected from homes and ends with new bottles being filled and distributed to shops. Crushed glass melts at a lower temperature than raw materials.",
        "First, empty bottles are collected from households and taken to a recycling plant. They are then sorted by colour, washed to remove any remaining contents and crushed into small pieces known as cullet.",
        "Next, the cullet is melted in a furnace at 1,500°C. The molten glass is then moulded into new bottles. In the final stage, these bottles are filled and sent to shops. The diagram notes that crushed glass needs a lower temperature to melt than raw materials. The six numbered stages cover collection, sorting, washing and crushing, melting, moulding, and finally filling and distribution. The whole process therefore turns used bottles back into new ones, using six linked stages."
      ], "154 words");

    const s4 = sample(4, "Olive oil",
      "The diagram below shows the stages by which olive oil is produced.",
      fig("assets/task1/process-olive-oil.svg",
        "Process diagram of the six stages of olive oil production",
        "Olive oil production: six stages"),
      [
        "The diagram illustrates the six stages by which olive oil is produced.",
        "Overall, the process begins with harvesting the olives and ends with filtered oil being bottled. Nothing is added at any stage, and the oil is cold-pressed.",
        "First, the olives are harvested, either by hand or by machine. Leaves and twigs are then removed, and the fruit is washed in cold water.",
        "Next, the olives are crushed into a thick paste. In the fifth stage, this paste is pressed to release the oil, and in the final stage the oil is filtered and bottled. The first four stages prepare the olives, while the last two extract and finish the oil. Because the paste is pressed without heating, the product is described as cold-pressed oil. The diagram shows six numbered steps in total, from the olive grove through washing and crushing to pressing, filtering and bottling. The oil is therefore never heated during production."
      ], "154 words");

    const s5 = sample(5, "Hydroelectric power",
      "The diagram below shows how a hydroelectric power station generates electricity.",
      fig("assets/task1/process-hydro.svg",
        "Process diagram of how a hydroelectric power station generates electricity in six stages",
        "Hydroelectric power: six stages"),
      [
        "The diagram shows how a hydroelectric power station generates electricity.",
        "Overall, the process turns the movement of stored water into electricity in six stages. No fuel is burned, and the water returns to the river below the station.",
        "First, water is stored in a reservoir behind a dam. It is then released down a tunnel, where the flow turns a turbine. The turbine drives a generator, which produces electricity.",
        "Next, a transformer raises the voltage of the electricity, and the current is sent to the national grid. The water flows on into the river below and can be stored and used again later. The diagram shows six numbered stages in total, from the reservoir to the national grid. The first three stages depend on the movement of the water itself, while the last three involve producing and transmitting the electricity. The diagram uses six numbered stages to show the flow from the reservoir to the grid."
      ], "156 words");


    const n1 = sample(6, "How chocolate is made",
      "The diagram below shows the stages by which chocolate is produced.",
      fig("assets/task1/process-chocolate.svg",
        "Process diagram of the seven stages of chocolate production, from harvesting cocoa pods to wrapping the finished bar",
        "Chocolate production: seven stages"),
      [
        "The diagram shows the seven stages by which chocolate is made, from harvesting cocoa pods to wrapping the finished bar.",
        "Overall, the process begins on the farm and ends in a factory. No sugar or milk is added until the cocoa butter has been separated from the cocoa solids.",
        "First, cocoa pods are harvested by hand, and the beans inside are removed and left to ferment. They are then spread out to dry in the sun before being sent to a factory.",
        "At the factory, the beans are roasted, the shells are removed and the beans are ground into a thick paste. This paste is then pressed so that the cocoa butter and cocoa powder are separated. In the final stage, the butter and powder are mixed with sugar and milk, moulded into bars and wrapped. The seven stages therefore cover harvesting, fermenting, drying, roasting, grinding, pressing, and finally mixing and shaping."
      ], "152 words");

    const n2 = sample(7, "Milk and dairy products",
      "The diagram below shows the stages by which milk is produced and processed for sale.",
      fig("assets/task1/process-milk.svg",
        "Process diagram of the seven stages of milk production, from milking the cows to making butter and cheese from the cream",
        "Milk production: seven stages"),
      [
        "The diagram shows the seven stages by which milk is produced and processed for sale.",
        "Overall, the first three stages take place on the farm, and the remaining stages take place in a processing plant. The cream that is separated from the milk is used to make butter and cheese.",
        "First, the cows are milked twice a day. The milk is then cooled and stored in tanks before a tanker collects it and it is tested.",
        "At the plant, the milk is pasteurised at 72°C. The cream is then separated from the milk, and the remaining milk is homogenised and bottled. In the final stage, the cream is used to make butter and cheese, which are sold alongside the milk. The diagram notes that the milk is kept refrigerated at every stage after it leaves the farm. The seven stages are numbered in order from milking to the finished dairy products. Butter and cheese are made from the cream rather than being wasted."
      ], "163 words");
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
        "In the north, the university remains on the same site. A hall of residence has been added to the west of it, and the trees to the east have made way for a shopping centre. The old train station on the western edge of the city has gone; a new station now stands just south of the university, and a tram line has been built.",
        "The market on the west side of the centre has been replaced by a new shop, and a covered market has been built to the east. South of this, the road down to the port, once open to cars, is now for pedestrians only. The port area has gained a restaurant in the south-west and bars and clubs in the south-east, and bike hire is now available in the city centre."
      ], "201 words");

    const s1 = sample(1, "A coastal village, 1995 and today",
      "The maps below show a coastal village in 1995 and the present day.",
      fig("assets/task1/map-coastal-village.svg",
        "Two maps of a coastal village in 1995 and today, showing new housing, a marina, a hotel and a promenade",
        "The village in 1995 and today"),
      [
        "The two maps show how a coastal village has changed between 1995 and the present day.",
        "Overall, the village has grown considerably. Land that was once farmland is now occupied by housing, a hotel and a car park, and the harbour has been enlarged to include a marina.",
        "In 1995, the settlement consisted of a small group of houses inland, a harbour on the coast and a beach nearby. The southern side of the village was farmland.",
        "Today the housing has expanded southwards across the former farmland, and a new housing estate has been built. The harbour has been enlarged and now includes a marina for leisure boats. A hotel and a car park have also been built close to the beach, and a promenade now runs along the seafront. The harbour remains in the same place, although it now holds far more boats. The beach remains in the same place, but the area around it is now more developed."
      ], "160 words");

    const s2 = sample(2, "Pacific Railway Station",
      "The maps below show Pacific Railway Station in 1998 and now.",
      fig("assets/task1/map-pacific-station.svg",
        "Two maps of Pacific Railway Station in 1998 and today, showing more platforms and new retail space",
        "Pacific Railway Station: 1998 and today"),
      [
        "The maps show Pacific Railway Station in 1998 and in the present day.",
        "Overall, the station has been substantially expanded. It now has more platforms, a larger ticket office and a wider range of shops and food outlets, while the toilets have disappeared.",
        "In 1998, the station had four platforms and a single ticket office. A café stood beside the platforms, together with one shop and a separate block of toilets.",
        "Today the number of platforms has risen to seven, and the ticket office has been extended. The café remains, but the toilets have been removed and a supermarket has been built. There is also a new restaurant and a second shop, so the station now has more retail space than before. The station therefore has much more capacity and a wider choice of facilities for passengers. The number of platforms increased by three, and the ticket office is larger than in 1998."
      ], "153 words");

    const s3 = sample(3, "An island, 1990 and today",
      "The maps below show an island in 1990 and the present day.",
      fig("assets/task1/map-island.svg",
        "Two maps of an island in 1990 and today, showing an airport, hotels, a marina and a golf course replacing forest and a fishing village",
        "The island in 1990 and today"),
      [
        "The two maps show how an island has changed between 1990 and the present day.",
        "Overall, the island has been transformed from a quiet fishing community into a tourist destination. Most of its forest has been replaced by hotels, a resort and leisure facilities.",
        "In 1990, the island had a small fishing village on the coast, served by a pier, and a large area of forest covering much of the island. The beach was undeveloped.",
        "Today an airport has been built in the north-west, and hotels now occupy much of the northern side that was once forest. A marina has replaced the pier, and a resort and a golf course have been built in the centre of the island. The beach remains, but the natural vegetation has been largely built over. The main change is therefore economic: fishing has given way to tourism. Hotels and leisure facilities now take up much of the land."
      ], "154 words");

    const s4 = sample(4, "A town centre, 1980 and today",
      "The maps below show the centre of a town in 1980 and in the present day.",
      fig("assets/task1/map-town-centre.svg",
        "Two maps of a town centre in 1980 and today, showing a shopping centre and offices replacing a market hall and car park",
        "The town centre in 1980 and today"),
      [
        "The two maps show the centre of a town in 1980 and in the present day.",
        "Overall, the town centre has become a more commercial district. The market hall and the car park have been replaced by a shopping centre and offices, while the town hall, the library and the church remain in their original positions.",
        "In 1980, the market hall, the town hall and a large open car park stood on the northern side of the main road. South of the road were the library, a row of houses and the church.",
        "Today the market hall has been replaced by a shopping centre, and offices now stand where the car park used to be. The town hall has not changed. The library and the church are still in place across the road, but the houses have been converted into cafés on the ground floor with flats above. The road still runs through the centre, but the buildings on both sides now serve a wider area."
      ], "166 words");

    const s5 = sample(5, "A university campus",
      "The maps below show a university campus in 2000 and in the present day.",
      fig("assets/task1/map-university-campus.svg",
        "Two maps of a university campus in 2000 and today, showing a sports centre, science labs and student housing",
        "The university campus in 2000 and today"),
      [
        "The two maps show a university campus in 2000 and in the present day.",
        "Overall, the campus has been enlarged and rebuilt. The sports field has become an indoor sports centre, the car park has moved, and new teaching and residential buildings now fill the southern part of the site.",
        "In 2000, the campus was small and open. The main hall stood in the north-west corner, with the library beside it and a sports field to the east. The southern part of the site contained a car park and a single block of lecture rooms.",
        "Today the layout is much denser. The library has been extended, and a sports centre has been built where the field used to be. The old lecture rooms have been replaced by science laboratories, and student housing now occupies the former car park. A new car park has been laid out on the eastern edge of the site. Only the main hall is unchanged."
      ], "159 words");


    const n0 = sample(7, "Felixstone, 1967 and 2001",
      "The maps below show the town of Felixstone in 1967 and in 2001.",
      fig("assets/task1/map-felixstone.svg",
        "Two maps of Felixstone in 1967 and 2001, showing a golf course replacing farmland, a marina replacing the harbour, new apartments and a car park",
        "Felixstone in 1967 and 2001"),
      [
        "The maps show how the coastal town of Felixstone developed between 1967 and 2001.",
        "Overall, the town changed from a small fishing and farming settlement into a resort. Farmland was replaced by a golf course, the harbour became a marina, and new apartments and a car park appeared near the beach.",
        "In 1967, most of the land north of the main road was farmland. A hotel stood near the coast, with a row of shops along the seafront. A pier stood at the eastern end of the beach, and a small harbour lay just beyond it.",
        "By 2001 the farmland had gone and a golf course occupied the northern side. The shops remained, but several had become restaurants and cafés. The pier was still in place, and the harbour had been enlarged into a marina with moorings for pleasure boats. The most noticeable addition was a group of apartments and a large car park on the land behind the beach."
      ], "160 words");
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
        "The table shows that a car is used for more than one purpose, since the percentages total well over 100. Commuting is the most common reason, named by 55% of drivers, followed by business travel at 45% and taking children to school at 40%. Shopping and leisure are mentioned by only 15% each. Read together, the two visuals show that the car is the preferred means of transport and that commuting is the main reason people give for using it."
      ], "173 words");

    const s1 = sample(1, "Four towns and their age profile",
      "The bar chart shows the population of four towns in 2024, and the pie chart shows the age profile of residents in 2024.",
            combo("Population in 2024 (bars) and age profile in 2024 (pie)", [
        F.barsSvg({ labels: ["Riverside", "Hillcrest", "Laketon", "Meadowbank"], values: [62, 41, 34, 19],
          displays: ["62k", "41k", "34k", "19k"], yMax: 70, yStep: 20, h: 200, color: BLUE }),
        F.pieSvg({ slices: [["20–64", 54, BLUE], ["Under 20", 24, GREY], ["65+", 22, LIGHT]], r: 74 })
      ]),
      [
        "The bar chart shows the population of four towns in 2024, and the pie chart shows the age profile of residents in 2024.",
        "Overall, Riverside was the most populous town, while Meadowbank had the smallest population. The largest age group across the four towns was people of working age.",
        "The bar chart shows that Riverside had 62,000 residents, the highest figure, followed by Hillcrest with 41,000, Laketon with 34,000 and Meadowbank with 19,000. Riverside's population was more than three times that of Meadowbank.",
        "The pie chart shows that 54% of residents across the four towns were aged 20–64, while children under 20 made up 24% and people aged 65 and over accounted for 22%. The proportion of older residents is therefore almost as large as the proportion of children. Taken together, the charts show that the four towns differ widely in size, while people of working age make up more than half of the combined population."
      ], "156 words");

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
        "The South recorded an average income of $51,000, followed by the Coast at $46,000 and Central at $44,000. The North was the poorest region, at $38,000, which is a quarter less than the South. The Coast and Central regions were close enough to be almost indistinguishable, separated by only $2,000.",
        "In the South, housing accounted for 34% of income, more than food and transport combined at 32%. Food took 18% and leisure 16%, while transport was the smallest named category at 14%. The remaining 18% covered other expenses. Spending on housing was almost twice the amount spent on food."
      ], "154 words");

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
        "The bar chart shows that 58% of workers in Country A drive to work, while public transport accounts for 31% — 19% by bus and 12% by train. Cycling and walking together make up only 11%. Cars were therefore the most common way of travelling to work in Country A, although public transport carried nearly a third of commuters."
      ], "165 words");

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
        "The library received 1.2 million visits in 2010 and 1.6 million in 2015, an increase of a third. Numbers dropped to 1.1 million in 2020, the lowest figure shown, before rising to 1.9 million in 2024, almost a fifth more than in 2015.",
        "In 2024, borrowing books was the main reason for a visit, given by 46% of users. A further 28% came to study or work in the building, so almost three quarters of visits were for these two purposes. Events accounted for 14% and internet access for 12%. Taken together, the charts show that visits recovered strongly after 2020 and that borrowing books remained the main reason for visiting."
      ], "171 words");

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
        "The pie chart shows that 62% of workers in Country A were employed full-time in 2025, while 24% worked part-time and 14% were self-employed. Part-time and self-employed work together accounted for more than a third of the workforce. Taken together, the charts show that unemployment fell in both countries after 2010 while full-time work remained the most common form of employment in Country A."
      ], "178 words");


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
        "The bar chart shows why adults in three age groups took a course, and the pie chart shows who paid for it.",
        "Overall, personal interest mattered more with age, while qualifications mattered less, and the majority of learners paid for their own courses.",
        "Among people under 30, gaining a qualification was the most common reason, given by 45%, with 30% naming interest in the subject and 25% saying the course helped in their current job. For the 30–49 group the balance shifted: interest led at 40%, qualifications fell to 35%, and job relevance stayed at 25%.",
        "The oldest group showed the clearest difference. Interest in the subject was chosen by 60%, four times the share who mentioned qualifications (15%), while 25% again cited their job. The pie chart shows that students paid 55% of the cost themselves, employers covered 30% and the government only 15%. The shift towards interest was steady across the three age groups rather than sudden."
      ], "159 words");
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
