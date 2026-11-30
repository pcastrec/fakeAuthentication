export type Role = 'admin' | 'manager' | 'user'

export interface User {
    id: string
    email: string
    passwordHash: string
    role: Role
}

export interface TokenPayload {
    sub: string
    email: string
    role: Role
}

export interface Order {
    id: string
    owner: string
    reference: string
    totalAmount: number
    status: "pending" | "paid"
}

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload
        }
    }
}