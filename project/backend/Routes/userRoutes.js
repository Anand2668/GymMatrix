import express from 'express';
const router = express.Router();
import * as userController from '../Controllers/user.js';

import memberAuth from '../Auth/memberAuth.js';

// Member Login
router.post('/login', userController.login);

// Get member details (protected route)
router.get('/get-member',memberAuth, userController.getMember);

// Member logout
router.post('/logout', userController.logout);

export default router; 