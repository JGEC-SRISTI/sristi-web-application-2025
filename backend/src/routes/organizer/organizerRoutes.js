import express from 'express';
import { organizerAuthMiddleware } from '../../middlewares/auth/authMiddleware.js';
import organizerLogin from '../../controllers/organizers/organizerLogin.js';

const router = express.Router();

router.post('/:eventId/auth', organizerLogin);
router.get('/:eventId', organizerAuthMiddleware);

export default router;
