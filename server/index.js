import express from 'express';
const app = express();
import AuthRoute from './router/UserAuthRoute.js';
import connectToDB from './configure/Database.js';
import LoginRoute from './router/UserLoginRoute.js';
import cors from 'cors';
import UserAuthNoteAdd, { userAuthDeleteRouter, userAuthrouter, userAuthUpdateRouter } from './router/UserAuthNoteAdd.js';
app.use(cors());
app.use(express.json());

connectToDB()
.then(()=>{
    console.log("DB Connected");
    app.listen(5000,()=>{
        console.log('server running.....')
    })
})
.catch(()=>{
    console.log("DB Not Connected")
})

app.use('/api/data',AuthRoute)
app.use('/api/data',LoginRoute)
app.use('/api/data',UserAuthNoteAdd);
app.use('/api/data',userAuthrouter);
app.use('/api/data',userAuthUpdateRouter);
app.use('/api/data',userAuthDeleteRouter);