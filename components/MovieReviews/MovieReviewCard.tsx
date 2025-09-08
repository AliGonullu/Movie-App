import React from 'react'
import "./MovieReviewCard.css";

const MovieReviewCard = (props: Review) => {

    function formatTime() {
        let date: string = props.created_at.split("T")[0];
        date = date.replaceAll("-", "/");
        let time: string = props.created_at.split("T")[1];
        time = time.slice(0, 8);
        return date + " | " + time;
    }

    return (
        <div className='ReviewCardBox'>
            <div className='ReviewCard'>
                <img className='ReviewCardPoster' src={`https://image.tmdb.org/t/p/w500${props.author_details.avatar_path}`} />
                <div className="ReviewCardOverlay">
                    <p className='ReviewCardDate'>{formatTime()}</p>
                    <div className='ReviewCardTopInfo'>
                        <p className='ReviewCardComment'>{props.content}</p>
                        <p className='ReviewCardRate'>{props.author_details.rating?.toFixed(1)}👍</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieReviewCard
