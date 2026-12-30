// estante pessoal do leitor (LEITURA_BE)
export interface Shelf {
    id: string;
    readerId: string;
    name: string;
    publicationIds: number[];
    publicationCount: number;
}
