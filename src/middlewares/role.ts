import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types/authentication.js";

export function requireRole(...allowedRoles: Role[]) {
    return (req: Request, res: Response, next: NextFunction): void => {
        if (!req.user) {
            res.status(401).json({ error: "Non authentifié" })
            return
        }
        if (!allowedRoles.includes(req.user.role)) {
            res.status(403).json({
                error: "role insuffisant",
                requiredRoles: allowedRoles,
                currentRole: req.user.role
            })
            return
        }
        next()
    }
}