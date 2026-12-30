import { Schema, model } from 'mongoose';

export const ReadingStatus = Object.freeze({
  TO_READ: 'POR LER',
  READING: 'EM LEITURA',
  FINISHED: 'CONCLUÍDA'
});

// publicação na biblioteca pessoal de um leitor, com o respetivo progresso de leitura
const libraryItemSchema = new Schema({
  reader: { type: Schema.Types.ObjectId, ref: 'Reader', required: true },
  publicationId: { type: Number, required: true },        // PublicationId do CATALOGO_BE
  // dados da publicação copiados do catálogo no momento em que é adicionada (para a listagem da US024)
  title: { type: String, required: true, trim: true },
  cover: { type: String, trim: true },
  publicationType: { type: String, required: true, trim: true },
  extension: { type: Number, required: true, min: 0 },   // nº de páginas ou de minutos
  addedDate: { type: Date, default: Date.now },
  readingStatus: {
    type: String,
    enum: Object.values(ReadingStatus),
    default: ReadingStatus.TO_READ
  },
  currentPosition: { type: Number, default: 0, min: 0 },
  lastReadDate: { type: Date, default: null }
});

// a mesma publicação só pode estar uma vez na biblioteca de cada leitor
libraryItemSchema.index({ reader: 1, publicationId: 1 }, { unique: true });

export const LibraryItem = model('LibraryItem', libraryItemSchema);
