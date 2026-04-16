import type { Request, RequestHandler, Response } from 'express'
import { ConflictError, NotFoundError, ValidationError } from '../../modules/core/errors'
import { updateUser } from '../../modules/core/user'

export const updateUserHandler: RequestHandler = async (req: Request, res: Response) => {
  try {
    const result = await updateUser({
      userId: String(req.params.id),
      partialData: req.body ?? {},
    })

    res.status(200).json({ success: true, data: result.user })
  } catch (error) {
    if (error instanceof ValidationError || error instanceof ConflictError || error instanceof NotFoundError) {
      res.status(error.statusCode).json({
        success: false,
        error: 'errors' in error ? undefined : error.message,
        errors: error instanceof ValidationError ? error.errors : undefined,
      })
      return
    }

    res.status(500).json({ success: false, error: 'Failed to update user' })
  }
}
