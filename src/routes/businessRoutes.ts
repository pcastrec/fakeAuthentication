import { Router, type Request, type Response } from "express";
import { store } from "../data/store.js";
import { authMiddleware } from "../middlewares/authentication.js";

export const businessRouter = Router()

businessRouter.get('/orders', (req: Request, res: Response) => {
    res.status(200).json({ data: store.orders })
})

businessRouter.delete('/orders/:id', [authMiddleware], (req: Request, res: Response) => {
    const orderId = req.params.id
    const order = store.orders.find(o => orderId === o.id)

    if (!order) return res.sendStatus(404)
    if (order.status === 'paid') return res.sendStatus(403)
    if (req.user?.sub !== order.owner) return res.sendStatus(403)

    store.orders = store.orders.filter(o => o.id !== orderId)
    res.status(200).json({ message: `Order ${orderId} supprimé` })
})