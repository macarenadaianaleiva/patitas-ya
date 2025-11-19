const express = require('express');
const { pool } = require('../db');
const authMiddleware = require('../middleware/auth');
const { requireAdmin } = require('../middleware/admin');

const router = express.Router();

/* =======================================
  ADMIN — SOLICITUDES
======================================= */

router.get('/admin/requests', authMiddleware, requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT r.id, r.status, r.created_at,
             u.name AS user_name, u.email AS user_email,
             p.name AS pet_name
      FROM adoption_requests r
      JOIN users u ON u.id = r.user_id
      JOIN pets p ON p.id = r.pet_id
      ORDER BY r.created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error obteniendo solicitudes' });
  }
});

router.put('/admin/requests/:id/approve', authMiddleware, requireAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    const { rows } = await pool.query(
      `SELECT pet_id FROM adoption_requests WHERE id = $1`,
      [id]
    );

    if (rows.length === 0)
      return res.status(404).json({ error: 'Solicitud no encontrada' });

    const petId = rows[0].pet_id;

    await pool.query(
      `UPDATE adoption_requests SET status = 'approved' WHERE id = $1`,
      [id]
    );

    await pool.query(
      `UPDATE pets SET adopted = TRUE WHERE id = $1`,
      [petId]
    );

    res.json({ message: 'Solicitud aprobada' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error aprobando solicitud' });
  }
});

router.put('/admin/requests/:id/reject', authMiddleware, requireAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      `UPDATE adoption_requests SET status = 'rejected' WHERE id = $1`,
      [id]
    );

    res.json({ message: 'Solicitud rechazada' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error rechazando solicitud' });
  }
});

/* =======================================
   LISTAR / CREAR MASCOTAS
======================================= */

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.id, p.name, p.type, p.description, p.image_url, p.adopted,
             u.name AS owner_name
      FROM pets p
      LEFT JOIN users u ON p.owner_id = u.id
      ORDER BY p.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener mascotas' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  const { name, type, description, image_url } = req.body;

  if (!name || !type)
    return res.status(400).json({ message: 'Nombre y tipo son obligatorios' });

  try {
    const result = await pool.query(
      `INSERT INTO pets (name, type, description, image_url, owner_id)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, type, description || '', image_url || '', req.user.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear mascota' });
  }
});

/* =======================================
   RUTAS CON :id (AL FINAL)
======================================= */

router.post('/:id/request', authMiddleware, async (req, res) => {
  const petId = req.params.id;
  const userId = req.user.id;

  try {
    await pool.query(
      `INSERT INTO adoption_requests (user_id, pet_id)
       VALUES ($1, $2)`,
      [userId, petId]
    );

    res.json({ message: 'Solicitud enviada' });
  } catch (e) {
    res.status(500).json({ error: 'Error enviando solicitud' });
  }
});

router.put('/:id/adopt', authMiddleware, requireAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(`UPDATE pets SET adopted = TRUE WHERE id = $1`, [id]);
    res.json({ message: 'Mascota marcada como adoptada' });
  } catch (err) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

router.delete('/:id', authMiddleware, requireAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(`DELETE FROM pets WHERE id = $1`, [id]);
    res.json({ message: 'Mascota eliminada' });
  } catch (err) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

module.exports = router;
