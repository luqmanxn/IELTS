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
        "The line graph compares the annual income of three bakeries in Calgary between 2000 and 2010.",
        "Overall, Mari Bakeshop had the highest income at the beginning of the period, but its earnings fell sharply after 2004. In contrast, the incomes of Amandine Bakery and Bolo Cakery increased over the decade, and Amandine had become the most successful by 2010.",
        "In 2000, Mari earned approximately $81,000, compared with $55,000 for Amandine and only $20,000 for Bolo. Mari's income then rose to a peak of about $92,000 in 2002 and remained close to $90,000 until 2004. After this point, however, it declined rapidly, falling to $52,000 in 2006 and then more gradually to $40,000 in 2010. By the end of the period, Mari earned less than half as much as it had at its peak.",
        "Amandine's income remained stable at around $55,000 until 2006, after which it increased considerably. It rose to approximately $68,000 in 2007 and nearly $96,000 in 2008, before reaching $105,000 in 2010, more than double Mari's figure. Bolo grew steadily throughout the period, from $20,000 to $65,000, and consequently overtook Mari to finish in second place."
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
        "The line graph shows average monthly percentage changes in the prices of nickel, copper and zinc during 2014.",
        "In general, prices rose most strongly early in the year, fell around the middle and recovered towards the end. Nickel changed the most, while copper was far more stable.",
        "Nickel and zinc followed a similar pattern. Nickel rose by 6% in January, the largest monthly increase of the three metals, but the rises then became smaller. In June its price fell by 3%, the largest fall on the graph, then fell slightly until October before rising by 1% in each of the last two months. Zinc's largest increase was 3% in February; it fell by 1% in June, stayed slightly negative until October, then rose by 2% in December.",
        "Copper changed much less. Its price rose by 2% in January and by smaller amounts over the next three months. It fell by only 0.5% in May and June, compared with nickel's 3% fall in June alone. Copper then rose in every remaining month, ending the year with an increase of 1.5% in December, below zinc's final figure."
      ], "185 words");

    const s2 = sample(2, "Museum visits, 2000–2020",
      "The graph below shows the number of visits to three museums in one country between 2000 and 2020.",
      lineViz("Annual visits to three museums, 2000–2020 (millions)",
        ["2000", "2005", "2010", "2015", "2020"],
        [
          { name: "Natural history museum", values: [4.2, 5.6, 7.1, 8.4, 9.1], color: BLUE },
          { name: "Science museum", values: [2.8, 3.9, 5.2, 6.6, 7.4], color: GREEN },
          { name: "Art gallery", values: [6.0, 6.4, 6.1, 5.6, 5.2], color: GREY, dash: true }
        ], 10),
      [
        "Between 2000 and 2020, annual visits to a natural history museum, a science museum and an art gallery in one country are shown in the line graph.",
        "Overall, visits to the natural history and science museums increased steadily, while visits to the art gallery declined after a small early rise. The art gallery therefore changed from the most visited to the least visited of the three.",
        "In 2000, the art gallery received 6 million visits, compared with 4.2 million for the natural history museum and 2.8 million for the science museum. Its figures rose slightly to a peak of 6.4 million in 2005, but then fell gradually. By 2020, it received only 5.2 million visits, fewer than at the start of the period.",
        "In contrast, both other museums grew throughout. The natural history museum overtook the art gallery before 2010 and finished highest, at 9.1 million visits, more than double its starting figure. The science museum rose from 2.8 million to 7.4 million, so its visits also more than doubled. It moved ahead of the art gallery as well, although it stayed below the natural history museum."
      ], "187 words");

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
        "The line graph compares the share of journeys to work made by bicycle in three cities from 2005 to 2020.",
        "Cycling became more common in all three cities over the period. Amsterdam had the highest share throughout and Manchester the lowest, although Manchester grew fastest in relative terms, while Copenhagen recorded the largest rise in percentage points.",
        "In 2005, bicycles were used for 28% of commuter journeys in Amsterdam and 20% in Copenhagen, compared with only 3% in Manchester. By 2020, the figures had reached 36% in Amsterdam and 31% in Copenhagen. Copenhagen therefore rose by 11 percentage points, more than Amsterdam's increase of 8 points, and the gap between the two cities narrowed from 8 to 5 percentage points.",
        "Manchester's share increased from 3% to 12% over the same period. This was a rise of 9 percentage points, but in relative terms the proportion had quadrupled, which was faster growth than in either of the other cities. Despite this increase, cycling in Manchester remained far less common: its final figure was less than half Copenhagen's and exactly one third of Amsterdam's."
      ], "182 words");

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
        "Average monthly rents for one-bedroom flats in Dublin, Berlin and Lisbon are compared in the line graph over the period from 2010 to 2024.",
        "Rents increased in all three capital cities, and Dublin remained the most expensive throughout. Lisbon started with the lowest rent but rose fastest in relative terms, so it moved ahead of Berlin by the end of the period.",
        "Dublin had the highest rent at every point shown. The average cost of a one-bedroom flat there rose from €900 a month in 2010 to €1,250 in 2018 and €1,500 in 2024, an increase of two thirds. Berlin was cheaper throughout, although its rent also rose steadily, from €700 to €1,050 over the same period, a rise of 50%.",
        "Lisbon started lowest, at €600 a month in 2010, and was still below Berlin in 2018, at €820 compared with €900. By 2024, however, its average rent had reached €1,100, almost double the starting figure and the fastest relative rise of the three cities. It therefore finished €50 a month above Berlin, although it remained €400 below Dublin."
      ], "179 words");

    const s5 = sample(5, "Household electricity use",
      "The graph below shows average annual electricity consumption per household in two countries between 1990 and 2020.",
      lineViz("Average annual electricity consumption per household, 1990–2020 (kWh)",
        ["1990", "2000", "2010", "2015", "2020"],
        [
          { name: "Country A", values: [4800, 5600, 5200, 4100, 3600], color: BLUE },
          { name: "Country B", values: [2100, 2600, 3100, 3300, 3400], color: GREY, dash: true }
        ], 6000),
      [
        "The line graph shows how much electricity an average household used each year in two countries between 1990 and 2020, measured in kilowatt hours.",
        "Household electricity use fell in Country A after an early peak, whereas it rose steadily in Country B. The two countries therefore became much closer by the end of the period, although use remained slightly higher in Country A.",
        "In 1990, an average household in Country A used 4,800 kWh a year, more than twice the figure of 2,100 kWh in Country B. Consumption in Country A rose to a peak of 5,600 kWh in 2000, but then declined. The fall became sharper after 2010, when use dropped from 5,200 kWh to 3,600 kWh in 2020. This final figure was a quarter lower than in 1990.",
        "Country B moved in the opposite direction. Its consumption increased steadily from 2,100 kWh in 1990 to 3,100 kWh in 2010, before rising more slowly to 3,400 kWh in 2020. As a result, the gap between the two countries narrowed from 2,700 kWh at the start to only 200 kWh by the end of the period."
      ], "186 words");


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
        "The line graph compares the share of the population aged 65 and over in Japan, Sweden and the USA from 1940 to 2040; the 2040 figures are projections.",
        "All three populations became older, but the change was greater in Japan than in Sweden or the USA. Japan moved from the lowest share of older people to the highest, and this gap is expected to widen further.",
        "Sweden and the USA aged more gradually. In 1940, people aged 65 and over made up 7% of Sweden's population and 9% of the population of the USA. By 2000, these figures had risen to 18% and 12% respectively, so Sweden had moved ahead. In 2020, the shares were 20% and 16%, and they are projected to reach 23% and 20% by 2040.",
        "Japan started lowest, at only 5% in 1940, and was only 9% in 1980. Its share then rose sharply, to 17% in 2000 and 29% in 2020, well above both other countries. By 2040, it is expected to reach 37%, or more than one person in three, compared with less than a quarter in Sweden and the USA."
      ], "187 words");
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
        "The chart compares the average daily time that tourists from China, the United States, Turkey and Brazil spent reading, at the beach and sightseeing in Greece in August 2019.",
        "Overall, reading and the beach took up most of the day for every nationality, while sightseeing took the least time. The Chinese spent far longer reading than the other groups, while Brazilians spent the longest at the beach and were the only group to spend more time there than reading.",
        "Chinese tourists spent eight hours a day reading, three hours more than American tourists and double the four hours recorded for both Turkish and Brazilian visitors. Only the Chinese and Americans spent more time reading than at the beach, and the difference was much larger for the Chinese.",
        "At the beach, Brazilians spent six hours, followed by Turkish tourists at five hours and Americans at four, while the Chinese spent only three hours, the lowest figure. Sightseeing took three hours for American and Turkish tourists, two for Brazilians and just one for the Chinese. Each nationality nevertheless spent twelve hours a day on the three activities in total."
      ], "187 words");

    const s1 = sample(1, "Internet access, 2000–2020",
      "The chart below shows the percentage of households with internet access in one European country in 2000, 2010 and 2020.",
      barViz("Households with internet access, 2000–2020", [
        ["2000", 62, "62%"], ["2010", 78, "78%"], ["2020", 91, "91%"]
      ]),
      [
        "The bar chart shows the proportion of households that had internet access in a European country in 2000, 2010 and 2020.",
        "Overall, internet access increased steadily throughout the period and was available in almost all households by the final year. As access became more common, the difference between connected and unconnected households became much wider, rather than smaller.",
        "In 2000, 62% of households were connected, which means that the remaining 38% had no internet access. The connected share was therefore 24 percentage points higher, but fewer than twice as many households were connected as unconnected. By 2010, access had risen by 16 percentage points to 78%, leaving 22% of households without a connection.",
        "Growth was slightly slower during the following decade, but access still increased by a further 13 percentage points to reach 91% in 2020. Only 9% of households remained without a connection, so the connected share was 82 percentage points higher, a ratio of about ten to one. Across the whole period, access rose by 29 percentage points, while the unconnected share fell to less than a quarter of its starting level."
      ], "184 words");

    const s2 = sample(2, "Housework and childcare in four countries",
      "The chart below shows the average number of hours per week that men and women spent on housework and childcare in four countries.",
      pairBars("Average weekly hours of housework and childcare", ["Men", "Women"], [
        ["Japan", 3, "3", 16, "16"],
        ["Italy", 5, "5", 20, "20"],
        ["UK", 8, "8", 15, "15"],
        ["Sweden", 10, "10", 14, "14"]
      ]),
      [
        "The bar chart compares the average weekly hours spent on housework and childcare by men and women in Japan, Italy, the United Kingdom and Sweden.",
        "Women spent more time than men on these tasks in every country. The largest difference in hours was in Italy, followed closely by Japan, while the gap was narrower in the United Kingdom and narrowest in Sweden.",
        "Italy recorded the highest figure for women, at 20 hours per week, compared with five hours for men, so Italian women did four times as much as Italian men. In Japan, women spent 16 hours and men only three hours. The difference of 13 hours was slightly smaller than Italy's 15-hour gap, but Japanese women spent more than five times as long as Japanese men.",
        "In the United Kingdom, women averaged 15 hours a week, while men averaged eight hours, just over half the women's figure. Sweden had the narrowest gap, at 14 hours for women and 10 hours for men; in other words, Swedish women did 40% more than Swedish men. Swedish men also spent more time on these tasks than men elsewhere."
      ], "186 words");

    const s3 = sample(3, "Why international students chose a university",
      "The chart below shows the main reasons why international students chose one particular university, as a percentage of those surveyed.",
      barViz("Main reason for choosing the university (% of respondents)", [
        ["Close to home", 38, "38%"], ["Course reputation", 27, "27%"],
        ["Low fees", 16, "16%"], ["Family advice", 12, "12%"], ["Other", 7, "7%"]
      ]),
      [
        "The bar chart shows the main reasons given by international students for choosing a particular university, expressed as percentages of the students surveyed.",
        "In general, being close to home was the most common reason, followed by the reputation of the course. Low fees and family advice were chosen by much smaller proportions of students, while other reasons were the least common.",
        "Close to home was selected by 38% of respondents, making it the clear leading reason. Course reputation came second, at 27%, just over a quarter of the total. Together, these two reasons accounted for 65% of responses, almost two thirds, and the figure for location was 11 percentage points higher than the figure for reputation.",
        "The remaining reasons were considerably less common. Low fees were the main reason for 16% of students, while 12% had mainly followed advice from their family. Only 7% chose other reasons, so this category was less than half the size of the low-fees group. The leading reason was also more than twice as common as low fees and more than five times as common as other reasons."
      ], "183 words");

    const s4 = sample(4, "Recycling in five countries, 2023",
      "The chart below shows the percentage of household waste that was recycled in five countries in 2023.",
      barViz("Household waste recycled, 2023 (% of total waste)", [
        ["Germany", 67, "67%"], ["Austria", 62, "62%"], ["South Korea", 60, "60%"],
        ["United Kingdom", 44, "44%"], ["Turkey", 12, "12%"]
      ]),
      [
        "The proportions of household waste recycled in Germany, Austria, South Korea, the United Kingdom and Turkey in 2023 are shown in the bar chart.",
        "Germany, Austria and South Korea formed a clear leading group and recycled most of their household waste. The rate in the United Kingdom was considerably lower, while Turkey recycled by far the smallest proportion.",
        "Germany had the highest recycling rate, at 67% of household waste. Austria followed at 62%, five percentage points behind Germany, and South Korea was close behind at 60%, only two percentage points below Austria. Only seven percentage points separated Germany from South Korea, so the three leading countries had broadly similar rates, each recycling at least three fifths of household waste.",
        "By contrast, the United Kingdom recycled 44% of its household waste, which was less than half and 16 percentage points below South Korea. Turkey's rate was much lower still, at only 12%, or roughly one eighth of household waste. Germany's rate was therefore 55 percentage points higher than Turkey's and more than five times as large."
      ], "175 words");

    const s5 = sample(5, "Bus and car journeys in four cities, 2024",
      "The chart below shows the number of journeys made by bus and by car in four cities in 2024.",
      pairBars("Journeys by bus and by car, 2024 (millions)", ["Bus", "Car"], [
        ["Amsterdam", 120, "120", 210, "210"],
        ["Copenhagen", 95, "95", 180, "180"],
        ["Manchester", 140, "140", 320, "320"],
        ["Leeds", 80, "80", 260, "260"]
      ]),
      [
        "The numbers of bus and car journeys made in Amsterdam, Copenhagen, Manchester and Leeds in 2024 are compared in the chart.",
        "Overall, more journeys were made by car than by bus in every city. The absolute difference was largest in Manchester and Leeds and smallest in Copenhagen, but relative to bus use, it was widest in Leeds and narrowest in Amsterdam.",
        "Amsterdam recorded 120 million bus journeys and 210 million car journeys, a difference of 90 million, so there were fewer than twice as many car journeys as bus journeys. Copenhagen had the smallest absolute gap, at 85 million journeys, with 95 million by bus and 180 million by car, the lowest car figure of the four cities.",
        "Manchester had both the highest bus figure, at 140 million journeys, and the highest car figure, at 320 million, giving an absolute difference of 180 million. Leeds had the same absolute difference, with only 80 million bus journeys compared with 260 million by car. In relative terms, however, Leeds had the widest gap, as there were more than three times as many car journeys as bus journeys there."
      ], "186 words");


    const n0 = sample(7, "Spending on six consumer goods in France and Britain",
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
        "The bar chart compares how much money was spent in France and Britain on six consumer goods: photographic film, toys, CDs, tennis racquets, perfumes and personal stereos.",
        "Overall, Britain spent more than France on most of the products, while France spent more on photographic film and tennis racquets. The amounts spent on individual goods were broadly similar in both countries.",
        "Britain's highest spending was on personal stereos, at £185,000, which was £20,000 more than France spent on the same product and the largest difference for any item. Britain also spent more on toys, at £180,000 compared with £165,000 in France, on perfumes, at £175,000 compared with £160,000, and on CDs, at £170,000 compared with £155,000; in each case, the difference was £15,000.",
        "France spent more on photographic film, at £175,000, compared with £160,000 in Britain, a difference of £15,000. It also spent slightly more on tennis racquets, at £150,000, while Britain spent £145,000, the lowest figure in the chart. Across all six goods, total spending was £1,015,000 in Britain and £970,000 in France, a difference of £45,000."
      ], "177 words");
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
        "The two pie charts compare the division of energy capacity among five sources in 2015 with the forecast division in 2040, when total capacity is expected to rise from 6,688 gigawatts (GW) to 11,678 GW.",
        "Overall, fossil fuels should remain the largest source, although their share will fall, while solar and wind will take much larger shares and nuclear will become the smallest source. However, every source will provide more capacity in absolute terms as the total grows.",
        "Fossil fuels accounted for 64% of capacity in 2015, or about 4,280 GW. Their share is forecast to fall to 44% by 2040, yet the amount should rise to approximately 5,138 GW. Other renewables will follow a similar pattern: their share will slip from 23% to 21%, while capacity will increase from roughly 1,538 GW to 2,452 GW.",
        "Solar power should change most, rising from 2% (about 134 GW) to 18% (about 2,102 GW). Wind will grow, from 5% to 12%, or from approximately 334 GW to 1,401 GW. The nuclear share, in contrast, will fall from 6% to 5%, although capacity will increase from about 401 GW to 584 GW."
      ], "189 words");

    const s1 = sample(1, "Household spending, 2024",
      "The pie chart below shows how an average household in one country divided its monthly spending in 2024.",
      pieViz("Average monthly household spending, 2024", [
        ["Housing", 42, BLUE], ["Food", 24, GREY], ["Transport", 18, LIGHT], ["Other", 16, DARK]
      ]),
      [
        "The pie chart illustrates how the monthly expenditure of an average household in one country was divided among four categories in 2024.",
        "In general, housing accounted for by far the largest share of spending. Food was the second largest category, whereas transport and other costs formed the two smallest categories and were close to each other in size.",
        "Housing took 42% of the monthly budget, just over two fifths of the total and considerably more than any other category. Food followed at 24%, approximately one quarter of expenditure, but this was 18 percentage points below the figure for housing. In other words, housing alone received almost twice the share allocated to food, and it equalled food and transport combined.",
        "Transport accounted for 18% of spending, six percentage points less than food. Other costs were only slightly lower, at 16%, making them the smallest category in the chart. The difference between transport and other costs was therefore narrow, at just two percentage points. By comparison, the share for housing was more than double that for transport and over two and a half times that for other costs."
      ], "186 words");

    const s2 = sample(2, "Electricity sources, 2000 and 2020",
      "The pie charts below show the sources of electricity generated in one country in 2000 and in 2020.",
      piePair("Sources of electricity generation, 2000 and 2020", [
        { title: "2000", rows: [["Coal", 52, BLUE], ["Gas", 24, GREY], ["Nuclear", 15, LIGHT], ["Renewables", 9, GREEN]] },
        { title: "2020", rows: [["Coal", 28, BLUE], ["Gas", 30, GREY], ["Nuclear", 14, LIGHT], ["Renewables", 28, GREEN]] }
      ]),
      [
        "The two pie charts compare the proportions of electricity generated from four sources in one country in 2000 and 2020.",
        "Overall, coal lost its dominant position over the twenty-year period, while renewables increased their share considerably. Gas became the largest source by the later year, and nuclear power changed very little.",
        "In 2000, coal supplied 52% of electricity, just over half of the total and more than twice the share of gas, which stood at 24%. Nuclear power accounted for a further 15%. Renewables formed the smallest category, at only 9%, well below each of the other three sources. Coal and gas together thus supplied over three quarters of electricity in the earlier year.",
        "By 2020, the pattern had changed markedly. The share for coal had fallen to 28%, a drop of 24 percentage points, while renewables had risen to the same figure, more than trebling their earlier share. Gas increased more modestly, from 24% to 30%, but this was enough to make it the leading source. In contrast, nuclear power remained broadly stable, slipping by only one percentage point to 14%."
      ], "182 words");

    const s3 = sample(3, "Where adults get their news, 2005 and 2025",
      "The pie charts below show the main sources of news for adults in one country in 2005 and 2025.",
      piePair("Main source of news for adults, 2005 and 2025", [
        { title: "2005", rows: [["Television", 48, BLUE], ["Newspapers", 32, GREY], ["Radio", 12, LIGHT], ["Online", 8, GREEN]] },
        { title: "2025", rows: [["Online", 55, GREEN], ["Television", 25, BLUE], ["Newspapers", 12, GREY], ["Radio", 8, LIGHT]] }
      ]),
      [
        "The two pie charts compare the main sources of news used by adults in one country in 2005 and 2025.",
        "Broadly, online sources replaced television as the main source of news over the period. Television and newspapers both lost substantial shares, while radio declined to become the smallest source by the later year.",
        "In 2005, television was the main source for 48% of adults, almost half of the total. Newspapers followed at 32%, so these two traditional sources together accounted for 80% of adults. Radio was considerably less important, at 12%, and online sources were used by only 8%.",
        "By 2025, online sources had risen sharply to 55%, an increase of 47 percentage points, and were the main source for a majority of adults. Television fell to 25%, roughly half its former share, while newspapers dropped to 12%. Radio also declined, to 8%. Consequently, television and newspapers together accounted for only 37% of adults, less than online sources alone. Online sources were therefore used by more than twice as many adults as television."
      ], "173 words");

    const s4 = sample(4, "Household water use, 2023",
      "The pie chart below shows how an average household in one country used water in 2023.",
      pieViz("Average household water use, 2023", [
        ["Showers and baths", 34, BLUE], ["Toilets", 24, GREY], ["Laundry", 18, LIGHT],
        ["Kitchen", 14, GREEN], ["Garden", 10, ORANGE]
      ]),
      [
        "The pie chart shows the different uses of water in an average household in one country in 2023.",
        "The main pattern is that showers and baths accounted for the largest share of household water use, followed by toilets. Laundry formed the middle category, while the kitchen and, in particular, the garden took the smallest shares.",
        "Showers and baths used 34% of the water, just over one third of the total and ten percentage points more than toilets, at 24%. Toilets therefore accounted for almost one quarter of consumption. Laundry followed at 18%, somewhat below toilets but still above the two remaining uses. Together, showers, baths and laundry represented just over half of all water used in the home.",
        "The kitchen accounted for 14% of household consumption, four percentage points less than laundry. Garden use was lower still, at 10%, making it the smallest category in the chart. Indeed, showers and baths alone used more than three times as much water as the garden, and over twice the proportion used in the kitchen. Toilets, too, accounted for well over twice the garden share."
      ], "182 words");

    const s5 = sample(5, "How people pay, 2015 and 2025",
      "The pie charts below show how people in one country paid for goods and services in 2015 and in 2025.",
      piePair("Methods of payment, 2015 and 2025", [
        { title: "2015", rows: [["Cash", 46, BLUE], ["Debit or credit card", 42, GREY], ["Mobile payment", 8, GREEN], ["Other", 4, LIGHT]] },
        { title: "2025", rows: [["Debit or credit card", 40, GREY], ["Mobile payment", 38, GREEN], ["Cash", 18, BLUE], ["Other", 4, LIGHT]] }
      ]),
      [
        "The two pie charts show the payment methods used for goods and services in one country in 2015 and 2025.",
        "In general, cash lost its position as the most common method of payment, whereas mobile payments grew from a minor method to almost equal cards. Cards ended the period as the leading method, and other methods remained the smallest category throughout.",
        "In 2015, cash was used for 46% of payments, slightly ahead of debit or credit cards, at 42%. These two methods dominated, while mobile payment accounted for only 8%. Other methods formed the smallest category, at just 4%, half the share recorded for mobile payments.",
        "By 2025, cards had become the leading method, although their share had fallen slightly to 40%. Mobile payments had risen sharply to 38%, an increase of 30 percentage points and almost a fivefold rise in share, leaving them only two percentage points behind cards. In contrast, cash dropped to 18%, less than half its former share. Other methods were unchanged at 4%, so cards and mobile payments together accounted for over three quarters of payments."
      ], "181 words");


    const n0 = sample(7, "Electricity in Germany and France, 2009",
      "The pie charts below show the electricity generated in Germany and France from all sources in 2009.",
      piePair("Sources of electricity generation in Germany and France, 2009", [
        { title: "Germany", rows: [["Thermal", 60, BLUE], ["Nuclear", 23, GREY], ["Renewables", 17, GREEN]] },
        { title: "France", rows: [["Nuclear", 75, GREY], ["Thermal", 10, BLUE], ["Renewables", 10, GREEN], ["Hydro", 5, LIGHT]] }
      ]),
      [
        "The two pie charts compare the sources used to generate electricity in Germany and France in 2009.",
        "Overall, the two countries relied on very different sources: thermal power was dominant in Germany, whereas nuclear power provided by far the largest share in France. Hydro power was shown as a separate category only in the French chart.",
        "In Germany, thermal sources supplied 60% of electricity, well over half of the total. Nuclear power accounted for 23%, a little under one quarter, while renewables made up the remaining 17%. Thermal sources therefore supplied more than two and a half times as much electricity as nuclear power in Germany.",
        "The pattern in France was almost the reverse. Nuclear power supplied 75% of electricity, three quarters of the total and over three times the German share. Thermal sources and renewables each accounted for 10%, considerably below their proportions in Germany. Hydro power, shown separately in the French chart, added a further 5% and was the smallest category. The thermal share in Germany was 50 percentage points higher than in France, while the labelled renewables share was seven percentage points higher."
      ], "186 words");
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
        "The table compares estimated adult literacy rates for men and women in five world regions, and the world average, between 2000 and 2004.",
        "Overall, literacy was highest in Europe, followed by the Americas and Oceania, and lowest in Africa. In every region, men had a higher rate than women, although the difference was much larger in Africa and Asia than elsewhere.",
        "Europe had the highest rate, at 98.8%, with 99.2% of men and 98.5% of women literate, a difference of less than one percentage point. The Americas and Oceania followed closely, at 93.6% and 93.4% respectively, just over five points below Europe, and the gap between men and women was small in both regions.",
        "Asia and Africa recorded lower rates and wider differences between the sexes. In Asia, 85.9% of men were literate, compared with 72.5% of women, giving an overall rate of 79.3%. Africa had the lowest figure, at 62.5%: only 53.9% of women could read and write, against 71.6% of men, a gap of nearly eighteen points. Worldwide, the rate was 82.2%, with rates of 87.2% for men and 77.3% for women."
      ], "184 words");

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
        "The table compares the underground railway systems of six cities by opening year, route length and annual passenger numbers.",
        "The three oldest systems, in London, Paris and Tokyo, are longer and carry far more passengers than the three newer systems. London has the longest route, Tokyo carries the most passengers, and Kyoto has the shortest route and the fewest passengers.",
        "London opened first, in 1863, and its 394-kilometre route is almost twice as long as the Paris route of 199 kilometres, opened in 1900. However, Paris carries 1,191 million passengers a year, compared with 775 million in London. Tokyo, opened in 1927, has only 155 kilometres of route, yet it carries 1,927 million passengers, nearly two and a half times the London figure.",
        "The newer systems are smaller. Washington DC, opened in 1976, has 126 kilometres of route and carries 144 million passengers a year. Kyoto, opened in 1981, has just 11 kilometres and 45 million passengers, while Los Angeles, opened in 2001, has 28 kilometres and 50 million passengers. Los Angeles therefore has more than twice Kyoto's route length, although passenger numbers are similar."
      ], "185 words");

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
        "The table shows how household income was divided between housing, food, transport and other spending in five countries in 2024.",
        "Overall, food took the largest share of income in Nigeria and Brazil, whereas housing took a larger share than food in the United Kingdom and Germany. In Japan, food and housing were close, and transport shares were closer together.",
        "Nigeria spent the highest proportion on food, at 45% of household income, while housing and transport each accounted for 20%. Brazil was similar, although closer: 30% was spent on food, 28% on housing and 18% on transport. In Japan, food also took slightly more than housing, at 24% compared with 22%, while transport was lowest, at 14%.",
        "The pattern differed in the United Kingdom and Germany. In the United Kingdom, housing took 32%, the highest housing figure, while food took only 16% and transport 15%. In Germany, housing accounted for 27% and transport for 17%, while food took just 15%, the lowest food share. Other spending accounted for 37% in the United Kingdom and 41% in Germany, compared with 15% in Nigeria."
      ], "181 words");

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
        "The table compares international tourist arrivals and tourism receipts in five countries in 2019 and 2023.",
        "Overall, France received the most visitors in both years, but Spain earned the most from tourism. Thailand recorded a sharp fall in both measures, while Italy's visitors fell but its receipts rose, and Egypt remained the smallest destination.",
        "France and Spain both grew on both measures. French arrivals rose from 90.0 million in 2019 to 100.0 million in 2023, and receipts increased from US$63.5 billion to US$68.0 billion. Spain received fewer visitors than France, with arrivals rising from 83.5 million to 85.1 million, but earned more: its receipts grew from US$79.7 billion to US$89.0 billion, the highest figure.",
        "In contrast, Thailand and Italy received fewer visitors in 2023. Thailand fell most sharply: arrivals dropped from 39.9 million to 28.1 million and receipts dropped from US$60.5 billion to US$33.0 billion, a fall of almost half. Italian arrivals fell from 64.5 million to 57.2 million, although receipts rose, from US$49.6 billion to US$51.0 billion. Egypt had the fewest arrivals and lowest receipts in both years, but both increased, to 14.9 million arrivals and US$14.0 billion."
      ], "189 words");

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
        "The table compares five occupations in one country in 2024 by average salary, weekly working hours and paid holiday.",
        "Overall, software developers earned the highest salary, while chefs earned the least despite working the longest week. Secondary teachers received by far the most paid holiday, whereas nurses worked the shortest week.",
        "Software developers earned an average salary of €68,000 for a 40-hour week, with five weeks of paid holiday. Secondary teachers earned €48,000, €20,000 less, but worked 39 hours a week and received 12 weeks of holiday, twice as much as the next highest figure. Nurses earned slightly less, at €45,000, and worked 38 hours, the shortest week, with six weeks of holiday.",
        "Bus drivers and chefs were paid less and worked longer hours. A bus driver earned €36,000 for a 42-hour week and received six weeks of holiday, the same as a nurse. Chefs worked 48 hours a week, the longest week in the table, but earned only €32,000 and received four weeks of holiday, the lowest figures for both. A chef therefore worked ten hours more each week than a nurse, yet earned €13,000 less."
      ], "187 words");

    const s5 = sample(5, "Cinema in five countries, 2023",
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
        "The table gives cinema admissions, average ticket prices and the number of screens in five countries in 2023.",
        "Overall, China had the largest audience and the most screens, while Nigeria had the fewest admissions and screens. Ticket prices differed considerably, with the United States charging the highest average price and India the lowest.",
        "China recorded 1,180 million admissions and had 82,000 screens, more than twice the number in the United States. India had the second largest audience, with 980 million admissions, although it had only 9,500 screens. The United States recorded 820 million admissions and 40,000 screens, so its audience was smaller than those of China and India, but it had far more screens than India.",
        "France and Nigeria had much smaller audiences. France recorded 180 million admissions and had 2,100 screens, while Nigeria recorded only 12 million admissions, with 320 screens. Prices also varied widely: an average ticket cost US$10.80 in the United States, exactly six times the Indian price of US$1.80. France charged US$7.40 and China US$5.90, whereas a ticket in Nigeria cost US$2.10, only slightly more than in India."
      ], "182 words");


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
        "The table shows the proportion and number of people living in poverty in different types of family in Australia in 1999.",
        "People in sole-parent families were the most likely to live in poverty, but couples with children made up the largest number of people in poverty. Aged couples had the lowest rate, and the two aged groups contained the smallest numbers.",
        "The highest rate was for sole-parent families, where 21% of people lived in poverty, more than five times the rate for aged couples, at 4%, the lowest figure in the table. Couples with children had the second highest rate, at 12%, followed by couples without children, at 7%, and single aged people, at 6%. Across all households, the rate was 11%.",
        "The order differed when actual numbers were compared. Couples with children accounted for 933,000 of the 1,837,000 people in poverty, slightly more than half of the total. Sole-parent families contained 232,000 people, a similar number to the 211,000 in couples without children. By contrast, only 54,000 single aged people and 48,000 people in aged couples lived in poverty, the two smallest figures."
      ], "184 words");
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
    const s1 = sample(1, "Bottled drinking water",
      "The diagram below shows the stages by which bottled drinking water is produced.",
      fig("assets/task1/process-bottled-water.svg",
        "Process diagram of the six stages of bottled water production, from extraction to distribution",
        "Bottled water production: six stages"),
      [
        "The diagram shows how drinking water is taken from a natural source and prepared for sale in bottles.",
        "Overall, the process begins at a natural spring and ends with crates of filled bottles being delivered to shops. The water is first cleaned and checked, and it is then sterilised before it is bottled and packed for distribution.",
        "At the first stage, water is extracted from the spring. It is then passed through sand filtration, a stage in which particles are removed from the water. After filtration, the mineral content is adjusted, and the water is checked before it moves to the next part of the process. These early stages therefore deal only with the water itself, before any bottles are filled.",
        "The prepared water is next sterilised with ultraviolet light. Once this treatment is complete, the water is filled into bottles, and each bottle is sealed and labelled. The finished bottles are then packed into crates in groups for transport. Finally, the crates are distributed to shops, where the bottled water is ready for sale to customers."
      ], "177 words");

    const s2 = sample(2, "How bees make honey",
      "The diagram below illustrates how bees produce honey.",
      fig("assets/task1/process-honey.svg",
        "Process diagram of the seven stages by which bees produce honey",
        "How bees produce honey: seven stages"),
      [
        "The diagram explains how bees turn nectar collected from flowers into honey inside their hive.",
        "In general, the bees carry out every part of the process themselves, from building the hive to filling its wax cells. The main change takes place at the end, when water leaves the nectar and it thickens into honey.",
        "First, the bees build a hive that is made up of wax cells. They then leave the hive in search of flowers, from which nectar is collected. After the nectar has been gathered, it is carried back to the hive by the bees. This return journey brings the raw material for honey from the flowers to the cells where it will be stored.",
        "Back inside the hive, the nectar is placed in the wax cells. The bees then fan the filled cells with their wings, moving air across the nectar. As a result, water in the nectar evaporates. When enough of this water has gone, the nectar thickens and becomes honey, which completes the process shown in the diagram."
      ], "173 words");

    const s3 = sample(3, "Recycling glass bottles",
      "The diagram below shows the process by which glass bottles are recycled.",
      fig("assets/task1/process-glass.svg",
        "Process diagram of the six stages of glass bottle recycling",
        "Glass bottle recycling: six stages"),
      [
        "The diagram describes how used glass bottles are recycled and returned to shops as new filled bottles.",
        "Overall, empty bottles collected from homes are cleaned, crushed and melted at a recycling plant before they are formed into new bottles. The process therefore ends in shops, with newly made bottles that have been filled for sale.",
        "The process starts when empty bottles are collected from households and taken to a recycling plant. At the plant, the bottles are sorted by colour before they move on to be washed. They are then washed to remove any contents that remain inside them. After washing, the clean bottles are crushed into small pieces, which are known as cullet.",
        "The cullet is next melted in a furnace at 1,500°C, turning the solid pieces back into liquid glass. This molten glass is then moulded into the shape of new bottles. Once the bottles have been formed, they are filled and sent to shops. The glass has therefore completed a full cycle, from an empty used bottle to a new filled one."
      ], "175 words");

    const s4 = sample(4, "Olive oil production",
      "The diagram below shows the stages by which olive oil is produced.",
      fig("assets/task1/process-olive-oil.svg",
        "Process diagram of the six stages of olive oil production",
        "Olive oil production: six stages"),
      [
        "The diagram shows how olives are harvested and turned into bottled olive oil.",
        "Taken as a whole, the process moves from whole fruit in the grove to filtered oil in bottles. The olives are cleaned and crushed before the oil is pressed from the paste, filtered and bottled, with no heating used during pressing.",
        "First, the olives are harvested, either by hand or by machine. Leaves and twigs are then removed from the picked fruit, and the olives are washed in cold water. This cleaning stage leaves only the fruit ready for the next stage. The washed olives are then crushed until they form a thick paste, which contains the oil that will be released in the next stage.",
        "The paste is next pressed, and this pressure releases the oil from the crushed fruit. Because no heat is applied at this stage, the oil is cold-pressed. After pressing, the oil is filtered before bottling. It is then put into bottles as the finished product, ready to be sold as olive oil."
      ], "171 words");

    const s5 = sample(5, "Hydroelectric power",
      "The diagram below shows how a hydroelectric power station generates electricity.",
      fig("assets/task1/process-hydro.svg",
        "Process diagram of how a hydroelectric power station generates electricity in six stages",
        "Hydroelectric power: six stages"),
      [
        "The diagram explains how electricity is generated from moving water at a hydroelectric power station.",
        "In general, water stored behind a dam is released so that its movement can turn a turbine and drive a generator. The voltage of the electricity produced is then raised, and it is sent to the national grid, while the water continues into the river below.",
        "At the beginning of the process, water is stored in a reservoir behind a dam. The water is then released and flows down a tunnel. The force of this moving water turns a turbine inside the station. As the turbine turns, it drives a generator, and the generator produces electricity from the movement of the water.",
        "After it has been produced, the electricity passes through a transformer, which raises its voltage. It is then sent from the power station to the national grid for wider distribution. The water follows a different path after turning the turbine. It flows on into the river below the station, completing the journey of the water through the process."
      ], "175 words");


    const n1 = sample(6, "How chocolate is made",
      "The diagram below shows the stages by which chocolate is produced.",
      fig("assets/task1/process-chocolate.svg",
        "Process diagram of the seven stages of chocolate production, from harvesting cocoa pods to wrapping the finished bar",
        "Chocolate production: seven stages"),
      [
        "The diagram shows how cocoa pods harvested on a farm are turned into wrapped bars of chocolate.",
        "Overall, the early stages take place before the beans reach a factory, where they are roasted, ground and pressed. Sugar and milk are added only near the end, after the cocoa butter and cocoa powder have been separated and are mixed together again.",
        "First, cocoa pods are harvested by hand, and the beans are taken out of the pods. The beans are then left to ferment, after which they are spread out to dry in the sun. Once the beans are dry, they are sent to a factory for the remaining stages.",
        "At the factory, the beans are roasted and their shells are removed. The beans are then ground into a thick paste, which is pressed to separate the cocoa butter from the cocoa powder. Next, the butter and powder are mixed with sugar and milk. This mixture is moulded into bars, and the finished bars are wrapped, completing the production of the chocolate."
      ], "171 words");

    const n2 = sample(7, "Milk production and processing",
      "The diagram below shows the stages by which milk is produced and processed for sale.",
      fig("assets/task1/process-milk.svg",
        "Process diagram of the seven stages of milk production, from milking the cows to making butter and cheese from the cream",
        "Milk production: seven stages"),
      [
        "The diagram describes how milk is produced on a farm and processed before it is sold, together with butter and cheese made from its cream.",
        "The process begins with cows being milked and ends with bottled milk for sale. Cream separated from the milk during processing is used in the final stage to make butter and cheese as separate dairy products.",
        "On the farm, the cows are milked twice a day. The milk is then cooled and stored in tanks until it is collected. A tanker collects the milk, and the milk is tested before it is processed further. The milk has therefore left the farm before the main processing stages begin.",
        "At the processing plant, the milk is pasteurised at 72°C. The cream is then separated from the rest of the milk. After separation, the remaining milk is homogenised and put into bottles for sale. Finally, the cream that was removed earlier is used to make butter and cheese, so the process produces bottled milk as well as other dairy products."
      ], "172 words");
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

    const e0 = sample(1, "Nelson, 2000 and the present day",
      "The maps below show the city of Nelson in 2000 and the present day.",
      fig("assets/task1/nelson-maps.svg",
        "Two maps of the city of Nelson, in 2000 and today, showing a new hall of residence, a shopping centre, a relocated station with a tram line, a covered market and a pedestrianised road to the port",
        "Nelson in 2000 and today"),
      [
        "The two maps compare the city of Nelson in 2000 with the city in the present day.",
        "Overall, Nelson has become more developed and commercial, with buildings on land that was open or wooded. Student housing, a shopping centre and a new station with a tram line have been added, while the road to the port is now for pedestrians only.",
        "In the north, the university remains on its site, but a hall of residence has been built to its west and the trees to its east have been replaced by a shopping centre. The old station on the western edge has gone; instead, a new station stands just south of the university, and a tram line has been added.",
        "In the centre, the market on the west side has been replaced by a new shop, while a covered market has been built to the east. South of this, the road to the port, formerly open to cars, is now for pedestrians only. The port area has gained a restaurant in the south-west and bars and clubs in the south-east, and bike hire is available in the centre."
      ], "188 words");

    const s1 = sample(1, "A coastal village, 1995 and the present day",
      "The maps below show a coastal village in 1995 and the present day.",
      fig("assets/task1/map-coastal-village.svg",
        "Two maps of a coastal village in 1995 and today, showing new housing, a marina, a hotel and a promenade",
        "The village in 1995 and today"),
      [
        "The maps show how a coastal village changed between 1995 and the present day.",
        "The village has grown considerably and has become more developed for both residents and visitors. Farmland in the south has been replaced by housing, while the harbour and the area near the beach have gained new facilities for leisure and tourism.",
        "In 1995, the village was a small settlement. It consisted of a small group of houses inland, with a harbour on the coast and a beach nearby, and the southern side of the village was farmland. Since then, housing has expanded southwards across this former farmland, and a new housing estate has been built there.",
        "The coast has also been developed. The harbour has been enlarged and now includes a marina for leisure boats, so it holds far more boats than before. Close to the beach, a hotel and a car park have been built. A promenade has also been constructed along the seafront. The beach remains in the same place, but the area around it is now more developed."
      ], "175 words");

    const s2 = sample(2, "Pacific Railway Station, 1998 and the present day",
      "The maps below show Pacific Railway Station in 1998 and now.",
      fig("assets/task1/map-pacific-station.svg",
        "Two maps of Pacific Railway Station in 1998 and today, showing more platforms and new retail space",
        "Pacific Railway Station: 1998 and today"),
      [
        "The two maps compare Pacific Railway Station in 1998 with the station in the present day.",
        "Overall, the station has been expanded considerably and now serves passengers on a larger scale. It has more platforms and a larger ticket office, together with a wider range of shops and places to eat, although the toilets have been removed.",
        "In 1998, the station was relatively small. It had four platforms, served by a single ticket office. Beside the platforms there was a café, and the station also contained one shop and a separate block of toilets. There were therefore only two places where passengers could buy food or goods.",
        "In the present day, the number of platforms has increased from four to seven, an increase of three, and the ticket office has been extended. The café beside the platforms remains, but the block of toilets has been removed. In addition, a supermarket and a second shop have been built, and a new restaurant has opened. Passengers now have a café and a restaurant for food, and a supermarket and two shops for goods."
      ], "181 words");

    const s3 = sample(3, "An island, 1990 and the present day",
      "The maps below show an island in 1990 and the present day.",
      fig("assets/task1/map-island.svg",
        "Two maps of an island in 1990 and today, showing an airport, hotels, a marina and a golf course replacing forest and a fishing village",
        "The island in 1990 and today"),
      [
        "The maps illustrate the changes that have taken place on an island between 1990 and the present day.",
        "The main change is that the island has changed from a quiet fishing community into a destination for tourists. Most of the forest that once covered the island has been built over, and hotels and leisure facilities now occupy much of the land.",
        "In 1990, the island was largely undeveloped. A small fishing village stood on the coast and was served by a pier, while a large area of forest covered much of the island. The beach had not been developed at that time.",
        "In the present day, an airport has been built in the north-west of the island. Hotels now occupy much of the northern side of the island, where there was previously forest, and the fishing village has disappeared. The pier has been replaced by a marina, while a resort and a golf course have been constructed in the centre of the island. The beach remains, although much of the natural vegetation has been built over."
      ], "176 words");

    const s4 = sample(4, "A town centre, 1980 and the present day",
      "The maps below show the centre of a town in 1980 and in the present day.",
      fig("assets/task1/map-town-centre.svg",
        "Two maps of a town centre in 1980 and today, showing a shopping centre and offices replacing a market hall and car park",
        "The town centre in 1980 and today"),
      [
        "The two maps show a town centre in 1980 and in the present day.",
        "Overall, the town centre has become a more commercial district. Shopping and office buildings have replaced the old market hall and car park, and the former houses have been converted for business and residential use, while the main public buildings have stayed in place.",
        "In 1980, the northern side of the main road contained the market hall, the town hall and a large open car park. On the southern side of the road, opposite these buildings, there were a library, a row of houses and a church.",
        "In the present day, the market hall has been replaced by a shopping centre, and offices have been built on the site of the former car park, although the town hall has not changed. Across the road, the library and the church are still in their original positions. The row of houses, however, has been converted into cafés on the ground floor, with flats above them. The main road still runs through the centre, between the buildings on the northern and southern sides."
      ], "184 words");

    const s5 = sample(5, "A university campus, 2000 and the present day",
      "The maps below show a university campus in 2000 and in the present day.",
      fig("assets/task1/map-university-campus.svg",
        "Two maps of a university campus in 2000 and today, showing a sports centre, science labs and student housing",
        "The university campus in 2000 and today"),
      [
        "The maps compare a university campus in 2000 with the same campus in the present day.",
        "The campus has been enlarged and rebuilt, and its layout is now much denser than it was. Open space and parking in the south have given way to teaching and residential buildings, while indoor sports facilities have replaced the former sports field.",
        "In 2000, the campus was small and relatively open. The main hall stood in the north-west corner, with the library beside it, and a sports field lay to the east of these buildings. The southern part of the site was less developed: it contained a car park and a single block of lecture rooms.",
        "Since then, the library has been extended, and a sports centre has been built on the site of the former sports field. Only the main hall has remained unchanged. The old lecture rooms in the south have been replaced by science laboratories, and student housing now occupies the land where the car park used to be. A new car park has been laid out on the eastern edge of the site."
      ], "183 words");


    const n0 = sample(7, "Felixstone, 1967 and 2001",
      "The maps below show the town of Felixstone in 1967 and in 2001.",
      fig("assets/task1/map-felixstone.svg",
        "Two maps of Felixstone in 1967 and 2001, showing a golf course replacing farmland, a marina replacing the harbour, new apartments and a car park",
        "Felixstone in 1967 and 2001"),
      [
        "The two maps show how the coastal town of Felixstone developed between 1967 and 2001.",
        "Overall, Felixstone changed from a small fishing and farming settlement into a resort for visitors. Its farmland was replaced by a golf course and its harbour by a marina, while new apartments and parking were added near the beach.",
        "In 1967, most of the land north of the main road was farmland. Near the coast there was a hotel, with a row of shops along the seafront. A pier stood at the eastern end of the beach, and a small harbour lay just beyond it.",
        "By 2001, the farmland had disappeared and a golf course occupied the northern side of the town. The row of shops along the seafront remained, although several of them had been converted into restaurants and cafés. The pier was still in place at the eastern end of the beach, but the small harbour beyond it had been enlarged into a marina, with moorings for pleasure boats. Behind the beach, a group of apartments and a large car park had also been built."
      ], "182 words");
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
        "The pie chart compares the forms of transport that people in Edmonton prefer, while the table lists the reasons given for using a car in the city.",
        "Overall, the car is the most preferred form of transport, followed by light rail, while buses and taxis are much less popular. Cars are used mainly for work and family journeys, rather than shopping or leisure.",
        "In the pie chart, 45% preferred the car, compared with 35% for light rail transit, a difference of ten percentage points. Buses and taxis were each preferred by only 10%, or 20% together, less than half the share for the car. The car was therefore more than four times as popular as either buses or taxis.",
        "The table describes car use itself, rather than preference. Commuting was the most common reason, at 55%, followed by business travel (45%) and taking children to school (40%). Shopping and leisure were each mentioned by only 15%. As the figures total more than 100%, people clearly gave more than one reason, and the most preferred form of transport was used most often for commuting."
      ], "183 words");

    const s1 = sample(1, "Four towns and their age profile",
      "The bar chart shows the population of four towns in 2024, and the pie chart shows the age profile of residents in 2024.",
            combo("Population in 2024 (bars) and age profile in 2024 (pie)", [
        F.barsSvg({ labels: ["Riverside", "Hillcrest", "Laketon", "Meadowbank"], values: [62, 41, 34, 19],
          displays: ["62k", "41k", "34k", "19k"], yMax: 70, yStep: 20, h: 200, color: BLUE }),
        F.pieSvg({ slices: [["20–64", 54, BLUE], ["Under 20", 24, GREY], ["65+", 22, LIGHT]], r: 74 })
      ]),
      [
        "The bar chart compares the populations of four towns in 2024, and the pie chart presents the age profile of residents in the same year.",
        "Riverside was by far the largest town and Meadowbank the smallest. In the age profile shown, working-age residents formed the largest group, while children and older residents had similar shares.",
        "Riverside had 62,000 residents, well above Hillcrest (41,000) and Laketon (34,000). Meadowbank was much smaller, at 19,000. Riverside was therefore more than three times the size of Meadowbank and larger than Laketon and Meadowbank combined. Hillcrest was also more than twice the size of Meadowbank, although it remained well below Riverside.",
        "The pie chart gives a single age profile, rather than separate figures for each town. Residents aged 20 to 64 accounted for 54%, more than the other two groups combined. Children under 20 made up 24%, while people aged 65 and over accounted for 22%, a difference of only two percentage points. Town size varied widely, while working-age residents were in the majority in the age profile shown."
      ], "174 words");

    const s2 = sample(2, "Household income in four regions and spending in the South",
      "The bar chart shows average annual household income in four regions in 2023, and the pie chart shows how an average household in the highest-income region spent that income.",
            combo("Average household income by region (bars) and spending in the South (pie)", [
        F.barsSvg({ labels: ["North", "Central", "Coast", "South"], values: [38, 44, 46, 51],
          displays: ["$38k", "$44k", "$46k", "$51k"], yMax: 60, yStep: 20, h: 200, color: BLUE }),
        F.pieSvg({ slices: [["Housing", 34, BLUE], ["Food", 18, GREY], ["Transport", 14, LIGHT], ["Leisure", 16, GREEN], ["Other", 18, DARK]], r: 70 })
      ]),
      [
        "The bar chart compares average annual household incomes in four regions in 2023, while the pie chart shows how an average household in the South, the highest-income region, spent its income.",
        "Overall, households in the South earned considerably more than those in the North, although the Coast and Central regions were close together. In the South, housing took the largest share of spending, at more than food and transport combined.",
        "Average household income in the South was $51,000 in 2023, compared with $46,000 on the Coast and $44,000 in the Central region. These two regions were separated by only $2,000. The North had the lowest income, at $38,000, which was $13,000 less than in the South, or approximately a quarter lower.",
        "Housing accounted for 34% of spending by an average household in the South, equal to approximately $17,300 of its $51,000 income. Food and other expenses each took 18%, followed by leisure at 16%. Transport received the smallest share, at 14%. Housing therefore cost almost twice as much as food, and its share was larger than the shares for food and transport together, which totalled 32%."
      ], "186 words");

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
        "The line graph compares car ownership per 1,000 people in Country A and Country B between 2000 and 2020, and the bar chart shows the methods used to travel to work in Country A today.",
        "Car ownership rose in both countries but remained much higher in Country A. The car is also by far the most common method of travelling to work in Country A.",
        "In 2000, Country A had 350 cars per 1,000 people, compared with 120 in Country B. By 2020, ownership had risen to 520 in Country A, an increase of almost a half, and to 310 in Country B. Country B therefore remained well behind, despite its considerable growth. The gap narrowed slightly, from 230 to 210 cars per 1,000 people.",
        "The bar chart shows that 58% travel to work by car in Country A. Buses and trains together accounted for 31% of travel to work, at 19% and 12% respectively, while cycling and walking made up only 11% combined. Car use was almost double public transport use, in line with the high ownership level in the line graph."
      ], "183 words");

    const s4 = sample(4, "Library visits and reasons for visiting",
      "The bar chart shows the number of visits to one public library in four years, and the pie chart shows why people visited in 2024.",
            combo("Library visits (bars) and reasons for visiting in 2024 (pie)", [
        F.barsSvg({ labels: ["2010", "2015", "2020", "2024"], values: [1.2, 1.6, 1.1, 1.9],
          displays: ["1.2m", "1.6m", "1.1m", "1.9m"], yMax: 2, yStep: 0.5, h: 200, color: BLUE }),
        F.pieSvg({ slices: [["Borrowing books", 46, BLUE], ["Study space", 28, GREY], ["Events", 14, LIGHT], ["Internet", 12, GREEN]], r: 74 })
      ]),
      [
        "The bar chart shows how many visits one public library received in four separate years, while the pie chart gives the reasons for visiting in 2024.",
        "Visits rose over the period as a whole, despite a clear fall in the third year shown. In the final year, most people visited to borrow books or to use the study space.",
        "The library received 1.2 million visits in 2010, rising by a third to 1.6 million in 2015. Visits then fell to 1.1 million in 2020, the lowest figure shown. By 2024, however, they had risen sharply to 1.9 million, almost a fifth higher than in 2015. It was also 58% higher than in 2010.",
        "In 2024, the busiest year shown, borrowing books was the main reason for visiting, at 46%. A further 28% came to use the study space, so these two purposes accounted for almost three quarters of visits. Events and internet access were much less common, at 14% and 12% respectively. Borrowing alone accounted for more visits than events and internet access combined."
      ], "174 words");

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
        "The line graph compares unemployment rates in Country A and Country B from 2005 to 2025, while the pie chart gives a breakdown of employment types among workers in Country A in the final year.",
        "Overall, unemployment rose at first and then fell steadily in both countries, but it remained higher in Country B throughout. In Country A, most workers were employed full-time in the final year.",
        "In 2005, unemployment stood at 5.2% in Country A and 9.1% in Country B. Both rates peaked in 2010, at 8.4% and 11.6% respectively, before falling to 4.0% and 6.4% by 2025. From their peaks, the rate fell by 4.4 percentage points in Country A and by 5.2 points in Country B. The gap therefore narrowed, although Country B still had the higher rate.",
        "In 2025, 62% of workers in Country A were employed full-time. Part-time workers accounted for 24%, while 14% were self-employed, so full-time work was more common than the other two types combined. It was also more than double the part-time share. Country A therefore ended the period with lower unemployment and a mainly full-time workforce."
      ], "186 words");


    const n0 = sample(7, "Reasons for adult courses and who paid",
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
        "The bar chart compares the main reasons given by adults in three age groups for taking a course, while the pie chart shows who paid for the course.",
        "Interest in the subject became more important with age, while gaining qualifications became less important. Most learners paid for their own courses, with employers and the government paying for smaller shares of learners.",
        "Among adults under 30, gaining qualifications was the most common reason, at 45%, followed by interest in the subject at 30%. For those aged 30 to 49, interest led at 40% and qualifications fell to 35%. Help with the current job was given by 25% in both groups.",
        "The oldest group showed the clearest contrast: 60% of adults aged 50 and over chose interest in the subject, four times the 15% who chose qualifications, while the current job remained at 25%. The pie chart is not divided by age, but 55% of learners paid for themselves, compared with 30% paid for by employers and 15% by the government. Employers therefore paid for twice as many learners as the government."
      ], "180 words");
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
