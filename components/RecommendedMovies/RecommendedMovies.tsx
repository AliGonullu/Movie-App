import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import MovieList from '../MovieList/MovieList';
import "./RecommendedMovies.css";

function RecommendedMovies() {
    const { id } = useParams();
    const [recommendedMovies, setRecommendedMovies] = useState<Movie[]>();

    async function fetchRecommendedMovies() {
        const apiKey = process.env.NEXT_PUBLIC_API_KEY;
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/recommendations?api_key=${apiKey}&language=en-US&page=1`);
        if (response.ok) {
            const data = await response.json();
            const dataResults: MovieData[] = data.results;
            const formattedMovies: Movie[] = dataResults.map((movie, index) => ({
                id: movie.id,
                name: movie.title,
                date: movie.release_date,
                rate: movie.vote_average,
                desc: movie.overview,
                image: movie.poster_path,
                popularity: movie.popularity
            }));
            setRecommendedMovies(formattedMovies);
        }
    }

    useEffect(() => {
        fetchRecommendedMovies();
    }, [])

    return (
        <div className="RecommendedMovies">
            <h1 className='RecommendationsText'>Also Recommended</h1>
            <MovieList movieList={recommendedMovies} layout="row" />
        </div>
    );
}

export default RecommendedMovies
