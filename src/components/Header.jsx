import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import useOnlineStatus from '../utils/useOnlineStatus';
import UserContext from '../utils/UserContext';
import { useSelector } from 'react-redux';
import logo from '../namaste-food.png';

const Header = () => {

    const [btnName, setBtnName] = useState("Login");

    const isOnline = useOnlineStatus();

    const navigate = useNavigate();

    const {loggedInUser} = useContext(UserContext);

    const cartItems = useSelector((store) => store.cart.itemList);

    useEffect(() => {
        console.log(cartItems);
    }, [])

    const goto = () => {
        navigate('/');
    }

    return(
        <div className='flex justify-between bg-blue-100 shadow-lg mb-2'>
            <div className='logo-container'>
                <img src={logo} className='w-40 cursor-pointer' onClick={goto}/>
            </div>
            <div className='flex items-center'>
                <ul className='flex p-4 m-4'>
                    <li className='px-4'>Online status : {isOnline ? '✅' : '🔴'}</li>
                    <li className='px-4'><Link to='/'>Home</Link></li>
                    <li className='px-4'><Link to='/groceries'>Groceries</Link></li>
                    <li className='px-4'><Link to='/about-us'>About us</Link></li>
                    <li className='px-4'><Link to='/contact-us'>Contact us</Link></li>
                    <li className='px-4 font-bold text-xl'><Link to='/cart'>Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)} - Items)</Link></li>
                    <button className='px-4' onClick={() => {
                        btnName === 'Login' ? setBtnName("Logout") : setBtnName("Login");
                    }}>{btnName}</button>
                    <span className='font-semibold'>{loggedInUser}</span>
                </ul>
            </div>
        </div>
    )
}

export default Header;