import * as service from '../services/reading.service.js';

export async function readNextPage(req, res) {
  res.json(await service.readNextPage(req.params.readerId, Number(req.params.publicationId)));
}

export async function readPreviousPage(req, res) {
  res.json(await service.readPreviousPage(req.params.readerId, Number(req.params.publicationId)));
}

export async function readCurrentPage(req, res) {
  res.json(await service.readCurrentPage(req.params.readerId, Number(req.params.publicationId)));
}

export async function readPageAt(req, res) {
  res.json(await service.readPageAt(req.params.readerId, Number(req.params.publicationId), Number(req.params.position)));
}