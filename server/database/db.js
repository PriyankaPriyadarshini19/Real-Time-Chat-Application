import mongoose from "mongoose";

export const dbConnection = () => {
    mongoose.connect(process.env.MONGO_URL, {
        dbName: "MERN_STACK_CHAT_APPLICATION",
    }).then(()=>{
        console.log("Connected to database.");
    }).catch((err)=>{
        console.log(`Error connection to database: ${err.message || err}`)
    });
};