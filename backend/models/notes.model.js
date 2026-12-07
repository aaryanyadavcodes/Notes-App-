import express from "express";
import mongoose from "mongoose";

const notesschema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    createdby:{
        // yaha mujhe user table se reference lena hai;
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},{timestamps:true})

const Notes = new mongoose.model("Notes",notesschema)

export { Notes }