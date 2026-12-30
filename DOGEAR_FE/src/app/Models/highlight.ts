// destaque (LEITURA_BE, US029/US047): excerto realçado numa posição, com uma cor
export interface Highlight {
    id: string;
    position: number;
    text: string;
    color: string;          // AMARELO, VERDE, AZUL, ROSA, LARANJA ou #RRGGBB
    creationDate: string;
}