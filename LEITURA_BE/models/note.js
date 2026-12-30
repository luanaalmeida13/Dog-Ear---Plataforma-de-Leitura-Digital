import { Schema, model } from 'mongoose';

// nota (US030): texto livre escrito pelo leitor, associado a uma posição ou a um destaque
const noteSchema = new Schema({
  reader: { type: Schema.Types.ObjectId, ref: 'Reader', required: true },
  publicationId: { type: Number, required: true },                    // PublicationId do CATALOGO_BE
  highlight: { type: Schema.Types.ObjectId, ref: 'Highlight', default: null },   // null -> nota associada a uma posição
  position: {                                                         // página ou minuto; nas notas de destaque é copiada do destaque
    type: Number,
    required: [true, 'A posição é obrigatória.'],
    min: [1, 'A posição tem de ser maior ou igual a 1.'],
    validate: { validator: Number.isInteger, message: 'A posição tem de ser um número inteiro.' }
  },
  text: {
    type: String,
    required: [true, 'O texto da nota é obrigatório.'],
    trim: true,
    maxLength: [2000, 'O texto da nota não pode ter mais de 2000 caracteres.']
  },
  creationDate: { type: Date, default: Date.now },
  lastModifiedDate: { type: Date, default: null }                     // só é preenchida quando a nota é alterada
});

// pesquisa por leitor e publicação, ordenada por posição (listagem da US030, eliminação em bloco na US025)
noteSchema.index({ reader: 1, publicationId: 1, position: 1 });
// notas de um destaque (filtro da listagem e eliminação quando o destaque é eliminado)
noteSchema.index({ highlight: 1 });

export const Note = model('Note', noteSchema);