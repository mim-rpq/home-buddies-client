import React from 'react';
import Banner from '../Components/Banner';
import { useLoaderData } from 'react-router';
import FeaturedRoommates from '../Components/FeaturedRoommates';
import Count from '../Components/Count';
import group from '../assets/group-r.jpg'
import HowItWorks from '../Components/HowItWork';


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
            <div className='mt-20'>
                <HowItWorks></HowItWorks>
            </div>
            <div className='relative min-h-[500px] my-32'>
                <div style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.3), transparent),url(${group})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'bottom',
                    backgroundRepeat: "no-repeat"
                }} className='w-full h-full absolute inset-0 z-0'>
                    <div className='relative z-10 '>
                        <Count></Count>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;