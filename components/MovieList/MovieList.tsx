"use client";
import MovieCard from '../MovieCard/MovieCard'
import React, { useEffect, useState } from 'react'
import "./MovieList.css";
import SortMovies from '../SortMovies/SortMovies';

function MovieList(props: MovieListType & { layout?: "grid" | "row" } & { showFavButton?: boolean } & { discardFavButton?: boolean }) {
    const [movies, setMovies] = useState<Movie[]>([]);
    const layout = props.layout || "grid";

    useEffect(() => {
        if (props.movieList) {
            setMovies(props.movieList)
        }
    }, [props.movieList]);

    function sortMovies(sortingType: string, sortingWay: string) {
        let sign = sortingWay === "Ascending" ? 1 : -1;
        let sortedMovies = [...movies];
        if (sortingType === "Date")
            sortedMovies.sort((a, b) => { return a.date > b.date ? sign : -sign; });
        else if (sortingType === "Rating")
            sortedMovies.sort((a, b) => { return a.rate > b.rate ? sign : -sign; });
        setMovies(sortedMovies);
    }

    function displayMovies() {
        return movies.map((movie, index) => (
            <MovieCard showFavButton={props.showFavButton} discardFavButton={props.discardFavButton} key={index}
                id={movie.id}
                name={movie.name}
                date={movie.date}
                rate={movie.rate}
                desc={movie.desc}
                image={`https://image.tmdb.org/t/p/w500${movie.image}`}
                popularity={movie.popularity}
            />
        ))
    }

    return (
        <div className="MovieListPage">
            <SortMovies onSorting={sortMovies}></SortMovies>
            <div className={`MovieList ${layout}`}>
                {displayMovies()}
            </div>
        </div>
    );
}
export default MovieList