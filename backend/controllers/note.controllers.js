import express from 'express';
import { Notes } from '../models/notes.model.js';
import { User } from '../models/user.model.js';

const create = async(req,res) =>{

    // steps to create a note;
    // frontend se data lo;
    // check karo ki koi filed empty to nahi hai;
    // user ki id lo req.user se and uss id ko notes object me rakho for reference of that user;
    // ek new notes ka object banao and database me save kar do;

try {
        const { title,description } = req.body;
    
        if(!title || !description){
            return res.status(401).json({
                success:false,
                message:"all fields are required"
            })
        }
    
        // console.log(req.user);
        const userId = await req.user._id; // req ke andar user hai uske andar uski id hai _id naam se;
        const newnote = new Notes({
            title,
            description,
            createdby:userId
        })
    
        const savekaronoteko = await newnote.save();
        // console.log("saved note",savekaronoteko);
    
        res.status(200).json({
            success:true,
            message:"note created successfully",
            Notes:{
                title,
                description,
                createdby:userId
            }
        })
} catch (error) {
    res.status(409).json({
        success:false,
        message:error.message
    })
}
}

const getAll = async(req,res) =>{
    
    // steps to find all notes of user which is login;
    // first -> here we need id of that user which is login,
    // middleware help to verify that user if login or not;
    // we will take id from req.user;
    // we will find note of that user in notes model;
    // then send object to frontend developer;

    try {

        const userId = req.user._id;
        // console.log(req.user);

        const notes = await Notes.find( {createdby : userId} );

        res.status(200).json({
            success:true,
            message:"all notes fetched successfully",
            note : notes
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getOne = async(req,res) =>{

    // steps for find one note;
    // find id of logged-in user , then find id of that note from parametre;
    // find by id in notes model using userid and notesid;
    // then show result;

    try {
            const { notesId } = req.params;
            const userId = req.user._id;
        
            const note = await Notes.findOne({ _id:notesId , createdby:userId })

            if(note === null){
                res.status(200).json({
                    message:"no notes created by user .. "
                })
            }
        
            res.status(200).json({
                success:true,
                message:"note fetch successfully",
                data : note
            })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const edit = async(req,res) =>{

    // steps to edit a note;
    // find userId and noteId;
    // find and update note;
    // return note;

    try {
        const { notesId } = req.params;
        const userId = req.user._id;
    
        const note = await Notes.findOneAndUpdate(
            { _id:notesId , createdby:userId },
            {
                $set:req.body // ho sakta hai ki user ne title change kiya ho ya fir user ne description change kiya ho , ham direct req.body karenge
                // express khud pata laga lega ki user ne kya change kiya hai and use updata kar dega , hame manually likhne ki need nahi hai;
            },{
                new:true // return me updated value aayegi
            }
        )

        if(!note){
            return res.status(409).json({
                success:false,
                message:"note not found we can not edit it"
            })
        }
    
        res.status(200).json({
            success:true,
            message:"note edited successfully",
            data:note
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }

}

const deletenote = async(req,res) =>{
    
    // user ki id lo and notes ki id lo;
    // find and remove in db with user and notes id;

    try {

        const { notesId } = req.params;
        const userId = req.user._id;
        
        console.log(notesId)
        console.log(userId)

        const deletenote = await Notes.findOneAndDelete({ _id:notesId , createdby:userId});
        // console.log("deleted note ",deletenote);

        if(!deletenote){
            return  res.status(401).json({
            success:false,
            message:"note not exits"
        })
        }

        return res.status(200).json({
            success:true,
            message:"note deleted successfully",
            data : deletenote
        })

    } catch (error) {
        return res.status(409).json({
        success:false,
        message:error.message
        // message:"delete me error hai bhaiya"
    })
    }
}


export { create,getAll,getOne,edit,deletenote };