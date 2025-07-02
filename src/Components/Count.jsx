import React, { useEffect, useState } from 'react';
import messageImg from '../assets/message.png'
import userImg from '../assets/user.png'
import listingImg from '../assets/listing.png'
import matchImg from '../assets/match.png'
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
    { img: listingImg, label: 'Total Listing', count: '1200' },
    { img: userImg, label: 'Registered User', count: 50000 },
    { img: messageImg, label: 'Message Sent', count: 15000 },
    { img: matchImg, label: 'Successful Matches', count: 800 }
]

const Count = () => {

    const [inViewRef, inView] = useInView({
        triggerOnce: false,
        threshold: 0.4,
    })

    const [startCount, setStartCount] = useState(false);

    useEffect(() => {
        if (inView) {
            setStartCount(false);
            setTimeout(() => {
                setStartCount(true)
            }, 100)
        }
    }, [inView])
    return (
        <div ref={inViewRef} className=''>
            <div className=' h-[500px] flex flex-col  justify-center items-stretch'>
                <div className='text-center mb-20 text-white'>
                    <h2 className="text-4xl font-bold ">Why People Trust HomeBuddies </h2>
                </div>
                <div className='flex justify-around items-center'>
                    {stats.map((item, index) => (
                        <div key={index} className="  space-y-2 xl:w-[300px] text-center border-r-4 text-white border-gray-400">
                            <img src={item.img} alt={item.label} className="mx-auto h-[100px] w-[100px]" />
                            <h1 className="text-5xl font-bold">
                                {startCount ? (
                                    <CountUp end={item.count} duration={3} />
                                ) : (
                                    0
                                )}
                                +
                            </h1>
                            <p className="text-gray-100">{item.label}</p>
                        </div>))}
                </div>

                <div className='flex justify-center mt-14'>
                    <button className='btn w-fit  text-white'>More info</button>
                </div>
            </div>
        </div>
    );
};

export default Count;