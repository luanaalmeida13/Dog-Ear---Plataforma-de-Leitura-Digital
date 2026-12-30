import * as service from '../services/auth.service.js';

// US056/US057 - iniciar sessão
export async function login(req, res) {
  res.json(await service.login(req.body));
}
