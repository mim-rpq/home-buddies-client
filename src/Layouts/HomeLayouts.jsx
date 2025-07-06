import React from 'react';
import { Outlet,  useNavigation} from 'react-router';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Spinner from '../Components/Spinner';

const HomeLayouts = () => {
    const navigation = useNavigation();



    return (
        <div>
            <header className=''>
                <Header></Header>
            </header>
            <main className='min-h-[calc(100vh-380px)]   '>
                <div>
                    {
                        navigation.state === 'loading' ? (
                            <Spinner></Spinner>
                        ):(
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

export default HomeLayouts;