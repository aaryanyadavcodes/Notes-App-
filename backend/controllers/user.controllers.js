import express from 'express'
import { User } from '../models/user.model.js';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

const generateRefreshandAccesstoken = async function(userId){

    // pehle user id se user find karo;
    // fir tokens generate karo;
    // refresh token ko database me save karo;
    // dono token return kar do;

  try {
      const user = await User.findById(userId);
  
      const Accesstoken = await user.generateAccessToken();
      const Refreshtoken = await user.generateRefreshToken();
      user.refresh = Refreshtoken;
  
      await user.save({validateBeforeSave:false}) // agar direct save karunga to password manaege isliye validation false kar do;
  
      return {Accesstoken,Refreshtoken};
  } catch (error) {
     return error.message
  }

}

const register = async(req,res) =>{

    // ab user ko register karwana hai;
    // uske steps :-

    // frontend se user ka data lo;
    // check karo ki koi si field empty to nahi hai;
    // check karo ki email me @ hai ya nahi;
    // username and email ko lowercase me convert karo;
    //  check karo ki user email ke sath pehle se exist to nahi karta hai na;
    // new user create karo;
    // ab access and refresh token generate karo;
    // ab user ko database me save karo and response bhej do user successfully created;
    // ab cookies me Access and Refresh Token set kar do;

   try {
     const {username,email,password} = req.body;
    //   console.log("backend data",username,email,password)

    if(!username || !email || !password){
        return res.status(400).json({
            success:false,
            message:"enter all fields"
        })
    }

    const check_email = email.includes('@gmail.com');
    if(!check_email){
       return res.status(400).json({
            message:"enter correct email"
        })
    }

    const normalUsername = username.trim().toLowerCase();
    const normalEmail = email.trim().toLowerCase();

    const email_checking = await User.findOne({
        email:normalEmail
    })

    if(email_checking){
        return res.status(409).json({
            success:false,
            message:"email already exists"
        })
    }

    const newuser = new User({
        username:normalUsername,
        email:normalEmail,
        password,
    })

    await newuser.save(); // yaha pe newuser ke andar pura object store hai jo save karne ke baad monggose ne return kiya hai , iske andar id,email,name,password sab hai;

    const { Accesstoken , Refreshtoken } = await generateRefreshandAccesstoken(newuser._id);

    const options = {
  httpOnly: true,
  secure: false, // localhost (HTTP) ke liye false; production HTTPS me true
  sameSite: "lax",
  path: "/",
  }; 

    res.status(200)
    .cookie("Accesstoken",Accesstoken,options)
    .cookie("Refreshtoken",Refreshtoken,options)
    .json({
        message:"user created successfully",
        user:{
            username:normalUsername,
            email:normalEmail
        },
        // Accesstoken,
        // Refreshtoken
    })
   } catch (error) {
    res.status(500).json({
        success:false,
        message:error.message
    })
   }
}

const login = async(req,res) =>{
    try {
        
        // ab user ko login karwana hai , user registered hai;
        // login steps :-

        // frontend se user ka data lo;
        // check karo ki koi filed empty to nahi hai;
        // email ko trim and lowercase me convert karo;
        // fir check kar lo ki user exists karta hai ya nahi , agar exists nahi karta to bolo ki pehle aap register karo ya sign in karo;
        // ab password check karo ki shi hai ya nahi , agar false to bolo enter correct password;
        // bas ab login karwa do , username and email send kar do as a response;

        const {email,password} = req.body;
        console.log("login data",email,password)

        if(!email || !password){
            return res.status(409).json({
                success:false,
                message:"all fields are required"
            })
        }

        const correct_email = email.trim().toLowerCase();
        // console.log(correct_email);

        const findUser = await User.findOne({
            email:correct_email
        })

        console.log(findUser)

        // console.log(findUser);

        if(!findUser){
            return res.status(409).json({
                success:false,
                message:"user does not exists , please register first"
            })
        }

        const checking_password = await findUser.isMatch(password);
        // console.log(checking_password);

        console.log(checking_password)

        if(!checking_password){
             return res.status(409).json({
                success:false,
                message:"please enter correct password"
            })
        }

        // generate access and refresh token;
        const { Accesstoken , Refreshtoken } = await generateRefreshandAccesstoken(findUser._id)
        // console.log("generate both tokens")
        // console.log("Access",Accesstoken)
        // console.log("refresh",Refreshtoken)

       const options = {
             httpOnly: true,
             secure: false, // localhost (HTTP) ke liye false; production HTTPS me true
             sameSite: "lax",
             path: "/",
             };

        res.status(200)
        .cookie("Accesstoken",Accesstoken,options)
        .cookie("Refreshtoken",Refreshtoken,options)
        .json({
            success:true,
            message:"login successfully",
            user:{
                email:correct_email
            },
            // Accesstoken,
            // Refreshtoken
        })

    } catch (error) {
        res.status(500).json({
            sucess:false,
            message:error.message
        })
    }
}

