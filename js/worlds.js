// Interactions for the project pages. Everything they reveal is already in the HTML.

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

// Spendify: print a receipt line per category, adding repeats to the same line.
const expenses = document.getElementById('expenses');
if (expenses) {
  const list = document.getElementById('items'), note = document.getElementById('insight');
  const spent = new Map();
  const update = () => {
    const total = [...spent.values()].reduce((sum, s) => sum + s.amount, 0);
    const [top] = [...spent].sort((a, b) => b[1].amount - a[1].amount);
    document.getElementById('sum').textContent = total.toFixed(2);
    note.textContent = top ? `${top[0]} is your largest cost, at ${Math.round(top[1].amount / total * 100)}% of spending.` : 'Nothing spent yet. Add an expense to start the receipt.';
  };
  const print = (name, value) => {
    const s = spent.get(name) || { count: 0, amount: 0 };
    s.count += 1;
    s.amount += value;
    s.line?.remove();
    s.line = document.createElement('li');
    const label = document.createElement('span'), amount = document.createElement('span');
    label.textContent = s.count > 1 ? `${name} x${s.count}` : name;
    amount.textContent = s.amount.toFixed(2);
    s.line.append(label, amount);
    list.append(s.line);
    spent.set(name, s);
    update();
  };
  expenses.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.name) print(b.dataset.name, Number(b.dataset.value));
    else { spent.clear(); list.replaceChildren(); update(); }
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
