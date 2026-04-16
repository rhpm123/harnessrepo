/**
 * User routes
 */

import { Router } from 'express'
import { createUserHandler } from './create'
import { getUserHandler } from './get'
import { updateUserHandler } from './update'
import { deleteUserHandler } from './delete'

const router = Router()

/**
 * @route   POST /users
 * @desc    Create a new user
 * @access  Private (admin only)
 */
router.post('/', createUserHandler)

/**
 * @route   GET /users/:id
 * @desc    Get user by ID
 * @access  Private
 */
router.get('/:id', getUserHandler)

/**
 * @route   PUT /users/:id
 * @desc    Update user
 * @access  Private
 */
router.put('/:id', updateUserHandler)

/**
 * @route   DELETE /users/:id
 * @desc    Delete user
 * @access  Private (admin only)
 */
router.delete('/:id', deleteUserHandler)

export default router
