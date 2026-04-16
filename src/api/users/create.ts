import type { Request, RequestHandler, Response } from 'express'
import { ConflictError, ValidationError } from '../../modules/core/errors'
import { createUser } from '../../modules/core/user'

export const createUserHandler: RequestHandler = async (req: Request, res: Response) => {
  try {
    const { email = '', password = '', name = '' } = req.body ?? {}
    const result = await createUser({ email, password, name })

    res.status(201).json({
      success: true,
      data: result.user,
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
