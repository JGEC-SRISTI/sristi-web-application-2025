import mongoose from 'mongoose';

const approvalSchema = new mongoose.Schema(
    {
        //image
        image: {
            type: String,
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        // enum ['upgrade','offline']
        requestType: {
            type: String,
            enum: ['upgrade', 'offline'],
            required: true,
        },
        status: {
            type: String,
            enum: ['accepted', 'pending', 'rejected'],
            default: 'pending',
        },
    },
    { timestamps: true }
);

const Approval = mongoose.model('Approval', approvalSchema);

export default Approval;
