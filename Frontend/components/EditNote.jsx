import axios from 'axios';
import React from 'react'
import { useState,useEffect } from 'react'
import { Navigate,useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

const EditNote = () => {

    const {id} = useParams();
    const [title,setTitle] = useState('')
    const [des,setDes] = useState('')
    const navigate = useNavigate();

    useEffect(() => {
    const getNote = async () => {
        try {
            const response = await axios.get(
                `http://localhost:3000/api/notes/getOne/${id}`,
                { withCredentials: true }
            );

            setTitle(response.data.data.title)
            setDes(response.data.data.description)

        } catch (error) {
            console.log(error);
        }
    };

    getNote();
}, [id]);


    const handleSubmit = async(e)=>{
        e.preventDefault();
        console.log(title)
        console.log(des)
       
        // ab jaise hi edit note button click ho waise hi backend ko edit ki request kar do;
        try {
            
            const response = await axios.put(`http://localhost:3000/api/notes/edit/${id}`,
                {
                    title,
                    description:des
                },
                {
                    withCredentials:true
                }
            )

            if(response.data){
                toast.success("Note Edited Successfully",{
                    duration:2000
                })
                navigate('/')
            }

        } catch (error) {
     toast.success(error.response?.data?.message,{
        duration:2000
     })
            console.log(error)
        }
        
    }

    const handleTitle = (e)=>{
        setTitle(e.target.value)
    }

    const handleDescription = (e)=>{
        setDes(e.target.value)
    }

  return (
    <>

       <div className=' min-h-screen flex flex-col justify-center items-center' >
          
                 <div className=' min-h-90 min-w-70 bg-amber-100 rounded-md p-2 shadow-2xl ' >
                  <h1 className='m-4 gap-5 text-center text-xl font-semibold' >Edit Note</h1>
          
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
                      value={des}
                      onChange={handleDescription}
                      ></textarea>
          
                     <button className='bg-green-500 p-1 rounded-md m-2 cursor-pointer hover:bg-green-600 ' 
                    //  onClick={changeroute}
                     >Edit Note</button>
              
                 </form> 
                 </div>
                  
                 </div>
          
              </div>
    
    </>
  )
}

export default EditNote
