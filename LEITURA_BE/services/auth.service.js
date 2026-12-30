import jwt from 'jsonwebtoken';
import * as readerRepo from '../repositories/reader.repository.js';
import { UnauthorizedException } from '../utils/exceptions.js';
import { verifyPassword } from '../utils/password.js';
import { Roles, JWT_ISSUER, JWT_AUDIENCE } from '../middleware.js';
import { toSession } from '../models/DTO/auth.dto.js';

const TOKEN_DURATION = '2h';

// token JWT assinado com o segredo partilhado com o CATALOGO_BE (JWT_SECRET no .env)
function createToken(id, role, name) {
  return jwt.sign({ role, name }, process.env.JWT_SECRET, {
    subject: id,
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
    expiresIn: TOKEN_DURATION
  });
}

// US056/US057 - o administrador fica configurado no .env (ADMIN_EMAIL/ADMIN_PASSWORD); os leitores estão no MongoDB
export async function login({ email, password }) {
  const wrongCredentials = new UnauthorizedException('Email ou palavra-passe incorretos.');

  if (email.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase()) {
    if (password !== process.env.ADMIN_PASSWORD) throw wrongCredentials;
    return toSession(createToken('admin', Roles.ADMINISTRATOR, 'Administrador'), 'admin', Roles.ADMINISTRATOR, 'Administrador');
  }

  const reader = await readerRepo.findByEmailWithPassword(email);
  if (!reader || !reader.password || !verifyPassword(password, reader.password)) {
    throw wrongCredentials;
  }
  const id = String(reader._id);
  return toSession(createToken(id, Roles.READER, reader.name), id, Roles.READER, reader.name);
}
