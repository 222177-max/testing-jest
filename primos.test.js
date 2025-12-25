const esPrimo = require('./primos');

test('5 es primo', () => {
  expect(esPrimo(5)).toBe(true);
});

test('4 no es primo', () => {
  expect(esPrimo(4)).toBe(false);
});
