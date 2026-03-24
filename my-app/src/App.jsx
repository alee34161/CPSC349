import { useState, useEffect, useRef } from 'react'
import './index.css'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const API_URL = 'https://api.themoviedb.org/3'
const IMG_URL = 'https://image.tmdb.org/t/p/w500'

export default function App() {

  
  return (
        <>
            <header>
                <div className="title">
                    <h1>Movie Explorer</h1>
                </div>
                <div className="options">
                    <input
                        type="text"
                        id="searchInput"
                        placeholder="Search for a movie..."
                        value={searchValue}
                        onChange={handleSearch}
                    />
                    <select id="sortSelect" value={sortValue} onChange={handleSort}>
                        <option value="">Sort By</option>
                        <option value="releaseAsc">Release Date (Asc)</option>
                        <option value="releaseDesc">Release Date (Desc)</option>
                        <option value="ratingAsc">Rating (Asc)</option>
                        <option value="ratingDesc">Rating (Desc)</option>
                    </select>
                </div>
            </header>
            <main>
                <div id="movieGrid" className="movieGrid">
                    {movies.map((movie) => (
                        <div className="movie" key={movie.id}>
                            <img src={`${IMG_URL}/${movie.poster_path}`} alt={movie.title} />
                            <h2>{movie.title}</h2>
                            <p>Release Date: {movie.release_date}</p>
                            <p>Rating: {movie.vote_average}</p>
                        </div>
                    ))}
                </div>
                <div className="pageSelect">
                    <button id="prevButton" onClick={handlePrev}>Previous</button>
                    <span id="pageNumber">Page {currentPage} of {totalPage}</span>
                    <button id="nextButton" onClick={handleNext}>Next</button>
                </div>
            </main>
        </>
    )
}