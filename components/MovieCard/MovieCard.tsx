import React from 'react';
import './MovieCard.css';
import { useFavorites } from '../../pages/FavoriteMovies/FavoritesContext';

function MovieCard(props: Movie & { showFavButton?: boolean; discardFavButton?: boolean }) {
    const { addFavorite, removeFavorite, favorites } = useFavorites();

    return (
        <div className="MovieCardBox">
            <div className="MovieCard">
                {props.showFavButton !== false && (
                    <button className="FavButton" onClick={() => addFavorite(props)}>{(!favorites.find((movie, _) => movie.id === props.id)) ? `🩷` : `💓`}</button>
                )}
                {props.discardFavButton && (
                    <button className="DiscardFavButton" onClick={() => removeFavorite(props.id)}>❌</button>
                )}
                <a href={`/movie_details/${props.id}`}>
                    <img className="MovieCardPoster" src={props.image} alt="" />
                    <div className="MovieCardOverlay">
                        <div>
                            <div className="MovieCardTopInfo">
                                <p className="MovieCardDate">{props.date.toString().replaceAll("-", " / ")}</p>
                                <p className="MovieCardRate">{props.rate.toFixed(1)}⭐</p>
                            </div>
                            <p className="MovieCardName">{props.name}</p>
                            <p className="MovieCardDescription">{props.desc}</p>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    );
};

export default MovieCard;