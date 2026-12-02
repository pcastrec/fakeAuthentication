export type Role = 'admin' | 'manager' | 'user'
export type OrderStatus = 'pending' | 'paid'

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
    status: OrderStatus
}

export interface OrderOptions {
    status?: OrderStatus | undefined
    max: number
    min: number
}

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload
        }
    }
}