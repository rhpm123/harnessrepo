import type { Request, RequestHandler, Response } from 'express'
import { TooManyRequestsError, ValidationError, UnauthorizedError } from '../../modules/core/errors'
import { login, validateCredentials } from '../../modules/core/auth/login'

export const loginHandler: RequestHandler = async (req: Request, res: Response) => {
  try {
    const { email = '', password = '' } = req.body ?? {}

    const validation = validateCredentials(email, password)
    if (!validation.valid) {
      throw new ValidationError(validation.errors)
    }

    const result = await login(email, password)

    res.status(200).json({
      success: true,
      data: {
        userId: result.userId,
        sessionToken: result.sessionToken,
        expiresAt: result.expiresAt.toISOString(),
        user: result.user,
      },
    })
  } catch (error) {
    if (error instanceof ValidationError) {
      res.status(error.statusCode).json({ success: false, errors: error.errors })
      return
    }

    if (error instanceof TooManyRequestsError || error instanceof UnauthorizedError) {
      res.status(error.statusCode).json({ success: false, error: error.message })
      return
    }

    res.status(500).json({ success: false, error: 'Internal server error' })
  }
}
