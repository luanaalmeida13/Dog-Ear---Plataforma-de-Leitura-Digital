import * as service from '../services/note.service.js';

export async function createNote(req, res) {
  const { readerId, publicationId } = req.params;
  const created = await service.createNote(readerId, publicationId, req.body);
  res.status(201)
    .location(`/api/readers/${readerId}/publications/${publicationId}/notes/${created.id}`)
    .json(created);
}

export async function getNotes(req, res) {
  res.json(await service.getNotes(req.params.readerId, req.params.publicationId, req.query));
}

export async function updateNote(req, res) {
  res.json(await service.updateNote(req.params.readerId, req.params.publicationId, req.params.id, req.body));
}

export async function deleteNote(req, res) {
  await service.deleteNote(req.params.readerId, req.params.publicationId, req.params.id);
  res.status(204).end();
}