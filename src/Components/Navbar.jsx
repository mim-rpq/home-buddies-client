import React, { use, useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import defaultUser from '../assets/default_user.png'
import { Tooltip } from 'react-tooltip';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const { user, logOut, userLoading } = use(AuthContext)
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const isHome = location.pathname === '/';
    const handleLogOut = () => {
        logOut().then(() => {
            toast.error('You logged out successfully')
            navigate('/')

        }).catch((error) => {
            toast.error(error)
        })
    }
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        };
        handleScroll();

        window.addEventListener('scroll', handleScroll);
        return () => { window.removeEventListener('scroll', handleScroll) }
    }, [])

    const links = <>

        <li className='mr-4'>
            <NavLink className={({ isActive }) => `${isScrolled ? "text-primary" : "text-white"} ${isActive ? "rounded-none text-primary border-b-2 pb-2" : "hover:border-b-2 pb-2 border-base-200 "}`} to='/'>Home</NavLink>
        </li>
        <li className='mr-4'>
            <NavLink className={({ isActive }) => `${isScrolled ? "text-primary" : "text-white"} ${isActive ? "rounded-none text-primary border-b-2 pb-2" : "hover:border-b-2 pb-2 border-base-200 "} `} to='/addToFindRoommates'>Add to Find Roommate</NavLink>
        </li>
        <li className='mr-4'>
            <NavLink className={({ isActive }) => `${isScrolled ? "text-primary" : "text-white"} ${isActive ? "rounded-none text-primary border-b-2 pb-2" : "hover:border-b-2 pb-2 border-base-200 "}`} to='/browseListing'>Browse Listing</NavLink>
        </li>
        <li className='mr-4'>
            <NavLink className={({ isActive }) => `${isScrolled ? "text-primary" : "text-white"} ${isActive ? "rounded-none text-primary border-b-2 pb-2" : "hover:border-b-2 border-base-200 pb-2 "}`} to='/MyListing'>My Listing</NavLink>
        </li>


    </>
    return (
        <div className='relative'>
            <div className={`navbar h-[100px] transition-all duration-300 z-50 ${!isScrolled && isHome ? "absolute   top-0 bg-transparent" : "fixed top-0  backdrop-blur-md backdrop-saturate-150 bg-blue-100/70  shadow-md"} `}>
                <div className=" flex items-center md:gap-6 w-full">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className=" px-1 lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 text-primary w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-Primary rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <div>
                        <h1 className={`font-black text-2xl text-primary lg:text-4xl pb-2 lg:mr-8  ${!isScrolled && isHome ? "bg-gradient-to-r from-white to-primary  bg-clip-text text-transparent" : ""} `}>Home Buddies</h1>
                    </div>
                    <div className=" hidden lg:flex">
                        <ul className=" flex  gap-4 items-center ">
                            {links}
                        </ul>
                    </div>
                </div>

                <div className=" flex md:w-xl w-2/5 mr-2  justify-end gap-2 items-center md:px-5">

                    <div className='hidden lg:block'>
                        <ThemeToggle></ThemeToggle>
                    </div>
                    {userLoading ? null : user ? (

                        <>
                            <a data-tooltip-id="my-tooltip"><img
                                src={user?.photoURL || defaultUser}
                                alt="Profile"
                                className="md:w-11 w-9 h-9 md:h-11 rounded-full border-2 border-primary"
                            /></a>
                            <Tooltip id="my-tooltip">
                                <div>
                                    <div>
                                        {user.displayName || "User"}
                                    </div>
                                </div>
                            </Tooltip>
                            <Link onClick={handleLogOut} className=" btn px-2 py-2 rounded-sm lg:font-medium md:rounded-md transition hover:scale-110 duration-300 bg-primary lg:mr-4 text-white lg:px-6">Logout</Link>


                        </>

                    ) : (

                        <>
                            <Link to='/auth/register' className="btn  bg-primary mr-4 text-white md:px-6 pt-2 hidden md:block">Register</Link>
                            <Link to='/auth/login' className="btn bg-primary mr-4 text-white lg:px-6">Login</Link>
                        </>)}
                </div>


            </div>
            <div className=' absolute lg:hidden -top-16 right-1/2 z-50'>
                <ThemeToggle></ThemeToggle>
            </div>
        </div>
    );
};

export default Navbar;