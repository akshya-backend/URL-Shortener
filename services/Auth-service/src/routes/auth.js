import express from 'express';
import * as ctrl from '../controllers/auth_Controller.js';
import authMiddleware, { auth } from '../middleware/authMiddleware.js';
import { signup } from '../controllers/signup_Controller.js';
import login from '../controllers/login_Controller.js';
const router = express.Router();


router.get('/verify', auth, ctrl.verify);
router.get('/guest',authMiddleware, ctrl.verify);
router.post('/refresh', ctrl.refresh);
router.post('/logout', ctrl.logout);
router.post('/signup', authMiddleware,signup);
router.post('/login', login);

export default router;
