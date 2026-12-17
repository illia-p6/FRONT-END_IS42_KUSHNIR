// Експерименти під час проходження курсу (запуск: node extra2/experiments.js)
const assert = require('node:assert');

// 1. == vs ===: нестроге порівняння приводить типи
assert.ok('5' == 5);
assert.ok('5' !== 5);

// 2. let має блочну область видимості, var — функціональну
var fns = [];
for (let i = 0; i < 3; i++) fns.push(() => i);
assert.deepStrictEqual(fns.map(f => f()), [0, 1, 2]);

// 3. Замикання: лічильник зберігає стан між викликами
const counter = () => { let n = 0; return () => ++n; };
const next = counter(); next(); assert.strictEqual(next(), 2);

// 4. Методи масивів замість циклів
const prices = [120, 80, 300];
assert.strictEqual(prices.filter(p => p > 100).map(p => p * 0.9).reduce((a, b) => a + b), 378);

// 5. Регулярний вираз для телефону з ЛР №5
assert.ok(/^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/.test('(067)-123-45-67'));

console.log('Усі експерименти пройшли успішно');
