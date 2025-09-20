import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        googleId: {
            type: String,
            unique: true,
            sparse: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please fill a valid email address',
            ],
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },

        profile: {
            username: {
                type: String,
                // required: true,
                unique: true,
                default: null,
                trim: true,
            },
            first_name: {
                type: String,
                default: null,
                // required: true,
                trim: true,
            },
            last_name: {
                type: String,
                // required: true,
                trim: true,
                // default: null,
                default: null,
            },
            mobile_no: {
                type: String,
                // required: true,
                default: null,
                // unique: true,
                trim: true,
            },
            year: {
                type: String,
                // required: true,
                default: null,
            },
            college: {
                type: String,
                enum: ['JGEC', 'Other'],
                default: 'JGEC',
                // required: true,
            },
            department: {
                type: String,
                // required: true,
                default: null,
            },
        },
        packages: {
            type: String,
            enum: ['full', 'half', 'none'],
            default: 'none',
        },
        paymentPlan: {
            type: String,
            enum: ['full', 'partial', 'none'],
            default: 'none',
        },
        role: {
            type: String,
            default: 'User',
        },
        // ! These ar important but keeping it under comment tag will uncommnet them
        // ! when the event and team controllers are completed and
        // ! when working on payment gateway
        // billing_id: {
        //     type: String,
        //     default: null,
        // },
        // razorpay_response: {
        //     type: mongoose.Schema.Types.Mixed,
        //     default: null,
        // },
        // events: [
        //     {
        //         type: mongoose.Schema.Types.ObjectId,
        //         ref: 'Event',
        //     },
        // ],
        // teams: [
        //     {
        //         type: mongoose.Schema.Types.ObjectId,
        //         ref: 'Team',
        //     },
        // ],
        // earned_points: {
        //     type: Number,
        //     required: true,
        //     default: 0,
        // },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model('User', userSchema);

export default User;
