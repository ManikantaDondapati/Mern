import mongoose from 'mongoose';

const connectToDB = async ()=>{
    await mongoose.connect('mongodb+srv://ManiMernPrep:AmmaNannaNM439@cluster1.qrxguac.mongodb.net/').then(()=>{
        console.log("DB Connected");   
    })
}

export default connectToDB;