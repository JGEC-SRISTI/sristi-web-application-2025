import express from 'express';
import registerStudent from '../../../controllers/user/registerStudent.js';
import studentLogin from '../../../controllers/user/studentLogin.js';
import studentProfile from '../../../controllers/user/studentProfile.js';
import { studentAuthMiddleware } from '../../../middlewares/auth/authMiddleware.js';

const router = express.Router();
router.post('/register/student', registerStudent);
router.post('/auth/student', studentLogin);
router.post('/auth/organizer', studentLogin);
router.get('/:studentId/profile', studentAuthMiddleware, studentProfile);

export default router;
