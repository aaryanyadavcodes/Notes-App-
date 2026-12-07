// yaha pe user model banana hai , 
/*
username,
email,
password,
createdAt,updatedAt
*/

import express from 'express'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

const UserSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    refresh:{
        type:String
    }
},{timestamps:true})

//yaha pe password ko hash karte hai , we will use pre middleware hook here, pre hook will ensure that if we save user in our database it our hash 
// user's password , is user password is already hash it will do nothing;

// hook schema par lagega;
UserSchema.pre("save",async function(){
   if (!this.isModified("password")) return;

    // yaha pe hash kar do password ko with help of bcrypt library;
    const hashed_password = await bcrypt.hash(this.password,10);
    this.password = hashed_password;
})

UserSchema.methods.isMatch = async function(userPassword){
    return await bcrypt.compare(userPassword,this.password); // true means password correct , false means password incorrect;
}

// generate token;
UserSchema.methods.generateRefreshToken = function(){
    return jwt.sign({
        _id:this._id
    },
    process.env.REFRESH_JWT_SECRET,
    {
        expiresIn:"7d"
    }
)
}

UserSchema.methods.generateAccessToken = function(){
    return jwt.sign({
        _id:this._id,
    },
    process.env.ACCESS_JWT_SECRET,
    {
        expiresIn:"1d"
    }
)
}

const User =  mongoose.model("User",UserSchema); // User is name of model and ye model kiske basis pe banana hai , ye model mujhe UserSchema ke basis pe banana hai;

export {User};