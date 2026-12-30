// US052 - publicações submetidas e pedidos de alteração pendentes (GET /api/Publications/curator/pending-tasks)
export interface PendingPublication {
    publicationId: number;
    title: string;
    submissionDate: string;
    isbn: string | null;
    publisherName: string;
}

export interface PendingChangeRequest {
    requestId: number;
    publicationId: number;
    originalTitle: string;
    proposedTitle: string;
    proposedSynopsis: string;
    requestDate: string;
}

export interface PendingTasks {
    newSubmissions: PendingPublication[];
    changeRequests: PendingChangeRequest[];
}
