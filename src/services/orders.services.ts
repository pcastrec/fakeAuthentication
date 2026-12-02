import { store } from "../data/store.js";
import type { Order, OrderOptions } from "../types/types.js";

export function findAllOrder(owner: string, options: OrderOptions): Order[] {
    return store.orders.filter(o => {
        const owned = o.owner === owner
        const matchMax = o.totalAmount <= options.max
        const matchMin = o.totalAmount >= options.min
        const matchStatus = o.status === options.status
        return owned && matchMin && matchMax && matchStatus
    })
}

export function findOrderById(id: string, owner: string): Order | undefined {
    return store.orders.find(o => o.id === id && o.owner === owner)
}

export function createOrder(reference: string, totalAmount: number, owner: string): Order {
    // On pourrait checker totalAmount > 0
    const order: Order = {
        id: String(store.orders.length + 101),
        reference, totalAmount, owner, status: "pending"
    }
    store.orders.push(order)
    return order
}

export function removeOrder(id: string): void {
    store.orders = store.orders.filter(o => o.id !== id)
}