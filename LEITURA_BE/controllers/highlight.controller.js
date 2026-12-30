import * as service from '../services/highlight.service.js';

export async function createHighlight(req, res) {
  const { readerId, publicationId } = req.params;
  const created = await service.createHighlight(readerId, publicationId, req.body);
  res.status(201)
    .location(`/api/readers/${readerId}/publications/${publicationId}/highlights/${created.id}`)
    .json(created);
}

export async function getHighlights(req, res) {
  res.json(await service.getHighlights(req.params.readerId, req.params.publicationId));
}

export async function deleteHighlight(req, res) {
  await service.deleteHighlight(req.params.readerId, req.params.publicationId, req.params.id);
  res.status(204).end();
}