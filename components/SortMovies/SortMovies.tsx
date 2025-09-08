import React, { useEffect, useState } from 'react'
import "./SortMovies.css";

function SortMovies(props: SortMovies) {
    const [sortingType, setSortingType] = useState<"Date" | "Rating" | "None">("None");
    const [sortingWay, setSortingWay] = useState<"Ascending" | "Descending">("Ascending");

    function handleSortingTypeChange(e: React.ChangeEvent<HTMLSelectElement>) {
        if (e.target.value === "Date" || e.target.value === "Rating" || e.target.value === "None") {
            setSortingType(e.target.value);
        }
    }

    function handleSortingWayChange(e: React.ChangeEvent<HTMLSelectElement>) {
        if (e.target.value === "Ascending" || e.target.value === "Descending") {
            setSortingWay(e.target.value);
        }
    }

    useEffect(() => {
        props.onSorting(sortingType, sortingWay);
    }, [sortingType, sortingWay]);

    return (
        <div className="SortingBar">
            <select className="SortingType" onChange={handleSortingTypeChange}>
                <option value="None">Sort By</option>
                <option value="Date">Date</option>
                <option value="Rating">Rating</option>
            </select>
            <select className="SortingWay" onChange={handleSortingWayChange}>
                <option value="Ascending">Ascending</option>
                <option value="Descending">Descending</option>
            </select>
        </div>
    )
}

export default SortMovies
