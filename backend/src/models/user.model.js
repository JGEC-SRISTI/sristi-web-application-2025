import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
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
        email: {
            type: String,
            required: true,
            // unique: true,
            trim: true,
            lowercase: true,
        },
        mobile_no: {
            type: String,
            required: true,
            // unique: true,
            trim: true,
        },
        year: {
            type: String,
            required: true,
        },
        college: {
            type: String,
            enum: ['JGEC', 'Other'],
            default: 'JGEC',
            required: true,
        },
        department: {
            type: String,
            required: true,
        },
        billing_id: {
            type: String,
            default: null,
        },
        razorpay_response: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },
        events: [
            {
                type: String,
            },
        ],
        teams: [
            {
                type: String,
            },
        ],
        earned_points: {
            type: Number,
            required: true,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model('User', userSchema);

export default User;
