import jwt from 'jsonwebtoken';

export const studentAuthMiddleware = async (req, res, next) => {
    if (!process.env.SECRET) {
        return res.status(500).json({
            success: false,
            message: 'Missing ENV',
        });
    }

    //for student
    const token = req.cookies['userAuthToken'];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Token paini ami, dhukte debo na',
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET);

        if (!decoded) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized Access',
            });
        }
        // console.log(decoded);

        req.student = decoded;

        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token Expired! Please log in again',
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message,
        });
    }
};

export const organizerAuthMiddleware = async (req, res, next) => {
    if (!process.env.SECRET) {
        return res.status(500).json({
            success: false,
            message: 'Missing ENV',
        });
    }

    //for org
    const token = req.cookies['organizerAuthToken'];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Token paini ami, dhukte debo na',
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET);

        if (!decoded) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized Access',
            });
        }
        // console.log(decoded);

        //gets the id,phn number
        req.organizer = decoded;

        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token Expired! Please log in again',
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message,
        });
    }
};
