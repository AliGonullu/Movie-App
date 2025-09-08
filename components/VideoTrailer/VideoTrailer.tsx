"use client";
import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react'

const VideoTrailer = () => {
    const [videoKey, setVideoKey] = useState<string>("");
    const { id } = useParams();

    async function fetchMovieVideo() {
        const apiKey = process.env.NEXT_PUBLIC_API_KEY;
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${apiKey}&language=en-US`);
        if (response.ok) {
            const data = await response.json();
            const dataResults: VideoData[] = data.results;
            dataResults.find((videoData, _) => {
                if (videoData.type.toLowerCase() === "trailer" && videoData.official && videoData.site.toLowerCase() === "youtube")
                    setVideoKey(videoData.key);
            })
        }
    }

    useEffect(() => {
        fetchMovieVideo();
    }, []);

    return (
        <div className='VideoTrailerDisplay'>
            <iframe height={"400"} width={"800"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" src={`https://www.youtube.com/embed/${videoKey}`}></iframe>
        </div>
    );
}

export default VideoTrailer