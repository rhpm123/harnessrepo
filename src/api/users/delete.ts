import type { Request, RequestHandler, Response } from 'express'
import { NotFoundError } from '../../modules/core/errors'
import { deleteUser } from '../../modules/core/user'

export const deleteUserHandler: RequestHandler = async (req: Request, res: Response) => {
  try {
    const result = await deleteUser({ userId: String(req.params.id) })
    res.status(200).json({ success: true, data: result })
  } catch (error) {
    if (error instanceof NotFoundError) {
      res.status(error.statusCode).json({ success: false, error: error.message })
      return
    }

    res.status(500).json({ success: false, error: 'Failed to delete user' })
  }
}
