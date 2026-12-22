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
    ["Conceding", "While I accept that… / It is true that…"],
    ["Countering", "However, this view ignores… / The problem with this idea is…"],
    ["Giving evidence", "For instance, … / A clear example is… / In practice, …"],
    ["Opinion", "In my view, … / I believe that… / On balance, …"],
    ["Conclusion", "For these reasons, … / Overall, the evidence supports…"]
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
        "Many schools now give students tablets or laptops for lessons. I agree that digital technology can help students learn, but only when teachers control how it is used.",
        "The main advantage is that students can work at their own pace. In a class of thirty, a teacher cannot give the same attention to everyone. A student who has not understood a topic can repeat an exercise on a screen, while a faster student can move on to harder work. For example, many mathematics apps give questions at different levels and show the teacher which students need help. As a result, both weak and strong students can make progress in the same lesson.",
        "Technology also helps teachers explain difficult ideas. Videos, pictures and simple simulations can show things that are hard to imagine from a textbook. A geography teacher can show a video of a volcano, and a science teacher can use an animation of the heart instead of a drawing. Students understand these ideas faster because they can see the process. On the other hand, tablets can distract students, since games and social media are only one click away. Schools need clear rules about when devices can be used and when they should be put away.",
        "In conclusion, tablets and laptops can improve learning when they are used with a clear purpose. However, schools should not use technology simply because it is new. Teachers must remain in control, and students need regular breaks from screens. With sensible rules, digital tools can support learning instead of replacing good teaching."
      ], "258 words");

    const s1 = sample(1, "More public transport",
      "Some people believe that the best way to reduce traffic in cities is to increase public transport. To what extent do you agree or disagree?",
      [
        "Traffic is a serious problem in many cities, and some people believe that the best solution is to provide more public transport. I mostly agree with this view, although public transport must be cheap, frequent and reliable to attract drivers.",
        "Public transport can reduce traffic because it moves more people in fewer vehicles. A full bus takes up much less road space than forty cars, and a metro train can carry hundreds of passengers at once. When services run every few minutes, people do not need to check a timetable before leaving home, so they are more willing to leave their cars behind. For example, cities that have expanded their metro systems often see fewer cars on the roads near the new stations. This also reduces air pollution and makes the city quieter.",
        "However, adding buses and trains is not enough on its own. If a bus takes much longer than a car, or if it stops early in the evening, many drivers will not use it. People who live far from the city centre also need routes that connect them to work and school. In addition, fares must be affordable for ordinary families. If tickets are expensive, public transport becomes a choice only for people who cannot afford a car.",
        "In conclusion, more public transport is an effective way to reduce traffic, but only if the system is well planned. Governments should provide frequent services, good routes and reasonable ticket prices. They should also limit parking and car use in busy areas so that public transport becomes a convenient first choice for more people."
      ], "265 words");

    const s2 = sample(2, "Advertising to children",
      "Some people think that all advertising aimed at children should be banned. To what extent do you agree or disagree?",
      [
        "Children see advertisements for toys, snacks and games every day, and some people believe that all advertising aimed at children should be banned. I disagree with a total ban, although I agree that advertising to young children needs strict rules.",
        "The main reason for concern is that young children cannot understand that an advertisement is trying to sell something. They may see a cartoon character with a toy and think that the character is recommending a good product. As a result, they ask their parents to buy the item again and again. This can be a problem when the product is unhealthy food or an expensive toy. For example, many parents say that their children ask for sugary cereal after seeing a television advertisement.",
        "However, not all advertising to children is harmful. A poster for a library, a sports club or an educational website can give families useful information. A complete ban would also be difficult to enforce, because advertisements now appear in games, videos and social media. A better solution is to restrict advertisements for unhealthy food and to require clear labels that tell children when content is paid advertising. Parents can also talk to their children about how advertisements work, because this helps children recognise selling techniques.",
        "In conclusion, I do not support a complete ban on advertising to children. Governments should focus on the products that cause real harm and on clear rules for online platforms. In this way, children can be protected without losing useful information about books, sport and education. This approach is fairer and easier to enforce than a total ban."
      ], "267 words");

    const s3 = sample(3, "The end of print",
      "Some people believe that in the future nobody will buy printed newspapers or books because everything will be available to read online for free. To what extent do you agree or disagree?",
      [
        "Some people believe that printed newspapers and books will disappear because all reading material will be available online for free. I agree that digital reading will become more common, but I do not believe that print will disappear completely.",
        "Digital reading has clear advantages. News appears online within minutes, and a single tablet can hold thousands of books without using shelf space. Students can search for information quickly, and people who live far from bookshops can buy or borrow books online. Many newspapers now have websites and apps because readers want news on their phones. For example, a student can read a whole library of books on one device and find a useful page in seconds. Online subscriptions also give readers access to many newspapers for one monthly payment.",
        "However, printed books and newspapers still have value. Many readers find it easier to focus on paper because there are no notifications or pop-up messages. Printed books do not need electricity, and they can be borrowed, shared or sold. Local newspapers also have older readers who prefer to hold a paper copy. In addition, free online news is not always reliable, and serious journalism usually needs income from subscriptions or advertising.",
        "In conclusion, digital reading will continue to grow, but printed newspapers and books will remain part of daily life. They may become less common, but many people will still pay for them because of their convenience and quality. Print is likely to serve a smaller but loyal group of readers rather than disappear. Print may not vanish completely, but it will become a smaller part of the market."
      ], "268 words");

    const s4 = sample(4, "Free university education",
      "Some people believe that university education should be free for all students, regardless of their family's income. To what extent do you agree or disagree?",
      [
        "Some people argue that university education should be free for every student, regardless of family income. I agree that no student should be stopped by cost, but I believe public money should be directed to students who need the most help.",
        "The strongest reason for free or cheap university is fairness. Young people from poor families often decide not to apply because they are afraid of debt. Students whose parents can help them do not have the same worry. This means that university may reflect family income rather than ability. For example, countries with low fees often have more students from low-income families, and those graduates can take useful jobs without heavy debt. This can give them a fair start in adult life.",
        "However, free university for all students gives public money to many families who would send their children to university anyway. That money could be used for living costs, student housing, or more places for poorer students. Living costs are often a bigger problem than tuition fees, because rent and food must be paid every month. Free tuition for everyone can therefore help wealthy families more than it helps the students who need support. For example, a wealthy family may receive the same free tuition as a family that struggles to pay rent.",
        "In conclusion, university should be affordable for everyone, but free tuition for all is not the best use of public money. Governments should charge little or nothing for poorer students and give them help with living costs. This keeps university open to people from all backgrounds while using public money fairly."
      ], "266 words");

    const s5 = sample(5, "Free museums",
      "Some people think that museums and art galleries should be free to enter. To what extent do you agree or disagree?",
      [
        "Museums and art galleries often receive public money, and many people believe that entry should be free for everyone. I agree that permanent collections should be free, although I think it is reasonable to charge for special exhibitions.",
        "Free entry gives more people the chance to visit. A ticket price of ten or fifteen pounds can stop a family from going, especially if they have several children. Museums are also good places for children to learn outside school. If entry is free, parents can take them often, and schools can arrange trips more easily. For example, national museums in Britain have offered free entry for many years, and visits by families and school groups have increased. Free entry also helps tourists who want to understand the country they are visiting.",
        "However, museums still need money to look after their collections and pay their staff. Large museums may receive enough public support, but small independent museums often cannot afford to be free. Temporary exhibitions are also expensive to organise because they involve borrowing objects from other countries. Charging a small fee for these exhibitions is therefore fair, as long as the main collection remains free. Museums can also raise money through cafes, shops and donations from visitors.",
        "In conclusion, I support free entry to permanent collections because culture should be open to everyone. At the same time, museums should be allowed to charge for special exhibitions and accept donations. This balance keeps museums accessible while giving them enough income to protect their collections. This solution allows museums to remain open to everyone while staying financially healthy."
      ], "265 words");


    const n0 = sample(7, "Raising the driving age",
      "Some people think that the best way to improve road safety is to increase the minimum legal age for driving cars and motorbikes. To what extent do you agree or disagree?",
      [
        "Some people believe that the best way to improve road safety is to raise the minimum legal age for driving cars and motorbikes. I partly agree with this idea, but I do not think that age alone is the answer.",
        "There is a good reason to raise the age. Young drivers are more likely to have accidents because they have little experience and often take more risks. They may drive too fast, use a phone, or travel with friends at night. Raising the age from seventeen to twenty-one would keep some of these inexperienced drivers off the road for a few years. For example, countries with a higher driving age usually report fewer accidents involving very young drivers. Young beginners also often overestimate their own ability to control a car.",
        "However, age is not the only factor. A careful twenty-year-old who has practised with a parent for many months may be safer than an older driver who has never driven in a city. What matters most is the quality of training. New drivers need more lessons, a harder test and restrictions at night during their first year. If a young person has completed a long supervised learning period, waiting until twenty-one will not teach them anything new. A good training system is more useful than a simple age limit.",
        "In conclusion, raising the driving age can improve safety to some extent, but it should not be the only measure. Governments should improve training, make the driving test more demanding and place limits on new drivers. These steps address the real cause of young drivers' accidents, which is lack of experience."
      ], "270 words");

    return page("Opinion essay",
      "A ‘to what extent do you agree or disagree’ question needs one position, held from the introduction to the conclusion. A partly-agree answer is fine, provided the essay says clearly which side it finally takes.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>One position, stated in the introduction</strong> and repeated in the conclusion without new ideas.",
        "<strong>Accept the other side before you argue</strong>, so the essay looks balanced rather than one-sided.",
        "<strong>Explain how it works</strong> — travel time, advertising to children, subscription income — instead of repeating the claim."
      ]);
  }

  /* ---------------- Discuss both views ---------------- */

  function discussBothViews(){

    const e0 = sample(1, "Growth or the environment",
      "Some people think governments should focus on economic growth, while others believe protecting the environment is more important. Discuss both views and give your own opinion.",
      [
        "Some people believe that governments should put economic growth first, while others argue that protecting the environment is more important. In my view, both goals are necessary, but the environment should be protected as part of any plan for growth.",
        "Supporters of economic growth argue that it creates jobs and pays for public services. Businesses pay taxes, and those taxes fund hospitals, schools and roads. In poorer countries, growth is especially important because many families do not have enough food or clean water. For example, a new factory can give work to hundreds of people and raise their income, which improves their standard of living. From this point of view, governments should not slow down growth with too many environmental rules.",
        "On the other hand, protecting the environment is also important because people cannot live well in polluted areas. Dirty air and water cause illness, and floods or droughts destroy homes and farms. Some damage cannot be repaired later, such as the loss of forests or animal species. For example, a city that pollutes its river must spend large amounts of money to clean its drinking water. Therefore, protecting nature is not separate from economic growth; it is necessary for long-term development. In my view, this is why environmental protection should be part of every economic plan.",
        "In conclusion, economic growth and environmental protection should not be seen as opposites. Governments should encourage growth in ways that do not harm the environment, such as using cleaner energy and supporting new green industries. This approach can create jobs while keeping the water, air and land safe for future generations."
      ], "268 words");

    const s1 = sample(1, "Vocational or humanities degrees",
      "Some people believe that universities should only offer courses that lead directly to employment. Others argue that subjects such as history, philosophy and literature are equally valuable. Discuss both views and give your own opinion.",
      [
        "Some people believe that universities should offer only courses that lead to employment, while others argue that subjects such as history, philosophy and literature are equally valuable. In my view, both vocational and humanities subjects are important, and universities should continue to teach both.",
        "Supporters of vocational courses point to practical benefits. Degrees in nursing, engineering and accounting prepare students for specific jobs, and graduates can start work soon after they finish university. These jobs are useful to society, and in many countries there are shortages of trained workers. For example, hospitals need more nurses, and building companies need engineers. Because a university education is expensive, some people think public money should go only to subjects that clearly help the economy.",
        "However, humanities courses also teach skills that employers value. Students of history, philosophy and literature learn to read carefully, think about evidence and write clearly. These skills are useful in law, journalism, teaching and government. In addition, the job market changes quickly, and people who can learn new subjects are more likely to change careers successfully. A purely vocational course may become outdated when technology changes, while a broader education helps people adapt. In my opinion, a society needs both.",
        "In conclusion, universities should not choose between job training and broad education. They should offer strong vocational courses and protect subjects such as history and literature. Employers need practical skills, but they also need people who can think and communicate. Public funding should support both, because a good education prepares students for work and for life."
      ], "257 words");

    const s2 = sample(2, "Compulsory community service",
      "Some people think that unpaid community service should be a compulsory part of high school programmes. Others believe that students should concentrate on academic subjects. Discuss both views and give your own opinion.",
      [
        "Some people think that unpaid community service should be a required part of high school, while others believe that students should spend their time on academic subjects. I believe a short and well-organised programme benefits both students and their communities.",
        "Community service teaches students useful skills that they cannot always learn in class. When they work in a care home, a food bank or a local park, they learn teamwork, punctuality and communication. They also meet people from different backgrounds and understand how their town works. For example, a student who helps at a charity shop may become more confident and more willing to help others in the future. These qualities are valued by employers and universities.",
        "However, critics argue that the final years of school are already busy. Students must prepare for important examinations, and every extra hour takes time away from study. Some students also work part-time to support their families, so required volunteering could be an unfair burden. In addition, forced service may not be genuine, and some students may simply sign a form without doing meaningful work. Therefore, any programme must be small and flexible. Schools should also listen to students when choosing the type of service.",
        "In conclusion, community service should be part of high school, but it should not place a heavy burden on students. A requirement of about twenty hours over two years, with supervision and credit towards a final grade, would give students useful experience without harming their exam results. A modest programme can build responsibility and still leave enough time for academic study."
      ], "262 words");

    const s3 = sample(3, "Sports facilities and public health",
      "Some people think that the best way to improve public health is to increase the number of sports facilities. Others believe this has little effect and that other measures are needed. Discuss both views and give your own opinion.",
      [
        "Some people believe that building more sports facilities is the best way to improve public health, while others argue that this has little effect and other measures are needed. In my view, sports centres are useful, but they cannot solve the problem alone.",
        "There is a clear reason to provide sports facilities. People are more likely to exercise if there is a cheap and safe place nearby. A free gym, a swimming pool or a lit running track can encourage local residents to become more active. For example, a free outdoor gym in a poor neighbourhood may attract people who cannot pay for a private club. It also gives people a place to meet and spend time together.",
        "However, building a facility does not automatically change habits. Many people are too busy to exercise, and a new sports centre may not help a parent who works late or cares for children. Diet is also an important part of health, and cheap fast food and sugary drinks can cause more harm than lack of exercise. For example, taxing sugary drinks, limiting advertising to children and making streets safe for walking can improve health without building a single sports centre. In my opinion, these measures are equally important.",
        "In conclusion, sports facilities should be part of a public health plan, but they are not enough by themselves. Governments should also help people eat better and walk or cycle more. A combination of cheap exercise spaces, clear food rules and safer streets is more likely to improve health than new sports centres alone."
      ], "260 words");

    const s4 = sample(4, "When to start school",
      "Some people believe that children should start formal education as early as possible, while others think they should begin later. Discuss both views and give your own opinion.",
      [
        "Some people believe that children should start formal education as early as possible, while others think that they should begin later. In my view, a later start to formal schooling is better for young children, as long as they can attend good preschool care.",
        "Supporters of an early start say that it helps children develop good habits early. A school routine teaches children to sit still, follow instructions and work with others. In addition, many parents work, so an early school place solves a childcare problem. Children from poorer families may also learn letters and numbers earlier, which can help them catch up with others. For example, a child who starts school at four may already know the alphabet and simple numbers by the time formal lessons begin.",
        "However, there are risks in starting too early. Young children learn best through play, and formal lessons can be difficult for them because their attention span is short. Play teaches them to share, solve problems and be patient, which are important skills for school and life. Countries such as Finland begin formal school at seven, and their students often do well. In my opinion, the real need is not early formal lessons but high-quality preschool care, where children can learn through play and social contact.",
        "In conclusion, children should not be pushed into formal education too early. A later start with a strong preschool system gives them a better balance between learning and play. Early care can support working parents and prepare children for school without asking them to sit at a desk before they are ready."
      ], "265 words");

    const s5 = sample(5, "Roads or public transport",
      "Some people think governments should spend more money on public transport, while others believe that building new roads is the priority. Discuss both views and give your own opinion.",
      [
        "Some people think that governments should spend more money on public transport, while others believe that building new roads is the priority. In my view, public transport should receive the larger share of spending, although roads still need to be maintained.",
        "The case for roads is strongest outside city centres. Many people live in villages where there is no bus or train, and they need a car to reach work, school or a hospital. Delivery companies also depend on roads to move food and other goods. For example, a new bypass can remove heavy traffic from a small town and make journeys safer. In these areas, spending money on roads is reasonable.",
        "However, new roads rarely solve city congestion for long. When a road becomes faster, more people choose to drive, and traffic returns to its old level after a few years. Public transport can carry many more people in the same amount of space, and it also reduces pollution. For example, a bus lane can move more passengers than several car lanes, especially during rush hour. Trains and buses also help older people, students and people who cannot afford a car. In my opinion, this makes public transport the better long-term investment. It also makes cities more pleasant for people who walk or cycle.",
        "In conclusion, governments should keep existing roads in good condition, but they should not rely on new roads to solve congestion. More money should go to frequent buses, trains, cycle paths and park-and-ride schemes. Roads will always be needed, but public transport offers a better solution for crowded cities."
      ], "264 words");


    const n0 = sample(7, "Choosing what to study",
      "Some people think that all university students should study whatever they like. Others believe that they should only be allowed to study subjects that will be useful in the future, such as science and technology. Discuss both views and give your own opinion.",
      [
        "Some people think that university students should be allowed to study whatever they like, while others believe that they should study only useful subjects such as science and technology. In my view, students should have freedom to choose, but their choices should be supported by information about future jobs.",
        "Supporters of free choice argue that students learn better when they study a subject they enjoy. A student who loves history or art is more likely to work hard than someone who chose a subject only to please parents. In addition, subjects such as history, literature and philosophy teach students to read carefully, write clearly and think for themselves. These skills are useful in many jobs, including law, teaching and journalism. For example, many successful managers studied subjects that were not directly related to their current work.",
        "On the other hand, there is a practical argument for useful subjects. Universities are paid for by taxpayers, and governments need graduates in fields where there are staff shortages, such as nursing, engineering and computer science. If too many students choose courses with few job opportunities, they may struggle to find work and the country may lack trained workers. In my opinion, this is a planning problem rather than a reason to ban certain subjects. Students should be told honestly what jobs graduates find, and financial support should encourage subjects that are in demand.",
        "In conclusion, students should not be forced to study only one type of subject. Freedom of choice helps young people stay motivated, while useful subjects meet important social needs. Governments and universities should provide clear information about the job market and use funding to guide students, rather than taking away their choice."
      ], "282 words");

    return page("Discuss both views",
      "The instruction has three parts: view A, view B, and your own opinion. All three must appear, and your opinion should be visible before the conclusion rather than saved for the last line.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Both views are developed</strong> with a reason and an example, not merely mentioned in one sentence each.",
        "<strong>State your position early</strong>, then argue it in the second body paragraph.",
        "<strong>Answer the strongest objection</strong> to your own view; that is what separates a 7 from a 6."
      ]);
  }

  /* ---------------- Advantages and disadvantages ---------------- */

  function advantagesDisadvantages(){

    const e0 = sample(1, "Working from home",
      "More and more professionals now work from home instead of going to an office. What are the advantages and disadvantages of this trend?",
      [
        "More professionals now work from home instead of travelling to an office. This trend has clear advantages for workers and companies, but it also has disadvantages for employees and for society.",
        "The main advantage is that workers save time and money. People no longer need to spend hours on a bus or train, and they do not pay for parking or expensive meals in the city. This extra time can be used for sleep, exercise or family. For example, a parent who works from home can collect a child from school without asking for permission. Companies also benefit because they can rent smaller offices and hire skilled workers from other cities or countries.",
        "However, there are serious disadvantages as well. People who live alone may feel lonely and may go for days without a proper conversation. New employees also find it harder to learn from older staff when they are not in the same office. In addition, work can spread into home life, because a laptop on the kitchen table makes it easy to answer messages late at night. Some homes are also noisy or crowded, so not everyone has a suitable place to work.",
        "In conclusion, working from home saves time and money, but it can make workers feel isolated and make teamwork more difficult. For these reasons, a mixture of office days and home days is often better than working from home all the time. A hybrid arrangement gives employees flexibility while keeping the contact and support that people need. Companies should also make sure that managers keep in regular contact with their teams."
      ], "266 words");

    const s1 = sample(1, "Monitoring staff online",
      "Some employers monitor their employees' emails and internet use at work. Do the advantages of this practice outweigh the disadvantages?",
      [
        "Many employers check their employees' emails and internet use at work. In my view, this practice can be useful in some jobs, but its disadvantages usually outweigh its advantages.",
        "The strongest argument for monitoring is security. Banks, hospitals and government offices keep private information about customers and patients. If an employee sends a careless email or clicks on a dangerous link, thousands of people may be affected. In these workplaces, checking for unusual activity is reasonable, in the same way that a shop uses cameras to prevent theft. Monitoring can also protect workers, because a clear record of messages can show that an employee did nothing wrong when there is a complaint.",
        "However, the disadvantages are serious. When workers know that every message is watched, they become careful and less willing to ask questions. This can slow down training and reduce creativity, especially in jobs that depend on trust and judgement. Staff may also feel that their employer does not respect them, which lowers morale and increases the number of people who leave. Replacing experienced workers is expensive, so monitoring can cost a company more than it saves. In addition, watching everyone all the time is unnecessary when only a few jobs involve real risks.",
        "In conclusion, I believe the disadvantages of online monitoring outweigh the advantages in most workplaces. Employers should limit checks to specific risks and explain the rules clearly to staff. Monitoring should be open and limited, not a way to watch every employee all day. Clear policies can protect a company without destroying trust. Employees should know exactly what is checked and why."
      ], "267 words");

    const s2 = sample(2, "Living alone",
      "In many cities, more people are choosing to live alone than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "In many cities, more people are choosing to live alone than in the past. This trend has some clear benefits for individuals, but it also creates problems for society.",
        "For the individual, living alone offers freedom and control. People can decide when to eat, sleep and invite friends without discussing everything with flatmates or family. It can also help people move for work or study, because they do not need to find a partner or a group of friends to share a home. For example, a young graduate who moves to a new city may prefer a small flat to living with strangers. Older people who are still healthy can also stay in their own home and keep their independence.",
        "However, the disadvantages are also serious. One person uses almost as much heating and space as two people, so the cost per person is higher. Rents and bills must be paid by a single income, which pushes many young workers into debt. Loneliness is perhaps the biggest problem, because people who live alone may have less contact with friends and family. For example, some older people may go for a week without speaking to anyone, and this can harm both their mental and physical health.",
        "In conclusion, living alone can give people freedom and independence, but it can also lead to high costs and loneliness. I believe the advantages outweigh the disadvantages when housing is affordable and when local services help people meet others. Governments should invest in community centres and affordable homes so that living alone remains a positive choice rather than a lonely necessity."
      ], "266 words");

    const s3 = sample(3, "Cheap air travel",
      "These days it is much easier for many people to travel to different countries for tourism than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "International tourism has grown quickly because flights are cheaper and more frequent than in the past. I believe this trend has brought some benefits, but its disadvantages now outweigh its advantages.",
        "The benefits are easy to see. Families who live in different countries can visit each other more often, and holidays that were once only for rich people are now possible for ordinary workers. Tourism also creates jobs in hotels, restaurants and transport. For example, in many small towns, local people earn money by showing visitors their culture and selling food or crafts. Travel can also help people understand other countries and become more open-minded.",
        "However, the costs have become too great to ignore. Air travel produces a large amount of pollution, and one long flight can create more emissions than a person's travel by bus in a whole year. Many popular places now receive too many tourists, so historic streets are crowded and local services struggle to cope. Local residents may also be forced out of their neighbourhoods because rents rise when flats are used for short holidays. Much of the money is taken by large hotel chains and airlines, so local communities do not always benefit.",
        "In conclusion, cheap air travel has made tourism available to more people, but it causes serious environmental and social problems. I therefore believe the disadvantages outweigh the advantages in its present form. Governments should make flights pay for their environmental cost and limit visitor numbers in fragile places. Travel should remain possible, but it should not be so cheap that its costs are ignored."
      ], "262 words");

    const s4 = sample(4, "Shopping online",
      "More and more people now do their shopping online rather than in shops. Do the advantages of this trend outweigh the disadvantages?",
      [
        "More people now buy everyday items online rather than in shops. In my view, online shopping brings more advantages than disadvantages for most people, although it has a serious effect on town centres.",
        "The main advantages are choice and convenience. A person in a small town can compare prices from many sellers in a few minutes and read reviews before buying. This is especially helpful for people who are disabled, elderly or do not have a car. Online shops also let small businesses sell to customers far away, and prices are often lower because warehouse costs are smaller than high-street rents. For example, a student can buy books and clothes late at night without travelling to a shopping centre.",
        "However, the disadvantages are real. Every parcel comes with packaging, and many returned items travel long distances, which creates waste and pollution. Town centres lose customers when local shops close, and empty shops make a place look less safe and less attractive. Jobs move from shop floors to warehouses, where pay and conditions may be worse. Online shopping can also encourage people to spend more than they planned, because paying takes only one click. In addition, some shoppers worry about card details being stolen.",
        "In conclusion, online shopping is more convenient and often cheaper for the customer, so its advantages are greater for most people. However, town centres cannot compete without support. Governments and councils should encourage click-and-collect services, reduce packaging and help small local shops sell online. In this way, people can enjoy the benefits of the internet without losing their high streets."
      ], "263 words");

    const s5 = sample(5, "A year off before university",
      "In some countries, young people take a year off between finishing school and starting university. Do the advantages of taking a gap year outweigh the disadvantages?",
      [
        "In some countries, young people take a gap year between finishing school and starting university. I believe the advantages outweigh the disadvantages, as long as the year is planned carefully.",
        "The strongest benefit is maturity. At eighteen, many students are not sure what they want to study, and a year spent working, travelling or volunteering can help them choose a suitable course. For example, a student who works in a hospital or a school may discover that they want to become a nurse or a teacher. They also learn how to manage money and time, and they are more likely to finish their degree because they know why they are studying.",
        "However, there are disadvantages. Some students lose the habit of studying after a year without lessons, and a few decide never to go to university. Travel and volunteering can also be expensive, so the gap year may be easiest for students from wealthy families. For example, a young person who must work to support their family cannot afford to travel abroad. There are also safety risks for young people travelling alone in unfamiliar countries.",
        "In conclusion, a gap year can help young people become more mature and make better choices about university. The disadvantages mainly affect students who have no plan or no money. A structured year, with a job, a course or a volunteering placement, gives useful experience and reduces the risks. On balance, the benefits outweigh the disadvantages when the year is well organised. Universities can also help by allowing students to delay their place for one year."
      ], "261 words");


    const n0 = sample(7, "Working for yourself",
      "More and more people are choosing to be self-employed rather than work for a company. What are the advantages and disadvantages of being self-employed?",
      [
        "More people now choose to be self-employed instead of working for a company. Self-employment offers freedom, but it also brings financial risk and less security.",
        "The clearest advantage is control. Self-employed people can decide which clients to accept, when to work and how much to charge. They also keep the profit when a job goes well instead of receiving only a salary. This flexibility is especially useful for parents, carers and people who live far from large employers. For example, a self-employed designer can work from home and arrange meetings around family needs. Many people also enjoy building their own business and making their own decisions.",
        "The disadvantages are mostly financial and social. Income can be irregular, so a good month may be followed by a quiet one. Self-employed workers do not receive paid holidays or sick pay, and they must pay for their own pension and insurance. If they become ill, they lose money immediately. Working alone can also be lonely, and there may be nobody to ask for advice. In addition, they must do their own paperwork, advertising and customer service, which takes time away from the actual work.",
        "In conclusion, self-employment gives people freedom and control, but it takes away the security of a regular salary. It suits people who have savings, reliable clients and the ability to manage uncertainty. Governments can help by making tax and pension rules simpler and easier to understand. In this way, more people can enjoy the benefits of self-employment without facing unnecessary risks. Better support and advice would make self-employment a safer choice for more people."
      ], "265 words");

    return page("Advantages and disadvantages",
      "Read the instruction carefully. ‘Do the advantages outweigh the disadvantages?’ asks for a judgement, while ‘discuss the advantages and disadvantages’ only asks for balance. Either way, the essay must cover both sides.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>A verdict in the introduction</strong>, not left for the reader to infer.",
        "<strong>Both sides treated seriously</strong>, with two or three developed points rather than a token mention.",
        "<strong>A conclusion with a condition</strong> — the benefits hold in certain situations — which is more credible than a slogan."
      ]);
  }

  /* ---------------- Problem and solution ---------------- */

  function problemSolution(){

    const e0 = sample(1, "Cities growing too fast",
      "Many cities are growing quickly as people move there from rural areas. What problems does this cause, and what can be done to deal with them?",
      [
        "Many cities are growing quickly as people move there from rural areas. This movement can improve people's lives, but when cities grow faster than their plans, it creates housing, transport and pollution problems.",
        "The first problem is housing. When the population grows faster than the number of homes, rents rise and poor families may have to share one room or live in informal settlements. These areas often lack clean water, drains and legal protection. The second problem is transport. More people mean more cars, buses and delivery vans, so roads become crowded and journeys take much longer. This also causes air pollution and makes life difficult for people who live near busy roads. Finally, schools and hospitals cannot keep up with the new population, so class sizes grow and patients wait longer for treatment.",
        "There are several possible solutions. Governments should build more affordable housing and require developers to include low-cost homes in new projects. They should also invest in public transport, such as metro lines and bus lanes, so that people do not need to use cars for every journey. In addition, cities should upgrade water and waste services in poor neighbourhoods instead of forcing people to move away.",
        "In conclusion, rapid urban growth causes expensive housing, traffic congestion, pollution and pressure on public services. However, these problems can be reduced with good planning. Affordable homes, reliable public transport and investment in smaller towns would allow cities to grow at a manageable speed and give newcomers a decent place to live. Planning must happen before the population grows, not after the problems appear."
      ], "264 words");

    const s1 = sample(1, "Household waste",
      "In many cities, the amount of waste produced by households is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "In many cities, the amount of household waste is increasing faster than the systems that collect and process it. The main causes are the way products are made and the way people shop, but there are practical ways to reduce the problem.",
        "One cause is packaging. Supermarkets sell much of their food in plastic, and online deliveries often arrive in several layers of paper and plastic. Because throwing rubbish away is easy and seems free, shoppers have little reason to avoid it. Another cause is the low price of new goods. Clothes, phones and small appliances are often cheaper to replace than to repair, partly because products are sealed and spare parts are expensive. For example, a broken kettle or a torn jacket is often thrown out instead of being fixed. Rising incomes and smaller households also mean more separate purchases, and each one comes with its own packaging.",
        "The most effective solutions make waste prevention easier and cheaper. Governments can require manufacturers to pay for the packaging they produce, which encourages them to use less. Small deposit schemes for bottles and charges for plastic bags have also worked well in several countries. For example, in Norway, people return bottles to shops and receive a small refund. Cities can also provide weekly recycling collections, open repair centres and give clear information about how to separate waste. Schools and offices can set targets for reducing what they throw away.",
        "In conclusion, household waste is growing because of too much packaging, cheap products that are thrown away and the fact that throwing things away is easy and free. A combination of producer responsibility, small charges, better recycling and repair services can greatly reduce the amount of rubbish. These measures work best together and make both companies and households responsible for the waste they create."
      ], "302 words");

    const s2 = sample(2, "Traffic congestion",
      "Traffic congestion is becoming a serious problem in many large cities. What are the causes of this problem and what solutions can you suggest?",
      [
        "Traffic congestion is a serious problem in many large cities. It is caused mainly by the growth in car use and by poor planning, but governments can reduce it with a combination of pricing and public transport.",
        "The first cause is the increasing number of cars. As incomes rise, more families can afford a car, and the road network has not grown at the same speed. The second cause is the layout of modern cities. Many people live far from their workplaces, so walking or cycling is not practical. Cheap or free parking at offices and shopping centres also makes driving appear cheaper than it is. In addition, delivery vans and taxis often stop illegally at the side of busy roads, which blocks traffic. For example, in many cities a short journey during rush hour can take twice as long as it should.",
        "The most direct solution is to charge drivers for using busy roads at busy times. London and Stockholm have reduced traffic with congestion charges, and the money can be spent on public transport. This works only if there is a good alternative, so governments must provide frequent buses, metro lines and safe cycle paths. Planning rules should also encourage new homes near transport links rather than far outside the city. Finally, delivery companies can be asked to unload goods outside rush hour.",
        "In conclusion, traffic congestion is mainly the result of car growth, poor city planning and free road use. Charging for busy roads, investing in public transport and planning homes near services can reduce the problem. No single measure will remove congestion completely, but a combination of policies can keep cities moving and make daily journeys less stressful."
      ], "282 words");

    const s3 = sample(3, "Young people leaving rural areas",
      "In many countries, young people are leaving rural areas to live in cities. What problems does this cause and what solutions can you suggest?",
      [
        "In many countries, young people are leaving rural areas to live in cities. This movement creates problems for villages and also puts pressure on cities, but governments can take steps to make rural life more practical.",
        "The problems are easiest to see in the countryside. When young adults leave, schools and clinics close because there are too few pupils and patients. The remaining residents, many of whom are elderly, must travel long distances for basic services. Farms also struggle to find workers, and local shops lose customers. In the cities, the newcomers need housing and transport, so rents rise and public services become crowded. For example, in some countries villages have become much older, while the capital has struggled to build enough affordable homes.",
        "Solutions should focus on jobs and services rather than on forcing people to stay. Reliable internet is one of the most important measures, because it allows people to work from home or run small businesses. Governments can offer grants and cheap loans to young farmers and shop owners, and improve bus and rail links to regional towns. Some places in Italy and Spain have offered cheap houses to young families willing to move there. In addition, public offices and services can be moved to smaller towns so that local jobs are created.",
        "In conclusion, the movement of young people from the countryside causes closed services, labour shortages and overcrowded cities. However, rural areas can remain active if they have good internet, jobs and transport. The aim should not be to stop migration completely, but to give young people a real choice to stay or return."
      ], "269 words");

    const s4 = sample(4, "Childhood obesity",
      "In many countries, the number of children who are overweight is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "In many countries, more and more children are becoming overweight. The causes are mainly the food children eat and the lack of daily exercise, and both can be influenced by government policy.",
        "One cause is the food available to children. Sugary drinks, sweets and packaged snacks are cheap, heavily advertised and sold in shops near schools. Parents who are busy may choose these foods because they are quick and easy. Another cause is the loss of everyday movement. Fewer children walk to school, and many streets are too dangerous for playing outside. Screen time has also replaced outdoor games, so children spend more hours sitting down. For example, a child who watches videos for three hours after school may have no time left to play football or ride a bike.",
        "Several measures can help. Governments can tax sugary drinks and limit advertising of unhealthy food during children's programmes. Schools should provide healthy meals and stop selling snacks on their premises. Planning rules can keep fast-food shops away from schools, and councils can build safe cycle routes and open playing fields after hours. Cooking lessons are also useful because they teach children how to prepare simple meals. Finally, doctors can check children's weight during routine visits and give advice early.",
        "In conclusion, childhood obesity is caused mainly by cheap unhealthy food and a lack of daily exercise. These problems cannot be solved by blaming parents alone. Governments, schools and food companies must work together to make healthy food easier to choose and to give children safe places to be active."
      ], "259 words");

    const s5 = sample(5, "Loneliness among older people",
      "In many countries, older people are increasingly lonely. What problems does this cause, and what solutions can you suggest?",
      [
        "In many countries, older people are increasingly lonely. This is not only a private sadness, because it affects health and costs the public health system money, but simple measures can reduce it.",
        "The problems start with physical and mental health. Older people who see almost no one are more likely to become depressed, stop eating properly and delay asking for help when they are ill. Research links loneliness to a higher risk of heart disease and memory problems, as well as more visits to hospital. The cost of treating these illnesses is much higher than the cost of preventing them. There is also a social loss, because older people have time, skills and local knowledge that communities need. For example, an older neighbour may be the only person who knows the history of the street, but lonely people often have no one to talk to.",
        "Several solutions are known to work. Free or cheap transport helps older people without cars reach shops, clinics and friends, and community minibuses are especially useful in rural areas. Befriending schemes, where a volunteer visits or calls once a week, are inexpensive and reduce loneliness. Day centres, lunch clubs and exercise classes give people a reason to leave the house. In addition, short courses in using a phone or tablet can help older people stay in contact with family who live far away.",
        "In conclusion, loneliness harms older people's health and creates unnecessary costs for hospitals. However, the solutions are simple and not very expensive. Governments and local councils should invest in transport, social centres and visiting schemes. Treating loneliness as a public health issue would improve many lives and reduce pressure on health services."
      ], "280 words");


    const n0 = sample(7, "Plastic shopping bags",
      "In many countries, plastic shopping bags are a major source of rubbish. Why is this the case, and what can be done to reduce the problem?",
      [
        "Plastic shopping bags are a major source of rubbish in many countries because they are cheap, convenient and difficult to get rid of. Understanding why they are so common helps to explain how the problem can be reduced.",
        "The main reason is cost. Shops pay very little for each bag, so they give them away with almost every purchase. Because the bag appears free, customers take more than they need and rarely bring their own. Convenience is the second reason: shops hand bags over at the till, and shoppers do not need to plan ahead. Plastic bags are also light, so they blow out of bins and into rivers and the sea. Finally, plastic does not break down quickly. A bag buried in a landfill can last for many years, and one that reaches the ocean breaks into small pieces that fish and birds may eat. For example, after a windy day, parks and rivers are often covered with bags that were simply blown away.",
        "Several measures are known to work. A small charge is the simplest solution, because it makes the cost visible and encourages shoppers to reuse bags. In Ireland, a small levy reduced bag use by more than ninety per cent within a few months. Governments can also ban very thin single-use bags and require shops to sell cheap cloth or paper alternatives. For example, shops can offer a strong reusable bag near the till so that customers have a practical choice.",
        "In conclusion, plastic bags cause serious litter because they are cheap, given away freely and take centuries to break down. A small charge, a ban on the thinnest bags and affordable reusable alternatives can reduce the problem. These measures work best together and are more effective than blaming shoppers alone."
      ], "295 words");

    return page("Problem and solution",
      "This question type asks for causes and measures, or problems and solutions. Keep the two halves matched: every problem named in the first body paragraph should have an answer in the second.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Pair every cause with a measure</strong> — packaging with producer responsibility, car use with road pricing.",
        "<strong>Name who acts</strong>: governments, manufacturers, employers or households.",
        "<strong>Explain how it works</strong>, not only the label: why free disposal gives people no reason to reduce waste."
      ]);
  }

  /* ---------------- Two-part question ---------------- */

  function twoPartQuestion(){

    const e0 = sample(1, "Technology at work",
      "Digital technology has changed the way people work. In what ways has it affected workplaces? What further developments do you expect in the future?",
      [
        "Digital technology has changed almost every workplace. It has made work faster and created new types of jobs, and future changes are likely to involve computers making more routine decisions.",
        "The first major effect is faster communication. Emails, video calls and shared documents allow workers in different cities to cooperate without travelling. A contract that once took days to send and sign can now be completed in minutes. The second effect is automation. Machines now handle repetitive tasks such as processing forms, assembling parts and answering simple customer questions. At the same time, new jobs have appeared, including data analysts, app developers and social media managers. For example, a team can now hold a meeting with colleagues in three countries without anyone taking a flight.",
        "Looking ahead, artificial intelligence is likely to take over more office tasks. It may write the first draft of a report, summarise a long document or answer routine emails. This does not mean that all these jobs will disappear, but the work will change. Employees will spend more time checking information, explaining decisions and dealing with customers. Remote and hybrid work will also become smoother as online tools improve. However, workers will need regular training to use the new systems well.",
        "In conclusion, digital technology has already made workplaces faster and created new roles. In the future, it will probably move human work towards judgement and communication rather than simple routine tasks. Companies that train their staff continuously will manage these changes best, while workers who are willing to learn new skills will have more opportunities."
      ], "261 words");

    const s1 = sample(1, "Social media as a news source",
      "Many people now use social media as their main source of news. Why is this happening? Is it a positive or negative development?",
      [
        "Many people now get most of their news from social media instead of newspapers or television. This is happening because social platforms are free and convenient, and I believe it has more negative than positive effects.",
        "The main reason is easy access. News appears in a feed that people already check many times a day, so they do not need to search for it. Social platforms also use short videos and strong headlines to hold attention. Their recommendation systems often show content that matches a user's existing opinions. In addition, most social news costs nothing, unlike a newspaper subscription. For example, many teenagers have never opened a newspaper app, but they see news clips while scrolling through their phones.",
        "The results are mixed, but the harm is greater. Social media rewards speed rather than accuracy, so false stories can spread before they are checked. Users often see only one side of an argument, and serious journalism loses advertising income when readers move to free platforms. There is a positive side, because ordinary people can share events that traditional media ignore, such as local accidents or unfair treatment. However, corrections usually reach only a small number of the people who saw the original claim.",
        "In conclusion, social media has become a main news source because it is fast, free and always available. I believe this development is mostly negative because it spreads unchecked information and weakens paid reporting. Users should follow reliable news organisations as well as social accounts, and governments should support media literacy in schools. Otherwise, shared facts will become harder to protect."
      ], "264 words");

    const s2 = sample(2, "Countries becoming more alike",
      "Countries are becoming more and more similar because people are able to buy the same products anywhere in the world. Why is this happening? Is it a positive or negative development?",
      [
        "A visitor to almost any large city now finds the same coffee chains, films and clothing brands. This similarity is driven by global companies and technology, and in my view it is a mainly negative development.",
        "The main cause is the way large companies operate. A brand that succeeds in one country can open shops abroad with the same products, packaging and advertising. Global supply chains make this cheaper than changing products for each local market. The internet and satellite television also spread the same music, films and social media trends within hours. Cheap travel allows people to compare what they see abroad, and English is widely used in business and entertainment. For example, teenagers in Seoul and São Paulo may listen to the same songs and wear the same trainers.",
        "The disadvantages are cultural and economic. When the same shops appear everywhere, local businesses such as independent bakeries, tailors and bookshops struggle to compete. With them, local habits and skills may disappear. A high street full of identical chains offers little that cannot be found at home, so travel becomes less interesting. Economic power also moves to a small number of large companies, which reduces the influence of local suppliers and workers. Some people argue that shared products create common references and make communication easier, but the exchange is unequal, because small cultures adopt global brands far more than the reverse.",
        "In conclusion, countries are becoming more similar because global companies and media spread the same products and ideas. I believe this is mostly negative because it weakens local culture and concentrates economic power. Governments should support small local businesses and protect regional languages and traditions, so that countries can still exchange ideas without losing what makes them different."
      ], "290 words");

    const s3 = sample(3, "Home ownership",
      "In some countries, owning a home is more important than renting one. Why is this the case? Is it a positive or negative situation?",
      [
        "In several countries, including the United Kingdom and Australia, buying a home is seen as a milestone of adulthood rather than one housing option among several. There are financial and cultural reasons for this, and I think it is positive for individuals but can be negative for society if it becomes the only goal.",
        "The reasons are partly financial. Renting offers little security where tenancy agreements are short and rents can rise quickly, so buying seems to be the only way to have a stable home. Property has also been a reliable investment for many years, and some families trust it more than pensions. Culture plays a role as well. Parents expect their children to buy, governments give tax benefits to owners, and politicians often speak as if renting were a failure. For example, many young people can buy only because their parents help with a deposit.",
        "For the individual, home ownership can be positive. A mortgage ends, while rent continues for life, and owners can decorate, keep pets and stay in a neighbourhood for many years. However, the effects on the whole economy can be negative. When buying is the only respected option, house prices rise beyond local wages, and young people delay starting families. Those who cannot buy are left in an insecure rental sector. Labour mobility also suffers, because a mortgage ties people to one city.",
        "In conclusion, owning a home is a reasonable personal goal, but it is a poor national target. Governments should make renting secure and affordable, and build more low-cost housing. In this way, buying becomes a real choice rather than the only route to a stable life."
      ], "275 words");

    const s4 = sample(4, "Moving to the cities",
      "More and more people around the world are moving from the countryside to cities. Why is this happening? Is it a positive or negative development?",
      [
        "The movement of people from villages to cities is one of the largest social changes of the past century. It is driven mainly by work and services, and I think it is negative in the way it is currently managed, though not in itself.",
        "The reasons for leaving the countryside are mostly economic. Farms need fewer workers because machines now do much of the work, and a small farm cannot support several children. Cities offer wages, and with them schools, hospitals and shops that a remote village may lack. Young people also move to study, meet others and escape the close attention of a small community. For example, a young woman from a village with few jobs may find that the city is the only place where she can earn her own income.",
        "The results are mixed. For the individual, migration is often positive, because a factory wage may be much higher than farm work, and children gain access to education their parents never had. Cities also create wealth and new ideas. However, the speed of arrival usually grows faster than planning. Newcomers end up in informal settlements without clean water or drains, traffic and air pollution become worse, and the countryside is left with older residents, closed schools and empty land.",
        "In conclusion, rapid migration to cities causes serious problems at present, but the fault lies with poor planning rather than with the people who move. Governments should invest in affordable housing, public transport and rural broadband. These measures would allow migration to be a choice rather than a necessity and would spread the benefits more evenly."
      ], "268 words");

    const s5 = sample(5, "Famous for being rich",
      "In many countries, people become famous simply because they are wealthy or because they appear on television. Why is this the case? Is it a positive or negative development?",
      [
        "A generation ago, fame usually followed success in sport, science or the arts. Today a person can become famous for being rich, for appearing on television or even for a scandal, and I believe this shift is mostly negative.",
        "The main reason is the way media make money. Television channels and social platforms earn income from viewers, and ordinary people are often cheaper to film than experts. Conflict and luxury attract more attention than careful explanation. Wealth itself seems to prove success, because audiences assume that a rich person must have done something special. Social media completes the circle, since being seen can be turned directly into income through advertising. For example, reality television made ordinary people famous simply for appearing on screen, and many now build careers from that attention.",
        "The consequences are mostly negative. When attention is valuable, bad behaviour can become as famous as real talent. Young people may conclude that wealth and display matter more than hard work, and that expert knowledge is boring. Public trust also suffers, because a celebrity's opinion on medicine or politics may be given the same weight as a specialist's. There is a positive side, since some newly famous people use their platform for charity or to expose unfair treatment, but this is not common.",
        "In conclusion, fame without achievement is largely a product of how modern media earn money, and it is a negative development. It rewards being seen rather than what people contribute and teaches young people the wrong lesson about success. Media companies and audiences should give more attention to people who make a real contribution through work, skill or public service."
      ], "274 words");


    const n0 = sample(7, "Living longer",
      "In many countries, people are now living longer than ever before. Why is this happening? Is it a positive or negative development?",
      [
        "Average life expectancy has risen by about twenty years in developed countries since 1950, and the increase is now visible across much of Asia and Latin America too. The reasons are mostly ordinary improvements in daily life, and I think this change is positive, provided that the extra years are healthy ones.",
        "The first cause is cleaner living conditions. Piped water, sewers and refrigeration ended the spread of diseases that once killed thousands of children each year, and vaccination removed many more. Medical care matters too, especially antibiotics and safer childbirth, but the largest gains came before modern hospitals were common. A second cause is higher income. Better food, warmer housing and less dangerous work help people stay healthy for longer. In addition, fewer people smoke than in 1970, which explains a large part of the gain for men.",
        "The benefits are clear. Many older people live to meet their grandchildren, and healthy retired people often work, volunteer or care for family members. Their skills and experience are valuable to society. For example, an experienced worker who stays in part-time employment can train younger staff while earning extra income.",
        "However, longer life also creates problems if the extra years are spent in poor health. Hospitals and family carers may face heavy costs, and some adult children, often daughters, give up work to care for elderly parents. Pension systems designed for a shorter life become expensive and may need reform. In conclusion, longer life is a positive development, but only if governments invest in prevention, healthcare and support for older people. The aim should be not just to add years to life, but to make those years healthy and useful."
      ], "279 words");

    return page("Two-part question",
      "A direct question with two parts needs two answers of roughly equal weight. The first body paragraph answers part one, the second answers part two, and the introduction makes clear that both will be covered.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Answer both questions explicitly</strong>, one per body paragraph, in the order they were asked.",
        "<strong>State the verdict early</strong> and keep it consistent to the end.",
        "<strong>Include one real opposing point</strong> so the judgement reads as reasoned rather than one-sided."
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
