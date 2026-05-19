import React, { useState } from 'react'
import {baseUrl} from "../API/app";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


function Login() {

    const navigate= useNavigate();

const [login1, setLogin1]= useState({

    userName:"",
    userPassword:""

})

const handleChange =(e)=>{

    const {name, value}= e.target;
    setLogin1({...login1, [name]:value});

}

const handleSubmit = async(e)=>{

    e.preventDefault();

    try{
        const response = await axios.post(`${baseUrl}/login`, login1);
        localStorage.setItem("token", response.data.token);
        alert("Login Successfully!")
        navigate("/user");
    }
catch(err){
    alert("login failed!");
}

};

const signupPage =()=>{
    navigate("/signup");
}



  return (

    <div className='bg-amber-400 h-screen'>

          
            <div className='flex justify-center  py-30 '>
                <div className='p-10 flex justify-center items-center '>
                    <div >
                        <p className='text-black text-2xl font-semibold'>Dont'to you have an account?</p>
                   <div className='flex justify-center my-5'>
                     <button className='px-4 py-2 cursor-pointer  bg-amber-600 text-semibold text-white hover:bg-green-700 text-xl font-semibold rounded my-2'onClick={signupPage}>Create account</button>
                   </div>
                    </div>
                </div>
                <div className='bg-white px-10 rounded shadow-lg mx-3 py-4 '>
                    <p className='text-amber-800 text-3xl text-center font-semibold my-4 '>Login</p>

                    <div className='flex justify-center'>
                        <form onSubmit={handleSubmit} >
                            <table className=' border-separate border-spacing-y-2 w-50 md:w-100'>
                                <tbody>
                                    <tr>
                                        <td><label className='text-lg md:text-2xl font-semibold' >Email:</label></td>
                                    </tr>
                                    <tr>
                                        <td><input onChange={handleChange} name='userEmail' value={login1.userEmail}   type='email' className=' w-full border p-2 border-2 border-amber-800 rounded text-lg md:text-xl' ></input></td>
                                    </tr>
                                    <tr>
                                        <td><label className='text-lg md:text-2xl font-semibold'>Password</label></td>
                                    </tr>
                                    <tr>
                                        <td><input  onChange={handleChange} name='userPassword' value={login1.userPassword}   type='password' className=' w-full border p-2 border-2 border-amber-800 rounded text-lg md:text-xl' ></input></td>
                                    </tr>
                                </tbody>
                            </table>

                            <button type='submit' className='cursor-pointer text-md md:text-xl bg-amber-600 text-semibold text-white hover:bg-green-700  px-5 py-2 w-full my-5 rounded'>Login</button>
                        </form>

                    </div>
                </div>
            </div>
        </div>
 
  )
}

export default Login