import React from 'react';
import Banner from '../Components/Banner';
import { useLoaderData } from 'react-router';
import FeaturedRoommates from '../Components/FeaturedRoommates';
import Count from '../Components/Count';
import group from '../assets/group.jpg'


const Home = () => {
    const featuredRoommates = useLoaderData()
    // console.log(featuredRoommates);
    return (
        <div>
            <Banner></Banner>
            <div className='px-16 grid py-20 bg-gray-100 md:gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                {
                    featuredRoommates.map(fRoommate => <FeaturedRoommates key={fRoommate._id} fRoommate={fRoommate}></FeaturedRoommates>)
                }
            </div>
            <div className='h-[200px] '>
                <div style={{
                    backgroundImage: `url(${group})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    minHeight: '400px'
                }} className=''>
                    <Count></Count>
                </div>
            </div>
        </div>
    );
};

export default Home;