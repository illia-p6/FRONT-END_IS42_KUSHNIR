// Варіант 133: (133 mod 10) + 1 = 4 → 4-й елемент сторінки (<ul>), наступний — 5-й (<ol>)
const n = 133, k = (n % 10) + 1;
const toggle = (el, a, b) => el.onclick = () => {
  const on = el.dataset.on === '1';
  Object.assign(el.style, on ? b : a);
  el.dataset.on = on ? '0' : '1';
};
toggle(document.getElementById('hobbies'),        // 4-й елемент — getElementById()
  { background: '#1d3557', color: '#f1faee' }, { background: '#ffb703', color: '#023047' });
toggle(document.querySelector('ol'),              // 5-й елемент — querySelector()
  { background: '#2a9d8f', color: '#ffffff' }, { background: '#e76f51', color: '#000000' });

// Кнопки керування зображенням
const box = document.getElementById('photo');
const img = () => box.querySelector('img');
const scale = f => { const i = img(); if (i) i.width = Math.max(60, Math.round(i.width * f)); };
document.getElementById('add').onclick = () => {
  if (img()) return;
  box.innerHTML = '<a href="https://kyivcity.gov.ua/" target="_blank" rel="noopener">' +
    '<img src="img/kyiv.jpg" alt="Київ" width="480"></a>';
};
document.getElementById('zoomIn').onclick = () => scale(1.2);
document.getElementById('zoomOut').onclick = () => scale(1 / 1.2);
document.getElementById('remove').onclick = () => box.replaceChildren();
