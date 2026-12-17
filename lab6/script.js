const box = document.getElementById('users'), status = document.getElementById('status');

const card = u => `<div class="card">
  <img src="${u.picture.large}" alt="photo">
  <p><b>Phone:</b> ${u.phone}</p>
  <p><b>Coordinates:</b> ${u.location.coordinates.latitude}, ${u.location.coordinates.longitude}</p>
  <p><b>Postcode:</b> ${u.location.postcode}</p>
  <p><b>Country:</b> ${u.location.country}</p>
</div>`;

document.getElementById('load').onclick = () => {
  status.textContent = 'Завантаження…';
  fetch('https://randomuser.me/api/')                 // fetch повертає Promise<Response>
    .then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();                              // ще один Promise: JSON → об'єкт
    })
    .then(data => {
      box.insertAdjacentHTML('afterbegin', card(data.results[0]));
      status.textContent = '';
    })
    .catch(err => status.textContent = 'Помилка: ' + err.message);
};
