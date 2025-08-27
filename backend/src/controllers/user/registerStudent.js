import User from '../../models/user.model.js';

import jwt from 'jsonwebtoken';

const registerStudent = async (req, res) => {
    const {
        username,
        first_name,
        last_name,
        email,
        mobile_no,
        year,
        college,
        department,
        billing_id,
    } = req.body;
    if (
        !username ||
        !first_name ||
        !last_name ||
        !email ||
        !mobile_no ||
        !year ||
        !college ||
        !department
    ) {
        return res.status(400).json({
            success: false,
            message: 'Thik thak kore form fill up kr',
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
            username,
        });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message:
                    'Ai naame e akta baccha register kore ache ar akta naam thakle de',
            });
        }
        const newUser = await User.create({
            username,
            first_name,
            last_name,
            email: email.toLowerCase(),
            mobile_no,
            year,
            college,
            department,
            billing_id: billing_id || null,
        });

        if (!newUser) {
            return res.status(400).json({
                success: false,
                message:
                    'Kichu Somosha hocche ki hocche seta ami to bhujte prchi na ',
            });
        }

        const token = jwt.sign(
            { id: newUser._id, username: newUser.username },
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
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                mobile_no: newUser.mobile_no,
                year: newUser.year,
                college: newUser.college,
                department: newUser.department,
                billing_id: newUser.billing_id,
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

export default registerStudent;
