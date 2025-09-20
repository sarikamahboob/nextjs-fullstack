import { connectDB } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

connectDB()

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();
        const user = await User.findOne({email: email})
        if(!user) {
            return NextResponse.json({ error: "User does not exist" }, { status: 400 });
        }
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(!isPasswordCorrect) {
            return NextResponse.json({ error: "Invalid password" }, { status: 400 });
        }
        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email,
        }
        const token = await jwt.sign(tokenData, process.env.JWT_SECRET!, { expiresIn: "1d" });
        const response = NextResponse.json(
            { 
                message: "User logged in successfully", 
                success: true, 
            }
        );
        response.cookies.set("token", token, { httpOnly: true });
        return response;
    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}