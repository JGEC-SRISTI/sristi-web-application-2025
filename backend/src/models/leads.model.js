import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true,
        trim: true,
    },
    last_name: {
        type: String,
        required: true,
        trim: true,
    },
    event_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
    },
    phone_no: {
        type: Number,
        required: true,
        unique: true,
    },
});

const Lead = mongoose.model('Lead', leadSchema);

export default Lead;
