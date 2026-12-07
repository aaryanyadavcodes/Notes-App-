import React, { useState } from 'react'
import { Link,Navigate, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios'
import toast from 'react-hot-toast';

const AddNote = () => {

    const [title,setTitle] = useState('');
    const [description,setDescription] = useState('');
    const Navigate = useNavigate();

    const handleTitle = (e)=>{
        setTitle(e.target.value);
    }

    const handleDescription = (e)=>{
        setDescription(e.target.value);
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log(title,description);
        createNote()
        setTitle('');
        setDescription('');
    }

    const createNote = async()=>{
        try {
            
            const response = await axios.post("http://localhost:3000/api/notes/create",
                {
                    title:title,
                    description:description
                },{
                    withCredentials:true
                }
            )

            if(response.data){
                toast.success("Note Created Successfully",{
                    duration:2000
                })
                Navigate('/')
            }

        } catch (error) {
     toast.success(error.response?.data?.message,{
        duration:2000
     })
        console.log("Status:", error.response?.status);
        console.log("Message:", error.response?.data?.message);
        }
    }

  return (
    <>

       <div className=' min-h-screen flex flex-col justify-center items-center' >
          
                 <div className=' min-h-90 min-w-70 bg-amber-100 rounded-md p-2 shadow-2xl ' >
                  <h1 className='m-4 gap-5 text-center text-xl font-semibold' >Add Note</h1>
          
                 <div>
                  <form className='flex flex-col'
                  onSubmit={handleSubmit}
                  >
          
                     <label>Enter Title:</label>
                     <input className='bg-white rounded-xl m-2 p-2' type="text" placeholder='please entre email' 
                     value = {title}
                     onChange={handleTitle} 
                     />
          
                     <label>Add Description:</label>
                      <textarea rows="5" cols = "5" className='bg-white rounded-xl m-2 p-2' 
                      value={description}
                      onChange={handleDescription}
                      ></textarea>
          
                     <button className='bg-green-500 p-1 rounded-md m-2 cursor-pointer hover:bg-green-600 ' 
                    //  onClick={changeroute}
                     >Add Note</button>
              
                 </form> 
                 </div>
                  
                 </div>
          
              </div>
    
    </>
  )
}

export default AddNote
