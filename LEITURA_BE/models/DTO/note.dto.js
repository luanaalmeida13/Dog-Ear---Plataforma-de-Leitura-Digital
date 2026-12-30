// listagem das notas de uma publicação (o leitor e a publicação já estão no URL)
export const toListing = (n) => ({
  id: String(n._id),
  highlightId: n.highlight ? String(n.highlight) : null,   // null -> nota associada a uma posição
  position: n.position,
  text: n.text,
  creationDate: n.creationDate,
  lastModifiedDate: n.lastModifiedDate ?? null
});

// detalhe de uma nota (resposta à criação e à alteração)
export const toDetail = (n) => ({
  id: String(n._id),
  readerId: String(n.reader),
  publicationId: n.publicationId,
  highlightId: n.highlight ? String(n.highlight) : null,
  position: n.position,
  text: n.text,
  creationDate: n.creationDate,
  lastModifiedDate: n.lastModifiedDate ?? null
});
