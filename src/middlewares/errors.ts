import type { NextFunction, Request, Response } from "express";
import { DomainError } from "../types/errors.js";

export function errorMiddleware(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if(err instanceof DomainError) {
        res.status(err.statusCode).json({
            error: err.message,
            code: err.code
        })
        return
    }
    console.error("Erreur sauvage apparait", err)
    res.status(500).json({
        error: "Erreur sauvage apparu",
        code: "WILD_ERROR"
    })
}