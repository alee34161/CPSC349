import { useState, useEffect, useRef } from 'react'
import './index.css'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const API_URL = 'https://api.themoviedb.org/3'
const IMG_URL = 'https://image.tmdb.org/t/p/w500'

export default function App() {
  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPage, setTotalPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [sortValue, setSortValue] = useState('')
  const searchTimeout = useRef(null)

  async function fetchMovies(search, sort, page) {
    let url;

    if (search.trim()) {
        url = `${API_URL}/search/movie?api_key=${API_KEY}&query=${search}`
    } else {
        url = `${API_URL}/discover/movie?api_key=${API_KEY}`
    }

    if (sort) {
      url += `&sort_by=${sort}`
    }

    url += `&page=${page}`;

    try {
      const response = await fetch(url)
      const data = await response.json()
      setTotalPage(data.total_pages || 1)
      let results = data.results || []


      setMovies(results)
      } catch (error) {
      setMovies([])
    }
  }

  useEffect(() => {
    fetchMovies(searchValue, sortValue, currentPage)
  }, []);

    function handleSearch(e) {
        const value = e.target.value
        setSearchValue(value)
        clearTimeout(searchTimeout.current)
        searchTimeout.current = setTimeout(() => {
            setCurrentPage(1)
            fetchMovies(value, sortValue, 1)
        }, 400)
    }

    function handleSort(e) {
        const value = e.target.value
        setSortValue(value)
        setCurrentPage(1)
        fetchMovies(searchValue, value, 1)
    }

    function handlePrev() {
        if (currentPage > 1) {
            const newPage = currentPage - 1
            setCurrentPage(newPage)
            fetchMovies(searchValue, sortValue, newPage)
        }
    }

    function handleNext() {
        if (currentPage < totalPage) {
            const newPage = currentPage + 1
            setCurrentPage(newPage)
            fetchMovies(searchValue, sortValue, newPage)
        }
    }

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
                        <option value="primary_release_date.asc">Release Date (Asc)</option>
                        <option value="primary_release_date.desc">Release Date (Desc)</option>
                        <option value="vote_average.asc">Rating (Asc)</option>
                        <option value="vote_average.desc">Rating (Desc)</option>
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