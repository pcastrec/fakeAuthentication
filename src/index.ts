import express, { type Request, type Response } from 'express'
import { env } from './env.js'
import { authRouter } from './routes/authRoutes.js'
import { businessRouter } from './routes/businessRoutes.js'
import { userRouter } from './routes/usersRoutes.js'
import { authMiddleware } from './middlewares/authentication.js'
import { requireRole } from './middlewares/role.js'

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
app.use('/business', businessRouter)

// Demarrage le serveur HTTP et écouter sur le port 3000
app.listen(env.port, () => console.log(`http://localhost:${env.port}`))