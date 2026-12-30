import { NotFoundException, BadGatewayException } from '../../utils/exceptions.js';

// pedido GET ao CATALOGO_BE: 404 -> NotFound; sem ligação, timeout ou outro erro -> BadGateway
async function getFromCatalogo(path, notFoundMessage) {
    let res;
    try {
        res = await fetch(
            `${process.env.CATALOGO_BE_URL}${path}`,
            { signal: AbortSignal.timeout(5000) }
        );
    } catch {
        throw new BadGatewayException('A web API do CATALOGO_BE não está disponível.');
    }
    if (res.status === 404) throw new NotFoundException(notFoundMessage);
    if (!res.ok) throw new BadGatewayException(`O CATALOGO_BE falhou (${res.status}).`);
    return await res.json();
}

// US017 do CATALOGO_BE - só devolve publicações PUBLICADAS (com extensão e designação do tipo)
export async function getCatalogPublicationById(id) {
    return await getFromCatalogo(
        `/api/Catalog/${encodeURIComponent(id)}`,
        `A publicação com id=${id} não existe no catálogo.`
    );
}

// tipo de publicação por id ou designação (indica se admite destaques)
export async function getPublicationTypeByValue(value) {
    return await getFromCatalogo(
        `/api/PublicationTypes/${encodeURIComponent(value)}`,
        `O tipo de publicação ${value} não existe.`
    );
}