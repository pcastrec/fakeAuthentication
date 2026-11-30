export const env = {
    port: Number(process.env.PORT) || 3000,
    jwtSecret: process.env.JWT_SECRET || "dev_secret_a_changer_en_prod",
    jwtExpiresIn: '1h' as const
}