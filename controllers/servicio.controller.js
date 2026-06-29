const Servicio = require('../models/Servicio');

const getServicios = async (req, res) => {
  try {
    const servicios = await Servicio.find();
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const crearServicio = async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body;
    const servicio = new Servicio({ nombre, descripcion, precio });
    await servicio.save();
    res.json(servicio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const actualizarServicio = async (req, res) => {
  try {
    const servicio = await Servicio.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(servicio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const eliminarServicio = async (req, res) => {
  try {
    await Servicio.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Servicio eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getServicios, crearServicio, actualizarServicio, eliminarServicio };