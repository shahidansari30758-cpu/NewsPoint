import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/User.js";
import connectDB from "./config/db.js";
import bcrypt from "bcryptjs";

dotenv.config();

async function seedAdmin() {
    try {
        await connectDB();

        const user = await User.findOne({
            email: "admin@news.com"
        });

        if (user) {
            console.log("Admin already exists");
        } 
        else {
            const password = "News@12345";

            const hashedPassword = await bcrypt.hash(password, 10);

            await User.create({
                name: "News Admin",
                email: "admin@news.com",
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin Created Successfully");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedAdmin();