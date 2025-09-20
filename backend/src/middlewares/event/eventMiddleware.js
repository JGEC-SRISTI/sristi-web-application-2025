// import Event from '../../models/events.model.js';
import mongoose from 'mongoose';

// checks if the events exsts to prevent DRY in multiple contorlleers
// ! needed event model to make it functionla and test it 


const eventMiddleware = async (req, res, next) => {
    const { eventId } = req.params;
    if (!eventId) {
        return res.status(400).json({
            success: false,
            message: 'Event ID to de age  ',
        });
    }
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
        return res.status(400).json({
            success: false,
            message: '-_- tui nishcoi kichu bal bichi id type krchish',
        });
    }
    try {
        // In the future if some make the Event schmeaa
        const findEvent = await Event.findById(eventId);
        if (!findEvent) {
            return res.status(404).json({
                success: false,
                message: 'No Event Found',
            });
        }

        req.event = findEvent;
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

export default eventMiddleware;
