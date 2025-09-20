import { connectDB } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

connectDB()

export async function POST(request: NextRequest) {
    try {
        const { username, email, password } = await request.json();
        const user = await User.findOne({email: email})
        if(user) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = await User.create({ username, email, password: hashedPassword });
        return NextResponse.json(
            { 
                message: "User created successfully", 
                success: true, 
                user: newUser 
            }, 
            { status: 201 }
        );
    } catch (error:any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
