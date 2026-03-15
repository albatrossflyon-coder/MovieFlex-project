import React, { useState, useEffect, useRef } from 'react';
import axios from '../axios';
import './Row.css';

function Row({ title, fetchUrl, movies: propMovies, onMovieClick }) {
    const [movies, setMovies] = useState(propMovies || []);
    const rowRef = useRef(null);

    useEffect(() => {
        if (propMovies) {
            setMovies(propMovies);
            return;
        }
        if (!fetchUrl) return;
        async function fetchData() {
            const request = await axios.get(fetchUrl);
            setMovies(request.data.results);
        }
        fetchData();
    }, [fetchUrl, propMovies]);

    const scroll = (direction) => {
        const row = rowRef.current;
        if (direction === 'left') {
            row.scrollLeft -= 400;
        } else {
            row.scrollLeft += 400;
        }
    };

    return (
        <div className="row">
            <h2>{title}</h2>
            <div className="row__container">
                <button className="row__arrow row__arrow--left" onClick={() => scroll('left')}>&#8249;</button>
                <div className="row__posters" ref={rowRef}>
                    {movies.map(movie => (
                        <img
                            key={movie.id}
                            className="row__poster"
                            src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                            alt={movie.title || movie.name}
                            onClick={() => onMovieClick(movie)}
                        />
                    ))}
                </div>
                <button className="row__arrow row__arrow--right" onClick={() => scroll('right')}>&#8250;</button>
            </div>
        </div>
    );
}

export default Row;
