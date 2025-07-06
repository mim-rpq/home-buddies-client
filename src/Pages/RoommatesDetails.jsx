import React, { use, useEffect, useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaShareAlt } from "react-icons/fa";
import { AuthContext } from '../Provider/AuthProvider';
import { AiOutlineLike } from 'react-icons/ai';
import { toast } from 'react-toastify';

const RoommatesDetails = () => {
    const roommate = useLoaderData();
    const { user } = use(AuthContext);
    const navigate = useNavigate();

    const {
        _id,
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
        userEmail,
        userName,
        likeCount: initialLikeCount = 0
    } = roommate;

    const [likeCount, setLikeCount] = useState(initialLikeCount);
    const [showPhone, setShowPhone] = useState(false);
    useEffect(() => {
        if (!user) {
            navigate('/auth/login')
        }
    }, [user, navigate])

    const handleLike = () => {
        if (user?.email === userEmail) {
            toast.error("You can't like your own post!");
            return;
        }

        const newLikeCount = likeCount + 1;
        setLikeCount(newLikeCount);
        setShowPhone(true);

        fetch(`https://home-buddies-server.vercel.app/roommates/like/${_id}`, {
            method: "PATCH",
            headers: { 'content-Type': 'application/json' },
            body: JSON.stringify({ likeCount: newLikeCount })
        })
            .catch(console.error);
    };

    return (
        <div className='bg-blue-50'>
            <div className="max-w-4xl mx-auto my-24 bg-blue-100 py-6 px-6">
                <div className="bg-white shadow-lg rounded-xl p-8 border border-gray-200">
                    <div className='flex items-center gap-10 md:gap-0 justify-between my-8'>
                        <h2 className="md:text-3xl text-xl w-1/2 font-bold mb-4 text-gray-800">{title}</h2>

                        <p className="text-md flex items-center text-gray-600 mb-4">
                            <AiOutlineLike size={27} className=" text-blue-500 mr-2" />
                            {likeCount} people interested in
                        </p>
                    </div>
                    <div className="flex  items-center justify-between text-gray-600 mb-6">
                        <div className="flex items-center gap-2 text-md">
                            <FaMapMarkerAlt className="text-red-500" />
                            <span>{location}</span>
                        </div>
                        <span className="text-xl text-primary font-semibold">৳{rentAmount}</span>
                    </div>



                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 mb-6">
                        <p><strong>Room Type:</strong> {roomType}</p>
                        <p><strong>Lifestyle:</strong> {lifestyle}</p>
                        <p>
                            <strong>Availability:</strong>{" "}
                            <span className={availability === 'available' ? 'text-green-600' : 'text-gray-500'}>
                                {availability}
                            </span>
                        </p>
                        <p><strong>Posted by:</strong> {userName}</p>
                    </div>



                    <div className="mt-6">
                        <button
                            className="border py-1 px-6 rounded-3xl"
                            onClick={handleLike}
                        >
                            <AiOutlineLike className='hover:text-blue-500 hover:scale-90' size={27} />
                        </button>
                    </div>


                    <div className="mt-6 border-t pt-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">Contact Information</h3>
                        <div className="space-y-2 text-gray-700 text-sm">
                            <p className="flex items-center gap-2"><FaEnvelope className='text-orange-400' /> {contactEmail}</p>
                            {showPhone && contactPhone && (
                                <p className="flex items-center gap-2"><FaPhoneAlt className='text-blue-600' /> {contactPhone}</p>
                            )}
                            {contactSocial && (
                                <p className="flex items-center gap-2">
                                    <FaShareAlt className='text-blue-600' /> <a href={contactSocial} target="_blank" rel=" " className="text-blue-600 underline">View Profile</a>
                                </p>
                            )}
                            {contactTime && (
                                <p className="flex items-center gap-2"><FaClock className='text-green-500' /> Best Time: {contactTime}</p>
                            )}
                        </div>
                    </div>



                    <div className="mt-8">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">Description</h3>
                        <p className="text-gray-700 leading-relaxed text-sm">{description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoommatesDetails;
