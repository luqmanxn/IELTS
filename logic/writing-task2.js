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
        "Many classrooms now use tablets and laptops alongside books. I believe this is a positive change, as long as teachers decide when and how the technology is used.",
        "The main benefit is that students can learn at their own speed. In a normal lesson, one teacher cannot help thirty students at the same time. A student who is stuck on a maths problem can watch a short explanation again, while a stronger student can try harder questions. Many apps also mark the work at once, so the teacher can see who needs help. For example, a child who misses a lesson because of illness can often catch up at home instead of falling behind the whole class.",
        "Tablets also make difficult topics easier to picture. A science video can show how a volcano erupts, and a map app can bring a geography lesson to life. However, technology can cause problems if it is not controlled. Games and social media are only a tap away, and some students find it harder to concentrate on a screen than on paper. Schools need clear rules about when devices can be used, and teachers should plan tasks that require students to think, not just watch or click.",
        "Overall, I agree that digital technology can improve learning, but only when it is used with a clear purpose. It gives students more practice and helps them understand new ideas. Schools should not use tablets simply because they are modern. Teachers should stay in control, and students should still read books, write by hand and take breaks from screens. With sensible limits, tablets are a useful tool rather than a distraction."
      ], "274 words");

    const s1 = sample(1, "More public transport",
      "Some people believe that the best way to reduce traffic in cities is to increase public transport. To what extent do you agree or disagree?",
      [
        "Traffic is getting worse in many cities, and some people argue that the best answer is to improve public transport. I agree with this view to a large extent, although buses and trains must be reliable enough to make people leave their cars at home.",
        "Public transport moves far more people in less space than private cars. One full bus can replace dozens of vehicles, which reduces jams and makes the streets safer for cyclists and pedestrians. It also cuts air pollution and noise. If a metro runs every few minutes and stops near where people live and work, many drivers will use it. For example, a worker who normally spends half an hour looking for parking may prefer a train that takes twenty minutes and costs less than a day of parking.",
        "However, simply adding more vehicles will not solve the problem. A bus that is always late or overcrowded soon loses passengers. Services need to run early in the morning and late at night, and routes should reach poorer suburbs as well as the city centre. Fares must also be affordable for families and students. In addition, governments can make driving less attractive in busy areas by charging for parking or for entering the centre. People will change their habits only when the bus or train is a practical alternative.",
        "To sum up, better public transport is the most effective way to reduce traffic, but only if it is planned well. It should be frequent, affordable and safe, with routes that match how people travel. If cities provide a good service and limit unnecessary car use, more people will choose public transport, and the roads will become less crowded."
      ], "281 words");

    const s2 = sample(2, "Advertising to children",
      "Some people think that all advertising aimed at children should be banned. To what extent do you agree or disagree?",
      [
        "Advertisements for sweets, toys and games are everywhere children look, from television to games and social media. Some people want all advertising aimed at children to be banned. I do not support a complete ban, though I believe strict limits are necessary.",
        "Young children often cannot tell an advertisement from ordinary content. A cartoon character who likes a toy can seem like a friend giving good advice, and many children ask their parents for the product again and again. This is especially worrying with sugary food or expensive items that stretch a family budget. For example, a child may see the same toy advert several times a week and become upset when it is not bought. Advertisers know how to attract attention, and young children are not ready to question their messages.",
        "Still, not every advertisement aimed at children is harmful. A notice about a library activity, a sports club or an educational website can help parents find useful things to do. A total ban would also be hard to enforce because adverts appear in games, videos and social media, often in ways adults do not notice. A fairer approach is to restrict adverts for unhealthy food during children's programmes and to make paid content clearly marked. Parents can also talk to their children about how advertising works.",
        "In my view, a complete ban goes too far. Children need protection from adverts that encourage unhealthy habits or pressure them to ask for expensive toys. Governments should set clear rules for television and online platforms, and companies should label advertising honestly. With sensible limits, children can be protected without losing helpful information about books, sport and learning."
      ], "276 words");

    const s3 = sample(3, "The end of print",
      "Some people believe that in the future nobody will buy printed newspapers or books because everything will be available to read online for free. To what extent do you agree or disagree?",
      [
        "Many people now read news and books on phones or laptops, and much online content is free. Some people think printed newspapers and books will eventually disappear. I disagree, because printed material still offers something that many readers value. Print may become less common, but it is unlikely to disappear.",
        "Digital reading has obvious advantages. News appears within seconds, a single device can hold hundreds of books, and people can read in poor light or while travelling. Online newspapers are also cheaper to produce than printed ones. However, free articles do not pay for serious reporting. Newspapers need money from advertising or subscriptions, and readers who want reliable news often accept paying for it. This shows that online content will not always be free, even if it is convenient.",
        "Print also has qualities that screens cannot copy easily. Many readers concentrate better on paper because there are no notifications or pop-ups. A printed book can be borrowed, given as a gift or kept on a shelf for years, and it never needs charging. Older readers, in particular, often enjoy holding a newspaper at breakfast. For example, many families still buy a weekend paper and keep favourite novels at home, even though they also use smartphones every day.",
        "In conclusion, I do not think printed newspapers and books will vanish completely. They may sell fewer copies, but they will continue to serve readers who value focus, ownership and a break from screens. Publishers should offer both paper and digital versions, so that people can choose what suits their reading habits. Each format has a place in modern life."
      ], "267 words");

    const s4 = sample(4, "Free university education",
      "Some people believe that university education should be free for all students, regardless of their family's income. To what extent do you agree or disagree?",
      [
        "In many countries, students leave university with large debts, while others never apply because they cannot afford the fees. I strongly agree that university education should be free for all students. Talent should not be limited by family income.",
        "Free tuition gives young people a fair start. A student from a poor family may be just as capable as a richer classmate, but fear of debt can push them towards a low-paid job instead of a degree. When fees are removed, more of these students can become doctors, teachers, engineers and nurses. For example, a hard-working teenager whose parents cannot pay for university could study medicine and later serve the same community. This also helps reduce the gap between rich and poor families.",
        "There are wider benefits for society too. Countries need educated workers to run hospitals, schools, businesses and public services, and graduates usually earn more and pay more tax. In that sense, the money spent on free university can come back to the government over time. Of course, free places are expensive, and the money has to come from taxes or from other budgets. That is a valid concern, but education is an investment that improves lives for decades.",
        "Overall, I believe university should be free for everyone. It gives students an equal chance and helps the country build the skills it needs. Governments must manage the cost carefully, but asking young people to take on huge debts is a worse choice. An educated population benefits the whole society, not only the students who attend university. This is one of the best ways to create real equality of opportunity."
      ], "271 words");

    const s5 = sample(5, "Free museums",
      "Some people think that museums and art galleries should be free to enter. To what extent do you agree or disagree?",
      [
        "Museums and galleries hold art, history and science that belong to everyone. Some people argue that entry should be free, while others say visitors should pay. I support free entry to permanent collections, although I accept that special exhibitions may need a ticket price. It is a small public cost for a wide cultural benefit.",
        "Free entry makes museums part of everyday life. Even a small charge can make a parent think twice about taking three children, or stop a student from visiting in the afternoon. Without tickets, families can drop in often, and school groups can plan trips more easily. A child who visits a museum may discover an interest in ancient Egypt, dinosaurs or painting simply because the door was open. Free museums also attract tourists, who spend money in local cafes and shops.",
        "Museums, however, are not free to run. They must pay staff, protect old objects, insure collections and maintain buildings. Large national museums usually receive public funding, but small local museums often struggle. Charging for special exhibitions is a reasonable compromise, especially when the show includes objects borrowed from abroad. Cafes, gift shops and voluntary donations can also provide income. The main collection should remain open to all, while visitors choose whether to pay extra for temporary shows.",
        "In conclusion, I believe permanent museum collections should be free. Culture should not belong only to those who can afford a ticket. At the same time, museums need stable income, so special exhibitions and donations are sensible. This balance keeps museums open to everyone while helping them care for the collections they hold. It also protects the future of our cultural heritage."
      ], "275 words");


    const n0 = sample(7, "Raising the driving age",
      "Some people think that the best way to improve road safety is to increase the minimum legal age for driving cars and motorbikes. To what extent do you agree or disagree?",
      [
        "Young drivers are involved in a high number of road accidents, and some people believe the best solution is to raise the minimum driving age. I agree only in part. Raising the age may help a little, but better training and testing would do far more to improve safety.",
        "There is a reason to be concerned about young drivers. They have less experience, so they may misjudge speed, panic in busy traffic or take risks to impress friends. A car full of teenage passengers can also distract a new driver. In some places, an older minimum age would delay the moment young people get behind the wheel and give them time to become more responsible. This is why raising the age by one or two years sounds attractive at first.",
        "Age, however, is not the same as maturity. Some eighteen-year-olds drive carefully, while some older drivers are careless or overconfident. The real problem is lack of practice and poor training. Governments should make driving lessons longer and let learners spend more time on motorways, country roads and in bad weather. New drivers could also face restrictions for a year, such as not carrying young passengers late at night. These measures give beginners the experience they need before they drive without limits.",
        "To sum up, raising the driving age is not the best way to improve road safety on its own. It may reduce accidents slightly, but it does not fix the main cause: inexperience. A stronger training system, a tougher test and temporary rules for new drivers would protect everyone more effectively. Governments should focus on these practical steps instead of simply changing the age on a licence."
      ], "278 words");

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
        "Governments often say they want both economic growth and a clean environment, but the two goals can conflict. Some people argue that growth must come first, while others believe the environment deserves priority. In my view, protecting the environment should come first, because people cannot enjoy jobs or wealth on a polluted planet.",
        "Supporters of rapid growth make a fair point. New factories and businesses create jobs, and the taxes they pay fund schools, hospitals and roads. In poorer countries, growth helps families move out of poverty and buy enough food. For example, a new factory can employ hundreds of people and support small shops around it. If governments add too many environmental rules too quickly, companies may leave or stop investing. For a poor country, that risk is real and cannot be ignored.",
        "Even so, the environment is the base of all economic activity. Farms need clean water and healthy soil, fishing communities need clean seas, and cities cannot function without safe air. Pollution causes illness, which also costs the economy through hospital bills and lost working days. Once a forest is cut down or a river is poisoned, repairing the damage can take decades and cost far more than the original project earned. It is therefore wiser to protect nature before the damage is done.",
        "In conclusion, I believe protecting the environment should be the first priority. Growth matters, but only if it can last. Governments should support clean energy, greener farming and businesses that use fewer resources. Poor countries also deserve help from richer nations so that they can develop without repeating old mistakes. A clean environment is not an obstacle to wealth; it is part of it."
      ], "281 words");

    const s1 = sample(1, "Vocational or humanities degrees",
      "Some people believe that universities should only offer courses that lead directly to employment. Others argue that subjects such as history, philosophy and literature are equally valuable. Discuss both views and give your own opinion.",
      [
        "Some people think universities should only teach practical courses that lead to a job. Others defend subjects such as history, literature and philosophy. In my opinion, both are needed. A university should prepare students for work, but it should also teach them how to think and live well.",
        "It is easy to see why vocational courses are popular. Courses in nursing, engineering, software or construction give students clear skills that employers need. Graduates often find work quickly and earn a stable income, and the country gets the trained workers it depends on. For example, a software graduate may join a technology company straight after finishing university, while a nursing graduate can begin work in a hospital. Without these courses, there would be serious shortages in essential services and industries.",
        "Humanities subjects are less direct, but they are just as valuable. History teaches students to examine evidence and understand why people make the choices they do. Literature develops empathy and clear writing, while philosophy trains the mind to ask difficult questions. These abilities are useful in law, teaching, management, journalism and politics. A manager who can write clearly and understand conflict will often do better than one who only knows technical procedures. Society also needs people who can preserve its culture and debate its future.",
        "Overall, universities should offer a wide choice, not only job-focused degrees. Vocational subjects keep the economy running, while the humanities help citizens think for themselves. Students can choose the path that fits their talents, and governments should support both. A good education system needs skilled workers and thoughtful people, so one type of course should not push out the other."
      ], "274 words");

    const s2 = sample(2, "Compulsory community service",
      "Some people think that unpaid community service should be a compulsory part of high school programmes. Others believe that students should concentrate on academic subjects. Discuss both views and give your own opinion.",
      [
        "Some high schools ask students to do unpaid work in their local area, and some people believe this should be compulsory for all teenagers. Others think students should spend that time on academic subjects. I support a short compulsory programme, because the benefits for students and the community are worth the small amount of time.",
        "Community service teaches lessons that exams cannot measure. Students learn to work with others, be on time and take responsibility for a task. They also meet people outside their normal circle, such as older residents or families facing hardship. For example, a student who helps at a food bank or a care home may see a side of life that textbooks never show. These experiences can make young people more confident, more caring and better prepared for work.",
        "However, academic study must not be pushed aside. Students already have lessons, homework and exams, and too many compulsory hours could leave them exhausted. The scheme should therefore be modest, perhaps a few hours each term, and schools should offer different activities. Teenagers could choose between helping at a library, cleaning a park, coaching younger children or supporting a local charity. Giving them a choice makes the work more meaningful than forcing everyone to do the same task.",
        "In conclusion, unpaid community service should be part of high school, but it should be limited and well organised. It builds character and strengthens local communities without taking too much time from study. Schools should listen to students when choosing activities, and the programme should be assessed fairly. A small requirement can teach teenagers that helping others is a normal part of adult life."
      ], "275 words");

    const s3 = sample(3, "Sports facilities and public health",
      "Some people think that the best way to improve public health is to increase the number of sports facilities. Others believe this has little effect and that other measures are needed. Discuss both views and give your own opinion.",
      [
        "In many countries, poor diet and inactive lifestyles are putting pressure on health services. Some people think the answer is to build more sports facilities, while others argue that facilities alone will not make people healthier. I believe more facilities can help, but they must be combined with education and other measures.",
        "Sports centres and parks do make exercise easier. In crowded cities, many people live in small flats with no garden, so a nearby playground or swimming pool gives children and adults somewhere to move. Cheap classes can introduce people to activities they would never try alone. For example, a community sports hall that offers evening badminton and dance sessions may attract people who dislike going to a gym. But a facility is useful only if it is safe, affordable and easy to reach.",
        "Exercise is only part of the picture, though. What people eat and how long they sit still also shape their health. Fast food and sugary drinks are often cheaper and quicker than cooking, and many children spend hours in front of screens. Schools can provide healthy meals and daily PE, while governments can limit adverts for unhealthy food and make walking and cycling safer. For example, a child who walks to school and has a healthy lunch will benefit even if their town has no large sports centre.",
        "Overall, I think sports facilities are useful but not enough on their own. They should be part of a wider public health plan. Governments should make healthy food cheaper, teach families about diet and keep parks and pavements in good condition. If these measures work together with accessible facilities, more people will be active and fewer will become ill."
      ], "282 words");

    const s4 = sample(4, "When to start school",
      "Some people believe that children should start formal education as early as possible, while others think they should begin later. Discuss both views and give your own opinion.",
      [
        "Parents often worry about when children should start formal education. Some believe an early start gives children a head start, while others think children should begin later. In my opinion, formal lessons should start around six or seven, after a good period of play-based preschool.",
        "An early start has some advantages. Small children can pick up letters, numbers and routines quickly, and school gives them a regular day. It also allows parents to return to work. In some homes, children have few books or learning toys, so an early place at school may give them extra support. For example, a four-year-old who attends a lively class may learn to recognise words before a child who stays at home.",
        "Yet small children learn best through play. At four or five, many find it hard to sit still and listen for long periods, and formal pressure can make them anxious or put them off school. Playing with others teaches them to share, wait their turn and solve problems, which are important skills for later lessons. Countries that begin formal school at six or seven often do very well, while still providing preschool care. This suggests that maturity matters more than an early start.",
        "In conclusion, I believe children should begin formal lessons later, after a strong preschool stage. Before six, they need play, language and social contact rather than worksheets and tests. Governments should invest in quality preschools so that all children get a good start. When formal schooling begins at the right age, children are more likely to stay confident and enjoy learning."
      ], "262 words");

    const s5 = sample(5, "Roads or public transport",
      "Some people think governments should spend more money on public transport, while others believe that building new roads is the priority. Discuss both views and give your own opinion.",
      [
        "Governments have limited money for transport, so they must decide whether to build new roads or improve public transport. Some people say roads are the priority, while others believe buses and trains deserve more funding. In my view, public transport should receive the larger share, because it moves more people and creates fewer problems.",
        "New roads can bring short-term relief. A wider road or a new bridge lets more cars pass, and delivery vehicles and emergency services travel more easily. For example, a new road to a growing suburb can cut journey times for thousands of drivers. However, extra road space often attracts extra cars. Within a few years, the traffic returns and the city has paid for a larger jam. Roads are expensive, and they also take land that could be used for houses or parks.",
        "Public transport offers a better long-term solution. A full train carries hundreds of passengers in the space taken by a few cars, so it reduces congestion and pollution at the same time. Buses and trams can run on existing streets, and cycle lanes can make short journeys easier. For example, if a city runs buses every ten minutes and sells cheap day tickets, many workers leave their cars at home. To be attractive, services must be clean, safe and reliable, and they must reach the areas where people live.",
        "In conclusion, I believe governments should spend more on public transport than on new roads. Roads still need repairs and safety improvements, but building more lanes rarely solves congestion for long. Better buses, trains and cycle paths help everyone, including people who cannot afford a car. This is the wiser use of public money."
      ], "280 words");


    const n0 = sample(7, "Choosing what to study",
      "Some people think that all university students should study whatever they like. Others believe that they should only be allowed to study subjects that will be useful in the future, such as science and technology. Discuss both views and give your own opinion.",
      [
        "At university, students choose a subject that will affect their whole working life. Some people think they should study whatever they enjoy, while others argue that only useful subjects such as science and technology should be allowed. I believe students should have freedom to choose, but they need honest advice about future jobs.",
        "Freedom of choice is important because interest drives success. Students who study a subject they care about often work harder and are more creative. A young person with a passion for history, art or languages may become an excellent teacher, designer or journalist. University is also a place where people learn to think, not just a training centre for one job. For example, a literature graduate may have strong writing skills that are useful in publishing, law or management. Forcing everyone into the same few subjects would waste that talent.",
        "However, students cannot ignore the job market. Some countries need more doctors, engineers and IT specialists, and public money pays for many university places. If too many graduates choose a course with few jobs, they may end up in debt and work outside their field. This is disappointing for them and wasteful for taxpayers. Schools and universities should therefore give students clear information about employment, salaries and future demand, so that their choices are realistic.",
        "Overall, I think students should be allowed to follow their interests, but with guidance. Interest keeps them motivated, while career advice helps them plan for financial stability. Governments can support important fields with grants or fee reductions instead of banning other subjects. In this way, students keep their freedom and society still gets the skilled workers it needs."
      ], "276 words");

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
        "Working from home has become normal for many office employees. Fast internet and video calls have made it possible to do most tasks outside the office. There are clear advantages for workers and companies, but there are also drawbacks that should not be ignored.",
        "The biggest benefits are time and flexibility. People no longer spend hours commuting, so they have more energy for work and family. They save money on transport, lunches and office clothes. For example, a parent can finish work at home and still collect the children from school. Some people also concentrate better without office interruptions. Employers benefit too, because they need smaller offices and can hire skilled workers from other cities. In many cases, workers feel trusted and are more loyal to the company.",
        "The disadvantages appear over time. Lonely employees miss casual conversations and find it harder to learn from colleagues. New workers may not understand the job quickly without someone nearby to ask. The line between work and home can also disappear, with people checking emails late at night. For example, a team that never meets face to face may misunderstand messages and argue over small things. Some homes are noisy or crowded, so not everyone has a suitable place to work. These problems can reduce motivation and teamwork.",
        "In conclusion, working from home is not perfect for everyone, but it can work well when it is managed carefully. A mixed arrangement is often best. Employees can work at home for focused tasks and come to the office for meetings and training. This gives people flexibility while keeping personal contact. Managers should also set clear hours so that workers can switch off at the end of the day."
      ], "284 words");

    const s1 = sample(1, "Monitoring staff online",
      "Some employers monitor their employees' emails and internet use at work. Do the advantages of this practice outweigh the disadvantages?",
      [
        "Some employers monitor company emails, internet use and computer activity during working hours. They say this protects the business, but others believe it damages trust. In my opinion, the disadvantages outweigh the advantages. A limited amount of security monitoring is fine, but watching every move is unnecessary.",
        "There are some valid reasons for checking computer use. Monitoring can reveal workers who spend most of the day on social media or shopping sites, and it can help companies protect private information. Banks, hospitals and government offices must be able to track who opens sensitive records. For example, if customer details are leaked, a computer log can show how the leak happened. In this sense, careful monitoring can prevent fraud and serious mistakes.",
        "The costs, however, are high. Workers who feel watched may become stressed and less willing to take responsibility. They may stop asking questions because every click is recorded. A culture of suspicion can push good employees to leave. Monitoring personal messages can also break privacy laws and upset staff. For example, a worker who takes a short break to read news may be punished in the same way as someone who steals data. That does not feel fair. Employers should protect security without treating everyone like a suspect.",
        "Overall, I believe the disadvantages of online monitoring outweigh the benefits. Companies should check for real risks, such as access to confidential files, and explain the rules clearly. They should not read personal messages or punish people for small, harmless breaks. Trust and fair treatment usually motivate employees more than constant watching, and a loyal team is better for the business in the long run."
      ], "274 words");

    const s2 = sample(2, "Living alone",
      "In many cities, more people are choosing to live alone than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "In many cities, more people live alone today than in the past, from young professionals to older widows. Some see this as a worrying trend, but I believe the advantages outweigh the disadvantages for most people. The benefits are not only personal; busy cities also need flexible housing for single people.",
        "For many, living alone brings freedom and confidence. People can arrange their day as they wish, keep their home as they like and invite guests without asking anyone. It also makes it easier to move for a job or study, because there is no need to find a flatmate at short notice. For example, a young person who moves to a big city for work can rent a small flat, learn to cook and take full responsibility for bills. These experiences help them become independent adults.",
        "The problems are real, though. Rent and bills must be paid by one person, which is hard on a low salary, and living alone can be lonely. This is especially true for older people whose partner has died or whose children live far away. For example, someone who works from home and lives alone may go days without a proper conversation. Long periods of loneliness can affect mental and physical health. Families and neighbours should therefore keep in touch with people who live alone.",
        "In conclusion, I believe living alone is mostly a positive choice. It gives people privacy, independence and control over their lives. Still, governments should keep housing affordable and provide community centres and social activities for those who feel isolated. With the right support, living alone can be a healthy and satisfying way to live."
      ], "275 words");

    const s3 = sample(3, "Cheap air travel",
      "These days it is much easier for many people to travel to different countries for tourism than in the past. Do the advantages of this trend outweigh the disadvantages?",
      [
        "Low-cost airlines have made foreign travel possible for many more people. Some see this as a wonderful change, while others worry about its effects. In my view, cheap air travel has more disadvantages than advantages today.",
        "The benefits are real. Cheap flights help families visit relatives in other countries, and they allow students to study or work abroad for a short time. Tourism brings income to hotels, restaurants and local guides, which is important for poorer regions. For example, a coastal town may depend on summer visitors for many jobs. Air travel can also broaden people's minds by letting them meet different cultures. For people who could never afford a traditional tour, a low-cost weekend trip is a rare chance to see another country.",
        "Yet the costs are growing. Planes release large amounts of greenhouse gases, and short flights are especially wasteful because take-off uses so much fuel. Many destinations now receive more tourists than they can manage. During peak seasons, beaches, water supplies and rubbish services are overloaded, and local rents can rise. In addition, cheap weekend breaks encourage people to fly more often for short stays. The damage to the environment is global, but the profits often go to a small number of companies.",
        "To sum up, I believe the disadvantages of cheap air travel outweigh the benefits. Flying links families and supports tourism, but it harms the planet and can spoil the places people visit. Governments should tax flights more fairly and invest in trains and other alternatives. People can still travel, but they should fly less often and stay longer when they do. This would protect both the environment and local communities."
      ], "276 words");

    const s4 = sample(4, "Shopping online",
      "More and more people now do their shopping online rather than in shops. Do the advantages of this trend outweigh the disadvantages?",
      [
        "Online shopping has grown quickly, and many people now buy everything from clothes to groceries through a phone. This trend brings clear benefits, though it also changes town centres and creates extra waste. In my opinion, the advantages outweigh the disadvantages for most shoppers.",
        "The convenience is hard to beat. People can compare prices, read reviews and order at any time of day without travelling. Home delivery is especially useful for busy parents, people with limited mobility and residents of remote areas. For example, an older person who finds it difficult to walk around a supermarket can have groceries brought to the door. Online sellers often charge less because they do not pay for a central shop, and customers can find products that local shops do not stock. These benefits save time and money.",
        "However, online shopping has hidden costs. Parcels arrive in vans and are wrapped in layers of plastic and cardboard, which adds to household rubbish and traffic. Small shops lose customers and close, leaving some high streets quiet and empty. Shoppers also return many items, and those return journeys create more pollution. For example, a customer who orders three sizes of the same dress may send two back, even though the extra delivery could have been avoided. Online buying can also tempt people to spend more than they planned.",
        "In conclusion, online shopping improves life for most people, but its problems should be managed. Shoppers can choose local sellers, combine deliveries and return items less often. Governments and companies should cut packaging and support town centres. With these changes, people can enjoy the convenience of the internet without harming local communities. It is a matter of balance rather than rejecting online shopping."
      ], "285 words");

    const s5 = sample(5, "A year off before university",
      "In some countries, young people take a year off between finishing school and starting university. Do the advantages of taking a gap year outweigh the disadvantages?",
      [
        "Many school leavers take a year off before university to work, travel or volunteer. Some parents worry that this delays their education, while others see it as a valuable experience. I believe a gap year is useful when the young person has a clear plan.",
        "A well-planned gap year helps students mature. After years of exams, many are tired and unsure what to study. Working for a few months teaches them to manage money, deal with managers and arrive on time. Volunteering or travelling can also open their eyes to other ways of life. For example, a student who works in a hospital or a community project may discover a career they had never considered. They may also return to study more focused and less likely to drop out.",
        "Without a plan, however, the year can be wasted. Some young people lose the habit of studying and struggle when lessons start again. Others spend months playing games, sleeping late or doing short jobs with no purpose. Travel is expensive, and not every family can afford it. For example, a student who takes a year off without saving may begin university with debts and anxiety. There is also a risk of forgetting important knowledge, especially in subjects such as mathematics and science.",
        "Overall, I believe the advantages of a gap year outweigh the disadvantages if it is used well. It can build independence, work skills and a clearer sense of direction. Young people should plan their year with goals, save money and keep up some study. Parents and schools can help them choose useful activities. With that support, a gap year becomes a step forward, not a lost year."
      ], "278 words");


    const n0 = sample(7, "Working for yourself",
      "More and more people are choosing to be self-employed rather than work for a company. What are the advantages and disadvantages of being self-employed?",
      [
        "More people than ever are choosing to work for themselves instead of taking a regular job. Self-employment can offer freedom, but it also brings risk. It is not a choice to make without careful thought.",
        "The biggest attraction is independence. Self-employed people choose their clients, set their own hours and keep the profits they earn. They can also work from home or combine work with family duties. For example, a photographer or hairdresser may build a small business with loyal customers and enjoy a flexible daily routine. Running a business also teaches practical skills, from dealing with customers to managing accounts. For some, the chance to follow their own ideas is worth far more than a secure salary.",
        "The risks are just as real. Income can change from month to month, and a quiet period may leave a family unable to pay bills. Self-employed workers usually receive no paid holiday, sick pay or pension, so they must plan for illness and old age themselves. They often work long hours and find it hard to switch off. For example, a cafe owner may open early, serve customers all day and still do the accounts at night. If the business fails, savings can be lost.",
        "In conclusion, working for yourself has strong advantages and serious disadvantages. It gives freedom and the possibility of higher earnings, but it also demands confidence, savings and long hours. Self-employment suits people who can manage money and accept uncertainty. Governments can help by simplifying tax rules and offering training, but individuals should think carefully before leaving a secure job."
      ], "262 words");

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
        "Many cities are expanding quickly as people leave the countryside for work and better services. This growth can bring energy and new business, but when it is too fast, it creates serious problems. Governments need to plan ahead.",
        "The most visible problem is housing. When thousands of people arrive in a short time, rents rise and poor families may end up in crowded rooms or informal housing. Roads and public transport struggle to cope, so journeys take longer and pollution increases. Schools and hospitals become overcrowded. For example, a city that gains a large new suburb without building extra buses or classrooms may see children studying in shifts and workers spending hours in traffic. The poorest residents often suffer most.",
        "Good planning can reduce the damage. Governments should build affordable housing and public transport before new areas are full. They can also encourage offices, factories and universities to open in smaller towns, so that people do not all need to move to one city. City authorities should protect water supplies, parks and land for food. For example, a bus route that connects new housing to factories and markets allows workers to travel without buying cars. Planning is cheaper than repairing the problem later.",
        "In conclusion, fast urban growth causes housing shortages, traffic and pressure on public services, but these problems are not unavoidable. With affordable homes, reliable transport and jobs in other regions, cities can grow in a healthy way. Governments should listen to local residents and invest before the pressure becomes a crisis. A well-planned city can offer a good life without becoming impossible to manage."
      ], "267 words");

    const s1 = sample(1, "Household waste",
      "In many cities, the amount of waste produced by households is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "Household rubbish is increasing in many cities. This adds pressure on landfills, pollutes water and makes streets unpleasant. Without action, the amount will keep growing. The causes are easy to recognise, and there are practical ways to reduce the problem.",
        "Much of the waste comes from packaging. Food is wrapped in plastic, cardboard and foil, and most of that material is thrown away within minutes. People also replace things instead of repairing them, because a new kettle or phone can cost less than a repair. Busy lives add to the problem, since takeaways and ready meals produce many boxes, bags and cups. For example, a family that orders dinner twice a week may throw away a large bag of packaging from just two meals. Cheap goods make it easy to buy more than we actually need.",
        "Governments can act on packaging and shopping habits. They can require companies to use less packaging and charge a small fee for plastic bags. Recycling should be simple, with regular collections and clear rules about separating paper, glass and food waste. Repair centres and second-hand markets can also help people keep goods longer. For example, a free repair cafe where volunteers mend clothes or small machines keeps useful items out of the bin. Schools can teach children how to sort rubbish at home.",
        "Overall, household waste is rising because of too much packaging, cheap products and busy lifestyles. Companies, governments and families all need to take responsibility. Rules can force companies to reduce waste, and councils can make recycling easier. Families can plan meals, buy fewer disposable items and reuse bags. These steps may seem small, but together they can make a real difference."
      ], "280 words");

    const s2 = sample(2, "Traffic congestion",
      "Traffic congestion is becoming a serious problem in many large cities. What are the causes of this problem and what solutions can you suggest?",
      [
        "Traffic jams are a daily frustration in many large cities. They waste fuel, cause pollution and take time away from families. The aim should be to move people, not just vehicles. The causes are not difficult to find, and the solutions need to work together.",
        "The number of private cars keeps rising as incomes grow, and many people use a car even for short trips. Public transport is often slow or unreliable, so drivers see no better option. City planning makes things worse when offices, schools and shops are concentrated in one centre. For example, a single road leading into the business district may carry traffic from several new housing estates, creating a queue every morning. A lack of safe cycle lanes and footpaths also discourages people from walking.",
        "To ease congestion, cities need attractive alternatives. Frequent buses and trains, affordable fares and safe cycling routes can persuade people to leave their cars. Employers can allow flexible start times or some days at home, so fewer people travel at the same hour. Governments can charge drivers for entering crowded areas and spend the money on public transport. Better planning can place new homes near jobs, schools and shops. For example, a direct bus lane can cut journey times and show drivers that public transport is faster than sitting in traffic.",
        "In conclusion, traffic congestion results from too many cars, weak public transport and poor planning. No single measure will solve it, but a combination can. Cities should invest in buses, trains and cycle paths, manage car use in busy areas and plan neighbourhoods so that people do not have to travel far. These changes improve air quality and make daily life less stressful."
      ], "283 words");

    const s3 = sample(3, "Young people leaving rural areas",
      "In many countries, young people are leaving rural areas to live in cities. What problems does this cause and what solutions can you suggest?",
      [
        "In many countries, young people move from villages to cities to study and find work. For the individuals, this may be a good choice. For rural communities, however, the loss of young residents creates serious problems.",
        "Villages with few young people begin to lose basic services. Schools close when there are not enough children, shops and buses disappear, and medical facilities become harder to reach. Older residents are left behind, while farms and small businesses cannot find workers. At the same time, cities face extra pressure on housing and public services. For example, a village whose only school closes may force the few remaining families to move as well, making the decline even faster. This decline can happen very quickly.",
        "Rural areas need real opportunities, not just sympathy. Reliable internet can let young people work from home, run online shops or study remotely. Governments can support farmers, local tourism and small businesses with loans and training. Better bus and rail services, mobile clinics and online courses can improve daily life. For example, a young person who can sell farm products online may build a business at home instead of leaving. Good services give young people a reason to stay. These measures cost money, but they are cheaper than letting whole communities disappear.",
        "In conclusion, young people leaving rural areas weakens local services and leaves older residents isolated, while cities become more crowded. Governments should invest in rural jobs, transport and technology. Schools and training centres should help young people learn skills that are useful locally. If villages offer decent work and basic services, some young people will stay, and others may return later to start families or businesses."
      ], "278 words");

    const s4 = sample(4, "Childhood obesity",
      "In many countries, the number of children who are overweight is increasing. What are the causes of this problem and what measures could be taken to solve it?",
      [
        "More children are becoming overweight, and this is worrying because many will carry health problems into adult life. Poor diet, lack of exercise and busy family routines are the main causes. Schools, parents and governments all have a part to play in solving the problem.",
        "Unhealthy food is everywhere. Sugary drinks, sweets and fast food are cheap and heavily advertised, and busy parents often choose ready meals because they are quick. At the same time, children spend more time sitting at screens and less time playing outside. Some streets are unsafe for cycling, and schools may offer only a few hours of sport each week. For example, a child who drinks sweet fizzy drinks every day, eats snacks after school and rarely runs around is much more likely to gain weight.",
        "Schools can make a difference by serving healthy lunches and banning sugary drinks from canteens. They should also provide regular PE and safe play areas. Governments can tax sugary drinks, require clear food labels and limit adverts for unhealthy food during children's programmes. Town planners should create parks and footpaths. For example, a school that starts a breakfast club and a football club can help children eat better and move more. Parents can support these efforts by cooking simple meals and limiting screen time.",
        "Overall, childhood obesity is caused by poor eating habits and too little activity. The answer must involve government policy, school practice and family choices. Healthier meals, clearer labels and more opportunities for exercise can protect children without taking away all treats. The goal should be to help every child grow up strong, active and confident."
      ], "270 words");

    const s5 = sample(5, "Loneliness among older people",
      "In many countries, older people are increasingly lonely. What problems does this cause, and what solutions can you suggest?",
      [
        "Many older people spend long periods alone, especially after retirement or the loss of a partner. Loneliness is not just a private sadness; it also affects health and puts pressure on medical services. There are practical ways to help older people stay connected.",
        "Older people who feel lonely often lose interest in cooking, sleeping and keeping active. They may become depressed and stop looking after themselves, so small illnesses turn into serious problems. They may also visit doctors more often because they have no one else to talk to. For example, an older woman whose friends have died may spend weeks without a proper conversation. Her health can decline quickly, even though what she needs most is company and a sense of purpose.",
        "Good solutions bring people together and make it easier to leave home. Community centres can run tea mornings, gentle exercise classes, craft groups and simple computer lessons. Reliable buses and affordable transport help older residents attend them. Volunteers and neighbours can visit those who cannot go out, and families should phone or call regularly. For example, a weekly lunch club at a local school gives older people a reason to get dressed, share a meal and make friends. Even a short visit can make a lonely week easier.",
        "In conclusion, loneliness among older people damages health and increases the cost of care. Governments and local communities should provide meeting places, transport and support services. Families also need to make time for regular contact. A friendly phone call or an invitation to lunch costs very little, but it can make a big difference to an older person's life."
      ], "270 words");


    const n0 = sample(7, "Plastic shopping bags",
      "In many countries, plastic shopping bags are a major source of rubbish. Why is this the case, and what can be done to reduce the problem?",
      [
        "Plastic shopping bags are used for a few minutes but can pollute the environment for centuries. In many countries they are one of the most common pieces of rubbish. The reasons are simple, and governments can reduce the problem with proven measures.",
        "Plastic bags are popular because they are cheap, light and convenient. Shops hand them out for free, and customers do not think about bringing their own. Many people accept a new bag even for one small item. When bags are thrown away, they blow into rivers, block drains and harm animals. For example, a bag carried by the wind into the sea can be mistaken for food by turtles or fish, causing injury or death. Rubbish collection also becomes more expensive when plastic fills bins.",
        "Governments can start by charging a small fee for each bag. When shoppers have to pay even a little, many bring reusable bags from home. Some countries have banned very thin bags or require shops to sell stronger ones that can be used many times. Better recycling bins and deposits for bottles can also reduce waste, though prevention is better. For example, a small charge has cut bag use sharply in several countries within a few months. Schools and advertising campaigns can teach children to reuse bags.",
        "In conclusion, plastic shopping bags cause serious pollution because they are cheap and used only once. A small charge, a ban on the thinnest bags and better recycling can make a big difference. Shops should sell affordable cloth or strong plastic bags, and customers should keep them by the door for the next trip. These simple habits protect rivers, seas and wildlife."
      ], "276 words");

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
        "Digital tools have changed almost every workplace, from offices and banks to factories and shops. Emails, video calls, cloud files and machine software now shape how people work. This has made many tasks faster, and further changes are likely in the coming years.",
        "Communication is one of the biggest changes. Workers can message colleagues in other cities, share documents instantly and join meetings by video. This saves travel time and allows teams to work from different places. Software has also taken over repetitive tasks such as checking accounts, sorting orders and arranging shifts. For example, a factory technician can see on a screen when a machine needs repair, instead of waiting for it to break down. However, some employees find it hard to switch off when work messages arrive at home in the evening.",
        "In the future, artificial intelligence is likely to handle more routine work. Computers may write simple reports, answer customer questions and organise large amounts of data. Workers will then spend more time checking results, solving unusual problems and talking to people. Some jobs may disappear, while new roles will appear in training, technology support and care. For example, a bank clerk may do less paperwork and more advice. Companies and governments should offer training so that workers can learn new skills and move into these roles.",
        "Overall, digital technology has made work faster and more flexible, and further changes will bring both opportunities and risks. The main challenge is to make sure that workers are not left behind. Employers should train staff and set clear rules about messages outside working hours. Workers should also be ready to learn new skills throughout their careers."
      ], "277 words");

    const s1 = sample(1, "Social media as a news source",
      "Many people now use social media as their main source of news. Why is this happening? Is it a positive or negative development?",
      [
        "Many people now get their news from social media rather than newspapers or television. They see headlines and clips while messaging friends or scrolling through their phones. This shift has clear causes, and I believe it is mostly a negative development.",
        "Speed and convenience explain the change. News reaches social platforms within minutes, and users can read it wherever they are. It costs nothing, while many newspapers charge for subscriptions. Friends and family share stories, which makes the news feel personal and reliable. Platforms also learn what each user likes and show more of the same. For example, a video of a protest may reach millions of people before a reporter has checked what actually happened. For busy readers, this is quicker than searching for a newspaper.",
        "The problems are serious, however. False stories and rumours spread quickly because many users share posts without checking them. People often see only opinions that match their own, which divides society and makes compromise harder. Short clips also encourage quick reactions instead of careful understanding. At the same time, free online news reduces the money available for professional journalism, so fewer reporters can investigate important issues. For example, a false health remedy can harm people who trust a post from a friend.",
        "In conclusion, social media has become a popular news source because it is fast, free and easy to use. I believe this is mainly negative, as false information spreads and serious reporting suffers. Users should check the source before sharing a story, and schools should teach students how to compare reports. Social media can still be useful for news if people read it carefully."
      ], "273 words");

    const s2 = sample(2, "Countries becoming more alike",
      "Countries are becoming more and more similar because people are able to buy the same products anywhere in the world. Why is this happening? Is it a positive or negative development?",
      [
        "In many cities today, people buy the same clothes, phones and food, wherever they live. High streets and media are becoming similar around the world. This trend has several causes, and I believe it is mostly negative, although it brings a few benefits.",
        "International companies are the main cause. Large brands sell the same products worldwide, and advertising makes them look modern and successful. The internet, films and television spread the same music and fashion within days. Cheap travel lets people see what is popular elsewhere, and global trade makes it easy to ship goods across borders. For example, a young person in one country may follow the same social media stars and want the same trainers as a teenager far away. Being able to buy familiar products is convenient, but it reduces choice.",
        "The loss of local character is the biggest problem. Small family shops cannot compete with global chains, and traditional crafts, songs and languages may disappear. City centres begin to look the same, which makes travel less interesting and weakens local pride. For example, a historic market may close when a large shopping centre opens nearby, and the skills of local craftspeople may be lost within a generation. Shared products can connect people, but they should not replace what makes each place special.",
        "In conclusion, countries are becoming more alike because of global companies, media, travel and trade. I believe this is mainly a negative development. Governments should protect local businesses, languages and traditions, and shoppers can support local producers. People can enjoy products from around the world without letting global brands erase their own culture. Variety is what makes the world interesting."
      ], "276 words");

    const s3 = sample(3, "Home ownership",
      "In some countries, owning a home is more important than renting one. Why is this the case? Is it a positive or negative situation?",
      [
        "In some countries, buying a home is seen as more important than renting, and people work for years to save a deposit. There are practical and cultural reasons for this. I think owning a home is positive for individuals, but it can create problems when it becomes the only goal.",
        "Security is the main reason. Owners cannot be asked to leave, and their monthly payment builds up an asset instead of disappearing as rent. Many people also want a place to pass to their children. In some cultures, owning a house is a sign of success or a requirement for marriage. For example, a young couple may choose a small flat near good schools so that their children can grow up in a stable neighbourhood. Owning also gives people freedom to decorate and keep pets.",
        "However, when almost everyone wants to buy, house prices can rise faster than wages. Young people then take on large debts, delay marriage or remain with their parents for years. Those who cannot buy may feel like failures, while rental housing can become expensive and insecure. The economy may also suffer when too much money is tied up in property instead of new businesses. For example, a city where prices rise much faster than pay may lose young workers to other regions.",
        "Overall, home ownership offers security and independence, so it is a good option for those who can afford it. But renting should also be respected and protected. Governments should build more affordable homes and set fair rules for landlords. People should be free to choose whether to buy or rent without feeling that one choice makes them a success and the other a failure."
      ], "281 words");

    const s4 = sample(4, "Moving to the cities",
      "More and more people around the world are moving from the countryside to cities. Why is this happening? Is it a positive or negative development?",
      [
        "In many parts of the world, people move from the countryside to cities in search of a better life. The main reasons are work, education and services. I believe this trend is mostly positive, although cities must be planned carefully to cope with rapid growth.",
        "Jobs are usually the main reason. Machines have reduced the need for farm labour, and many villages have few other employers. Cities offer work in offices, factories, shops and services, often at higher pay. They also have colleges, better hospitals and more opportunities for young people to meet others. For example, a teenager from a small village may move to study at college and find a job that would never be available at home. Migrants also send money back to their families, which helps rural areas.",
        "The move can benefit both individuals and the economy, but rapid growth creates problems. Housing becomes expensive, roads are crowded, and schools and hospitals struggle to keep up. Villages may lose young people and close their services. For example, a city that grows without new bus routes may suffer heavy traffic and poor air quality. Good planning can reduce these problems before they become serious. These problems are not caused by migration itself, but by weak planning and slow investment.",
        "In conclusion, people move to cities for jobs, education and services, and I believe this is mostly positive. It gives families more opportunities and helps the economy grow. However, governments must build affordable housing, public transport and schools as cities expand. They should also support rural areas so that people can choose where to live rather than being forced to leave."
      ], "272 words");

    const s5 = sample(5, "Famous for being rich",
      "In many countries, people become famous simply because they are wealthy or because they appear on television. Why is this the case? Is it a positive or negative development?",
      [
        "In many countries, wealthy people and reality television stars become famous without doing anything remarkable. They are known for their money or their lifestyle rather than for talent or hard work. This trend has several causes, and I believe it is mostly negative.",
        "The media are the main cause. Television programmes need viewers, and shows about the homes, holidays and arguments of rich people attract attention. Social media rewards expensive clothes, cars and luxury trips because such images receive many likes. Reality shows can turn ordinary people into celebrities almost overnight. For example, a young person from a wealthy family may gain millions of followers simply by posting pictures of a rich lifestyle. Magazines and websites then report on them because gossip sells.",
        "The effects on society are harmful. Young people may start to believe that money and fame are the most important goals, rather than kindness, skill or hard work. Some fans copy expensive spending habits they cannot afford. At the same time, scientists, teachers, nurses and volunteers receive much less attention even though they help society more. For example, a teenager may spend money on designer clothes to look like an internet celebrity instead of saving for university. Such fame can also disappear quickly and encourages shallow values.",
        "In conclusion, people become famous for wealth or television mainly because the media rewards attention and shocking lifestyles. I believe this is mostly negative because it promotes shallow values and distracts from real achievement. Media companies should give more space to people who contribute to society. Parents and schools can also teach children to admire hard work and kindness rather than money."
      ], "272 words");


    const n0 = sample(7, "Living longer",
      "In many countries, people are now living longer than ever before. Why is this happening? Is it a positive or negative development?",
      [
        "People in many countries are living longer than ever before. Better medicine, clean water, improved food and safer living conditions all explain this change. In my opinion, longer life is a positive development, but governments must prepare for the needs of an older population.",
        "The main reason is better healthcare. Vaccines, modern drugs and regular check-ups prevent or control diseases that once killed people early. Clean water and better sanitation reduce infection, and improved nutrition helps children grow strong. Fewer people smoke today, and many adults exercise more. For example, a person who suffers a heart attack today can receive medicine and surgery that was unavailable fifty years ago. These advances allow more people to enjoy a long retirement.",
        "Longer life brings clear benefits. Older people can spend time with grandchildren, continue hobbies and share knowledge with younger generations. Some also work or volunteer after retirement, which strengthens communities. However, extra years can be difficult if health is poor. Hospitals and carers face heavy costs, and adult children may struggle to look after elderly parents while working. Pension systems become expensive when fewer young workers support more retirees. For example, a government may need to raise the retirement age or spend more on care homes.",
        "In conclusion, people are living longer because of better medicine, cleaner conditions and healthier habits. I believe this is a positive development, but it must be managed carefully. Governments should invest in healthy living, long-term care and fair pensions. The aim should be not only to add years to life, but also to make those years healthy, active and comfortable."
      ], "265 words");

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
