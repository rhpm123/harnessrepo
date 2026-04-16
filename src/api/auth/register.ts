import type { Request, RequestHandler, Response } from 'express'
import { ConflictError, ValidationError } from '../../modules/core/errors'
import { register, validateCredentials } from '../../modules/core/auth/register'

export const registerHandler: RequestHandler = async (req: Request, res: Response) => {
  try {
    const { email = '', password = '', name = '' } = req.body ?? {}

    const validation = validateCredentials(email, password)
    const errors = [...validation.errors]

    if (!name || name.trim().length < 2) {
      errors.push('Name must be at least 2 characters')
    }

    if (errors.length > 0) {
      throw new ValidationError(errors)
    }

    const result = await register(email, password, name)

    res.status(201).json({
      success: true,
      data: {
        userId: result.userId,
        sessionToken: result.sessionToken,
        expiresAt: result.expiresAt.toISOString(),
        user: result.user,
        isNewUser: true,
      },
    })
  } catch (error) {
    if (error instanceof ValidationError) {
      res.status(error.statusCode).json({ success: false, errors: error.errors })
      return
    }

    if (error instanceof ConflictError) {
      res.status(error.statusCode).json({ success: false, error: error.message })
      return
    }

    res.status(500).json({ success: false, error: 'Internal server error' })
  }
}
