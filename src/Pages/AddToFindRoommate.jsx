
import React, { use } from 'react';
import friendsPic from "../assets/3428.jpg";
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';

const AddToFindRoommate = () => {
    const { user } = use(AuthContext);

    const handleAddRoommate = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        // Set user info
        if (user?.email) formData.set("userEmail", user.email);
        if (user?.displayName) formData.set("userName", user.displayName);

        const newRoommate = Object.fromEntries(formData.entries());
        // console.log("Submitted Data:", newRoommate);

        fetch('https://home-buddies-server.vercel.app/roommates', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newRoommate)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {

                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Roommate listing added successfully!",
                        showConfirmButton: false,
                        timer: 1500
                    });

                    
                     form.reset()
                }
         
            });
    };

    return (
        <div className='bg-red-50'>
            <div className="flex relative justify-center min-h-screen items-center bg-cover bg-center py-16"
                style={{ backgroundImage: `url(${friendsPic})` }}>
                <div className="absolute inset-0 z-0" style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}></div>
                <div className="bg-opacity-10 m-6 py-12 mt-20 backdrop-blur-2xl border z-10 border-white  rounded-lg p-3 md:p-6 w-full max-w-3xl shadow-2xl">

                    <h2 className="text-2xl lg:text-4xl font-bold text-center py-5 text-white">Add Roommate Listing</h2>

                    <form onSubmit={handleAddRoommate} className="grid grid-cols-1 px-3 md:grid-cols-2 gap-4 text-white">
                        {/* --- Main Info Fields --- */}
                        <div>
                            <label className="block my-3">Title</label>
                            <input name="title" type="text" placeholder="Looking for a roommate in NYC"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>
                        <div>
                            <label className="block my-3">Location</label>
                            <input name="location" type="text" placeholder="Location"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>
                        <div>
                            <label className="block my-3">Rent Amount</label>
                            <input name="rentAmount" type="number" placeholder="Rent Amount"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>
                        <div>
                            <label className="block my-3">Room Type</label>
                            <select name="roomType" className="w-full border border-white text-gray-400 p-3 rounded-md" required defaultValue="">
                                <option value="" disabled hidden>Select</option>
                                <option value="single">Single</option>
                                <option value="shared">Shared</option>
                            </select>
                        </div>
                        <div>
                            <label className="block my-3">Lifestyle Preferences</label>
                            <select name="lifestyle" className="w-full border border-white text-gray-400 p-3 rounded-md" required defaultValue="">
                                <option value="" disabled hidden>Select</option>
                                <option value="quiet">Quiet</option>
                                <option value="social">Social</option>
                                <option value="pets">Pets</option>
                                <option value="smoking">Smoking</option>
                                <option value="nightOwl">Night Owl</option>
                            </select>
                        </div>
                        <div>
                            <label className="block my-3">Availability</label>
                            <select name="availability" className="w-full border border-white text-gray-400 p-3 rounded-md" required defaultValue="">
                                <option value="" disabled hidden>Select</option>
                                <option value="available">Available</option>
                                <option value="notAvailable">Not Available</option>
                            </select>
                        </div>

                        {/* --- Contact Info Section --- */}
                        <div className="md:col-span-2 mt-1">
                            <h3 className="text-xl font-semibold mt-3">Contact Info</h3>
                        </div>

                        <div className="">
                            <label className="block my-3">Contact Email</label>
                            <input name="contactEmail" type="email" placeholder="example@email.com"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>

                        <div className="">
                            <label className="block my-3">Phone Number</label>
                            <input name="contactPhone" type="tel" placeholder="+8801XXXXXXXXX"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" />
                        </div>

                        <div className="">
                            <label className="block my-3">Contact Social</label>
                            <input name="contactSocial" type="url" placeholder="https://linkedin.com/in/yourname"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" />
                        </div>

                        <div className="">
                            <label className="block my-3 ">Best Time to Contact</label>
                            <input name="contactTime" type="text" placeholder="E.g. After 6 PM, Weekends only"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" />
                        </div>



                        {/* --- Description --- */}
                        <div className="md:col-span-2">
                            <label className="block my-3">Description</label>
                            <textarea name="description" rows="4" placeholder="Describe the room and preferences..."
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required></textarea>
                        </div>

                        {/* --- Read-Only User Info --- */}
                        <div>
                            <label className="block my-3">User Email <span className="text-sm text-gray-300">(Read Only)</span></label>
                            <input name="userEmail" type="email" className="w-full border border-white bg-white text-black p-3 rounded-md"
                                value={user?.email || ''} placeholder={user?.email || "Your email"} readOnly required />
                        </div>

                        <div>
                            <label className="block my-3">User Name <span className="text-sm text-gray-300">(Read Only)</span></label>
                            <input name="userName" type="text" placeholder={user?.displayName || "Your name"}
                                className="w-full border border-white bg-white text-black p-3 rounded-md"
                                value={user?.displayName || ''} readOnly required />
                        </div>

                        <div className="md:col-span-2 text-center mt-4">
                            <button type="submit"
                                className="btn bg-primary w-full text-white px-6 py-2 rounded hover:bg-cyan-900">
                                Add Listing
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddToFindRoommate;
