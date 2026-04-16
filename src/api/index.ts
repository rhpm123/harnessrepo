import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import authRoutes from './auth'
import userRoutes from './users'
import { AppError } from '../modules/core/errors'

export function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  app.get('/', (_req, res) => {
    res.json({
      name: 'Harness Engineering API',
      version: '1.0.0',
      status: 'running',
    })
  })

  app.get('/health', (_req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
    })
  })

  app.use('/api/auth', authRoutes)
  app.use('/api/users', userRoutes)

  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({ success: false, error: error.message })
      return
    }

    res.status(500).json({ success: false, error: 'Internal server error' })
  })

  return app
}

const port = Number(process.env.PORT ?? 3000)
const isExecutedDirectly = process.argv[1]?.endsWith('src\\api\\index.ts') || process.argv[1]?.endsWith('src/api/index.ts')

if (process.env.NODE_ENV !== 'test' && isExecutedDirectly) {
  createApp().listen(port, () => {
    console.log(`Harness Engineering API listening on http://localhost:${port}`)
  })
}
