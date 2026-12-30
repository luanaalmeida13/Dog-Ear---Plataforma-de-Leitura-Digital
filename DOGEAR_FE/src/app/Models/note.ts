// nota (LEITURA_BE, US030/US047): texto associado a uma posição ou a um destaque
export interface Note {
    id: string;
    highlightId: string | null;     // null -> nota associada a uma posição
    position: number;
    text: string;
    creationDate: string;
    lastModifiedDate: string | null;
}