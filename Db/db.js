import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const connectDB = () => {
    try{
        mongoose.connect(process.env.MONGODB_URI)
        console.log('db has been connected')
    }
    catch(err){
        console.log(err);
    }

}