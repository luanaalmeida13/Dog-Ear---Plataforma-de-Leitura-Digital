import { Schema, model } from 'mongoose';

// US018 - leitor: nome, email (único) e data de nascimento
const readerSchema = new Schema({
  name: {
    type: String,
    required: [true, 'O nome é obrigatório.'],
    trim: true,
    minLength: [1, 'O nome é obrigatório.'],
    maxLength: [100, 'O nome não pode ter mais de 100 caracteres.']
  },
  email: {
    type: String,
    required: [true, 'O email é obrigatório.'],
    unique: true,                     // o email é único (não distingue maiúsculas: fica guardado em minúsculas)
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'O email é inválido.']
  },
  birthDate: {
    type: Date,
    required: [true, 'A data de nascimento é obrigatória.'],
    validate: {
      validator: (d) => d < new Date(),
      message: 'A data de nascimento tem de ser anterior à data atual.'
    }
  },
  // US057 - "salt:hash" da palavra-passe (nunca a palavra-passe em texto); não é devolvida nas consultas
  password: { type: String, select: false },
  registrationDate: { type: Date, default: Date.now }
});

export const Reader = model('Reader', readerSchema);
