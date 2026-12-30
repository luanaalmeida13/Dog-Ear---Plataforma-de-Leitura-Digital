import jwt from 'jsonwebtoken';
import { HttpException, UnauthorizedException, ForbiddenException } from './utils/exceptions.js';

// papéis dos utilizadores autenticados (vão no token JWT, campo "role")
export const Roles = Object.freeze({
    ADMINISTRATOR: 'Administrator',
    READER: 'Reader'
});

// emissor e destinatário dos tokens (o CATALOGO_BE valida os mesmos valores)
export const JWT_ISSUER = 'DOGEAR_LEITURA_BE';
export const JWT_AUDIENCE = 'DOGEAR';

//middleware to use for all requests
export const requestLogger = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`);
    });
    next();
}

// US056/US057 - autenticação: o pedido tem de trazer "Authorization: Bearer <token>" com um token válido
// (fica em req.user o conteúdo do token: { sub, role, name })
export function authenticate(req, res, next) {
    const [scheme, token] = (req.headers.authorization ?? '').split(' ');
    if (scheme !== 'Bearer' || !token) {
        return next(new UnauthorizedException('Tem de iniciar sessão para aceder a esta funcionalidade.'));
    }
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET, { issuer: JWT_ISSUER, audience: JWT_AUDIENCE });
        next();
    } catch {
        next(new UnauthorizedException('A sessão é inválida ou expirou. Inicie sessão novamente.'));
    }
}

// US056/US057 - autorização: só deixa passar os utilizadores com um dos papéis indicados
export const authorize = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
        return next(new ForbiddenException('Não tem permissão para aceder a esta funcionalidade.'));
    }
    next();
}

// US057 - o leitor só pode consultar e alterar os seus próprios dados (o id do URL tem de ser o do token)
export const onlyOwnReader = (paramName) => (req, res, next) => {
    if (req.user?.sub !== req.params[paramName]) {
        return next(new ForbiddenException('Só pode consultar e alterar os seus próprios dados.'));
    }
    next();
}

export function errorHandler(err, req, res, next) {
    if (err instanceof HttpException) {
        return res.status(err.status).json({ error: err.message });
    }
    // corpo do pedido com JSON mal formado (erro do express.json())
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'O corpo do pedido não é um JSON válido.' });
   }
    console.error(err);
    res.status(500).json({ error: 'Erro interno do servidor' });
}
