import React from 'react';
import { useFavorites } from './FavoritesContext';
import MovieList from '@/app/components/MovieList/MovieList';
import './FavoriteMovies.css';

const FavoriteMovies = () => {
    const { favorites } = useFavorites();

    return (
        <div className="FavoriteMoviesPage">
            <div className="FavoriteMoviesHeader">
                <h1>🎬 My Favorite Movies</h1>
                <p>Here are all the movies you've added to your favorites.</p>
            </div>

            {favorites.length > 0 ? (
                <div className="FavoriteMoviesContent">
                    <MovieList movieList={favorites} showFavButton={false} discardFavButton={true} />
                </div>) : (
                <div className="FavoriteMoviesEmpty">
                    <h3>You don’t have any favorite movies yet.</h3>
                    <p>Go explore and add some!</p>
                </div>
            )}
        </div>
    );
};

export default FavoriteMovies;
