import express, { type Request, type Response } from 'express'
import { env } from './env.js'
import { userRouter } from './routes/users.routes.js'
import { authMiddleware } from './middlewares/authentication.js'
import { requireRole } from './middlewares/role.js'
import { authRouter } from './routes/authentication.routes.js'
import { orderRouter } from './routes/orders.routes.js'
import { errorMiddleware } from './middlewares/errors.js'

// Creation de l'instance de notre application express
const app = express()

// Middleware permettant de parser automatiquement les corps JSON
// des requetes entrantes (req.body)
app.use(express.json())

// Gestion de la requete "GET" sur '/'
app.get('/', (req: Request, res: Response) => {
    console.log(req.body)
    res.status(200).send({ message: "Success" })
})

app.use('/auth', authRouter)
app.use('/users', [authMiddleware, requireRole('admin')], userRouter)
app.use('/orders',[authMiddleware], orderRouter)

app.use(errorMiddleware)

// Demarrage le serveur HTTP et écouter sur le port 3000
app.listen(env.port, () => console.log(`http://localhost:${env.port}`))