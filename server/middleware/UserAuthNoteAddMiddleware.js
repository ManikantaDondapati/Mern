import jwt from 'jsonwebtoken';
import user from '../modals/UserAuth.js';

const UserAuthNoteAddMiddleware = async (req, res, next) => {
    try{
        const token = req.headers.authorization.split(" ")[1];
        if(!token){
            return res.status(401).json({success:false ,message: "no token valid"})
        }
        const decoded = jwt.verify(token,"adhgjkae3434ajhg@mhsdf#");

        if(!decoded){
            return res.status(401).json({success:false, message: "token not verified"});
        }

        const AuthUser = await user.findById({_id: decoded.id});
        if(!AuthUser){
            return res.status(401).json({success:false, message: "user not found"});
        }

        const newAuthUser = {name: AuthUser.name , id: AuthUser._id};
        req.user = newAuthUser;
        next();

    }
    catch(error){
        return res.status(500).json({success:false, message:'no user found'});
    }
}

export default UserAuthNoteAddMiddleware;