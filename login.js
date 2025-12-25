function login(usuario, password) {
  const USUARIO_CORRECTO = 'admin';
  const PASSWORD_CORRECTO = '1234';

  if (usuario === USUARIO_CORRECTO && password === PASSWORD_CORRECTO) {
    return 'Login exitoso';
  } else {
    return 'Usuario o contraseña incorrectos';
  }
}

module.exports = login;
