document.currentScript.insertAdjacentHTML('beforebegin', `
<header><h1>Work Roulette</h1><div class="day"><p id="stats"></p><div class="bar"><div id="dayBar"></div></div></div><div class="tools"><nav aria-label="Main"><a href="#how">How to play</a></nav><button id="music"></button><input id="vol" type="range" min="0" max="1" step=".05" aria-label="Music volume"><button id="mute"></button></div></header>
`);
