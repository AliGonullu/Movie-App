import React, { useEffect, useState } from 'react'
import MovieList from '../MovieList/MovieList';
import "./SearchMovie.css";

const SearchMovie = () => {
    const [searchedMovies, setSearchedMovies] = useState<Movie[]>();
    const [queryInput, setQueryInput] = useState<string>("");
    const apiKey = process.env.NEXT_PUBLIC_API_KEY;

    async function fetchMovieData() {
        const result = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${queryInput}&language=en`);
        const data = await result.json();
        const dataResults: MovieData[] = data.results;
        let formattedMovies: Movie[] = dataResults.map(r => ({
            id: r.id,
            name: r.title,
            date: r.release_date,
            rate: r.vote_average,
            desc: r.overview,
            image: r.poster_path,
            popularity: r.popularity
        }));
        formattedMovies = formattedMovies.sort((a, b) => b.popularity - a.popularity);
        setSearchedMovies(formattedMovies);
    }

    function clearTheQuery() {
        setQueryInput("");
    }

    useEffect(() => {
        fetchMovieData();
    }, [queryInput]);

    function handleQueryInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        setQueryInput(e.target.value);
    }

    return (
        <div className='SearchMoviesBox'>
            <h1 className='HomePageTitle'>Search For Movies</h1>
            <div className='SearchMovies'>
                <input type="text" className='SearchInput' onChange={handleQueryInputChange} value={queryInput} />
                <button className='SearchInputClear' onClick={clearTheQuery}>X</button>
            </div>
            <div>
                {queryInput !== "" ? <MovieList movieList={searchedMovies}></MovieList> : <></>}
            </div>
        </div>
    )
}

export default SearchMovie