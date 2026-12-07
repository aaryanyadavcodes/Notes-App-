import mongoose from "mongoose";

const connectDB = async () => {

    try {
        const buildConnection = await mongoose.connect(process.env.MONGO_URI); // after successful connection it return a Mongoose connection object
        // console.log(`MongoDB Connected: ${connection.connection.host}`); // connnection -> mongodb connection result , host -> MongoDB server ka hostname.
        console.log("mongoDB connected Successfully");
    } catch (error) {
        console.log("Error in mongodb connection",error);
        process.exit(1);
    }
}

export default connectDB;