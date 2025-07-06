import React, { use } from 'react';
import friendsPic from "../assets/3428.jpg";
import { AuthContext } from '../Provider/AuthProvider';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateListing = () => {

    const { _id,
        title,
        location,
        rentAmount,
        roomType,
        lifestyle,
        availability,
        contactEmail,
        contactPhone,
        contactSocial,
        contactTime,
        description,
    } = useLoaderData();

    const { user } = use(AuthContext)
    const handleUpdateListing = (e) => {
        e.preventDefault()

        const form = e.target;
        const formData = new FormData(form);
        const updatedListingData = Object.fromEntries(formData.entries())

        fetch(`https://home-buddies-server.vercel.app/roommates/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedListingData)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {

                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Roommate listing updated successfully!",
                        showConfirmButton: false,
                        timer: 1500
                    });


                   
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'No changes made!',
                        text: 'Please modify at least one field before submitting.',
                    });
                }

            })
    }
    return (
        <div className=''>
            <div className="flex relative  justify-center min-h-screen items-center bg-cover bg-center py-16"
                style={{ backgroundImage: `url(${friendsPic})` }}>
                <div className="absolute inset-0 z-0" style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}></div>
                <div className="bg-opacity-10 my-20 py-12 backdrop-blur-2xl border z-10 border-white  rounded-lg p-6 w-full max-w-3xl shadow-2xl">

                    <h2 className="text-2xl lg:text-4xl font-bold text-center py-5 text-white">Update Your Roommate Listing</h2>

                    <form onSubmit={handleUpdateListing} className="grid grid-cols-1 px-3 md:grid-cols-2 gap-4 text-white">
                        {/* --- Main Info Fields --- */}
                        <div>
                            <label className="block my-3">Title</label>
                            <input name="title" type="text" defaultValue={title} placeholder="Looking for a roommate in NYC"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>
                        <div>
                            <label className="block my-3">Location</label>
                            <input name="location" type="text" defaultValue={location} placeholder="Location"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>
                        <div>
                            <label className="block my-3">Rent Amount</label>
                            <input name="rentAmount" type="number" defaultValue={rentAmount} placeholder="Rent Amount"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>
                        <div>
                            <label className="block my-3">Room Type</label>
                            <select name="roomType" className="w-full border border-white text-gray-400 p-3 rounded-md" required defaultValue={roomType}>
                                <option value="" disabled hidden>Select</option>
                                <option value="single">Single</option>
                                <option value="shared">Shared</option>
                            </select>
                        </div>
                        <div>
                            <label className="block my-3">Lifestyle Preferences</label>
                            <select name="lifestyle" className="w-full border border-white text-gray-400 p-3 rounded-md" required defaultValue={lifestyle}>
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
                            <select name="availability" className="w-full border border-white text-gray-400 p-3 rounded-md" required defaultValue={availability}>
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
                            <input name="contactEmail" type="email" defaultValue={contactEmail} placeholder="example@email.com"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" required />
                        </div>

                        <div className="">
                            <label className="block my-3">Phone Number</label>
                            <input name="contactPhone" type="tel" defaultValue={contactPhone} placeholder="+8801XXXXXXXXX"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" />
                        </div>

                        <div className="">
                            <label className="block my-3">Contact Social</label>
                            <input name="contactSocial" type="url" defaultValue={contactSocial} placeholder="https://linkedin.com/in/yourname"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" />
                        </div>

                        <div className="">
                            <label className="block my-3 ">Best Time to Contact</label>
                            <input name="contactTime" type="text" defaultValue={contactTime} placeholder="E.g. After 6 PM, Weekends only"
                                className="w-full border border-white bg-transparent p-3 rounded-md placeholder-gray-400" />
                        </div>



                        {/* --- Description --- */}
                        <div className="md:col-span-2">
                            <label className="block my-3">Description</label>
                            <textarea name="description" rows="4" defaultValue={description} placeholder="Describe the room and preferences..."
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
                                Update Listing
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateListing;