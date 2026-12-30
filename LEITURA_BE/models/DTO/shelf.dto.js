// estante pessoal (US026): nome e publicações da biblioteca que lá estão
export const toShelf = (s) => ({
  id: String(s._id),
  readerId: String(s.reader),
  name: s.name,
  publicationIds: s.publicationIds,
  publicationCount: s.publicationIds.length
});