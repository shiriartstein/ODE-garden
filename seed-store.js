// Also used by the offline catalogue editor. An explicit shelf always wins.
const gardenShelfLabels = {
  simple:'Simple examples', other:'Other examples', variations:'Variations', exam:'From exam'
};
function gardenShelfOf(seed) {
  if (Object.hasOwn(gardenShelfLabels,seed.category) || ['custom','mystery'].includes(seed.category)) return seed.category;
  if (seed.category === 'first') {
    if (['logistic','decay','oscillator','exponential-growth','prescribed-velocity'].includes(seed.id)) return 'simple';
    if (['harvest','terminal-velocity','damped-spring','damped-pendulum'].includes(seed.id)) return 'variations';
  }
  return 'other';
}

// These are self-contained investigations. Each final identification specifies
// enough assumptions or candidates to determine the law from the clues.
const gardenMysteries = [
  {
    id:'unknown-01',title:'Growth toward one',equation:'ẋ = 2x(1 − x)',
    meaning:'This logistic model has carrying capacity 1. The factor 2 sets its time scale.',
    equilibria:'The equilibria are 0 and 1. Positive solutions near 0 move away from it and positive solutions near 1 move toward it.',
    portrait:'The arrows point left for x < 0, right for 0 < x < 1 and left for x > 1.',
    questions:[
      {prompt:'Two samples start at 0.8 and 1.2. The first rises toward 1 and the second falls toward 1. Which pair of arrows matches these observations?',
       choices:['Left at 0.8 and right at 1.2.','Right at 0.8 and left at 1.2.','Right at both points.'],answer:1,
       explanation:'An increasing sample moves right on the phase line. A decreasing sample moves left.'},
      {prompt:'The rate is a quadratic polynomial in x. Samples started at 0 and 1 stay there. Which expression could give the rate, with a positive constant a?',
       choices:['a x(1 − x)','a (1 − x)²','a x(x − 1)'],answer:0,
       explanation:'The steady samples give both roots. The positive slope at 0.8 determines the sign between them.'},
      {prompt:'One last measurement gives ẋ = 1/2 at x = 1/2. Which equation is inside the packet?',
       choices:['ẋ = x(1 − x)','ẋ = 4x(1 − x)','ẋ = 2x(1 − x)'],answer:2,
       explanation:'At x = 1/2 the rate is a/4. Thus a = 2, and the packet contains a logistic equation.'}
    ]
  },
  {
    id:'unknown-02',title:'Relaxation toward two',equation:'ẋ = 2 − x',
    meaning:'A quantity relaxes toward a fixed ambient level of 2 at a rate proportional to the remaining difference.',
    equilibria:'The unique equilibrium is 2. It attracts every initial value.',
    portrait:'The arrows point right below 2 and left above 2.',
    questions:[
      {prompt:'A sample released at 2 stays still. Another released at 5 moves left. What can you already put on the phase line?',
       choices:['An equilibrium at 5.','Left-pointing arrows everywhere.','An equilibrium at 2 and a left-pointing arrow at 5.'],answer:2,
       explanation:'A constant sample marks an equilibrium. The second sample gives a direction at its starting point.'},
      {prompt:'The rate depends affinely on x. At x = 2 it is zero, and at x = 5 it is negative. What does this predict at x = 1?',
       choices:['A positive rate.','A zero rate.','A negative rate.'],answer:0,
       explanation:'The graph of rate against state is a descending straight line through (2, 0). At x = 1 it lies above the axis.'},
      {prompt:'At x = 0 the measured rate is 2. Which equation fits all three observations?',
       choices:['ẋ = 4 − 2x','ẋ = 2 − x','ẋ = 2 + x'],answer:1,
       explanation:'The line through (0, 2) and (2, 0) has slope −1. Its value at x is 2 − x.'}
    ]
  },
  {
    id:'unknown-03',title:'The harmonic oscillator',equation:'ẋ = y,  ẏ = −x',
    meaning:'An ideal unit spring exchanges kinetic and potential energy as it oscillates.',
    equilibria:'The origin is the only equilibrium. It is a stable center.',
    portrait:'Nonzero states travel clockwise on circles about the origin, taking 2π units of time per turn.',
    questions:[
      {prompt:'A moving point traces a circle centered at the origin. Which quantity must stay constant on that path?',
       choices:['x + y','x² + y²','x − y'],answer:1,
       explanation:'The quantity x² + y² is the square of the distance to the center.'},
      {prompt:'At the rightmost point (1, 0), the point moves downward. Which way is it turning?',
       choices:['Clockwise.','Counterclockwise.','It must be at rest.'],answer:0,
       explanation:'On a circle, the downward tangent at its rightmost point is the clockwise direction.'},
      {prompt:'All circles rotate rigidly with the same constant angular speed. A half-turn takes π time units. Which system fits?',
       choices:['ẋ = −y,  ẏ = x','ẋ = 2y,  ẏ = −2x','ẋ = y,  ẏ = −x'],answer:2,
       explanation:'A half-turn covers π radians in π time units. Unit clockwise rotation has velocity (y, −x).'}
    ]
  }
].map(seed=>({...seed,category:'mystery',price:1,source:'Mystery packet'}));

