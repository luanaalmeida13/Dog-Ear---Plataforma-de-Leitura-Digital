import { Schema, model } from 'mongoose';

// cores possíveis de um destaque (guardadas em PT, como os estados das subscrições)
export const HighlightColor = Object.freeze({
  YELLOW: 'AMARELO',
  GREEN: 'VERDE',
  BLUE: 'AZUL',
  PINK: 'ROSA',
  ORANGE: 'LARANJA'
});

// em alternativa a um nome da lista, a cor pode ser um código hexadecimal #RRGGBB
export const HEX_COLOR_PATTERN = /^#[0-9A-F]{6}$/i;

// destaque (US029): excerto de uma publicação que o leitor pretende realçar
const highlightSchema = new Schema({
  reader: { type: Schema.Types.ObjectId, ref: 'Reader', required: true },
  publicationId: { type: Number, required: true },                    // PublicationId do CATALOGO_BE
  position: {                                                         // página; o máximo (extensão da publicação) é validado no service
    type: Number,
    required: true,
    min: [1, 'A posição tem de ser maior ou igual a 1.'],
    validate: { validator: Number.isInteger, message: 'A posição tem de ser um número inteiro.' }
  },
  text: {                                                             // excerto transcrito pelo leitor
    type: String,
    required: true,
    trim: true,
    maxLength: [1000, 'O texto do excerto não pode ter mais de 1000 caracteres.']
  },
  color: {                                                            // nome da lista ou código hexadecimal
    type: String,
    trim: true,
    uppercase: true,                                                  // 'amarelo' -> 'AMARELO', '#ffff00' -> '#FFFF00'
    validate: {
      validator: (c) => Object.values(HighlightColor).includes(c) || HEX_COLOR_PATTERN.test(c),
      message: 'A cor {VALUE} não é válida (use AMARELO, VERDE, AZUL, ROSA, LARANJA ou o formato #RRGGBB).'
    },
    default: HighlightColor.YELLOW
  },
  creationDate: { type: Date, default: Date.now }
});

// pesquisa por leitor e publicação, ordenada por posição (listagem da US029, eliminação em bloco na US025)
highlightSchema.index({ reader: 1, publicationId: 1, position: 1 });

export const Highlight = model('Highlight', highlightSchema);