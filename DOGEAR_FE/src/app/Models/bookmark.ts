// marcador (LEITURA_BE, US028/US047): posição assinalada pelo leitor, com etiqueta opcional
export interface Bookmark {
    id: string;
    readerId: string;
    publicationId: number;
    position: number;
    label: string | null;
    creationDate: string;
}