// One record holds the bag, planting positions, and discoveries for the new seeds.
// Built-in lessons keep their existing progress keys for compatibility.
function mountSeedStore(art) {
  const storageKey = 'odeGardenSeedBagV1';
  const builtIns = ['logistic', 'decay', 'oscillator'];
  const observations = [
    'Identify the state variables and the order of the equation. What does the state describe?',
    'Which states can remain constant for all time? Explain how you found them.',
    'Describe the motion from two different initial states. How would you sketch or compare the solutions?'
  ];
  const startingCoins = 4;
  let state = {owned: {}, custom: [], view: 'garden'};
  if (!practice) {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && saved.owned && Array.isArray(saved.custom)) state = saved;
    } catch { canSave = false; }
  }
  const list = () => [...window.gardenSeedCatalog, ...state.custom, ...gardenMysteries];
  const get = key => list().find(seed => seed.id === key);
  const owned = key => Object.hasOwn(state.owned, key) ? state.owned[key] : null;
  const inBag = () => list().filter(seed => owned(seed.id)?.spot === null);
  const planted = () => list().filter(seed => Number.isInteger(owned(seed.id)?.spot));
  const emptyRecord = paid => ({paid, spot: null, learned: 0, answers: []});
  const advanced = seed => builtIns.includes(seed.id) ? Math.max(0, progress[builtIns.indexOf(seed.id)]) : owned(seed.id)?.learned || 0;
  const maximum = seed => builtIns.includes(seed.id) ? total(builtIns.indexOf(seed.id)) :
    seed.category === 'custom' ? observations.length : seed.questions.length;
  function saveBag() {
    if (!practice) try { localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch { canSave = false; }
  }
  function balance() {
    return Object.values(state.owned).reduce((coins, item) => coins + item.learned - item.paid, startingCoins);
  }
  function firstFree() {
    const used = new Set(planted().map(s => owned(s.id).spot));
    let position = 0;
    while (used.has(position)) position++;
    return position;
  }
  // Seed IDs are stable across catalogue edits. Import each pre-store tree only once.
  const alreadyVisited = !!Object.keys(state.owned).length;
  for (const [i, key] of builtIns.entries()) {
    if (progress[i] < 0) continue;
    if (!owned(key)) {
      const record = emptyRecord(0);
      const old = art.previousLayout.slots?.[i];
      record.spot = Number.isInteger(old) && old >= 0 && old < 6 &&
        !planted().some(seed => owned(seed.id).spot === old) ? old : firstFree();
      state.owned[key] = record;
    }
    owned(key).learned = Math.max(owned(key).learned, progress[i]);
  }
  if (!alreadyVisited && art.previousLayout.view === 'cards') state.view = 'cards';
  saveBag();

  let mode = '', page = 0, selection = null, relocate = false, notice = '';
  const byId = id => document.getElementById(id);
  const escape = value => safe(String(value ?? ''));
  const variant = seed => {
    const index = list().findIndex(s => s.id === seed.id);
    return Math.max(0, index) % 3;
  };
  const drawing = seed => art.tree(variant(seed), advanced(seed), Math.max(1, maximum(seed)));
  const sealed = seed => seed.category === 'mystery' && advanced(seed) < maximum(seed);
  const title = seed => sealed(seed) ? 'Unknown seed' : builtIns.includes(seed.id) ? lessons[seed.id].title : seed.title;
  const formula = seed => sealed(seed) ? '?' : builtIns.includes(seed.id) ? lessons[seed.id].eq : seed.equation;
  const equation = seed => '<bdi class="marketFormula" dir="ltr">' + escape(formula(seed)) + '</bdi>';
  const coin = '<span class="gardenCoin" aria-hidden="true">✿</span>';
  const action = (verb, label, key = '', style = 'primary', disabled = false) =>
    '<button type="button" class="' + style + '" data-market="' + verb + '" data-key="' +
      escape(key) + '"' + (disabled ? ' disabled' : '') + '>' + label + '</button>';
  const note = () => '<p role="status" class="marketMessage">' + escape(notice) + '</p>';
  const noStorage = () => canSave ? '' : '<p role="status">Progress is available only until you reload this page.</p>';
  const toolbar = document.querySelector('nav .links');
  const storeButton = document.createElement('button');
  storeButton.id = 'seedStore'; storeButton.className = 'link'; storeButton.textContent = 'Seed store';
  toolbar.prepend(storeButton);
  function reward() {
    let badge = byId('gardenReward');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'gardenReward'; badge.setAttribute('role','status');
      document.body.append(badge);
    }
    badge.textContent = '+1 garden coin';
    badge.hidden = false;
    clearTimeout(reward.timer);
    reward.timer = setTimeout(() => { badge.hidden = true; }, 2600);
  }
  const baseShow = show, baseSave = save, oldNotes = notes;
  show = function(content, tab) {
    mode = '';
    storeButton.classList.remove('active');
    baseShow(content, tab);
  };
  save = function() {
    baseSave();
    for (const [i, key] of builtIns.entries()) {
      if (owned(key) && progress[i] > owned(key).learned) { owned(key).learned = progress[i]; reward(); }
    }
    saveBag();
  };
  function screen(content, name) {
    show(content, name === 'store' ? 'store' : 'garden');
    mode = name;
    storeButton.classList.toggle('active', name === 'store');
  }
  // The packet label is live type so edited equations also work on the shelf.
  function shortName(seed) {
    const names = {
      'Logistic growth':'Logistic equation',
      'A prescribed velocity':'Prescribed velocity',
      'Logistic growth with harvest':'Harvested logistic',
      'The pendulum with friction':'Damped pendulum',
      'An oscillator with a decaying coordinate':'Power oscillator',
      'Two powers in the plane':'Planar powers'
    };
    return names[title(seed)] || title(seed).trim().split(/\s+/).slice(0,3).join(' ');
  }
  function packetFace(seed) {
    const hue = sealed(seed) ? 2 : list().findIndex(s => s.id === seed.id) % 5;
    const lines = formula(seed).split(/,\s*(?=[^,]*=)/).map(line =>
      '<span>' + escape(line.trim()) + '</span>').join('');
    return '<span class="paperEnvelope ink' + hue + (formula(seed).length>20?' longLabel':'') + '"><span class="packetSeal"></span>' +
      '<span class="packetPrint" aria-hidden="true">' + botanicalPrint(hue) + '</span>' +
      '<bdi class="packetEquation" dir="ltr">' + lines + '</bdi><span class="packetFold"></span></span>';
  }
  function botanicalPrint(hue) {
    // Small botanical printer's devices in the style of the garden illustrations.
    const sprigs = [
      '<path d="M35 53Q40 36 35 16M37 38Q21 37 16 23Q32 22 37 38ZM37 29Q39 17 52 14Q53 26 37 29Z"/>',
      '<path d="M26 54Q34 36 46 16M34 37Q18 33 23 20Q35 24 34 37ZM38 30Q51 34 57 22Q44 18 38 30ZM44 20Q40 9 49 5Q54 15 44 20Z"/>',
      '<path d="M35 54Q38 35 31 15M36 41Q22 43 15 31Q30 28 36 41ZM35 33Q46 31 51 20Q37 19 35 33ZM33 22Q20 19 21 9Q32 10 33 22Z"/>',
      '<path d="M32 53Q30 36 40 16M32 42Q17 39 14 24Q29 27 32 42ZM34 33Q52 34 56 21Q42 20 34 33ZM38 21Q33 11 41 5Q47 12 38 21Z"/>',
      '<path d="M32 54Q38 37 40 14M36 39Q19 37 15 27Q27 25 36 39ZM39 29Q51 27 53 15Q41 15 39 29ZM40 17Q30 15 30 6Q40 6 40 17Z"/>'
    ];
    return '<svg viewBox="0 0 70 58" focusable="false" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
      sprigs[hue] + '<path d="M15 52q7 2 12 0m14 0q6 1 12-1" opacity=".5"/></g></svg>';
  }
  function packetButton(seed, verb, pressed = false) {
    return '<button type="button" class="packetButton" data-market="' + verb + '" data-key="' + escape(seed.id) +
      '" aria-label="' + escape(sealed(seed) ? 'Unknown seed' : formula(seed)) + '" aria-description="' + escape(shortName(seed)) + '" aria-pressed="' + pressed + '">' +
      packetFace(seed) + '<span class="packetTip" aria-hidden="true">' + escape(shortName(seed)) + '</span></button>';
  }
  function toteArt(count) {
    const peeking = count ? '<g stroke="#a78e5d" stroke-width="1">' +
      (count > 1 ? '<path d="m111 89 4-34 37 5-4 34Z" fill="#ddca99"/><path d="m117 60 31 4" fill="none"/>' : '') +
      '<path d="m65 87-4-32 42-6 5 37Z" fill="#f4e5bf"/><path d="m64 60 37-5m-25 18 16-2" fill="none"/></g>' : '';
    return '<svg class="toteArt" aria-hidden="true" focusable="false" viewBox="0 0 214 172">' +
      '<ellipse cx="110" cy="155" rx="86" ry="7" fill="#65482c" opacity=".13"/>' +
      '<path d="M89 78C85 18 128 11 136 73" fill="none" stroke="#765038" stroke-width="9"/>' +
      '<path d="M89 78C85 18 128 11 136 73" fill="none" stroke="#ac8055" stroke-width="5"/>' +
      '<path d="m26 78 23-14 121-6 17 16-23 16Z" fill="#58745d" stroke="#3a5543" stroke-width="2"/>' +
      '<path d="m39 77 16-9 108-6 12 10-26 10Z" fill="#263f34"/>' + peeking +
      '<path d="m26 77 132 1 29-6-6 73-26 10-122-6Z" fill="#76907a" stroke="#3c5949" stroke-width="2"/>' +
      '<path d="m157 80 29-7-6 71-26 9Z" fill="#496a55"/><path d="m175 83-6 48 10 12" fill="none" stroke="#628069" stroke-width="2"/>' +
      '<path d="m27 77 131 1 28-7-1 12-27 7-130-3Z" fill="#90a38a" stroke="#506d56" stroke-width="1.5"/>' +
      '<path d="m32 86 124 3m-119 53 113 6" stroke="#c9c7a1" stroke-dasharray="3 3" fill="none"/>' +
      '<path d="M56 93C46 15 104 4 114 91" fill="none" stroke="#694c37" stroke-width="9"/>' +
      '<path d="M56 93C46 15 104 4 114 91" fill="none" stroke="#b38a60" stroke-width="5.4"/>' +
      '<path d="m51 86 9-1 2 21-9 1Zm58-1 9-1 3 21-10 1Z" fill="#a88056" stroke="#76553a"/>' +
      '<g fill="#e6ce8b" stroke="#725d3a"><circle cx="57" cy="100" r="2"/><circle cx="115" cy="99" r="2"/></g>' +
      '<path d="m69 112 44 1-1 24-18 6-23-8Z" fill="#809881" stroke="#59775e"/>' +
      '<path d="m73 116 36 1-1 16-14 5-19-6Z" fill="none" stroke="#c1c4a0" stroke-dasharray="2 3"/>' +
      '</svg>';
  }
  function card(seed) {
    const inSoil = Number.isInteger(owned(seed.id)?.spot);
    return '<div class="collectionItem">' + (inSoil ? action('inspect',drawing(seed) + equation(seed),seed.id,'collectionTree') :
      packetButton(seed,'choose')) + '</div>';
  }
  function customForm() {
    return '<form id="makeSeed" class="marketForm"><label>Equation or system<input required name="equation" maxlength="220" dir="auto" placeholder="ẋ = x − x³"></label>' +
      '<label>Short name<input required name="name" maxlength="64" placeholder="Cubic flow"></label>' +
      '<button class="shopSecondary">Make packet</button><p role="status"></p></form>';
  }
  let picked = null;
  let mysteryOffer = null;
  function mysteryOnShelf() {
    if (gardenMysteries.some(s=>owned(s.id) && sealed(s))) return null;
    if (mysteryOffer && !owned(mysteryOffer.id)) return mysteryOffer;
    const remaining=gardenMysteries.filter(s=>!owned(s.id));
    mysteryOffer=remaining[Math.floor(Math.random()*remaining.length)] || null;
    return mysteryOffer;
  }
  function openShelf(key,label,stock) {
    let packets=stock.map(seed=>packetButton(seed,'pick',seed.id===picked)).join('');
    if (key==='custom') {
      packets+='<button type="button" class="packetButton blankPacket" data-market="makePacket" aria-label="Make your own packet">'+
        '<span class="paperEnvelope"><span class="packetSeal"></span><span aria-hidden="true">+</span><span class="packetFold"></span></span></button>';
    }
    const empty=key==='mystery' ? (gardenMysteries.every(s=>owned(s.id) && !sealed(s)) ?
      'All mysteries solved.' : 'Identify your packet to unlock the next mystery.') : 'All packets collected.';
    return '<section class="openShelf" aria-labelledby="shelf-'+key+'"><h2 id="shelf-'+key+'">'+escape(label)+'</h2>'+
      (packets?'<div class="woodShelves">'+packets+'</div>':'<p class="bareShelf">'+empty+'</p>')+'</section>';
  }
  function store(keepScroll = false) {
    const savedY = window.scrollY;
    const count = inBag().length;
    const stock=list().filter(s=>s.category!=='mystery' && !owned(s.id));
    const offer=mysteryOnShelf();
    const display=Object.entries({...gardenShelfLabels,mystery:'Surprise me!',custom:'My equation'}).map(([key,label])=>
      openShelf(key,label,key==='mystery' ? (offer?[offer]:[]) : stock.filter(seed=>gardenShelfOf(seed)===key))).join('');
    screen('<section class="market"><div class="storeSign"><h1>Seed store</h1><span class="till">' + coin + ' ' + balance() + ' coins</span></div>' +
      '<div class="storefront"><div class="shopAwning" aria-hidden="true"></div><div class="shopInterior">' +
      '<div class="shopLayout"><div class="stockroom openShelves">'+display+'</div>' +
      '<aside class="counter"><div class="bagDock"><button type="button" id="dropBag" data-market="useBag" class="bagTarget" aria-label="Open my bag">' +
      toteArt(count) + '<span class="bagCaption">My bag <span>' + count + '</span></span></button>' +
      '<p id="bagHint" role="status"></p></div></aside></div></div></div>' + noStorage() + '</section>', 'store');
    if (keepScroll) window.scrollTo(0,savedY);
    updatePicker();
  }
  function makePacket() {
    dialog('My equation',customForm());
    const form=byId('makeSeed');
    form.onsubmit=event=>{
      event.preventDefault();
      const name=form.elements.name.value.trim(), eq=form.elements.equation.value.trim();
      if (!name || !eq) { form.querySelector('p').textContent='Enter an equation and a short name.'; return; }
      const id='my-'+(globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2));
      state.custom.push({id,title:name,equation:eq,category:'custom',price:0,source:'My equation',meaning:'',questions:[]});
      saveBag(); picked=id; notice=''; art.sheet.close(); store(true);
      main.querySelector('[data-market="pick"][aria-pressed="true"]')?.focus();
    };
    form.elements.equation.focus();
  }
  function updatePicker(message = '') {
    const bag=byId('dropBag');
    if (!bag) return;
    const seed=get(picked);
    const price=seed?.price;
    for (const el of main.querySelectorAll('[data-market="pick"]'))
      el.setAttribute('aria-pressed',String(el.dataset.key===picked));
    bag.classList.toggle('waiting',!!seed);
    const cost=price ? price+(price===1?' coin':' coins') : 'free';
    bag.setAttribute('aria-label',seed ? 'Add selected packet to bag, '+cost : 'Open my bag');
    byId('bagHint').textContent = message || (seed ? 'Add to bag · '+cost : notice || 'Drag a packet here, or select it and then the bag.');
  }
  function pick(key) {
    if (!get(key) || owned(key)) return;
    picked = picked === key ? null : key;
    notice = ''; updatePicker();
  }
  function buy(key) {
    const seed = get(key);
    if (!seed || owned(key)) return false;
    if (balance() < seed.price) {
      updatePicker('This packet costs '+seed.price+' coins. Earn coins by growing a seed.');
      return false;
    }
    state.owned[key]=emptyRecord(seed.price);
    saveBag();
    picked=null; notice='Packet added to your bag.';
    store(true);
    const bag=byId('dropBag');
    bag.classList.add('received'); bag.focus({preventScroll:true});
    return true;
  }
  function bagRow(seed) {
    return packetButton(seed,'select',selection === seed.id);
  }
  // Keep the original integer spot as the planted/bag flag used by older
  // lessons. Positions are measured from the left and top of the soil.
  function positionOf(key) {
    const item = owned(key);
    const p = item.location;
    if (p && Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isInteger(p.bed) && p.bed >= 0) return p;
    const index = item.spot;
    const [x, y] = art.places[index % art.places.length];
    return {x:x / 100, y:y / 100, bed:Math.floor(index / art.places.length)};
  }
  function bedCount() {
    const counts = new Map();
    for (const seed of planted()) {
      const bed = positionOf(seed.id).bed;
      counts.set(bed,(counts.get(bed) || 0) + 1);
    }
    const last = Math.max(0,...counts.keys());
    // A second bed is available for a crowded garden. Students can keep
    // planting on the first bed for as long as they like.
    return last + 1 + Number((counts.get(last) || 0) >= art.places.length);
  }
  let cursor = {x:.5,y:.5};
  const fraction = n => Math.min(1,Math.max(0,n));
  function pointOnSoil(clientX,clientY) {
    const surface = byId('rootSpace');
    if (!surface || !document.elementFromPoint(clientX,clientY)?.closest('#soilBed')) return null;
    const bounds = surface.getBoundingClientRect();
    return {x:fraction((clientX-bounds.left)/bounds.width), y:fraction((clientY-bounds.top)/bounds.height)};
  }
  function hasRoom(point,key) {
    // Reserve only the root of each plant, so adjacent trees can form a grove.
    const bounds = byId('rootSpace').getBoundingClientRect();
    return !planted().some(seed => {
      if (seed.id === key) return false;
      const p = positionOf(seed.id);
      return p.bed === page && Math.hypot((p.x-point.x)*bounds.width,(p.y-point.y)*bounds.height) < 19;
    });
  }
  function aim(point,key) {
    const marker = byId('soilCursor');
    if (!marker) return;
    marker.hidden = !point;
    if (!point) return;
    cursor = point;
    marker.style.left = point.x * 100 + '%';
    marker.style.top = point.y * 100 + '%';
    marker.classList.toggle('taken',!hasRoom(point,key));
  }
  const seedlingArt = '<svg viewBox="0 0 60 50" class="seedlingArt" aria-hidden="true"><ellipse cx="30" cy="43" rx="15" ry="3.8" fill="#816344" opacity=".28"/><path d="M20 43q9-7 20 0" fill="#916b44"/><path d="M30 41q-1-12 2-19" stroke="#436345" stroke-width="2.5" fill="none"/><path d="M30 32Q14 32 11 18q16-2 19 14Z" fill="#769458"/><path d="M31 28q2-16 18-16-2 14-18 16Z" fill="#507a49"/><path d="m16 21 12 9m6-5 10-9" fill="none" stroke="#b8c58a" stroke-width="1.2"/></svg>';
  function gardenTree(seed) {
    const p=positionOf(seed.id), n=advanced(seed);
    return '<button type="button" class="soilTree'+(n===0?' seedling':'')+'" data-market="inspect" data-key="'+escape(seed.id)+
      '" style="left:'+100*p.x+'%;top:'+100*p.y+'%;--depth:'+Math.round(100*p.y)+'" aria-label="'+escape(title(seed))+
      '" aria-description="'+escape(formula(seed))+'">'+(n ? drawing(seed) : seedlingArt)+
      '<span class="treeTip"><bdi dir="ltr">'+escape(formula(seed))+'</bdi></span></button>';
  }
  function garden(keep = false) {
    const preserveScroll = mode === 'garden';
    const previousY = window.scrollY;
    if (!keep) { selection = null; relocate = false; }
    const bag = inBag(), count = bedCount();
    page = Math.min(page,count - 1);
    const viewBar = '<div class="viewSwitch" role="group" aria-label="Garden view">' +
      ['garden','cards'].map(name => '<button data-market="view" data-key="' + name + '" aria-pressed="' +
      ((state.view || 'garden') === name) + '">' + (name === 'garden' ? 'Garden' : 'Cards') + '</button>').join('') + '</div>';
    const beds = count < 2 ? '' : '<div class="bedControls">' + action('prevBed','Previous bed','','shopSecondary',page === 0) +
      '<span>Bed ' + (page + 1) + ' of ' + count + '</span>' + action('nextBed','Next bed','','shopSecondary',page + 1 >= count) + '</div>';
    let content;
    if (state.view === 'cards') {
      content = '<div class="marketGrid">' + [...bag, ...planted()].map(card).join('') + '</div>' +
        (bag.length || planted().length ? '' : '<p>Your bag is empty.</p>') + action('store','Visit seed store','','shopSecondary') + note();
    } else {
      const trees = planted().filter(s=>positionOf(s.id).bed===page).map(gardenTree).join('');
      const guide = selection ? (relocate ? 'Choose a new place for ' : 'Choose where to plant ') + title(get(selection)) + '.' :
        bag.length ? 'Drag a packet onto the soil, or select it and click where to plant.' :
        planted().length ? 'Click a plant to study it, or drag it to move it.' : 'Choose a packet from the seed store to begin.';
      content = '<div class="gardenWork"><aside class="gardenSatchel"><div class="gardenBagTitle">'+toteArt(bag.length)+
        '<h2>My bag</h2></div><div class="satchelPackets">'+bag.map(bagRow).join('')+'</div>'+
        action('store','Seed store','','shopSecondary')+'</aside>'+
        '<div class="gardenGround"><div class="raisedBed'+(selection?' placingSeed':'')+'" id="soilBed" role="region" aria-label="Garden planting area">'+
        '<button type="button" id="soilSurface" aria-label="Plant here" aria-describedby="soilKeys"></button>'+
        '<div id="rootSpace">'+trees+'<span id="soilCursor" hidden aria-hidden="true"></span></div></div>'+
        '<span id="soilKeys" class="soilKeys">Use the arrow keys to choose a location. Press Enter to plant.</span>'+
        '<div class="soilControls"><p id="soilMessage" role="status">'+escape(notice || guide)+'</p>'+
        (selection ? action('cancel','Cancel','','link') : '')+'</div>'+beds+'</div></div>';
    }
    screen('<section class="freeGarden"><div class="plotHeading"><h1>My garden</h1>' + viewBar + '</div>' + content + noStorage() + '</section>', 'garden');
    if (preserveScroll) window.scrollTo(0,previousY);
    const surface=byId('soilSurface');
    if (!surface) return;
    surface.onclick=event=>{
      const point=event.detail ? pointOnSoil(event.clientX,event.clientY) : cursor;
      if (!point) return;
      if (selection) place(selection,point); else chooseAt(point);
    };
    surface.onfocus=()=>{if(surface.matches(':focus-visible')) aim(cursor,selection);};
    surface.onblur=()=>aim(null);
    surface.onkeydown=event=>{
      const step = event.shiftKey ? 0.1 : 0.025;
      const deltas={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};
      if (!Object.hasOwn(deltas,event.key)) return;
      event.preventDefault();
      const [dx,dy]=deltas[event.key];
      aim({x:fraction(cursor.x+dx),y:fraction(cursor.y+dy)},selection);
    };
    surface.onpointermove=event=>{if(selection && !drag) aim(pointOnSoil(event.clientX,event.clientY),selection);};
    surface.onpointerleave=()=>{if(!drag && !surface.matches(':focus-visible')) aim(null);};
  }
  function choose(key, moving = false) {
    if (!owned(key)) return;
    state.view = 'garden'; selection = key; relocate = moving; notice = '';
    if (moving) {const p=positionOf(key); page=p.bed; cursor={x:p.x,y:p.y};}
    saveBag(); garden(true);
    byId('soilSurface')?.focus({preventScroll:true});
  }
  function place(key, point) {
    const item=owned(key), seed=get(key);
    if (!seed || !item || !point) return;
    if (!hasRoom(point,key)) {
      byId('soilMessage').textContent='A plant is rooted here. Choose a little more space.';
      aim(point,key);
      return;
    }
    const first=item.spot === null;
    if (first) item.spot=firstFree();
    item.location={bed:page,x:point.x,y:point.y};
    const i=builtIns.indexOf(key);
    if (i>=0 && progress[i]<0) {progress[i]=0;save();}
    saveBag();
    notice=title(seed)+(first?' planted.':' moved.');
    garden();
    const tree=main.querySelector('.soilTree[data-key="'+CSS.escape(key)+'"]');
    tree?.classList.add('settled');
    tree?.focus({preventScroll:true});
  }
  function dialog(heading, body) {
    const sheet = art.sheet;
    sheet.innerHTML = '<div class="treeBody marketDialog"><button class="dismissTree" aria-label="Close">×</button>' +
      '<h2 id="treeTitle">' + escape(heading) + '</h2>' + body + '</div>';
    sheet.querySelector('.dismissTree').onclick = () => sheet.close();
    if (!sheet.open) sheet.showModal();
  }
  function chooseAt(position) {
    const bag = inBag();
    dialog('Plant a seed', bag.length ? '<div class="bagPackets">' +
      bag.map(s => packetButton(s,'place')).join('')+'</div>' :
      '<p>Your bag is empty.</p>' + action('store','Visit seed store'));
    art.sheet.querySelectorAll('[data-market="place"]').forEach(button => {
      button.onclick = () => { art.sheet.close(); place(button.dataset.key, position); };
    });
  }
  function inspectSeed(key) {
    const seed = get(key);
    if (!seed || !Number.isInteger(owned(key)?.spot)) return;
    const count = advanced(seed), max = maximum(seed), native = builtIns.indexOf(key);
    if (native >= 0 && count >= max) {art.inspect(native);return;}
    const custom = seed.category === 'custom';
    const steps = native >= 0 ? lessons[key].steps : seed.questions;
    let details = '';
    for (let i = 0; i < Math.min(count,max); i++) {
      const heading = custom ? observations[i] : native >= 0 ? steps[i].topic : steps[i].prompt;
      const answer = custom ? owned(key).answers[i] : native >= 0 ? steps[i].discovery : steps[i].explanation;
      details += '<details class="earnedDiscovery"><summary>'+escape(heading)+'</summary><p>'+escape(answer)+'</p></details>';
    }
    if (count >= max && !custom) {
      details += [['Equilibria',seed.equilibria],['Phase portrait',seed.portrait],['Meaning',seed.meaning]].map(([name,value])=>
        '<details><summary>'+name+'</summary>'+(name==='Phase portrait'?seedDiagram(seed):'')+'<p>'+escape(value)+'</p></details>').join('');
    }
    const verb = native >= 0 ? 'builtinLesson' : 'lesson';
    const label = count === 0 ? 'Start lesson' : count < max ? 'Continue lesson' : 'Review discoveries';
    dialog(title(seed),equation(seed)+'<small>'+count+' of '+max+' discoveries</small>'+details+
      '<div class="treeActions">'+action('move','Move tree',key,'link')+action(verb,label,key)+'</div>');
  }
  function lesson(key, at) {
    const seed = get(key), item = owned(key);
    if (!seed || !Number.isInteger(item?.spot)) return;
    const custom = seed.category === 'custom', max = maximum(seed);
    const n = at ?? (item.learned >= max ? 0 : item.learned);
    if (n < 0 || n >= max) { inspectSeed(key); return; }
    const review = n < item.learned;
    const q = seed.questions[n], description = custom ? observations[n] : q.prompt;
    const choices = custom ? '<label>Your observation<textarea id="observation" required maxlength="3000" rows="5" dir="auto">' +
      escape(item.answers[n] || '') + '</textarea></label><button type="submit" class="primary">Save observation</button>' :
      q.choices.map((v,j) => '<button type="button" data-choice="' + j + '" class="choice"><span class="letter">' +
      String.fromCharCode(65+j) + '</span>' + escape(v) + '</button>').join('');
    screen('<section class="wrap section">' + back + '<div class="layout"><aside class="panel plant" style="' + theme(variant(seed)) +
      '"><h3>' + escape(title(seed)) + '</h3>' + equation(seed) + drawing(seed) + '<p>' + advanced(seed) + ' of ' + max +
      ' discoveries</p></aside><article class="panel work marketLesson"><small>' + escape(seed.source) + ' · Stage ' + (n + 1) + ' of ' +
      max + '</small><h2>' + escape(description) + '</h2><form id="marketAnswer">' + choices +
      '</form><div id="marketFeedback" role="status"></div><div id="marketNext"></div></article></div></section>', 'lesson');
    function next() {
      byId('marketNext').innerHTML = n+1 < max ? '<button class="primary">Next stage</button>' :
        '<button class="primary">Return to garden</button>';
      byId('marketNext').firstChild.onclick = () => n+1 < max ? lesson(key,n+1) : home();
    }
    function record(answer) {
      // A question or observation earns a coin only on the first completion.
      if (!review) reward();
      item.answers[n] = answer;
      item.learned = Math.max(item.learned,n+1); saveBag();
      lesson(key,n);
    }
    if (review) {
      byId('marketFeedback').textContent = custom ? 'Observation recorded.' : q.explanation;
      if (seed.category==='mystery' && n===max-1) {
        byId('marketFeedback').insertAdjacentHTML('afterbegin','<strong class="unsealed">Mystery solved!</strong>');
      }
      if (!custom) {
        main.querySelectorAll('[data-choice]').forEach(b => {b.disabled=true; b.classList.toggle('selected', Number(b.dataset.choice)===q.answer);});
      }
      next();
    }
    if (custom) {
      byId('marketAnswer').onsubmit = event => {
        event.preventDefault();
        const value = byId('observation').value.trim();
        if (value) record(value);
        else byId('marketFeedback').textContent = 'Write an observation to record this stage.';
      };
    } else {
      main.querySelectorAll('[data-choice]').forEach(b => b.onclick = () => {
        if (Number(b.dataset.choice) === q.answer) record(q.answer);
        else byId('marketFeedback').textContent = seed.category==='mystery' ? 'Try again. Which choice fits the observations?' : 'Try again. Check your answer against the equation.';
      });
    }
  }
  function fieldNotes() {
    oldNotes();
    const section = main.querySelector('.notes');
    section.querySelectorAll('article').forEach((article,i) => { if (!Number.isInteger(owned(builtIns[i])?.spot)) article.remove(); });
    const additional = planted().filter(s => !builtIns.includes(s.id));
    for (const seed of additional) {
      const item = owned(seed.id);
      const notes = item.answers.map((a,i) => seed.category === 'custom' ? [observations[i],a] :
        [seed.questions[i]?.prompt,seed.questions[i]?.explanation]).filter(([p])=>p);
      section.insertAdjacentHTML('beforeend','<article class="panel"><h3>' + escape(title(seed)) + '</h3>' + equation(seed) +
        notes.map(([p,a]) => '<div class="note"><b>' + escape(p) + '</b>' + escape(a) + '</div>').join('') +
        action('lesson','Study equation',seed.id) + '</article>');
    }
    if (!planted().length) section.insertAdjacentHTML('beforeend',action('store','Visit seed store'));
  }
  const handlers = {
    store() { picked=null; notice=''; store(); },
    makePacket,
    pick, inspect:inspectSeed, choose, lesson,
    builtinLesson(key) { openSeed(builtIns.indexOf(key)); },
    useBag() { if(picked) buy(picked); else handlers.bag(); },
    bag() { notice=''; state.view='garden'; saveBag(); garden(); },
    view(key) { state.view=key; saveBag(); notice=''; garden(true); },
    select(key) { if (selection === key) { selection=null; notice=''; garden(); } else choose(key); },
    cancel() { notice=''; garden(); },
    move(key) { choose(key,true); },
    prevBed() { page=Math.max(0,page-1); notice=''; garden(true); },
    nextBed() { page=Math.min(bedCount()-1,page+1); notice=''; garden(true); }
  };
  let drag = null, ignoreClickUntil = 0;
  function onBag(x,y) {
    return !!document.elementFromPoint(x,y)?.closest('#dropBag');
  }
  function endDrag() {
    if (!drag) return;
    const active=drag;
    drag=null;
    active.ghost?.remove();
    active.button.classList.remove('lifted');
    byId('dropBag')?.classList.remove('overBag');
    aim(null);
    if (active.button.hasPointerCapture(active.pointerId)) active.button.releasePointerCapture(active.pointerId);
    if (active.ghost) ignoreClickUntil=performance.now()+350;
    document.body.classList.remove('carryingPacket');
  }
  main.addEventListener('pointerdown',event=>{
    if (event.isPrimary) ignoreClickUntil=0;
    const button=event.target.closest('[data-market="pick"],.satchelPackets [data-market="select"],.soilTree');
    if (!event.isPrimary || event.button!==0 || !button || drag) return;
    drag={button, pointerId:event.pointerId, startX:event.clientX, startY:event.clientY, previous:picked, shop:button.dataset.market==='pick'};
    button.setPointerCapture(event.pointerId);
  });
  main.addEventListener('pointermove',event=>{
    if (!drag || drag.pointerId!==event.pointerId) return;
    if (!drag.ghost) {
      if (Math.hypot(event.clientX-drag.startX,event.clientY-drag.startY)<6) return;
      const box=drag.button.getBoundingClientRect();
      const ghost=drag.button.cloneNode(true);
      ghost.removeAttribute('data-market'); ghost.tabIndex=-1; ghost.setAttribute('aria-hidden','true');
      ghost.className=drag.button.matches('.soilTree') ? 'carriedTree' : 'packetButton carriedPacket';
      ghost.querySelector('.treeTip')?.remove();
      ghost.style.width=box.width+'px'; ghost.style.height=box.height+'px';
      drag.offsetX=drag.startX-box.left; drag.offsetY=drag.startY-box.top;
      drag.ghost=ghost; document.body.append(ghost);
      drag.button.classList.add('lifted'); document.body.classList.add('carryingPacket');
      if (drag.shop) { picked=drag.button.dataset.key; updatePicker(); }
    }
    drag.ghost.style.left=event.clientX-drag.offsetX+'px';
    drag.ghost.style.top=event.clientY-drag.offsetY+'px';
    if (drag.shop) byId('dropBag')?.classList.toggle('overBag',onBag(event.clientX,event.clientY));
    else aim(pointOnSoil(event.clientX,event.clientY),drag.button.dataset.key);
  });
  main.addEventListener('pointerup',event=>{
    if (!drag || drag.pointerId!==event.pointerId) return;
    const {ghost,previous,button,shop}=drag;
    const point=ghost && !shop ? pointOnSoil(event.clientX,event.clientY) : null;
    const purchase=ghost && shop && onBag(event.clientX,event.clientY);
    endDrag();
    if (point) place(button.dataset.key,point);
    else if (purchase) buy(button.dataset.key);
    else if (ghost && shop) { picked=previous;updatePicker(); }
  });
  function cancelDrag() {
    if (!drag) return;
    const {previous,shop}=drag;
    endDrag();
    if(shop){picked=previous;updatePicker();}
  }
  main.addEventListener('pointercancel',cancelDrag);
  main.addEventListener('lostpointercapture',cancelDrag);
  window.addEventListener('blur',cancelDrag);
  document.addEventListener('keydown',event=>{
    if (event.key==='Escape' && mode==='garden' && !art.sheet.open && (drag||selection)) {
      cancelDrag(); notice=''; garden();
      return;
    }
    if (event.key==='Escape' && mode==='store') {
      cancelDrag(); picked=null; notice=''; updatePicker();
    }
  });
  main.addEventListener('click',event=>{
    if ((event.detail || event.pointerType) && performance.now()<ignoreClickUntil) {
      event.stopImmediatePropagation(); event.preventDefault();
    }
  },true);
  function dispatch(event) {
    const btn = event.target.closest('[data-market]');
    if (!btn || btn.disabled || !Object.hasOwn(handlers, btn.dataset.market)) return;
    if (art.sheet.open && art.sheet.contains(btn)) art.sheet.close();
    handlers[btn.dataset.market](btn.dataset.key);
  }
  main.addEventListener('click',dispatch);
  art.sheet.addEventListener('click',dispatch);
  storeButton.onclick = handlers.store;
  notes = fieldNotes;
  home = function() { notice = ''; garden(); };
  openSeed = function(i) {
    const entry = owned(builtIns[i]);
    if (!practice && !Number.isInteger(entry?.spot)) {
      if (entry) choose(builtIns[i]); else handlers.store();
      return;
    }
    art.originalOpen(i);
  };
  const help = document.querySelector('dialog:not(.treeSheet)');
  const helpText = help.querySelectorAll('p');
  helpText[0].textContent = 'Drag a packet to your bag, or select the packet and then select the bag. In the garden, drag a packet from your bag onto the soil. You can also select a packet and click a location.';
  helpText[1].textContent = 'A new discovery grows your tree, adds to your field notes and earns one coin. Select a planted tree to explore its equation or move it.';
  helpText[2].textContent = 'Your bag, coins and progress stay in this browser when local storage is available. Practice mode uses a temporary garden.';
  if (!practice) window.addEventListener('storage', event => {
    if (event.key !== storageKey || !event.newValue) return;
    const incoming = JSON.parse(event.newValue);
    if (!incoming?.owned || !Array.isArray(incoming.custom)) return;
    // Keep references held by an open lesson while updating its bank and bag.
    for (const [key, item] of Object.entries(incoming.owned)) {
      if (owned(key)) Object.assign(owned(key),item);
      else state.owned[key]=item;
    }
    state.custom=incoming.custom;
    if (mode === 'store' && !document.querySelector('#makeSeed:focus-within')) { cancelDrag(); if (owned(picked)) picked=null; store(true); }
    else if (mode === 'garden' && !art.sheet.open) { cancelDrag(); garden(true); }
  });
  if (!(practice && location.hash === '#logistic')) {
    if (location.hash==='#store') store();
    else if (location.hash==='#garden') home();
    else if (!planted().length && !inBag().length) store(); else home();
  }
  return {moveNative(i) { choose(builtIns[i],true); }};
}
// Draw exact sample directions for the indicated parameter choices. These data
// belong to the displayed equations, so editing a formula drops its old graph.
function seedDiagram(seed) {
  const models = {
    'ẋ = 2x(1 − x)': {range:[-0.5,1.5],velocity:x=>2*x*(1-x),zeros:[0,1]},
    'ẋ = 2 − x': {range:[0,4],velocity:x=>2-x,zeros:[2]},
    'ẋ = y,  ẏ = −x': {field:(x,y)=>[y,-x]},
    'ẋ = t + cos t': {axes:['t','x'], field:(t,x)=>[1,t+Math.cos(t)], caption:'Slope field in the (t, x) plane.'},
    'ẋ = x': {range:[-2,2], velocity:x=>x, zeros:[0]},
    'ẋ = x(1 − x) − k': {range:[-.1,1.1], velocity:x=>x*(1-x)-3/16, zeros:[.25,.75],caption:'Phase line for k = 3/16.'},
    'ẋ = x,  ẏ = −y': {field:(x,y)=>[x,-y]},
    'ẋ = v,  v̇ = −g': {axes:['x','v'], field:(x,v)=>[v,-1],caption:'Direction field for g = 1.'},
    'v̇ = −g − cv': {range:[-3,1],velocity:v=>-1-v,zeros:[-1],axis:'v',caption:'Velocity phase line for g = c = 1.'},
    'ẍ + ẋ + x = 0': {axes:['x','v'], field:(x,v)=>[v,-v-x]},
    'θ̈ = −sin θ': {axes:['θ','ω'],field:(a,w)=>[w,-Math.sin(a)],extent:4,caption:'Angle and angular velocity, with θ in radians.'},
    'θ̈ = −sin θ − kθ̇': {axes:['θ','ω'],field:(a,w)=>[w,-Math.sin(a)-w],extent:4,caption:'Angle and angular velocity for k = 1.'},
    'ẋ = x(a − by),  ẏ = y(dx − c)': {field:(x,y)=>[x*(1-y),y*(x-1)],range2D:[0,2],caption:'Population plane for a = b = c = d = 1.'},
    'ẋ = y,  ẏ = −xⁿ,  ż = −z': {field:(x,y)=>[y,-(x**3)],caption:'Projection to (x, y) for n = 3. The third coordinate satisfies z(t) = z₀ exp(−t).'},
    'ẋ = yⁿ,  ẏ = −xᵐ': {field:(x,y)=>[y**3,-(x**3)],caption:'Direction field for m = n = 3.'},
    'ẋ = x² − y²,  ẏ = xy − 4': {field:(x,y)=>[x*x-y*y,x*y-4],extent:5,square:true,caption:'The shaded square is [−4, −1] × [−4, −1].'}
  };
  const m = models[seed.equation];
  if (!m || (!m.field && !m.velocity)) return '';
  const ink='#285e46', grid='#b2c4af', fmt=n=>Number(n.toFixed(2));
  const line=(x,y,u,v,color=grid,width=1)=>'<line x1="'+fmt(x)+'" y1="'+fmt(y)+'" x2="'+fmt(u)+'" y2="'+fmt(v)+'" stroke="'+color+'" stroke-width="'+width+'"/>';
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" fill="#31533e">'+t+'</text>';
  const point=(x,y)=>'<circle cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="3.5" fill="#b7512f"/>';
  function arrow(x,y,dx,dy,r) {
    const length=Math.hypot(dx,dy);
    if (length<1e-9) return point(x,y);
    const a=dx/length,b=dy/length,u=x+r*a,v=y+r*b;
    return line(x-r*a,y-r*b,u,v,ink,1.7)+line(u,v,u-4*a+2.7*b,v-4*b-2.7*a,ink,1.7)+line(u,v,u-4*a-2.7*b,v-4*b+2.7*a,ink,1.7);
  }
  let paths='', height;
  if (m.velocity) {
    height=82;
    const [lo,hi]=m.range,X=x=>22+(x-lo)*318/(hi-lo);
    paths=line(16,36,351,36)+label(354,58,m.axis||'x');
    const boundaries=[lo,...m.zeros,hi];
    for (let j=1;j<boundaries.length;j++) {
      const x=(boundaries[j-1]+boundaries[j])/2;
      paths+=arrow(X(x),36,m.velocity(x),0,15);
    }
    for (const x of m.zeros) paths+=point(X(x),36)+label(fmt(X(x)),61,String(x));
  } else {
    height=230;
    const [lo,hi]=m.range2D||[-(m.extent||2),m.extent||2];
    const X=x=>85+(x-lo)*185/(hi-lo),Y=y=>200-(y-lo)*185/(hi-lo);
    if(m.square) paths+='<rect x="'+X(-4)+'" y="'+Y(-1)+'" width="'+(X(-1)-X(-4))+'" height="'+(Y(-4)-Y(-1))+'" fill="#f4d99e" stroke="#b78438"/>';
    paths+=line(X(lo)-8,Y(0),X(hi)+10,Y(0))+line(X(0),Y(lo)+8,X(0),Y(hi)-7);
    for (let j=0;j<=8;j++) for(let k=0;k<=8;k++) {
      const x=lo+(hi-lo)*j/8,y=lo+(hi-lo)*k/8,[dx,dy]=m.field(x,y);
      paths+=arrow(X(x),Y(y),dx,-dy,7.5);
    }
    const [a,b]=m.axes||['x','y'];
    paths+=label(fmt(X(hi)+21),fmt(Y(0)+4),a)+label(fmt(X(0)-14),14,b);
  }
  const caption=m.caption||(m.velocity?'Arrows show the direction of motion on the phase line.':'Arrows show the direction of the vector field.');
  return '<figure class="seedDiagram">'+svg('0 0 370 '+height,paths)+'<figcaption>'+caption+'</figcaption></figure>';
}
