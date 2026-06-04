import express from 'express';
import UserAuthModal from '../modals/UserAuth.js';
import bcrypt from 'bcrypt';
const AuthRoute = express.Router();

AuthRoute.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const userEmail = await UserAuthModal.findOne({ email });
        if (userEmail) {
            return res.status(401).json({ success: false, message: 'user already registered' })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new UserAuthModal({
            name: name,
            email: email,
            password: hashedPassword
        })
        await newUser.save()
        return res.status(200).json({ success: true, message: 'Accounted Created Successfully' });
    } catch (error) {
        return res.status(200).json({ success: false, message: 'error' });
    }
})

export default AuthRoute;