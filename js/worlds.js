// Interactions for the project pages. Everything they reveal is already in the HTML.
document.documentElement.classList.add('js');

// Choose an item (tab, box or drawing part) and show its detail.
document.querySelectorAll('[data-picker]').forEach((root) => {
  const buttons = [...root.querySelectorAll('button[data-pick]')];
  const choose = (id) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === id));
    root.querySelectorAll('[data-part]').forEach((p) => p.classList.toggle('on', p.dataset.part === id));
    root.querySelectorAll('.detail').forEach((d) => d.classList.toggle('on', d.dataset.detail === id));
  };
  buttons.forEach((b) => b.addEventListener('click', () => choose(b.dataset.pick)));
  root.querySelectorAll('[data-part]').forEach((p) => p.addEventListener('click', () => choose(p.dataset.part)));
  choose(buttons[0].dataset.pick);
});

// Automotive: slide the assembly apart.
const spread = document.getElementById('spread');
if (spread) {
  const parts = [...document.querySelectorAll('[data-part]')];
  const move = () => {
    parts.forEach((p) => { p.style.transform = `translateX(${(1 - spread.value / 100) * p.dataset.home}px)`; });
    spread.closest('.plate').classList.toggle('closed', spread.value < 45); // numbers would overlap
  };
  spread.addEventListener('input', move);
  move();
}

// Quotation: a small rules engine. Sample prices.
const quote = document.getElementById('quote');
if (quote) {
  const money = (n) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US');
  const ATTACH = { bucket: ['Digging bucket', 0], breaker: ['Hydraulic breaker', 340], auger: ['Auger drive', 210] };
  const price = () => {
    const att = quote.attachment.value, weeks = +quote.weeks.value, lines = [];
    const add = (name, amount, why = '') => lines.push({ name, amount, why });
    add(`Excavator, ${weeks} ${weeks === 1 ? 'week' : 'weeks'}`, 900 * weeks);
    add(ATTACH[att][0], ATTACH[att][1] * weeks, att === 'bucket' ? 'Included with the machine' : '');
    if (att === 'breaker') add('Hydraulic line kit', 180, 'Added by rule: a breaker cannot run without it');
    if (weeks >= 4) add('Long hire discount', -Math.round(lines.reduce((s, l) => s + l.amount, 0) * .12), 'Applied by rule: 12% from four weeks');
    if (quote.delivery.checked) add('Delivery and collection', 260);
    document.querySelectorAll('.att').forEach((g) => g.classList.toggle('on', g.dataset.att === att));
    document.getElementById('weeks-out').textContent = weeks + (weeks === 1 ? ' week' : ' weeks');
    document.getElementById('lines').replaceChildren(...lines.map((l) => {
      const li = document.createElement('li'), text = document.createElement('span'), amount = document.createElement('b');
      text.textContent = l.name;
      if (l.why) { const s = document.createElement('small'); s.textContent = l.why; text.append(s); }
      amount.textContent = money(l.amount);
      li.append(text, amount);
      return li;
    }));
    document.getElementById('total').textContent = money(lines.reduce((s, l) => s + l.amount, 0));
  };
  quote.addEventListener('input', price);
  quote.addEventListener('submit', (e) => e.preventDefault());
  price();
}

// Spendify: print a receipt line per expense.
const till = document.getElementById('till');
if (till) {
  const list = document.getElementById('items'), note = document.getElementById('insight');
  let items = [];
  const update = () => {
    const sum = {};
    items.forEach(([n, v]) => { sum[n] = (sum[n] || 0) + v; });
    const total = items.reduce((s, i) => s + i[1], 0), top = Object.entries(sum).sort((a, b) => b[1] - a[1])[0];
    document.getElementById('sum').textContent = total.toFixed(2);
    note.textContent = top ? `${top[0]} is your largest cost, at ${Math.round(top[1] / total * 100)}% of spending.` : 'Nothing spent yet. Add an expense to start the receipt.';
  };
  const print = (name, value) => {
    items.push([name, value]);
    const li = document.createElement('li');
    li.innerHTML = '<span></span><span></span>';
    li.firstChild.textContent = name;
    li.lastChild.textContent = value.toFixed(2);
    list.append(li);
    if (list.children.length > 8) list.firstChild.remove();
    update();
  };
  till.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.name) print(b.dataset.name, +b.dataset.value);
    else { items = []; list.replaceChildren(); update(); }
  });
  list.replaceChildren();
  print('Groceries', 42.1);
  print('Transport', 18);
}

// Tallentz: every question lights a firefly.
const asks = document.getElementById('asks');
if (asks) {
  const flies = [...document.querySelectorAll('.fly')], answer = document.getElementById('answer');
  const jar = document.getElementById('jar'), buttons = [...asks.querySelectorAll('button')];
  buttons.forEach((b, i) => {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      b.setAttribute('aria-pressed', 'true');
      flies[i].classList.add('lit');
      const lit = flies.filter((f) => f.classList.contains('lit')).length;
      jar.style.setProperty('--lit', lit);
      answer.textContent = b.dataset.answer + (lit === flies.length ? ' The jar is full!' : '');
    });
  });
}
