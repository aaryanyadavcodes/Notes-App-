import Login from '../pages/login.jsx'
import Register from '../pages/register.jsx'
import Home from '../pages/Home.jsx'
import { BrowserRouter,Route,Routes,Navigate,useNavigate } from 'react-router-dom'
import './App.css'
import AddNote from '../pages/AddNote.jsx'
import EditNote from '../components/EditNote.jsx'
import { ToastBar, Toaster } from 'react-hot-toast'
import { useState,useEffect } from 'react'
import axios from 'axios'

function App() {

     const [logged,setLogged] = useState(false);

     useEffect(()=>{

       const checkAuth = async()=>{

        try {
          const response = await axios.get("http://localhost:3000/api/notes/check-auth",{
            withCredentials:true
          })
          setLogged(true)
          console.log(response)
        } catch (error) {
           console.log("Status:", error.response?.status);
           console.log("Backend message:", error.response?.data);
          console.log(error.message)
          setLogged(false)
        }
       }

      checkAuth()
     },[])

  return (

    <>
    
    <Toaster position='top-center' />

    <BrowserRouter>
    <Routes>
      {/* agar user logged in hai to home page open karo nahi to login page pe navigate karo */}
      <Route path='/' element ={
        logged ? <Home setLogged = {setLogged} /> 
         : <Navigate to="/login" replace />
      }/>

      {/* agar user loggedIn hai to home page pe navigate karo nahi to login page open karo */}
      <Route path='/login' element ={
         logged ? <Navigate to = "/" replace /> 
         : <Login setLogged = {setLogged} />
      }/>

      <Route path='/register' element={<Register />} />

      {/* agar user loggedIn hai to addnote page open karo nahi to login pe navigate karo*/}
      <Route path = '/addNote' element = {
        logged ? <AddNote />
        : <Navigate to = "/" />
      } />
      <Route path = '/edit/:id' element = {<EditNote />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App