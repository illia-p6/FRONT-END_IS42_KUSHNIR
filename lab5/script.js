// Завдання 1: перевірка полів регулярними виразами (Т — текст, Ч — число)
const rules = {
  pib: /^[А-ЯІЇЄҐ][а-яіїєґ'’-]+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/,  // ТТТТТТ Т.Т.
  group: /^[А-ЯІЇЄҐ]{2}-\d{2}$/,                         // ТТ-ЧЧ
  phone: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,                // (ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ
  faculty: /^[А-ЯІЇЄҐ]{4}$/,                              // ТТТТ
  address: /^м\. \d{6}$/                                  // м. ЧЧЧЧЧЧ
};
const form = document.getElementById('form');
form.onsubmit = e => {
  e.preventDefault();
  let ok = true;
  for (const [name, re] of Object.entries(rules)) {
    const valid = re.test(form[name].value.trim());
    form[name].parentElement.classList.toggle('error', !valid);
    ok &&= valid;
  }
  if (!ok) return;
  const rows = Object.keys(rules).map(n =>
    `<tr><th>${form[n].parentElement.firstChild.textContent}</th><td>${form[n].value}</td></tr>`).join('');
  const w = window.open('', 'result', 'width=420,height=320');
  w.document.write(`<title>Введені дані</title><h2>Введені дані</h2><table border="1" cellpadding="6">${rows}</table>`);
};

// Завдання 2: таблиця 6×6, клітинка №13
const grid = document.getElementById('grid'), palette = document.getElementById('palette');
for (let r = 0; r < 6; r++) grid.insertRow().append(...Array.from({ length: 6 }, (_, c) => {
  const td = document.createElement('td'); td.textContent = r * 6 + c + 1; return td;
}));
const cell = grid.rows[2].cells[0];                     // клітинка з номером 13
const random = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
cell.classList.add('target');
cell.onmouseover = () => cell.style.background = random();
cell.onclick = () => cell.style.background = palette.value;
cell.ondblclick = () => {                               // варіант 3: головна діагональ
  for (let i = 0; i < 6; i++) grid.rows[i].cells[i].style.background = palette.value;
};
