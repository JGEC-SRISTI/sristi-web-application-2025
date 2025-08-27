import Lead from '../../models/leads.model.js';
import jwt from 'jsonwebtoken';

const organizerLogin = async (req, res) => {
    const { phone_no } = req.body;
    if (!phone_no || phone_no.length != 10) {
        return res.status(400).json({
            success: false,
            message: 'Please a valid Phone Number',
        });
    }
    if (!process.env.SECRET || !process.env.NODE_ENV) {
        return res.status(500).json({
            success: false,
            message: 'Missing ENVs',
        });
    }
    try {
        const findOrganizer = await Lead.findOne({ phone_no });
        if (!findOrganizer) {
            return res.status(404).json({
                success: false,
                message:
                    'Ai phone number e kono Organizer paini doya koriya thik number din ',
            });
        }

        const token = jwt.sign(
            { id: findOrganizer._id, phone_no: findOrganizer.phone_no },
            process.env.SECRET,
            {
                expiresIn: '7d',
            }
        );
        res.cookie('organizerAuthToken', token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: 'lax',
            path: '/',
            secure: process.env.NODE_ENV === 'production',
        });
        res.status(200).json({
            success: true,
            message: `Namaste ${findOrganizer.first_name} ${findOrganizer.last_name}`,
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
export default organizerLogin;
