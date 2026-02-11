import mongoose from "mongoose";

export const dbConnect  = async()=>{
    try{
        const uri = process.env.MONGO_URI as string
        await mongoose.connect(uri)
        console.log("DB connected successfully")
    }
    catch(err){
        console.log(err)
    }
}