
type Author = {
    name: string,
    usename: string,
    avatar_path: string,
    rating: number
}

type Review = {
    author: string,
    author_details: Author,
    content: string,
    created_at: string,
    id: string,
    updated_at: string,
    url: string
}

type ReviewData = {
    id: number,
    page: number,
    results: Review[],
}