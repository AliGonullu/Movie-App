import MovieList from '@/app/components/MovieList/MovieList';
import React, { useEffect, useState } from 'react'

const TopRatedMovies = () => {
    const apiKey = process.env.NEXT_PUBLIC_API_KEY;
    const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>();
    const [page, setPage] = useState<number>(1);

    async function fetchTopRatedMovies() {
        const response = await fetch(`https://api.themoviedb.org/3/movie/top_rated?language=en-US&api_key=${apiKey}&page=` + page);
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
            setTopRatedMovies(formattedMovies);
        }
    }

    useEffect(() => { fetchTopRatedMovies(); }, []);
    useEffect(() => { fetchTopRatedMovies(); }, [page]);

    function changePage(newPage: number) {
        setPage(p => p = newPage);
    }

    return (
        <>
            <div>
                <MovieList movieList={topRatedMovies}></MovieList>
            </div>
            <div className='ChangePageContainer'>
                {page !== 1 ? <button className='ChangePage' onClick={() => changePage(page - 1)}>Previous Page</button> : <></>}
                {page !== 500 ? <button className='ChangePage' onClick={() => changePage(page + 1)}>Next Page</button> : <></>}
            </div>
        </>
    );
}

export default TopRatedMovies
