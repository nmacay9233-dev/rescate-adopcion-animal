const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema({
  titulo: { type: String, required: true, trim: true, maxlength: 100 },
  descripcion: { type: String, required: true, trim: true, maxlength: 500 },
  categoria: { type: String, required: true, enum: ['Perro', 'Gato', 'Silvestre'] },
  urgencia: { type: String, required: true, enum: ['Alta', 'Media', 'Baja'] },
  estado: {
    type: String,
    enum: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
    default: 'Rescatado'
  }
}, { timestamps: true, versionKey: false });

// Expone "id" en lugar de "_id"
rescateSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => { delete ret._id; return ret; }
});

module.exports = mongoose.model('Rescate', rescateSchema);
