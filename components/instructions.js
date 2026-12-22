document.currentScript.insertAdjacentHTML('beforebegin', `
<section id="how" aria-labelledby="howTitle">
  <h2 id="howTitle">How to play</h2>
  <ol>
    <li><b>Add your tasks.</b> Type a task and its minutes (1 to 480), then press Add. Empty minutes means 1 hour.</li>
    <li><b>Press Shoot.</b> Your gun picks one outlaw, and his timer starts with 5 extra minutes of buffer.</li>
    <li><b>Work on it.</b> You can pause each timer once.</li>
    <li><b>Press Done</b> when you finish, and the outlaw goes down.</li>
    <li><b>If time runs out,</b> mark it finished, take 10 more minutes, or send him back to town.</li>
  </ol>
  <p><kbd>Space</kbd> shoots or pauses. <kbd>D</kbd> marks the task done. Tasks are saved in this browser, and finished ones clear on a new day.</p>
</section>
`);
