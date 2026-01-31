const { DataTypes } = require('sequelize');
const { sequelize } = require('./database');

// --- MODELOS (Tablas) ---

const Usuario = sequelize.define('Usuario', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  apellido: { type: DataTypes.STRING },
  cedula: { type: DataTypes.STRING },
  telefono: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  rol: { 
    type: DataTypes.ENUM('admin', 'secretaria', 'caja', 'representante'),
    defaultValue: 'secretaria' 
  }
});

const Estudiante = sequelize.define('Estudiante', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  dni: { type: DataTypes.STRING, allowNull: false, unique: true },
  fechaNacimiento: { type: DataTypes.DATEONLY },
  grado: { type: DataTypes.STRING }
});

const Inscripcion = sequelize.define('Inscripcion', {
  periodo: { type: DataTypes.STRING, allowNull: false },
  estado: { 
    type: DataTypes.ENUM('pendiente', 'aprobada', 'rechazada'),
    defaultValue: 'pendiente' 
  }
});

const Pago = sequelize.define('Pago', {
  monto: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  metodo: { type: DataTypes.ENUM('efectivo', 'transferencia'), allowNull: false },
  referencia: { type: DataTypes.STRING },
  comprobanteUrl: { type: DataTypes.STRING },
  estado: { 
    type: DataTypes.ENUM('pendiente', 'verificado'),
    defaultValue: 'pendiente' 
  }
});

const Documento = sequelize.define('Documento', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  tipo: { type: DataTypes.STRING }, // Ej: 'partida_nacimiento', 'foto'
  url: { type: DataTypes.STRING, allowNull: false } // Ruta del archivo en /uploads
});

// --- RELACIONES ---

// Un Usuario (Representante) tiene muchos Estudiantes
Usuario.hasMany(Estudiante, { foreignKey: 'representanteId' });
Estudiante.belongsTo(Usuario, { as: 'representante', foreignKey: 'representanteId' });

// Un Estudiante tiene muchas Inscripciones (una por año)
Estudiante.hasMany(Inscripcion);
Inscripcion.belongsTo(Estudiante);

// Una Inscripción tiene muchos Pagos
Inscripcion.hasMany(Pago);
Pago.belongsTo(Inscripcion);

// Un Estudiante tiene muchos Documentos
Estudiante.hasMany(Documento);
Documento.belongsTo(Estudiante);

module.exports = { Usuario, Estudiante, Inscripcion, Pago, Documento };