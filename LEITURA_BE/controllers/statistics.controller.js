import * as service from '../services/statistics.service.js';

// US035 - estatísticas de leitura das publicações da editora
export async function getPublisherStatistics(req, res) {
  res.json(await service.getPublisherStatistics(req.params.publisherId));
}