const logout = async(req,res) =>{

    // ab yaha hame user ko logout karwana hai , kaise karwaenge;
    // hame pata hona chchiye ki konsa user login hai is server pe;
    // lekin hamare pass logout me to user ka kuch bhi data available nahi hai to kaise user ko pata lagenge;
    // yaha pe hame middleware help karega , ham middleware ki help se user ko rakh lenge and fir jwt se uski id nikal lenge;
    // user ka pata lagne ke baad , uska refresh and access token empty kar denge and user ki cookie bhi clear kar denge;
    // fir user logout ho jayega;

    // request ke andar user object hai , waha se mene uss user ki id nikal li hai;
   try {
     const userId = req.user._id;
     await User.findByIdAndUpdate(
         userId,
         {
             // batao ki update kya karna hai ,
             // set operator se update karo;
             $set:{
                 refresh:""
             }
         },
             {
                new:true // return me updated value milegi;
             }
     )
 
     // ab cookies clear kar do;
    const options = {
  httpOnly: true,
  secure: false, // localhost (HTTP) ke liye false; production HTTPS me true
  sameSite: "lax",
  path: "/",
  };
 
    res.status(200)
     .clearCookie("Accesstoken",options)
     .clearCookie("Refreshtoken",options)
     .json({
         success:true,
         message:"user loggod out successfully , done bhai-saheb"
     })
 
   } catch (error) {
    res.status(404).json({
        success:false,
        message:"error hai yaha pe"
    })
   }
}

const RefreshAccessToken = async(req,res) =>{

    // jab aapka access token expire ho jaye to ye function naya access token generate karega , par kaise,
    // cookie se refresh token lo;
    // token verify karo;
    // decodedToken se id nikalo;
    // id se user nikalo , user se uska refresh token nikalo and cookie wale refresh tokens se match karo;
    // id se naya access token generate karo;
    // cookie me naya access token bhej do;

   try {
     const token = req.cookies?.Refreshtoken || req.body?.Refreshtoken;
     
     if(!token){
         return res.status(404).json({
         success:false,
         message:"unauthorized request"
     })
     }
 
     const decodeToken = await jwt.verify(token,process.env.REFRESH_JWT_SECRET);
 
     const userId = decodeToken._id;
     const user = await User.findById(userId);
 
     if(!user){
         return res.status(404).json({
         success:false,
         message:"unauthorized request"
     })
     }
 
     if(token !== user.refresh){
         return res.status(401).json({
         success:false,
         message:"refesh token is expired"
     })
     }
 
    //  const { Accesstoken,Refreshtoken } = await generateRefreshandAccesstoken(userId);
    const Accesstoken = await user.generateAccessToken();
 
     const options = {
         httpOnly:true,
         secure:true
     }
 
     return res.status(200)
     .cookie("Accesstoken",Accesstoken,options)
     .json({
         success:true,
         message:"Access token generate successfully",
         Accesstoken:Accesstoken
     })
   } catch (error) {
    return res.status(500).json({
        success:false,
        message:error.message
    })
   }
}

const checkAuth = async(req,res)=>{

    try {
        console.log("user is authenticated")
        return res.status(200).json({
            success:true,
            message:"user is authenticated",
            user:req.user
        })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success:false,
            message:"user is not authenticated"
        })
    }

}

export {register,login,logout,RefreshAccessToken,checkAuth};