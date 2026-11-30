import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'
import { store } from '../data/store.js'
import type { TokenPayload } from '../types/authentication.js'
import { env } from '../env.js'

export function hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex')
    const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex')
    return `${salt}:${derivedKey}`
}

export function verifyPassword(password: string, hashPassword: string): boolean {
    const [salt, keyHex] = hashPassword.split(':')
    if(!salt || !keyHex) return false

    const keyBuffer = Buffer.from(keyHex, 'hex')
    const derivedBuffer = crypto.scryptSync(password, salt, 64)

    if(keyBuffer.length !== derivedBuffer.length) return false
    return crypto.timingSafeEqual(keyBuffer, derivedBuffer)
}

export function loginUser(email: string, password: string): string | null {
    const user = store.users.find(u => u.email.toLowerCase() === email.toLowerCase())

    if(!user || !verifyPassword(password, user.passwordHash)) {
        return null
    }

    const payload: TokenPayload = {
        sub: user.id,
        email: user.email,
        role: user.role
    }

    return jwt.sign(payload, env.jwtSecret, {expiresIn: env.jwtExpiresIn})
}