document.currentScript.insertAdjacentHTML('beforebegin', `
<section>
  <h2 id="count">Today’s tasks</h2>
  <form id="add">
    <input id="task" placeholder="Task" aria-label="Task" maxlength="80" required>
    <input id="mins" type="number" min="1" max="480" placeholder="60" aria-label="Minutes">
    <button>Add</button>
  </form>
  <ul id="list"></ul>
  <p class="note">Leave minutes empty for 1 hour. Every task gets 5 extra minutes of buffer. Keys: Space shoots or pauses, D marks done.</p>
  <button id="clear">Clear finished tasks</button>
</section>
`);
