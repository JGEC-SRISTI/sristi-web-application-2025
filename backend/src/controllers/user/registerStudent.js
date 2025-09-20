//? this is for testing the logic, will be rm after google o auth completion

import User from '../../models/user.model.js';

import jwt from 'jsonwebtoken';

const studentRegister = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({
            success: false,
            message: 'Please prvovide your email',
        });
    }

    if (!process.env.SECRET || !process.env.NODE_ENV) {
        return res.status(500).json({
            success: false,
            message: 'Missing ENVs',
        });
    }

    try {
        const existingUser = await User.findOne({
            email,
        });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Alredy registered',
            });
        }

        // validating email

        const newUser = await User.create({
            email: email.toLowerCase(),
            isEmailVerified: true,
        });

        if (!newUser) {
            return res.status(400).json({
                success: false,
                message: 'Error creating user',
            });
        }

        const token = jwt.sign(
            { id: newUser._id, email: newUser.email },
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

        res.status(201).json({
            success: true,
            message: 'User Created Successfully',
            redirectUrl: `${process.env.FRONTEND_URL}/completeProfile`,
            user: {
                id: newUser._id,
                email: newUser.email,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message,
        });
    }
};

export default studentRegister;
