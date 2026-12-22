document.currentScript.insertAdjacentHTML('beforebegin', `
<section id="stage">
  <canvas id="game" width="1280" height="800" role="img" aria-label="Western street with a gunslinger facing one outlaw per task"></canvas>
  <div class="view" id="idle"><p id="msg" aria-live="polite"></p><button class="big" id="shoot">Shoot</button></div>
  <div class="view" id="run">
    <p class="name" id="runName"></p><span id="clock"></span><small id="phase"></small>
    <div class="bar"><div id="arc"></div></div>
    <div class="row"><button class="ok big" id="done">Done</button><button id="pause"></button></div>
  </div>
  <div class="view" id="fail">
    <p class="name">Time’s up. <span id="failName"></span></p>
    <div class="row"><button class="ok" id="late">I finished it</button><button id="more">Give me 10 more minutes</button><button id="back">Send him back to town</button></div>
  </div>
</section>
`);
