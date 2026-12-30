import { Schema, model } from 'mongoose';

// estante pessoal (US026): agrupamento de publicações da biblioteca, com nome único para cada leitor
const shelfSchema = new Schema({
  reader: { type: Schema.Types.ObjectId, ref: 'Reader', required: true },
  name: { type: String, required: true, trim: true, maxLength: 100 },
  publicationIds: { type: [Number], default: [] }         // publicações da biblioteca do leitor (PublicationId do CATALOGO_BE)
});

// o nome da estante é único para cada leitor
shelfSchema.index({ reader: 1, name: 1 }, { unique: true });

export const Shelf = model('Shelf', shelfSchema);
