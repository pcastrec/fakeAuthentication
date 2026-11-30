import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'
import { env } from "../env.js";
import type { TokenPayload } from "../types/authentication.js";

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    const header = req.headers.authorization
    if (!header || !header.startsWith('Bearer ')) {
        res.status(401).json({ error: 'Token manquant ou invalide' })
        return
    }
    const token = header.slice("Bearer ".length).trim()
    try {
        req.user = jwt.verify(token, env.jwtSecret) as TokenPayload
        next()
    } catch (error) {
        res.status(401).json({ error: "Token invalide ou expiré" })
    }
}