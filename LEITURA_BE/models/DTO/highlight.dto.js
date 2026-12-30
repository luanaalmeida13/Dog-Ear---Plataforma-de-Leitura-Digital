// listagem dos destaques de uma publicação (o leitor e a publicação já estão no URL)
export const toListing = (h) => ({
  id: String(h._id),
  position: h.position,
  text: h.text,
  color: h.color,
  creationDate: h.creationDate
});

// detalhe de um destaque (resposta à criação)
export const toDetail = (h) => ({
  id: String(h._id),
  readerId: String(h.reader),
  publicationId: h.publicationId,
  position: h.position,
  text: h.text,
  color: h.color,
  creationDate: h.creationDate
});