import express from 'express'
import { register,login,logout,RefreshAccessToken,checkAuth } from '../controllers/user.controllers.js';
import  verifyJWT from '../middleware/auth.middleware.js';

const router = express.Router();

router.post("/register",register);
router.post("/login",login)
router.post("/logout", verifyJWT , logout)
router.post("/RefreshAccessToken",RefreshAccessToken);
router.get("/check-auth",verifyJWT,checkAuth)

export {router}