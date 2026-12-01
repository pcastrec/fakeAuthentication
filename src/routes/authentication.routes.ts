import { Router, type Request, type Response } from "express";
import { loginUser } from "../services/authentication.js";

export const authRouter = Router()

authRouter.post('/login', (req: Request, res: Response) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ error: "Email et mot de passe requis" })
    }
    const token = loginUser(email, password)
    if (!token) {
        return res.status(401).json({ error: "Invalide credentials" })
    }
    res.status(200).json({
        token,
        tokenType: "Bearer",
        expiresIn: '1h'
    })
})