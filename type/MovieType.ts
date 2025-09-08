
type Movie = {
    id: number,
    name: string,
    date: string,
    rate: number,
    desc: string,
    image: string,
    popularity: number
}

type MovieData = {
    adult: boolean,
    backdrop_path: string,
    genre_ids: number[],
    id: number,
    original_language: string,
    original_title: string,
    overview: string,
    popularity: number,
    poster_path: string,
    release_date: string,
    title: string,
    video: boolean,
    vote_average: number,
    vote_count: number
}

type VideoData = {
    iso_639_1: string,
    iso_3166_1: string,
    name: string,
    key: string,
    site: string,
    type: string,
    official: boolean,
    published_at: string,
    id: string
};

type SortMovies = {
    onSorting: Function
}

type MovieListType = {
    movieList?: Movie[] | undefined
}

type CastData = {
    adult: boolean,
    gender: number,
    id: number,
    known_for_department: string,
    name: string,
    original_name: string,
    popularity: number,
    profile_path: string,
    cast_id: number,
    character: string,
    credit_id: string,
    order: number
}

type Cast = {
    id: number,
    name: string,
    profile_path: string,
    character: string
}

type Genre = {
    id: number,
    name: string
}