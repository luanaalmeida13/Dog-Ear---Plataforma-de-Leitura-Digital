// US054 - editora (CATALOGO_BE: /api/Publishers)
export interface PublisherListItem {
    publisherId: number;
    name: string;
}

export interface Publisher extends PublisherListItem {
    nipc: string;
    email: string;
    address: string;
}

// dados enviados ao registar uma editora
export interface PublisherData {
    name: string;
    nipc: string;
    email: string;
    address: string;
}
