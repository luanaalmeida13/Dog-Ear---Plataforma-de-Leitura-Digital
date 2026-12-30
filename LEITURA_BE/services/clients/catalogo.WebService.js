import { BadGatewayException, NotFoundException, ServiceUnavailableException } from '../../utils/exceptions.js';

// URL base do CATALOGO_BE (fica no .env; por omissão o perfil http do launchSettings.json)
const baseUrl = process.env.CATALOGO_BE_URL ?? 'http://localhost:5059';

async function get(path, notFoundMessage) {
  let res;
  try {
    res = await fetch(`${baseUrl}${path}`, { headers: { Accept: 'application/json' } });
  } catch (error) {
    throw new ServiceUnavailableException('O serviço de catálogo (CATALOGO_BE) não está disponível.');
  }
  if (res.status === 404) {
    throw new NotFoundException(notFoundMessage);
  }
  if (!res.ok) {
    throw new BadGatewayException(`O serviço de catálogo respondeu com o estado ${res.status}.`);
  }
  return res.json();
}

// GET api/Publications/{id} -> { publicationId, title, cover, publicationType, extension, status, ... }
export async function getPublication(publicationId) {
  return get(`/api/Publications/${publicationId}`,
    `A publicação com id=${publicationId} não existe.`);
}

// GET api/SubscriptionPlans/{id} -> { subscriptionPlanId, designation, maxPublications, publicationTypes: [{ designation }], ... }
export async function getSubscriptionPlan(planId) {
  return get(`/api/SubscriptionPlans/${planId}`,
    `O plano de subscrição com id=${planId} não existe.`);
}

// GET api/Publications/publisher/{id} -> [{ publicationId, title, status, submissionDate, rejectionReason }] (404 se a editora não existir)
export async function getPublicationsByPublisher(publisherId) {
  return get(`/api/Publications/publisher/${publisherId}`,
    `A editora com id=${publisherId} não existe.`);
}
