/* IELTS — Pattern: a short, factual overview of the four papers. */
(function (IELTS) {
  const { tbl, chips, check } = IELTS.h;

  function patternWriting(){
    return `
  <h2>Writing</h2>
  <p class="lead">Sixty minutes, two tasks. Task 1 is a factual report on a visual; Task 2 is an argument essay worth about twice as much.</p>
  ${chips(["60 minutes", "2 tasks", "400+ words"])}

  ${tbl(["Task", "Time", "Words", "What you write"], [
    ["Task 1", "20 min", "150", "A report on a chart, table, map or process"],
    ["Task 2", "40 min", "250", "An essay answering a question"]
  ])}

  <div class="subhead">Both tasks are marked on</div>
  ${check([
    "<strong>Task Achievement / Response</strong> — every part of the question answered, with an overview or a clear position.",
    "<strong>Coherence and Cohesion</strong> — logical paragraphs and linking that reads naturally.",
    "<strong>Lexical Resource and Grammar</strong> — range and accuracy, not decoration.",
    "<strong>No opinion in Task 1</strong>, and no unanswered part of the Task 2 question."
  ])}`;
  }

  function patternReading(){
    return `
  <h2>Reading</h2>
  <p class="lead">Sixty minutes, 40 questions, three passages that get harder. There is no extra time to transfer answers.</p>
  ${chips(["60 minutes", "40 questions", "3 passages"])}

  ${tbl(["Passage", "Time", "Questions"], [
    ["Passage 1", "15–17 min", "13–14"],
    ["Passage 2", "20 min", "13–14"],
    ["Passage 3", "23–25 min", "13–14"]
  ])}

  <div class="subhead">Rules that decide marks</div>
  ${check([
    "<strong>One mark per question</strong>, with no negative marking — never leave a blank.",
    "<strong>Answers come from the passage</strong>, copied exactly; spelling counts.",
    "<strong>Respect the word limit</strong> — three words where two are allowed scores zero.",
    "<strong>False is not Not Given</strong> — False contradicts the text, Not Given is silence."
  ])}`;
  }

  function patternListening(){
    return `
  <h2>Listening</h2>
  <p class="lead">Thirty minutes of audio, 40 questions, four parts, each recording played once.</p>
  ${chips(["30 minutes", "40 questions", "4 parts", "Played once"])}

  ${tbl(["Part", "Format", "Context"], [
    ["Part 1", "Conversation", "Everyday social"],
    ["Part 2", "Monologue", "Everyday social"],
    ["Part 3", "Discussion, up to 4 speakers", "Academic"],
    ["Part 4", "Lecture", "Academic"]
  ])}

  <div class="subhead">Rules that decide marks</div>
  ${check([
    "<strong>Answers come in order</strong> inside each part, so a missed answer is a cue to move on.",
    "<strong>Spelling and units count</strong> — write £14.50, not 14.5.",
    "<strong>Read ahead</strong> in the pause before each part; that is where most marks are won.",
    "<strong>Write as you listen</strong> — there is no second playing."
  ])}`;
  }

  function patternSpeaking(){
    return `
  <h2>Speaking</h2>
  <p class="lead">Eleven to fourteen minutes, three parts, face to face and recorded. It tests communication, not knowledge.</p>
  ${chips(["11–14 minutes", "3 parts", "Recorded"])}

  ${tbl(["Part", "Time", "Format"], [
    ["Part 1", "4–5 min", "Questions on familiar topics"],
    ["Part 2", "3–4 min", "Cue card: 1 minute to prepare, 1–2 minutes to talk"],
    ["Part 3", "4–5 min", "Discussion of abstract issues"]
  ])}

  <div class="subhead">Rules that decide marks</div>
  ${check([
    "<strong>Answer, then extend</strong> — a reason or an example after every short answer.",
    "<strong>Notes are allowed</strong> in Part 2, and the examiner stops you at two minutes.",
    "<strong>Ask for repetition</strong> if you need it; it costs nothing.",
    "<strong>Never memorise</strong> — rehearsed answers are easy to hear and cap the band."
  ])}`;
  }

  IELTS.register({
    id: "pattern",
    name: "Pattern",
    label: "Pattern · Academic",
    levels: null,
    groups: {
      all: [
        { icon: "✍️", title: "Writing", view: patternWriting },
        { icon: "📖", title: "Reading", view: patternReading },
        { icon: "🎧", title: "Listening", view: patternListening },
        { icon: "🗣️", title: "Speaking", view: patternSpeaking }
      ]
    }
  });
})(window.IELTS);
