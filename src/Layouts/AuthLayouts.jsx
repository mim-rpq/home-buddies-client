import React, { useEffect } from 'react';
import { Outlet, useLocation, useNavigation } from 'react-router';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import bgImage from '../assets/bg-auth.jpg'

const AuthLayouts = () => {
    const navigation = useNavigation();
     const location = useLocation();


    useEffect(() => {
        const path = location.pathname;
        if(path ==='/auth/login'){
            document.title ='Login Page'
        }else if( path === '/auth/register'){
            document.title ='Register Page'
        }else {
            document.title = '404 -Page not found'
        }

    }, [location])

    return (
        <div
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '100vh'
            }}
        >
            <header>
                <Header></Header>
            </header>
            <main className='min-h-[calc(100vh-380px)] pt-16'>
                <div>
                    {
                        navigation.state === 'loading' ? (
                            <Spinner></Spinner>
                        ) : (
                            <Outlet></Outlet>
                        )
                    }
                </div>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default AuthLayouts;