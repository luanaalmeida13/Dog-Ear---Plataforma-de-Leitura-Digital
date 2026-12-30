// página lida (US027): o texto da página e o progresso de leitura atualizado
export const toPage = (item, text) => ({
  publicationId: item.publicationId,
  title: item.title,
  position: item.currentPosition,                                    // página (ou minuto, nos audiolivros) que acabou de ser lida
  extension: item.extension,
  text,
  readingStatus: item.readingStatus,
  progress: Math.round(item.currentPosition / item.extension * 100), // percentagem lida
  lastReadDate: item.lastReadDate
});