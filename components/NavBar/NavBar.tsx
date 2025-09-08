import React from 'react'
import './NavBar.css';
import { Link } from 'react-router-dom';

const NavBar = () => {
    return (
        <nav>
            <a href="/">
                <h1 className='SiteTitle'>Movies</h1>
            </a>
            <div className='Routes'>
                <Link className='Route' to="/">Home</Link>
                <Link className='Route' to="/popular_movies">Popular</Link>
                <Link className='Route' to="/top_rated_movies">Top Rated</Link>
                <Link className='Route' to="/favorite_movies">Favorite Movies</Link>
                <Link className='Route' to="/settings">Settings</Link>
            </div>
        </nav>
    )
}

export default NavBar
