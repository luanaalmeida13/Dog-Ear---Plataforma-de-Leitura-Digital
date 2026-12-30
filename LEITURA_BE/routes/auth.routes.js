import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/auth.controller.js';

// montado em /api/auth
const router = Router();

// US056/US057 - iniciar sessão (administrador ou leitor): devolve o token JWT a enviar nos pedidos seguintes
router.post('/login',
  celebrate({
    body: Joi.object({
      email: Joi.string().trim().email().required()
        .messages({ '*': 'O email é obrigatório e tem de ser válido.' }),
      password: Joi.string().required()
        .messages({ '*': 'A palavra-passe é obrigatória.' })
    })
  }),
  controller.login);

export default router;
