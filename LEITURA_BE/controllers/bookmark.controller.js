import * as service from '../services/bookmark.service.js';

export async function createBookmark(req, res) {
  const { readerId, publicationId } = req.params;
  const created = await service.createBookmark(readerId, Number(publicationId), req.body);
  res.status(201)
    .location(`/api/readers/${readerId}/publications/${publicationId}/bookmarks/${created.id}`)
    .json(created);
}

export async function getBookmarks(req, res) {
  res.json(await service.getBookmarks(req.params.readerId, Number(req.params.publicationId)));
}

export async function deleteBookmark(req, res) {
  await service.deleteBookmark(req.params.readerId, Number(req.params.publicationId), req.params.id);
  res.status(204).end();
}