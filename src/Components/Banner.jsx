import React from 'react';
import banner1 from '../assets/listening-music.jpg'
import banner2 from '../assets/dorm-conversations.png'
import banner3 from '../assets/look-code.jpg'
import { IoIosSearch } from 'react-icons/io';
import { Typewriter } from 'react-simple-typewriter';

const Banner = () => {

    return (
        <div className="carousel h-[650px] w-full">
            <div id="slide1" className="carousel-item relative w-full">
                <img src={banner1} className="w-full object-cover brightness-70" />
                <div className="absolute top-1/3  text-white text-center w-full space-y-3  bg-opacity-40 p-6 rounded-xl">
                    <h2 className='text-blue-200 text-3xl md:text-4xl lg:text-5xl font-bold text-center'>Connecting You with Compatible Roommates</h2>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                        <Typewriter
                            words={[
                                'Find Your Perfect Roommate Match',
                                'Smart, Verified, Stress-Free Living',
                            ]}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={60}
                            deleteSpeed={40}
                            delaySpeed={1500}
                        />
                    </h2>
                    <p className="text-sm md:text-lg">Easily connect with verified, like-minded roommates based on your preferences, habits, <br /> and living style — safe, simple, and stress-free.</p>

                    <div className="flex relative justify-center">
                        <input
                            type="text"
                            placeholder="Type to search roommates, cities, or listings..."
                            className="py-3 pr-12 pl-4 rounded-sm w-4/5 md:w-1/2 bg-white placeholder-base-300 text-center"
                        />
                        <IoIosSearch className="text-3xl text-primary absolute right-[13%] md:right-[26%] top-3" />
                    </div>

                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between ">
                    <a href="#slide3" className="btn btn-circle bg-transparent">❮</a>
                    <a href="#slide2" className="btn btn-circle bg-transparent">❯</a>
                </div>
            </div>
            <div id="slide2" className="carousel-item relative w-full">
                <img src={banner2} className="w-full h-[650px] object-cover object-top brightness-70" />
                <div className="absolute top-1/3 left-12 text-white space-y-3  bg-opacity-40 p-6 rounded-xl">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl   font-bold">Match with verified roommates who fit your <br /> lifestyle and living preferences.</h2>
                    <p className="text-sm md:text-lg">Easily connect with the right roommates, in the right place, at the right time</p>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide3" className="carousel-item relative w-full">
                <img src={banner3} className="w-full object-cover object-top brightness-50" />
                <div className="absolute top-1/3 left-12 text-white space-y-3  bg-opacity-40 p-6 rounded-xl">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl   font-bold">Enter your city or area</h2>
                    <p className="text-sm md:text-lg"> Find roommates that truly match your lifestyle. Verified profiles,  smart matching, <br /> and stress-free connectionsbr
                        — all in one place.</p>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;
