import * as service from '../services/shelf.service.js';

export async function getShelves(req, res) {
  res.json(await service.getShelves(req.params.readerId));
}

export async function createShelf(req, res) {
  const { readerId } = req.params;
  const created = await service.createShelf(readerId, req.body);
  res.status(201)
    .location(`/api/readers/${readerId}/shelves/${created.id}`)
    .json(created);
}

export async function renameShelf(req, res) {
  res.json(await service.renameShelf(req.params.readerId, req.params.id, req.body));
}

export async function deleteShelf(req, res) {
  await service.deleteShelf(req.params.readerId, req.params.id);
  res.status(204).end();
}

export async function addPublication(req, res) {
  res.json(await service.addPublication(req.params.readerId, req.params.id, req.body.publicationId));
}

export async function removePublication(req, res) {
  await service.removePublication(req.params.readerId, req.params.id, Number(req.params.publicationId));
  res.status(204).end();
}