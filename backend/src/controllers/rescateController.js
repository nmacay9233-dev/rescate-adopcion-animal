const Rescate = require('../models/Rescate');

const noEncontrado = res => res.status(404).json({ mensaje: 'Caso no encontrado' });

// GET /rescates
exports.listar = async (req, res) => {
  res.json(await Rescate.find().sort({ createdAt: -1 }));
};

// GET /rescates/:id
exports.obtener = async (req, res) => {
  const caso = await Rescate.findById(req.params.id);
  caso ? res.json(caso) : noEncontrado(res);
};

// POST /rescates
exports.crear = async (req, res) => {
  res.status(201).json(await Rescate.create(req.body));
};

// PUT /rescates/:id
exports.actualizar = async (req, res) => {
  const caso = await Rescate.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true
  });
  caso ? res.json(caso) : noEncontrado(res);
};

// DELETE /rescates/:id
exports.eliminar = async (req, res) => {
  const caso = await Rescate.findByIdAndDelete(req.params.id);
  caso ? res.json({ mensaje: 'Caso eliminado' }) : noEncontrado(res);
};
