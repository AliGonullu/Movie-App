import React from 'react'
import './HomePage.css';
import SearchMovie from '../../components/SearchMovie/SearchMovie';
import TrendingMovies from '@/app/components/TrendingMovies/TrendingMovies';

function HomePage() {
    return (
        <div className='HomePage'>
            <h1 className='Title'>WELCOME</h1>
            <TrendingMovies layout="row"></TrendingMovies>
            <SearchMovie></SearchMovie>
        </div>
    );
}

export default HomePage
