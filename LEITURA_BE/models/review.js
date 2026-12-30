import { Schema, model } from 'mongoose';

// estados do comentário de uma avaliação (guardados em PT, como os estados das subscrições);
// o comentário é criado PENDENTE e só fica visível aos outros leitores depois de aprovado por um curador
export const CommentStatus = Object.freeze({
  PENDING: 'PENDENTE',
  APPROVED: 'APROVADO',
  REJECTED: 'REJEITADO'
});

// comentário (opcional) de uma avaliação; fica dentro da avaliação, sem _id próprio
const commentSchema = new Schema({
  text: {
    type: String,
    required: [true, 'O texto do comentário é obrigatório.'],
    trim: true,
    maxLength: [1000, 'O comentário não pode ter mais de 1000 caracteres.']
  },
  hasSpoilers: { type: Boolean, default: false },                    // assinalado pelo leitor
  status: {
    type: String,
    enum: { values: Object.values(CommentStatus), message: 'O estado {VALUE} do comentário não é válido.' },
    default: CommentStatus.PENDING
  },
  rejectionReason: { type: String, trim: true }                      // US033 - só nos comentários REJEITADOS
}, { _id: false });

// avaliação (US031): classificação de 1 a 5 e comentário opcional de um leitor a uma publicação cuja leitura concluiu.
// NOTA (US025): remover a publicação da biblioteca NÃO elimina a avaliação (o enunciado só manda eliminar
// marcadores, destaques e notas); a avaliação continua a contar para a classificação média da publicação.
const reviewSchema = new Schema({
  reader: { type: Schema.Types.ObjectId, ref: 'Reader', required: true },
  publicationId: { type: Number, required: true },                    // PublicationId do CATALOGO_BE
  rating: {
    type: Number,
    required: [true, 'A classificação é obrigatória.'],
    min: [1, 'A classificação tem de estar entre 1 e 5.'],
    max: [5, 'A classificação tem de estar entre 1 e 5.'],
    validate: { validator: Number.isInteger, message: 'A classificação tem de ser um número inteiro.' }
  },
  comment: { type: commentSchema, default: null },                   // null -> avaliação sem comentário
  reviewDate: { type: Date, default: Date.now }                      // data em que a avaliação foi realizada
});

// cada leitor só pode ter uma avaliação por publicação (também protege contra pedidos simultâneos)
reviewSchema.index({ reader: 1, publicationId: 1 }, { unique: true });

export const Review = model('Review', reviewSchema);


