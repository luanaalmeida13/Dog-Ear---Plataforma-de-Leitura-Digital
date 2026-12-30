import { Schema, model } from 'mongoose';

// marcador (US028): posição assinalada pelo leitor numa publicação para lá voltar mais tarde, com etiqueta opcional
const bookmarkSchema = new Schema({
  reader: { type: Schema.Types.ObjectId, ref: 'Reader', required: true },
  publicationId: { type: Number, required: true },                    // PublicationId do CATALOGO_BE
  position: { type: Number, required: true, min: 1 },                 // página ou minuto
  label: { type: String, trim: true, maxLength: 100, default: null }, // etiqueta opcional
  creationDate: { type: Date, default: Date.now }
});

// pesquisa por leitor e publicação, ordenada por posição (listagem da US028, eliminação em bloco na US025)
bookmarkSchema.index({ reader: 1, publicationId: 1, position: 1 });

export const Bookmark = model('Bookmark', bookmarkSchema);
