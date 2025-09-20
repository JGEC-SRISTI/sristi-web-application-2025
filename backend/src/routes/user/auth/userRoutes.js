import express from 'express';
// import registerStudent from '../../../controllers/user/registerStudent.js';
import studentLogin from '../../../controllers/user/studentLogin.js';
import studentProfile from '../../../controllers/user/studentProfile.js';
import { studentAuthMiddleware } from '../../../middlewares/auth/authMiddleware.js';

import studentRegister from '../../../controllers/user/registerStudent.js';
import completeProfile from '../../../controllers/user/completeProfile.js';
import upgradePackage from '../../../controllers/user/others/upgradePackage.js';
import upload from '../../../middlewares/cloudinary/upload.js';

const router = express.Router();
const REDIRECT_URI = '<http://localhost:8000/auth/google/callback>';

//Google auth

router.get('/auth/google', (req, res) => {
    const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=code&scope=profile email`;
    res.redirect(url);
});

router.post('/register/student', studentRegister);
router.post('/auth/student', studentLogin);
router.put('/:studentId/profile', studentAuthMiddleware, completeProfile);
router.put(
    '/:studentId/profile/upgradePackage',
    studentAuthMiddleware,
    upload.single('file'),
    upgradePackage
);

router.get('/:studentId/profile', studentAuthMiddleware, studentProfile);

export default router;
