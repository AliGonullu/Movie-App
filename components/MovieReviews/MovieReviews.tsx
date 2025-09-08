import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import MovieReviewCard from './MovieReviewCard';
import "./MovieReviews.css";

const MovieReviews = () => {
    const [reviews, setReviews] = useState<Review[]>();
    const [maxReviewCount, setMaxReviewCount] = useState<number>(1);
    const { id } = useParams();

    async function fetchReviews() {
        const apiKey = process.env.NEXT_PUBLIC_API_KEY;
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/reviews?api_key=${apiKey}&language=en-US`);
        if (response.ok) {
            const data = await response.json();
            const reviewData: ReviewData = data;
            const reviews: Review[] = reviewData.results;
            setReviews(reviews);
        }
    }

    function loadMoreComments() {
        setMaxReviewCount(m => m = maxReviewCount + 3);
    }

    function closeComments() {
        setMaxReviewCount(m => m = 1);
    }

    useEffect(() => {
        fetchReviews();
    }, [])

    return (
        <div className='MovieReviews'>
            <h1>Comments</h1>
            <ul className='ReviewsList'>
                {reviews?.map((review, index) => index < maxReviewCount ? (
                    <li key={index}>
                        <MovieReviewCard
                            author={review.author}
                            author_details={review.author_details}
                            content={review.content}
                            created_at={review.created_at}
                            id={review.id}
                            updated_at={review.updated_at}
                            url={review.url}>
                        </MovieReviewCard>
                    </li>
                ) : <li key={index}></li>)
                }
            </ul>
            <div className="ButtonContainer">
                <button className="ReviewButton" onClick={loadMoreComments}>Load More</button>
                <button className="ReviewButton close" onClick={closeComments}>⬆</button>
            </div>
        </div>
    )
}

export default MovieReviews
