import User from '../../models/user.model';

// checks if the student is from jolu or other clg

const collegeMiddleware = async (req, res, next) => {
    const { userId } = req.params;
    if (!userId) {
        return res.status(400).json({
            success: false,
            message: 'No user ID found',
        });
    }
    try {
        const findUser = await User.findById(userId);
        if (!findUser) {
            return res.status(404).json({
                success: false,
                message:
                    'Hmm.... SUS tr ID ami khuje pelam na....TRY AAGGAAIINN.',
            });
        }
        if (findUser.college === 'JGEC') {
            return res.status(403).json({
                success: false,
                message:
                    'Solo Participation r joone aka 3rd year Hostel e aste hbe ',
            });
        }
        req.user = findUser;
        next();
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
};

export default collegeMiddleware;
