import React, { useEffect, useState } from 'react'
import MovieList from '../../components/MovieList/MovieList'
import './PopularMovies.css'

const PopularMovies = (props: any) => {
    const apiKey = process.env.NEXT_PUBLIC_API_KEY;
    const [popularMovies, setPopularMovies] = useState<Movie[]>();
    const [page, setPage] = useState<number>(1);

    async function fetchMovieData() {
        const result = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&page=` + page);
        const data = await result.json();
        const dataResults: MovieData[] = data.results;
        const formattedMovies: Movie[] = dataResults.map(r => ({
            id: r.id,
            name: r.title,
            date: r.release_date,
            rate: r.vote_average,
            desc: r.overview,
            image: r.poster_path,
            popularity: r.popularity
        }));
        setPopularMovies(formattedMovies);
    }

    useEffect(() => {
        fetchMovieData();
    }, []);

    useEffect(() => {
        fetchMovieData();
    }, [page]);

    function changePage(newPage: number) {
        setPage(p => p = newPage);
    }

    return (
        <div>
            <div className='PopularMovies'>
                <MovieList layout={props.layout} movieList={popularMovies}></MovieList>
            </div>
            <div className='ChangePageContainer'>
                {page !== 1 ? <button className='ChangePage' onClick={() => changePage(page - 1)}>Previous Page</button> : <></>}
                {page !== 500 ? <button className='ChangePage' onClick={() => changePage(page + 1)}>Next Page</button> : <></>}
            </div>
        </div>
    )
}

export default PopularMovies