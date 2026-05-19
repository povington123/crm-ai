import React, { useEffect, useState } from 'react'
import { baseUrl } from "../API/app"
import axios from 'axios'
import { useNavigate } from 'react-router-dom';


function User() {



    const [notedata, setNotedata] = useState([]);

    const [editnote, setEditnote] = useState(null);

    const [note, setNote] = useState({

        notes: ''

    });



    //clear form



    //logout

    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");

    }




    const getNotes = async () => {

        try {
            const res = await axios.get(`${baseUrl}/notes`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setNotedata(res.data);

        }
        catch (err) {
            console.log(err);
        }

    };

    useEffect(() => {
        getNotes();
    }, []);



    const handleSubmit = async (e) => {

      e.preventDefault();


        try {

            if (editnote) {

                await axios.put(`${baseUrl}/update/notes/${editnote}`, note, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                alert("notes updated");
                setEditnote(null);

            }
            else {

                await axios.post(`${baseUrl}/create/note`, note, {

                    headers: { Authorization: `Bearer ${token}` },
                });

                alert("notes added!");
                getNotes();
               


            }

            setNote({

               notes: ''  
            });

            getNotes();



        }
        catch (err) {
            alert("Notes added Failed!");
            console.log(err);
        }

    };

    //delete notes

    const deleteNote = async (id) => {

        try {
            await axios.delete(`${baseUrl}/delete/notes/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            getNotes();

        }
        catch (err) {
            alert("notes deleion is failed!");
            console.log(err);
        }

    };
    // update notes

    const edit = (mydata) => {

        setNote({

            notes: mydata.notes,

        });

        setEditnote(mydata._id);

    };



    return (
        <div className='bg-slate-900 min-h-screen p-5 flex justify-center'>

            <div className='bg-white w-full py-7 rounded shadow-lg'>
                <span className='bg-black text-white px-2 py-1 rounded mx-10 mt-5' onClick={handleLogout} >logout</span>
                <p className='font-semibold text-center text-2xl md:text-3xl my-5'>My Notes</p>


                <div >

                    <form className=' flex justify-center ' onSubmit={handleSubmit} >
                        <table className='border-separate  border-spacing-x-5'>
                            <tbody>
                                <tr>
                                    <td><textarea value={note.notes} onChange={(e) => setNote({ ...note, notes: e.target.value })} type="text" className='border border-2 border-slate-800 rounded   w-40 sm:w-100 p-3' placeholder='Notes.... ' ></textarea></td>
                                </tr>

                            </tbody>

                        </table>

                        <div className='flex items-center '>
                            <button className='md:text-lg bg-slate-500 hover:bg-slate-800 rounded  text-white md:px-6 text-md md:px-4 px-2  py-2 ' type='submit'>

                                {
                                    editnote ? "Update" : "Add"
                                }


                            </button>
                        </div>



                    </form>





                </div>

                {/*Notes Output */}

                <div className='  mt-10 mx-4 md:mx-10 '>

                    {notedata.map((mydata) => (<div key={mydata._id} className=" bg-slate-500  shadow-lg  p-3 md:p-5 mt-5 ">
                        <h3 className="md:text-2xl py-5 text-md  font-semibold text-white  text-shadow-lg  ">
                            {mydata.notes}
                        </h3>
                        <button onClick={() => edit(mydata)} className='cursor-pointer px-4 py-1 text-gray-900 font-semibiold rounded my-2 mx-1 bg-yellow-500 text-sm md:text-lg'>update</button>
                        <button onClick={() => deleteNote(mydata._id)} className=' cursor-pointer bg-red-700 text-white px-4 py-1 mx-1 rounded my-1 text-sm md:text-lg'>Delete</button>

                    </div>


                    ))

                    }

                </div>



            </div>




        </div>
    )
}

export default User 