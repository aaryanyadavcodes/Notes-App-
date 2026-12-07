import React from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const Note = (props) => {

    // console.log(props.id)
    const navigate = useNavigate()

     const deleteNote = async()=>{
       
        try {
             const response = await axios.delete(`http://localhost:3000/api/notes/deletenote/${props.id}`,
             {
        withCredentials:true
      }
        )

        // filter laga kar uss wale ko remove kar do;
        

        if(response.data.success){
          toast.success("Note deleted Successfully",{
            duration:2000
          })
            props.setNotes((previousNote) =>
               previousNote.filter((note) => note._id !== props.id )
            )
        }

        console.log(response)
        } catch (error) {
      toast.success(error.response?.data?.message,{
      duration:2000
     })
         console.log(error.response?.data)   
        }
       
     }

    // console.log(props)
    
  return (
    <>
    <div className='h-min-60 w-100 flex flex-col border-2 m-3 gap-3 p-2 ' >

        <div>
            <h2 className='text-2xl font-bold text-center' >{props.title}</h2>
        </div>

        <div>
            <p className='text-xl font-semibold ' >{props.description}</p>
        </div>

        <div>
            <h3 className='text-xl font-semibold' >{new Date(props.date).toLocaleString()}</h3>
        </div>

        <div className=' text-xl font-semibold flex flex-row justify-around' >
           <button
               className='border-amber-200 p-1.5 rounded-md bg-amber-200 hover:bg-amber-300 shadow-2xl'
               onClick={() => navigate(`/edit/${props.id}`)}
             >
               Edit
             </button>

            <button className=' border-amber-200 p-1.5 rounded-md bg-amber-200 hover:bg-amber-300 shadow-2xl' 
             onClick={deleteNote}
              >Delete</button>
        </div>

    </div>
    </>
  )
}

export default Note
