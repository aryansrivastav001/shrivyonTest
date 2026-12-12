import connectDB from "@/lib/db";
import { NextRequest,NextResponse } from "next/server";
import UserModel from "@/model/user.model";
import bcrypt from "bcryptjs";

export async function  POST(req:NextRequest) {
  try {
 await connectDB()
  const {name,email,password}=await req.json()
 const existerUser=await UserModel.findOne({email})
 if(existerUser){
  return NextResponse.json(
    {message:"email already exist!"},
    {status:400}
  )
 }
 if(password.length<6){
  return NextResponse.json(
    {message:"password must be at least 6 characters"},
    {status:400}
  )
 }
 const hashPasswrod=await bcrypt.hash(password,10)
 const user=await UserModel.create({
  username: name,
  email,
  password: hashPasswrod,
  address: "Not Provided"
 })
 return NextResponse.json(
  user,
  {status:200}
 )
  } catch (error) {
   return NextResponse.json(
    {message:`register error ${error}`},
    {status:500}
   )
  }
}
