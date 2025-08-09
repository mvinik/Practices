import axios from "axios";
import { useState } from "react";

const Register=()=>{
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')

    const handleRegister=async(e)=>{
        e.preventDefault()
        try{
            const response=await axios.post('http://localhost:1337/api/auth/local/register',{
                username:name,email,password
            })
          const data=response.data
          console.log("Register Response",data)
          alert("Register Successful")
          window.location.href='/login'
        }catch(err){
            console.err(error.message,"Error")
        }
    }
    return(
        <>
        <div  >
           <form 
           onSubmit={handleRegister} 
           className="flex w-96 mx-auto my-16 items-center justify-center bg-gray-500" >
           <div className="py-3" >
                <h1 className="text-2xl py-3 tracking-wider font-bold">Register</h1>
                <div className="py-2">
                    <input type="text" 
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e)=>{setName(e.target.value)}}/>
                </div>
                <div className="py-2">
                    <input type="email" 
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={(e)=>{setEmail(e.target.value)}}/>
                </div>
                <div className="py-2">
                    <input type="password" 
                    placeholder="Enter Your Password"
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}/>
                </div>
                <div className="py-2 text-center ">
                    <button type="submit" className="bg-green-800 rounded-md px-4 py-2">Register</button>
                </div>
            </div>
           </form>
        </div>
        </>
    )
}
export default Register;