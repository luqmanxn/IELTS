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
    "<strong>Body 1.</strong> The first reason or the view you partly accept: explain how it works, then give a clear example.",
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

    const e0 = sample(1, "Digital technology in classrooms",
      "Some people believe that digital technology in classrooms helps students learn better. To what extent do you agree or disagree?",
      [
        "Digital technology is now a normal part of many classrooms. I agree that it can help students learn better, but only if teachers use it for a clear purpose.",
        "The main benefit is that students can learn at their own level. In a class of 30, a teacher cannot give every student different work and check it all at once. With online practice, however, a weak student can repeat a lesson and try easier questions, while a strong student can move on to harder work. The computer can also mark answers at once, so students see their mistakes and correct them quickly. Because of this, the teacher has more time for the students who really need help, and fewer students are left behind.",
        "Technology also gives students more ways to understand a topic. A science video can show how a volcano works, an online map can make geography clearer, and students can find information for a project in a few minutes. This is useful because some ideas are hard to explain with words alone. However, the same technology can waste time. If students use phones or computers without a clear task, some will watch videos, play games or send messages instead of listening. This is a real problem, but it is a problem with how technology is used, not with technology itself. Good teachers therefore plan the task before students open a screen.",
        "In conclusion, I agree that digital technology can improve learning in the classroom. It helps students practise at their own level and understand difficult ideas, as long as teachers control how it is used."
      ], "267 words");

    const s1 = sample(1, "More public transport",
      "Some people believe that the best way to reduce traffic in cities is to increase public transport. To what extent do you agree or disagree?",
      [
        "Many cities have roads full of cars, especially in the morning and evening. I agree that increasing public transport is the best way to reduce this traffic, although the service must be good enough for drivers to choose it.",
        "Public transport can move many people while using much less road space. Fifty passengers on one bus take the space of only a few cars, while fifty people driving alone form a long queue and need fifty parking places at the end of their journeys. If enough drivers change to buses or trains, the roads become clearer for everyone, including people who still need to drive for work. There is also less air pollution because one full bus produces less smoke than dozens of separate cars. This is why better public transport can improve a whole city, not only the journey of each passenger.",
        "Simply putting more buses on the road, however, will not be enough. If a bus is often late, very crowded or expensive, people who own a car will keep driving. Routes also need to connect homes with schools, hospitals and workplaces, and services need to run early and late, not only at busy times. A nurse finishing work at midnight, for instance, cannot use a bus that stops running at nine o'clock. When the journey is quick, safe and cheaper than parking, changing from a car becomes an easy choice.",
        "Overall, more public transport is the strongest answer to city traffic. It works best when buses and trains are frequent, reliable and affordable enough to attract drivers away from their cars every day."
      ], "266 words");

    const s2 = sample(2, "Advertising to children",
      "Some people think that all advertising aimed at children should be banned. To what extent do you agree or disagree?",
      [
        "Children now see advertisements on television, in games and on social media every day. I disagree that all advertising aimed at children should be banned, although advertisements for unhealthy food and expensive products need strict limits.",
        "Young children need protection because they often do not understand that an advertisement is trying to sell something. If a friendly cartoon character eats a sugary cereal, a six-year-old may believe the food is healthy and ask for it every morning. Companies repeat the same message many times, so children remember the product and put pressure on their parents to buy it. This can lead to poor eating habits, and it can also cause arguments in families that cannot afford the toys or games being shown. For this reason, advertising to very young children is not the same as advertising to adults, who can judge a message more carefully.",
        "At the same time, not every advertisement for children is harmful. A poster for a Saturday football club, a library reading group or a science museum can help parents find useful activities. A complete ban would also be difficult to control because companies can hide advertising inside videos and games, where adults may not notice it. Clear rules on unhealthy food, and clear labels on paid content, would protect children without removing helpful information. Parents can also explain simple tricks, such as bright colours and free gifts, so children begin to question what they see.",
        "In my view, banning every advertisement aimed at children goes too far. Harmful advertising needs firm limits, but useful information for children and parents still has a place."
      ], "268 words");

    const s3 = sample(3, "Printed newspapers and books",
      "Some people believe that in the future nobody will buy printed newspapers or books because everything will be available to read online for free. To what extent do you agree or disagree?",
      [
        "News, stories and information are now easy to find on a phone, often without paying. I disagree that nobody will buy printed newspapers or books in the future, even though fewer people may buy them than in the past.",
        "Online reading is fast and convenient, but it will not all stay free. A newspaper has to pay reporters, photographers and editors, and good reporting takes time and money. If readers pay nothing and companies pay less for online advertising, the newspaper cannot keep the same quality. This is why many news websites now ask readers to pay each month for full access. Books are similar, because writers and publishers also need an income. Free material will always exist, but people who want reliable news or a new novel will often still pay for it, on paper or on a screen.",
        "Printed material also gives readers something different from a screen. A paper book has no messages, advertisements or low battery, so it is easier to concentrate for a long time. It can be lent to a friend, given as a present or kept on a shelf for many years. Many parents still buy picture books for small children because they enjoy turning the pages together at bedtime. Older readers may also prefer a Sunday newspaper with breakfast to reading small text on a phone. These habits are strong enough to keep a market for print.",
        "To sum up, printed newspapers and books will become less common, but they will not disappear. Readers will continue to pay for quality and for the different experience that paper gives."
      ], "266 words");

    const s4 = sample(4, "Free university education",
      "Some people believe that university education should be free for all students, regardless of their family's income. To what extent do you agree or disagree?",
      [
        "University fees can stop capable students from continuing their education after school. I agree that students from poor families should study for free, but I disagree that wealthy students should also pay nothing, regardless of family income.",
        "Free places for students who cannot afford fees make education fairer. A student whose father drives a bus may pass the entry test for medicine, but the family may have no savings for three or four years of fees. If she takes a low-paid job instead, she loses her chance and the country loses a future doctor. When fees are removed for such students, ability matters more than the money their parents earn. More of them can become teachers, nurses and engineers, and their higher income later can also help their families escape poverty.",
        "Giving the same free place to a student from a rich family is harder to justify. If his parents own shops and can pay the fees easily, public money spent on him does not open a door that was closed. That money could instead pay for books, transport or a hostel room for a poor student, who may drop out even when tuition is free. Checking family income can be complicated, and the system must be fair to families in the middle. However, asking wealthy families to pay part or all of the fee is a better use of limited public money than treating every family in the same way.",
        "For these reasons, free university education is right for students who need help. It is less fair when wealthy families receive it as well, because that money could support students with a greater need."
      ], "275 words");

    const s5 = sample(5, "Free entry to museums and art galleries",
      "Some people think that museums and art galleries should be free to enter. To what extent do you agree or disagree?",
      [
        "Museums and art galleries keep objects and paintings that show the history and culture of a country. I agree that entry to their main collections should be free, although special exhibitions can reasonably charge for tickets.",
        "Free entry allows people to visit often and for a short time, instead of treating a museum as a rare day out. For example, a parent with three children may not pay for four tickets just to spend half an hour looking at dinosaurs, but the same family will drop in on a rainy Saturday if entry costs nothing. Students can also return to look at one painting or one room for a school project. These short, repeated visits help children feel that museums belong to them, and a child who becomes interested in space, animals or art may carry that interest into later study.",
        "Of course, museums are expensive to run. They need staff, security, repairs and careful storage to protect old objects from damage. Small local museums feel this cost most, because they receive little public money. However, ticket sales for the main collection are not the only source of income. Cafes, gift shops, donations and paid special exhibitions, such as a visiting collection from another country, can all bring in money. Free entry can also attract more visitors to the area, which helps nearby shops and restaurants.",
        "My view is that entry to the main collections of museums and art galleries is best kept free for everyone. Paid special exhibitions and other income can help with costs while keeping culture open to everyone."
      ], "262 words");


    const n0 = sample(7, "Raising the minimum age for cars and motorbikes",
      "Some people think that the best way to improve road safety is to increase the minimum legal age for driving cars and motorbikes. To what extent do you agree or disagree?",
      [
        "Young drivers are involved in many serious accidents on the roads. I agree that raising the minimum age for cars and motorbikes might prevent some accidents, but I disagree that it is the best way to improve road safety.",
        "There are good reasons to worry about very young drivers. They have little experience, so they may judge speed badly, brake too late or panic when another car appears suddenly. Some also take risks when friends are in the car, because they want to look confident. A seventeen-year-old driving home late at night in heavy rain, with three friends talking loudly, faces a difficult situation with very little practice. Making young car drivers and motorbike riders wait one or two more years could reduce this kind of accident, and this is the strongest argument for a higher age limit.",
        "Age alone, however, does not make a person a safe driver. An eighteen-year-old who has practised for a year with a careful instructor may drive more safely than a twenty-five-year-old who passed the test after only a few lessons. The real problem is inexperience, not the date on a licence. Longer training in rain, at night and on fast roads would prepare new drivers for real conditions, while limits on late-night passengers during the first year would remove a common cause of distraction. These measures deal with the cause of accidents directly, for new drivers and riders of every age and background.",
        "In short, a higher minimum age may help a little, but it is not the best answer. Better training and sensible limits for new drivers and riders would improve road safety more than age alone ever could."
      ], "277 words");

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

    const e0 = sample(1, "Economic growth or the environment",
      "Some people think governments should focus on economic growth, while others believe protecting the environment is more important. Discuss both views and give your own opinion.",
      [
        "Governments must often choose between faster economic growth and stronger protection for the environment, and both choices affect daily life. I believe the environment should come first, although growth is still necessary for jobs and for public services.",
        "Those who support growth have a strong reason. New businesses create jobs, and workers and companies pay taxes that can pay for schools, hospitals and roads. This matters most in poor areas, where a steady wage can mean regular meals, medicine and school fees for a worker's children. A new food-processing factory, for example, may employ local people and also buy crops from nearby farmers, so money spreads through the town. If rules are too strict or change too often, firms may build elsewhere, and the jobs disappear before they arrive.",
        "Supporters of the environment, however, point out that growth depends on nature. Farms need clean water and good soil, fishing towns need healthy seas full of fish, and everyone needs clean air. Dirty air and water also make people ill, which raises hospital costs and causes workers to miss work. Damage can also be very hard to repair: a poisoned river or lost forest may take many years to recover, long after the factory that caused the harm has closed. For this reason, protecting nature first is not against growth; it protects the base that future growth needs.",
        "To sum up, economic growth brings jobs and money for services, but clean air, water and land come first. Protecting the environment first is the safer choice because it keeps people healthy and makes future growth possible for everyone in the long term."
      ], "270 words");

    const s1 = sample(1, "Job-focused degrees or humanities subjects",
      "Some people believe that universities should only offer courses that lead directly to employment. Others argue that subjects such as history, philosophy and literature are equally valuable. Discuss both views and give your own opinion.",
      [
        "Should universities teach only subjects that lead straight to a job, or are history, philosophy and literature just as valuable? I believe universities need both types of course, because students need work skills and wider thinking skills.",
        "The first view is easy to understand. Courses such as nursing, engineering and computer science teach skills employers need, so graduates often find work quickly. This also helps the country, because hospitals need nurses, building firms need engineers, and offices need people who can use modern systems. University places cost public money, so some ask why taxpayers should pay for a degree with no clear job at the end. From this view, every course should earn its place by filling a real gap in the workforce.",
        "Others reply that a job is not the only purpose of university. History teaches students to check evidence before they accept a claim, literature helps them understand other people's lives, and philosophy trains them to build a clear argument. These skills are used every day by teachers, lawyers, journalists and managers, even though the degree title does not name one job. A manager, for instance, must write clearly, listen to different views and solve disagreements, not only follow technical steps. That is why I favour both: practical subjects fill urgent jobs, while humanities subjects produce people who can think, write and judge well.",
        "Overall, job-focused degrees are important, and history, philosophy and literature are equally valuable in their own way. A strong university system gives students both a way to earn a living and the thinking skills to live well."
      ], "263 words");

    const s2 = sample(2, "Compulsory community service in high school",
      "Some people think that unpaid community service should be a compulsory part of high school programmes. Others believe that students should concentrate on academic subjects. Discuss both views and give your own opinion.",
      [
        "Some people think unpaid community service should be a required part of high school, while others believe students should focus on academic subjects. I support a small compulsory programme, as long as it does not take too much time from study.",
        "Supporters of community service say school should teach more than exam facts. When students help at a food bank, visit older people or coach younger children, they learn to arrive on time, work in a team and finish a task that others depend on. They also meet people whose lives are very different from their own, which can make them more patient and more aware of problems in their town. These are useful habits for adult life and for work, and they are hard to learn from a textbook alone. A short programme can teach responsibility in a real setting, not only in a classroom lesson.",
        "The other side also has a fair point. High school students already face homework, tests and pressure to get good grades for university or a job. If service hours are long or badly planned, tired students may fall behind in maths or science, and the work may feel like a punishment rather than help. This risk is real, but it is a reason to keep the programme short and organised, not to remove it completely. A few hours each term, with some choice of activity, can give the benefits without harming study.",
        "In short, compulsory community service is worth keeping when the hours are limited and students have some choice. It teaches responsibility and care for others while still leaving academic work as the main job of school."
      ], "275 words");

    const s3 = sample(3, "Sports facilities and public health",
      "Some people think that the best way to improve public health is to increase the number of sports facilities. Others believe this has little effect and that other measures are needed. Discuss both views and give your own opinion.",
      [
        "Building more sports facilities is one way to improve public health, but some people doubt that facilities alone change health very much. In my opinion, facilities help, but food, daily activity and education matter more.",
        "Those who favour more facilities argue that people cannot exercise if there is nowhere safe or cheap to do it. In crowded cities, many families live in small flats and busy streets are not safe for children to play in. A local pool, park or sports hall gives them space close to home, and low-cost classes can help beginners who feel shy about joining a gym. When exercise is easy to reach and does not cost much, more people are likely to keep doing it each week. For supporters, this regular use is exactly how facilities turn good intentions into a healthier routine.",
        "Others, however, note that a new building does not change daily habits by itself. A person may play football once a week but still drink sugary drinks every day, sit at a desk for long hours and sleep too little. Health also depends on school meals, safe pavements for walking, and clear information about food. A child who walks to school, eats a healthy lunch and plays outside after lessons may gain more than a child who only visits a sports centre on Saturdays. That is why facilities alone are not the best answer, even though they are a useful part of one.",
        "To conclude, sports facilities can make exercise easier, especially in crowded areas. Public health will improve more, though, when they are combined with healthier food and more movement in everyday life."
      ], "272 words");

    const s4 = sample(4, "When children should start formal education",
      "Some people believe that children should start formal education as early as possible, while others think they should begin later. Discuss both views and give your own opinion.",
      [
        "Some people believe children should start formal education as early as possible, while others think a later start is better. I agree with the second view: formal lessons should begin at about six or seven, after good preschool.",
        "Supporters of an early start say young children learn quickly and should not waste these years. In class they can learn letters, numbers and daily routines, and they get used to listening to a teacher. School also helps parents who need to return to work. This is especially important for children who have few books at home or who hear little of the school language, because early classes can give them extra words, songs and stories before the gap with other children grows wider. For these families, an early place can feel like a fairer start.",
        "Others argue that small children learn best through play, not long formal lessons. At four or five, many cannot sit still for long, and pressure to read and write early can make them anxious or make them dislike school. Through play they learn to share, wait, speak clearly and solve small problems with friends, and these skills make later lessons easier. Finland, where children start formal school at seven, still gets strong results, which suggests that waiting does not hold children back. A later start therefore protects confidence while still preparing children well.",
        "All in all, early classes can help some children, but formal education does not need to begin at four or five. Starting at six or seven, after active preschool, gives children both maturity and a positive view of learning."
      ], "266 words");

    const s5 = sample(5, "Public transport or new roads",
      "Some people think governments should spend more money on public transport, while others believe that building new roads is the priority. Discuss both views and give your own opinion.",
      [
        "Some people think governments should spend more money on public transport, while others believe building new roads should be the priority. In my view, buses and trains should receive more funding, although roads still need repair and safety work.",
        "Supporters of public transport point to how many people it can move. One full bus or train can carry the same number of passengers as many cars, but it uses far less road space. This can cut traffic jams and dirty air in busy cities, and it helps people who cannot drive or cannot afford a car, such as students and older people. When services are frequent, clean and cheap enough, many workers choose them for daily trips instead of driving alone. In this way, one bus route can improve a whole journey to work or school for hundreds of people.",
        "Others argue that roads remain essential and sometimes new ones are the right answer. Lorries deliver food and building materials, ambulances need clear routes, and people in villages may have no bus service at all. A new bridge or bypass can also take heavy traffic away from a town centre, making streets safer for children. These points are true, but they do not make road building the main priority in cities, where extra lanes often fill with extra cars within a few years. Limited money therefore does more good when it improves daily public transport first.",
        "In conclusion, new roads can solve some local problems, but they rarely end congestion for long. Better buses and trains move more people, help those without cars and make cleaner use of public money."
      ], "270 words");


    const n0 = sample(7, "Choosing what to study at university",
      "Some people think that all university students should study whatever they like. Others believe that they should only be allowed to study subjects that will be useful in the future, such as science and technology. Discuss both views and give your own opinion.",
      [
        "University students can choose a subject they love, or governments can allow only subjects seen as useful, such as science and technology. I believe students should keep this freedom, even though useful subjects deserve strong support.",
        "Those who support free choice argue that interest leads to better work. Students who care about their subject read and practise more, and stay on the course when it becomes difficult. Free choice also protects talent a country may need in less obvious ways: a language student may become a translator, a history student may teach, and an art student may design products people want to buy. If everyone is pushed into a few subjects, some will fail or drop out, and society loses skills it still needs.",
        "The other view rests on cost and national need, and it deserves a serious answer. University places are expensive and taxpayers pay part of the cost, so it is fair to ask what the country receives. Hospitals need doctors, power stations need engineers and technology firms need programmers; if too few students choose these subjects, services suffer and firms may move jobs abroad. Complete freedom can also harm students, leaving some with large debts and no suitable job. Even so, a ban goes too far: nobody knows exactly which skills will be needed in twenty years, and forced students often learn badly. Extra funding for these subjects can fill gaps without removing choice.",
        "For these reasons, useful subjects such as science and technology are vital and deserve extra support. Students still need freedom to choose, because interest and talent cannot be forced and future needs cannot be known exactly."
      ], "273 words");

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
        "More professionals are now doing their jobs from home instead of travelling to an office each day. This change brings clear benefits for many workers, but it also creates real problems.",
        "The main advantage is that people save the time and money they once spent travelling to work. A journey of an hour each way can leave a person tired before the working day has even begun, and fares or fuel can cost a large part of a salary. Without this daily journey, workers have more time to rest, exercise or be with their family, so they often start work with more energy. A parent, for instance, can finish work at five o'clock and collect the children from school instead of rushing through busy traffic. Over months, these saved hours can make daily life calmer and healthier.",
        "The main disadvantage is that people have much less contact with their colleagues. In an office, a worker can quickly ask a question, learn by watching others, or solve a small problem in a short conversation. At home, the same question may need several messages and a long wait for a reply. This is especially hard for new workers, who may feel unsure about their job and have nobody nearby to help them. Over time, feeling alone can lower motivation, and a team that rarely meets may trust each other less and work together less well.",
        "Overall, working from home can save people time and money and give them a calmer daily life. At the same time, it can leave workers feeling alone and make learning and teamwork more difficult."
      ], "267 words");

    const s1 = sample(1, "Monitoring staff online",
      "Some employers monitor their employees' emails and internet use at work. Do the advantages of this practice outweigh the disadvantages?",
      [
        "Some companies check their workers' emails and internet use during the working day. Although this can protect the business, I believe the disadvantages of monitoring staff online outweigh the advantages.",
        "One clear benefit is that monitoring can help a company keep private information safe. In a bank or a hospital, for example, workers can open records that contain personal details about customers or patients. If these details are shared with the wrong people, the company needs to know who opened the file and when. A clear record can stop some workers from misusing information because they know their actions can be checked. It can also help managers find the cause of a serious mistake quickly, before more harm is done. This protection matters because even one leaked record can cause distress for a customer and serious damage to the company's name.",
        "However, constant checking can damage trust between a company and its workers. When every email and website is watched, people may feel that they are treated as suspects, even if they have done nothing wrong. This can make them stressed and less willing to share new ideas or ask honest questions at work. A worker who reads the news for five minutes during a break may worry about being punished in the same way as someone who steals private data. Over time, good workers may leave for a company where they feel trusted and respected. A business can then lose skilled staff because its checking feels unfair.",
        "In conclusion, monitoring can protect private information, but it harms trust and makes many workers feel stressed. For this reason, I believe its disadvantages are greater than its advantages."
      ], "277 words");

    const s2 = sample(2, "Living alone",
      "In many cities, more people are choosing to live alone than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "In many cities, growing numbers of people now live on their own instead of sharing a home with family or friends. In my view, the advantages of living alone outweigh the disadvantages for most people.",
        "Living alone gives people freedom to control daily life. A person who lives alone can decide when to cook, work, rest or invite friends, without worrying about the habits of others. This quiet control is useful after a long day at work, because the home can be a calm place to recover. A young worker in a new city, for instance, can rent a small flat, keep it as they like, and plan each evening in their own way. Living in this way also teaches people to manage bills, cooking and cleaning by themselves, so they become more independent. These everyday skills give them confidence that they can look after themselves.",
        "Loneliness is the biggest problem with living alone. When a person returns to an empty home every evening, there may be nobody to talk to about the day. This can be especially hard for older people whose partner has died or whose family lives far away. If someone also works from home, they may go for several days without a proper conversation. Over a long period, feeling alone can harm mental health and make small problems feel much bigger than they are. If such a person becomes ill, there may be nobody at home to notice quickly and offer help.",
        "To sum up, living alone can be lonely, but it gives people freedom, privacy and independence. I therefore believe the advantages of this trend outweigh the disadvantages."
      ], "273 words");

    const s3 = sample(3, "Easier travel for tourism",
      "These days it is much easier for many people to travel to different countries for tourism than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "It is now much easier than in the past for ordinary people to travel to other countries for tourism. However, I believe the disadvantages of this trend now outweigh its advantages.",
        "Easier travel allows more people to visit places that were once too expensive to reach. In the past, a foreign holiday was only possible for rich families, while many people stayed in their own country all their lives. Now a student can visit another country for a short time, or a family can fly to see relatives who live abroad. Such trips can help people understand different cultures and languages in a real way, not only from books or television. For many families, this chance to travel together is a valuable part of modern life.",
        "Most of this extra travel, however, is by plane, and so many flights cause serious damage to the environment. Planes produce large amounts of harmful gases, and these gases stay in the air and make the planet warmer. Low ticket prices encourage people to fly more often, even for very short trips, such as a weekend in another city. A short flight still uses a large amount of fuel when the plane takes off, so the damage from each journey is high. When millions of people make these extra trips every year, the total harm to the climate becomes very serious. A warmer planet can then bring hotter weather, heavier rain and greater risks for farming in many countries.",
        "In short, easier travel gives more people the chance to visit and learn about other countries. Even so, the harm to the environment is so great that I believe the disadvantages outweigh the advantages."
      ], "279 words");

    const s4 = sample(4, "Shopping online",
      "More and more people now do their shopping online rather than in shops. Do the advantages of this trend outweigh the disadvantages?",
      [
        "Growing numbers of people now buy food, clothes and other goods online instead of going to local shops. In my opinion, the advantages of shopping online outweigh the disadvantages.",
        "Online shopping is convenient because people can shop at any time and have goods brought to their home. A busy parent does not need to travel to several shops after work, and prices can be compared in a few minutes on a phone. This is also a great help for older people or people who find walking difficult. An older person who cannot carry heavy bags from a supermarket can order food online and receive it at the door. In this way, online shopping saves time and energy and makes daily life easier for many people.",
        "Local shops, however, lose customers and may have to close. When people buy most things online, small shops in a town centre take in less money each week, but they still have to pay rent and staff. A clothes shop or a bookshop that closes leaves an empty building and fewer jobs for local people. Town centres can then become quiet places with little life, which is a loss for everyone who lives nearby. Older residents may also lose the friendly daily contact they had with shop workers. As more shops close, fewer people visit the centre at all, so the remaining businesses find it even harder to survive.",
        "On balance, online shopping can harm local shops and town centres, but it saves people time and makes life easier. I therefore believe its advantages outweigh its disadvantages."
      ], "262 words");

    const s5 = sample(5, "A year off before university",
      "In some countries, young people take a year off between finishing school and starting university. Do the advantages of taking a gap year outweigh the disadvantages?",
      [
        "In some countries, students take a year away from education after school and before they start university. I believe the advantages of taking a gap year outweigh the disadvantages.",
        "A year off can help young people become more mature and choose their future more carefully. After many years of exams, some students are tired and still unsure which subject they really want to study. Working in a shop, an office or a hospital for several months teaches them to arrive on time, manage money and deal with different people. A student who works with patients, for example, may discover that medicine is right for them, or may realise that it is not. They can then start university with a clearer goal and more energy for study.",
        "The main disadvantage is that some young people lose the habit of studying during their year off. If they spend many months sleeping late and doing very little, returning to lessons and homework can feel extremely hard. Knowledge can also be forgotten, especially in subjects like maths where each new topic depends on earlier learning. A student who has not studied for a year may struggle in the first months at university and lose confidence. In the worst cases, they may even decide not to return to education at all. A year meant to help them can therefore delay their future.",
        "Taken together, a gap year carries a risk that students will lose their study habits and confidence. Even so, the maturity and clearer direction it can give them mean that I believe its advantages outweigh its disadvantages."
      ], "264 words");


    const n0 = sample(7, "Working for yourself",
      "More and more people are choosing to be self-employed rather than work for a company. What are the advantages and disadvantages of being self-employed?",
      [
        "Increasing numbers of people are choosing to work for themselves instead of taking a job with a company. Being self-employed brings clear benefits, but it also involves serious risks.",
        "Self-employed people have freedom over how their work is done. Self-employed people can choose their customers, decide their working hours and follow their own ideas, rather than obeying orders from a manager. This freedom can make daily life easier to plan around family needs. A hairdresser who runs a small salon, for instance, can start work later on days when the children need to be taken to school, and work longer on other days. Because the business is their own, any extra effort can also lead directly to higher earnings and a stronger sense of pride.",
        "Income, however, is not secure for self-employed people. A self-employed person may earn good money in one month and very little in the next, because customers can disappear without warning. Rent, food and other bills still have to be paid during these quiet periods, which can cause great stress for a family. A designer who receives no new work for six weeks, for example, has to use savings to live, and those savings may soon run out. Without a regular salary, planning for the future becomes much harder and more worrying. There is usually no paid holiday or sick pay either, so stopping work often means earning nothing at all.",
        "In summary, working for yourself gives people freedom over their hours, customers and ideas. At the same time, it leaves them with an uncertain income and greater stress when work becomes quiet."
      ], "267 words");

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
        "Many large cities are getting bigger very quickly because people leave villages to look for work, study and better services. This move can help families, but when a city grows faster than it can build homes and services, daily life becomes harder for everyone. Planning ahead can prevent most of these problems.",
        "One main problem is a shortage of affordable homes. If thousands of families arrive in a year but few houses are built, rents rise, so poorer people must live in one crowded room or in poor housing at the edge of the city. A second problem is pressure on transport and services. Buses and roads become full, journeys take much longer, and clinics and classrooms have too many people for the staff available. A new housing area without a school, for instance, may leave children travelling across the city each morning while their parents spend two hours in traffic.",
        "To deal with these problems, city governments should build low-cost homes near jobs and put buses, schools and clinics in new areas at the same time, not years later. A family could then rent a decent home and reach work and school without long, expensive journeys. National governments can also reduce pressure on one or two big cities by supporting factories, offices and colleges in smaller towns. If good jobs exist in more places, fewer people will feel they must move, and growth will be spread more evenly.",
        "Overall, very fast city growth leads to expensive housing, crowded transport and services that cannot cope. Building homes and services together, while creating jobs in smaller towns, can make this growth manageable."
      ], "271 words");

    const s1 = sample(1, "Household waste",
      "In many cities, the amount of waste produced by households is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "Families in many cities now throw away far more rubbish than in the past, and much of it goes to landfill sites that are already full. The main causes are packaging and short-lived products, but practical measures can reduce this waste.",
        "The first cause is the way goods are sold. Fruit, meat and even small items often come in layers of plastic and cardboard, which are used for a few minutes and then thrown away. A second cause is that many products are cheap and difficult to repair, so when a kettle or pair of shoes breaks, buying a new one is often easier than fixing the old one. Busy lives make this worse because takeaway food and ready meals save time but leave boxes, bags and plastic cups after every meal. Two takeaway dinners in a week can fill a whole bin bag with packaging alone.",
        "These causes need matching measures. Governments should make companies use less packaging and charge shoppers for single-use bags, because firms will change their designs when waste costs them money. Councils should also collect food waste, paper, glass and plastic separately every week, so recycling is easy and less rubbish goes to landfill. To stop people throwing goods away so quickly, towns could support low-cost repair shops and second-hand markets, where a broken kettle can be fixed for less than a new one.",
        "To sum up, household waste is increasing mainly because of heavy packaging, cheap, short-lived products and busy lifestyles. Less packaging, easy recycling and affordable repair would cut the amount families throw away."
      ], "261 words");

    const s2 = sample(2, "Traffic congestion",
      "Traffic congestion is becoming a serious problem in many large cities. What are the causes of this problem and what solutions can you suggest?",
      [
        "In many large cities, roads are blocked for hours every day, especially at the start and end of the working day. This congestion wastes time and fuel and increases air pollution. It is caused mainly by too many private cars and weak alternatives, but it can be reduced.",
        "The biggest cause is the growing number of cars. As incomes rise, more families buy a car and use it even for short journeys to school or the shops, so roads must carry far more vehicles than they were built for. This is worse because buses and trains are often slow, crowded or unreliable, which gives drivers little reason to leave their cars at home. City design adds to the pressure when most offices and schools are in one centre, because thousands of people must travel to the same place at the same time.",
        "A practical solution is to improve public transport first. Frequent buses with their own lanes, clean trains and affordable fares would make a journey quicker than driving, so some people would choose them willingly. Cities should also build safe cycle paths for short trips, since a ten-minute cycle ride needs no parking space and creates no traffic. Employers can help by allowing different start times or some work from home, which spreads journeys across the day. A charge for driving into the centre at busy times could pay for these improvements.",
        "In short, congestion comes from rising car use, poor public transport and too many journeys to one centre at one time. Better buses, trains and cycle routes, together with flexible working hours, would give people a real choice."
      ], "271 words");

    const s3 = sample(3, "Young people leaving rural areas",
      "In many countries, young people are leaving rural areas to live in cities. What problems does this cause and what solutions can you suggest?",
      [
        "In many countries, young adults leave their villages for cities where there are more jobs and universities. Although this move may be right for each person, it creates serious problems for the rural areas they leave behind. Better local work and services could persuade more of them to stay.",
        "When young people leave, a village slowly loses the services it needs. With fewer children, the local school may close, and shops, bus routes and clinics also disappear because there are too few customers to keep them open. This makes life hardest for older residents, who may have no car and cannot reach a doctor or buy food easily. Farms and small businesses also cannot find young workers to replace those who have gone. Once the school closes, the few young families who remain often move away too, so the village becomes emptier even faster.",
        "The best solution is to create real reasons to stay. Fast internet would allow young people to work online, sell farm products to city customers, or study without moving away. Governments should also give small loans and training to local businesses and farms, so decent jobs exist near home. Regular buses and a local clinic or mobile health service would keep daily life possible for young families and older residents. For example, a young shop owner who can take orders online and reach the nearest town by bus can build a future in the village.",
        "All in all, the departure of young people weakens village schools, shops, transport and health care, and leaves older people isolated. Local jobs, fast internet and reliable basic services would give more young people a genuine choice to stay."
      ], "278 words");

    const s4 = sample(4, "Childhood obesity",
      "In many countries, the number of children who are overweight is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "More children are becoming overweight in many countries, which raises their risk of diabetes and heart problems later in life. This trend is driven mainly by unhealthy food and too little physical activity. Schools, parents and governments can each take measures that match these causes.",
        "Unhealthy food is now cheap, tasty and easy to buy everywhere. Sugary drinks, sweets and fast food are advertised heavily to children, while busy parents may rely on ready meals and snacks because they have little time to cook. At the same time, children move far less than before. Many spend hours each day on phones, games and videos instead of playing outside, and some cannot walk or cycle to school because roads feel unsafe. If a child drinks a sweet fizzy drink daily, eats crisps after school and sits for most of the evening, extra weight will almost certainly follow.",
        "To tackle the food side, schools should serve balanced lunches, provide free drinking water and stop selling sugary drinks, so the healthy choice becomes the easy choice. Governments can support this by limiting adverts for unhealthy food aimed at children and putting clear labels on packets, which helps parents compare products quickly. For activity, schools need regular physical education and safe play areas, while towns should build parks and safe paths so children can walk or cycle. Parents can help at home by cooking simple meals together and agreeing daily limits on screen time.",
        "In conclusion, childhood obesity is increasing because unhealthy food is cheap and heavily promoted, while children get too little exercise. Healthier school food, fewer child-focused adverts and safer places to be active would address both sides."
      ], "276 words");

    const s5 = sample(5, "Loneliness among older people",
      "In many countries, older people are increasingly lonely. What problems does this cause, and what solutions can you suggest?",
      [
        "In many countries, growing numbers of older people live alone and feel lonely, especially after they retire or lose a husband or wife. This loneliness harms their health and also creates problems for families and health services. Regular social contact and easier transport can reduce it a great deal.",
        "Lonely older people often stop looking after themselves properly. Without company at meals, they may eat poorly, sleep badly and take little exercise, so small health problems become serious ones more quickly. Loneliness can also lead to depression and loss of confidence, which makes a person even less willing to go out and meet others. As a result, some older people visit their doctor mainly because they need someone to talk to, which adds pressure to busy clinics. An older man who speaks to nobody for a whole week may feel his health and mood fall sharply.",
        "Solutions should make meeting other people easy and regular. Local councils and charities should run lunch clubs, gentle exercise classes and craft or computer groups in community centres, because a fixed weekly activity gives people a reason to leave home and friends to expect. Cheap, reliable buses, or volunteer drivers for those who cannot use buses, would help older residents reach these groups. For people too ill to go out, trained volunteers and neighbours could visit at home each week, while families keep in touch with regular phone calls.",
        "To summarise, loneliness among older people affects eating, sleep, mood and confidence, and increases demand on doctors. Regular local activities, transport to reach them and visits for those at home would keep older people connected."
      ], "270 words");


    const n0 = sample(7, "Plastic shopping bags",
      "In many countries, plastic shopping bags are a major source of rubbish. Why is this the case, and what can be done to reduce the problem?",
      [
        "Thin plastic shopping bags are one of the most common forms of rubbish in streets, rivers and seas in many countries. They are used for only a few minutes, yet they can remain in the environment for many years. This happens because they are free and convenient, but it can be changed.",
        "Shops give these bags away because they cost very little and customers expect them. Since a bag is free, many shoppers take a new one even for a single small item and do not bring a bag from home. The bags are also very light, so the wind easily carries them into drains, fields and water. In rivers and the sea, fish and turtles may swallow pieces of plastic or become trapped in it. Because each bag is cheap and used once, millions are discarded every day.",
        "The most effective step is to charge a small fee for every plastic bag. When shoppers must pay, even a few coins, many remember to bring a strong reusable bag instead, so demand falls quickly. Governments can also ban the thinnest bags, which tear easily and are rarely reused, while shops sell cheap cloth or thick reusable bags near the till. Better bins still matter for bags that are discarded, but preventing their use is far cheaper. For example, a shopper who pays each time is more likely to keep a reusable bag in the car.",
        "In brief, plastic bags are a major source of rubbish because they are free, light and thrown away after one use. Charging for each bag, removing the thinnest ones and offering reusable bags would reduce this waste at its source."
      ], "275 words");

    return page("Problem and solution",
      "This question type asks for causes and measures, or problems and solutions. Keep the two halves matched: every problem named in the first body paragraph should have an answer in the second.",
      [e0, s1, s2, s3, s4, s5, n0],
      [
        "<strong>Pair every cause with a measure</strong> — packaging with rules for companies, car use with charges for drivers.",
        "<strong>Name who acts</strong>: governments, manufacturers, employers or households.",
        "<strong>Explain how it works</strong>, not only the label: why free disposal gives people no reason to reduce waste."
      ]);
  }

  /* ---------------- Two-part question ---------------- */

  function twoPartQuestion(){

    const e0 = sample(1, "Technology at work",
      "Digital technology has changed the way people work. In what ways has it affected workplaces? What further developments do you expect in the future?",
      [
        "Digital technology has changed work in offices, shops, hospitals and factories. It has mainly made work faster and more flexible, and I expect computers to take over more routine tasks in the future.",
        "One change is how people communicate and share work. Colleagues in different towns can join a video call, edit the same file online and send messages in seconds, so they do not need to travel for every meeting or wait for paper documents. A small design company, for instance, can show a client in another country a new plan on screen and change it during the call. Software also does repeated jobs, such as recording sales in a shop or checking stock in a warehouse. This saves time, although work messages arriving at home in the evening can make it hard for some people to rest.",
        "In the future, artificial intelligence will probably do more simple writing, customer replies and data checking. A bank worker may spend less time typing forms and more time helping an older customer who does not understand an account problem. Because computers are good at following clear rules, they will take the routine parts of jobs first. People will still be needed to solve unusual problems, make decisions and deal with other people face to face. Some simple jobs may disappear, while new work will appear in training, care and technology support, so workers will need to learn new skills during their working lives.",
        "To sum up, digital technology has made work quicker, more flexible and less dependent on paper and travel. In the future, computers will do more routine work, leaving people more time for judgement, care and problem solving."
      ], "279 words");

    const s1 = sample(1, "Social media as a news source",
      "Many people now use social media as their main source of news. Why is this happening? Is it a positive or negative development?",
      [
        "For many people, the phone feed has replaced the newspaper and the evening television news. This is happening because social media is fast, free and personal, but I believe it is mainly a negative development.",
        "Convenience is the main reason for the change. News appears on social media within minutes, while people are already messaging friends or looking at photos, so they do not need to buy a paper or wait for a television programme. It also costs nothing, whereas many news websites ask readers to pay. Friends share stories they find interesting, and the app shows more posts about topics a person has clicked on before. A student on a bus, for example, may see a short video about heavy rain in her city before any television report is ready. For busy people, this feels like an easy way to stay informed.",
        "However, speed is also the biggest danger. Anyone can post a story, and false news can be shared thousands of times before a reporter checks the facts. A false claim about a health drink, shared by a trusted friend, may lead people to waste money or ignore real medical advice. People also tend to see opinions similar to their own, so they understand other views less well. At the same time, newspapers lose readers and money, which means fewer reporters to check important stories properly. The benefit of quick news is real, but it does not outweigh these harms.",
        "Overall, social media has become a main news source because it is quick, free and fits into daily phone use. I see this as mainly negative, since false stories spread easily and careful reporting becomes weaker."
      ], "278 words");

    const s2 = sample(2, "Countries becoming more alike",
      "Countries are becoming more and more similar because people are able to buy the same products anywhere in the world. Why is this happening? Is it a positive or negative development?",
      [
        "In cities on different continents, people now wear the same trainers, use the same phones and drink coffee in the same coffee chains. This is happening because of global companies, media and trade, and I see this as mainly negative.",
        "Large international companies are the main cause. They can make products cheaply in large numbers, open shops in many countries and spend heavily on advertising, so their goods look modern and successful everywhere. Films, music and social media spread the same fashion within days, while cheap transport and online shopping make it easy to send products across borders. A teenager in Pakistan and a teenager in Brazil may follow the same singer online and want the same shoes for school. Travellers also like finding familiar food and shops abroad, which encourages companies to repeat the same design in every city.",
        "The main problem is that local character slowly disappears. Small family shops cannot match the low prices and advertising of global chains, so they close, and traditional crafts, foods and even languages are used less. City centres begin to look the same, which weakens local pride and makes travel less interesting. When a family bakery in an old market is replaced by a chain cafe, the recipes and skills of the bakers may not pass to their children. Shared products can help people feel connected, but this small benefit is outweighed by the loss of variety and local jobs.",
        "In short, countries are becoming more alike because global brands, media, travel and trade spread the same products everywhere. I believe this is mainly negative, as local shops, skills and culture are gradually lost."
      ], "273 words");

    const s3 = sample(3, "Home ownership",
      "In some countries, owning a home is more important than renting one. Why is this the case? Is it a positive or negative situation?",
      [
        "In some societies, buying a home is a life goal, while renting is seen as temporary. This is because ownership gives security and status, and I believe it is mainly positive, although very high prices can cause serious problems.",
        "Security is the strongest reason. Owners cannot normally be asked to leave by a landlord, and each monthly payment brings them closer to owning the home fully, instead of paying rent that is gone for ever. They can decorate rooms, keep a pet and plan for the long term, and many parents want to leave a house to their children. In some cultures, owning a home is also a sign of success and may be expected before marriage. A young couple may save for years for a small flat near good schools so that their children can stay in the same neighbourhood while they grow up.",
        "For families who can afford it, this security and freedom are clearly positive. The negative side appears when almost everyone tries to buy at the same time. Demand pushes prices up faster than wages, so young people borrow large amounts, delay marriage or live with their parents for many years. Renters may then feel like failures, even when renting suits their work or family life. In my view, however, the real problem is unaffordable housing, not ownership itself. A home that a family can pay for without heavy debt gives stability that renting often cannot provide.",
        "All in all, people value owning a home because it offers security, freedom and a home to pass to their children. I see it as mainly positive, provided high prices do not shut out ordinary families."
      ], "277 words");

    const s4 = sample(4, "Moving to the cities",
      "More and more people around the world are moving from the countryside to cities. Why is this happening? Is it a positive or negative development?",
      [
        "Across the world, large numbers of people are leaving villages to live in cities. They move mainly for jobs, education and better services, and I believe this is mostly a positive development, despite the pressure it puts on housing and transport.",
        "Work is usually the first reason. Machines now do much of the work on farms, and many villages have few employers outside farming, so young people cannot find a good income near home. Cities offer jobs in factories, offices, shops, hospitals and building work, often with higher pay. They also have colleges, training courses and better hospitals, which villages may not have. A girl who finishes school in a small village, for instance, may move to a city to train as a nurse, a job that does not exist at home. She can then earn her own income and send money back to her parents.",
        "These opportunities are why I see the move as mostly positive. Migrants can improve their education, earn more and give their children better healthcare and schooling, while cities gain the workers they need to grow. Of course, rapid growth creates real problems: rents rise, buses and roads become crowded, and villages lose their young people. Yet these problems come mainly from cities growing faster than houses and services are built, not from the move itself. When a family gains a steady income and a child can attend college, the benefit is life-changing and outweighs the difficulties.",
        "In conclusion, people move from the countryside to cities mainly for work, education and services. I believe this is mostly positive because it gives families wider opportunities, even though fast-growing cities face serious pressure."
      ], "276 words");

    const s5 = sample(5, "Famous for being rich",
      "In many countries, people become famous simply because they are wealthy or because they appear on television. Why is this the case? Is it a positive or negative development?",
      [
        "Some people today are well known only because they are rich or appear on television. This happens because the media rewards attention, and I think the effects are mostly harmful.",
        "Television programmes and social media need viewers, and wealth is easy to show. Large houses, expensive cars, holidays and arguments attract attention, so channels make programmes about rich families and reality show contestants. On social media, a young woman who posts photos of designer bags and luxury hotels can gain millions of followers without any special skill. Companies then pay her to advertise products, and magazines write about her private life because gossip sells. In this way, fame grows from being watched, not from achieving anything, and ordinary people can become celebrities almost overnight.",
        "The effect on young people is harmful. They may learn that money and fame are the main signs of success, rather than hard work, kindness or skill. Some copy the spending they see online and buy clothes they cannot afford, while teachers, nurses and scientists receive far less attention although their work helps society much more. A teenager who spends all his savings on expensive trainers to look like an online star has less money for books or a training course. Such fame is also shallow and can disappear quickly, leaving the person with no real career. Entertainment is a small benefit, but it is not worth this harm.",
        "Taken together, people become famous for wealth or television because media companies profit from attention and luxury is easy to display. I believe this is mainly negative, as it teaches young people to value money and fame over real achievement."
      ], "273 words");


    const n0 = sample(7, "Living longer",
      "In many countries, people are now living longer than ever before. Why is this happening? Is it a positive or negative development?",
      [
        "In many countries, people now live to an age that was rare for their grandparents. Longer lives are mainly the result of better medicine and living conditions, and I believe this is a positive development, although care for older people costs more.",
        "Better healthcare is the main reason. Vaccines protect children from diseases that once killed many of them, and modern medicines control problems such as high blood pressure and diabetes for many years. Clean water and better toilets reduce infection, while more varied food helps children grow strong and stay healthy as adults. Work is also safer than in the past, and fewer people smoke. A grandfather who has a heart attack today may receive treatment within hours and live to see his grandchildren finish school, whereas fifty years ago the same illness often ended his life quickly.",
        "Extra years of life bring clear benefits. Older people can spend time with grandchildren, enjoy hobbies, volunteer in their community and share experience with younger workers. Some continue working part-time, which keeps them active and supports their families. There are costs, of course: hospitals and care homes need more money, adult children may struggle to look after elderly parents, and pensions become expensive when fewer young workers support more retired people. Even so, these are problems of cost and organisation, not a reason to call longer life negative. Most people would choose more healthy years with their family if they could.",
        "In brief, people are living longer because of better medicine, clean water, improved food and safer, healthier lives. I believe this is positive, since extra years bring family time and experience, even though care and pensions cost more."
      ], "278 words");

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
