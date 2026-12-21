/* IELTS — Writing Task 2: every question type with three tasks and three model essays. */
(function (IELTS) {
  const { tbl, chips, grid, note, steps, check, reveal } = IELTS.h;

  function essay(paras){
    return paras.map(function(p){ return `<p>${p}</p>`; }).join("");
  }

  let sampleNo = 0;

  function sample(n, title, prompt, paras, words){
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
    </div>
    ${reveal("Sample answer", essay(paras))}
  </section>`;
  }

  const RULE = "You should spend about 40 minutes on this task. Give reasons for your answer and include " +
    "any relevant examples from your own knowledge or experience. Write at least 250 words.";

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

  function t2Guide(){
    return `
  <h2>Task 2 · Guide</h2>
  <p class="lead">Forty minutes and at least 250 words. Task 2 is worth about twice Task 1, and it is marked on Task Response, Coherence and Cohesion, Lexical Resource and Grammatical Range. Every part of the question must be answered before your own view is added.</p>
  ${chips(["40 minutes", "250+ words", "About two thirds of Writing marks", "Formal register"])}

  ${tbl(["Step", "Time", "What to do"], [
    ["Read twice", "2 min", "Underline the instruction words: discuss both views, to what extent, causes and solutions"],
    ["Plan", "4 min", "Two body paragraphs, one idea each, one example each, and your position"],
    ["Write", "30 min", "Introduction, two body paragraphs, conclusion. Roughly 60–80 words per paragraph"],
    ["Check", "4 min", "Answer completeness, word count, articles, verb endings, repetition"]
  ])}

  <div class="subhead">The four criteria</div>
  ${grid([
    ["Task Response", "Every part of the question answered, a clear position throughout, and ideas developed rather than listed."],
    ["Coherence and Cohesion", "Paragraphs with one job each, ordered logically, joined by reference and contrast rather than a chain of linkers."],
    ["Lexical Resource", "Precise topic vocabulary and natural collocation, with paraphrasing that does not distort meaning."],
    ["Grammatical Range and Accuracy", "A mix of complex forms — conditionals, relative clauses, concession — with errors that rarely obscure meaning."]
  ])}

  <div class="subhead">Structure that scores</div>
  ${steps([
    "<strong>Introduction.</strong> Paraphrase the issue in one sentence, then state your position clearly. Two sentences is enough.",
    "<strong>Body 1.</strong> The first reason or the view you partly accept: explain the mechanism, then give a specific example.",
    "<strong>Body 2.</strong> The stronger reason or the opposing view: explain it, then answer the objection to your position.",
    "<strong>Conclusion.</strong> Restate the position in different words. No new arguments, no new examples."
  ])}

  <div class="subhead">Linking that reads naturally</div>
  ${tbl(["Function", "Useful phrasing"], [
    ["Introducing a view", "It is often claimed that… / Supporters of this view argue that…"],
    ["Conceding", "While I accept that… / There is some force in the argument that…"],
    ["Countering", "This argument overlooks… / The weakness in this position is…"],
    ["Giving evidence", "For instance, … / A clear example is… / In practice, …"],
    ["Opinion", "In my view, … / I would argue that… / On balance, …"],
    ["Conclusion", "For these reasons, … / The balance of the argument therefore favours…"]
  ])}

  <div class="subhead">Common score-killers</div>
  ${check([
    "<strong>Answering half the question.</strong> If both views are required, both must be discussed before your opinion.",
    "<strong>Memorised essays.</strong> A prepared answer rarely fits the exact wording, and examiners notice.",
    "<strong>No example.</strong> An abstract claim without an illustration is rarely credited under Task Response.",
    "<strong>Informal language.</strong> Contractions, ‘a lot of’ and rhetorical questions belong in Speaking.",
    "<strong>Under 250 words.</strong> Short answers usually lose Task Response marks before they are even read closely."
  ])}
  ${note("<strong>Word count:</strong> aim for 260–290 words. Longer is not better; an essay of 400 words written in 40 minutes usually contains more errors, not more ideas.")}`;
  }

  /* ---------------- Opinion ---------------- */

  function opinionEssay(){

    const e0 = sample(1, "Tablets in the classroom",
      "Some people believe that digital technology in classrooms helps students learn better. To what extent do you agree or disagree?",
      [
        "Most schools now issue tablets or laptops, and in some lessons the screen has replaced the textbook. I largely agree that this helps students learn, provided that the teacher, not the device, decides when technology is used and when it is put away.",
        "The clearest benefit is that a device lets each student work at their own speed. In a class of thirty, the teacher must aim at the middle: the child who has not understood fractions is lost, while the one who understood them a week ago is bored. A well-designed app gives both something useful to do, because the first can repeat the same exercise until it makes sense and the second can move on to harder questions.",
        "Technology also makes abstract material visible. A biology class can turn a three-dimensional model of the heart on screen; a geography lesson can show a volcano erupting instead of describing it; a history class can walk through a reconstruction of a street that no longer exists. For schools far from museums or laboratories, that access is a real gain.",
        "The risks are real, and they are mostly about attention. A tablet is also a games console and a social network, and a bored teenager will find them within minutes. Long hours in front of a screen strain the eyes and take time away from handwriting, which examinations still test. These problems call for clear rules and regular breaks rather than for removing the device from the classroom.",
        "Digital tools earn their place when they match the pace of work to the individual and show what cannot easily be described. Under sensible rules, those benefits clearly outweigh the distractions."
      ], "278 words");

    const s1 = sample(1, "More public transport",
      "Some people believe that the best way to reduce traffic in cities is to increase public transport.",
      [
        "Anyone who drives to work in a large city knows the daily queue, so it is easy to see why many people believe that the answer is simply more buses and trains. I largely agree, but only if the extra services are frequent, reliable and go where people actually need them.",
        "Public transport can reduce traffic because it gives drivers a practical alternative. A full bus uses far less road space than fifty cars, and when a service runs every ten minutes, a commuter does not need to study a timetable before leaving home. It also serves people without cars and eases parking in the centre. Cities that have extended their metro or tram lines often see traffic ease around the new stations.",
        "Adding vehicles alone, however, does not mean drivers will switch. A journey that takes twenty minutes by car may take twice as long by bus if the route winds through side streets or the connection is unreliable. Parents on the school run will not risk a service that may arrive late. Coverage matters as well: people living on new estates at the edge of town often have no route at all, while several bus lines overlap in the centre.",
        "Extra buses also need drivers, fuel and depots, and if fares are high or services stop early in the evening, passengers soon return to their cars. Free travel in Tallinn has shown that price can change habits, but it works alongside frequent services, not instead of them.",
        "Expanding public transport is therefore one of the best ways to reduce congestion, but the number of vehicles is only half the answer. Good routes, acceptable journey times and sensible fares decide whether people leave their cars at home."
      ], "288 words");

    const s2 = sample(2, "Advertising to children",
      "Some people think that all advertising aimed at children should be banned. To what extent do you agree or disagree?",
      [
        "Advertisements for toys, snacks and games follow children wherever they look, and many parents now believe that all advertising aimed at them should be banned. I disagree with a complete ban, although I accept that advertising to young children needs strict limits.",
        "The strongest argument for restriction is that young children cannot recognise persuasion. Research suggests that children under about eight treat an advertisement as information rather than as a sales message, so a bright cartoon figure selling cereal looks like entertainment. This is why pester power is so effective: children ask for a product they saw on screen, and parents who say no become the ones who must explain why. Sugary drinks and toys promoted by popular characters can also damage diets and family budgets.",
        "Not every advertisement is harmful, though. A poster for a local library's summer reading challenge or a sports club for teenagers gives children and parents useful information they might otherwise miss. Banning everything aimed at children would also be almost impossible to enforce now that adverts appear inside games, videos and social media feeds, not only on television. The rules would be ignored by the platforms least likely to follow them.",
        "A better approach is to focus on content and age. Sweden has restricted television advertising aimed at young children for decades, and several countries now limit adverts for unhealthy food during children's programmes. Showing a clear label on paid promotions and banning characters from selling sweets would protect children without removing information about books, sport and education.",
        "In my view, advertising to children should be tightly controlled rather than banned outright. Rules aimed at the products that cause real harm are fairer, simpler to enforce and more likely to work."
      ], "287 words");

    const s3 = sample(3, "The end of print",
      "Some people believe that in the future nobody will buy printed newspapers or books because everything will be available to read online for free. To what extent do you agree or disagree?",
      [
        "Most newspapers and millions of books can now be read on a phone, much of it without paying. Some people therefore expect that printed publications will eventually be abandoned. I agree that print will continue to shrink, but I do not believe that nobody will buy it, and free online reading is less reliable than it seems.",
        "The case for digital reading is strong. News from around the world arrives within minutes, and a single e-reader can hold thousands of titles without taking up shelf space. Students can search a long document for one phrase, and readers in remote places can reach books that their local shop never stocked. Publishing online also avoids the cost of paper, printing presses and delivery, which is why many newspapers have reduced their print runs.",
        "Print nevertheless keeps advantages that screens cannot easily match. Many readers concentrate better on paper because there are no notifications, and turning a page is easier on the eyes than hours of scrolling. Printed books do not run out of battery and can be borrowed, given away or sold. Local newspapers still have loyal print readers, and some publishers sell well-made editions that people buy to keep.",
        "The idea that everything online will be free is also doubtful. Serious reporting costs money to produce, and advertising income has moved to platforms that pay for little original journalism. Newspapers such as the New York Times have built large subscription businesses because readers will pay for reliable news, and e-books are usually sold, not given away.",
        "Print will therefore become a smaller, more specialised market rather than disappear. Digital reading will dominate, but printed books and newspapers will survive for those who value them, and free access will remain the exception."
      ], "290 words");

    const s4 = sample(4, "Free university education",
      "Some people believe that university education should be free for all students, regardless of their family's income. To what extent do you agree or disagree?",
      [
        "Calls for free university education are usually made in the name of fairness, and the idea is easy to support. I agree that cost should never decide who studies, but I would direct public money towards the students who need it rather than towards every family alike.",
        "The strongest argument for free tuition is that debt changes behaviour. Young people from poorer households are far more likely to be put off by the prospect of borrowing than those whose parents can help, and the result is a university population that reflects income rather than ability. Countries that charge little or nothing have consistently higher participation among low-income groups, and their graduates also carry less debt into their first jobs, which makes it easier to take risks, change career or move to an expensive city. That freedom is worth more than it sounds when a first job is badly paid.",
        "The difficulty is that free tuition is a subsidy paid to everyone, including families who would send their children to university whatever the fee. That money could instead fund maintenance grants, more places or smaller classes, all of which help poorer students more directly. A blanket subsidy therefore gives most of its help to families who would have paid anyway. Living costs, not fees, are often the real barrier: rent, food, and the wages a student gives up by studying.",
        "In my view, then, tuition should be free for students from low and middle-income households, with loans repaid according to earnings for the rest. That keeps the principle that ability, not money, decides who studies, while spending public money where it actually changes the outcome."
      ], "274 words");

    const s5 = sample(5, "Free museums",
      "Some people think that museums and art galleries should be free to enter. To what extent do you agree or disagree?",
      [
        "Museums hold collections that belong to the public, and many of them already receive public money. I therefore agree that permanent collections should be free to enter, although I would not extend that rule to every exhibition a museum organises.",
        "The main benefit of free entry is access. A ticket price of even ten or fifteen pounds is enough to make a family think twice, and it is precisely the families who most need the experience who are least able to pay. Free museums also encourage repeat visits, which is how people actually learn from a collection: a child who can return every month will remember far more than one who is taken once on a school trip. National museums in Britain have been free since 2001, and visits rose substantially in the years that followed, particularly among school groups and local residents rather than tourists. A school trip that costs nothing per child is a trip a teacher can arrange without writing to parents for money. I still remember being taken to one on a wet Saturday, and going back on my own a year later.",
        "There is, however, a practical limit. Large museums can absorb the loss of ticket income because the state covers it, but small independent museums cannot, and neither can the touring exhibitions that cost millions to assemble. Charging for temporary shows while leaving the permanent collection free is a sensible compromise, and the income helps small museums pay for the exhibitions that bring visitors back.",
        "On balance, I support free entry to public collections, funded by taxation and supported by donations. Culture that is paid for by everyone should be open to everyone."
      ], "279 words");


    const n0 = sample(7, "Raising the driving age",
      "Some people think that the best way to improve road safety is to increase the minimum legal age for driving cars and motorbikes. To what extent do you agree or disagree?",
      [
        "Every year, young drivers are involved in a share of accidents that is far larger than their share of the population, so it is understandable that governments look at the age at which people are allowed behind the wheel. I partly agree with raising it, but I doubt that age alone is the answer.",
        "Lowering the number of young drivers would certainly remove some accidents. At seventeen or eighteen, the part of the brain that weighs risk against reward is still developing, and young drivers are more likely to speed, to drive at night with friends in the car, and to misjudge how long it takes to stop. Raising the limit to twenty-one would keep the least experienced drivers off the road for several years, and countries that delay the driving age usually record fewer accidents involving teenagers.",
        "However, age is a crude measure. A careful twenty-four-year-old who has driven a tractor since childhood is not the same risk as a nervous eighteen-year-old in a city, and a blanket rule ignores that difference. What matters more is the amount and quality of training. Countries with a compulsory period of supervised driving, a hazard-perception test and a night-time restriction have cut young-driver deaths without raising the age at all. If a seventeen-year-old has spent a year learning with a parent and passed a demanding test, four extra years of waiting teach them nothing about driving.",
        "In my view, the best policy combines both ideas. The age can stay where it is, but the test should be harder, the learning period longer, and new drivers restricted at night for the first year. Raising the age simply postpones inexperience; better training removes it."
      ], "280 words");

    return page("Opinion essay",
      "A ‘to what extent do you agree or disagree’ question needs one position, held from the introduction to the conclusion. A partly-agree answer is fine, provided the essay says clearly which side it finally takes.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>One position, stated in the introduction</strong> and repeated in the conclusion without new ideas.",
        "<strong>Concede before you argue</strong>, which makes the counter-argument look considered rather than ignored.",
        "<strong>Explain the mechanism</strong> — journey time, pester power, subscription revenue — instead of repeating the claim."
      ]);
  }

  /* ---------------- Discuss both views ---------------- */

  function discussBothViews(){

    const e0 = sample(1, "Growth or the environment",
      "Some people think governments should focus on economic growth, while others believe protecting the environment is more important. Discuss both views and give your own opinion.",
      [
        "No government has unlimited money or time, so every budget is a statement about priorities. Some argue that growth must come first; others that the environment cannot wait. Having weighed both, I think the choice is mostly a false one, and a government that treats them as opposites usually ends up doing neither well.",
        "The case for growth rests on what money buys. Expanding businesses create jobs and tax revenue, and that revenue pays for hospitals, schools and roads. The argument is strongest in poorer countries, where a family that cannot afford enough food is unlikely to be moved by warnings about the climate, and where closing a factory to cut emissions may remove the only wage in a town.",
        "Those who put the environment first say the economy is a subset of nature. Pollution is expensive: a city with a contaminated river must pay to make its drinking water safe, and floods or droughts destroy the crops and homes that growth was meant to pay for. Some losses cannot be reversed at all, so a species driven to extinction is not a cost that a later generation can recover.",
        "In my view, the two goals are compatible far more often than the debate suggests. Renewable energy is now cheaper than new coal in most markets, and it employs more people per unit of electricity than a gas plant does. Rules that make polluters pay the cost of their pollution push companies to invest in cleaner equipment without stopping them from trading.",
        "Both sides have a fair point, but they are arguing about a trade-off that better policy can largely avoid. A government that prices environmental damage while it grows will serve its people longer than one that sacrifices either."
      ], "290 words");

    const s1 = sample(1, "Vocational or humanities degrees",
      "Some people believe that universities should only offer courses that lead directly to employment. Others argue that subjects such as history, philosophy and literature are equally valuable.",
      [
        "Some people judge higher education by how quickly it turns students into employees, and argue that only vocational degrees deserve public funding. While I accept that employability matters, a university that taught nothing but job skills would fail both its students and the society that pays for it.",
        "Supporters of a narrow, employment-focused curriculum point to cost. A degree takes three or four years and is often subsidised by the state, so taxpayers can reasonably ask what they receive in return. In fields such as nursing, engineering or accounting the answer is obvious: graduates fill shortages and contribute to the economy immediately. From this perspective, funding a course with no clear labour-market outcome looks wasteful.",
        "However, this argument mistakes the purpose of a degree for its first job. Subjects such as history, philosophy and literature train people to read closely, weigh evidence and write clearly — abilities that employers in law, journalism, policy and management say they struggle to find. Such graduates may take longer to settle, but they adapt when the economy changes, because they have learned how to learn. A purely vocational education, by contrast, dates quickly once the tools of a trade move on.",
        "In my view, the two positions are not really opposites. Universities should be honest about employment prospects and should teach practical skills within every subject, but they should not reduce education to training. A society needs nurses and engineers; it also needs people who can explain what is happening to it. Public money should therefore support both, with the balance set by demand rather than by prejudice against the humanities."
      ], "267 words");

    const s2 = sample(2, "Compulsory community service",
      "Some people think that unpaid community service should be a compulsory part of high school programmes. Others believe that students should concentrate on academic subjects.",
      [
        "Several countries now require teenagers to complete unpaid community service before they leave school. While some see this as a distraction from exam preparation, I believe a short, well-organised programme benefits students and the wider community alike.",
        "Those who support compulsory service argue that school teaches facts but not citizenship. Working in a care home, a food bank or a local park shows young people how institutions actually function and introduces them to people outside their own social circle. It also develops punctuality, teamwork and communication, which employers repeatedly name as the qualities they value most in school leavers. When schools link service to a qualification, students take it more seriously, and some keep volunteering after the required hours are finished.",
        "The opposing view has real force, however. The final years of school are dominated by examinations, and every hour spent elsewhere is an hour not spent on the syllabus. For students who already work part-time to support their families, compulsory volunteering is an additional burden that their wealthier classmates do not share. There is also something contradictory about requiring generosity: forced service can become a box-ticking exercise in which students simply attend, sign a form and leave.",
        "In my opinion, the value of service depends entirely on how it is designed. A requirement of perhaps twenty hours over two years, properly supervised and counted towards a final grade, would give students real experience without damaging their academic work. A large, poorly organised programme would do the opposite. Community service should therefore be part of the curriculum, but a modest and flexible part."
      ], "263 words");

    const s3 = sample(3, "Sports facilities and public health",
      "Some people think that the best way to improve public health is to increase the number of sports facilities. Others believe this has little effect and that other measures are needed.",
      [
        "Governments frequently respond to concerns about public health by building sports centres and swimming pools. While these facilities are valuable, I agree with critics that they are not sufficient on their own, and that a wider set of measures is required.",
        "The case for facilities is straightforward: people exercise more when exercise is cheap and close. A free gym in a deprived neighbourhood, a lit running track or a safe cycle path removes the two obstacles most often cited by inactive adults, which are cost and distance. When a council opens a free outdoor gym or lights a running track in the evening, local residents are more likely to use it, and the social contact is valuable in itself.",
        "Yet building a facility does not, by itself, change habits. Most people who need exercise most are short of time rather than equipment, and a new sports centre does nothing for a shift worker who finishes at ten in the evening. Diets, which influence health at least as much as activity, are shaped by price, advertising and the availability of cheap processed food. The biggest improvements in public health have come from taxing sugary drinks, requiring clearer food labels, limiting advertising to children and designing streets that make walking part of daily life.",
        "In my view, sports facilities should be part of a public health strategy but not its foundation. They work best alongside measures that change what people eat and how they travel. A government that builds a leisure centre while allowing cheap junk food to be marketed to children has addressed the visible half of the problem and left the harder half untouched."
      ], "274 words");

    const s4 = sample(4, "When to start school",
      "Some people believe that children should start formal education as early as possible, while others think they should begin later. Discuss both views and give your own opinion.",
      [
        "Opinions differ sharply on when formal schooling should begin. Those who favour an early start emphasise routine and early skills, while their opponents point to the value of play. I side with the second group, provided that young children still have access to good preschool care.",
        "The case for starting early rests on two arguments. The first is practical: most parents work, and a school place solves a childcare problem while giving children a stable routine. The second is educational. Children who arrive at school already able to hold a pencil, sit still and recognise letters settle faster in the first years, and gaps between richer and poorer pupils are easier to close before they widen. Early schooling can give that head start.",
        "Supporters of a later start reply that these gains are temporary. Formal instruction at four or five asks children to do things their attention spans are not ready for, and the advantage in reading tends to disappear by the age of nine. Play, by contrast, teaches negotiation, patience and problem-solving, which no worksheet can. Finland, which begins formal schooling at seven, produces some of the strongest readers in the world, and its children spend far more time outdoors than their peers elsewhere.",
        "In my view, the debate confuses two different things: childcare and instruction. Children benefit from being in a well-run early-years setting from the age of three, but they do not benefit from formal lessons before six or seven. A later start to formal education, combined with affordable preschool, gives them both security and the freedom to play."
      ], "262 words");

    const s5 = sample(5, "Roads or public transport",
      "Some people think governments should spend more money on public transport, while others believe that building new roads is the priority. Discuss both views and give your own opinion.",
      [
        "Transport budgets are limited, and every government must decide whether to build roads or to improve buses and trains. Both sides have a serious case, but I believe public transport should take the larger share.",
        "The argument for roads is strongest outside cities. A new bypass can remove lorries from a village high street, and in rural areas where houses are scattered, the car is not a luxury but the only practical way to reach work, school or a hospital. Businesses also depend on reliable roads to move goods, and a jammed motorway delays deliveries and workers every day. For these reasons, maintaining and in some places extending the road network is unavoidable.",
        "Yet new roads rarely solve congestion for long. When a route becomes quicker, more people drive along it, and within a few years traffic returns to its earlier level. Public transport does not have this problem: a bus lane or a metro line carries far more people per metre of space than a car lane, and the benefit lasts. Trains and buses also reduce emissions, and they serve the people who cannot drive, which includes many older, younger and poorer residents. A bus that arrives every ten minutes does more for a street than an extra lane ever will.",
        "In my view, governments should keep existing roads in good repair but stop treating new capacity as the answer to congestion. Money is better spent on frequent services, protected cycle routes and park-and-ride schemes, supported by charges for driving into the busiest areas. Roads will always be needed; they should not always come first."
      ], "266 words");


    const n0 = sample(7, "Choosing what to study",
      "Some people think that all university students should study whatever they like. Others believe that they should only be allowed to study subjects that will be useful in the future, such as science and technology. Discuss both views and give your own opinion.",
      [
        "Universities cost money, and someone has to decide what that money is spent on. One view is that students should follow whatever subject interests them; the other is that only useful subjects deserve a place. I lean towards the first, with an important qualification about funding.",
        "Those who defend free choice argue that nobody can predict where a good mind will be useful. A student of medieval history may end up running a museum or writing for television, and the skills involved — reading carefully, weighing evidence, writing clearly — are the ones employers say they cannot find. Motivation matters as well: someone who chose a subject because they love it works harder than someone who enrolled in computing to please a parent, and drop-out rates in disliked courses are high. Ask any tutor which student stays behind after the seminar.",
        "The opposing view has a practical logic. If the state pays for a degree, it can ask what the taxpayer receives. Engineering, nursing and computer science fill shortages, raise productivity and generate tax revenue, while a course with no clear labour-market outcome may look like a private pleasure paid for by the public. A place on a history course is a place not used for a future nurse.",
        "In my opinion, both sides are partly right, so the funding should reflect that. Universities should let students choose, but they should publish honest information about what graduates go on to do, and the state should weight its subsidies towards subjects where employers are short of people. A society needs engineers, but it also needs people who can explain the society the engineers are building. Free choice, with transparent costs attached, serves both, and it is cheaper than guessing."
      ], "288 words");

    return page("Discuss both views",
      "The instruction has three parts: view A, view B, and your own opinion. All three must appear, and your opinion should be visible before the conclusion rather than saved for the last line.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Both views are developed</strong> with a reason and an example, not merely mentioned in one sentence each.",
        "<strong>Signpost your position early</strong>, then argue it in the second body paragraph.",
        "<strong>Answer the strongest objection</strong> to your own view; that is what separates a 7 from a 6."
      ]);
  }

  /* ---------------- Advantages and disadvantages ---------------- */

  function advantagesDisadvantages(){

    const e0 = sample(1, "Working from home",
      "More and more professionals now work from home instead of going to an office. What are the advantages and disadvantages of this trend?",
      [
        "For a growing number of professionals, the commute has been replaced by a walk to the spare room. The change brings clear gains in time and money, but it also removes something that offices provided without anyone noticing, and the costs are unevenly shared.",
        "The most obvious advantage is the hours returned to the day. Someone who spent ninety minutes travelling now has ninety minutes for sleep, exercise or their children, and no longer pays for a season ticket or parking. Companies benefit too: they can rent less space, and they can hire the best applicant for a job even if that person lives in another region. Many employees also report concentrating better away from the interruptions of an open-plan floor, since a task can be finished before the next question arrives. A parent can collect a child from school without asking permission.",
        "The drawbacks are mainly social. People who live alone may go days without a real conversation, and the informal contact that builds trust — the remark by the coffee machine, the question asked on the way out — disappears. New employees suffer most, because they cannot learn by overhearing. Work also spreads: a laptop left open on the kitchen table makes it easy to answer messages at ten in the evening, and over months that becomes exhaustion rather than enthusiasm. Home conditions vary as well, and a shared flat is not always a suitable office.",
        "Working from home therefore saves time and money and widens the pool of people a company can hire, but it can leave employees lonely, overlooked and unable to switch off. A hybrid week, rather than a permanent one, is likely to give most professionals the best of both."
      ], "286 words");

    const s1 = sample(1, "Monitoring staff online",
      "Some employers monitor their employees' emails and internet use at work. Do the advantages of this practice outweigh the disadvantages?",
      [
        "Many large companies now record the emails their staff send and the websites they visit, and they argue that this protects both the business and its customers. I think the practice has some value, but that it usually costs more in trust than it returns in security.",
        "The case for monitoring is strongest where the risks are concrete. Banks and hospitals hold information that can be sold, and a single careless email can expose thousands of customers; in those settings, checking traffic for unusual activity is reasonable, in the same way that a shop installs cameras. Monitoring can also protect employees, since a record of messages makes it harder to accuse someone falsely of harassment or theft.",
        "The costs, though, are harder to see and harder to repair. People who know they are watched become cautious: they stop asking the questions that would help them learn, and they write emails for an audience of managers rather than for the colleague who needs the answer. That is expensive in exactly the jobs that depend on judgement. Trust is also difficult to rebuild once it has gone; staff who discover that a system was installed without consultation tend to leave, and replacing experienced people costs far more than the theft the software was meant to prevent.",
        "On balance, monitoring should be limited to what is necessary and openly agreed. A company that watches everything gains little information it did not already have, while losing the goodwill that makes people work well. Clear policies aimed at specific risks give the same protection without treating adults as suspects."
      ], "264 words");

    const s2 = sample(2, "Living alone",
      "In many cities, more people are choosing to live alone than in the past.",
      [
        "Single-person households have become one of the fastest-growing types of home in many countries. In my view, the trend brings genuine benefits to the individuals concerned, but its costs fall on society as a whole, and these are serious enough to require a policy response.",
        "For the individual, living alone offers control. Meals, sleep, noise and spending are decided without negotiation, and people who have left a difficult relationship or a crowded family home often describe the change as a relief. It also supports mobility: a person who lives alone can accept a job in another city without consulting a partner, and can return to education or change career more easily. A young graduate who moves to a new city may prefer a small flat to sharing with strangers. For older people who are still independent, remaining in their own home preserves dignity and familiar surroundings.",
        "The drawbacks, however, are considerable. One person uses almost as much heating, lighting and space as two, so the environmental cost per head is far higher. Rents and bills are carried by a single income, which pushes many young adults into debt or into shared flats they did not want. Loneliness is the most serious consequence: single-person households report less frequent contact with friends and family, and among elderly men in particular, isolation is linked to poor mental and physical health.",
        "On balance, I believe the advantages are real but conditional. Living alone works well when housing is affordable and when neighbourhoods offer places to meet. Without those conditions, the trend converts a personal choice into a public problem, which is why cities should invest in community spaces and in housing that single people can actually afford."
      ], "283 words");

    const s3 = sample(3, "Cheap air travel",
      "These days it is much easier for many people to travel to different countries for tourism than in the past.",
      [
        "International tourism has expanded enormously over the past thirty years, largely because flights have become cheaper and more frequent. While this has brought obvious pleasures and income, I believe the disadvantages now outweigh the advantages.",
        "The benefits are real. Families separated by migration can visit one another, and holidays that were once reserved for the wealthy are now available to ordinary workers. A weekend flight to another country can cost less than a train ticket at home. Tourism also employs millions of people, from hotel staff to taxi drivers, and it can fund the protection of landscapes and historic sites that would otherwise attract no investment. Travelling abroad broadens understanding of other cultures in a way that reading cannot, and for a family that has never left its own province that is not a small thing.",
        "Yet the costs have become difficult to ignore. Aviation is one of the fastest-growing sources of greenhouse gas emissions, and a single long-haul return flight can produce more carbon than a person's annual travel by bus. Many destinations now receive more visitors than their infrastructure can absorb: historic centres are crowded, water and waste systems are strained, and residents are priced out of their own neighbourhoods. Much of the money tourists spend is taken by international hotel chains and airlines, so the promised local benefit is smaller than the arrival figures suggest.",
        "In my view, the balance has tipped against mass tourism as it currently operates. That does not mean closing borders, but it does mean pricing flights to reflect their environmental cost, limiting visitor numbers in fragile places, and encouraging longer stays rather than short, frequent trips. Travel should remain possible; it should not remain artificially cheap."
      ], "284 words");

    const s4 = sample(4, "Shopping online",
      "More and more people now do their shopping online rather than in shops. Do the advantages of this trend outweigh the disadvantages?",
      [
        "Online shopping has moved from an occasional convenience to the normal way many households buy everything from shoes to washing machines. In my view the advantages are greater for the individual shopper, but the costs fall on places that cannot easily adapt.",
        "The benefits are mostly about choice and price. A person in a small town can compare dozens of sellers in a few minutes, read reviews and have the item delivered, which is particularly valuable for anyone who is disabled, elderly or without a car. Small producers can reach customers far beyond their own region, and shops no longer need to stock every size and colour to make a sale. Prices are often lower because warehouses are cheaper to run than high-street stores.",
        "The disadvantages are real, though, and they are concentrated in particular places. Returned goods travel thousands of miles, and the packaging that arrives with every parcel ends up in the bin. Town centres lose the shops that made them worth visiting, and once several close, the remaining ones follow. Jobs move from shop floors to warehouses, where conditions are often worse. Buying with a single click also makes it easier to spend money that the buyer does not have. Card details saved in a browser remove even the pause of finding a wallet.",
        "On balance, I think the advantages outweigh the disadvantages for consumers, but not for town centres, which need deliberate support. Click-and-collect, rules on packaging and lower business rates for small shops would keep the convenience without emptying the high street."
      ], "257 words");

    const s5 = sample(5, "A year off before university",
      "In some countries, young people take a year off between finishing school and starting university. Do the advantages of taking a gap year outweigh the disadvantages?",
      [
        "Taking a year between school and university has become common in several countries, and parents often worry that it will derail their children's education. I believe the advantages clearly outweigh the disadvantages, as long as the year is planned rather than simply allowed to happen.",
        "The strongest benefit is maturity. At eighteen, few people know what they want to study, and a year spent working, travelling or volunteering gives them a reason to choose one course over another. A student who has spent six months picking fruit or stacking shelves returns with a clearer idea of what she wants to study. Students who have worked in a shop or a hospital arrive at university with a better idea of how to manage money and time, and they tend to change course less often. A gap year can also be earned rather than funded by parents: six months of paid work often pays for the travel that follows.",
        "The drawbacks are mainly about momentum and money. Some students find it hard to return to studying after a year without deadlines, and a few never enrol at all. Travel is expensive, and the young people who most need a break are often those who cannot afford one, which turns the gap year into another advantage for wealthier families. There are also practical risks for anyone travelling alone in an unfamiliar country. Insurance and a return ticket, in my view, are not optional extras.",
        "On balance, the disadvantages are manageable and mostly affect students who drift through the year with no plan. A structured gap year, with a job, a volunteering placement or a course attached, produces more confident and better-informed graduates. On that basis, the benefits outweigh the costs."
      ], "287 words");


    const n0 = sample(7, "Working for yourself",
      "More and more people are choosing to be self-employed rather than work for a company. What are the advantages and disadvantages of being self-employed?",
      [
        "Self-employment has grown in most rich countries, helped by cheap software and the freedom to work from anywhere. It suits some people very well, but it transfers to the individual risks that a company used to carry.",
        "The clearest advantage is control. A self-employed person decides which clients to accept, when to work and what to charge, and keeps the profit when a job goes well rather than seeing it absorbed by an employer. For a parent, a carer or someone in a rural area, that flexibility can be the difference between working and not working. Many also describe a satisfaction in building something of their own that a salaried job rarely provides.",
        "The disadvantages are mostly financial and social. Income arrives irregularly: a good month may be followed by two empty ones, and there is no paid holiday, sick pay or pension unless the person funds it themselves. A plumber or a translator who falls ill loses that day's money, and the pressure to keep working through illness is real. Isolation is another cost, since the colleague who answers a quick question is gone. Finally, the self-employed must do their own administration and marketing, which can take as much time as the work itself.",
        "On balance, self-employment offers freedom in exchange for security. It suits people with savings, a network of clients and a tolerance for uncertainty; for those without them, the same freedom can feel like exposure. Governments that want more of it should make tax and pension rules simpler instead of just praising the trend."
      ], "258 words");

    return page("Advantages and disadvantages",
      "Read the instruction carefully. ‘Do the advantages outweigh the disadvantages?’ asks for a judgement, while ‘discuss the advantages and disadvantages’ only asks for balance. Either way, the essay must cover both sides.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>A verdict in the introduction</strong>, not left for the reader to infer.",
        "<strong>Both sides treated seriously</strong>, with two or three developed points rather than a token mention.",
        "<strong>A conditional conclusion</strong> — the benefits hold under certain conditions — which is more credible than a slogan."
      ]);
  }

  /* ---------------- Problem and solution ---------------- */

  function problemSolution(){

    const e0 = sample(1, "Cities growing too fast",
      "Many cities are growing quickly as people move there from rural areas. What problems does this cause, and what can be done to deal with them?",
      [
        "Large numbers of people leave villages and small towns for the chance of work or education in a big city. The movement can lift families out of poverty, but when arrivals outpace planning it produces problems that fall hardest on the newest residents.",
        "The most immediate is housing. When the population grows faster than the number of homes, rents rise and families double up in single rooms or build in informal settlements without water, drainage or legal title. Transport fails next: roads and buses fill, and a journey that took twenty minutes takes an hour. Both problems then feed a third — pollution and overloaded services. More cars and unregulated workshops mean dirtier air, while schools and clinics designed for a smaller city cannot absorb the new patients and pupils.",
        "Some policies can ease the immediate problems. Cities can build or subsidise affordable housing and require developers to include low-cost units in large projects. They can also invest in metro lines and bus corridors, which carry far more people per metre of road than cars, as Bogotá's bus rapid-transit system has shown. Extending water and sewerage into informal areas is usually better than demolishing them.",
        "Treating symptoms is not enough, though. The better question is why people feel they must move. If smaller towns had reliable electricity, broadband, clinics and secondary schools, many would stay, and if governments offered tax relief or cheap loans to firms opening offices and factories outside the capital, jobs would follow the people rather than the other way round.",
        "Rapid urban growth therefore brings expensive housing, congestion, pollution and strained services, but none of these is inevitable. Affordable homes, serious public transport and genuine investment in smaller towns would let cities grow at a speed they can absorb."
      ], "293 words");

    const s1 = sample(1, "Household waste",
      "In many cities, the amount of waste produced by households is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "In many cities the volume of household waste is rising faster than the systems designed to handle it. This is largely a consequence of how people shop and how products are made, but it can be addressed.",
        "One cause is packaging. Supermarkets sell almost everything wrapped in plastic, and online deliveries arrive in layers of cardboard and padding. Because throwing something away is free and easy, there is little incentive to avoid it. A second cause is the low cost of replacing goods: cheap clothing and electronics are often discarded rather than repaired, partly because a repair costs more than a new item. Repair is often impossible by design as well: batteries are sealed in, screens are glued down, and a spare part costs more than the appliance did. Rising incomes and smaller households also mean more individual purchases, each with its own packaging.",
        "The most effective response is to make waste prevention worthwhile. Deposit schemes for bottles, charges for single-use bags and rules requiring manufacturers to pay for the packaging they produce all put responsibility upstream. In Norway, for example, soft-drink bottles already carry a small deposit that is refunded on return. Cities can also make recycling simpler by collecting separated waste weekly and by funding repair centres or tool libraries. Clear information about what happens to waste, and penalties for fly-tipping, help sustain public cooperation. Schools and workplaces can be given targets too, since an office that measures what it throws away usually throws away less than one that does not.",
        "None of these measures works alone, but together they turn waste from an unavoidable by-product into something households and companies have a reason to reduce."
      ], "278 words");

    const s2 = sample(2, "Traffic congestion",
      "Traffic congestion is becoming a serious problem in many large cities. What are the causes of this problem and what solutions can you suggest?",
      [
        "Congestion now costs many large cities hours of lost productivity every day. It is caused mainly by the way cities have grown and by the price of driving, and both can be influenced by policy.",
        "The first cause is the sheer growth in car ownership. As incomes rise, a car becomes affordable for most households, and in many cities the road network has not expanded at the same rate. The second is the layout of the cities themselves: housing built far from workplaces means that journeys cannot easily be made on foot or by bicycle. Cheap or free parking at offices and shopping centres makes driving appear cheaper than it is, since the driver pays nothing for the space, the pollution or the delay caused to others. Freight adds to the problem, as delivery vans compete for the same kerb space as commuters.",
        "The most direct solution is to charge for the road space that drivers currently use free of charge. Cities such as London and Stockholm have reduced traffic by imposing a congestion charge, and the revenue can fund public transport. That funding is essential, because pricing only works if there is a reliable alternative: frequent buses on dedicated lanes, park-and-ride sites at the edge of the city, and safe cycle routes. Planning rules can also help by requiring new housing to be built near transport links rather than on greenfield sites far from work. Delivery firms can be encouraged to unload outside rush hour as well.",
        "Congestion will not disappear, but a combination of pricing, investment and better planning can keep it at a level where the city continues to function."
      ], "273 words");

    const s3 = sample(3, "Young people leaving rural areas",
      "In many countries, young people are leaving rural areas to live in cities. What problems does this cause and what solutions can you suggest?",
      [
        "In many countries, rural districts are losing their young people to the cities, and the villages left behind are growing older and quieter. The consequences affect both the places that are emptied and the cities that receive them.",
        "The problems are easiest to see in the countryside. When young adults leave, schools and clinics close for lack of patients and pupils, and the remaining residents must travel further for basic services. Farms struggle to find workers, and local shops lose the customers who kept them open. Those who stay are often elderly, and isolation becomes a health risk as much as a social one. The cities, meanwhile, absorb the newcomers but not always comfortably: housing becomes more expensive, public transport is overcrowded, and young families find themselves competing for space in neighbourhoods that were not planned for them.",
        "Solutions need to make rural life economically viable rather than merely attractive. Reliable broadband is the most important single measure, because it allows skilled work to be done from anywhere; several countries now subsidise remote workers who relocate to depopulated regions. In parts of Italy and Spain, villages have offered cheap or free houses to young families willing to move in. Governments can also offer grants and tax relief to young farmers and small businesses, improve rail and bus links to regional towns, and move parts of public administration out of the capital. Affordable housing for local workers prevents the second-home market from pushing residents out.",
        "None of this will stop migration entirely, and it should not try to. The aim is a rural economy with enough jobs and services to keep some young people by choice rather than by necessity, and that is a modest aim, not a romantic one."
      ], "289 words");

    const s4 = sample(4, "Childhood obesity",
      "In many countries, the number of children who are overweight is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "Childhood obesity has risen in almost every rich country over the past thirty years, and the trend is now visible in poorer ones as well. The causes are mostly environmental rather than personal, which means that policy can address them.",
        "One cause is the food children are offered. Sugary drinks and packaged snacks are cheap, heavily advertised and available everywhere, including in the shops beside school gates. A second cause is the loss of everyday movement: fewer children walk to school, and streets that were once safe places to play are now dominated by traffic. Screen time has replaced outdoor play for many families, and in some neighbourhoods there is simply nowhere free to run around. Advertising does its part too: the foods most heavily promoted to children are almost never the ones a doctor would recommend.",
        "The most effective measures work on both sides of the problem. Governments can tax sugary drinks, as several countries now do, and restrict advertising of unhealthy food before a certain hour. Schools can set standards for their canteens and stop selling snacks on site. Planning rules can keep fast-food outlets away from schools, and councils can fund safe cycle routes and open playing fields after hours. Cookery lessons, which teach children to prepare a simple meal, can change habits for life. Doctors can also weigh children at routine appointments and offer advice early.",
        "None of these measures punishes parents, who are usually doing their best under time pressure. Together, however, they change the environment in which children make choices, which is where the problem begins."
      ], "262 words");

    const s5 = sample(5, "Loneliness among older people",
      "In many countries, older people are increasingly lonely. What problems does this cause, and what solutions can you suggest?",
      [
        "Loneliness among older people has become a public health issue rather than a private sadness. It affects health, costs money and can be reduced by fairly simple measures.",
        "The problems begin with physical and mental health. People who see almost no one are more likely to become depressed, to stop eating properly and to delay asking for help when they are ill. Studies link isolation to a higher risk of heart disease and dementia, and to more frequent visits to hospital, where the cost of treating the consequences is far greater than the cost of preventing them. There is also a social loss: older people hold local knowledge and time that communities need.",
        "Several solutions are known to work. Free or cheap transport allows people without cars to reach shops, clinics and friends, and community minibuses do this well in rural areas. Befriending schemes, in which a volunteer telephones or visits once a week, are inexpensive and reduce reported loneliness substantially. Day centres, lunch clubs and mixed-age housing create reasons to leave the house, while short courses in using a phone or tablet connect older people to family who live far away. Doctors can refer patients to social activities, as social prescribing schemes in the UK now do. None of these ideas is expensive, which is why it is puzzling that so few councils fund them properly.",
        "None of these measures requires new technology or a large budget. What they need is a decision to treat loneliness as seriously as any other condition, and the willingness to fund the modest services that keep people in contact."
      ], "266 words");


    const n0 = sample(7, "Plastic shopping bags",
      "In many countries, plastic shopping bags are a major source of rubbish. Why is this the case, and what can be done to reduce the problem?",
      [
        "Plastic bags are cheap, strong and waterproof, which is exactly why they are everywhere and why they are so hard to get rid of. Understanding why they spread is the first step towards reducing them.",
        "The main reason is cost. A shop pays a fraction of a penny for a bag, so it gives one away with every purchase, however small, and because the bag appears free, shoppers take more than they need and rarely bring their own. Convenience explains the rest: bags are handed over at the till, whereas a reusable one has to be remembered and carried. They are also light, so they blow out of bins and into rivers. Finally, plastic does not rot. A bag buried in a landfill may last for centuries, and one that reaches the sea breaks into fragments that fish and birds mistake for food, and that nobody can collect.",
        "Several measures are known to work. The simplest is a small charge. When Ireland introduced a levy of a few cents, use fell by more than ninety per cent within months, not because the money mattered but because the charge made the bag visible. Bans on very thin single-use bags, as in Kenya and parts of India, have had a similar effect. Alongside these, shops can sell cheap cloth or paper bags at the till and reward customers who bring their own.",
        "None of this works unless an alternative exists: a charge without a reusable option simply moves the cost onto poor families. A modest levy, a reliable alternative and a ban on the thinnest bags together are likely to do more than any one of them alone."
      ], "276 words");

    return page("Problem and solution",
      "This question type asks for causes and measures, or problems and solutions. Keep the two halves matched: every problem named in the first body paragraph should have an answer in the second.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Pair every cause with a measure</strong> — packaging with producer responsibility, car use with road pricing.",
        "<strong>Name who acts</strong>: governments, manufacturers, employers or households.",
        "<strong>Explain the mechanism</strong>, not just the label: why free disposal removes the incentive to reduce waste."
      ]);
  }

  /* ---------------- Two-part question ---------------- */

  function twoPartQuestion(){

    const e0 = sample(1, "Technology at work",
      "Digital technology has changed the way people work. In what ways has it affected workplaces? What further developments do you expect in the future?",
      [
        "In three decades, computers and the internet have altered almost every kind of job, from the factory floor to the solicitor's office. The changes so far have been mainly about speed and about which tasks survive; the changes ahead are likely to be about which decisions still need a person.",
        "The first effect has been to compress time. A contract that once had to be printed, posted and signed now arrives by email and returns within minutes, and a meeting that required a flight happens on a screen.  Colleagues in different countries can edit the same document at once, so a project that would have taken a week of exchanged drafts is finished in an afternoon. The second effect has been on the shape of employment. Machines now handle repetitive work — processing forms, assembling components, answering routine inquiries — while roles such as data analyst, app developer and social media manager did not exist a generation ago.",
        "Looking ahead, artificial intelligence seems likely to take over the drafting and checking that currently fill white-collar days: a first version of a report, a summary of a long case file, a standard reply to a customer. That will not necessarily remove the jobs, but it will move the value in them towards judgement, explanation and relationships with clients. Remote and hybrid work will probably become smoother as well, with better tools for shared documents and informal conversation.",
        "Work has therefore already become faster and less predictable, and the next wave of tools will push it further towards tasks that machines cannot do alone. The workplaces that manage that shift well will be the ones that treat training as a permanent cost of doing business rather than a luxury for good years."
      ], "290 words");

    const s1 = sample(1, "Social media as a news source",
      "Many people now use social media as their main source of news. Why is this happening? Is it a positive or negative development?",
      [
        "A growing number of people now get most of their news from social media rather than from newspapers or broadcasters. This shift is driven by convenience and by the way platforms are designed, and I believe it has more negative than positive consequences.",
        "The main reason is access. News appears in a feed that people already check many times a day, so no effort is required to find it. Platforms are also built to hold attention: short videos and dramatic headlines are more engaging than a long article, and recommendations keep showing material a user is likely to agree with. For younger audiences, a newspaper subscription or a television bulletin feels slow and remote by comparison. Cost matters too, since most social news is free at the point of use. For many teenagers, a newspaper app is something they have never opened.",
        "The results are mixed, but the harm is greater. Social platforms reward speed over accuracy, so unverified claims spread before corrections can follow, and users often see only one side of an argument. Because the content is free, serious reporting — which is expensive to produce — loses the funding it needs. There is a positive side: ordinary people can share evidence of events that official media might ignore, and local stories travel further than before. A correction, by then, reaches a fraction of the people who saw the original claim.",
        "Overall, however, turning a feed into the main source of information weakens shared facts. Unless users deliberately consult established outlets, the convenience of social news comes at the cost of understanding. That is a high price for a free headline."
      ], "273 words");

    const s2 = sample(2, "Countries becoming more alike",
      "Countries are becoming more and more similar because people are able to buy the same products anywhere in the world. Why is this happening? Is it a positive or negative development?",
      [
        "A visitor to almost any large city now finds the same coffee chains, the same film releases and the same brands of clothing. This convergence is driven by global business and technology, and in my view it is a negative development overall.",
        "The main cause is the way companies now operate. A brand that succeeds in one country can expand abroad using the same products, packaging and advertising, and global supply chains make this cheaper than adapting to each local market. The internet and satellite television spread the same films, music and social media trends within hours, while cheap travel allows people to compare what they see abroad with what is available at home. English, used as a common language of business and entertainment, accelerates the process. A teenager in Seoul and a teenager in São Paulo may listen to the same songs and wear the same trainers.",
        "The disadvantages are cultural and economic. When the same shops appear everywhere, distinctive local trades — independent bakers, tailors, bookshops — struggle to compete, and with them disappear the habits and skills that made a place recognisable. Consumers may gain choice and lower prices, but they lose variety: a high street of identical chains offers little that cannot be found at home. Economic power also concentrates in a small number of large companies, which reduces the bargaining power of local suppliers and workers.",
        "There is an argument that shared products create shared references and make travel easier, and to some extent this is true. Yet the exchange is unequal: small cultures adopt global brands far more than the reverse. Without deliberate support for local production and languages, similarity will continue to increase, and the world will be less interesting as a result."
      ], "290 words");

    const s3 = sample(3, "Home ownership",
      "In some countries, owning a home is more important than renting one. Why is this the case? Is it a positive or negative situation?",
      [
        "In several countries, including the United Kingdom and Australia, buying a house is treated as a milestone of adulthood rather than simply one housing option among several. This preference has clear causes, and I regard it as positive for individuals but damaging when it becomes a national obsession.",
        "The reasons are partly financial and partly cultural. Renting offers little security in countries where tenancy agreements are short and rents can rise sharply each year, so buying appears to be the only way to guarantee a stable home. Property has also been a reliable investment for several decades, and many families see it as the safest place to keep their savings, particularly where pensions are uncertain. Behind both lies culture: parents expect their children to buy, governments reward owners with tax relief, and politicians speak of a ‘property-owning democracy’ as though renting were a failure. Parents often help with a deposit, so buying also depends on family wealth.",
        "For the individual household, ownership can be genuinely positive. A mortgage ends, while rent does not; owners can renovate, keep pets and stay in a neighbourhood for decades. The negative effects appear at the level of the whole economy. When buying is the only respected option, house prices are pushed beyond what local wages can support, young people delay forming families, and those who cannot buy are left in a precarious rental sector. Labour mobility also suffers, since a mortgage ties people to one city.",
        "In short, home ownership is a reasonable ambition but a poor national target. The healthier policy is to make renting secure and affordable, so that buying becomes a choice rather than the only route to stability."
      ], "278 words");

    const s4 = sample(4, "Moving to the cities",
      "More and more people around the world are moving from the countryside to cities. Why is this happening? Is it a positive or negative development?",
      [
        "The movement of people from villages to cities is one of the largest social changes of the past century. It is driven mainly by work and services, and I regard it as negative in the way it is currently managed, though not in itself.",
        "The reasons for leaving the countryside are largely economic. Farms need fewer workers as machinery replaces labour, and a smallholding cannot support several children. Cities offer wages, and with them schools, hospitals and shops that a remote village may lack entirely. Young people also move for reasons that are not strictly financial: they want to study, to meet people and to escape the scrutiny of a small community. For a young woman from a village with few jobs, the city may be the only place to earn her own income. Advertising and social media make urban life look more exciting than it often is; anyone who has queued for a city bus at seven in the morning knows how much of that is staging.",
        "The results are mixed. For the individual, migration is frequently positive, since a factory wage may be several times what a farm pays, and children gain access to education their parents never had. Cities also generate wealth and innovation. Yet the speed of arrival usually outstrips planning. Newcomers end up in informal settlements without water or drainage, traffic and air pollution worsen, and the countryside is left with ageing residents, closed schools and abandoned land.",
        "In my view, the development is negative as it stands, but the fault lies with how cities grow rather than with the people who move. Investment in transport, housing and rural broadband would allow migration to be a choice rather than a necessity, and would spread its benefits more evenly."
      ], "293 words");

    const s5 = sample(5, "Famous for being rich",
      "In many countries, people become famous simply because they are wealthy or because they appear on television. Why is this the case? Is it a positive or negative development?",
      [
        "A generation ago, fame usually followed achievement in sport, science or the arts. Today a person can become famous for being rich, for a television appearance or even for a scandal, and this shift deserves examination.",
        "The main reason is the economics of attention. Television and social platforms earn money from viewers, and ordinary people are cheaper to film than experts, while conflict and luxury attract more clicks than careful explanation. Wealth itself functions as proof of success: if somebody is rich, audiences assume there must be a reason, and programmes are built around that assumption. Social media completes the circle, because visibility can be turned directly into income through advertising, so being seen becomes a career in itself. Reality television made the trend easy to see: ordinary people became famous simply for appearing on screen.",
        "The consequences are mostly negative. When attention is a currency, the surest way to earn it is to be outrageous, and bad behaviour is rewarded as readily as talent. Young people who follow such figures may conclude that wealth and display matter more than work, and that expertise is dull. Public trust suffers too, since a celebrity's opinion on medicine or politics is given the same weight as a specialist's. There is a positive side, in that some newly famous people use their platform for charity or to expose injustice, but this is the exception.",
        "In short, fame without achievement is a product of how media are funded, and it is a negative development. It rewards visibility rather than contribution, and it teaches the wrong lesson about what deserves admiration. That is a poor curriculum for a generation watching it happen."
      ], "277 words");


    const n0 = sample(7, "Living longer",
      "In many countries, people are now living longer than ever before. Why is this happening? Is it a positive or negative development?",
      [
        "Average life expectancy has risen by roughly twenty years in developed countries since 1950, and the increase is now visible across much of Asia and Latin America too. The reasons are mostly ordinary improvements in daily life, and I regard the change as positive, provided that the extra years are healthy ones.",
        "The first cause is cleaner living conditions. Piped water, sewers and refrigeration ended the epidemics of cholera and typhoid that killed thousands of children each year, and vaccination removed most of the rest. Medical treatment matters less than people assume: antibiotics and better care in childbirth are important, but the largest gains came before modern hospitals existed. A second cause is income. Better food, warmer housing and less dangerous work mean that bodies wear out more slowly, and fewer people smoke than in 1970, which alone explains a large part of the gain for men.",
        "The benefits are clear. People live to meet their grandchildren, and many work or volunteer for decades after the official retirement age, bringing skills a younger society would lack. In my own family, my grandmother ran a small shop until she was eighty.",
        "There is a negative side, however, and it concerns how the extra years are distributed. If people live longer but spend the last decade in poor health, the cost falls on hospitals and on daughters who give up work to care. Pension systems designed for a shorter life become unaffordable. Retirement at 65 made sense when few people reached it; today it can last twenty years or more in rich countries. The question is therefore not whether longer life is good, but whether governments invest enough in prevention and care to make the extra years worth having."
      ], "287 words");

    return page("Two-part question",
      "A direct question with two parts needs two answers of roughly equal weight. The first body paragraph answers part one, the second answers part two, and the introduction makes clear that both will be covered.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Answer both questions explicitly</strong>, one per body paragraph, in the order they were asked.",
        "<strong>State the verdict early</strong> and keep it consistent to the end.",
        "<strong>Include one genuine counter-point</strong> so the judgement reads as reasoned rather than one-sided."
      ]);
  }

  const writing = IELTS.sections.filter(function (sec) { return sec.id === "writing"; })[0];
  writing.groups.t2 = [
    { icon: "⚖️", title: "Opinion essay", view: opinionEssay },
    { icon: "🔄", title: "Discuss both views", view: discussBothViews },
    { icon: "➕", title: "Advantages & disadvantages", view: advantagesDisadvantages },
    { icon: "🛠️", title: "Problem & solution", view: problemSolution },
    { icon: "❓", title: "Two-part question", view: twoPartQuestion }
  ];
  writing.guides.t2 = { view: t2Guide };
})(window.IELTS);
