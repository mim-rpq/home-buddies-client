import React from 'react';
import { useLoaderData, Link } from 'react-router';
import RoommateTable from './RoommateTable';
import { FaBed, FaCheckCircle, FaMapMarkerAlt, FaMoneyBillWave, FaUserFriends } from 'react-icons/fa';
import { MdArrowForward } from 'react-icons/md';

const BrowseListing = () => {
    const roommatesData = useLoaderData();

    return (
        <div className="lg:max-w-7xl lg:px-20 mx-auto my-32 p-3 md:p-6">
            <h2 className="text-3xl font-bold mb-6 text-primary">Browse All Roommate Listings</h2>


            <div className='overflow-x-auto'>
                <table className="min-w-full  table-auto border-collapse shadow-2xl border border-primary  ">
                    <thead className=''>
                        <tr className="bg-primary text-white text-left">
                            <th className="border text-sm lg:pl-6 p-2 w-64 pl-2 lg:w-96">Title <FaUserFriends className='inline  text-blue-600' /></th>
                            <th className="border  h-full lg:text-base text-sm p-2 ">Location <FaMapMarkerAlt className='text-red-500  hidden md:inline' /></th>
                            <th className="border lg:text-base text-sm p-2">Rent <FaMoneyBillWave className=' bg-green-500 hidden md:inline' /></th>
                            <th className="border lg:text-base text-sm p-2">Room Type <FaBed className='hidden md:inline text-purple-500' /></th>
                            <th className="border lg:text-base text-sm p-2">Availability <FaCheckCircle className='hidden md:inline text-green-500' /> </th>
                            <th className="border lg:text-base text-sm md:p-3 text-center">Action <MdArrowForward className='hidden md:inline text-blue-600' /></th>
                        </tr>
                    </thead>
                    <tbody className=''>
                        {
                            roommatesData.map(roommate => <RoommateTable key={roommate._id} roommate={roommate}></RoommateTable>)
                        }
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default BrowseListing;
