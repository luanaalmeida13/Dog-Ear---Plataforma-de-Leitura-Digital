import { Router } from 'express';
import { celebrate, Joi } from 'celebrate';
import * as controller from '../controllers/reader.controller.js';
import { authenticate, authorize, onlyOwnReader, Roles } from '../middleware.js';

// montado em /api/readers
const router = Router();

const readerParams = {
  id: Joi.string().hex().length(24).required()
    .messages({ '*': 'O id do leitor tem de ter 24 caracteres hexadecimais.' })
};

const name = Joi.string().trim().min(1).max(100)
  .messages({ '*': 'O nome é obrigatório e tem de ter entre 1 e 100 caracteres.' });
const email = Joi.string().trim().email()
  .messages({ '*': 'O email é inválido.' });
const birthDate = Joi.date().iso().less('now')
  .messages({ '*': 'A data de nascimento tem de ser uma data (AAAA-MM-DD) anterior à data atual.' });
// US057 - palavra-passe para iniciar sessão
const password = Joi.string().min(8).max(100)
  .messages({ '*': 'A palavra-passe tem de ter entre 8 e 100 caracteres.' });

const unknownField = { 'object.unknown': 'O campo {#label} não é permitido.' };

// US018 - registar-se como leitor (utilizador não autenticado); a palavra-passe serve para iniciar sessão (US057)
router.post('/',
  celebrate({
    body: Joi.object({
      name: name.required(),
      email: email.required(),
      birthDate: birthDate.required(),
      password: password.required()
    }).messages(unknownField)
  }),
  controller.createReader);

// US019 + US057 - consultar os dados pessoais (só o próprio leitor, autenticado)
router.get('/:id',
  celebrate({ params: readerParams }),
  authenticate,
  authorize(Roles.READER),
  onlyOwnReader('id'),
  controller.getReaderById);

// US019 + US057 - alterar os dados pessoais (só o próprio leitor, autenticado; indicar pelo menos um dos campos)
router.patch('/:id',
  celebrate({
    params: readerParams,
    body: Joi.object({ name, email, birthDate, password })
      .min(1)
      .messages({
        ...unknownField,
        'object.min': 'Indique pelo menos um dos campos a alterar: name, email, birthDate ou password.'
      })
  }),
  authenticate,
  authorize(Roles.READER),
  onlyOwnReader('id'),
  controller.updateReader);

export default router;
