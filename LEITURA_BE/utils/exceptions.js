export class HttpException extends Error {
    constructor(status, message) {
        super(message);
        this.name = this.constructor.name;
        this.status = status;
    }
}

export class BadRequestException extends HttpException {
    constructor(message) {
        super(400, message);
    }
}

export class ForbiddenException extends HttpException {
    constructor(message) {
        super(403, message);
    }
}

export class NotFoundException extends HttpException {
    constructor(message) {
        super(404, message);
    }
}

export class ConflictException extends HttpException {
    constructor(message) {
        super(409, message);
    }
}

export class BadGatewayException extends HttpException {
    constructor(message) {
        super(502, message);
    }
}

export class ServiceUnavailableException extends HttpException {
    constructor(message) {
        super(503, message);
    }
}

// US056/US057 - pedido sem token ou com token inválido/expirado
export class UnauthorizedException extends HttpException {
    constructor(message) {
        super(401, message);
    }
}
