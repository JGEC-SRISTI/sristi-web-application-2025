import User from '../../models/user.model.js';
import jwt from 'jsonwebtoken';

const studentLogin = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: 'Provide an email',
        });
    }

    if (!process.env.SECRET || !process.env.NODE_ENV) {
        return res.status(500).json({
            success: false,
            message: 'Missing ENVs',
        });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Email not registered',
            });
        }
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.SECRET,
            { expiresIn: '7d' }
        );

        res.cookie('userAuthToken', token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: 'lax',
            path: '/',
            secure: process.env.NODE_ENV === 'production',
        });
        return res.status(200).json({
            success: true,
            message: 'Login successful.',
            user: {
                id: user._id,

                email: user.email,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
};

export default studentLogin;
