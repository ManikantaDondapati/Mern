import express from 'express';
import UserAuthModal from '../modals/UserAuth.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const LoginRoute = express.Router();

LoginRoute.post('/login', async (req,res)=>{
    const {email, password} =req.body;
    try{
        const userEmmail = await UserAuthModal.findOne({email});
        if(!userEmmail){
            return res.status(401).json({success:false,message: 'user not registerd'});
        }

        const isMatchPassword = await bcrypt.compare(password,userEmmail.password);
        if(!isMatchPassword){
            return res.status(401).json({success:false,message: 'Invalida credentials'});
        }

        const token = jwt.sign({id:userEmmail._id}, "adhgjkae3434ajhg@mhsdf#",{expiresIn:'1h'})

        return res.status(200).json({success:true,token, userEmmail: {email: userEmmail.email, name: userEmmail.name}, message: 'Login Successfull'})
    }
    catch(error){
        return res.status(500).json({success:false,message: 'server error'});
    }
})

export default LoginRoute
