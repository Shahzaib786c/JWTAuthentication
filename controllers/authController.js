import bcrypt from "bcryptjs";
import model from "../models/userModel.js";
import userModel from "../models/userModel.js";

export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name, !email, !password) {
            res.status(400).json(
                {
                    message: "All fields are Required"
                })
        }

        const existingUser = await userModel.findone({ email })
        if (existingUser) {
            return res.status().json(
                {
                    message: "Email Already Registered"
                });
        }

        const hashPassword = await bcrypt.hash(password, 12);

        const user = await userModel.create({
            name,
            email,
            password: hashPassword
        });
        res.status().json({
            message: "User Registered Successfully !",
            user: { id: user._id, name: user.name, email: user.email }
        });
    }
    catch (error) {
        res.status(500).json({
            message: err.message
        });
    }
}