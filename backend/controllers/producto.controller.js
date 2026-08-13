const pool = require('../config/database');

const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM productos ORDER BY id ASC');
    res.json(rows);
  } catch (error) {
    console.error('Error en la base de datos:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = { getProductos };