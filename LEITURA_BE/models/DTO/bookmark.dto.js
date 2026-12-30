// marcador (US028): posição assinalada pelo leitor numa publicação, com etiqueta opcional
export const toBookmark = (b) => ({
  id: String(b._id),
  readerId: String(b.reader),
  publicationId: b.publicationId,
  position: b.position,
  label: b.label ?? null,
  creationDate: b.creationDate
});