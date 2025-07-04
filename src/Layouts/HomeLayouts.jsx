import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const HomeLayouts = () => {
    return (
        <div>
            <header className=''>
                <Header></Header>
            </header>
            <main className='min-h-[calc(100vh-380px)]   '>
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default HomeLayouts;