const login = require('./login');

test('login correcto con admin y 1234', () => {
  expect(login('admin', '1234')).toBe('Login exitoso');
});

test('login incorrecto por contraseña', () => {
  expect(login('admin', '0000')).toBe('Usuario o contraseña incorrectos');
});

test('login incorrecto por usuario', () => {
  expect(login('user', '1234')).toBe('Usuario o contraseña incorrectos');
});

test('login incorrecto con campos vacíos', () => {
  expect(login('', '')).toBe('Usuario o contraseña incorrectos');
});
