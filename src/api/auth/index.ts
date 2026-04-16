/**
 * Auth routes
 */

import { Router } from 'express'
import { loginHandler } from './login'
import { registerHandler } from './register'
import { logoutHandler } from './logout'

const router = Router()

/**
 * @route   POST /auth/login
 * @desc    Login user
 * @access  Public
 */
router.post('/login', loginHandler)

/**
 * @route   POST /auth/register
 * @desc    Register new user
 * @access  Public
 */
router.post('/register', registerHandler)

/**
 * @route   POST /auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post('/logout', logoutHandler)

export default router
