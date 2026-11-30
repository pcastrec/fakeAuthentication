import { Router, type Request, type Response } from "express";
import { authMiddleware } from "../middlewares/authentication.js";
import { requireRole } from "../middlewares/role.js";
import { store } from "../data/store.js";

export const userRouter = Router()

userRouter.delete('/:id', [authMiddleware, requireRole('admin')], (req: Request, res: Response) => {
    const userId = req.params.id
    const user = store.users.find(u => u.id === userId)
    if (!user) {
        return res.status(404).json({ error: "Utilisateur introuvable" })
    }
    if (req.user?.sub === userId) {
        return res.status(400).json({ error: "Impossible de supprimer son propre compte" })
    }
    store.users = store.users.filter(u => u.id !== userId)
    res.status(200).json({ message: `Utilisateur ${userId} supprime` })
})