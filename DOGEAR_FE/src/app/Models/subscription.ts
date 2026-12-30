// subscrição de um leitor (LEITURA_BE); status: PENDENTE, ATIVA, CANCELADA ou EXPIRADA
export interface Subscription {
    id: string;
    readerId: string;
    planId: number;
    planDesignation: string | null;
    status: string;
    requestDate: string;
    startDate: string | null;
    endDate: string | null;
    activationDate: string | null;
    cancellationDate: string | null;
}
