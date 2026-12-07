import express from 'express'
import jwt, { decode } from 'jsonwebtoken'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import { User } from '../models/user.model.js'

const verifyJWT = async(req,res,next) =>{

      // ab cookie se access token lekar aao
      // agar cookie ke pass access token ka access nahi hai to 
      // headers se access token le kar aao;
      
      // custom header Authorization Bearer <token>
     try {
         const token = req.cookies?.Accesstoken || req.header("Authorization")?.replace("Bearer ","");

        console.log("Cookies:", req.cookies);
        console.log("Access token:", req.cookies?.Accesstoken);
   
         if(!token){
           return res.status(409).json({
               success:false,
               message:"unauthorized user hai ye"
           })
         }
   
         // ab check karna padega ki token shi hai ya nahi;
         // hamare pass verify token naam ka function hota hai 
         // jo token and secretKey leta hai;
         
         const decodedToken = await jwt.verify(token,process.env.ACCESS_JWT_SECRET) // decodedToken ke pass payload hai , payload hamne id se banaya hai means decodedTOken ke pass id ka access hai;
        //  console.log("decodedToken ",decodedToken);
   
         // decodedToken ke andar hamare pass id hai;
   
         if(!decodedToken){
           return res.status(409).json({
               success:false,
               message:"unauthorized user "
           })
         }
   
         const user = await User.findById(decodedToken._id).select("-password -refresh")
   
         if(!user){
           return res.status(409).json({
               success:false,
               message:"unauthorized user "
           })
         }
   
         // ab yaha pe mere pass login user hai , usko request ke andar ek object bana ke rakh lo;
         req.user = user;
         next();
     } catch (error) {
    if (res.headersSent) {
        return next(error);
    }

    return res.status(401).json({
        success: false,
        message: error.message
    });
}
}

export default verifyJWT