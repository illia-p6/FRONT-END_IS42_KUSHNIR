# Основи FE-технологій — лабораторні роботи

**Кушнір Ілля Ігорович, група ІС-42, № у загальному списку — 133**

| ЛР | Тема | Варіант | Файли |
|----|------|---------|-------|
| 1 | HTML5: сторінка про автора, Git, валідація | 133 | `lab1/` |
| 2 | Таблиці HTML5, зображення засобами CSS3 | 3 | `lab2/` |
| 3 | Блочна верстка: float і flex | 3 | `lab3/float.html`, `lab3/flex.html` |
| 4 | Доступ до об'єктів DOM | 133 → елемент 4 | `lab4/` |
| 5 | Події, регулярні вирази | 13 / 3 | `lab5/` |
| 6 | JSON, fetch, Promise (randomuser.me) | 13 | `lab6/` |
| 7 | React: компоненти, props | — | `lab7/` |
| 8 | Верстка сайту за зразком (PetShelter), адаптивність | 13 | `lab8/` |
| дод. 2 | Онлайн-курс Udemy: експерименти | — | `extra2/` |

Варіанти визначено як залишок від ділення номера у списку (133) на кількість варіантів у методичці.

## Запуск локально

**ЛР 1–6, 8** — без збирання: відкрити `labN/index.html` у браузері (або через розширення Live Server у VS Code).
Для ЛР 6 потрібен інтернет (запит до `https://randomuser.me/api/`).

**ЛР 7 (React + Vite)** — потрібен Node.js 18+:

```bash
cd lab7
npm install
npm run dev      # режим розробки, http://localhost:5173
npm run build    # збірка у lab7/dist (саме її показує GitHub Pages)
```

**Експерименти з курсу:** `node extra2/experiments.js`

## Публікація

1. Репозиторій: https://github.com/illia-p6/FRONT-END_IS42_KUSHNIR
2. У цій папці виконати `bash publish.sh https://github.com/illia-p6/FRONT-END_IS42_KUSHNIR.git` — скрипт робить окремий коміт і тег (`lab1`…`lab8`) для кожної лаби та пушить усе.
3. Settings → Pages → Source: *Deploy from a branch*, гілка `main`, папка `/ (root)`.
   Сайти будуть доступні за адресами `https://illia-p6.github.io/FRONT-END_IS42_KUSHNIR/lab1/` … `lab8/`, React — `lab7/dist/`.

Іконки товарів і кроків (ЛР 7, 8) — [Twemoji](https://github.com/jdecked/twemoji), ліцензія CC-BY 4.0.
