import express from 'express';
import eventMiddleware from '../../../middlewares/event/eventMiddleware.js';
import { studentAuthMiddleware } from '../../../middlewares/auth/authMiddleware.js';
import registerStudent from '../../../controllers/user/registerStudent.js';
import joinTeam from '../../../controllers/user/events/joinTeam.js';
import soloRegister from '../../../controllers/user/events/soloRegister.js';

const router = express.Router();

router.post(
    '/:eventId/team/register',
    studentAuthMiddleware,
    eventMiddleware,
    registerStudent
);
router.post(
    '/:eventId/team/:teamId/join',
    studentAuthMiddleware,
    eventMiddleware,
    joinTeam
);
router.post(
    '/:eventId/solo/:userId/login',
    studentAuthMiddleware,
    eventMiddleware,
    soloRegister
);

export default router;
