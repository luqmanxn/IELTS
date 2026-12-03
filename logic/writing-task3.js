/* IELTS — Writing Task 3: a plain writing box with a live word count. */
(function (IELTS) {
  const { chips, note } = IELTS.h;

  function writingBox() {
    return `
  <h2>Writing box</h2>
  <p class="lead">Type a full answer here, under exam timing. The counter updates as you write, so you can see whether you have reached the minimum before you start checking.</p>
  ${chips(["Task 1 · 150 words", "Task 2 · 250 words", "Counts as you type"])}

  <div class="write-page">
    <div class="write-bar">
      <span class="write-label">Your answer</span>
      <span class="write-count" id="writeCount" aria-live="polite">0 words</span>
    </div>
    <textarea class="write-area" id="writeArea" spellcheck="true"
      placeholder="Start writing here…"></textarea>
    <p class="write-foot">Task 1: about 20 minutes, at least 150 words. Task 2: about 40 minutes, at least 250 words.</p>
    <div class="review">
      <button class="review-btn" type="button" hidden>Ask the examiner</button>
      <span class="review-hint" aria-live="polite"></span>
      <div class="review-out" aria-live="polite" hidden></div>
    </div>
  </div>
  ${note("<strong>Before you stop:</strong> read the question again, check every number and unit, and confirm that each paragraph has one job. A short answer scores lower than a clear one.")}`;
  }

  const writing = IELTS.sections.filter(function (sec) { return sec.id === "writing"; })[0];
  writing.levels.push({ id: "t3", name: "T3" });
  writing.groups.t3 = [
    { icon: "✍️", title: "Writing box", view: writingBox }
  ];
})(window.IELTS);
