import express from 'express'
import { create,getAll,getOne,edit,deletenote } from '../controllers/note.controllers.js';
import verifyJWT from '../middleware/auth.middleware.js'

const noteRouter = express.Router();

// create note;
noteRouter.post("/create" , verifyJWT , create)

// getAll notes;
noteRouter.get("/getAll", verifyJWT , getAll)

// get one note;
noteRouter.get("/getOne/:notesId", verifyJWT , getOne)

// edit note;
noteRouter.put("/edit/:notesId", verifyJWT , edit)

// delete note;
noteRouter.delete("/deletenote/:notesId" , verifyJWT , deletenote)

export {noteRouter}