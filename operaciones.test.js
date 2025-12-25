const {
  sumar,
  restar,
  multiplicar,
  dividir
} = require('./operaciones');

test('sumar 2 + 3 = 5', () => {
  expect(sumar(2, 3)).toBe(5);
});

test('restar 5 - 3 = 2', () => {
  expect(restar(5, 3)).toBe(2);
});

test('multiplicar 4 * 2 = 8', () => {
  expect(multiplicar(4, 2)).toBe(8);
});

test('dividir 10 / 2 = 5', () => {
  expect(dividir(10, 2)).toBe(5);
});

test('dividir entre 0 devuelve null', () => {
  expect(dividir(10, 0)).toBeNull();
});
