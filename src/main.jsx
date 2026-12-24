import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';
import { createBrowserRouter, Outlet } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import './index.css';
import About from './components/About';
// import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import StateVsProps from './components/StateVsProps';
import Shimmer from './components/Shimmer';
import UserContext from './utils/UserContext';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';
import Cart from './components/Cart';
// import Groceries from './components/Groceries';

const Groceries = lazy(() => import('./components/Groceries'));

const Contact = lazy(() => import('./components/Contact'));


const AppLayout = () => {
    const [username, setUsername] = useState();

    useEffect(() => {
        // Do some API call to send username and password
        // Let's say that you are authenticated and get something in response
    
        const data = {
            name : 'Siddharth Agrawal',
        }
    
        setUsername(data.name);
    }, [])

    return(
        <Provider store={appStore}>
        <UserContext.Provider value={{loggedInUser : username, setUsername}}>
        <div className='app'>
            <Header />
            <Outlet />
        </div>
        </UserContext.Provider>
        </Provider>
    )
}

const router = createBrowserRouter([

    {
        path : '/',
        element : <AppLayout />,
        children : [
            {
                path : '/',
                element : <Body />
            },
            {
                path : '/about-us',
                element : <About />
            },
            {
                path : '/contact-us',
                element :
                <Suspense fallback={<Shimmer />}>
                    <Contact />
                </Suspense> 
            },
            {
                path : '/restaurants/:resId',
                element : <RestaurantMenu />
            },
            {
                path : '/groceries',
                element : 
                <Suspense fallback={<h1>Loading...</h1>}>
                    <Groceries />
                </Suspense>
            },
            {
                path : '/cart',
                element : <Cart />
            }
        ],
        errorElement : <Error />
    },
    {
        path : '/about-us',
        element : <About />
    },
    {
        path : '/contact-us',
        element : <Contact />
    },
    {
        path : '/statevsprops',
        element : <StateVsProps message='Hello this is from PROPS! jhsdbaskbfk' />
    }
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);