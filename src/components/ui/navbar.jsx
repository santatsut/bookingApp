import React, { useEffect, useState } from "react";
import './navbar.css';

export const Navbar = ({ setLoggingIn, user}) => {

  return (
    <div className='navbar'>
        <h1>Boka Mitt Möte</h1>
        <h2>{user}</h2>
        <div className='nav-links'>
            <p>Calendar</p>
            <p>My Bookings</p>
            {user ? <p onClick={() => {localStorage.removeItem("user"); window.location.reload()}}>Logout</p> : (

                <p onClick={() => setLoggingIn(true)}>Login</p>
            )}
        </div>
    </div>
    );
};

export default Navbar;