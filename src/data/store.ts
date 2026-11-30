import { hashPassword } from "../services/authentication.js";
import type { Order, User } from "../types/authentication.js";

export const store: { users: User[], orders: Order[] } = {
    users: [
        {
            id: "1",
            email: "admin@cda.local",
            passwordHash: hashPassword("@dmin"),
            role: "admin"
        },
        {
            id: "2",
            email: "manager@cda.local",
            passwordHash: hashPassword("m@n@ger"),
            role: "manager"
        },
        {
            id: "3",
            email: "user@cda.local",
            passwordHash: hashPassword("user"),
            role: "user"
        }
    ],
    orders: [
        { id: "101", reference: "CMD-2026-001", totalAmount: 149.9, status: "paid", owner: "1" },
        { id: "102", reference: "CMD-2026-002", totalAmount: 89, status: "pending", owner: "1" },
        { id: "103", reference: "CMD-2026-003", totalAmount: 149.9, status: "paid", owner: "2" },
    ]
}