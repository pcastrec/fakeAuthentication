export type DomainErrorCode = "NOT_FOUND" | "INVALID_CREDENTIALS" | "FORBIDDEN" | "FIELD_REQUIRED"

export class DomainError extends Error {

    readonly statusCode: number
    readonly code: DomainErrorCode

    constructor(code: DomainErrorCode, statusCode: number, message: string) {
        super(message)
        this.name = "DomainError"
        this.code = code
        this.statusCode = statusCode
        // Object.setPrototypeOf(this, new.target.prototype)
    }
}

export class NotFoundError extends DomainError {
    constructor(message: string) {
        super("NOT_FOUND", 404, message)
        this.name = "NotFoundError"
    }
}

export class ForbiddenError extends DomainError {
    constructor(message: string) {
        super("FORBIDDEN", 403, message)
        this.name = "ForbiddenError"
    }
}

export class CrendentialsError extends DomainError {
    constructor(message: string) {
        super("INVALID_CREDENTIALS", 400, message)
        this.name = "CredentialsError"
    }
}

export class FieldRequireError extends DomainError {
    constructor(message: string) {
        super("FIELD_REQUIRED", 400, message)
        this.name = "FieldRequireError"
    }
}