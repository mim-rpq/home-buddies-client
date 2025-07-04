import React from 'react';
import { MdArrowForward } from 'react-icons/md';
import { Link } from 'react-router';

const RoommateTable = ({ roommate }) => {
  const {
    _id,
    title,
    location,
    rentAmount,
    roomType,
    availability,
   
  } = roommate;

  return (
    <tr className="hover:bg-gray-50 transition duration-150 ">
      <td className="p-1 lg:p-3 lg:pl-6 border border-gray-200 text-sm font-semibold  lg:w-96 w-64 pl-2 ">{title}</td>
      <td className="p-1 hidden md:block lg:p-3 border border-gray-200 text-sm">{location} </td>
      <td className="p-1 lg:p-3 border border-gray-200 text-sm">{rentAmount} BDT</td>
      <td className="p-1 lg:p-3 border border-gray-200 text-sm capitalize ">{roomType}</td>
      <td className="p-1 lg:p-3 border border-gray-200 text-sm capitalize "><span className={availability === 'available' ? 'text-green-600' : 'text-gray-500'}>{availability}</span></td>
      <td className="p-1 lg:p-3 border border-gray-200 text-center">
        <Link to={`/roommates/${_id}`}>
          <button className="bg-primary hover:bg-base-200 text-white p-1 md:text-base md:px-3 md:py-2 rounded-sm text-sm">
            See More <MdArrowForward className='md:inline hidden text-blue-400 '/>
          </button>
        </Link>
      </td>
    </tr>
  );
};

export default RoommateTable;
