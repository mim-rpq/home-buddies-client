import React from 'react';

const Spinner = () => {
    return (
        <div className='flex justify-center items-center lg:h-[500px] '>
            <div>
                <span className="loading loading-spinner loading-md"></span>
                <span className="loading loading-spinner loading-lg"></span>
                <span className="loading loading-spinner loading-xl"></span>
            </div>
        </div>
    );
};

export default Spinner;