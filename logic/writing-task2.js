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

    const e0 = sample(1, "Tablets in the classroom",
      "Some people believe that digital technology in classrooms helps students learn better. To what extent do you agree or disagree?",
      [
        "In many schools today, students use tablets and computers as part of their lessons. In my opinion, digital technology improves learning when teachers use it in a planned way.",
        "First, digital tools give students quick access to information. Instead of waiting for a teacher to explain every detail, they can look up pictures, maps and short videos that make a topic easier to understand. For example, in a science lesson about volcanoes, a short video can show how an eruption happens, while a textbook can only show a drawing. Students can also pause the video and watch it again at home. This helps them remember the lesson and ask better questions in class.",
        "Second, technology allows students to practise at their own level. A student who finds mathematics difficult can repeat easy exercises without slowing the whole class, while a stronger student can move on to harder problems. Many learning apps also mark the work immediately and show the teacher who needs extra help. Of course, tablets can distract students if they play games during lessons. Schools must set clear rules and block unsuitable websites, and teachers should use technology for specific tasks rather than all the time.",
        "In conclusion, I believe digital technology helps students learn better when it is used carefully. It provides clear information and lets each student work at a suitable speed. However, schools should keep rules in place and make sure that teachers remain in control of the lesson. Technology should support good teaching, not replace it. If these conditions are met, tablets are a useful tool for modern education."
      ], "265 words");

    const s1 = sample(1, "More public transport",
      "Some people believe that the best way to reduce traffic in cities is to increase public transport. To what extent do you agree or disagree?",
      [
        "Many cities suffer from heavy traffic every day, and some people say that the best solution is to improve public transport. I mostly agree with this idea, but the service must be good enough to make drivers leave their cars.",
        "Public transport can reduce traffic because one bus or train carries many more people than a private car. This means fewer vehicles on the road and less need for parking space. It also reduces air pollution and makes busy streets safer for people who walk or cycle. For example, when a city opens a new metro line, people who live along the route can travel to work without using their cars. If trains run every few minutes and cost less than parking, many drivers will change their habits.",
        "However, building more buses and trains is not enough by itself. People will not use a service that is slow, crowded or unreliable. A bus that arrives late every morning can make a worker late for their job. Services also need to run in the evening and at weekends, and routes must reach areas where people live. In addition, tickets should be affordable for families and students. Governments can support this by using money from fuel taxes or parking fees.",
        "In conclusion, I agree that better public transport is the most effective way to reduce city traffic. It moves many people at once and causes less pollution than private cars. However, governments must provide frequent, comfortable and affordable services. They should also limit car parking in the centre so that public transport becomes the easiest choice."
      ], "264 words");

    const s2 = sample(2, "Advertising to children",
      "Some people think that all advertising aimed at children should be banned. To what extent do you agree or disagree?",
      [
        "Advertisements for toys, sweets and games appear on television, websites and apps that children use every day. Some people want all advertising to children to be banned. I disagree with a complete ban, but I believe that strict rules are necessary because advertisers need clear limits.",
        "The concern about advertising is understandable. Young children often cannot tell the difference between a programme and a commercial. They may believe that a famous cartoon character actually likes a product, so they ask their parents to buy it. This is a problem when the product is sugary food or an expensive toy that a family cannot afford. For example, a child may see the same toy advertisement many times and become upset when their parents say no.",
        "However, advertising can also give children and families useful information. A notice for a free sports activity, a new library service or an educational game can help parents choose good activities for their children. A total ban would also be difficult to enforce because advertisements can appear inside games, videos and social media. A better approach is to ban advertisements for unhealthy food during children's programmes and to make paid content clearly marked. Parents can also explain to children how advertising works.",
        "In conclusion, I do not think all advertising to children should be banned. Some advertisements are useful, and a total ban would be hard to enforce. Instead, governments should restrict harmful products and require clear labels for online advertising. With these rules, children can be protected from pressure to buy while still receiving helpful information."
      ], "261 words");

    const s3 = sample(3, "The end of print",
      "Some people believe that in the future nobody will buy printed newspapers or books because everything will be available to read online for free. To what extent do you agree or disagree?",
      [
        "Many people now read news and books on phones and computers, and online content is often free. Some believe that printed newspapers and books will disappear completely in the future. I disagree with this view because printed materials still offer benefits that many readers value.",
        "There is no doubt that digital reading has grown quickly. People can find news within seconds, carry hundreds of books on a small device and read in the dark. Online newspapers are also cheaper to produce than printed ones, and many websites offer free articles. However, free content does not mean that quality writing costs nothing. Serious newspapers need income from advertising or paid subscriptions, and many readers are willing to pay for reliable news. Print and online formats can exist together.",
        "Printed books and newspapers also offer advantages that screens cannot easily replace. Many people find it easier to concentrate on paper because there are no pop-up messages or notifications. Printed books can be borrowed from libraries, passed to friends or given as gifts, and they do not need electricity. Older readers, in particular, often prefer holding a newspaper. For example, a family may still buy a newspaper at the weekend and keep a bookshelf of favourite novels at home.",
        "In conclusion, I believe printed newspapers and books will continue to exist, although they may become less common. Digital reading is convenient and often free, but print still provides focus, pleasure and a break from screens. Publishers should offer both paper and online versions so that readers can choose the format that suits them. Newspapers and books can serve different readers in different ways, and there is room for both."
      ], "276 words");

    const s4 = sample(4, "Free university education",
      "Some people believe that university education should be free for all students, regardless of their family's income. To what extent do you agree or disagree?",
      [
        "In many countries, university education is expensive, and students often finish their studies with large debts. Some people argue that university should be free for every student. I strongly agree with this view because education should be based on ability, not family wealth.",
        "The first reason is equal opportunity. Young people from poor families may decide not to go to university because they are worried about money. Even if they are clever and hard-working, they may choose a low-paid job instead. When tuition is free, students from low-income homes can study the same subjects as students from rich families. For example, a talented student whose parents cannot pay fees could become a nurse, engineer or teacher and build a better life.",
        "The second reason is that the whole country benefits from more graduates. Universities produce doctors, teachers, scientists and skilled workers who help the economy and improve public services. Graduates usually earn higher salaries, so they pay more tax during their working lives. This means the government can recover the cost of free education over time. Of course, free university places require high taxes or spending cuts in other areas. However, spending on education is an investment in the future, not simply a cost.",
        "In conclusion, I agree that university education should be free for all students. Free tuition gives everyone a fair chance and creates a more skilled and productive society. Governments should pay for this through fair taxation and manage public money carefully. A well-educated population brings benefits that last for many years. This is one of the best ways to reduce inequality."
      ], "265 words");

    const s5 = sample(5, "Free museums",
      "Some people think that museums and art galleries should be free to enter. To what extent do you agree or disagree?",
      [
        "Museums and art galleries help people learn about history, science and culture. Some people believe that entry should be free for everyone. I agree that public museums should not charge for their main collections, although special exhibitions can carry a small fee.",
        "Free entry makes culture available to all groups in society. A ticket price may seem small to a rich family, but it can stop a poor family or a student from visiting. When entry is free, parents can take their children more often, and schools can organise visits without asking families for money. For example, a child who visits a museum for the first time may discover a love of history or art. Free museums also attract tourists, who spend money in nearby shops and restaurants.",
        "However, museums still need money to protect their collections, pay staff and keep buildings safe. Large national museums receive government support, but small local museums often struggle. Charging for special exhibitions is a fair solution because these shows are expensive to organise and often include objects borrowed from other countries. Museums can also earn income from cafes, gift shops and donations. The main collection should stay free, while visitors pay only if they choose to see a special show.",
        "In conclusion, I support free entry to the permanent collections of museums and galleries. Culture should be open to everyone, regardless of income. At the same time, museums need enough money to do their work well, so special exhibitions and donations are reasonable ways to raise funds. This balance protects both public access and the future of our museums."
      ], "266 words");


    const n0 = sample(7, "Raising the driving age",
      "Some people think that the best way to improve road safety is to increase the minimum legal age for driving cars and motorbikes. To what extent do you agree or disagree?",
      [
        "Road accidents involving young drivers are a serious concern in many countries. Some people believe that the best way to improve safety is to raise the minimum driving age. I partly agree with this idea, but I do not think it is the best solution on its own.",
        "There are good reasons to raise the driving age. Young drivers often lack experience, and they may take more risks because they feel confident. A driver in their late teens may find it harder to judge speed or react to danger than an older driver. In some places, young drivers also carry several friends in the car, which can cause distractions. Raising the age by one or two years would keep some inexperienced drivers off the road until they are more mature.",
        "However, age alone does not make a safe driver. Many young people are careful and responsible, while some older drivers also take risks. A better approach is to improve driver training and make the test more practical. New drivers could be given a probation period with rules such as not driving at night or carrying young passengers. For example, a structured training programme can teach learners how to handle bad weather and busy roads before they drive alone.",
        "In conclusion, raising the driving age may improve safety slightly, but it is not the best solution by itself. Governments should focus on better training, stricter tests and clear rules for new drivers. These measures target the real cause of accidents, which is lack of experience. They can protect all road users without unfairly punishing responsible young people."
      ], "266 words");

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
        "Governments face a difficult choice between supporting economic growth and protecting the environment. Some people say that growth must come first, while others believe that the environment is more important. In my view, protecting the environment should be the priority because health and long-term growth depend on it.",
        "Supporters of economic growth argue that it improves people's lives. New factories, offices and businesses create jobs, and the taxes they pay fund schools, hospitals and roads. In poor countries, growth can help families move out of poverty and provide better food, housing and education. For example, a new factory may employ hundreds of local people and support many small shops around it. If governments create too many environmental rules, companies may move away or stop investing, and jobs could be lost.",
        "However, protecting nature is also essential for human survival. Polluted air causes breathing problems, dirty water spreads disease, and extreme weather destroys homes and crops. Once forests and rivers are damaged, the cost of repair is often much higher than the profit from the project that caused the damage. For example, a river polluted by factory waste cannot provide clean drinking water or fish for local families. Therefore, environmental protection should not be treated as an obstacle to growth; it is the foundation of it.",
        "In conclusion, I believe governments should put environmental protection first. Economic growth is important, but it cannot continue if the air, water and land are destroyed. Governments should support businesses that use clean energy and produce less waste. In this way, countries can create jobs while keeping a healthy environment for future generations."
      ], "268 words");

    const s1 = sample(1, "Vocational or humanities degrees",
      "Some people believe that universities should only offer courses that lead directly to employment. Others argue that subjects such as history, philosophy and literature are equally valuable. Discuss both views and give your own opinion.",
      [
        "Universities offer many different subjects, from engineering and medicine to history and philosophy. Some people think that universities should only teach courses that lead to jobs, while others value subjects in the humanities. In my opinion, both types of education are necessary.",
        "Supporters of vocational courses point out that students need practical skills for work. Courses such as nursing, computer programming and construction prepare graduates for specific jobs, so they can find employment quickly. This is helpful for students who want financial security and for countries that need skilled workers. For example, a computer science graduate may be hired by a software company soon after finishing university. If universities only offer academic subjects, there may be a shortage of engineers, technicians and other trained professionals.",
        "On the other hand, humanities subjects teach skills that are useful in many careers. History, literature and philosophy help students think carefully, understand different people and write clearly. These abilities are valuable in law, teaching, management and public life. For example, a manager who has studied history may be better at understanding conflict and making fair decisions. A society also needs people who can question ideas and preserve its culture. These subjects may not lead directly to one job, but they prepare students for many roles.",
        "In conclusion, I believe universities should provide both job-focused courses and humanities subjects. Vocational degrees meet the need for practical skills, while humanities develop thoughtful and responsible citizens. Students should choose the path that suits their interests and abilities, and governments should support a healthy balance between the two. A good education system needs both."
      ], "266 words");

    const s2 = sample(2, "Compulsory community service",
      "Some people think that unpaid community service should be a compulsory part of high school programmes. Others believe that students should concentrate on academic subjects. Discuss both views and give your own opinion.",
      [
        "Some schools require teenagers to do unpaid work in their community, such as helping at a charity shop or cleaning a local park. Some people think this should be compulsory for all high school students, while others believe students should spend their time on academic study. In my view, a short community service programme is a good idea.",
        "Community service helps young people develop important skills and values. Students learn to work with others, manage their time and take responsibility. They also see the problems that exist in their local area, such as lonely older people or rubbish in public places. For example, a student who helps at a food bank may understand poverty in a way that a textbook cannot teach. These experiences can make young people more caring and confident, which is useful for their future lives and jobs.",
        "However, academic study should remain the main purpose of school. Too many hours of compulsory service could take time away from lessons and homework, especially for students preparing for exams. Students also have family duties and part-time jobs. This is why the requirement should be modest, perhaps one or two hours a week for one term. Schools should offer a choice of activities so that students can find something they enjoy. For example, a student who likes sport could help coach younger children.",
        "In conclusion, I agree that unpaid community service should be part of high school programmes, but it should be short and well organised. It builds character and helps local communities. At the same time, schools must protect time for academic learning and give students a choice of activities. A balanced programme gives teenagers useful experience without adding too much pressure."
      ], "284 words");

    const s3 = sample(3, "Sports facilities and public health",
      "Some people think that the best way to improve public health is to increase the number of sports facilities. Others believe this has little effect and that other measures are needed. Discuss both views and give your own opinion.",
      [
        "Public health is a major concern in many countries, and some people believe that building more sports facilities is the best way to improve it. Others argue that facilities alone have little effect and that other measures are needed. I agree that facilities help, but I believe a wider approach is necessary.",
        "Sports facilities can encourage people to be more active. A clean, safe park or a modern gym gives people a place to exercise, especially in cities where homes are small. Children who have a basketball court or football field nearby are more likely to play outside instead of sitting at home. For example, a community swimming pool can offer cheap lessons for children and older people. However, a facility is only useful if people can reach it, afford it and feel comfortable using it.",
        "Other measures are also needed because exercise is only one part of health. Diet and lifestyle play a major role. Many people eat too much fast food, drink sugary drinks and spend long hours sitting at desks or watching screens. Governments can improve health by teaching children about food and exercise in school, limiting advertisements for unhealthy food and making walking and cycling safer. For example, regular physical education lessons reach every child, while a new gym only attracts people who already want to exercise.",
        "In conclusion, I think more sports facilities can help improve public health, but they are not enough by themselves. Governments should also promote healthy eating, provide school PE and make everyday walking and cycling easier. Facilities and education should work together. This combined approach is more likely to produce lasting improvements than building sports centres alone."
      ], "277 words");

    const s4 = sample(4, "When to start school",
      "Some people believe that children should start formal education as early as possible, while others think they should begin later. Discuss both views and give your own opinion.",
      [
        "Parents and teachers often disagree about the right age for children to begin formal school. Some say that children should start as early as possible, while others believe that a later start is better. In my opinion, formal lessons should begin later, after a good period of preschool learning.",
        "Starting school early can bring some benefits. Young children learn quickly, and an early start can give them a daily routine and basic skills such as counting and recognising letters. It can also help parents return to work. In some families, children may not have books or puzzles at home, so school gives them a chance to learn in a lively environment. For example, a child who starts at four may become confident in reading earlier than a child who stays at home.",
        "However, there are strong reasons to wait until children are older. Very young children need movement, play and sleep. Sitting at a desk for long periods can make them tired and anxious, and it may reduce their interest in learning. Play helps children develop language, patience and social skills, which are the foundation for school work. For example, a five-year-old may learn to share and solve problems while playing with others, and these skills help later in the classroom. Countries that begin formal school at six or seven often have good results.",
        "In conclusion, I believe children should begin formal education later, around the age of six or seven. Before that, they should attend preschool where they learn through play and social interaction. Parents should be able to choose quality early care, but schools should not push young children into formal lessons too soon. A later start can build confidence and a lasting love of learning."
      ], "288 words");

    const s5 = sample(5, "Roads or public transport",
      "Some people think governments should spend more money on public transport, while others believe that building new roads is the priority. Discuss both views and give your own opinion.",
      [
        "As cities grow, governments must decide how to spend money on transport. Some people say that building new roads is the priority, while others believe that public transport deserves more funding. In my view, governments should spend more on public transport because it benefits more people and causes less pollution.",
        "Supporters of new roads argue that they reduce traffic jams. When a road is wider, more cars can pass through, and drivers spend less time waiting. Roads are also needed for delivery vans, buses and emergency vehicles. For example, a new bridge can connect a growing suburb to the city centre and shorten journeys for thousands of drivers. However, new roads often encourage more people to drive. After a few years, the extra space fills with cars again, and the traffic problem returns.",
        "Spending on public transport can solve the problem more effectively. A metro train or a busy bus route can carry hundreds of people using the same amount of road space as a few dozen cars. This reduces traffic, air pollution and the need for car parks. Buses and trains are also cheaper for people who cannot afford a car. For example, a frequent bus service can connect workers to factories and hospitals at a low cost. To work well, services must be reliable, affordable and safe.",
        "In conclusion, I believe public transport should receive more government money than new roads. It moves more people, reduces pollution and helps families save money. Governments should still repair existing roads, but they should not try to solve congestion by building more lanes. Better buses, trains and cycle paths are the wiser long-term investment."
      ], "273 words");


    const n0 = sample(7, "Choosing what to study",
      "Some people think that all university students should study whatever they like. Others believe that they should only be allowed to study subjects that will be useful in the future, such as science and technology. Discuss both views and give your own opinion.",
      [
        "Students entering university must choose a subject that will shape their future. Some people believe they should be free to study whatever they enjoy, while others think they should only choose subjects that will be useful for employment. In my opinion, students should have freedom of choice, but they need good advice about the job market.",
        "Freedom to choose is important because students learn best when they are interested in the subject. A young person who loves history or art will work hard and develop deep knowledge, while a student forced to study a subject they dislike may lose motivation and drop out. University education should also prepare people to think independently and enjoy learning, not only to find a job. For example, a student who studies literature may become a teacher, a writer or a manager because of the communication skills gained.",
        "However, students should not ignore the needs of the economy. Some countries lack doctors, nurses, engineers and computer specialists, and governments spend public money on university places. If too many students choose subjects with few job opportunities, they may struggle to repay their loans and find work. This can cause disappointment and wasted talent. For example, a graduate in a crowded field may have to take an unrelated job after several years of searching. Students should therefore learn about employment prospects before they decide.",
        "In conclusion, I believe students should be allowed to choose the subject they like, but they should receive clear information about future careers. Interest is important for motivation and success, while practical planning helps graduates find stable work. Universities and schools can provide career advice without forcing students into one path. Freedom with good guidance is the best balance."
      ], "286 words");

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
        "In recent years, many office workers have started to work from home for at least part of the week. This change has become possible because of fast internet and video calling. Working from home has both clear advantages and serious disadvantages.",
        "The main advantage is flexibility and saved time. Employees do not need to spend hours travelling to work each day, so they have more time for family, rest or exercise. They also save money on transport, meals and work clothes. For example, a parent who works from home can collect children from school and still finish their work in the evening. In addition, people can focus on difficult tasks without interruptions from colleagues, and companies can save money by renting smaller offices.",
        "However, working from home can make life more difficult in other ways. Workers may feel lonely and cut off from their colleagues, and new employees may find it hard to learn from others. It can also be difficult to separate work from home life, so people answer emails late at night and feel tired. For example, a team member who never meets colleagues may miss important information or feel less valued. Workers also need a quiet space at home, which is not available to everyone.",
        "In conclusion, working from home offers comfort and savings, but it also brings loneliness and the risk of working too much. The best solution for many companies is a mixed system. Employees can work at home for some days and come to the office on other days for meetings and training. This gives them flexibility while keeping the team connected and supported."
      ], "270 words");

    const s1 = sample(1, "Monitoring staff online",
      "Some employers monitor their employees' emails and internet use at work. Do the advantages of this practice outweigh the disadvantages?",
      [
        "Many companies use software to check employees' emails, websites and computer activity during working hours. Some managers say this protects the business, while others believe it harms trust. In my view, the disadvantages of monitoring staff online are greater than the advantages.",
        "There are some benefits for employers. Monitoring can stop workers from spending too much time on social media, shopping websites or personal videos during work hours. It can also help companies protect private information and catch staff who steal data or use company computers for illegal activities. For example, a bank must be able to see who opens a customer's account, because this helps it find mistakes or fraud. In some jobs, such as call centres, records of computer use can also show whether workers are following rules.",
        "However, the disadvantages are serious. Constant monitoring makes employees feel watched and less trusted, which can reduce their confidence and job satisfaction. It may also push them to hide problems instead of asking for help. For example, a worker who is afraid of being punished may take fewer breaks and become stressed, leading to mistakes and poor health. Monitoring can also create legal and privacy problems if personal messages are read. Employers should protect company systems, but they do not need to check every click.",
        "In conclusion, I believe the disadvantages of online monitoring outweigh the advantages. A small amount of security checking may be necessary, but constant watching damages trust and morale. Companies should set clear rules about computer use and explain what is monitored. They should judge employees by their results and treat them as responsible adults."
      ], "269 words");

    const s2 = sample(2, "Living alone",
      "In many cities, more people are choosing to live alone than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "In many modern cities, more people than before are living alone, including young workers and older people. This choice suits some people better than others, but I believe the benefits are greater for most people.",
        "Living alone gives people independence and control over their daily lives. They can eat when they want, keep their home in their own way and invite friends without asking a flatmate. It can also be useful when people move to a new city for work or study, because they do not need to find someone to share with. For example, a young worker who leaves home for the first time may learn to cook, manage money and solve problems alone. These skills build confidence and prepare people for adult life.",
        "However, living alone has real drawbacks. One person has to pay all the rent, bills and furniture costs, which is difficult on a low salary. Loneliness is another problem, especially for older people whose friends or partners have died. For example, someone who lives alone and works from home may go several days without a proper conversation. Being alone for a long time can make people feel sad and may affect their health. These problems should not be ignored by families or governments.",
        "In conclusion, I believe the advantages of living alone outweigh the disadvantages for most people. It offers freedom, privacy and a chance to become independent. However, high costs and loneliness are serious risks, especially for older people. Governments should provide affordable housing and community activities so that people who live alone can still feel connected."
      ], "263 words");

    const s3 = sample(3, "Cheap air travel",
      "These days it is much easier for many people to travel to different countries for tourism than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "Flying has become much cheaper in recent years, and millions of people now travel to other countries for holidays. The growth of low-cost airlines is one reason for this change. This trend has clear benefits, but I believe its disadvantages are greater overall.",
        "The advantages of cheap flights are easy to see. Tourism creates jobs in hotels, restaurants and shops, and it brings income to poorer regions. Families who live in different countries can visit each other more often, and young people can study or work abroad. For example, a student may be able to spend a year in another country because the flight costs less than a month's rent. Cheap travel also helps people learn about other cultures and makes the world feel more connected.",
        "However, the environmental cost is serious. Aircraft release large amounts of greenhouse gases, and short flights are especially damaging for the distance travelled. Many tourists also visit the same crowded places, which pushes up prices for local people and damages beaches and historic sites. For example, a small island may receive more visitors in summer than it can manage, so its water supply and rubbish system struggle. In addition, cheap flights encourage people to travel often for short breaks instead of staying longer in one place.",
        "In conclusion, I believe the disadvantages of cheap air travel outweigh the advantages at present. Tourism brings money and connects families, but the damage to the environment and local communities is too great to ignore. Governments should tax flights according to their pollution and protect crowded destinations. People can still travel, but they should do so more responsibly."
      ], "270 words");

    const s4 = sample(4, "Shopping online",
      "More and more people now do their shopping online rather than in shops. Do the advantages of this trend outweigh the disadvantages?",
      [
        "More people than ever are buying clothes, food and electronics through websites and apps instead of visiting shops. Online shopping has both benefits and problems, but I think the advantages are greater for most customers.",
        "The main advantages are convenience and choice. People can shop at any time of day, compare prices from different sellers and order products that are not available in local shops. Delivery to the home is especially helpful for busy workers, parents and people with disabilities. For example, an older person who finds it difficult to walk around a large store can order groceries online and have them brought to the door. Online shops often offer lower prices because they do not need expensive city-centre buildings.",
        "However, online shopping has disadvantages too. It reduces the number of customers in town centres, so some small shops close and streets become quieter. Deliveries create extra traffic and a large amount of packaging, which adds to household waste. Some customers also buy things they do not need because buying takes only one click, and returning goods can be inconvenient. For example, clothes ordered online may not fit, and the customer must pay for postage or travel to return them.",
        "In conclusion, I believe the advantages of online shopping outweigh its disadvantages for most people. It saves time, offers choice and helps those who cannot easily visit shops. However, customers should buy only what they need and shops should reduce packaging. Town centres also need support so that they remain lively places to visit. Local governments can help by improving delivery rules and encouraging recycling."
      ], "265 words");

    const s5 = sample(5, "A year off before university",
      "In some countries, young people take a year off between finishing school and starting university. Do the advantages of taking a gap year outweigh the disadvantages?",
      [
        "In some countries, students take a year off between school and university to work, travel or volunteer. This is known as a gap year. It has both advantages and disadvantages, but I believe the benefits outweigh the drawbacks when the year is planned well.",
        "A gap year can help young people grow and make better choices. After twelve years of school, many students are tired and unsure what they want to study. A year of work can teach them responsibility and help them save money for university. Travelling or volunteering can also widen their view of the world. For example, a student who works in a hospital or charity may discover a career they truly want. They may also become more confident and independent before starting higher education.",
        "However, a gap year can be a waste of time if it is not planned. Some young people lose the habit of studying and find it hard to return to lessons. Others spend the year playing games or doing temporary jobs with no clear purpose. Travel can also be expensive, and parents may not be able to support it. For example, a student who takes a year off without saving money may start university with debts and stress. There is also a risk of forgetting important knowledge before the first exams.",
        "In conclusion, I believe the advantages of a gap year outweigh the disadvantages when students use the time wisely. Work, travel and volunteering can build maturity and help young people choose the right course. However, they should plan their activities and keep some connection with study. With clear goals, a gap year can be a valuable step towards adult life."
      ], "279 words");


    const n0 = sample(7, "Working for yourself",
      "More and more people are choosing to be self-employed rather than work for a company. What are the advantages and disadvantages of being self-employed?",
      [
        "In the past, most people expected to work for one company for many years. Today, more people choose to become self-employed and run their own small business. This choice is not suitable for everyone, and it has both advantages and disadvantages.",
        "The main advantage is freedom. Self-employed people can decide their working hours, choose their clients and make their own decisions. They can also keep more of the profit if their business succeeds. For example, a photographer or graphic designer may work from home and look after their children during the day. In addition, self-employed workers often learn new skills quickly because they must manage every part of the business, from marketing to accounts.",
        "However, self-employment brings financial risk and stress. There is no guaranteed salary, so income can fall sharply when customers are few. Self-employed people also lose benefits such as paid holidays, sick pay and pensions, and they must pay for equipment and insurance themselves. For example, a shop owner may work seven days a week and still worry about paying rent. If the business fails, they may lose their savings. These pressures can affect family life and health.",
        "In conclusion, working for yourself offers independence and the chance to earn more, but it also brings insecurity and long hours. It suits people who can manage money well and do not mind taking risks. It is not the right choice for everyone. Governments can help by making tax rules simple and offering training and advice to new business owners. For many people, self-employment is rewarding but requires careful planning."
      ], "261 words");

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
        "Many cities are growing quickly as people move from rural areas in search of work and better services. This rapid growth creates serious problems, but governments can take steps to manage it.",
        "The most obvious problem is a shortage of housing. When many people arrive in a short time, rents rise and poor families may end up in crowded or unsafe homes. Traffic also becomes worse because roads cannot handle the extra cars, and air pollution increases. Public services such as schools, hospitals and water supplies may not be able to serve everyone. These problems affect the poorest people most. For example, a city that grows by thousands of people each year may find that its classrooms are full and its buses are always crowded.",
        "Governments can reduce these problems through careful planning. They should build affordable housing and improve public transport before new districts are developed. Planning rules can also encourage offices and factories to open in smaller towns, so that people do not all need to move to one big city. For example, a bus route that connects new suburbs to factories and markets helps workers reach their jobs without buying cars. Cities can also create parks and protect water supplies.",
        "In conclusion, fast urban growth causes housing shortages, traffic and pressure on public services. These problems are serious, but they can be managed with good planning. Governments should invest in affordable homes, reliable transport and local jobs. They should also listen to residents and plan for the future rather than waiting until problems become serious. With the right policies, growing cities can be safe and pleasant places to live."
      ], "272 words");

    const s1 = sample(1, "Household waste",
      "In many cities, the amount of waste produced by households is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "The amount of rubbish produced by households is rising in many cities. This creates pressure on land, water and public services. There are several causes of this problem, and governments and families can both take action.",
        "One main cause is the large amount of packaging used for food and other products. Many items are wrapped in plastic, cardboard and foil, and this material is thrown away immediately. Another cause is that goods are cheap enough to replace instead of repair. People often buy a new phone or kettle because repairing the old one costs almost as much. Busy lifestyles also encourage takeaways and ready meals, which create extra rubbish. For example, a family that orders food several times a week may throw away many plastic boxes and bags.",
        "Governments can reduce waste in several ways. They can require companies to use less packaging and charge a small fee for plastic bags. Recycling and separate food waste collections should be made easy, with regular collections and clear rules. Repair shops and second-hand markets can be supported so that people keep products for longer. For example, a city that provides a free repair centre may help hundreds of families fix furniture, clothes and small machines instead of throwing them away. Schools and advertisements can also teach people how to sort waste correctly.",
        "In conclusion, household waste is increasing because of too much packaging, cheap products and convenient lifestyles. Governments, companies and families must act together. Rules for companies, better recycling and support for repairs can reduce rubbish. Families can also buy only what they need and reuse bags and containers. These small changes, supported by sensible laws, will protect the environment."
      ], "279 words");

    const s2 = sample(2, "Traffic congestion",
      "Traffic congestion is becoming a serious problem in many large cities. What are the causes of this problem and what solutions can you suggest?",
      [
        "Traffic congestion is a serious problem in many large cities, especially during the morning and evening rush hours. It wastes time, increases pollution and makes daily life stressful. The main causes are clear, and there are practical solutions.",
        "One cause is the growing number of private cars in cities. As incomes rise, more families buy cars, and many people use them even for short journeys. Public transport is often slow, crowded or unreliable, so drivers prefer their own vehicles. Poor planning also plays a part. In many cities, offices and shops are concentrated in one centre, so thousands of workers travel in the same direction at the same time. For example, a single narrow road may carry all the traffic from several new housing areas, creating long queues every morning.",
        "To reduce congestion, governments should improve public transport and make it cheaper than driving. Frequent buses and trains, safe cycle lanes and reliable timetables can persuade people to change their habits. They can also charge drivers for entering busy areas at peak times and use the money for public transport. Companies can help by allowing workers to arrive earlier or later, or to work from home on some days. Better planning that places jobs and homes near each other will also reduce the need to travel.",
        "In conclusion, traffic congestion is caused by too many cars, poor public transport and poor city planning. Solutions must work together. Governments should provide attractive alternatives to the car and manage demand on busy roads. With better transport and smarter working arrangements, cities can become cleaner and easier to move around."
      ], "267 words");

    const s3 = sample(3, "Young people leaving rural areas",
      "In many countries, young people are leaving rural areas to live in cities. What problems does this cause and what solutions can you suggest?",
      [
        "In many countries, young people move from villages to cities in search of education and work. This trend helps some individuals, but it also causes serious problems for rural communities. Governments need to take action to keep these places alive.",
        "The main problem is that villages lose their youngest and most active residents. Schools and shops close because there are not enough customers, and buses and medical services may disappear. Older people are left alone, and farms and local businesses struggle to find workers. At the same time, cities must cope with more people and greater demand for housing. For example, a village whose young people have all moved away may have no primary school, so the few families left must travel a long way for education.",
        "Governments should create jobs and services in rural areas. Fast internet can allow people to work from home or sell products online. Support for farmers, small businesses and tourism can provide local income. Better bus and train links, mobile health clinics and online education can make village life easier. For example, a young person who can run a small online business from home may choose to stay in their hometown instead of moving. Training programmes can also help young people start farms or service businesses.",
        "In conclusion, young people leaving rural areas causes closed services, empty homes and loneliness among older residents. However, this trend is not impossible to change. Governments should invest in rural jobs, transport and technology. If villages offer good work and basic services, more young people will choose to stay and help their communities grow. This would reduce pressure on crowded cities as well."
      ], "275 words");

    const s4 = sample(4, "Childhood obesity",
      "In many countries, the number of children who are overweight is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "In many countries, more children are becoming overweight or obese. This is a serious public health problem because excess weight can lead to disease later in life. There are several causes, and schools, parents and governments all have a role in solving it.",
        "One cause is unhealthy food. Sugary drinks, sweets and fast food are cheap, easy to find and heavily advertised to children. Many families are busy, so they buy ready-made meals instead of cooking fresh food. Another cause is lack of exercise. Children now spend more time sitting at screens and less time running, walking or playing sport. Some neighbourhoods do not have safe parks or sports grounds. For example, a child who takes the bus to school, eats snacks while watching videos and never plays outside is more likely to gain weight.",
        "Schools and governments can take practical steps. Schools should provide healthy meals and regular physical education, and they should stop selling sugary drinks in canteens. Governments can tax sugary drinks, require clear food labels and limit advertisements for unhealthy food during children's programmes. Cities should build safe playgrounds and cycle paths. For example, a school that offers fruit at lunch and a football club after lessons can help children develop healthier habits. Parents can also cook simple meals at home and limit screen time.",
        "In conclusion, childhood obesity is caused mainly by poor diet and too little physical activity. It can lead to serious health problems and higher medical costs. Governments, schools and families must work together. Healthier food, more exercise and clearer information can protect children and help them grow into healthy adults."
      ], "269 words");

    const s5 = sample(5, "Loneliness among older people",
      "In many countries, older people are increasingly lonely. What problems does this cause, and what solutions can you suggest?",
      [
        "Many older people live alone or see few friends and family members during the week. Loneliness is a growing problem in many countries. It harms health and creates pressure on public services, but there are several ways to reduce it.",
        "Loneliness can seriously affect older people's physical and mental health. People who feel alone may lose interest in eating well, sleeping or taking exercise, and they may become depressed. Some may also avoid asking for help, so small health problems become serious. This increases visits to doctors and hospitals and makes it harder for older people to live independently. For example, an older man whose wife has died may spend days without speaking to anyone, and his health may get worse quickly.",
        "Solutions should help older people stay connected with others. Community centres can offer tea mornings, exercise classes, crafts and computer lessons. Good bus services and cheap taxis make it easier for older people to leave home and join activities. Volunteers and neighbours can visit those who cannot go out, and families should keep in regular contact by phone or visits. For example, a weekly lunch club at a local school can bring older residents together and help them make friends. These activities give people a reason to leave home and a chance to talk.",
        "In conclusion, loneliness among older people causes poor health and adds to the cost of medical care. Governments and communities should take it seriously. They should provide meeting places, transport and support for older residents. Families and volunteers can also play a simple but important role by visiting and calling. Regular contact can make later life happier and healthier."
      ], "275 words");


    const n0 = sample(7, "Plastic shopping bags",
      "In many countries, plastic shopping bags are a major source of rubbish. Why is this the case, and what can be done to reduce the problem?",
      [
        "Plastic shopping bags are used for only a few minutes, but they remain in the environment for hundreds of years. In many countries, they are a major source of rubbish. There are clear reasons for this problem, and several measures can reduce it.",
        "The main reason is convenience. Shops give out thin plastic bags for free, and customers do not need to remember a reusable bag. Plastic is light, strong and cheap, so shops prefer it to paper or cloth. Many people also use a new bag for every small purchase and throw it away at home. When bags are not collected properly, they block drains, pollute rivers and harm animals in the sea. For example, a plastic bag blown into a river can be eaten by fish or birds, causing injury or death.",
        "Governments can reduce plastic bag use by charging a small fee for each bag. This makes shoppers think before they take one and encourages them to bring their own bags. Some countries have banned very thin bags or require shops to sell strong reusable bags. Recycling points and clear bins also help, although prevention is better than recycling. For example, a small charge of a few cents can greatly reduce the number of bags handed out within a few months. Campaigns in schools can teach children to reuse bags and boxes.",
        "In conclusion, plastic shopping bags cause serious pollution because they are cheap, convenient and used only once. Governments should charge for bags, ban the thinnest ones and improve recycling. Shops should offer affordable reusable alternatives, and customers should keep bags at home for their next shopping trip. These measures can greatly reduce plastic waste and protect the environment."
      ], "283 words");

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
        "Digital technology has changed the way people work in offices, factories and shops. Emails, video calls and computer systems are now part of daily life. This change has affected communication and daily tasks, and further developments are likely in the future.",
        "The biggest change is in communication. Workers can send messages instantly to colleagues in other cities and hold meetings by video instead of travelling. This saves time and allows teams to work from different places. Technology has also changed how tasks are done. Machines and software now handle repetitive work such as sorting documents, checking accounts and scheduling shifts. For example, a factory worker can use a screen to check machine problems instead of walking around the building. However, some workers feel that email and messaging make it harder to switch off after work.",
        "In the future, developments such as artificial intelligence are likely to change work again. Computers may write simple reports, answer customers and organise data, so employees will need to check results and make decisions. More people may work from home or choose flexible hours. New jobs will appear in areas such as technology support and training, while some routine jobs may disappear. For example, a worker in a bank may spend less time filling forms and more time giving advice to customers. Governments and companies should provide training so that people can learn new skills.",
        "In conclusion, digital technology has made communication faster and changed many daily tasks, and artificial intelligence will bring further changes. These developments can make work more efficient and flexible. However, they also create risks of isolation and job loss. Employers should train staff and help them adapt, while workers should be ready to learn throughout their careers."
      ], "287 words");

    const s1 = sample(1, "Social media as a news source",
      "Many people now use social media as their main source of news. Why is this happening? Is it a positive or negative development?",
      [
        "Social media has become the main way many people get their news. They see headlines and short videos while checking messages, rather than buying a newspaper or watching the evening news. This change has several causes and, in my opinion, it is mostly a negative development.",
        "The main reason is speed and convenience. News spreads on social media within minutes, and people can read it on their phones wherever they are. It is also free, unlike many newspapers. Social platforms show stories that match a person's interests, so users see more of the topics they like. In addition, friends and family share links, which makes the news feel personal and trustworthy. For example, a short video of an event may reach millions of viewers before a newspaper has time to check the facts.",
        "However, this trend has serious problems. Social media companies do not always check information before it is shared, so false news and rumours spread quickly. People may see only opinions they already agree with, which makes society more divided. Many users read only headlines and never understand the full story. The move to free online news also reduces income for professional journalists, so serious reporting becomes harder to fund. For example, a fake story about a health cure can harm people who believe it and share it with their families.",
        "In conclusion, social media has become a popular news source because it is fast, free and easy to access. I believe it is mostly negative because false information spreads easily and serious journalism is weakened. Users should check the source before sharing a story, and schools should teach students how to judge online news. Social media can still provide useful information if people use it carefully."
      ], "289 words");

    const s2 = sample(2, "Countries becoming more alike",
      "Countries are becoming more and more similar because people are able to buy the same products anywhere in the world. Why is this happening? Is it a positive or negative development?",
      [
        "Today people can buy the same clothes, phones and food in many different countries. Cities around the world are also beginning to look similar. This change is happening very quickly. It has several causes and is mostly negative, although some benefits exist.",
        "The main cause is the power of international companies. Large brands sell their products in almost every country, and advertising makes these products seem popular and modern. The internet and television also spread the same films, music and fashion quickly. Cheap travel helps people see what is fashionable elsewhere and copy it. In addition, global trade makes it easier for companies to sell goods across borders. For example, a young person in one country may follow the same social media stars and want the same trainers as a teenager on the other side of the world.",
        "This similarity has some advantages. People can buy reliable products wherever they go, and shared culture can help travellers feel welcome and businesses operate more easily. However, the negative effects are more serious. Local traditions, languages and small shops may disappear when global brands take over. Every city can end up with the same chain stores and restaurants, so travel becomes less interesting. For example, a historic market may close when a large shopping centre opens nearby, and local crafts may be lost. People also lose knowledge of their own culture.",
        "In conclusion, countries are becoming more alike because of global companies, media, travel and trade. I believe this is mainly a negative development because it weakens local cultures and reduces variety. Governments should protect traditional crafts, local businesses and history. People can still enjoy global products, but they should value and support what makes their own country special."
      ], "287 words");

    const s3 = sample(3, "Home ownership",
      "In some countries, owning a home is more important than renting one. Why is this the case? Is it a positive or negative situation?",
      [
        "In some countries, owning a home is seen as a normal goal for adults, while renting is considered less secure. There are financial and social reasons for this attitude. I think home ownership is positive for individuals, but it can cause problems for society when it becomes the only option.",
        "The main reason is security. People want a place where they can live without fear that the owner will ask them to leave. Paying a mortgage also means that money goes towards an asset, whereas rent is gone forever. In many cultures, owning a house shows success and helps people feel settled. In addition, home owners can decorate, keep pets and stay in the same area for years. For example, a couple with children may prefer to buy a house near a good school so that the family can put down roots.",
        "However, this attitude can have negative results. When everyone wants to buy, demand for homes pushes prices up, so young people must borrow large amounts or wait years to start a family. People who cannot buy may feel like failures, and rental housing can become expensive and poor quality. The economy can also suffer when too much money is tied up in property instead of productive businesses. For example, a city where house prices rise much faster than wages may lose young workers to other places.",
        "In conclusion, home ownership gives people security and a valuable asset, but it should not be the only accepted path to a good life. A healthy housing market needs both affordable homes to buy and safe, well-managed homes to rent. Governments should build more housing and protect renters. This way, people can choose the option that suits their situation."
      ], "287 words");

    const s4 = sample(4, "Moving to the cities",
      "More and more people around the world are moving from the countryside to cities. Why is this happening? Is it a positive or negative development?",
      [
        "Around the world, more people are moving from the countryside to cities in search of a better life. This movement is caused mainly by work and education. In my view, it is a positive development, although cities must be planned well to avoid serious problems.",
        "The main reason for moving is employment. Farms need fewer workers because of machines, and many villages have few other jobs. Cities offer work in offices, factories, shops and services, often at higher pay. Cities also provide better education and healthcare, which parents value for their children. Young people may also be attracted by entertainment, universities and the chance to meet more people. For example, a teenager from a small village may move to a city to study at college and find a job that does not exist locally.",
        "This movement can be positive for both individuals and the economy. Migrants earn more money and send some of it home, and cities gain workers and new ideas. However, problems appear when too many people arrive too quickly. Housing becomes expensive, streets are crowded, and public services struggle. Villages may also lose young people and close their schools. For example, a city that expands without new bus services may suffer heavy traffic and air pollution. Good planning can reduce these problems.",
        "In conclusion, people move to cities mainly for jobs, education and services, and I believe this trend is mostly positive. It gives families better opportunities and helps the economy grow. However, governments must build affordable housing and public transport as cities expand. They should also support rural areas so that people can move by choice rather than necessity."
      ], "273 words");

    const s5 = sample(5, "Famous for being rich",
      "In many countries, people become famous simply because they are wealthy or because they appear on television. Why is this the case? Is it a positive or negative development?",
      [
        "In many countries, people become famous simply because they are rich or appear on television. They may be known for their lifestyle rather than for any real achievement. This trend has several causes and, in my opinion, it is mostly negative.",
        "The main cause is the way media and social networks work. Television programmes and online platforms need stories that attract attention, and the lives of wealthy people are entertaining to watch. Reality shows turn ordinary people into celebrities simply by putting them on screen. Social media rewards expensive clothes, cars and holidays, because these images get many likes and shares. For example, a young person with a wealthy family may gain millions of followers without doing anything useful. The public also enjoys reading gossip, so magazines and websites continue to report on these figures.",
        "This trend has a negative effect on society. It teaches young people to value money and attention more than hard work, kindness or skill. Fans may copy the spending habits of rich celebrities even when they cannot afford them. Such fame is also empty and can disappear quickly, which may leave celebrities unhappy or desperate for attention. For example, a teenager may buy expensive clothes to look like a rich star online instead of saving for education. Meanwhile, scientists, teachers and volunteers receive much less recognition.",
        "In conclusion, people become famous for wealth or television mainly because the media rewards attention and shocking lifestyles. I believe this is mostly negative because it promotes shallow values and encourages imitation of unhealthy habits. Media companies should give more attention to people who contribute to society, and viewers should think about who deserves to be admired. Parents and schools can also teach children to admire real achievements."
      ], "289 words");


    const n0 = sample(7, "Living longer",
      "In many countries, people are now living longer than ever before. Why is this happening? Is it a positive or negative development?",
      [
        "People in many countries are now living longer than ever before. Higher incomes, better medicine and improved living conditions explain this change. In my opinion, longer life is a positive development, but governments must plan for the needs of an older population.",
        "The main reason for longer lives is better healthcare. Vaccines, modern treatments and regular medical checks save people from diseases that were once deadly. Clean water and better sanitation also reduce illness, while improved food quality helps children grow healthy. In addition, fewer people smoke than in the past, and many exercise more. For example, a person who has a heart condition today can receive medicine and surgery that were not available fifty years ago. These improvements allow more people to reach old age.",
        "Longer life brings clear benefits. Older people can enjoy their families, continue hobbies and help care for grandchildren. Many also work or volunteer after retirement, which helps the economy and community. However, longer life creates challenges when extra years are unhealthy. Hospitals and carers face heavy costs, and some families struggle to look after elderly relatives. Pension systems become expensive when people live longer and there are fewer young workers to support them. For example, a government may need to raise the retirement age or spend more on care homes.",
        "In conclusion, people are living longer because of better medicine, cleaner environments and healthier habits. I believe this is a positive development, but it needs careful management. Governments should invest in healthy living, long-term care and fair pensions. The goal should be not only to add years to life but also to make those years healthy and active."
      ], "274 words");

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
