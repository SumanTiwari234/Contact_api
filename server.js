import express from 'express';
import mongoose from 'mongoose';
// to get data in req.body, we needed to parsed the data for that use below method
import bodyParser from 'express';
import userRouter from './Routes/user.js';
import contactRouter from './Routes/contact.js';
import {config} from "dotenv";

const app = express();

app.use(bodyParser.json());

// .env setup
config({path:'.env'})

// User Router(it will act as middleware)
app.use('/api/user', userRouter);

// contact Router
app.use('/api/contact',contactRouter);

// Mongodb connectivity   ,p :9ikJhsrbdoQEdqIC ,u:sumantiwari12678_db_user
mongoose.connect( 
    process.env.MONGO_URL
     ,
    {
        dbName: 'Contact_API_with_Full_Authentication'
    }
)
    .then(() => console.log('MongoDb Connected...!!!'))
    .catch((err) => console.log(err));


// home route
app.get('/', (req, res) => {
    res.json({ message: "this is home route working in postman " })
})




const port = process.env.PORT;
app.listen(port, () => console.log(`server is running on port ${port}`));