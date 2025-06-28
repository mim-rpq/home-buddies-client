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

const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayouts,
        children: [
            {
                index: true,
                Component: Home

            },
            {
                path: '/addToFindRoommates',
                Component: AddToFindRoommate
            },
            {
                path: '/browseListing',
                Component: BrowseListing
            },
            {
                path: '/myListing',
                Component: MyListings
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