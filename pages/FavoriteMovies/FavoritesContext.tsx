import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type FavoritesContextType = {
    favorites: Movie[];
    addFavorite: (movie: Movie) => void;
    removeFavorite: (id: number) => void;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [favorites, setFavorites] = useState<Movie[]>([]);

    useEffect(() => {
        fetchFavorite();
    }, [])

    async function fetchFavorite() {
        const response = await fetch("http://localhost:5000", { method: "GET" })
        if (response.ok) {
            const newFavoritesArray = await response.json();
            setFavorites(newFavoritesArray);
        }
    };

    async function addFavorite(movie: Movie) {
        const _ = await fetch("http://localhost:5000", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id: movie.id,
                name: movie.name,
                date: movie.date,
                desc: movie.desc,
                rate: movie.rate,
                popularity: movie.popularity,
                image: movie.image
            })
        });
        fetchFavorite();
    };

    async function removeFavorite(id: number) {
        const _ = await fetch("http://localhost:5000/favorite_movies/" + id, {
            method: "DELETE",
            headers: { 'Accept': 'application/json' },
        });
        fetchFavorite();
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (!context) throw new Error("useFavorites must be used within a FavoritesProvider");
    return context;
};