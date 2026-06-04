import mongoose from 'mongoose';

const UserNoteAddSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserAuth',
        required: true,
    },
}, { timestamps: true });

const UserNoteAdd = mongoose.model('UserNoteAdd', UserNoteAddSchema);
export default UserNoteAdd;