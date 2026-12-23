let plants = JSON.parse(localStorage.getItem('plants') || '[]');
const DAY = 24 * 60 * 60 * 1000;

function save() {
  localStorage.setItem('plants', JSON.stringify(plants));
}

function daysLeft(p) {
  const next = p.last + p.every * DAY;
  return Math.ceil((next - Date.now()) / DAY);
}

function render() {
  const list = document.getElementById('list');
  list.innerHTML = '';

  if (plants.length === 0) {
    list.textContent = 'No plants yet. Add one above!';
    return;
  }

  plants.sort((a, b) => daysLeft(a) - daysLeft(b));

  for (const p of plants) {
    const d = daysLeft(p);

    const card = document.createElement('div');
    card.className = 'card ' + (d <= 0 ? 'due' : 'ok');

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = p.name;

    const status = document.createElement('div');
    status.className = 'status';
    if (d < 0) status.textContent = 'Overdue by ' + (-d) + ' day(s)!';
    else if (d === 0) status.textContent = 'Water today!';
    else status.textContent = 'Next water in ' + d + ' day(s)';
    
    const lastText = document.createElement('div');
    lastText.className = 'last';
    lastText.textContent = 'Last watered: ' + new Date(p.last).toLocaleDateString('en-SG', { day: 'numeric', month: 'short' });

    const water = document.createElement('button');
    water.textContent = '💧 Watered';
    water.onclick = () => { p.last = Date.now(); save(); render(); };

    const del = document.createElement('button');
    del.textContent = '🗑';
    del.className = 'del';
    del.onclick = () => { plants = plants.filter(x => x !== p); save(); render(); };

    card.append(name, status, lastText, water, del);
    list.append(card);

    // Notify once per plant per day when watering is due.
    const today = new Date().toDateString();
    if (d <= 0 && p.notifiedOn !== today) {
      if (Notification.permission === 'granted') {
        new Notification('Water My Plants', { body: p.name + ' needs water! 💧' });
      }
      p.notifiedOn = today;
      save();
    }
  }
}

document.getElementById('addBtn').onclick = () => {
  const name = document.getElementById('name').value.trim();
  const every = Number(document.getElementById('every').value);
  if (!name || every < 1) return;

  plants.push({ name: name, every: every, last: Date.now() });
  save();
  document.getElementById('name').value = '';
  render();
};

if (Notification.permission === 'default') Notification.requestPermission();
render();
setInterval(render, 60 * 1000);
