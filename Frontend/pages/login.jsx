import React from 'react'
import { Link,Navigate,useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import toast , { Toaster } from 'react-hot-toast'

const Login = ({setLogged}) => {

   const [email,setEmail] = useState('');
   const [pass,setPass] = useState('');
   const navigate = useNavigate();

   const handleEmail = (e)=>{
    setEmail(e.target.value)
   }

    const handlePass = (e)=>{
    setPass(e.target.value)
   }

    const loginData = async()=>{
     try {
       const response = await axios.post( "http://localhost:3000/api/notes/login",
        {
         email:email,
         password:pass
       },
      {
        withCredentials:true
      }
    )

       if(response.data){
        setLogged(true)
        // console.log("login successfully")
        toast.success("login successfully",{
          duration:2000
        });
        navigate('/')
       }
      // console.log(response.data)

     } catch (error) {
       toast.error(error.response?.data?.message,{
          duration:2000
        })
       console.log("Status:", error.response?.status);
       console.log("Message:", error.response?.data?.message);
     }
    }

    const handleSubmit = (e)=>{
     e.preventDefault();
     loginData();
    //  console.log(email,pass);
   }

  return (
    <>
    
    <div className=' min-h-screen flex flex-col justify-center items-center' >
    
           <div className=' min-h-90 min-w-70 bg-amber-100 rounded-md p-2 shadow-2xl ' >
            <h1 className='m-4 gap-5 text-center text-xl font-semibold' >Login to your account</h1>
    
           <div>
            <form className='flex flex-col'
            onSubmit={handleSubmit}
            >
    
               <label>Enter Email:</label>
               <input className='bg-white rounded-xl m-2 p-2' type="email" placeholder='please entre email'
               value = {email}
               onChange={handleEmail} 
               />
    
               <label>Enter password:</label>
               <input  className='bg-white rounded-xl m-2 p-2' type='password' placeholder='enter password'
               value = {pass}
               onChange={handlePass} 
                /> 
    
               <button className='bg-green-500 p-1 rounded-md m-2 cursor-pointer hover:bg-green-600 ' >Log in</button>
        
           </form>
    
             <p className=' border-t-1  m-2' >Don't have an account?<span className='text-blue-700 p-1 font-semibold' ><Link to='/register' >Register</Link></span></p>
    
           </div>
            
           </div>
    
        </div>

    </>
  )
}

export default Login