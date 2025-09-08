import React, { useEffect, useState } from 'react'
import MovieList from '../MovieList/MovieList';
import "./TrendingMovies.css"

const TrendingMovies = (props: any) => {
    const [trendingMovies, setTrendingMovies] = useState<Movie[]>();

    async function fetchTrendingMovies() {
        const apiKey = process.env.NEXT_PUBLIC_API_KEY;
        const response = await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}&language=en-US`);
        if (response.ok) {
            const data = await response.json();
            const dataResults: MovieData[] = data.results;
            const formattedMovies: Movie[] = dataResults.map((movie, _) => ({
                id: movie.id,
                name: movie.title,
                date: movie.release_date,
                rate: movie.vote_average,
                desc: movie.overview,
                image: movie.poster_path,
                popularity: movie.popularity
            }));
            setTrendingMovies(formattedMovies);
        }
    }

    useEffect(() => {
        fetchTrendingMovies();
    }, [])

    return (
        <div>
            <div className="TrendingMovies">
                <h1 className='TrendingMoviesText'>Trending Movies</h1>
                <MovieList layout={props.layout} movieList={trendingMovies}></MovieList>
            </div>
        </div>
    );
}

export default TrendingMovies;