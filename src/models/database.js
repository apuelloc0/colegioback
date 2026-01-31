const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

// Conexión a MySQL usando Sequelize
const sequelize = new Sequelize(
  'universidad_db', // Nombre exacto del Schema en Workbench
  'root',           // Usuario
  '12345',          // Contraseña
  {
    host: '127.0.0.1', // Usar la IP directa evita problemas de red en Windows
    port: 3306,        // Puerto especificado explícitamente
    dialect: 'mysql',
    logging: false, // Pon true si quieres ver las consultas SQL en consola
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL Conectado exitosamente');
    // Sincroniza las tablas (crea las que no existan)
    await sequelize.sync({ alter: true }); 
  } catch (error) {
    console.error('❌ Error conectando a MySQL:', error);
  }
};

module.exports = { sequelize, connectDB };