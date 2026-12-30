import * as repo from '../repositories/reader.repository.js';
import { BadRequestException, ConflictException, NotFoundException } from '../utils/exceptions.js';
import { toReader } from '../models/DTO/reader.dto.js';
import { hashPassword } from '../utils/password.js';

function toHttpException(e) {
  if (e.name === 'ValidationError') return new BadRequestException(Object.values(e.errors).map((err) => err.message).join(' '));
  if (e.code === 11000) return new ConflictException('Já existe um leitor registado com este email.');
  return e;   // qualquer outro erro é um erro do servidor
}

// US018 - registar-se como leitor (nome, email único e data de nascimento)
// US057 - e palavra-passe, que fica guardada cifrada (hash), nunca em texto
export async function createReader({ name, email, birthDate, password }) {
  try {
    return toReader(await repo.createReader({ name, email, birthDate, password: hashPassword(password) }));
  } catch (e) {
    throw toHttpException(e);
  }
}

// US019 - consultar os dados pessoais
export async function getReaderById(id) {
  const found = await repo.findById(id);
  if (!found) {
    throw new NotFoundException(`O leitor com id=${id} não existe.`);
  }
  return toReader(found);
}

// US019 - alterar os dados pessoais (só os campos indicados)
// US057 - também se pode alterar a palavra-passe
export async function updateReader(id, { name, email, birthDate, password }) {
  const update = {};
  if (name !== undefined) update.name = name;
  if (email !== undefined) update.email = email;
  if (birthDate !== undefined) update.birthDate = birthDate;
  if (password !== undefined) update.password = hashPassword(password);

  let updated;
  try {
    updated = await repo.updateById(id, update);
  } catch (e) {
    throw toHttpException(e);
  }
  if (!updated) {
    throw new NotFoundException(`O leitor com id=${id} não existe.`);
  }
  return toReader(updated);
}
