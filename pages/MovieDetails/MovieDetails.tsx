import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import "./MovieDetails.css";
import RecommendedMovies from '@/app/components/RecommendedMovies/RecommendedMovies';
import VideoTrailer from '@/app/components/VideoTrailer/VideoTrailer';
import MovieReviews from '@/app/components/MovieReviews/MovieReviews';

const MovieDetails = () => {
    const [movie, setMovie] = useState<MovieData>({ adult: false, backdrop_path: "", genre_ids: [0], id: 0, original_language: "", original_title: "", overview: "", popularity: 0, poster_path: "", release_date: "", title: "", video: false, vote_average: 0, vote_count: 0 });
    const [movieCast, setMovieCast] = useState<Cast[]>();
    const [imdbId, setImdbId] = useState<number>();
    const [genres, setGenres] = useState<Genre[]>([{ id: 0, name: "" }]);
    const { id } = useParams();

    async function fetchMovieCredits() {
        const apiKey = process.env.NEXT_PUBLIC_API_KEY;
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${apiKey}&language=en-US`);
        if (response.ok) {
            const data = await response.json();
            const creditCast: CastData[] = data.cast;
            const cast: Cast[] = creditCast.map((c, _) => ({
                id: c.id,
                name: c.name,
                profile_path: c.profile_path,
                character: c.character
            }))
            setMovieCast(cast);
        }
    }

    async function fetchMovieInfo() {
        const apiKey = process.env.NEXT_PUBLIC_API_KEY;
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US`);
        if (response.ok) {
            const data = await response.json();
            const dataResults: MovieData = {
                adult: data.adult,
                backdrop_path: data.backdrop_path,
                genre_ids: data.genres,
                id: data.id,
                original_language: data.original_language,
                original_title: data.original_title,
                overview: data.overview,
                popularity: data.popularity,
                poster_path: data.poster_path,
                release_date: data.release_date,
                title: data.title,
                video: data.video,
                vote_average: data.vote_average,
                vote_count: data.vote_count
            };
            setImdbId(data.imdb_id)
            setGenres(data.genres);
            setMovie(dataResults);
        }
    }

    useEffect(() => {
        fetchMovieCredits();
        fetchMovieInfo();
    }, []);

    function createCast() {
        return movieCast?.map((cast, index) =>
            index < 24 ? <li key={index}>
                <img className='ActorImage' src={`https://image.tmdb.org/t/p/w500${cast.profile_path}`} alt="" />
                <p className='ActorName_Character'><b>{cast.name}</b><br />(<i>{cast.character}</i>)</p>
            </li> : null
        )
    }

    return (
        <div className='MovieDetails'>
            <img className='MoviePoster' src={movie.poster_path !== "" ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : `https://static.vecteezy.com/system/resources/previews/000/265/059/non_2x/movie-poster-template-vector.jpg`} alt="" />
            <h1 className='MovieTitle'>{movie.title}</h1>
            <h3 className='MovieDescription'>{movie.overview}</h3>
            <a className='MovieImdbLink' href={`https://www.imdb.com/title/${imdbId}/`}>IMDb</a>
            <div className='MovieGenres'>
                <ul>{genres.map((genre, index) => (
                    <li className='MovieGenre' key={index}>{genre.name}</li>))}
                </ul>
            </div>
            <br /><br />
            <VideoTrailer />
            <br /><br />
            <MovieReviews></MovieReviews>
            <br /><br />
            <div className='CastList'>
                {createCast()}
            </div>
            <br /><br />
            <RecommendedMovies />
        </div>
    );
}

export default MovieDetails