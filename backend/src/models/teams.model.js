import mongoose from 'mongoose';

const teamSchema = mongoose.Schema({
    team_name: {
        type: String,
        required: true,
        unique: true,
    },
    team_joining_code: {
        type: String,
        required: true,
    },
    team_size: {
        type: Number,
        required: true,
    },
    team_members: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    ],
    event_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true,
    },
    leader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    earned_points: {
        type: Number,
        default: 0,
    },
});

const Team = mongoose.model('Team', teamSchema);

export default Team;
