import { store } from "../data/store.js";
import type { Order } from "../types/authentication.js";

export function findAllOrder(owner: string): Order[] {
    return store.orders.filter(o => o.owner === owner)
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