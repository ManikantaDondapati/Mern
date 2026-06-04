import mongoose from 'mongoose';

const UserAuth = new mongoose.Schema({
    name: {
        type: String,
        required : true
    },
    email: {
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    }
})
const UserAuthModal = mongoose.model('UserAuth', UserAuth);
export default UserAuthModal;
