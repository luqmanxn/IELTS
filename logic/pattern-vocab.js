/* IELTS — Pattern · Vocabulary: 100 academic words with meaning, example and Urdu. */
(function (IELTS) {
  const { chips, check } = IELTS.h;

  const SPEAKER =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M4.5 9.4h3L12 5.3v13.4L7.5 14.6h-3z" fill="currentColor"/>' +
    '<path d="M15 8.6a4.6 4.6 0 0 1 0 6.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M17.6 6a8.2 8.2 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    "</svg>";

  /* word, meaning, example sentence, Urdu */
  const WORDS = [
    ["Abundant", "existing in large amounts", "Fresh water is abundant in the north and scarce in the south.", "وافر"],
    ["Achieve", "to succeed in doing something after effort", "The city achieved its recycling target two years early.", "حاصل کرنا"],
    ["Acquire", "to get or obtain something", "Children acquire their first language without formal teaching.", "حاصل کرنا"],
    ["Adapt", "to change to suit a new situation", "Older buildings must adapt if they are to stay in use.", "ڈھلنا / موافقت کرنا"],
    ["Adequate", "enough in quantity, or good enough in quality", "Many rural schools lack adequate heating in winter.", "کافی"],
    ["Address", "to deal with a problem or issue", "The government has promised to address the shortage of nurses.", "توجہ دینا / حل کرنا"],
    ["Advocate", "to publicly support an idea or policy", "Some economists advocate a tax on empty properties.", "حمایت کرنا"],
    ["Allocate", "to give something for a particular purpose", "More funding should be allocated to mental health services.", "مختص کرنا"],
    ["Alleviate", "to make pain or a problem less severe", "Better buses would alleviate congestion in the centre.", "کم کرنا"],
    ["Alternative", "another possible choice", "Cycling is a practical alternative to driving for short trips.", "متبادل"],
    ["Ambiguous", "having more than one possible meaning", "The instructions were ambiguous, so half the class answered wrongly.", "غیر واضح"],
    ["Analysis", "a detailed examination of something", "The analysis is based on ten years of hospital records.", "تجزیہ"],
    ["Anticipate", "to expect something to happen", "Planners did not anticipate how quickly the population would grow.", "توقع کرنا"],
    ["Apparent", "easy to see or understand", "It soon became apparent that the timetable was unrealistic.", "واضح"],
    ["Approach", "a way of dealing with a situation", "A preventive approach is cheaper than treating illness later.", "طریقہ کار"],
    ["Approximately", "close to a number but not exact", "Approximately one in five adults works more than fifty hours a week.", "تقریباً"],
    ["Aspect", "one part of a topic", "The financial aspect of the decision is often ignored.", "پہلو"],
    ["Assess", "to judge the quality or value of something", "Teachers assess progress through coursework rather than one exam.", "جانچنا"],
    ["Assume", "to accept as true without proof", "It is often assumed that older workers resist new technology.", "فرض کرنا"],
    ["Attribute", "a quality or feature of someone or something", "Patience is the attribute employers mention most often.", "خصوصیت"],
    ["Beneficial", "giving good or useful results", "Regular exercise is beneficial for concentration as well as fitness.", "فائدہ مند"],
    ["Benefit", "a helpful or positive effect", "The main benefit of the scheme is cheaper travel for students.", "فائدہ"],
    ["Capacity", "ability, or the maximum amount something can hold", "The stadium has a capacity of sixty thousand.", "صلاحیت / گنجائش"],
    ["Category", "a group of similar things", "Books, films and music all fall into the same spending category.", "زمرہ"],
    ["Challenge", "something difficult that tests ability", "Keeping a large city clean is an enormous challenge.", "چیلنج / مشکل"],
    ["Circumstance", "a fact or condition affecting a situation", "Under no circumstances should the fee be paid in cash.", "حالت / صورت حال"],
    ["Coherent", "logical and well organised", "A coherent argument needs more than a list of examples.", "مربوط / واضح"],
    ["Compelling", "very convincing and able to hold attention", "Her case for free public transport is compelling.", "زبردست / قائل کرنے والا"],
    ["Comprehensive", "covering all or nearly all parts", "The report gives a comprehensive account of the city's transport.", "جامع"],
    ["Consequence", "a result or effect of an action", "One consequence of the boom was a sharp rise in rents.", "نتیجہ"],
    ["Conserve", "to protect something from harm or waste", "Simple repairs conserve both money and raw materials.", "محفوظ رکھنا"],
    ["Consume", "to use up, or to eat and drink", "Households consume far more energy in winter than in summer.", "استعمال کرنا"],
    ["Contribute", "to give something to help achieve a result", "Private cars contribute a large share of urban emissions.", "تعاون کرنا"],
    ["Controversial", "causing a lot of disagreement", "The decision to close the road was controversial at first.", "متنازعہ"],
    ["Crucial", "extremely important because it affects the outcome", "Sleep is crucial for memory and mood.", "انتہائی اہم / فیصلہ کن"],
    ["Decline", "to become smaller, fewer or less", "Newspaper sales have declined steadily since 2005.", "کمی / گراوٹ"],
    ["Demonstrate", "to show clearly that something is true", "The study demonstrates a clear link between housing and health.", "ظاہر کرنا / ثابت کرنا"],
    ["Detrimental", "causing harm or damage", "Long commutes are detrimental to both health and family life.", "نقصان دہ"],
    ["Deteriorate", "to become worse over time", "Air quality deteriorated sharply after the factory reopened.", "بگڑنا"],
    ["Dilemma", "a difficult choice between options", "Parents face a dilemma between childcare costs and lost income.", "مخمصہ"],
    ["Distinguish", "to recognise a difference between things", "It is hard to distinguish genuine news from advertising.", "فرق کرنا"],
    ["Diverse", "including many different types", "The district is unusually diverse, with families from thirty countries.", "متنوع"],
    ["Dominant", "most powerful or most common", "Cars remain the dominant form of transport in most cities.", "غالب"],
    ["Drawback", "a negative side of something", "The main drawback of the scheme is its cost.", "خامی / نقصان"],
    ["Efficient", "working well without wasting time or energy", "Rail is the most efficient way to move freight inland.", "موثر / کارآمد"],
    ["Eliminate", "to get rid of something completely", "The city hopes to eliminate rough sleeping within five years.", "ختم کرنا"],
    ["Emerge", "to start to exist or become known", "A clearer picture emerged after the second round of interviews.", "ابھرنا"],
    ["Emphasize", "to give special importance to something", "The report emphasizes prevention rather than treatment.", "زور دینا"],
    ["Enhance", "to improve the quality or value of something", "Trees enhance a street far more than a wider pavement does.", "بہتر بنانا"],
    ["Ensure", "to make sure something happens", "The law should ensure that every child has a school place.", "یقینی بنانا"],
    ["Establish", "to start something that will last", "The charity was established in 1994 by two teachers.", "قائم کرنا"],
    ["Evaluate", "to judge the value or quality of something carefully", "Students should evaluate the evidence, not simply repeat it.", "جانچنا"],
    ["Evidence", "facts showing that something is true", "There is little evidence that the policy reduced traffic.", "ثبوت"],
    ["Exacerbate", "to make a bad situation even worse", "Cutting bus services would exacerbate rural isolation.", "بگاڑنا / شدید کرنا"],
    ["Exceed", "to be greater than", "Demand for the course exceeded the number of places available.", "سے تجاوز کرنا"],
    ["Exhibit", "to show something publicly", "The museum will exhibit the letters for the first time.", "ظاہر کرنا / نمائش کرنا"],
    ["Facilitate", "to make an action or process easier", "Clear signs facilitate movement through a large station.", "آسان بنانا"],
    ["Factor", "one thing that affects a result", "Cost is only one factor in the decision.", "عنصر / عامل"],
    ["Flexible", "able to change easily", "Flexible working hours suit staff with young children.", "لچکدار"],
    ["Fluctuate", "to change frequently in level or amount", "Ticket prices fluctuate with demand during the holiday season.", "اتار چڑھاؤ ہونا"],
    ["Foster", "to help something grow or develop", "Small classes foster better discussion than lectures do.", "پروان چڑھانا"],
    ["Fundamental", "forming the base of something; very important", "Trust is fundamental to any public health campaign.", "بنیادی"],
    ["Generate", "to produce or create something", "Wind farms now generate a fifth of the country's electricity.", "پیدا کرنا"],
    ["Hinder", "to make progress difficult", "Poor internet access hinders study in rural areas.", "رکاوٹ ڈالنا"],
    ["Impact", "a powerful effect that something has", "The closure had a lasting impact on the local economy.", "اثر / تاثر"],
    ["Implement", "to put a plan or system into action", "The policy was implemented in stages over three years.", "نافذ کرنا / عمل میں لانا"],
    ["Impose", "to force something to be accepted", "The council imposed a charge on second homes.", "مسلط کرنا"],
    ["Inevitable", "certain to happen; cannot be avoided", "Some rise in prices was inevitable once demand recovered.", "ناگزیر"],
    ["Influence", "the power to change how something develops", "Advertising influences what children ask their parents to buy.", "اثر انداز ہونا"],
    ["Maintain", "to keep something at the same level or in good condition", "It is difficult to maintain a library with a shrinking budget.", "برقرار رکھنا"],
    ["Mitigate", "to make something harmful less severe", "Planting trees can mitigate the effect of summer heat.", "کم کرنا"],
    ["Negligible", "too small to be worth considering", "The effect on journey times was negligible.", "نہ ہونے کے برابر"],
    ["Obstacle", "something that blocks progress", "The main obstacle to cheaper housing is the supply of land.", "رکاوٹ"],
    ["Outweigh", "to be more important than", "The benefits of cycling clearly outweigh the risks.", "بھاری ہونا"],
    ["Perspective", "a way of looking at something", "From a parent's perspective, the school day is far too short.", "نقطۂ نظر"],
    ["Phenomenon", "a notable fact or event", "Urban migration is a global phenomenon, not a local problem.", "مظہر / واقعہ"],
    ["Pivotal", "so important that other things depend on it", "The railway played a pivotal role in the town's growth.", "مرکزی / اہم ترین"],
    ["Potential", "able to develop or happen in the future", "The site has the potential to hold two hundred homes.", "ممکنہ / صلاحیت"],
    ["Predominantly", "mostly, or for the most part", "The area is predominantly residential, with few shops.", "زیادہ تر"],
    ["Prevalent", "existing very commonly or happening often", "Obesity is more prevalent in poorer neighbourhoods.", "عام / پھیلا ہوا"],
    ["Prioritise", "to treat something as most important", "Governments should prioritise preventive healthcare over new hospitals.", "ترجیح دینا"],
    ["Profound", "very great, intense or far-reaching", "Moving abroad had a profound effect on his outlook.", "گہرا"],
    ["Prohibit", "to officially not allow something", "Several cities now prohibit cars from the historic centre.", "ممنوع کرنا"],
    ["Relevant", "closely connected to the subject", "Only include data that is relevant to the question.", "متعلقہ"],
    ["Reliable", "able to be trusted or depended on", "The bus service is cheap but not always reliable.", "قابلِ اعتماد"],
    ["Reluctant", "not wanting to do something", "Many employers are reluctant to hire staff without experience.", "ہچکچاہٹ کا شکار"],
    ["Resilient", "able to recover quickly from difficulties", "Cities with diverse economies proved more resilient.", "لچکدار / مضبوط"],
    ["Scarce", "not enough available", "Affordable housing is scarce in the capital.", "نایاب / قلیل"],
    ["Scrutinize", "to examine something very carefully", "The auditor scrutinized every claim in the report.", "باریکی سے جانچنا"],
    ["Significant", "large or important enough to have an effect", "There was a significant drop in car use after the charge.", "اہم / قابل ذکر"],
    ["Strategy", "a detailed plan for achieving success", "The city's housing strategy covers the next decade.", "حکمت عملی"],
    ["Substantial", "large in amount, value or importance", "A substantial minority disagreed with the plan.", "کافی / بڑا"],
    ["Surge", "a sudden increase", "There was a surge in demand for second-hand bicycles.", "اچانک اضافہ"],
    ["Sustainable", "able to continue over time without damage", "Tourism must become sustainable or it will destroy what it sells.", "پائیدار"],
    ["Tackle", "to deal with a problem", "No single policy can tackle youth unemployment on its own.", "نمٹنا"],
    ["Thrive", "to grow and do very well", "Small shops thrive when the street is safe for pedestrians.", "پھلنا پھولنا"],
    ["Transform", "to change something completely", "The metro transformed how people cross the city.", "تبدیل کرنا"],
    ["Undermine", "to reduce strength gradually", "Constant testing can undermine a child's confidence.", "کمزور کرنا"],
    ["Urbanization", "the process by which more people move to cities", "Rapid urbanization has outpaced the supply of housing.", "شہری کاری"],
    ["Vulnerable", "easily harmed or attacked", "Older residents are especially vulnerable during a heatwave.", "کمزور / غیر محفوظ"]
  ];

  function row(item) {
    return "<tr>" +
      '<td class="v-word">' + item[0] + "</td>" +
      '<td class="v-mean">' + item[1] + "</td>" +
      '<td class="v-ex">' + item[2] +
        '<span class="v-tr" lang="ur" dir="rtl">' + item[3] + "</span></td>" +
      '<td class="v-say"><button class="v-btn" type="button" data-word="' + item[0] +
        '" aria-label="Hear ' + item[0] + '">' + SPEAKER + "</button></td>" +
      "</tr>";
  }

  function vocabulary() {
    const sorted = WORDS.slice().sort(function (a, b) {
      return a[0].toLowerCase() < b[0].toLowerCase() ? -1 : 1;
    });

    return `
  <h2>Vocabulary</h2>
  <p class="lead">Academic words with a plain-English meaning, one natural example and an Urdu translation. Tap the speaker to hear the word.</p>
  ${chips([WORDS.length + " words", "Writing · Speaking · Reading", "Tap to hear"])}

  <table class="vocab">
    <thead>
      <tr><th>Word</th><th>Meaning</th><th>Example sentence</th><th aria-label="Sound"></th></tr>
    </thead>
    <tbody>
      ${sorted.map(row).join("\n      ")}
    </tbody>
  </table>

  <div class="subhead">Using these in an answer</div>
  ${check([
    "One precise word beats three vague ones. Learn <strong>detrimental</strong> and delete ‘very bad’.",
    "Match the form. <strong>Mitigate</strong> needs an object: mitigate the damage, not just mitigate.",
    "Keep register consistent — <strong>kids</strong> and <strong>children</strong> do not belong in the same essay.",
    "A word is only yours when you have written it in a sentence about your own subject."
  ])}`;
  }

  const pattern = IELTS.sections.filter(function (s) { return s.id === "pattern"; })[0];
  if (pattern) {
    pattern.groups.all.push({ icon: "📚", title: "Vocabulary", view: vocabulary });
  }
})(window.IELTS);
