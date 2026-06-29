const express = require('express');
const router = express.Router();
const { getServicios, crearServicio, actualizarServicio, eliminarServicio } = require('../controllers/servicio.controller');

router.get('/', getServicios);
router.post('/', crearServicio);
router.put('/:id', actualizarServicio);
router.delete('/:id', eliminarServicio);

module.exports = router;