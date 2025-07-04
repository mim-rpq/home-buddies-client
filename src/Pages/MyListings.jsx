import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { FaMapMarkerAlt, FaMoneyBillWave, FaUserFriends } from 'react-icons/fa';
import { MdDeleteForever, MdModeEdit } from 'react-icons/md';
import Swal from 'sweetalert2';
import { Link } from 'react-router';


const MyListings = () => {
    const { user } = use(AuthContext);
    const [myListings, setMyListings] = useState([]);


    useEffect(() => {

        if (user?.email) {
            fetch(`http://localhost:8000/roommates/user?email=${user.email}`)
                .then(res => res.json())
                .then(data => setMyListings(data))
        }
    }, [user])

    const handleDelete = (_id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {


                fetch(`http://localhost:8000/roommates/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your listing has been deleted.",
                                icon: "success"
                            });
                        }

                        const listingAfterDelete = myListings.filter(item => item._id !== _id);
                        setMyListings(listingAfterDelete)
                    })

            }
        });


    }
    return (
        <div

            className="p-10 py-20 my-32 ">
                  <h2 className="text-3xl font-bold  text-center mb-8 text-primary">My Listings</h2>
            <div className='max-w-7xl mx-auto bg-blue-50 p-8 rounded-md shadow-2xl'>
              
                <table className="w-full table-auto border-collapse border border-gray-300">
                    <thead>
                        <tr className="bg-primary text-white">
                            <th className="border pl-6 p-2 w-96">Title <FaUserFriends className='inline text-blue-600' /></th>
                            <th className="border p-2">Location <FaMapMarkerAlt className='text-red-500 inline' /></th>
                            <th className="border p-2">Rent <FaMoneyBillWave className='inline bg-green-500' /></th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody className=''>
                        {myListings.map(item => (
                            <tr key={item._id} className="text-center hover:bg-blue-100">
                                <td className="border font-semibold p-2">{item.title}</td>
                                <td className="border p-2">{item.location}</td>
                                <td className="border p-2">${item.rentAmount}</td>
                                <td className="border p-2 flex justify-center items-center">
                                    <Link to={`/updateListing/${item._id}`}>
                                        <button className="p-2  rounded-sm bg-yellow-500 hover:scale-95 transition hover:bg-white  text-white mr-2"><MdModeEdit className='hover:text-yellow-600 text-lg' /></button>
                                    </Link>
                                    <button onClick={() => handleDelete(item._id)} className="p-1 bg-red-600 hover:bg-white  text-primary rounded-sm"><MdDeleteForever className='hover:text-red-600 text-white' size={25} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyListings;