export const toLibraryItem = (i) => ({
  id: String(i._id),
  readerId: String(i.reader),
  publicationId: i.publicationId,
  title: i.title,
  cover: i.cover ?? null,
  publicationType: i.publicationType,
  extension: i.extension,
  addedDate: i.addedDate,
  readingStatus: i.readingStatus,
  currentPosition: i.currentPosition,
  progress: i.extension > 0 ? Math.round(i.currentPosition / i.extension * 100) : 0,   // percentagem lida
  lastReadDate: i.lastReadDate
});
