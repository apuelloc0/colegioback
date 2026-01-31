const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models/tablas');

const login = async (email, password) => {
  // 1. Buscar usuario
  const user = await Usuario.findOne({ where: { email } });
  if (!user) throw new Error('Usuario no encontrado');

  // 2. Verificar password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Contraseña incorrecta');

  // 3. Generar Token
  const token = jwt.sign(
    { id: user.id, rol: user.rol },
    process.env.JWT_SECRET || 'secreto_super_seguro',
    { expiresIn: '30d' }
  );

  // Devolvemos el usuario y el token
  return {
    user: {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol
    },
    token
  };
};

const register = async (data) => {
  // 1. Verificar si ya existe
  const existe = await Usuario.findOne({ where: { email: data.email } });
  if (existe) throw new Error('El usuario ya existe');

  // 2. Encriptar contraseña
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(data.password, salt);

  // 3. Crear usuario
  const user = await Usuario.create({ ...data, password: hashedPassword });

  // 4. Generar token (para login automático al registrarse)
  const token = jwt.sign(
    { id: user.id, rol: user.rol },
    process.env.JWT_SECRET || 'secreto_super_seguro',
    { expiresIn: '30d' }
  );

  return {
    user: {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol
    },
    token
  };
};

module.exports = { login, register };
