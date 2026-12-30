// página lida (LEITURA_BE, US027/US046): texto da página e progresso de leitura atualizado
export interface Page {
    publicationId: number;
    title: string;
    position: number;           // página atual (0 = a leitura ainda não começou)
    extension: number;          // nº total de páginas (ou minutos, nos audiolivros)
    text: string | null;        // null quando a leitura ainda não começou
    readingStatus: string;      // POR LER, EM LEITURA ou CONCLUÍDA
    progress: number;           // percentagem lida
    lastReadDate: string | null;
}