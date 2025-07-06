import React from 'react';
import { FaMapMarkerAlt, FaUser } from "react-icons/fa";
import { Link } from 'react-router';

const FeaturedRoommates = ({ fRoommate }) => {


    const {
        _id,
        title,
        location,
        rentAmount,
        roomType,
        availability,
        userName
    } = fRoommate;


    return (
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-2xl hover:bg-blue-50 hover:shadow-md transition-all ">
            <div className=''>
                {/* Title */}
                <div className='h-20 w-full'>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>

                </div>
                {/* Location & Rent */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-red-500" />
                        <span>{location}</span>
                    </div>
                    <span className="text-primary font-semibold">৳{rentAmount}</span>
                </div>


                <div className="text-sm text-gray-700 mb-2">
                    <p><span className="font-medium">Room:</span> {roomType}</p>
                    <p><span className="font-medium">Status:</span> <span className={availability === 'available' ? 'text-green-600' : 'text-gray-500'}>{availability}</span></p>
                </div>


                <div className="flex items-center gap-2 text-xs text-gray-500 mt-3">
                    <FaUser /> <span>{userName}</span>
                </div>
            </div>


            <div className="mt-4 ">
                <Link to={`/roommates/${_id}`}>
                    <button className="w-full hover:-translate-y-1  cursor-pointer bg-gradient-to-r from-primary to-blue-300 text-white py-2 rounded-lg text-sm font-semibold hover:bg-base-200 transition">
                        View More
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default FeaturedRoommates;
