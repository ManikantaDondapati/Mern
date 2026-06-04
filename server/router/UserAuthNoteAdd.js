import express from 'express';
import UserNoteAdd from '../modals/UserNoteAdd.js';
import UserAuthNoteAddMiddleware from '../middleware/UserAuthNoteAddMiddleware.js';
const UserAuthNoteAdd =  express.Router();
const userAuthrouter = express.Router();
const userAuthUpdateRouter = express.Router();
const userAuthDeleteRouter = express.Router();
const userAuthVerifyRouter = express.Router();

UserAuthNoteAdd.post('/add', UserAuthNoteAddMiddleware ,async(req,res)=>{
    try{
        const {title, description} = req.body;
        const newUserNote = new UserNoteAdd({
            title,
            description,
            userId: req.user.id
        });
        await newUserNote.save();
        return res.status(200).json({success:true, newUserNote,  message:'Note added successfully'});
    }catch(error){
        return res.status(500).json({success:false,message: 'please login'});
    }
});

userAuthVerifyRouter.get('/add/verify', UserAuthNoteAddMiddleware ,async(req,res)=>{
    try{
        return res.status(200).json({success:true, user:req.user , message: 'user verified'});
    }catch(error){
        return res.status(500).json({success:false,message: 'Server error'});
    }  
});


userAuthrouter.get('/add', UserAuthNoteAddMiddleware, async(req,res)=>{
    try{
        const notes = await UserNoteAdd.find({userId: req.user.id});
        if(!notes){
            return res.status(404).json({success:false, message: 'no notes found'});    
        }else{
            return res.status(200).json({success:true, notes, user:req.user});
        }
    }catch(error){
        return res.status(500).json({success:false,message: 'Server error'});
    }
});

userAuthUpdateRouter.put('/add/:id', async(req,res)=>{
    try{
        const {id} = req.params;
        const updatedNote = await UserNoteAdd.findByIdAndUpdate(id, req.body);
        if(!updatedNote){
            return res.status(404).json({success:false,message: 'not not founf'});
        }else{
            return res.status(200).json({success:true, updatedNote, message:'note updated successfully'});
        }
    }catch(error){
        return res.status(500).json({success:false,message: 'Server error'});
    }
});

userAuthDeleteRouter.delete('/add/:id', async(req, res)=>{
    try{
        const {id} = req.params;
        const deletedNote = await UserNoteAdd.findByIdAndDelete(id);
        if(!deletedNote){
            return res.status(404).json({success:false,message: 'note not found'});
        }else{
            return res.status(200).json({success:true, deletedNote, message:'note deleted successfully'});
        }
    }catch(error){
        return res.status(500).json({success:false,message: 'Server error'});
    }
});

export default UserAuthNoteAdd;
export { userAuthrouter };
export { userAuthUpdateRouter };
export { userAuthDeleteRouter };

