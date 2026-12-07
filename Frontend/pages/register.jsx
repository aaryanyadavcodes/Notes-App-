import React, { useState,useEffect } from 'react'
import { Link,Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios'
import toast from 'react-hot-toast';

const Register = () => {

    const [name,setName] = useState('')
    const [email,setEmail] = useState('');
    const [pass,setPass] = useState('');
    const navigate = useNavigate();

     const registerData = async () => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/notes/register",
      {
        username:name,
        email:email,
        password:pass
      },
      {
        withCredentials:true
      }
    );

    if(response.data){
       toast.success("login successfully",{
          duration:2000
        });
      navigate('/')
    }
    

  } catch (error) {
     toast.success(error.response?.data?.message,{
              duration:2000
      });
    console.log("error in register", error.response?.data || error.message);
  }
};

   
    const handleName = (e)=>{
      // console.log(e.target.value);
      setName(e.target.value)
      // console.log(name)
    }

    const handleEmail = (e)=>{
      // console.log(e.target.value);
      setEmail(e.target.value)
    }

    const handlePass = (e)=>{
    //  console.log(e.target.value);
      setPass(e.target.value)
    }

    const handleSubmit = (e) =>{
      e.preventDefault();
      console.log(name,email,pass)
      registerData();
      console.log("data submitted")
      // console.log(name,email,pass,cpass);
    }

  return (
    <>
    
    <div className=' min-h-screen flex flex-col justify-center items-center' >

       <div className=' min-h-90 min-w-70 bg-amber-100 rounded-md p-2 shadow-2xl ' >
        <h1 className='m-4 gap-5 text-center text-xl font-semibold' >Create Your account</h1>

       <div>
        <form className='flex flex-col'
        onSubmit={handleSubmit}
        >

           <label>Enter Name:</label>
           <input className='bg-white rounded-xl m-2 p-2' type="text" placeholder='please entre name' 
           value = {name}
           onChange={handleName}
           />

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

           <button className='bg-green-500 p-1 rounded-md m-2 cursor-pointer hover:bg-green-600 ' >Register</button>
    
       </form>

         <p className=' border-t-1  m-2' >Already have an account?<span className='text-blue-700 p-1 font-semibold' ><Link to='/login' >Login</Link></span></p>

       </div>
        
       </div>

    </div>

    </>
  )
}

export default Register
