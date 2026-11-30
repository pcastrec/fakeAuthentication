import { Router, type Request, type Response } from "express";
import { store } from "../data/store.js";

export const userRouter = Router()
/**
 * CRUD (Create, Read, Update, Delete)
 */
userRouter.get('', (req: Request, res: Response) => {
    res.status(200).json(store.users)
})
userRouter.get('/:id', (req: Request, res: Response) => {
    //Retourne l'utilisateur avec l'id selectionner depuis le BDD
})
userRouter.post('', (req: Request, res: Response) => {
    // Ajoute un utilisateur en BDD
})
userRouter.delete('/:id', (req: Request, res: Response) => {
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