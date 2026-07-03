// Shared header/footer/ticker rendering for all pages
const TICKER = [
  ["MAHINDI","+2.4%",1],["MPUNGA","-0.8%",0],["KAHAWA","+3.1%",1],["KOROSHO","+1.2%",1],
  ["ALIZETI","+0.6%",1],["MUHOGO","-0.3%",0],["PAMBA","+1.8%",1],["UFUTA","+2.0%",1]
];

function renderTicker(){
  const items = [...TICKER, ...TICKER].map(([n,c,u])=>
    `<span class="item"><span class="name">${n}</span><span class="${u?'up':'down'}">${c}</span></span>`
  ).join('');
  return `<div class="ticker"><div class="ticker-track">${items}</div></div>`;
}

function renderHeader(active){
  const link=(href,label,id)=>`<a href="${href}" class="${active===id?'active':''}">${label}</a>`;
  return `<header class="site">
    <div>
      <div class="logo">MKULIMA<span class="dot">HUB.</span></div>
      <div class="tag">Soko la Moja kwa Moja · Tanzania</div>
    </div>
    <nav class="main">
      ${link('index.html','Nyumbani','home')}
      ${link('marketplace.html','Soko','market')}
      ${link('sell.html','Uza','sell')}
      ${link('about.html','Kuhusu','about')}
      ${link('contact.html','Wasiliana','contact')}
    </nav>
  </header>`;
}

function renderFooter(){
  return `<footer>
    <div class="brand">MKULIMAHUB<span class="dot">.</span></div>
    <p class="desc">Miundombinu ya kidijitali kwa biashara ya mazao ya kilimo Tanzania.</p>
    <div class="cols">
      <div>
        <span class="h">Soko</span>
        <a href="marketplace.html">Bei za Mazao</a>
        <a href="marketplace.html">Usafirishaji</a>
        <a href="marketplace.html">Mikopo</a>
      </div>
      <div>
        <span class="h">Kampuni</span>
        <a href="about.html">Kuhusu Sisi</a>
        <a href="contact.html">Wasiliana</a>
        <a href="about.html">Sera ya Faragha</a>
      </div>
    </div>
    <div class="bot">
      <span>EST. 2024 · DAR ES SALAAM</span>
      <span class="live">● SOKO LIPO WAZI</span>
    </div>
  </footer>`;
}

function mountLayout(active){
  const top = document.getElementById('top');
  const bot = document.getElementById('bot');
  if(top) top.innerHTML = renderTicker() + renderHeader(active);
  if(bot) bot.innerHTML = renderFooter();
}
