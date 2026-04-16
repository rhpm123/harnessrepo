import type { Request, RequestHandler, Response } from 'express'
import { NotFoundError } from '../../modules/core/errors'
import { invalidateSession } from '../../modules/core/auth/logout'

export const logoutHandler: RequestHandler = async (req: Request, res: Response) => {
  try {
    const sessionId = String(req.headers['x-session-id'] ?? '')

    if (!sessionId) {
      res.status(401).json({ success: false, error: 'Session ID required' })
      return
    }

    const result = await invalidateSession(sessionId)

    res.status(200).json({
      success: true,
      data: {
        sessionId: result.sessionId,
        invalidatedAt: result.invalidatedAt.toISOString(),
      },
    })
  } catch (error) {
    if (error instanceof NotFoundError) {
      res.status(error.statusCode).json({ success: false, error: error.message })
      return
    }

    res.status(500).json({ success: false, error: 'Failed to logout' })
  }
}
