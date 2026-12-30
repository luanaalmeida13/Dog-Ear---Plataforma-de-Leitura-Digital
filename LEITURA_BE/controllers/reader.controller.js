import * as service from '../services/reader.service.js';

// US018 - registar-se como leitor
export async function createReader(req, res) {
  const created = await service.createReader(req.body);
  res.status(201)
     .location(`/api/readers/${created.id}`)
     .json(created);
}

// US019 - consultar os dados pessoais
export async function getReaderById(req, res) {
  res.json(await service.getReaderById(req.params.id));
}

// US019 - alterar os dados pessoais
export async function updateReader(req, res) {
  res.json(await service.updateReader(req.params.id, req.body));
}
