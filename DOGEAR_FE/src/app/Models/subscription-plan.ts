// plano de subscrição ativo, tal como o CATALOGO_BE o mostra ao público (GET /api/SubscriptionPlans/active)
export interface SubscriptionPlan {
    subscriptionPlanId: number;
    designation: string;
    price: number;
    duration: string;
    maxPublications: number | null;
    isUnlimited: boolean;
    publicationTypes: string[];
}

// US054 - plano na gestão do administrador (GET /api/SubscriptionPlans)
export interface SubscriptionPlanListItem {
    subscriptionPlanId: number;
    code: string;
    designation: string;
    price: number;
    duration: string;
    isActive: boolean;
}

// US054 - detalhe de um plano (GET /api/SubscriptionPlans/:id)
export interface SubscriptionPlanDetail extends SubscriptionPlanListItem {
    maxPublications: number | null;
    isUnlimited: boolean;
    publicationTypes: { publicationTypeId: number; designation: string; isActive: boolean }[];
}

// dados enviados ao criar ou alterar um plano (maxPublications null -> ilimitado)
export interface SubscriptionPlanData {
    code: string;
    designation: string;
    price: number;
    duration: string;
    maxPublications: number | null;
    publicationTypeIds: number[];
}
