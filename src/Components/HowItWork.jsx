import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import workImg from '../assets/2638278-removebg-preview.png'
import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router";

const HowItWorks = () => {
    const [activeTab, setActiveTab] = useState("rent");
    const navigate = useNavigate();

    const rentContent = (
        <ul className="space-y-3">
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-600 text-xl" /> Provide basic information about your room or apartment</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-600 text-xl" /> Create an account and upload your listing with photos</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-600 text-xl" />Your room is now visible to thousands of interested renters</li>
        </ul>
    );

    const findContent = (
        <ul className="space-y-3">
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-600 text-xl" /> Browse available rooms based on your preferences</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-600 text-xl" /> View details and connect directly with the owner</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-600 text-xl" />Finalize the arrangement and move into your new place</li>
        </ul>
    );


    const handleGetStart =()=>{
        if(activeTab ==='rent'){
            navigate('/addToFindRoommates')
        }else{
            navigate('/browseListing')
        }
    }

    return (
        <div className="bg-blue-100">
            <div className=" px-8 py-16 flex flex-col md:flex-row max-w-7xl mx-auto justify-center items-center">

                <div className="w-full md:w-1/2">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
                    <div className="flex space-x-6 mb-6 border-b border-gray-300">
                        <button
                            onClick={() => setActiveTab("rent")}
                            className={`pb-2 font-medium cursor-pointer ${activeTab === "rent" ? "text-primary border-b-2 border-blue-600" : "text-gray-500"
                                }`}
                        >
                            RENT A ROOM
                        </button>
                        <button
                            onClick={() => setActiveTab("find")}
                            className={`pb-2 font-medium cursor-pointer ${activeTab === "find" ? "text-primary border-b-2 border-blue-600" : "text-gray-500"
                                }`}
                        >
                            FIND A ROOM
                        </button>
                    </div>


                    <div className="min-h-[150px] ">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4 }}
                            >
                                {activeTab === "rent" ? rentContent : findContent}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button onClick={handleGetStart} className="mt-6 px-5 py-2 bg-primary text-white border rounded shadow hover:bg-base-200 transition" 
                    
                    >
                        {activeTab === "rent" ? "Post a Room" : "Find a Room"}
                     
                    </button>
                </div>


                <div className="w-full md:w-1/2 mt-10 md:mt-0 flex justify-center">
                    <img
                        src={workImg}

                        alt="illustration"
                        className="md:w-full"
                    />
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
