import axios from "axios";
import { useState } from "react";

const Login=()=>{
    
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
 
    const handleLogin=async(e)=>{
        e.preventDefault()
        try{
            const response=await axios.post('http://localhost:1337/api/auth/local',{
               identifier:email,password:password
            })
          const data=response.data.jwt
          const name=response.data.user.username
          localStorage.setItem("token",data)
          localStorage.setItem("username",name)
          console.log("Login Response",data)
          console.log("Login Person",name)
          alert("Login Successful")
          window.location.href='/'

        }catch(err){
            console.err(error.message,"Error")
        }
    }
    return(
        <>
        <div>
           <form 
           onSubmit={handleLogin} 
           className="flex w-96 mx-auto my-16 items-center justify-center bg-gray-500" >
           <div className="py-3" >
                <h1 className="text-2xl py-3 tracking-wider font-bold">Login</h1>
              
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
                    <button type="submit" className="bg-green-800 rounded-md px-4 py-2">Login</button>
                </div>
            </div>
           </form>
        </div>
        </>
    )
}
export default Login;