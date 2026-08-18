import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is Rquired"]
        },
        email: {
            type: String,
            required: [true, "Email is Required"],
            unique: true
        },
        password: {
            type: String,
            required: true
        }
    });

    export default mongoose.model("User",userSchema);