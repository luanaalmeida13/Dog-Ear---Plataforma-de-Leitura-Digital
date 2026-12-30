import * as service from '../services/library.service.js';

export async function getLibrary(req, res) {
  res.json(await service.getLibrary(req.params.readerId, req.query));
}

export async function addPublication(req, res) {
  const created = await service.addPublication(req.params.readerId, req.body.publicationId);
  res.status(201)
    .location(`/api/readers/${created.readerId}/library/${created.publicationId}`)
    .json(created);
}

export async function removePublication(req, res) {
  await service.removePublication(req.params.readerId, req.params.publicationId);
  res.status(204).end();
}

// US036 - usado pelo CATALOGO_BE antes de retirar uma publicação do catálogo
export async function getPublicationReaders(req, res) {
  res.json(await service.getPublicationReaders(req.params.publicationId));
}
