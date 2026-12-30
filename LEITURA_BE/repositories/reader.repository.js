import { Reader } from '../models/reader.js';

// US018 - registar um leitor
export async function createReader(data) {
  return await Reader.create(data);
}

// US057 - login: a palavra-passe não vem nas consultas normais (select: false), por isso pede-se explicitamente
export async function findByEmailWithPassword(email) {
  return Reader.findOne({ email: email.trim().toLowerCase() }).select('+password').lean();
}

export async function findById(id) {
  return Reader.findById(id).lean();
}

// US019 - alterar os dados pessoais do leitor
export async function updateById(id, update) {
  return await Reader.findByIdAndUpdate(id, update, {
    returnDocument: 'after',
    runValidators: true
  }).lean();
}
