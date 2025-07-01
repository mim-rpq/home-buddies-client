import React from 'react';
import Banner from '../Components/Banner';
import { useLoaderData } from 'react-router';
import FeaturedRoommates from '../Components/FeaturedRoommates';


const Home = () => {
    const featuredRoommates = useLoaderData()
    // console.log(featuredRoommates);
    return (
        <div>
           <Banner></Banner>
           <div className='px-16 grid my-20 md:gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                {
                    featuredRoommates.map(fRoommate=> <FeaturedRoommates key={fRoommate._id} fRoommate={fRoommate}></FeaturedRoommates>)
                }
           </div>
        </div>
    );
};

export default Home;