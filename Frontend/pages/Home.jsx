import React, { useState,useEffect } from 'react'
import AddNote from './AddNote.jsx'
import Note from '../components/Note.jsx'
import { Link, Navigate,useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const Home = ({setLogged}) => {

    const [show,setShow] = useState('false')
    const [notes,setNotes] = useState([])
    const navigate = useNavigate();

    const changeShow = ()=>{
        setShow('true')
        // console.log(show);
    }

    const storeNotes = async()=>{
      try {
         const response = await axios.get("http://localhost:3000/api/notes/getAll",{
          withCredentials:true
         })
        .then(response =>{
          setNotes(response.data.note)
          console.log(response.data)
        })
      } catch (error) {
        console.log(error)
      }
    }

    useEffect(()=>{

     storeNotes()

    },[])

    // console.log(notes)
    // console.log(Array.isArray(notes))
    // console.log(typeof notes)

    const logoutUser = async ()=>{
      // yeha pe backend logout api call karo and then navigate kar do login page pe;
     try {
       const response = await axios.post("http://localhost:3000/api/notes/logout",{},{
        withCredentials:true
       })
       
       if(response.data.success){
        setLogged(false)
        setNotes([]);
        toast.success("Logout Successfully",{
          duration:2000
        })
        navigate('/login')
       }

     } catch (error) {
     toast.success(error.response?.data?.message,{
      duration:2000
     })
      console.log("error in logout", error)
     }
    }

  return (
    <>
    
    <div className='min-h-screen min-w-screen bg-amber-100 ' >

      {/* yaha top pe ek div banao, jisme add button , side me logout button ho. */}
      <div className='text-xl font-bold flex flex-row justify-between border-b-2 ' >
        <button className = 'p-2 m-3 border-amber-200 rounded-md bg-amber-200 shadow-2xl  hover:bg-amber-300 ' 
        onClick={changeShow}
        ><Link to = '/addNote' >Add Note +</Link></button>
        <button className = 'p-2 m-3 border-amber-200 rounded-md bg-amber-200 shadow-2xl  hover:bg-amber-300 '
        onClick={logoutUser}
        >Logout</button>
      </div>
       {/* <AddNote /> */}
       {/* { show == 'true' && <AddNote setShow = {setShow} /> } */}
       {/* { show == 'true' ? <AddNote /> : null } */}

      <div className='flex flex-wrap mt-2 justify-center itemss-center gap-4 ' >
       
       {
        notes.map((note,idx)=>{
          return <Note 
          key={idx}
          title={note.title}
          description={note.description}
          date={note.createdAt}
          id={note._id}
          setNotes={setNotes}
          />
        })
       }
       
      </div>

    </div>

    </>
  )
}

export default Home
