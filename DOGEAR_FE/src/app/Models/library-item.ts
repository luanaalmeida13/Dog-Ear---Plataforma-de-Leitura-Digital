// publicação da biblioteca pessoal do leitor (LEITURA_BE); readingStatus: POR LER, EM LEITURA ou CONCLUÍDA
export interface LibraryItem {
    id: string;
    readerId: string;
    publicationId: number;
    title: string;
    cover: string | null;
    publicationType: string;
    extension: number;
    addedDate: string;
    readingStatus: string;
    currentPosition: number;
    progress: number;       // percentagem lida
    lastReadDate: string | null;
}
