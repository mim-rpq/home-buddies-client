import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import ErrorPage from "../Error/ErrorPage";
import Home from "../Pages/Home";
import AddToFindRoommate from "../Pages/addToFindRoommate";
import BrowseListing from "../Pages/BrowseListing";
import MyListings from "../Pages/MyListings";
import AuthLayouts from "../Layouts/AuthLayouts";
import SignUp from "../Pages/SignUp";
import Login from "../Pages/Login";
import RoommatesDetails from "../Pages/RoommatesDetails";
import PrivateRoute from "../Provider/PrivateRoute";
import Spinner from "../Components/Spinner";
import UpdateListing from "../Components/UpdateListing";

const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayouts,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch('https://home-buddies-server.vercel.app/roommates'),
                hydrateFallbackElement: <Spinner></Spinner>


            },
            {
                path: '/addToFindRoommates',
                element: <PrivateRoute>
                    <AddToFindRoommate></AddToFindRoommate>
                </PrivateRoute>

            },
            {
                path: '/browseListing',
                loader: () => fetch('https://home-buddies-server.vercel.app/roommates/all'),
                hydrateFallbackElement: <Spinner></Spinner>,
                element: <BrowseListing></BrowseListing>

            },
            {
                path: '/myListing',
                element: <PrivateRoute>
                    <MyListings></MyListings>
                </PrivateRoute>
            },

            {
                path: "/roommates/:id",
                loader: ({ params }) => fetch(`https://home-buddies-server.vercel.app/roommates/${params.id}`),
                hydrateFallbackElement: <Spinner></Spinner>,
                element: <PrivateRoute>
                    <RoommatesDetails></RoommatesDetails>
                </PrivateRoute>

            },
            {
                path: '/updateListing/:id',
                element: <UpdateListing></UpdateListing>,
                loader:({params})=> fetch(`https://home-buddies-server.vercel.app/roommates/${params.id}`),
                hydrateFallbackElement:<Spinner></Spinner>
            }
        ]
    },

    {
        path: '/auth',
        element: <AuthLayouts></AuthLayouts>,
        children: [
            {
                path: "/auth/login",
                element: <Login></Login>
            },
            {
                path: "/auth/register",
                element: <SignUp></SignUp>
            }
        ]

    },


    {
        path: '/*',
        Component: ErrorPage
    }
])


export default router