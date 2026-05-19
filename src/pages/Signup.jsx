import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { baseUrl } from '../API/app';
import axios from 'axios'

function Signup() {

    const navigate = useNavigate();

    const [user, setUser] = useState({

        userName: "",
        userEmail: "",
        userPassword: "",
        userRole: "user"

    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    }

    const createUser = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(`${baseUrl}/register`, user);
            navigate("/");
        }
        catch (err) {
            alert("Account Creation is failed");
        }


    };

    const handlelogin =()=>{
        navigate("/")
    }


    return (
        <div className='bg-amber-400 h-screen'>

            <p className='text-3xl text-shadow-lg text-white font-semibold  text-center  pt-12'>Take Notes App</p>
            <div className='flex justify-center items-center  pt-10 '>

                <div className='p-15' >
                    <p className='text-black text-2xl font-semibold'>Have your account?</p>
                    <div className='flex justify-center my-5'>
                        <button className='px-4 py-2 cursor-pointer bg-amber-600 text-semibold text-white hover:bg-green-700 text-xl font-semibold rounded my-2' onClick={handlelogin}  >Login</button>
                    </div>
                </div>

                <div className='bg-white px-10 rounded shadow-lg mx-3 py-4 '>
                    <p className='text-amber-800 text-3xl text-center font-semibold my-4'>Signup</p>

                    <div className='flex justify-center'>
                        <form onSubmit={createUser}>
                            <table className=' border-separate border-spacing-y-2 w-50 md:w-100'>
                                <tbody>
                                    <tr>
                                        <td><label className=' text-lg md:text-2xl font-semibold'>Your Name:</label></td>
                                    </tr>
                                    <tr>
                                        <td><input name='userName' value={user.userName} type='text' className=' w-full border p-2 border-2 border-amber-800 rounded text-lg md:text-xl' onChange={handleChange}></input></td>
                                    </tr>
                                    <tr>
                                        <td><label className='text-lg md:text-2xl font-semibold'>Email:</label></td>
                                    </tr>
                                    <tr>
                                        <td><input name='userEmail' value={user.userEmail} type='email' className=' w-full border p-2 border-2 border-amber-800 rounded text-lg md:text-xl' onChange={handleChange}></input></td>
                                    </tr>
                                    <tr>
                                        <td><label className='text-lg md:text-2xl font-semibold'>Password</label></td>
                                    </tr>
                                    <tr>
                                        <td><input name='userPassword' value={user.userPassword} type='password' className=' w-full border p-2 border-2 border-amber-800 rounded text-lg md:text-xl' onChange={handleChange}></input></td>
                                    </tr>
                                </tbody>
                            </table>

                            <button type='submit' className='cursor-pointer text-md md:text-xl bg-amber-600 text-semibold text-white hover:bg-green-700  px-5 py-2 w-full my-5 rounded'>Create my account</button>
                        </form>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup