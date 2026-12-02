import { Router, type Request, type Response } from "express";
import { loginUser } from "../services/authentication.js";
import { CrendentialsError, FieldRequireError } from "../types/errors.js";

export const authRouter = Router()

authRouter.post('/login', (req: Request, res: Response) => {
    const { email, password } = req.body
    if (!email || !password) {
        throw new FieldRequireError("Email et mot de passe requis")
    }
    const token = loginUser(email, password)
    if (!token) {
        throw new CrendentialsError("Token invalide")
    }
    res.status(200).json({
        token,
        tokenType: "Bearer",
        expiresIn: '1h'
    })
})