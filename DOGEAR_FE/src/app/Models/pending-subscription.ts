// US055 - pedido de subscrição pendente com os dados do leitor (LEITURA_BE, GET /api/subscriptions/pending)
export interface PendingSubscription {
    id: string;
    readerId: string;
    readerName: string | null;
    readerEmail: string | null;
    planId: number;
    planDesignation: string | null;
    status: string;
    requestDate: string;
    startDate: string | null;
}
