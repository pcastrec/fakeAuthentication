import { Router, type Request, type Response } from "express";
import { createOrder, findAllOrder, findOrderById, removeOrder } from "../services/orders.services.js";

export const orderRouter = Router()

orderRouter.get('', (req: Request, res: Response) => {
    const orders = findAllOrder(req.user?.sub!)
    res.status(200).json(orders)
})

orderRouter.get('/:id', (req: Request, res: Response) => {
    const id = String(req.params.id)
    const order = findOrderById(id, req.user?.sub!)
    if (!order) res.sendStatus(404)
    res.status(200).json(order)
})

orderRouter.post('', (req: Request, res: Response) => {
    const { reference, totalAmount } = req.body
    if (!reference || !totalAmount) return res.sendStatus(400)
    const order = createOrder(reference, totalAmount, req.user?.sub!)
    res.status(201).json(order)
})

orderRouter.delete('/:id', (req: Request, res: Response) => {
    const id = String(req.params.id)
    const order = findOrderById(id, req.user?.sub!)

    if (!order) return res.sendStatus(404)
    if (order.status === 'paid') return res.sendStatus(403)
    removeOrder(id)
    res.status(200).json({ message: `Order ${id} supprimé` })
})