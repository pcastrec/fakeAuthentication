import { Router, type Request, type Response } from "express";
import { create, findAll, findById, remove } from "../services/users.services.js";
import { ForbiddenError } from "../types/errors.js";

export const userRouter = Router()

userRouter.get('', (req: Request, res: Response) => {
    const result = findAll()
    res.status(200).json(result)
})

userRouter.get('/:id', (req: Request, res: Response) => {
    const { id } = req.params
    const user = findById(String(id))
    if (!user) return res.sendStatus(404)
    res.status(200).json(user)
})

userRouter.post('', (req: Request, res: Response) => {
    const { email, password } = req.body
    if (!email || !password) return res.sendStatus(400)
    const user = create(email, password)
    res.status(201).json(user)
})

userRouter.delete('/:id', (req: Request, res: Response) => {
    const id = String(req.params.id)
    const user = findById(id)
    if (!user) return res.sendStatus(404)
    if (req.user?.sub === id) throw new ForbiddenError("Impossible de se supprimer")
    remove(id)
    res.status(200).json({ message: `Utilisateur ${id} supprime` })
})