import { store } from "../data/store.js";
import type { User } from "../types/authentication.js";
import { hashPassword } from "./authentication.js";

export function findAll(): Partial<User>[] {
    return store.users.map(u => {
        const { passwordHash, ...rest } = u
        return rest
    })
}

export function findById(id: string): Partial<User> | null {
    const user = store.users.find(u => u.id === id)
    if (!user) return null
    const { passwordHash, ...rest } = user
    return rest
}

export function create(email: string, password: string): Partial<User> {
    const user: User = {
        email,
        role: "user",
        id: String(store.users.length + 1),
        passwordHash: hashPassword(password)
    }
    store.users.push(user)
    const { passwordHash, ...rest } = user
    return rest
}

export function remove(id: string): void {
    store.users = store.users.filter(u => u.id !== id)
}