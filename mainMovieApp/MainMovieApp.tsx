"use client";
import React from 'react'
import NavBar from '../components/NavBar/NavBar'
import HomePage from '../pages/HomePage/HomePage'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import PopularMovies from '../pages/PopularMovies/PopularMovies';
import TopRatedMovies from '../pages/TopRatedMovies/TopRatedMovies';
import MovieDetails from '../pages/MovieDetails/MovieDetails';
import FavoriteMovies from '../pages/FavoriteMovies/FavoriteMovies';
import { FavoritesProvider } from '../pages/FavoriteMovies/FavoritesContext';

const MainMovieApp = () => {
    return (
        <BrowserRouter>
            <NavBar></NavBar>
            <FavoritesProvider>
                <Routes>
                    <Route path='/' element={<HomePage />}></Route>
                    <Route path='/popular_movies' element={<PopularMovies />}></Route>
                    <Route path='/top_rated_movies' element={<TopRatedMovies />}></Route>
                    <Route path='/movie_details/:id' element={<MovieDetails />}></Route>
                    <Route path='/favorite_movies' element={<FavoriteMovies />}></Route>
                    <Route path="/settings"><></></Route>
                </Routes>
            </FavoritesProvider>
        </BrowserRouter>
    );
}

export default MainMovieApp;
